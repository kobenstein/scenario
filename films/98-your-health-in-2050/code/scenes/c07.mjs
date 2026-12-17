// Film 98 · c07 · B2 (rows 4.19 – 4.33): 4.9 million children · someone at the door · one gap stays open · England's 20 years · the whole
// town · your walk · the planet · a rule for the whole world? (MR 3 at its end).
// G1 '4.19' THE CROWD (WOW): we come out of the word "community": one small figure, the camera pulls back, 49 figures (one = 100,000 children):
//    4.9 million / CHILDREN DIED BEFORE TURNING FIVE / 2024 · UNICEF · 4.20 most of them ring gold: MOST WERE PREVENTABLE / WITH PROVEN,
//    LOW-COST CARE · 4.21 Not a discovery. The crowd folds into a doorway             carrier: PORTAL into the doorway →
// G2 '4.22' A NIGHT DOORWAY: a figure with a backpack knocks; the door opens a crack, light spills: SOMEONE AT THE DOOR
//                                                                                        carrier: PULL (the doorway becomes the PEOPLE cell) →
// G3 '4.23' THE BOARD: PRICE ✓ · PEOPLE ✓ · ONE GAP (flap cells) · OPEN · 4.24 the gap cell cracks; the crack runs down through a rich city's
//    skyline, the two halves part: THE RICHEST COUNTRIES ON EARTH                         carrier: PORTAL into the crack →
// G4 '4.25' ENGLAND (WOW 2): years in good health, women: POOREST AREAS 48.2 · RICHEST AREAS 68.5 (ONS 2022–2024) · 4.26 the bracket: 20 years
//    · 4.27 the outline moves behind both bars: SAME COUNTRY · 4.28 a tall steel bar ENDLESS LIFE FOR A FEW rises and dims away · 4.29 the gap
//    fills gold: THOSE 20 YEARS, FOR EVERYONE                                            carrier: IRIS out of the filled top →
// G5 '4.30' A TOWN PLAN from above: cyan warning dots light at the richer end, then run on to the poorer end: THE WHOLE TOWN
//                                                                                        carrier: PORTAL into the last dot, by a path →
// G6 '4.31' DAWN: you (yellow coat) walk a morning path, the phone in your pocket glows cyan: YOUR RISK · YOUR WALK
//                                                                                        carrier: PULL (the path shrinks onto the globe's top) →
// G7 '4.32' THE GLOBE with one thin amber ring: HEALTH CARE / 4–5 % / OF THE WORLD'S GREENHOUSE GASES (LANCET COUNTDOWN 2024: 4.6 %, 2021 DATA)
//    · 4.33 the type leaves, the ring goes, the globe glides to the centre: A rule for the whole world?
//                                                                                        carrier: HARD CUT at MR 3 on K.globe(ctx, 960, 470, 230, t)
// Every time comes from the words of audio/timing.json (s.w / s.r); no seconds are written here.
import * as K from '../lib/f98_kit.mjs';
import { ease, zoomAt, landIn, sayLine, house } from '../lib/f98_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, halo, lin, rad, T, drift, prng, GOLD, CYAN, INK, STEEL, CAPS, AMBER, NIGHT, PAPER, SUN, VIOLET, COLD } = K;

export default async function c07(Tm, R) {
  // ================================================================ G1 4.9 million children · most preventable · not a discovery
  const GR = { x: 330, y: 300, s: 58, gx: 74, n: 49, cols: 7 }, GY = GR.s * 1.35, GC = [GR.x + 3 * GR.gx, GR.y + 3 * GY - GR.s * .4];
  const DOOR1 = [GR.x - 70, GR.y - 120, 6 * GR.gx + 140, 6 * GY + 150];
  const fold1 = (t, s) => quartIO(span(t, s.b - 1.5, s.b - .45));
  const G1 = { id: '4.19', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, fadeTo: .3, win: (t, s) => { const f = fold1(t, s), cx = DOOR1[0] + DOOR1[2] / 2, w = lerp(DOOR1[2], 250, f); return [cx - w / 2, DOOR1[1], w, DOOR1[3]]; } },
    draw(ctx, t, s) {
      const tFi = s.w('five million'), tCh = s.w('children died'), r20 = s.r('4.20'), tPv = s.w('preventable'), tPr = s.w('proven'), r21 = s.r('4.21'), tDi = s.w('discovery.'), f = fold1(t, s);
      const land = 1 - sineIO(span(t, s.a - .1, s.a + 3.0));
      K.ground(ctx, t, { glow: [760, 480, 1000, .36], col: mixHex(P.blue0, STEEL.deep, .35), stars: 25, seed: 101 });
      ctx.save(); landIn(ctx, land, 1.6, GC[0], GC[1]); zoomAt(ctx, 1 + .03 * span(t, s.a, s.b), 760, 520);
      // the crowd squeezes into a doorway at the end (4.21 → 4.22)
      const cx = DOOR1[0] + DOOR1[2] / 2; ctx.save(); ctx.translate(cx, 0); ctx.scale(lerp(1, .42, f), 1); ctx.translate(-cx, 0);
      K.unitGrid(ctx, t, { x: GR.x, y: GR.y, n: GR.n, cols: GR.cols, s: GR.s, gap: GR.gx, k: GR.n, col: STEEL.lit, u: 1 });
      for (let i = 0; i < 40; i++) {   // most of them: preventable (a gold ring each, from the top left)
        const k = span(t, tPv - .25 + i * .022, tPv + .15 + i * .022); if (k <= 0) continue; const r = Math.floor(i / GR.cols), c = i % GR.cols, x = GR.x + c * GR.gx, y = GR.y + r * GY - GR.s * .42;
        ctx.strokeStyle = rgba(GOLD.lit, .9 * clamp(k * 2)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, GR.s * .5 * (1.3 - .3 * expoOut(k)), 0, 7); ctx.stroke();
      }
      ctx.restore();
      if (f > 0) { const w = lerp(DOOR1[2], 250, f); ctx.strokeStyle = rgba(GOLD.lit, .85 * f); ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(cx - w / 2, DOOR1[1], w, DOOR1[3], [w * .5 * f, w * .5 * f, 4, 4]); ctx.stroke(); }
      caps(ctx, 'ONE FIGURE = 100,000 CHILDREN', GR.x - 30, GR.y + 6 * GY + 60, span(t, tCh, tCh + .5) * (1 - f), { size: 20, col: INK.sub, spacing: .2 });
      ctx.restore();
      const o1 = 1 - span(t, s.b - 1.6, s.b - 1.1);
      big(ctx, [['4.9 million', .2]], 980, 360, 120, span(t, tFi - .1, tFi + .35) * o1);
      caps(ctx, 'CHILDREN DIED BEFORE TURNING FIVE', 986, 432, span(t, tCh - .1, tCh + .4) * o1, { size: 30, col: P.cream, spacing: .2 });
      caps(ctx, 'IN ONE YEAR (2024)', 986, 480, span(t, tCh + .3, tCh + .8) * o1, { size: 20, col: INK.sub, spacing: .2 });
      caps(ctx, 'MOST WERE PREVENTABLE', 986, 590, span(t, tPv - .1, tPv + .35) * o1, { size: 34, col: GOLD.lit, spacing: .22 });
      caps(ctx, 'WITH PROVEN, LOW-COST CARE', 986, 640, span(t, tPr - .1, tPr + .35) * o1, { size: 28, col: P.cream, spacing: .2 });
      big(ctx, [['Not a discovery.', .9]], 986, 770, 84, span(t, tDi - .2, tDi + .2) * (1 - span(t, s.b - .9, s.b - .55)));
      void r20; void r21;
    } };

  // ================================================================ G2 someone at the door
  const DR2 = { x: 1060, y: 250, w: 230, h: 470 }, CELL2 = [790, 404, 256, 144];   // CELL2: the PEOPLE cell in G3 (16:9)
  const G2 = { id: '4.22', out: { k: 'pull', lead: .4, dur: 1.1, fadeFrom: .6, fadeTo: .97, win: CELL2 },
    draw(ctx, t, s) {
      const tDo = s.w('door.'), op = sineIO(span(t, tDo - .2, tDo + .8)), z = 1 + .05 * span(t, s.a, s.b);
      ctx.save(); zoomAt(ctx, z, DR2.x + DR2.w / 2, 520);
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [.5, mixHex(NIGHT.a, P.ind0, .5)], [1, P.night0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      K.stars(ctx, 103, 50, t, [-100, -100, W + 100, 200], .6);
      // the house front (rough plaster), the tin eave, the door
      ctx.fillStyle = lin(ctx, 0, 150, 0, 760, [[0, mixHex(NIGHT.c, AMBER.deep, .15)], [1, mixHex(NIGHT.a, AMBER.deep, .1)]]); ctx.fillRect(600, 170, 1200, 590);
      ctx.fillStyle = K.TIN.base; ctx.beginPath(); ctx.moveTo(560, 182); ctx.lineTo(1840, 150); ctx.lineTo(1840, 172); ctx.lineTo(560, 204); ctx.fill();
      // light spills through the opening door
      if (op > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, DR2.x, 0, DR2.x - 520, 0, [[0, rgba(AMBER.lit, .45 * op)], [1, rgba(AMBER.lit, 0)]]); ctx.beginPath(); ctx.moveTo(DR2.x, DR2.y); ctx.lineTo(DR2.x, DR2.y + DR2.h); ctx.lineTo(DR2.x - 560, 900); ctx.lineTo(DR2.x - 300 * op, 900); ctx.closePath(); ctx.fill(); ctx.restore(); }
      ctx.fillStyle = mixHex(AMBER.lit, AMBER.core, .3); ctx.fillRect(DR2.x, DR2.y, DR2.w, DR2.h);
      halo(ctx, DR2.x + DR2.w / 2, DR2.y + DR2.h / 2, 260, .25 + .3 * op, rgba(AMBER.lit, 1), AMBER.core);
      const dw = DR2.w * (1 - .55 * op); ctx.fillStyle = mixHex(AMBER.shade, NIGHT.a, .45); ctx.fillRect(DR2.x + DR2.w - dw, DR2.y, dw, DR2.h);
      ctx.fillStyle = rgba(AMBER.lit, .6); ctx.beginPath(); ctx.arc(DR2.x + DR2.w - dw + 22, DR2.y + DR2.h * .52, 6, 0, 7); ctx.fill();
      ctx.strokeStyle = mixHex(NIGHT.edge, AMBER.deep, .3); ctx.lineWidth = 14; ctx.strokeRect(DR2.x - 7, DR2.y - 7, DR2.w + 14, DR2.h + 7);
      ctx.fillStyle = mixHex(NIGHT.a, P.night0, .5); ctx.fillRect(-W, 760, W * 3, H);
      // the figure with a backpack knocks (the forearm taps twice, then the door gives)
      const knock = op > 0 ? 0 : .22 * Math.max(0, Math.sin(t * 9)) ** 3;
      K.akinyi(ctx, 840, 760, 500, { pose: 'stand', dir: 1, armR: [1.75, 2.35 - knock], look: .1, a: 1 });
      ctx.restore();
      caps(ctx, 'SOMEONE AT THE DOOR', 960, 860 - 40, span(t, tDo - .3, tDo + .2), { size: 36, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  // ================================================================ G3 one gap stays open · it runs through the richest countries
  const P3 = [{ x: 170, w: 'PRICE' }, { x: 800, w: 'PEOPLE' }, { x: 1300, w: 'ONE GAP' }], FS = 56, CY3 = 420;
  const crackX = (y) => 1440 + 26 * Math.sin(y * .045) + 14 * Math.sin(y * .13);
  const G3 = { id: '4.23', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, fadeTo: .3, win: [1400, 600, 90, 230] },
    draw(ctx, t, s) {
      const tFa = s.w('fair prices'), tAk = s.w('Akinyi on'), tGa = s.w('one gap'), tOp = s.w('open.'), r24 = s.r('4.24'), tRi = s.w('richest'), tEa = s.w('Earth.');
      const cr = span(t, r24 - .1, r24 + 1.1), sky = quartIO(span(t, r24 - .3, r24 + .9)), part = sineIO(span(t, tRi - .2, tRi + .8));
      K.ground(ctx, t, { glow: [960, 460, 1100, .36], stars: 25, seed: 105 });
      ctx.save(); zoomAt(ctx, 1 + .03 * span(t, s.a, s.b) - .06 * sky, 960, 470); ctx.translate(0, -120 * sky);
      ctx.fillStyle = rgba(NIGHT.a, .9); ctx.beginPath(); ctx.roundRect(110, CY3 - 60, 1700, 210, 16); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .35); ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = rgba(GOLD.base, .85); ctx.fillRect(110, CY3 - 60, 1700, 8); caps(ctx, 'FOR 2050 · STATUS', 140, CY3 - 24, 1, { size: 18, col: GOLD.lit, spacing: .3 });
      const us = [span(t, tFa - .25, tFa + .45), span(t, tAk - .25, tAk + .45), span(t, tGa - .25, tGa + .5)];
      P3.forEach((p, i) => { const w = K.flapText(ctx, p.x, CY3, FS, ' '.repeat(p.w.length), p.w, us[i], { seed: 7 + i, warm: i === 2 ? [] : [] });
        if (i < 2) K.uiCheck(ctx, p.x + w + 44, CY3 + FS * .6, 44, GOLD.lit, span(us[i], .6, 1));
        else caps(ctx, 'OPEN', p.x + w + 30, CY3 + FS * .82, span(t, tOp - .15, tOp + .25), { size: 40, col: STEEL.lit, spacing: .2 }); });
      // under the board, a street: on "an Akinyi on every street" a health worker steps up to each door, left to right (the door lights);
      // when the rich skyline rises (4.24) the street sinks away under it
      const sk = 1 - sineIO(span(t, r24 - .4, r24 + .6)); if (sk > 0) { ctx.save(); ctx.globalAlpha *= sk; ctx.translate(0, 260 * (1 - sk));
        for (let i = 0; i < 9; i++) { const hx = 215 + i * 186, hb = 812, ak = expoOut(span(t, tAk - .3 + i * .07, tAk + .3 + i * .07));
          house(ctx, hx, hb, 150, mixHex(NIGHT.c, P.ind0, .3 + .1 * (i % 3)), 1);
          ctx.fillStyle = mixHex(P.night0, AMBER.lit, .85 * ak); ctx.fillRect(hx - 17, hb - 72, 34, 72);   // the door: dark, then lit when she knocks
          if (ak > 0) { halo(ctx, hx, hb - 40, 90, .45 * ak, rgba(AMBER.lit, 1), AMBER.core);
            K.akinyi(ctx, hx + 34 + 18 * (1 - ak), hb, 104, { pose: 'stand', dir: -1, a: clamp(ak * 2), look: -.1, rim: AMBER.lit }); } }
        ctx.fillStyle = rgba(CAPS.lit, .12); ctx.fillRect(110, 812, 1700, 2); ctx.restore(); }
      // the crack: out of the gap cell, down through a rich city's skyline; the halves part
      const pts = []; for (let y = CY3 + 66; y <= CY3 + 66 + 560 * cr; y += 10) pts.push([crackX(y), y]);
      if (sky > 0) {
        const r = prng(31), blds = []; let x = 140; while (x < 1800) { const w = 70 + r() * 80, h = 150 + r() * 260 * (1 - Math.abs(x - 1100) / 1400); blds.push([x, w, h, r()]); x += w + 6 + r() * 10; }
        const base = 980, drawSide = (side) => { ctx.save(); ctx.beginPath(); if (side < 0) { ctx.moveTo(-W, 0); pts.forEach((p) => ctx.lineTo(...p)); ctx.lineTo(crackX(H * 2), H * 2); ctx.lineTo(-W, H * 2); } else { ctx.moveTo(W * 2, 0); pts.forEach((p) => ctx.lineTo(...p)); ctx.lineTo(crackX(H * 2), H * 2); ctx.lineTo(W * 2, H * 2); } ctx.closePath(); if (pts.length > 1) ctx.clip();
          ctx.translate(side * 26 * part, 0);
          for (const [bx, bw, bh, sh] of blds) { const top = base - bh * sky; ctx.fillStyle = mixHex(NIGHT.c, P.night0, .2 + .3 * sh); ctx.fillRect(bx, top, bw, bh + 20); if (sh > .7) { ctx.fillRect(bx + bw * .4, top - 40, bw * .2, 40); }
            for (let wy = top + 16; wy < base - 10; wy += 26) for (let wx = bx + 10; wx < bx + bw - 12; wx += 18) { const on = ((wx * 7 + wy * 3) % 11) > 3; ctx.fillStyle = on ? rgba(mixHex(GOLD.lit, STEEL.lit, sh), .75) : rgba(P.night0, .5); ctx.fillRect(wx, wy, 8, 12); } }
          ctx.restore(); };
        drawSide(-1); drawSide(1);
      }
      if (pts.length > 1) { ctx.strokeStyle = rgba(STEEL.core, .9); ctx.lineWidth = 4; ctx.shadowColor = rgba(STEEL.lit, .8); ctx.shadowBlur = 12; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke(); ctx.shadowBlur = 0; }
      ctx.restore();
      caps(ctx, 'THROUGH THE RICHEST COUNTRIES ON EARTH', 960, 176, span(t, tRi - .2, tRi + .3) * (1 - span(t, s.b - .6, s.b - .3)), { size: 32, col: P.cream, align: 'center', spacing: .24 });
      void tEa;
    } };

  // ================================================================ G4 England: 20 years in good health
  const XB = [880, 1140], BASE = 760, HH = 520, KK = HH / 70, V = [48.2, 68.5], BW = 150, Y0 = BASE - V[0] * KK, Y1 = BASE - V[1] * KK;
  const G4 = { id: '4.25', out: { k: 'iris', lead: .45, dur: 1.05, pushA: .45, c: (t, s) => { const fz = 1 + .03 * span(t, s.a, s.b); return [960 + (XB[0] - 960) * fz, 520 + (Y1 - 520) * fz, 40]; } },
    draw(ctx, t, s) {
      const tPo = s.w('poorest'), tRi = s.w('richest.'), r26 = s.r('4.26'), r27 = s.r('4.27'), r28 = s.r('4.28'), tEn = s.w('endless'), tFew = s.w('a few.'), r29 = s.r('4.29'), tEv = s.w('everyone.');
      K.ground(ctx, t, { glow: [1000, 480, 1100, .36], stars: 25, seed: 107 });
      ctx.save(); zoomAt(ctx, 1 + .03 * span(t, s.a, s.b), 960, 520);
      // England beside the bars; on "same country" its outline warms to gold (both bars are inside it)
      const sc = span(t, r27 - .2, r27 + .5) * (1 - .6 * span(t, r28 - .5, r28 + .3));
      K.outline(ctx, 'england', 330, 480, 560, t, { u: span(t, s.a - .2, s.a + 1.2), fill: .45 + .15 * sc, col: mixHex(STEEL.lit, GOLD.lit, .8 * sc) });
      caps(ctx, 'ENGLAND', 330, 520, span(t, s.a + .2, s.a + .8), { size: 28, col: mixHex(P.cream, GOLD.lit, sc), align: 'center', spacing: .3 });
      // the two bars (one hue), each on its word
      ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(XB[0] - 160, BASE, 580, 2);   // the zero line
      T(ctx, '0', XB[0] - 176, BASE + 9, { size: 24, weight: 600, col: INK.sub, align: 'right', a: span(t, tPo - .4, tPo + .1) });
      [tPo, tRi].forEach((tw, i) => { const u = expoOut(span(t, tw - .2, tw + .7)), hh = V[i] * KK * u; if (u <= 0) return; ctx.fillStyle = mixHex(GOLD.lit, GOLD.shade, i ? 0 : .35); ctx.beginPath(); ctx.roundRect(XB[i] - BW / 2, BASE - hh, BW, hh, [6, 6, 0, 0]); ctx.fill();
        T(ctx, V[i].toFixed(1), XB[i], BASE - hh - 22, { size: 54, serif: true, col: P.cream, align: 'center', a: span(u, .5, 1) });
        caps(ctx, i ? 'RICHEST AREAS' : 'POOREST AREAS', XB[i], BASE + 40, span(u, .2, .6), { size: 20, col: P.cream, align: 'center' }); });
      // 4.26 the bracket · 4.29 the gap fills gold
      const g = span(t, r26 - .15, r26 + .5), bx = XB[0] - BW / 2 - 40, fill = sineIO(span(t, r29 - .1, r29 + 1.1));
      if (g > 0) { ctx.strokeStyle = rgba(GOLD.core, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + 14, Y0); ctx.lineTo(bx, Y0); ctx.lineTo(bx, lerp(Y0, Y1, sineIO(g))); if (g >= 1) ctx.lineTo(bx + 14, Y1); ctx.stroke();
        ctx.save(); ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(GOLD.lit, .5 * g); ctx.beginPath(); ctx.moveTo(XB[0] - BW / 2, Y1); ctx.lineTo(XB[1] - BW / 2, Y1); ctx.stroke(); ctx.restore(); }
      if (fill > 0) { halo(ctx, XB[0], lerp(Y0, Y1, fill), 120, .4 * fill, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = rgba(GOLD.lit, .85); ctx.beginPath(); ctx.roundRect(XB[0] - BW / 2, lerp(Y0, Y1, fill), BW, Y0 - lerp(Y0, Y1, fill), [6, 6, 0, 0]); ctx.fill(); }
      // 4.28 a tall steel bar for a few: it rises, then dims away
      const tb = expoOut(span(t, tEn - .25, tEn + .6)), dim = span(t, tFew + .1, tFew + 1.0); if (tb > 0 && dim < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - dim; const top = lerp(BASE, 150, tb); ctx.fillStyle = lin(ctx, 0, top, 0, BASE, [[0, rgba(STEEL.lit, .1)], [1, rgba(STEEL.base, .7)]]); ctx.beginPath(); ctx.roundRect(1440 - 60, top, 120, BASE - top, [6, 6, 0, 0]); ctx.fill(); ctx.restore();
        caps(ctx, 'ENDLESS LIFE', 1440, BASE + 40, tb * (1 - dim), { size: 20, col: STEEL.lit, align: 'center', spacing: .2 }); caps(ctx, 'FOR A FEW', 1440, BASE + 68, tb * (1 - dim), { size: 20, col: STEEL.lit, align: 'center', spacing: .2 }); }
      ctx.restore();
      caps(ctx, 'YEARS IN GOOD HEALTH · WOMEN', 960, 124, span(t, s.a + .1, s.a + .7), { size: 30, col: P.cream, align: 'center', spacing: .26 });
      const t20 = span(t, r26 - .1, r26 + .3) * (1 - span(t, r28 - .4, r28 - .1)); big(ctx, [['20 years', .9]], 300, (Y0 + Y1) / 2 + 40, 104, t20);
      caps(ctx, 'SAME COUNTRY', 300, (Y0 + Y1) / 2 + 110, span(t, r27 - .1, r27 + .3) * (1 - span(t, r28 - .4, r28 - .1)), { size: 32, col: GOLD.lit, spacing: .3 });
      caps(ctx, 'THOSE 20 YEARS,', 300, (Y0 + Y1) / 2 + 20, span(t, r29 + .1, r29 + .5), { size: 34, col: GOLD.lit, spacing: .26 });
      caps(ctx, 'FOR EVERYONE', 300, (Y0 + Y1) / 2 + 70, span(t, tEv - .15, tEv + .25), { size: 34, col: GOLD.lit, spacing: .26 });
    } };

  // ================================================================ G5 the warnings run on to the poorer end of town
  const BL = { x: 200, y: 260, w: 112, h: 92, gx: 128, gy: 108, cols: 12, rows: 5 };
  const LAST = [BL.x + 11 * BL.gx + BL.w * .5, BL.y + 4 * BL.gy + BL.h * .55];
  const G5 = { id: '4.30', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, fadeTo: .3, win: [LAST[0] - 16, LAST[1] - 9, 32, 18] },
    draw(ctx, t, s) {
      const tWa = s.w('warnings'), tCa = s.w('can\'t stop'), tTo = s.w('town.'), spread = lerp(3.2, 12.2, sineIO(span(t, tCa - .3, tTo + .2)));
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, mixHex(NIGHT.a, P.night0, .3)], [1, P.night0]]); ctx.fillRect(0, 0, W, H);
      ctx.save(); zoomAt(ctx, 1.02 + .05 * span(t, s.a, s.b), LAST[0] - 300, LAST[1] - 100);
      const r = prng(41);
      for (let c = 0; c < BL.cols; c++) for (let rw = 0; rw < BL.rows; rw++) {
        const x = BL.x + c * BL.gx, y = BL.y + rw * BL.gy, rich = 1 - c / 11, n = rich > .66 ? 2 : rich > .33 ? 4 : 6;
        ctx.fillStyle = mixHex(NIGHT.b, NIGHT.d, .3 + .4 * rich); ctx.beginPath(); ctx.roundRect(x, y, BL.w, BL.h, 6); ctx.fill();
        for (let j = 0; j < n; j++) { const cw = BL.w / (n > 2 ? n / 2 : n) - 8, chh = n > 2 ? BL.h / 2 - 8 : BL.h - 16, hx = x + 4 + (j % (n > 2 ? n / 2 : n)) * (cw + 8), hy = y + 4 + (n > 2 ? Math.floor(j / (n / 2)) * (chh + 8) : 4);
          ctx.fillStyle = mixHex(NIGHT.c, GOLD.shade, .35 * rich); ctx.fillRect(hx, hy, cw, chh);
          const ws = r(), lit = c + ws * .9 < spread && (r() < .55 || (c === 11 && rw === 4 && j === n - 1)), on = span(t, tWa - .3 + c * .05, tWa + .1 + c * .05);
          if (lit && on > 0 && !(c === 11 && rw === 4)) { const px = hx + cw / 2, py = hy + chh / 2; halo(ctx, px, py, 34, .7 * on, rgba(CYAN.body, 1), CYAN.core); ctx.fillStyle = rgba(CYAN.core, on); ctx.beginPath(); ctx.arc(px, py, 6.5, 0, 7); ctx.fill(); } }
      }
      // the last dot, by a path out of town at the poorer end
      ctx.save(); ctx.setLineDash([6, 10]); ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(LAST[0], LAST[1]); ctx.bezierCurveTo(LAST[0] + 60, LAST[1] + 60, LAST[0] + 160, LAST[1] + 20, W + 60, LAST[1] + 90); ctx.stroke(); ctx.restore();
      const ld = span(t, tTo - .3, tTo + .1); if (ld > 0) { halo(ctx, LAST[0], LAST[1], 34, .7 * ld, rgba(CYAN.body, 1), CYAN.core); ctx.fillStyle = rgba(CYAN.core, ld); ctx.beginPath(); ctx.arc(LAST[0], LAST[1], 6, 0, 7); ctx.fill(); }
      ctx.restore();
      caps(ctx, 'RICHER END', 330, 230, span(t, s.a, s.a + .6), { size: 26, col: GOLD.lit, align: 'center', spacing: .26 });
      caps(ctx, 'POORER END', 1500, 230, span(t, s.a + .2, s.a + .8), { size: 26, col: P.cream, align: 'center', spacing: .26 });
      caps(ctx, 'WARNINGS FOR THE WHOLE TOWN', 960, 830, span(t, tTo - .2, tTo + .3), { size: 34, col: CYAN.body, align: 'center', spacing: .26 });
    } };

  // ================================================================ G6 your risk, your walk (dawn)
  const GLOBE0 = [700, 470, 230];
  const pathP = (p) => { const x = lerp(-100, 1500, p), y = 900 - 420 * Math.sin(p * Math.PI * .5) + 40 * Math.sin(p * 7); return [x, y]; };
  const G6 = { id: '4.31', out: { k: 'pull', lead: .4, dur: 1.15, fadeFrom: .6, fadeTo: .97, win: [GLOBE0[0] - 40, GLOBE0[1] - GLOBE0[2] - 4, 80, 45] },
    draw(ctx, t, s) {
      const tRi = s.w('name your risk'), tWa = s.w('walk'), p = lerp(.3, .52, span(t, s.a - .5, s.b + .3)), [yx, yy] = pathP(p), h = lerp(240, 190, p);
      ctx.fillStyle = lin(ctx, 0, 0, 0, 760, [[0, VIOLET.a], [.55, mixHex(VIOLET.c, SUN.deep, .35)], [1, mixHex(SUN.haze, SUN.gold, .4)]]); ctx.fillRect(0, 0, W, H);
      halo(ctx, 1500, 640, 420, .55, rgba(SUN.hot, 1), SUN.core);
      ctx.save(); zoomAt(ctx, 1 + .04 * span(t, s.a, s.b), yx, yy - 100);
      const hill = (y0, amp, f, ph, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-W, H * 2); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, y0 - amp * Math.sin(x * f + ph)); ctx.lineTo(W * 2, H * 2); ctx.closePath(); ctx.fill(); };
      hill(640, 50, .003, 1, mixHex(VIOLET.b, SUN.deep, .25)); hill(760, 80, .0024, 2.2, mixHex(VIOLET.a, P.night0, .3));
      ctx.strokeStyle = rgba(SUN.hot, .35); ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const [x, y] = pathP(i / 60); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      K.you(ctx, yx, yy, h, { pose: 'walk', walk: t * 5.2, dir: 1, look: .1 });
      const ph = .6 + .4 * Math.sin(t * 3) ** 2; halo(ctx, yx + h * .05, yy - h * .42, 60 * ph, .55 * ph, rgba(CYAN.body, 1), CYAN.core);
      ctx.restore();
      caps(ctx, 'AN A.I. CAN NAME YOUR RISK', 960, 200, span(t, tRi - .5, tRi + .1), { size: 30, col: CYAN.body, align: 'center', spacing: .26 });
      sayLine(ctx, t, [['The', tWa - .45], ['walk', tWa, .95], ['is', tWa + .3], ['yours.', tWa + .5, .9]], 960, 290, 80, { align: 'center' });
    } };

  // ================================================================ G7 the planet · a rule for the whole world? (MR 3: hard cut on the globe)
  const G7 = { id: '4.32', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tPl = s.w('planet'), tHc = s.w('health care'), tFo = s.w('four to'), tGr = s.w('greenhouse'), r33 = s.r('4.33'), gl = sineIO(span(t, r33 + .2, s.b - .35)), out = 1 - span(t, r33 - .2, r33 + .25);
      K.ground(ctx, t, { glow: [lerp(700, 960, gl), 470, lerp(900, 1008, gl), lerp(.3, .5, gl)], stars: 60, seed: 81 });   // ends on exactly B3's 5.01 ground (same seed, glow): the MR 3 cut changes nothing but the cards
      const ring = span(t, tGr - .3, tGr + 1.0) * (1 - span(t, r33 + .2, s.b - .8));
      K.globe(ctx, lerp(GLOBE0[0], 960, gl), GLOBE0[1], GLOBE0[2], t, ring > 0 ? { ring } : {});
      caps(ctx, 'EVERY ILLNESS PREVENTED SPARES THE PLANET', 1040, 290, span(t, tPl - .3, tPl + .2) * out, { size: 22, col: INK.sub, spacing: .2 });
      caps(ctx, 'HEALTH CARE CAUSES', 1040, 370, span(t, tHc - .15, tHc + .3) * out, { size: 30, col: P.cream, spacing: .24 });
      big(ctx, [['4–5 %', .9]], 1034, 520, 150, span(t, tFo - .15, tFo + .3) * out);
      caps(ctx, 'OF THE WORLD\'S GREENHOUSE GASES', 1040, 586, span(t, tGr - .15, tGr + .3) * out, { size: 30, col: AMBER.lit, spacing: .2 });
      caps(ctx, 'LANCET COUNTDOWN 2024: 4.6 % (2021 DATA)', 1040, 634, span(t, tGr + .3, tGr + .8) * out, { size: 18, col: INK.sub, spacing: .18 });
      sayLine(ctx, t, [['A', s.w('a rule')], ['rule', s.w('rule for')], ['for', s.w('for the whole')], ['the', s.w('the whole')], ['whole', s.w('whole world'), .9], ['world?', s.w('world?', 1), .9]], 960, 820, 72, { align: 'center', out: 1 - span(t, s.b - .55, s.b - .25) });
    } };

  return [G1, G2, G3, G4, G5, G6, G7];
}
