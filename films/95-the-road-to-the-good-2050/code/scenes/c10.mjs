// Film 95 · c10 (B3): 7.35–END · TODAY: three next steps · the KERNSATZ on the road · subscribe 2 · the making · the lever on the kitchen
// table · the 15 s end picture.
// N '7.35' THE KITCHEN TABLE OF TODAY (the HUD shows TODAY under 2050): 7.36–7.38 three calm step cards, each on its sentence
//                                                                   carrier: PORTAL through the kitchen window into the evening →
// O '7.39' THE LEITBILD AT EVENING, FROM ABOVE (visit 4 of 4): all eight levers standing, the lit kitchen window by lever 1; the KERNSATZ
//    card THE EARLIER WE DECIDE, THE CHEAPER IT GETS. ("earlier" warm)       carrier: PORTAL along the road into the sun →
// P '7.40' SUBSCRIBE 2: the street at dusk on a living Earth (trees, a field, birds) · 7.42 a quiet subscribe light (no logo)
//                                                                   carrier: PORTAL into a lit window →
// Q '7.43' THE MAKING: a desk with sketches of this film's road, map and lever · 7.45 PINNED COMMENT (a small pinned note)
//                                                                   carrier: PORTAL into the lever sketch →
// R '7.46' THE KITCHEN TABLE: the small lever glows · 7.47 the machine's beam rests short of it · 7.48 your hand near the lever · 7.49 the
//    lever clicks                                                   carrier: PULL, the kitchen shrinks into the lit window by the road →
// S 'END' THE END PICTURE (15 s, calm): the road at evening from above, all eight levers standing, the first glowing by the lit kitchen
//    window; the kernsatz small at the top; left and right thirds free for the end-screen elements.
import * as K from '../lib/f95_kit.mjs';
import * as B3 from '../lib/f95_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, caps, big, GOLD, CYAN, INK, STEEL, NIGHT, SUN, ROAD, KT, ST, PAPER } = K;
const { sayLine, zoomAt, zr, zp } = B3;
const KWIN = [260, 150, 380, 420];

// the evening road from above (O and S share it): the picture is lifted and slightly reduced around the sun so more road shows
const EV = { z: .84, fx: ROAD.sx, fy: 150, lift: -40 };
const HOUSE = { u: .38, side: -1, dx: 520, h: 440 };   // up the road, so lever 1 stands clear of it and the left third stays free
const LV1 = (() => { const p = K.roadAt(.27); return [p.x - p.hw - 18 * p.s, p.y, 300 * p.s + 12]; })();   // lever 1, drawn by the lit window
const evCam = (t, k = 1) => ({ x: K.drift(t, 5 * k, 1), y: K.drift(t, 2.5 * k, 3) });
function evening(ctx, t, o = {}) {
  const cam = evCam(t, o.calm ? .6 : 1); ctx.save(); zoomAt(ctx, EV.z, EV.fx, EV.fy); ctx.translate(0, EV.lift);
  K.roadView(ctx, t, { cam, sun: .3, stars: 1, travel: t * (o.calm ? .12 : .25), you: { u: .05, h: 120, dx: -120, look: .3 }, milestones: o.calm ? 0 : 1, years: [2026, 2027, 2035, 2040, 2045, 2050], levers: [0, 1, 1, 1, 1, 1, 1, 1], lit: [0, .25, .25, .25, .25, .25, .25, .25] });
  B3.roadHouse(ctx, t, { cam, ...HOUSE, window: 1 });
  K.view(ctx, cam, 1, () => { if (o.calm) K.halo(ctx, LV1[0], LV1[1] - LV1[2] * .5, LV1[2] * 1.4, .5 + .1 * Math.sin(t * .9), rgba(GOLD.lit, 1), GOLD.core); K.lever(ctx, LV1[0], LV1[1], LV1[2], t, { throw: o.first ?? 0, lit: .5 + .5 * (o.glow ?? 1), n: 1 }); });
  ctx.restore();
}
const evWin = (t, calm) => { const r = B3.houseWin(evCam(t, calm ? .6 : 1), HOUSE), m = (x, y) => [EV.fx + (x - EV.fx) * EV.z, EV.fy + (y + EV.lift - EV.fy) * EV.z]; const p = m(r[0], r[1]), q = m(r[0] + r[2], r[1] + r[3]); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; };

export default async function c10(Tm, R) {
  // ================================================================ N today: three next steps
  const CARDS = [['7.36', 1, 'TONIGHT', 'The settings'], ['7.37', 2, 'AT YOUR COUNCIL', 'What does the town keep?'], ['7.38', 3, 'ASK', 'Where are the triggers?']];
  const nZ = (t, s) => 1 + .05 * sineIO(span(t, s.a - .5, s.b + .5));
  const N = { id: '7.35', out: { k: 'portal', lead: .5, dur: 1.15, ease: sineIO, radius: 4, win: (t, s) => zr([KWIN[0] + 14, KWIN[1] + 14, KWIN[2] - 28, KWIN[3] - 28], nZ(t, s), 960, 560) },
    draw(ctx, t, s) {
      const z = nZ(t, s), out = span(t, s.r('7.39') - 1.0, s.r('7.39') - .45), cu = (i) => span(t, s.r(CARDS[i][0]) - .1, s.r(CARDS[i][0]) + .7) * (1 - out);
      ctx.save(); zoomAt(ctx, z, 960, 560);
      K.kitchenTable(ctx, t, { cam: { x: K.drift(t, 5, 2), y: K.drift(t, 2, 5) }, warm: 0, you: { look: .08 }, tablet: .8, lever: { throw: 0, lit: .45 } });
      ctx.restore();
      const dk = .45 * clamp(cu(0) * 2); if (dk > 0) { ctx.fillStyle = rgba(P.night0, dk); ctx.fillRect(0, 0, W, H); }
      caps(ctx, 'THE CHEAPEST YEAR IS THE NEXT ONE', 960, 200, span(t, s.a, s.a + .5) * (1 - span(t, s.r('7.36') - .4, s.r('7.36'))), { size: 26, col: GOLD.lit, align: 'center', spacing: .28 });
      CARDS.forEach(([id, n, head, body], i) => B3.stepCard(ctx, t, 130 + i * 570, 200, 520, n, head, body, cu(i), { dim: i < 2 ? span(t, s.r(CARDS[i + 1][0]) - .1, s.r(CARDS[i + 1][0]) + .5) : 0 }));
    } };

  // ================================================================ O the kernsatz on the road
  const O = { id: '7.39', out: { k: 'portal', lead: .45, dur: 1.15, ease: sineIO, win: () => { const sx = EV.fx + (ROAD.sx - EV.fx) * EV.z, sy = EV.fy + (ROAD.hor + EV.lift - 10 - EV.fy) * EV.z, w = 300, h = w * 9 / 16; return [sx - w / 2, sy - h * .55, w, h]; } },
    draw(ctx, t, s) {
      const tE = s.w('earlier'), tC = s.w('cheaper');
      evening(ctx, t, { glow: span(t, s.a, s.a + 1) });
      sayLine(ctx, t, [['The', tE - .2], ['earlier', tE, .95], ['we', tE + .3], ['decide,', tE + .45]], 960, 172, 76, { align: 'center', out: 1 - span(t, s.b - .7, s.b - .3) });
      sayLine(ctx, t, [['the', tC - .2], ['cheaper', tC], ['it', tC + .25], ['gets.', tC + .4]], 960, 258, 76, { align: 'center', out: 1 - span(t, s.b - .7, s.b - .3) });
    } };

  // ================================================================ P subscribe 2: the street on a living Earth
  const pCam = (t, s) => ({ x: K.drift(t, 8, 2) + 110 * sineIO(span(t, s.a - .5, s.b + .5)), y: K.drift(t, 3, 6) });
  const pWin = (cam) => { const r = K.prng(50), hs = []; let x = -60; for (let i = 0; i < 8; i++) { const w = 200 + r() * 90, h = 170 + r() * 70; hs.push([x, w, h]); x += w + 30 + r() * 30; } const [hx, hw, hh] = hs[5]; return K.viewRect(cam, 1, hx + hw * .18, ST.gy - hh + hh * .2, hw * .2, hh * .24); };
  const pZ = (t, s) => 1.02 + .05 * sineIO(span(t, s.a - .8, s.b + .5));
  const Pp = { id: '7.40', out: { k: 'portal', lead: .6, dur: 1.6, ease: sineIO, radius: 3, win: (t, s) => { const r = pWin(pCam(t, s)); return zr([r[0] - 210, r[1] + 95, r[2], r[3]], pZ(t, s), 820, 620); } },
    draw(ctx, t, s) {
      const tL = s.w('less suffering'), tM = s.w('more flourishing'), tE = s.w('living Earth'), tS = s.r('7.42'), z = pZ(t, s), cam = pCam(t, s);
      ctx.save(); zoomAt(ctx, z, 820, 620); ctx.translate(-210, 95);   // the street's disc stays clear of the year counter
      K.street2050(ctx, t, { cam, people: 1, yours: .4, machine: .55, helpers: .6, sketch: 0 });
      K.view(ctx, cam, 1.25, () => {   // a living Earth in front: a field, round trees, grass
        ctx.fillStyle = K.lin(ctx, 0, 900, 0, H + 200, [[0, mixHex(NIGHT.c, '#3f6b5a', .35)], [1, P.night0]]); ctx.fillRect(-W, 905, W * 3, H);
        ctx.strokeStyle = rgba(mixHex('#7fae8e', SUN.hot, .3), .25); ctx.lineWidth = 2; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-200, 930 + i * 22); ctx.quadraticCurveTo(960, 915 + i * 26, W + 200, 930 + i * 22); ctx.stroke(); }
        for (const [tx, ts] of [[90, 120], [1780, 140], [1500, 90]]) { ctx.fillStyle = mixHex(NIGHT.c, P.night0, .3); ctx.fillRect(tx - 6, 905 - ts, 12, ts); ctx.fillStyle = mixHex(NIGHT.d, '#3f6b5a', .45); ctx.beginPath(); ctx.arc(tx + K.drift(t, 2, tx), 905 - ts * 1.2, ts * .55, 0, 7); ctx.fill(); ctx.fillStyle = rgba(SUN.hot, .14); ctx.beginPath(); ctx.arc(tx - ts * .15, 905 - ts * 1.35, ts * .3, 0, 7); ctx.fill(); }
      });
      // birds crossing the sky (living, slow)
      for (let i = 0; i < 6; i++) { const bx = ((t * 38 + i * 260) % 2400) - 240, by = 180 + 40 * Math.sin(i * 1.7) + 6 * Math.sin(t * .8 + i), fl = Math.sin(t * 6 + i) * 5; ctx.strokeStyle = rgba(NIGHT.a, .8); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(bx - 10, by - fl); ctx.lineTo(bx, by); ctx.lineTo(bx + 10, by - fl); ctx.stroke(); }
      ctx.restore();
      const o = 1 - span(t, s.r('7.41') - .3, s.r('7.41'));
      caps(ctx, 'LESS SUFFERING', 700, 250, span(t, tL - .1, tL + .3) * o, { size: 28, col: P.cream, align: 'center', spacing: .3 });
      caps(ctx, 'MORE FLOURISHING', 700, 300, span(t, tM - .1, tM + .3) * o, { size: 28, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, 'ON A LIVING EARTH', 700, 350, span(t, tE - .1, tE + .3) * o, { size: 28, col: P.cream, align: 'center', spacing: .3 });
      B3.subscribeLight(ctx, t, 700, 300, span(t, tS - .15, tS + .5));
    } };

  // ================================================================ Q the making
  const LS = [1250, 150, 230, 250];   // the lever sketch on the wall
  const qZ = (t, s) => 1.0 + .06 * sineIO(span(t, s.a - .5, s.b + .5));
  const Q = { id: '7.43', out: { k: 'portal', lead: .55, dur: 1.5, ease: sineIO, radius: 4, win: (t, s) => zr(LS, qZ(t, s), 960, 520) },
    draw(ctx, t, s) {
      const t44 = s.r('7.44'), t45 = s.r('7.45'), tP = s.w('pinned'), z = qZ(t, s);
      ctx.save(); zoomAt(ctx, z, 960, 520);
      K.ground(ctx, t, { glow: [900, 380, 900, .3], stars: 0, low: NIGHT.c });
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, 800, [[0, mixHex(P.night0, NIGHT.b, .5)], [1, mixHex(NIGHT.c, GOLD.shade, .15)]]); ctx.fillRect(-100, -100, W + 200, 900);
      B3.sketchSheet(ctx, t, 460, 170, 330, 230, 'road', span(t, s.a - .3, s.a + 1.6), { rot: -.03 });
      B3.sketchSheet(ctx, t, 850, 130, 340, 210, 'map', span(t, s.a + .2, s.a + 2.0), { rot: .015 });
      B3.sketchSheet(ctx, t, LS[0], LS[1], LS[2], LS[3], 'lever', span(t, s.a + .5, s.a + 2.2), { rot: .02 });
      ctx.fillStyle = K.lin(ctx, 0, 790, 0, H + 100, [[0, mixHex(NIGHT.c, GOLD.shade, .2)], [1, P.night0]]); ctx.fillRect(-100, 800, W + 200, H);
      K.desk(ctx, 900, 820, 600, t, { lamp: .75 + .25 * span(t, t44 - .2, t44 + .6), screen: 1, empty: true, screenFn: (c, x, y, w, h) => { c.fillStyle = rgba(GOLD.lit, .7); c.fillRect(x + 12, y + h * .6, (w - 24) * span(t, s.a, s.a + 3), 4); for (let i = 0; i < 8; i++) { if (span(t, s.a + .4 * i, s.a + .4 * i + .3) <= 0) continue; const lx = x + 22 + i * (w - 50) / 8; c.strokeStyle = rgba(P.cream, .8); c.lineWidth = 2; c.beginPath(); c.moveTo(lx, y + h * .6); c.lineTo(lx + 6, y + h * .3); c.stroke(); } } });
      // the pinned note (quiet: no logo, no button)
      const pn = span(t, t45 - .1, t45 + .5) * (1 - span(t, s.b - 1.1, s.b - .55)); if (pn > 0) { ctx.save(); ctx.globalAlpha *= clamp(pn * 2); ctx.translate(1560, 470 + (1 - expoOut(pn)) * 20); ctx.rotate(-.04);
        ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(-122, -46, 252, 112); ctx.fillStyle = PAPER.lit; ctx.fillRect(-130, -56, 252, 112);
        K.T(ctx, 'THE WAITLIST', -4, -4, { size: 17, weight: 700, col: PAPER.ink2, align: 'center', spacing: .18 }); K.T(ctx, 'PINNED COMMENT', -4, 30, { size: 21, weight: 700, col: PAPER.ink, align: 'center', spacing: .16 });
        ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(-4, -48, 7, 0, 7); ctx.fill(); ctx.restore(); }
      ctx.restore();
    } };

  // ================================================================ R the lever on the kitchen table
  const LG = [KT.lever[0], KT.lever[1] - 60];
  const rZ = (t, s) => lerp(1.25, 1.7, sineIO(span(t, s.a - .5, s.r('7.49') + .6)));
  const Rr = { id: '7.46', out: { k: 'pull', lead: .6, dur: 1.8, ease: sineIO, win: () => evWin(R.END + .3, true) },
    draw(ctx, t, s) {
      const t47 = s.r('7.47'), t48 = s.r('7.48'), t49 = s.r('7.49'), z = rZ(t, s), fx = 1180, fy = 640;
      const cl = s.w('Tonight'), th = span(t, cl - .05, cl + .22) - .1 * Math.sin(Math.PI * span(t, cl - .35, cl - .05));   // anticipation, then the click
      ctx.save(); zoomAt(ctx, z, fx, fy);
      const r = K.kitchenTable(ctx, t, { cam: { x: K.drift(t, 4, 2), y: K.drift(t, 2, 5) }, warm: 0, you: { look: .05 + .1 * span(t, t48 - .3, t48 + .5), armR: [lerp(.2, 1.35, sineIO(span(t, t48 - .2, t48 + .9))), lerp(.1, 1.6, sineIO(span(t, t48 - .2, t48 + .9)))] },
        tablet: .8, lever: { throw: clamp(th), lit: .5 + .5 * span(t, s.a - .2, s.a + .6) } });
      // 7.47 the machine's beam reaches out from the tablet and rests short of the lever
      const bm = span(t, t47 - .2, t47 + .8) * (1 - .6 * span(t, t48, t48 + .8)); if (bm > 0) K.view(ctx, { x: K.drift(t, 4, 2), y: K.drift(t, 2, 5) }, 1, () => {
        const sx = KT.tablet[0] + KT.tablet[2] * .62, sy = KT.tablet[1] + KT.tablet[3] / 2, ex = lerp(sx, LG[0] - 70, expoOut(bm)), ey = lerp(sy, LG[1] + 10, expoOut(bm));
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .3 * bm); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.strokeStyle = rgba(CYAN.core, .7 * bm); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); K.halo(ctx, ex, ey, 18, .5 * bm, rgba(CYAN.body, 1), CYAN.core); });
      // the click: the lamp brightens once
      const fl = Math.sin(Math.PI * span(t, cl + .05, cl + .7)); if (fl > 0) K.view(ctx, {}, 1, () => K.halo(ctx, KT.lamp[0], KT.lamp[1] + 10, 340, .25 * fl, rgba(GOLD.lit, 1), GOLD.core));
      ctx.restore();
      caps(ctx, 'EIGHT SWITCHES', 960, 300, span(t, s.a, s.a + .4) * (1 - span(t, t47 - .3, t47)), { size: 30, col: P.cream, align: 'center', spacing: .3 });
      caps(ctx, 'NO MACHINE CAN THROW ONE', 960, 300, span(t, t47 + .2, t47 + .6) * (1 - span(t, t48 - .3, t48)), { size: 30, col: CYAN.body, align: 'center', spacing: .3 });
      caps(ctx, 'THE FIRST IS ON YOUR KITCHEN TABLE', 960, 300, span(t, t48 + .2, t48 + .6) * (1 - span(t, t49 - .2, t49 + .1)), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
      big(ctx, [['Tonight.', .95]], 960, 330, 92, span(t, cl - .1, cl + .35), { align: 'center' });
    } };

  // ================================================================ S the end picture (15 s)
  const S = { id: 'END', draw(ctx, t, s) {
      evening(ctx, t, { calm: true, first: 1, glow: 1 });
      caps(ctx, 'THE EARLIER WE DECIDE, THE CHEAPER IT GETS.', 960, 150, span(t, s.a + .8, s.a + 2), { size: 22, col: GOLD.lit, align: 'center', spacing: .24 });
    } };

  return [N, O, Pp, Q, Rr, S];
}
