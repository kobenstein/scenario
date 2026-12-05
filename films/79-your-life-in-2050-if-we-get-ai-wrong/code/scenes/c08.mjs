// Film 79 v2 · c08 THE SKEPTICS (G.01–G.19, B3). Explainer share 86 % (rows fixed).
// PLAN (gates: scenario-motion · world-class · fluid · motion-director-gates · dataviz)
//  Shot 'G.01' (G.01 + C3): c07 ends on the back of the FEAR card (adCard, MARKETING?) at CARD; it turns over (scaleX through 0) into
//    Hinton's name card (A MAN WHO RUNS NO LAB · Geoffrey Hinton · NOBEL LAUREATE IN PHYSICS · 2024; a pale-ink lab struck crimson on "no");
//    the card grows into the clip plate (C3), the plate folds back into the 10–20 % band of the scale.
//  Shot 'G.02' (G.02–G.19, one explainer camera on the night ground): G.02 the 0–50 % scale, Hinton's band 10–20 % + the 1 IN 6 ring ·
//    G.03 the band goes soft (GUT FEELING) · G.04 a ruler without marks rises (MEASURED: NO) · G.05 a probe finds nothing · G.06 the survey
//    card returns (TIMEFRAME: [  ] NONE ASKED) · G.07 the empty date box grows into a frame: the 2050 hook street inside (THE STAGE OF THIS
//    FILM · NOT A FORECAST) · G.08 the frame shrinks into the 0 % end (THE SKEPTICS) · G.09 LeCun row on a stem from 0 · G.10 the critic
//    card · G.11 the 10 % mark wobbles · G.12 pale ghost marks jump to 30 and 1 · G.13 an amber tick on the critic card · G.14 the marks
//    smear into one soft band 1–30 % (SOFT) · G.15 the soft band becomes the fuselage of an airliner at GATE 6, the gate builds around it,
//    you (amber) walk in and stand at the window · G.16 ten planes, one crimson (1 IN 10 DOESN'T LAND) · G.17 a hundred, one crimson ·
//    G.18 the single plane again, you walk to the gate door and stop · G.19 you step back, the board keeps flipping the number.
//  Carriers: in = c07's card (identical pixels: B2 ends P.17 on drawMarketing below, out 'cut') · G.01→G.02 the plate folds into the band
//    (same picture, cut) · out = IRIS out of the gate's wall clock → c09's cylinder (clock = cylinder = time).
//  Accents: the card turn (G.01), the strike on "no", MEASURED: NO; no wow in this chunk. Never violence: the crimson plane does not crash.
import * as K from '../lib/f79_kit.mjs';
import { street50, look } from '../lib/f79_street50.mjs';
import { clipPlate } from './clips.mjs';
import * as B from '../lib/f79v2_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, expoOut, expoIn, quartIO, sineIO, CARM, AMBER } = K;
const { mt, T, xcam, xview, xpt, CARD, SC, sx, RISK, SUB, PALE } = B;

// ---------------------------------------------------------------- the c07 → c08 hand-over picture (B2: draw this for the last frames of P.17, out 'cut')
const GLOW = [W * .5, H * .42];
export function drawMarketing(ctx, t, k = 1) {
  K.dusk(ctx, t, { glow: GLOW });
  const cm = { x: CARD.x + K.drift(t, 7, 1.3), y: CARD.y + K.drift(t, 5, 4.1), z: k * (1 + .006 * Math.sin(t * .31 + .4)) };
  xview(ctx, cm, (c) => B.adCard(c, t, CARD.x, CARD.y));
}

export default function c08(T_, R) {
  const r = (id) => R[id], TT = T_;
  const g = (w, row, nth = 0) => TT.G(w, nth, r(row) - .2);
  const c3 = TT.clip('C3') || { start: r('C3'), end: r('G.02') - .6 };
  // ================================================================ the scale / airplane explainer (shared by both shots: identical pixels at the switch)
  const KEYS = [
    [r('G.02') - .9, { x: 760, y: 560, z: 1.35 }],
    [r('G.03') + .4, { x: 700, y: 575, z: 1.55 }],
    [r('G.04') + .5, { x: 960, y: 640, z: 1.08 }],
    [r('G.06') + .9, { x: 1250, y: 400, z: 1.18 }],
    [r('G.07') + 1.2, { x: 960, y: 500, z: 1.0 }],
    [r('G.08') + 1.1, { x: 600, y: 480, z: 1.28 }],
    [r('G.10') + .9, { x: 1000, y: 430, z: 1.0 }],
    [r('G.11') + .5, { x: 620, y: 480, z: 1.4 }],
    [r('G.12') + .8, { x: 700, y: 490, z: 1.15 }],
    [r('G.13') + .4, { x: 905, y: 450, z: 1.0 }],
    [r('G.15') + 1.0, { x: 860, y: 480, z: .98 }],
    [r('G.16') + .8, { x: 720, y: 440, z: 1.22 }],
    [r('G.18') + .5, { x: 880, y: 540, z: 1.04 }],
    [r('G.19') + .45, { x: 1000, y: 520, z: 1.1 }],
    [r('O.01') - .35, { x: 1480, y: 270, z: 1.55 }],
    [r('O.01') + 1, { x: 1520, y: 250, z: 1.7 }],
  ];
  // calm.py: the camera moves in short glides (≤ 1.3 s, quart in-out) and rests (drift only) between them, so the board is still while
  // it is read (mafd median 0.94 → target ≤ 0.43); the last two keys (the push into the gate clock) stay one long move
  const HK = (() => { const o = [KEYS[0]]; for (let i = 1; i < KEYS.length; i++) { const p = KEYS[i - 1], k = KEYS[i], d = i >= KEYS.length - 2 ? 99 : 1.05;
    if (k[0] - p[0] > d + .05) o.push([k[0] - d, p[1]]); o.push([k[0], k[1], 'q']); } return o; })();
  const cam = (t) => xcam(t, HK, .6);
  const SOFT = [1, 30];
  const FR = [360, 180, 1200, 620];   // the stage frame (board coords)
  const hookCam = (t) => K.camK(t, [[r('G.07') - 1, K.cam3({ z: -820, y: -430 })], [r('G.08') + 1, K.cam3({ z: -620, y: -380, x: 40 })]], .8);
  const hookL = look('empty', 6.9);
  // you at the gate: x over time (board coords), walking?
  const youAt = (t) => {
    const e1 = span(t, r('G.15') + .4, r('G.15') + 1.9), e2 = span(t, r('G.18') - 1.0, g('board', 'G.18') + .1), e3 = span(t, r('G.19') + .1, r('G.19') + 1.3);
    const x = lerp(-140, 260, sineIO(e1)) + (1060 - 260) * sineIO(e2) - 170 * sineIO(e3);
    const walking = (e1 > 0 && e1 < 1) || (e2 > 0 && e2 < 1) || (e3 > 0 && e3 < 1);
    return { x, walking, back: e3 > 0 && e3 < 1, on: t > r('G.15') + .3 };
  };
  const boardText = (t) => {
    if (t < r('G.16') + .2) return ['BOARDING', r('G.15') + .9];
    if (t < r('G.17')) return ['1 IN 10', g('ten', 'G.16') - .1];
    if (t < r('G.18')) return ['1 IN 100', g('hundred', 'G.17') - .1];
    if (t < r('G.19') + .3) return ['BOARDING', r('G.18')];
    const seq = ['1 IN 30', '1 IN 1,000', '1 IN 6', '1 IN 50', '1 IN 10', '1 IN 300', '1 IN 20'], k = Math.floor((t - r('G.19') - .3) / .55);
    return [seq[Math.min(seq.length - 1, k) % seq.length], r('G.19') + .3 + k * .55];
  };
  function scene(ctx, t) {
    K.dusk(ctx, t, { glow: GLOW });
    const cm = cam(t);
    const tG15 = r('G.15'), tG16 = r('G.16'), tG17 = r('G.17'), tG18 = r('G.18');
    const outScale = span(t, tG15 - .1, tG15 + .5);
    // ---- G.07: the stage frame with the 2050 hook street (grows out of the empty date box, shrinks into the 0 end)
    const grow = quartIO(span(t, r('G.07') - .1, r('G.07') + 1.1)), shrink = quartIO(span(t, r('G.08') - .3, r('G.08') + .7));
    const [bx, by, bw, bh] = B.SURV_BOX;
    let fr = [lerp(bx, FR[0], grow), lerp(by, FR[1], grow), lerp(bw, FR[2], grow), lerp(bh, FR[3], grow)];
    if (shrink > 0) { const zx = sx(0), zy = SC.y; fr = [lerp(fr[0], zx - 6, shrink), lerp(fr[1], zy - 4, shrink), lerp(fr[2], 12, shrink), lerp(fr[3], 8, shrink)]; }
    const frameOn = t > r('G.07') - .15 && shrink < 1;
    xview(ctx, cm, (c) => {
      // ---- the scale (G.02–G.14)
      B.axis(c, t, span(t, r('G.02') - .8, r('G.02') + .5), outScale);
      const softU = span(t, g('gut', 'G.03') - .2, g('gut', 'G.03') + .8);
      const merge = span(t, r('G.14') - .1, r('G.14') + .8);
      if (outScale < 1) B.band(c, 10, 20, { soft: softU * (1 - merge), f: 4, a: (1 - merge) * (1 - outScale) });
      // the soft band 1–30 (G.14) → the fuselage (G.15)
      const morph = quartIO(span(t, tG15 - .05, tG15 + .9));
      if (merge > 0 && morph < 1) {
        const fb = [sx(SOFT[0]), SC.y - 14, sx(SOFT[1]) - sx(SOFT[0]), 28], pb = [310, 388, 824, 86];
        const q = [lerp(fb[0], pb[0], morph), lerp(fb[1], pb[1], morph), lerp(fb[2], pb[2], morph), lerp(fb[3], pb[3], morph)];
        c.save(); c.globalAlpha *= expoOut(merge) * (1 - span(morph, .6, .85));
        const col = mixHex(RISK, '#8a96c8', morph), fe = 60 * (1 - morph);
        c.fillStyle = K.lin(c, q[0] - fe, 0, q[0] + q[2] + fe, 0, [[0, rgba(col, 0)], [.18, rgba(col, .8)], [.82, rgba(col, .8)], [1, rgba(col, 0)]]);
        c.beginPath(); c.roundRect(q[0] - fe, q[1], q[2] + 2 * fe, q[3], q[3] / 2); c.fill(); c.restore();
        if (morph <= 0) { mt(c, 'SOFT', sx(15.5), 470, { size: 84, serif: true, align: 'center', in: span(t, g('soft', 'G.14') - .1, g('soft', 'G.14') + .5), out: span(t, tG15 - .2, tG15 + .2) }); }
      }
      // G.02 labels + the 1 IN 6 ring
      const outH = span(t, r('G.06') - .2, r('G.06') + .3);
      mt(c, 'GEOFFREY HINTON', sx(15), 404, { size: 26, align: 'center', spacing: .16, in: span(t, r('G.02') - .3, r('G.02') + .3), out: outH });
      mt(c, '10–20 %', sx(15), 490, { size: 76, serif: true, align: 'center', in: span(t, g('Ten', 'G.02') - .05, g('Ten', 'G.02') + .5), out: outH });
      const ringU = span(t, g('percent', 'G.02') + .05, g('percent', 'G.02') + .6) * (1 - span(t, r('G.03') - .1, r('G.03') + .3));
      B.ringMark(c, 100 / 6, ringU, { r: 20 });
      mt(c, '1 IN 6 = 16.7 %', sx(100 / 6), SC.y + 92, { size: 24, align: 'center', in: span(t, g('percent', 'G.02') + .15, g('percent', 'G.02') + .7), out: span(t, r('G.03') - .1, r('G.03') + .25) });
      // G.03 GUT FEELING
      const outG = span(t, r('G.04') - .15, r('G.04') + .3);
      mt(c, 'BY HIS OWN ACCOUNT', sx(15), SC.y + 84, { size: 22, align: 'center', col: SUB, spacing: .2, in: span(t, g('account', 'G.03') - .2, g('account', 'G.03') + .3), out: outG });
      mt(c, 'a gut feeling', sx(15), SC.y + 150, { size: 60, serif: true, align: 'center', in: span(t, g('gut', 'G.03') - .1, g('gut', 'G.03') + .45), out: outG });
      // G.04/G.05 the ruler without marks
      const rulU = span(t, r('G.04') - .1, r('G.04') + .7), rulO = span(t, r('G.06') + .9, r('G.07') + .1);
      B.ruler(c, t, rulU, { y: 720, probe: span(t, r('G.05') + .05, r('G.06') - .05), out: rulO });
      mt(c, 'MEASURED: NO', SC.x1, 696, { size: 34, align: 'right', in: span(t, g('measured', 'G.04') - .05, g('measured', 'G.04') + .4), out: rulO });
      mt(c, 'NO ONE CAN', SC.x0, 846, { size: 26, col: SUB, spacing: .2, in: span(t, g('can', 'G.05') - .15, g('can', 'G.05') + .35), out: rulO });
      // G.06 the survey card (its empty date box becomes the frame)
      B.surveyCard(c, t, span(t, r('G.06') - .15, r('G.06') + .7), { none: span(t, g('date', 'G.06') - .1, g('date', 'G.06') + .4), out: span(t, r('G.07') + .2, r('G.07') + .8) });
      // G.08 the 0 end lights: THE SKEPTICS
      const zU = span(t, r('G.08') + .3, r('G.08') + 1.0), zO = outScale;
      if (zU > 0 && zO < 1) { c.save(); c.globalAlpha *= 1 - zO; c.globalCompositeOperation = 'lighter'; c.fillStyle = K.rad(c, sx(0), SC.y, 90, [[0, rgba('#eef2ff', .55 * zU)], [1, rgba('#8a9ad8', 0)]]); c.fillRect(sx(0) - 90, SC.y - 90, 180, 180); c.restore();
        c.save(); c.globalAlpha *= 1 - zO; c.fillStyle = P.cream; c.beginPath(); c.arc(sx(0), SC.y, 11 * expoOut(zU), 0, 7); c.fill(); c.restore(); }
      mt(c, 'THE SKEPTICS', sx(0) - 20, SC.y + 92, { size: 26, spacing: .2, in: span(t, g('skeptics', 'G.08') - .1, g('skeptics', 'G.08') + .4), out: span(t, r('G.11') - .3, r('G.11') + .1) });
      // G.09 LeCun: a row on a stem from 0
      const lcO = span(t, r('G.11') - .25, r('G.11') + .2), lcDim = 1 - .5 * span(t, r('G.10'), r('G.10') + .5);
      B.stemMark(c, 0, span(t, r('G.09') - .1, r('G.09') + .6) * (1 - lcO), { len: 120, col: P.cream });
      c.save(); c.globalAlpha *= lcDim;
      mt(c, 'YANN LECUN', 300, 250, { size: 32, spacing: .14, in: span(t, g('Yann', 'G.09') - .1, g('Yann', 'G.09') + .4), out: lcO });
      mt(c, 'AMI LABS · BUILDS AI HIMSELF', 300, 290, { size: 22, col: SUB, spacing: .16, in: span(t, g('builds', 'G.09') - .1, g('builds', 'G.09') + .4), out: lcO });
      mt(c, '“zero concerns” about extinction', 300, 372, { size: 54, serif: true, in: span(t, g('zero', 'G.09') - .1, g('zero', 'G.09') + .5), out: lcO });
      c.restore();
      // G.10 the critic (card, right)
      const crU = span(t, g('critic', 'G.10') - .15, g('critic', 'G.10') + .6), crO = outScale;
      if (crU > 0 && crO < 1) { const e = expoOut(crU); c.save(); c.globalAlpha *= clamp(crU * 2) * (1 - crO); c.translate((1 - e) * 80, 0);
        c.fillStyle = rgba('#02030f', .45); c.beginPath(); c.roundRect(1270, 182, 540, 240, 10); c.fill(); c.fillStyle = K.lin(c, 1260, 170, 1800, 410, [[0, '#18225a'], [1, '#0e1640']]); c.beginPath(); c.roundRect(1260, 170, 540, 240, 10); c.fill(); c.strokeStyle = rgba(P.cream, .3); c.lineWidth = 2; c.stroke();
        T(c, 'A CRITIC', 1294, 228, { size: 28, spacing: .2 }); T(c, 'BULLETIN OF THE ATOMIC', 1294, 274, { size: 22, col: SUB, spacing: .14 }); T(c, 'SCIENTISTS · OCT 2026', 1294, 304, { size: 22, col: SUB, spacing: .14 });
        K.glowText(c, '?', 1730, 350, { size: 160, serif: true, align: 'center', col: P.cream, glow: false, a: span(t, g('sharpest', 'G.10') - .1, g('sharpest', 'G.10') + .4) });
        // G.13 the amber tick ("they have a point")
        const tk = span(t, r('G.13') - .05, r('G.13') + .45); if (tk > 0) { c.strokeStyle = YOUC; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round'; K.strokeIn(c, [[1300, 360], [1332, 388], [1396, 320]], expoOut(tk)); T(c, 'A POINT', 1420, 380, { size: 24, a: span(tk, .5, 1), spacing: .18 }); }
        c.restore(); }
      // G.11 the 10 % mark wobbles · G.12 ghost marks jump to 30 and 1
      const mO = span(t, r('G.14') - .1, r('G.14') + .6), m10 = span(t, r('G.11') - .15, r('G.11') + .4);
      const wob = .22 * Math.sin((t - r('G.11')) * 11) * K.bump(t, g('ten', 'G.11') - .1, 1.0);
      B.stemMark(c, lerp(10, 15.5, quartIO(mO)), m10 * (1 - span(mO, .5, 1)), { len: 120, wob, col: P.cream });
      mt(c, 'WHY 10 %?', sx(10), 404, { size: 58, serif: true, align: 'center', in: span(t, g('Why', 'G.11') - .1, g('Why', 'G.11') + .4), out: mO });
      for (const [v, w0, lab, ly, len, al] of [[30, 'thirty', 'WHY NOT 30 %?', 404, 120, 'center'], [1, 'one', 'OR 1 %?', 470, 56, 'center']]) {
        const tj = g(w0, 'G.12'), j = quartIO(span(t, tj - .15, tj + .45)); if (j <= 0) continue;
        const v2 = lerp(lerp(10, v, j), 15.5, quartIO(mO)), lift = Math.sin(Math.PI * j) * 60;
        c.save(); c.translate(0, -lift); B.stemMark(c, v2, 1 - span(mO, .5, 1), { len, ghost: true }); c.restore();
        mt(c, lab, sx(v), ly, { size: v === 30 ? 50 : 42, serif: true, align: al, col: PALE, in: span(t, tj, tj + .4), out: mO });
      }
      // ---- the airplane test (G.15–G.19): the gate interior, the plane in the window, you, the board
      const gU = span(t, tG15 + .1, tG15 + 1.5);
      if (gU > 0) {
        B.gateRoom(c, t, gU);
        const [wx, wy, ww, wh] = B.GATE.win;
        // what the window shows: one plane (G.15) → ten (G.16) → a hundred (G.17) → one again (G.18)
        c.save(); c.beginPath(); c.rect(wx + 3, wy + 3, ww - 6, wh - 6); c.clip();
        c.fillStyle = K.lin(c, 0, wy, 0, wy + wh, [[0, rgba('#1a2460', .5 * gU)], [1, rgba('#2a3474', .35 * gU)]]); c.fillRect(wx, wy, ww, wh);
        c.fillStyle = rgba('#0b1038', .8 * gU); c.fillRect(wx, wy + wh * .82, ww, wh * .18);   // the apron
        c.restore();
        const ten = span(t, tG16 - .05, tG16 + 1.2), hund = span(t, tG17 - .05, tG17 + 1.0), back = span(t, tG18 - .25, tG18 + .55);
        const hotTen = span(t, g('doesn\'t', 'G.16') - .1, g('doesn\'t', 'G.16') + .4), hotH = span(t, g('hundred', 'G.17') - .2, g('hundred', 'G.17') + .3);
        const big = { x: 720, y: 430, len: 820 };
        const rowX = (i) => 265 + i * 101, grid = (i, rr) => [272 + i * 98, 214 + rr * 44];
        const conv = quartIO(span(back, 0, .7)), bigU = quartIO(span(back, .3, 1));   // G.18: everything converges back into one plane
        if (ten <= 0) B.plane(c, big.x, big.y, big.len, { a: span(morph, .55, .8), wing: span(morph, .5, 1) });
        else {
          if (back < .65) for (let i = 0; i < 10; i++) {
            const sh = quartIO(span(ten, 0, .4)), spread = quartIO(span(ten, .25 + i * .03, .75 + i * .03));
            const p0 = [lerp(big.x, rowX(i), spread), big.y], len0 = lerp(big.len, 84, sh), vis = i === 0 || spread > 0;
            if (!vis) continue;
            const nR = hund > 0 ? 10 : 1;
            for (let rr = 0; rr < nR; rr++) {
              const q = hund > 0 ? quartIO(span(hund, .1 + rr * .04, .6 + rr * .04)) : 0, gp = grid(i, rr);
              let p = [lerp(p0[0], gp[0], q), lerp(p0[1], gp[1], q)], len = lerp(len0, 40, hund > 0 ? quartIO(span(hund, 0, .4)) : 0);
              p = [lerp(p[0], big.x, conv), lerp(p[1], big.y, conv)]; len = lerp(len, 30, conv);
              const hot = hund > 0 ? (i === 6 && rr === 5 && hotH > .5) : (i === 6 && hotTen > .5);
              B.plane(c, p[0], p[1], len, { hot: hot && back <= 0, a: (hund > 0 && rr !== 4 && rr !== 0 ? clamp(q * 3) : 1) * (1 - span(back, .35, .65)), shadow: false, win: false });
            }
          }
          if (back > 0) B.plane(c, big.x, big.y, lerp(30, big.len, bigU), { a: clamp(span(back, .3, .5)), wing: 1 });
        }
        // the type in the window
        mt(c, 'THE AIRPLANE TEST', 720, 118, { size: 30, align: 'center', spacing: .22, in: span(t, g('airplane', 'G.15') - .2, g('airplane', 'G.15') + .4), out: span(t, tG16 + .1, tG16 + .5) });
        mt(c, 'THE ENGINEERS WHO BUILT IT:', 720, 118, { size: 26, align: 'center', col: SUB, spacing: .18, in: span(t, g('engineers', 'G.16') - .1, g('engineers', 'G.16') + .4), out: span(t, tG18 - .3, tG18 + .1) });
        mt(c, '1 IN 10 DOESN’T LAND', 720, 676, { size: 40, align: 'center', spacing: .1, in: span(t, g('one', 'G.16') - .1, g('one', 'G.16') + .4), out: span(t, tG17 - .1, tG17 + .25) });
        mt(c, 'OR 1 IN 100', 720, 676, { size: 40, align: 'center', spacing: .1, in: span(t, g('one', 'G.17') - .1, g('one', 'G.17') + .35), out: span(t, tG18 - .2, tG18 + .15) });
        mt(c, 'WOULD YOU BOARD?', 720, 118, { size: 30, align: 'center', spacing: .22, in: span(t, g('board', 'G.18') - .3, g('board', 'G.18') + .2), out: span(t, r('G.19') + 1.2, r('G.19') + 1.6) });
        // the board + the wall clock (it keeps changing the number)
        const [txt, t0] = boardText(t);
        B.departures(c, t, span(t, tG15 + .5, tG15 + 1.6), txt, span(t, t0, t0 + .28));
        // you
        const y = youAt(t); if (y.on) {
          const look = y.back ? -.5 : t > tG18 + .3 ? .4 + .1 * Math.sin(t) : .7;
          K.you(c, t, y.x, B.GATE.floor + 4, 300, { walk: y.walking ? K.walkPh(t, y.back ? -.55 : .75) : undefined, dir: 1, look, lean: y.back ? -.06 : 0 });
        }
      }
      // ---- the stage frame (G.07–G.08)
      if (frameOn) {
        B.inset(c, fr, (cc) => { street50(cc, t, hookCam(t), hookL, { v: 'empty', clock: { x: 960, y: 1010, s: 1, rot: -1.38, hh: 2.094, mm: -1.571 } }); });
        B.stageFrame(c, t, fr, 1);
        const lo = span(t, r('G.08') - .45, r('G.08') - .05);
        mt(c, '2050', FR[0], FR[1] - 30, { size: 46, serif: true, in: span(t, r('G.07') + .3, r('G.07') + .9), out: lo });
        mt(c, 'THE STAGE OF THIS FILM', FR[0] + 110, FR[1] - 36, { size: 24, spacing: .2, in: span(t, g('stage', 'G.07') - .1, g('stage', 'G.07') + .4), out: lo });
        mt(c, 'NOT A FORECAST', FR[0] + FR[2], FR[1] + FR[3] + 52, { size: 30, align: 'right', spacing: .2, in: span(t, g('forecast', 'G.07') - .3, g('forecast', 'G.07') + .2), out: lo });
      }
    });
    // source lines (screen space)
    B.src(ctx, 'GEOFFREY HINTON · THE DIARY OF A CEO · JUNE 2025', span(t, r('G.02') - .2, r('G.02') + .4), span(t, r('G.04') - .2, r('G.04') + .2));
    B.src(ctx, 'AI IMPACTS · ESPAI 2024 · 1,580 RESEARCHERS', span(t, r('G.06') + .1, r('G.06') + .6), span(t, r('G.07') + .1, r('G.07') + .5));
    B.src(ctx, 'YANN LECUN · FORTUNE · OCT 2026', span(t, r('G.09') + .4, r('G.09') + .9), span(t, r('G.10') + .4, r('G.10') + .8));
    B.src(ctx, 'BULLETIN OF THE ATOMIC SCIENTISTS · OCT 2026', span(t, r('G.10') + .9, r('G.10') + 1.4), span(t, r('G.14') - .2, r('G.14') + .2));
    B.src(ctx, 'A THOUGHT TEST · NOT DATA', span(t, r('G.16') + .4, r('G.16') + .9), span(t, r('G.19') - .3, r('G.19') + .1));
  }
  const YOUC = AMBER.body;
  // ================================================================ SHOT 1 · the card turns over: Hinton → the plate (C3) → the band
  const G01 = {
    id: 'G.01',
    draw(ctx, t, s) {
      const a = s.a, fold = span(t, c3.end - .05, c3.end + .62);
      if (fold > 0) scene(ctx, t); else K.dusk(ctx, t, { glow: GLOW });
      const cm = xcam(t, [[a, { x: CARD.x, y: CARD.y, z: 1 }], [c3.start - .8, { x: CARD.x, y: CARD.y + 6, z: 1.07 }], [c3.start + .3, { x: CARD.x, y: CARD.y, z: 1.0 }]]);
      const f = quartIO(span(t, a + .1, a + .8)), up = span(t, c3.start - .8, c3.start + .1);
      if (up < 1) xview(ctx, cm, (c) => {
        const k = 1 + .04 * K.bump(t, a + .1, .7);   // the turn lifts the card a little
        if (f < .5) B.adCard(c, t, CARD.x, CARD.y, { sx: Math.cos(Math.PI * f), k });
        else B.nameFace(c, t, CARD.x, CARD.y, { sx: -Math.cos(Math.PI * f), k, lab: span(t, a + .6, a + 1.4), strike: span(t, g('no', 'G.01') - .05, g('no', 'G.01') + .35),
          u: [span(t, g('runs', 'G.01') - .25, g('runs', 'G.01') + .3), span(t, g('Geoffrey', 'G.01') - .1, g('Geoffrey', 'G.01') + .45), span(t, g('Nobel', 'G.01') - .1, g('Nobel', 'G.01') + .4)] });
      });
      // the plate: grows out of the card, folds back into the 10–20 % band of the scale
      const m = fold > 0 ? 1 - fold : up;
      if (m > 0) {
        let from;
        if (fold > 0) { const cs = cam(t), p0 = xpt(cs, sx(10), SC.y - 14), p1 = xpt(cs, sx(20), SC.y + 14); from = [p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]]; }
        else { const p0 = xpt(cm, CARD.x - CARD.w / 2, CARD.y - CARD.h / 2); from = [p0[0], p0[1], CARD.w * cm.z, CARD.h * cm.z]; }
        ctx.save(); ctx.globalAlpha = span(m, 0, .28); clipPlate(ctx, t, TT, 'C3', from, m); ctx.restore();
      }
    },
    out: { k: 'cut' },
  };
  const G02 = {
    id: 'G.02',
    draw(ctx, t) { scene(ctx, t); },
    out: { k: 'fn', fn: B.irisSoft((t) => { const cm = cam(t), [x, y] = xpt(cm, B.GATE.clock[0], B.GATE.clock[1]); return [x, y, B.GATE.clock[2] * cm.z]; }, { pushA: .35, k0: .55, rim: '#e8ecf8' }), lead: .45, dur: 1.25 },
  };
  return [G01, G02];
}
