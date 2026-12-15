// Film 95 · c01 HOOK (H.01–H.19, LEAD; the quality bar for c02–c10, docs/BRIEF-builders.md).
// S1 'H.01' THE LEITBILD (thumbnail A): the road rising to the golden sunrise, you tiny in the yellow coat at its start. Frame 0 = the
//    thumbnail (AI: 2026 → 2050); the title rises word by word · H.02 the milestones light up along the road, the year counter appears
//                                                                   carrier: PORTAL along the road into the sun's end of it →
// S2 'H.03' THE STREET AT THE END: houses in evening light, people · H.04 your door lights (YOURS) · H.05 the machine as a calm disc in the
//    sky, helpers carry crates · H.06–H.08 FREER / NOT POORER / NOT PUSHED ASIDE · H.09 the street drains into a dashed outline
//                                                                   carrier: the dashed pavement line slides up and opens as the road band (fn) →
// S3 'H.10' THE ROAD MAP: 2026 → 2050, eight levers rise, price tags (cheap early); a ghost tag slides late and grows (expensive late) ·
//    H.11 the map sinks, the question: SO IN WHICH YEAR IS YOUR 2050 DECIDED? (20__ rolls, never lands) · H.12 NOT 2050 · H.13 NOT THE
//    FORTIES · H.14 the bracket 2027 – 2035 · H.15 lever 1 glows: FIRST: 2027        carrier: PORTAL into lever 1 →
// S4 'H.16' NO MACHINE: a disc-head machine reaches with a cyan beam; it passes through the grip, nothing moves
//                                                                   carrier: the grip opens the council (revealFn) →
// S5 'H.17' A CITY COUNCIL: a hand goes up, the lever on the table throws     carrier: the raised hand: the camera tilts up (fn) →
// S6 'H.18' A PARLIAMENT: hands go up across the hemicycle, the lever throws  carrier: IRIS out of the lever's grip →
// S7 'H.19' THE KITCHEN TABLE: you, the tablet with the assistant's disc, the small lever glows: YOU
// Hand-over to c02 (1.01): out = PORTAL into the tablet screen (C01_TABLET); c02's first shot { id: '1.01' } is the switch-1 card on the table.
import * as K from '../lib/f95_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, bump, big, caps, measure, GOLD, CYAN, INK, ROAD, KT, ST, SUN } = K;

// ---------------------------------------------------------------- shared
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 }
function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
// zoom the whole shot about (fx, fy); returns the mapping for rects (carriers aim at objects of the zoomed picture)
const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
const zr = (r, z, fx, fy) => [fx + (r[0] - fx) * z, fy + (r[1] - fy) * z, r[2] * z, r[3] * z];
// the tablet screen of the kitchen table at the end of S7 (the seam into c02)
const KZ = (t, s) => 1 + .085 * sineIO(span(t, s.a - .4, s.r('1.01') + .8));
export const C01_TABLET = KT.tablet;

export default async function c01(Tm, R) {
  // ================================================================ S1 the road (thumbnail A)
  const S1 = { id: 'H.01', out: { k: 'portal', lead: .45, dur: 1.25, ease: K.sineIO, win: (t) => { const z = 1 + .06 * sineIO(span(t, -.2, 6.6)); return zr([ROAD.sx - 230, ROAD.hor - 120, 460, 259], z, ROAD.sx, ROAD.hor); } },
    draw(ctx, t, s) {
      const z = 1 + .06 * sineIO(span(t, -.2, 6.6)), tY = s.w('Year'), tYe = s.we('by year');
      ctx.save(); zoomAt(ctx, z, ROAD.sx, ROAD.hor);
      K.roadView(ctx, t, { cam: { x: K.drift(t, 6, 1), y: K.drift(t, 3, 4) }, sun: .55 + .08 * span(t, 0, 6), stars: 1, travel: t * .5, you: { u: .1, h: 150, dx: -90 }, milestones: span(t, tY - .3, tYe + .5) });
      ctx.restore();
      // frame 0 = the thumbnail type, sinking as the spoken title rises
      const th = 1 - span(t, .4, .95);
      if (th > 0) { K.maskLine(ctx, [['AI: 2026 → 2050', 0]], W / 2, 250, 132, K.rise(th), { serif: false, weight: 600, glow: true, align: 'center' }); }
      sayLine(ctx, t, [['The', s.w('the road') + .05], ['road', s.w('road')], ['to', s.w('to the')], ['the', s.w('the good')], ['good', s.w('good'), .95], ['2050', s.w('twenty fifty')]], W / 2, 250, 104, { align: 'center', out: 1 - span(t, s.b - .55, s.b - .2) });
      caps(ctx, 'YEAR BY YEAR', W / 2, 318, span(t, tY - .1, tY + .4) * (1 - span(t, s.b - .55, s.b - .2)), { size: 26, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  // ================================================================ S2 the street at the end of the road
  const S2 = { id: 'H.03', out: { k: 'fn', lead: .45, dur: 1.2, fn: (ctx, u, dA, dB) => {
      // the dashed pavement line rises to the road band of the map; B opens in a widening slot around that line
      const e = quartIO(u), y = lerp(ST.gy, 663, e), hh = lerp(0, H * 1.7, quartIO(span(u, .1, 1)));
      dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, y - hh * .6, W, hh); ctx.clip(); dB(ctx); ctx.restore();
      ctx.save(); ctx.setLineDash([16, 12]); ctx.strokeStyle = rgba(P.cream, .8 * (1 - span(u, .6, 1))); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lerp(0, 150, e), y); ctx.lineTo(lerp(W, 1770, e), y); ctx.stroke(); ctx.restore();
    } },
    draw(ctx, t, s) {
      const tYo = s.w('Yours'), tSI = s.w('Superintelligence'), tMa = s.w('machines do'), tF = s.w('Freer'), tNP = s.w('Not poorer'), tNA = s.w('Not pushed'), tNo = s.w('Nothing'), tNe = s.we('guarantees that street');
      const z = 1.02 + .05 * sineIO(span(t, s.a - .5, s.b + .5)), sk = span(t, tNo - .1, tNe + .3);
      ctx.save(); zoomAt(ctx, z, 820, 620);
      K.street2050(ctx, t, { cam: { x: K.drift(t, 8, 2) - 20 * span(t, s.a, s.b), y: K.drift(t, 3, 6) }, people: span(t, s.a - .4, s.a + .8), yours: span(t, tYo - .15, tYo + .45) * (1 - .5 * span(t, tSI, tSI + .8)),
        machine: span(t, tSI - .2, tSI + 1.3), helpers: span(t, tMa - .1, tMa + .9), sketch: sk });
      ctx.restore();
      caps(ctx, 'YOURS', 960, 300, span(t, tYo - .05, tYo + .35) * (1 - span(t, tSI - .3, tSI + .2)), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
      // FREER / NOT POORER / NOT PUSHED ASIDE: three lines stacked on the left (the sky), each on its word
      const outT = 1 - span(t, tNo - .3, tNo + .3);
      sayLine(ctx, t, [['Freer.', tF, .95]], 120, 330, 92, { out: outT });
      sayLine(ctx, t, [['Not', tNP], ['poorer.', tNP + .2]], 120, 440, 92, { out: outT });
      sayLine(ctx, t, [['Not', tNA], ['pushed', tNA + .18], ['aside.', tNA + .4]], 120, 550, 92, { out: outT });
      caps(ctx, 'NO GUARANTEE', 960, 470, span(t, tNo + .3, tNe), { size: 34, col: P.cream, align: 'center', spacing: .3 });
    } };

  // ================================================================ S3 the road map: 8 switches, the question, the decade, the first
  const MAPY = 640, X = (yr) => K.mapX(yr), L1 = [X(2027), MAPY - 150];
  const mapZ = (t, s) => 1 + .32 * quartIO(span(t, s.r('H.15') + .5, s.b + .45));
  const S3 = { id: 'H.10', out: { k: 'portal', lead: .3, dur: 1.0, win: (t, s) => zr([L1[0] - 160, L1[1] - 40, 320, 180], mapZ(t, s), L1[0], L1[1] + 60) },
    draw(ctx, t, s) {
      const tE = s.w('eight'), tD = s.w('decisions'), tC = s.w('cheap'), tX = s.w('expensive'), tL = s.we('make late');
      const t11 = s.r('H.11'), t12 = s.r('H.12'), t13 = s.r('H.13'), t14 = s.r('H.14'), t15 = s.r('H.15'), tFi = s.w('twenty twenty-seven');
      K.ground(ctx, t, { glow: [1500, 560, 1000, .35], stars: 50 });
      // H.11: the map sinks and dims while the question is asked, then returns
      const q = span(t, t11 - .3, t11 + .4) * (1 - span(t, t12 - .35, t12 + .25)), z = mapZ(t, s);
      ctx.save(); zoomAt(ctx, z, L1[0], L1[1] + 60); ctx.translate(0, 150 * sineIO(q)); ctx.globalAlpha *= 1 - .78 * q;
      const lv = span(t, tE - .4, tE + 1.5), tagU = (i) => span(t, tD + i * .12, tD + .5 + i * .12);
      const lit = K.LEVER_YEARS.map((_, i) => (i === 0 ? .35 + .65 * span(t, tFi - .3, tFi + .3) : .35 + .2 * span(t, t14, t14 + .6)));
      const M = K.roadMap(ctx, t, { y: MAPY, u: span(t, s.a - .45, s.a + .9), ticks: span(t, s.a - .1, s.a + 1.3), sun: .9, levers: lv, lit, tags: K.LEVER_YEARS.map((_, i) => tagU(i)),
        dim: [[2049.6, 2050.4, span(t, t12, t12 + .5)], [2039.6, 2049.4, span(t, t13, t13 + .5)]], bracket: { y0: 2027, y1: 2035, u: span(t, t14 - .1, t14 + .9), label: '2027 – 2035' },
        labels: [span(t, tFi - .2, tFi + .2) > 0 ? 'FIRST: 2027' : null] });
      // cheap early / expensive late: a ghost of lever 1's tag slides along the road and grows (then the levers stay where they are)
      const g = span(t, tX - .2, tL + .5), gA = clamp(g * 5) * (1 - span(t, t11 - .6, t11 - .1));
      if (gA > 0) { const gx = lerp(X(2027), X(2046), sineIO(g)), gy = MAPY - 150; ctx.save(); ctx.globalAlpha *= .9 * gA; K.lever(ctx, gx, MAPY + 4, 150, t, { a: .45, lit: .2, small: true }); K.priceTag(ctx, gx + 6, gy + 6, lerp(46, 190, sineIO(g)), t, { u: 1, n: 1, mini: true }); ctx.restore();
        caps(ctx, 'LATE = EXPENSIVE', gx, MAPY + 140, gA * span(g, .5, 1), { size: 20, col: GOLD.lit, align: 'center' }); }
      caps(ctx, 'CHEAP', X(2027), MAPY + 140, span(t, tC - .1, tC + .3) * (1 - span(t, tX - .2, tX + .2)), { size: 20, col: GOLD.lit, align: 'center' });
      // NOT 2050 (a thin line through the 2050 label) · NOT THE FORTIES
      const k12 = span(t, t12, t12 + .5); if (k12 > 0) { ctx.strokeStyle = rgba(P.cream, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(2050) - 40, MAPY + 40); ctx.lineTo(X(2050) - 40 + 80 * sineIO(k12), MAPY + 40); ctx.stroke(); }
      caps(ctx, 'NOT 2050', X(2050) - 20, MAPY - 300, k12, { size: 24, col: P.cream, align: 'center' });
      caps(ctx, 'NOT THE FORTIES', X(2044.5), MAPY - 250, span(t, t13, t13 + .4), { size: 24, col: P.cream, align: 'center' });
      ctx.restore();
      // the card line of H.10, above the map: 8 SWITCHES · CHEAP EARLY · EXPENSIVE LATE (fades for the question)
      const cardA = 1 - span(t, t11 - .4, t11);
      sayLine(ctx, t, [['Eight', tE, .9], ['switches.', tE + .25]], W / 2, 260, 84, { align: 'center', out: cardA });
      caps(ctx, 'CHEAP EARLY', W / 2 - 30, 330, span(t, tC - .1, tC + .3) * cardA, { size: 26, col: GOLD.lit, align: 'right', spacing: .26 });
      caps(ctx, '·  EXPENSIVE LATE', W / 2 - 10, 330, span(t, tX - .1, tX + .3) * cardA, { size: 26, col: GOLD.lit, spacing: .26 });
      // H.11 the question and a year plate whose last two digits roll and never land (the HUD counter does not move)
      if (q > 0) {
        K.question(ctx, 'So in which year is your 2050 decided?', W / 2, 300, 88, span(t, t11 - .2, t11 + 1.2) * (1 - span(t, t12 - .3, t12 + .1)), { warm: '2050', w: 1500 });
        const ph = q * (1 - span(t, t12 - .4, t12)), dig = (t - t11) * lerp(14, 4, span(t, t11, t12)); if (ph > 0) {
          ctx.save(); ctx.globalAlpha *= ph; const dw = measure('0', 170, true), x2 = W / 2 - dw;
          K.T(ctx, '20', x2, 570, { size: 170, serif: true, col: P.cream, align: 'right' });
          for (const [j, sp] of [[0, 1], [1, 3.7]]) { const v = dig * sp, d0 = Math.floor(v) % 10, f = sineIO(v % 1), cx = x2 + j * dw * 1.04;
            ctx.save(); ctx.beginPath(); ctx.rect(cx - 4, 436, dw + 8, 160); ctx.clip();
            for (const [d, off] of [[d0, -f], [(d0 + 1) % 10, 1 - f]]) K.T(ctx, String(d), cx, 570 + off * 160, { size: 170, serif: true, col: GOLD.lit });
            ctx.restore(); }
          ctx.restore(); }
      }
    } };

  // ================================================================ S4 no machine can throw a single one
  const LV = [1190, 830, 560];
  const S4 = { id: 'H.16', out: { k: 'fn', lead: .3, dur: .8, fn: K.revealFn((t) => { const g = S4.grip || [1300, 330]; return [g[0] - 60, g[1] - 40, 120, 80]; }, { radius: 40 }) },
    draw(ctx, t, s) {
      const tM = s.w('machine'), tT = s.w('throw'), tS = s.w('single'), z = 1.04 + .04 * sineIO(span(t, s.a - .3, s.b + .3));
      ctx.save(); zoomAt(ctx, z, 960, 560);
      K.ground(ctx, t, { glow: [1150, 420, 900, .4], stars: 40 });
      ctx.fillStyle = K.lin(ctx, 0, LV[1] - 20, 0, H + 100, [[0, K.NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, LV[1], W + 400, H);
      ctx.fillStyle = rgba(K.STEEL.base, .25); ctx.fillRect(-200, LV[1], W + 400, 2);
      const r = K.lever(ctx, LV[0], LV[1] + 4, LV[2], t, { throw: 0, lit: .35, n: 1 }); S4.grip = r.grip;
      K.discHead(ctx, 560, LV[1] + 6, 520, t, { dir: 1, beam: { to: r.grip, u: span(t, tM - .25, tM + .55), through: span(t, tT - .1, tT + .5) } });
      ctx.restore();
      caps(ctx, 'NO MACHINE', 960, 190, span(t, tS - .3, tS + .2), { size: 34, col: CYAN.body, align: 'center', spacing: .3 });
    } };

  // ================================================================ S5 a city council can
  const S5 = { id: 'H.17', out: { k: 'fn', lead: .25, dur: .75, fn: (ctx, u, dA, dB) => {
      // the raised hand leads the eye up: the camera tilts, the council drops out below, the parliament comes down from above
      const e = quartIO(u);
      ctx.save(); ctx.translate(0, H * e); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
      ctx.save(); ctx.translate(0, -H * (1 - e)); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
    } },
    draw(ctx, t, s) {
      const tC = s.w('council'), z = 1.03 + .03 * sineIO(span(t, s.a - .3, s.b + .3));
      ctx.save(); zoomAt(ctx, z, 960, 600);
      K.council(ctx, t, { cam: { x: K.drift(t, 5, 3) }, hand: span(t, tC - .35, tC + .25), throw: span(t, tC + .05, tC + .6), label: 0 });
      ctx.restore();
      caps(ctx, 'A CITY COUNCIL', 960, 200, span(t, tC - .3, tC + .1), { size: 34, col: P.cream, align: 'center', spacing: .3 });
    } };

  // ================================================================ S6 a parliament can
  const S6 = { id: 'H.18', out: { k: 'iris', lead: .3, dur: .9, c: [1276, 866, 18] },
    draw(ctx, t, s) {
      const tP = s.w('parliament'), z = 1.02 + .03 * sineIO(span(t, s.a - .3, s.b + .3));
      ctx.save(); zoomAt(ctx, z, 1276, 866);
      K.parliament(ctx, t, { cam: { x: K.drift(t, 5, 7) }, hands: span(t, tP - .45, tP + .5), throw: span(t, tP, tP + .55), label: 0 });
      ctx.restore();
      caps(ctx, 'A PARLIAMENT', 960, 200, span(t, tP - .3, tP + .1), { size: 34, col: P.cream, align: 'center', spacing: .3 });
    } };

  // ================================================================ S7 you: the kitchen table
  const TB = KT.tablet, TBc = [TB[0] + TB[2] / 2, TB[1] + TB[3] / 2];
  const S7 = { id: 'H.19', out: { k: 'portal', lead: .45, dur: 1.15, radius: 6, win: (t, s) => zr(TB, KZ(t, s), TBc[0], TBc[1]) },
    draw(ctx, t, s) {
      const tY = s.w('You can'), tF = s.w('the first is'), tK = s.w('kitchen');
      ctx.save(); zoomAt(ctx, KZ(t, s), TBc[0], TBc[1]);
      K.kitchenTable(ctx, t, { cam: { x: K.drift(t, 5, 2), y: K.drift(t, 2, 5) }, warm: 0, you: { look: .08 + .1 * span(t, tF, tF + .6) }, tablet: .55 + .45 * span(t, tY - .5, tY + .5), lever: { throw: 0, lit: .3 + .7 * span(t, tF - .1, tF + .5) } });
      ctx.restore();
      caps(ctx, 'YOU', KT.you, 400, span(t, tY - .2, tY + .2) * (1 - span(t, tK + .2, tK + .6)), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, 'THE FIRST SWITCH', KT.lever[0], 560, span(t, tF, tF + .4), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
    } };

  return [S1, S2, S3, S4, S5, S6, S7];
}
