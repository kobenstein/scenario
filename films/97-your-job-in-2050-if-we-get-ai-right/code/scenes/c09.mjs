// Film 95 · c09 (B3): 7.09–7.34 · 2050: ARRIVAL · the kitchen table · the girl in the village · freer / not poorer · who threw the switches ·
// YOUR BILL · cheaper than waiting.
// H '7.09' THE LEITBILD, WARM (visit 3 of 4, the wow of the last third): the counter lands on 2050, the sun climbs and blooms, the camera
//    flies along the road into the light, milestones up to 2050 at the sun     carrier: PULL, the road shrinks into the kitchen window →
// I '7.10' THE KITCHEN TABLE, 2050 (same layout as H.19, warm): 7.11 the tablet: a library streams into the disc, it asks WHAT DO YOU WANT?
//    · 7.12 the chat, no ad slot anywhere · 7.13 the phone: SHARE arrives, RENT stays smaller · 7.14 the lamp's cable runs out of the window
//    to a wind turbine on the hill                                   carrier: PORTAL through the window →
// J '7.15' A VILLAGE FAR AWAY: a girl (indigo silhouette, no face) does homework under one electric lamp, an emptied plate · 7.16 her tablet:
//    the same small lever and the cyan disc                         carrier: IRIS out of her tablet's disc →
// K '7.17' THE 2050 STREET (hook echo, its machine disc rhymes with the tablet's): FREER · NOT POORER · NOT PUSHED ASIDE
//                                                                   carrier: the dashed pavement line rises to the road band (fn) →
// L '7.20' THE ROAD MAP FROM 2050: the camera looks back over the whole road, all eight levers thrown · 7.21 a disc head by the road, its beam
//    idle: NO MACHINE · 7.22–7.24 A PARENT · A PARLIAMENT · A COUNCIL · 7.25 COUNTRIES · ALLIANCES (outlines) · 7.26 the price tags fly
//    together, the receipt rolls out: YOUR BILL · 7.27–7.32 six lines, each on its words · 7.33 NOT FREE · 7.34 the bill now (short) next to
//    the bill of waiting (long, dashed): CHEAPER THAN WAITING · SCHEMATIC          carrier: PULL into the tablet of today's kitchen → c10
import * as K from '../lib/f95_kit.mjs';
import * as B3 from '../lib/f95_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, caps, big, GOLD, CYAN, INK, STEEL, AMBER, NIGHT, SUN, ROAD, KT, ST, PAPER } = K;
const { sayLine, zoomAt, zr, zp } = B3;

// piecewise camera: keys [[t, z, fx, fy]], eased between neighbours
function camKeys(t, keys) {
  if (t <= keys[0][0]) return keys[0].slice(1); for (let i = 1; i < keys.length; i++) { const [t1, ...b] = keys[i]; if (t < t1) { const [t0, ...a] = keys[i - 1], u = sineIO(span(t, t0, t1)); return a.map((v, j) => lerp(v, b[j], u)); } }
  return keys[keys.length - 1].slice(1);
}

export default async function c09(Tm, R) {
  // ================================================================ H 2050: the arrival
  const KWIN = [260, 150, 380, 420];
  const H1 = { id: '7.09', pre: .5, out: { k: 'pull', lead: .5, dur: 1.15, ease: sineIO, win: KWIN },
    draw(ctx, t, s) {
      const t9 = s.r('7.09'), z = 1 + .16 * sineIO(span(t, s.a - .6, s.b + .6)), sun = lerp(.72, 1, sineIO(span(t, t9 - .3, t9 + 1.1)));
      ctx.save(); zoomAt(ctx, z, ROAD.sx, ROAD.hor);
      K.roadView(ctx, t, { cam: { x: K.drift(t, 5, 1), y: K.drift(t, 3, 3) }, sun, stars: .6, travel: t * .9, you: { u: .12, h: 140, dx: -70, pose: 'walk', walk: t * 4, view: 'back' },
        milestones: 1, years: [2036, 2040, 2045, 2050], levers: 1, throws: Array(8).fill(1), lit: Array(8).fill(.35) });
      ctx.restore();
      // the bloom: the road reaches the sun
      const bl = span(t, t9 - .1, t9 + .9); K.halo(ctx, ROAD.sx, ROAD.hor - 40, 900, .35 * bl, rgba(SUN.hot, 1), SUN.core);
    } };

  // ================================================================ I the kitchen table, 2050
  const TB = KT.tablet, TBc = [TB[0] + TB[2] / 2, TB[1] + TB[3] / 2], PH = [640, KT.top], PHc = [640, KT.top - 74];
  const iCam = (t, s) => camKeys(t, [[s.r('7.10') + .5, 1.0, 960, 560], [s.r('7.11') - .2, 1.04, 980, 580], [s.r('7.11') + 1.0, 2.3, TBc[0], TBc[1] - 20], [s.r('7.13') - .5, 2.36, TBc[0], TBc[1] - 20],
    [s.r('7.13') + .5, 2.5, PHc[0], PHc[1] - 20], [s.r('7.14') - .4, 2.55, PHc[0], PHc[1] - 20], [s.r('7.14') + .8, 1.22, 640, 400], [s.r('7.15'), 1.3, 600, 380]]);
  const I = { id: '7.10', out: { k: 'portal', lead: .5, dur: 1.1, ease: sineIO, radius: 6, win: (t, s) => { const [z, fx, fy] = iCam(t, s); return zr([KWIN[0] + 14, KWIN[1] + 14, KWIN[2] - 28, KWIN[3] - 28], z, fx, fy); } },
    draw(ctx, t, s) {
      const t11 = s.r('7.11'), t12 = s.r('7.12'), t13 = s.r('7.13'), t14 = s.r('7.14'), tLi = s.w('library'), tAs = s.w('still asks'), tSh = s.w('share arrived'), tRe = s.w('rent'), tCl = s.w('clean power');
      const [z, fx, fy] = iCam(t, s), cam = { x: K.drift(t, 4, 2), y: K.drift(t, 2, 5) };
      ctx.save(); zoomAt(ctx, z, fx, fy);
      K.kitchenTable(ctx, t, { cam, warm: 1, you: { look: .1 }, tablet: 1, lever: { throw: 1, lit: .5 },
        tabletFn: (c, x, y, w, h) => { const ch = span(t, t12 - .25, t12 + .15); if (ch < 1) { c.save(); c.globalAlpha *= 1 - ch; B3.libraryAsk(c, x, y, w, h, t, span(t, tLi - .3, tLi + 2.2), span(t, tAs - .1, tAs + .5)); c.restore(); }
          if (ch > 0) { c.save(); c.globalAlpha *= ch; B3.chatScreen(c, x, y, w, h, t, span(t, t12, t12 + 1.2)); c.restore(); } } });
      K.view(ctx, cam, 1, () => {
        B3.phoneOnTable(ctx, t, PH[0], PH[1], { share: span(t, tSh - .1, tSh + .7), rent: span(t, tRe - .1, tRe + .6) });
        // 7.14 the wind turbine on the hill outside, and the lamp's cable running out to it
        ctx.save(); ctx.beginPath(); ctx.rect(KWIN[0] + 7, KWIN[1] + 7, KWIN[2] - 14, KWIN[3] - 14); ctx.clip();
        ctx.fillStyle = mixHex(NIGHT.c, K.VIOLET.a, .4); ctx.beginPath(); ctx.moveTo(KWIN[0], 540); ctx.quadraticCurveTo(470, 440, KWIN[0] + KWIN[2], 520); ctx.lineTo(KWIN[0] + KWIN[2], 600); ctx.lineTo(KWIN[0], 600); ctx.closePath(); ctx.fill();
        B3.turbine(ctx, t, 470, 462, 150); ctx.restore();
        const cb = span(t, tCl - .8, tCl + .4); if (cb > 0) { const pts = [[470, 312], [600, 300], [660, 130], [960, 110], [960, 206]]; ctx.strokeStyle = rgba(GOLD.lit, .55 * cb); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = t * 30; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke(); ctx.setLineDash([]);
          const tot = pts.length - 1, ph = ((t * .5) % 1) * tot, k = Math.floor(ph), f = ph - k, q = K.lerpPt(pts[k], pts[k + 1], f); K.halo(ctx, q[0], q[1], 22, .7 * cb, rgba(GOLD.lit, 1), GOLD.core); }
      });
      ctx.restore();
      caps(ctx, 'A WEEKNIGHT · THE SAME KITCHEN TABLE', 960, 160, span(t, s.a + .1, s.a + .6) * (1 - span(t, t11 - .5, t11)), { size: 22, col: GOLD.lit, align: 'center', spacing: .26 });
      caps(ctx, 'NO AD SLOT', 960, 340, span(t, t12 + .3, t12 + .8) * (1 - span(t, t13 - .6, t13 - .2)), { size: 24, col: CYAN.body, align: 'center', spacing: .3 });
    } };

  // ================================================================ J the girl in the village
  const jZ = (t, s) => camKeys(t, [[s.r('7.15') - .3, 1.0, 900, 560], [s.r('7.16') - .4, 1.2, 1000, 600], [s.r('7.16') + .6, 2.0, 1100, 580], [s.r('7.17'), 2.1, 1100, 580]]);
  const J = { id: '7.15', out: { k: 'iris', lead: .4, dur: 1.0, c: () => J.disc || [1076, 600, 28] },
    draw(ctx, t, s) {
      const [z, fx, fy] = jZ(t, s), t16 = s.r('7.16');
      ctx.save(); zoomAt(ctx, z, fx, fy);
      const r = B3.villageGirl(ctx, t, { cam: { x: K.drift(t, 4, 1), y: K.drift(t, 2, 4) }, lamp: 1, tablet: span(t, t16 - .8, t16) });
      ctx.restore();
      if (r.disc) J.disc = [...zp(r.disc, z, fx, fy), r.disc[2] * z];
      caps(ctx, 'FAR FROM ANY DATA CENTER', 960, 170, span(t, s.w('far from') - .2, s.w('far from') + .4) * (1 - span(t, t16 - .5, t16)), { size: 22, col: GOLD.lit, align: 'center', spacing: .26 });
      caps(ctx, 'HER ASSISTANT WORKS FOR HER TOO', 960, 170, span(t, t16 + .3, t16 + .8), { size: 22, col: CYAN.body, align: 'center', spacing: .26 });
    } };

  // ================================================================ K freer · not poorer · not pushed aside
  const MAPY = 640;
  const K1 = { id: '7.17', out: { k: 'fn', lead: .45, dur: 1.15, fn: (ctx, u, dA, dB) => {
      const e = quartIO(u), y = lerp(ST.gy + 95, MAPY + 23, e), hh = lerp(0, H * 1.7, quartIO(span(u, .1, 1)));
      dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, y - hh * .6, W, hh); ctx.clip(); dB(ctx); ctx.restore();
      ctx.save(); ctx.setLineDash([16, 12]); ctx.strokeStyle = rgba(P.cream, .8 * (1 - span(u, .6, 1))); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lerp(0, 150, e), y); ctx.lineTo(lerp(W, 1770, e), y); ctx.stroke(); ctx.restore();
    } },
    draw(ctx, t, s) {
      const tF = s.r('7.17'), tNP = s.r('7.18'), tNA = s.r('7.19'), z = 1.02 + .05 * sineIO(span(t, s.a - .8, s.b + .5));
      ctx.save(); zoomAt(ctx, z, 820, 620); ctx.translate(-210, 95);   // shifted so the street's disc stays clear of the year counter
      K.street2050(ctx, t, { cam: { x: K.drift(t, 8, 2) - 20 * span(t, s.a, s.b), y: K.drift(t, 3, 6) }, people: 1, yours: .6, machine: 1, helpers: 1, sketch: 0 });
      ctx.restore();
      sayLine(ctx, t, [['Freer.', tF, .95]], 120, 330, 92);
      sayLine(ctx, t, [['Not', tNP], ['poorer.', tNP + .2]], 120, 440, 92);
      sayLine(ctx, t, [['Not', tNA], ['pushed', tNA + .18], ['aside.', tNA + .4]], 120, 550, 92);
    } };

  // ================================================================ L who threw the switches · YOUR BILL
  const X = (yr) => K.mapX(yr), BILLX = 1400, BILLY = 205, BW = 500;
  const lCam = (t, s) => camKeys(t, [[s.r('7.20') - .3, 1.65, X(2047.5), 600], [s.r('7.21') + .9, 1.2, X(2037), 600], [s.r('7.22') + .5, 1.75, 340, 590], [s.r('7.24') + 1.2, 1.75, 350, 590], [s.r('7.25') + .5, 1.0, 960, 560]]);
  const LINES = [['7.27', 'SCREEN TIME'], ['7.28', 'CONTRIBUTIONS · FOR A WHILE'], ['7.29', 'A YEAR OF STARTING OVER'], ['7.30', 'A LAND GAIN'], ['7.31', 'A DIFFERENT PLATE'], ['7.32', 'TAXES FOR STRANGERS']];
  const L = { id: '7.20', out: { k: 'pull', lead: .5, dur: 1.1, ease: sineIO, win: KT.tablet },
    draw(ctx, t, s) {
      const t21 = s.r('7.21'), t22 = s.r('7.22'), t23 = s.r('7.23'), t24 = s.r('7.24'), t25 = s.r('7.25'), t26 = s.r('7.26'), t33 = s.r('7.33'), t34 = s.r('7.34'), tCo = s.w('countries');
      const [z, fx, fy] = lCam(t, s), side = sineIO(span(t, t26 + .2, t26 + 1.3)), sch = sineIO(span(t, t34 - .3, t34 + .7));
      K.ground(ctx, t, { glow: [1500, 560, 1000, .4], stars: 50 });
      // the map (it steps back and dims for the bill)
      const mz = lerp(1, .78, side), ma = 1 - .62 * side - .25 * sch;
      ctx.save(); ctx.globalAlpha *= ma; zoomAt(ctx, mz, 160, 600); ctx.translate(-40 * side, 0); zoomAt(ctx, z, fx, fy);
      const tagU = K.LEVER_YEARS.map((_, i) => span(t, t26 - .4 + i * .05, t26 + i * .05) * (1 - span(t, t26 + .15 + i * .07, t26 + .3 + i * .07)));
      const M = K.roadMap(ctx, t, { y: MAPY, u: 1, ticks: 1, sun: 1, levers: 1, throws: Array(8).fill(1), lit: [.35 + .6 * span(t, t22, t22 + .5), .35 + .6 * span(t, t23, t23 + .5), .35 + .6 * span(t, t24, t24 + .5), ...Array(5).fill(.35 + .4 * span(t, t25, t25 + .6))],
        tags: tagU, bracket: { y0: 2030, y1: 2035, u: span(t, t25 - .1, t25 + .8), label: 'COUNTRIES · ALLIANCES' } });
      // 7.21 a disc head by the road, its beam idle
      const nm = span(t, t21 - .3, t21 + .3) * (1 - span(t, t22 - .2, t22 + .4)); if (nm > 0) K.discHead(ctx, X(2038), MAPY + 30, 190, t, { a: nm, dir: -1, beam: { to: [X(2038) - 70, MAPY + 40], u: .5 } });
      // the people who threw them: a parent · a parliament (a small hemicycle) · a council (three at a table)
      const pa = span(t, t22 - .2, t22 + .4); if (pa > 0) K.person(ctx, X(2027) - 38, MAPY + 38, 92, { a: pa, dir: 1, long: true, light: 1, back: .3, armR: [1.0 + .5 * pa, 1.6] });
      const pl = span(t, t23 - .2, t23 + .5); if (pl > 0) for (let i = 0; i < 7; i++) { const q = Math.PI * (.15 + .7 * i / 6); K.person(ctx, X(2028) - 18 - Math.cos(q) * 46, MAPY + 30 - Math.sin(q) * 14, 44, { a: clamp(pl * 2 - i * .1), dir: 1, light: 1, back: .3 }); }
      const co = span(t, t24 - .2, t24 + .5); if (co > 0) { for (let i = 0; i < 3; i++) K.person(ctx, X(2029) - 52 + i * 22, MAPY + 30, 58, { a: co, dir: 1, light: 1, back: .3, long: i === 1 }); ctx.fillStyle = rgba(mixHex(NIGHT.d, STEEL.shade, .3), co); ctx.fillRect(X(2029) - 64, MAPY + 12, 66, 10); }
      // 7.25 outlines of countries over the bracket (no flags)
      const oc = span(t, tCo - .2, tCo + .8); ['Spain', 'France', 'Germany', 'Italy', 'Sweden', 'Poland'].forEach((n, i) => B3.miniOutline(ctx, n, lerp(X(2030.3), X(2034.7), i / 5), MAPY - 300, 46, 52, { a: clamp(oc * 3 - i * .3), col: GOLD.lit }));
      ctx.restore();
      // labels in screen space (they would grow with the zoom): under levers 1–3, alternating rows
      const lab = (i, txt, u0) => { if (u0 <= 0) return; const g = M.grip(i); if (!g) return; const p = zp([X(K.LEVER_YEARS[i]), MAPY - 150], z, fx, fy), q = [160 + (p[0] - 40 * side - 160) * mz, 600 + (p[1] - 600) * mz];
        caps(ctx, txt, q[0], q[1] - 30 - (i % 2) * 44, u0 * (1 - span(t, t25 - .4, t25)), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 }); };
      lab(0, 'A PARENT', span(t, t22 - .1, t22 + .3)); lab(1, 'A PARLIAMENT', span(t, t23 - .1, t23 + .3)); lab(2, 'A COUNCIL', span(t, t24 - .1, t24 + .3));
      caps(ctx, 'NO MACHINE', 960, 250, span(t, t21 - .2, t21 + .2) * (1 - span(t, t22 - .2, t22 + .2)), { size: 34, col: CYAN.body, align: 'center', spacing: .3 });
      caps(ctx, 'WHO THREW THE SWITCHES?', 960, 250, span(t, s.a, s.a + .5) * (1 - span(t, t21 - .3, t21)), { size: 30, col: P.cream, align: 'center', spacing: .26 });
      // 7.26 the tags fly from the grips into the receipt's slot
      for (let i = 0; i < 8; i++) { const f = span(t, t26 + .1 + i * .07, t26 + .75 + i * .07); if (f <= 0 || f >= 1) continue; const g = M.grip(i); if (!g) continue;
        const p0 = (() => { const a = zp(g, z, fx, fy); return [160 + (a[0] - 40 * side - 160) * mz, 600 + (a[1] - 600) * mz]; })(), e = quartIO(f), x = lerp(p0[0], BILLX, e), y = lerp(p0[1] + 30, BILLY, e) - 120 * Math.sin(Math.PI * e);
        K.priceTag(ctx, x, y, lerp(36, 22, e), t, { u: 1, n: i + 1, mini: true, a: 1 - span(f, .85, 1) }); }
      // the bill: rolls out, six lines on their words, NOT FREE; then the schematic comparison with the bill of waiting
      const roll = span(t, t26 + .6, s.r('7.27') + .2), bx = lerp(BILLX, 610, sch);
      if (roll > 0) { const bs = lerp(1, .58, sch); ctx.save(); ctx.translate(bx, BILLY); ctx.scale(bs, bs); ctx.translate(-bx, -BILLY); K.bill(ctx, bx, BILLY, BW, t, { roll, lines: LINES.map(([id, text]) => ({ text, u: span(t, s.r(id) - .05, s.r(id) + .35) })), total: { text: 'Not free.', u: span(t, t33 - .05, t33 + .4) } }); ctx.restore(); }
      if (sch > 0) { const wx = 1160, ww = 420, wl = 630 * sineIO(span(t, t34 + .1, t34 + 1.6)); ctx.save(); ctx.globalAlpha *= clamp(sch * 2);
        ctx.strokeStyle = rgba(PAPER.edge, .75); ctx.lineWidth = 2.5; ctx.setLineDash([12, 9]); ctx.beginPath(); ctx.moveTo(wx - ww / 2, BILLY); ctx.lineTo(wx - ww / 2, BILLY + wl); ctx.moveTo(wx + ww / 2, BILLY); ctx.lineTo(wx + ww / 2, BILLY + wl); ctx.moveTo(wx - ww / 2, BILLY); ctx.lineTo(wx + ww / 2, BILLY); ctx.stroke(); ctx.setLineDash([]);
        // it keeps going: the sides fade out below, the bill of waiting never ends
        if (wl > 600) for (const sx of [wx - ww / 2, wx + ww / 2]) { ctx.fillStyle = K.lin(ctx, 0, BILLY + wl, 0, BILLY + wl + 50, [[0, rgba(PAPER.edge, .6)], [1, rgba(PAPER.edge, 0)]]); for (let k = 0; k < 3; k++) ctx.fillRect(sx - 1.25, BILLY + wl + 6 + k * 16, 2.5, 9); }
        ctx.fillStyle = rgba(PAPER.edge, .35); for (let yy = BILLY + 80; yy < BILLY + wl - 10; yy += 46) ctx.fillRect(wx - ww / 2 + 34, yy, ww - 68 - ((yy * 7) % 90), 3);
        ctx.restore();
        caps(ctx, 'NOW', bx, BILLY - 34, sch, { size: 22, col: GOLD.lit, align: 'center', spacing: .3 }); caps(ctx, 'WAITING', wx, BILLY - 34, sch, { size: 22, col: PAPER.edge, align: 'center', spacing: .3 });
        big(ctx, [['Cheaper', .95]], 1420, 470, 70, span(t, t34 + .2, t34 + .8)); big(ctx, 'than waiting.', 1420, 548, 70, span(t, t34 + .35, t34 + 1.0));
        caps(ctx, 'SCHEMATIC', 1860, 840, sch, { size: 15, col: INK.faint, align: 'right' }); }
    } };

  return [H1, I, J, K1, L];
}
