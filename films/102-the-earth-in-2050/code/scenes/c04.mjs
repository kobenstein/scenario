// Film 102 · c04 ACT 2: WHAT IT GIVES BACK (2.04–2.15).
// S204 '2.04' INDIA: the map; a monsoon forecast arrives by text, south to north, at farms across the country: 38 MILLION FARMERS · a
//      phone lights up with the message · 2.05 the year as twelve months: the rains, and the forecast's gold mark lands on the week to sow
//                                                                     carrier: PORTAL into the phone's lit screen →
// S206 '2.06' MONEY → CLEAN POWER: coins flow from a data centre into a 24-hour strip that fills gold hour by hour: AROUND THE CLOCK ·
//      2.07 under it the ground opens: a geothermal well drills to the hot rock, heat rises, a plant feeds the strip: FIRST POWER ·
//      SEPT 2026 · and a dashed block for what Google signed: 396 MW FROM 2028
//                                                                     carrier: PAN right along the power line (a gold light travels) →
// S208 '2.08' MICHAEL LIEBREICH: an industry skyline wakes up window by window · 2.09 his words (quote card, timed to the voice) ·
//      2.10 the card sinks into a window; a gold needle spins over the awake city: NOT A DIRECTION · 2.11 the savings A.I. could bring:
//      a dashed bar with the three gains as faint ghosts; POLICIES "STILL LACKING"
//                                                                     carrier: PAN, the three gains (phone, geothermal, skyline) travel →
// S212 '2.12' THE SCALE: the gains land in GIVES BACK, it swings back · 2.13 a level line: NOT LEVEL · 2.14 TODAY the first pan is
//      heavier · 2.15 it trembles: 2050 ?                              HARD CUT at mid-roll 1 (c05: the river's diagonal rhymes the beam)
import * as K from '../lib/f102_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { SC, tiltFn, scaleWorld, scalePt } from './scaleworld.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, capsW, GOLD, CYAN, AMBER, INK, STEEL, LEAF, ASH, SEA, DRY } = K;
const { lab, env, zoomAt } = K;

const FARMS = [[75.5, 30.8], [76.5, 29.2], [78, 28.5], [82, 26.5], [85.5, 25.8], [88, 23.5], [84.5, 20.5], [85.3, 23.6], [82, 21.3], [77.5, 23.5], [80, 23.2],
  [74.5, 26.5], [74, 24.5], [72.5, 22.8], [73, 21.5], [75.5, 19.5], [78.5, 20.5], [74, 18.3], [79, 17.8], [80.5, 16], [79.5, 14.5], [76, 15.5], [76.6, 13],
  [78.5, 11], [78, 9.5], [76.3, 10.2], [92, 26.3], [80.5, 27.2], [84.5, 26.5], [77.2, 28.6], [73.5, 25.8], [76, 21.5], [77.5, 17.2], [80.8, 19.2], [82.8, 24.5],
  [86.5, 22.2], [78.2, 25.5], [75.2, 27.5], [79.2, 12.8], [75, 14], [83.5, 18.6], [88.6, 25.6], [84.2, 26.8], [79.5, 29.3], [74.8, 16.8], [81.5, 22.6]];
const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9]/g, '');
// the quote's own words, each timed to the narrator saying it (the reading may insert "he wrote")
function quoteWords(Tm, text, rowId, warmFrom = 1e9) {
  const vo = Tm.words.filter((w) => w.line === rowId); let j = 0;
  return text.split(' ').map((wd, i) => { const n = norm(wd); let tt = -1; for (let k = j; k < vo.length; k++) if (norm(vo[k].w) === n) { tt = vo[k].s; j = k + 1; break; } return [wd, tt, i >= warmFrom ? .9 : 0]; });
}

export default async function c04(Tm, R) {
  const tilt = tiltFn(Tm, R);
  // ================================================================ S204 INDIA
  const FI = K.mapFrame({ lon0: 66, lon1: 99, lat0: 6, lat1: 36 }, [500, 70, 900, 720]);
  const PH = [1530, 430, 1.55];
  const S204 = { id: '2.04', out: { k: 'portal', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .15, fadeTo: .55, radius: 14,
    win: () => { const w = 92 * PH[2] - 14 * PH[2], h = 170 * PH[2] - 28 * PH[2]; return [PH[0] - w / 2, PH[1] - h / 2, w, h]; } },
    draw(ctx, t, s) {
      const t4 = s.r('2.04'), t5 = s.r('2.05');
      const tInd = s.w('India', 0, t4 + .2), tFar = s.w('farmers', 0, t4 + 1.8), tFore = s.w('forecast', 0, t4 + 3.3), tText = s.w('text message', 0, t4 + 4.6), tYear = s.w('year', 0, t5 + 1.7);
      K.ground(ctx, t, { glow: [900, 420, 1000, .36], stars: 40 });
      const z = 1.02 + .035 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, 900, 430);
      const mu = span(t, s.a - .2, s.a + .9);
      ctx.save(); ctx.globalAlpha *= mu; K.mapDraw(ctx, FI, { land: '#18225e', landA: .9, shapes: [['IND', rgba('#2a3a8a', .95), rgba(GOLD.lit, .55), 1]], lw: 2 }); ctx.restore();
      // the forecast arrives as text messages at farms across the country, south to north (the way the monsoon comes)
      FARMS.forEach(([lon, lat], i) => {
        const t0 = tFore - .3 + (lat - 8) / 24 * 1.5 + (i % 5) * .03, k = span(t, t0, t0 + .45); if (k <= 0) return;
        const [x, y] = FI.P(lon, lat), e = expoOut(k), pul = .75 + .25 * Math.sin(t * 2.4 + i * 1.7);
        K.halo(ctx, x, y, 26 * e, .55 * pul, GOLD.base, GOLD.core);
        ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.fillStyle = rgba(GOLD.core, .95); ctx.beginPath(); ctx.roundRect(x - 9 * e, y - 7 * e - 8 * (1 - e), 18 * e, 12 * e, 3); ctx.fill();
        ctx.beginPath(); ctx.moveTo(x - 4 * e, y + 5 * e); ctx.lineTo(x - 7 * e, y + 10 * e); ctx.lineTo(x + 1 * e, y + 5 * e); ctx.fill(); ctx.restore();
      });
      ctx.restore();
      // 38 MILLION FARMERS · 2025
      const nu = span(t, tFar - .2, tFar + .5);
      if (nu > 0) { Q.count(ctx, 38, 250, 470, 120, span(t, tFar - .2, tFar + 1.0), { suf: '' }); caps(ctx, 'MILLION FARMERS', 250, 530, nu, { size: 26, col: P.cream, align: 'center', spacing: .2 }); caps(ctx, 'MONSOON 2025', 250, 568, span(nu, .4, 1), { size: 20, col: GOLD.lit, align: 'center', spacing: .24 }); }
      // the phone: the message arrives
      const pu = span(t, tText - 1.0, tText - .3), msg = span(t, tText - .1, tText + .5);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= clamp(pu * 2); ctx.translate(0, (1 - expoOut(pu)) * 60); Q.phoneSMS(ctx, PH[0], PH[1], PH[2], t, { msg });
        caps(ctx, 'A.I. MONSOON FORECAST', PH[0], PH[1] - 170 * PH[2] / 2 - 34, span(msg, .3, 1), { size: 20, col: CYAN.body, align: 'center', spacing: .18 }); ctx.restore(); }
      // 2.05 the year: twelve months, the rains, and the forecast's mark on the week to sow
      const yu = span(t, t5 - .5, t5 + .4);
      if (yu > 0) {
        const x0 = 600, cw = 62, y = 768, M = 'JFMAMJJASOND';
        for (let i = 0; i < 12; i++) { const k = span(yu, i / 16, i / 16 + .4); if (k <= 0) continue; const rain = i >= 5 && i <= 8 ? sineIO(span(t, t5 + .2 + (i - 5) * .12, t5 + .8 + (i - 5) * .12)) : 0;
          ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rain > 0 ? K.mixHex('#1c2766', SEA.base, rain) : '#1c2766'; ctx.beginPath(); ctx.roundRect(x0 + i * cw + 2, y - 22, cw - 4, 44, 5); ctx.fill(); ctx.restore();
          caps(ctx, M[i], x0 + i * cw + cw / 2, y + 58, k, { size: 18, col: INK.sub, align: 'center', spacing: .1 }); }
        caps(ctx, 'RAINS', x0 + 7 * cw, y - 40, span(t, t5 + .5, t5 + 1.1), { size: 18, col: SEA.core, align: 'center', spacing: .24 });
        const mk = span(t, tYear - .9, tYear - .3), mx = x0 + 5 * cw + cw * .3;
        if (mk > 0) { const my = lerp(y - 160, y - 4, expoOut(mk)); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx - 12, my - 22); ctx.lineTo(mx + 12, my - 22); ctx.closePath(); ctx.fill(); K.halo(ctx, mx, my, 40, .6 * mk, GOLD.base, GOLD.core);
          lab(ctx, 'SOW', mx, my - 38, span(mk, .5, 1), { size: 24, col: GOLD.lit }); }
      }
    } };

  // ================================================================ S206 MONEY → CLEAN POWER, AROUND THE CLOCK · GEOTHERMAL
  const SX = 560, SW = 800, SY0 = 470, GL = 560, PLANT = [1210, GL];
  const S206 = { id: '2.06', out: { k: 'fn', lead: .35, dur: 1.4, fn: K.panFn({ dir: -1, carrier: (ctx, u, t) => {
      const e = quartIO(u), x = lerp(PLANT[0] + 160, 1100, e), y = lerp(GL - 160, 500, e); K.halo(ctx, x, y, 70, .8 * Math.sin(Math.PI * u), GOLD.base, GOLD.core); } }) },
    draw(ctx, t, s) {
      const t6 = s.r('2.06'), t7 = s.r('2.07');
      const tMoney = s.w('money', 0, t6 + .5), tClock = s.w('clock', 0, t6 + 3.0), tGeo = s.w('geothermal', 0, t7 + .4), tDeliv = s.w('delivering', 0, t7 + 1.7), tGoogle = s.w('Google', 0, t7 + 3.9), tMore = s.w('much more', 0, t7 + 5.6);
      K.ground(ctx, t, { glow: [960, 380, 1000, .34], stars: 50 });
      const up = quartIO(span(t, t7 - .3, t7 + .8)), sy = lerp(SY0, 230, up);
      // the data centre pays: coins arc from it into the strip
      const du = span(t, s.a - .2, s.a + .6), dcA = 1 - up;
      if (du > 0 && dcA > 0) { ctx.save(); ctx.globalAlpha *= dcA; K.halo(ctx, 300, 520, 150, .3, CYAN.deep, CYAN.body); K.dcIcon(ctx, 300, 560, 240, t, { a: du }); caps(ctx, 'A.I. MONEY', 300, 610, du, { size: 20, col: CYAN.body, align: 'center', spacing: .2 }); ctx.restore(); }
      for (let i = 0; i < 12; i++) { const t0 = tMoney - .2 + i * .17, k = span(t, t0, t0 + .7); if (k <= 0 || k >= 1) continue; const e = sineIO(k), x0 = 300, y0 = 470, x1 = SX + (i * 2 + 1) / 24 * SW * .9, y1 = sy, cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 150;
        Q.coin(ctx, (1 - e) * (1 - e) * x0 + 2 * (1 - e) * e * cx + e * e * x1, (1 - e) * (1 - e) * y0 + 2 * (1 - e) * e * cy + e * e * y1, 14, { flat: .5 + .5 * Math.cos(t * 6 + i) }); }
      const fill = span(t, tMoney + .2, tClock + .3);
      Q.strip24(ctx, SX, sy - 40, SW, 80, t, { u: span(t, s.a, s.a + .8), fill: (h) => clamp(fill * 24 - h), col: GOLD });
      lab(ctx, 'CLEAN POWER · AROUND THE CLOCK', SX + SW / 2, sy - 70, span(t, tClock - .2, tClock + .5), { size: 26, col: GOLD.lit });
      // 2.07 under the strip, the ground: a geothermal well to the hot rock
      const gu = span(t, t7 - .2, t7 + .7);
      if (gu > 0) {
        ctx.save(); ctx.globalAlpha *= gu;
        const layers = [['#1a2154', GL], ['#151a44', GL + 70], ['#2a1f2e', GL + 150], ['#3a2420', GL + 220]];
        layers.forEach(([c, y], i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-50, y); for (let x = -50; x <= W + 50; x += 60) ctx.lineTo(x, y + 8 * Math.sin(x * .006 + i * 1.7)); ctx.lineTo(W + 50, H + 50); ctx.lineTo(-50, H + 50); ctx.closePath(); ctx.fill(); });
        ctx.fillStyle = K.lin(ctx, 0, GL + 200, 0, H, [[0, rgba(AMBER.base, 0)], [1, rgba(AMBER.base, .55)]]); ctx.fillRect(0, GL + 200, W, H);
        ctx.restore();
        ctx.strokeStyle = rgba('#6f86d8', .5 * gu); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, GL); ctx.lineTo(W, GL); ctx.stroke();
        const dr = sineIO(span(t, tGeo - .3, tGeo + 1.0)), wx = PLANT[0] - 60, depth = 300 * dr;
        ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(wx, GL); ctx.lineTo(wx, GL + depth); ctx.stroke();
        if (dr > 0) K.halo(ctx, wx, GL + depth, 80, .7 * dr, AMBER.base, AMBER.core);
        for (let i = 0; i < 5; i++) { const ph = ((t * .7 + i / 5) % 1), k = span(t, tDeliv - .8, tDeliv); if (k <= 0) continue; ctx.fillStyle = rgba(AMBER.core, .85 * k * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.arc(wx, GL + depth - depth * ph, 6, 0, 7); ctx.fill(); }
        // the plant on the surface: a low hall with steam
        const pk = span(t, tGeo + .2, tGeo + .9);
        if (pk > 0) { ctx.save(); ctx.globalAlpha *= pk; ctx.fillStyle = '#1e2a66'; ctx.fillRect(PLANT[0] - 40, GL - 70, 190, 70); ctx.fillStyle = '#26347a'; ctx.fillRect(PLANT[0] - 40, GL - 78, 190, 10);
          for (let i = 0; i < 3; i++) { const ph = ((t * .35 + i / 3) % 1); ctx.fillStyle = rgba('#e8ecff', .32 * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.arc(PLANT[0] + 90 + ph * 40, GL - 90 - ph * 120, 14 + 26 * ph, 0, 7); ctx.fill(); }
          ctx.restore(); }
        // power runs up into the strip
        const pw = span(t, tDeliv - .2, tDeliv + .6); if (pw > 0) Q.wire(ctx, [PLANT[0] + 40, GL - 78], [SX + SW * .8, sy + 46], pw, { col: rgba(GOLD.lit, .8), lw: 3, glow: pw, sag: -20 });
        lab(ctx, 'FIRST POWER · SEPT 2026', 470, GL + 70, span(t, tDeliv - .05, tDeliv + .5), { size: 26, col: AMBER.lit });
        const gk = span(t, tGoogle - .1, tGoogle + .6);
        if (gk > 0) { const bx = 1500, by = 820, bw = 300, bh = 150 * expoOut(span(t, tMore - .4, tMore + .5)) + 20; ctx.save(); ctx.globalAlpha *= gk; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.setLineDash([10, 8]); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - bh - 160, bw, bh, 8); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
          caps(ctx, 'GOOGLE SIGNED', bx, by - bh - 186, gk, { size: 20, col: INK.sub, align: 'center', spacing: .2 });
          big(ctx, [['396 MW', .8]], bx, by - 160 - bh / 2 + 22, 58, span(t, tMore - .3, tMore + .4), { align: 'center' });
          caps(ctx, 'FROM 2028', bx, by - 128, span(t, tMore - .1, tMore + .5), { size: 22, col: GOLD.lit, align: 'center', spacing: .24 }); }
      }
    } };

  // ================================================================ S208 LIEBREICH · THE QUOTE · NOT A DIRECTION · STILL LACKING
  const Z1 = Tm.quote('Z1'), ZW = quoteWords(Tm, Z1 ? Z1.text : 'This year will go down in history as the year the energy sector woke up to AI.', '2.09', 11);
  const WIN = [1180, 640];   // the lit window the quote card sinks into
  const gains = (t, b) => ({ u: span(t, b - .9, b - .45) });
  // the savings A.I. could bring (2.11): three ghost weights inside the dashed bar; at the end of the shot they turn solid and fly to the pan
  const GAINS = [['phone', 573, 398], ['geo', 960, 398], ['sky', 1347, 398]], GS = 1.5;
  const S208 = { id: '2.08', pre: .3,
    out: { k: 'fn', lead: .35, dur: 1.0, fn: K.panFn({ dir: -1, carrier: (ctx, u, t) => {
      const e = quartIO(u), to = S212above(t);
      GAINS.forEach(([kind, x0, y0], i) => { const x = lerp(x0 - W * e, to[0] + (i - 1) * 90, e), y = lerp(y0, to[1], e) - 160 * Math.sin(Math.PI * e); K.weight(ctx, kind, x, y, lerp(GS, 1, e), t); });
    } }) },
    draw(ctx, t, s) {
      const t8 = s.r('2.08'), t9 = s.r('2.09'), t10 = s.r('2.10'), t11 = s.r('2.11');
      const tName = s.w('Liebreich', 0, t8 + 1.4), tWake = s.w('wake up', 0, t8 + 3.6), tDir = s.w('direction', 0, t10 + 1.6), tSav = s.w('savings', 0, t11 + .7), tLack = s.w('still lacking', 0, t11 + 5.6);
      K.ground(ctx, t, { glow: [960, 420, 1000, .32], stars: 70 });
      const lit = sineIO(span(t, tWake - 1.6, tWake + .8)), dim11 = 1 - .55 * span(t, t11 - .3, t11 + .6);
      ctx.save(); ctx.globalAlpha *= dim11; Q.skyline(ctx, -20, 820, W + 40, t, { lit, seed: 33 }); ctx.restore();
      ctx.fillStyle = K.lin(ctx, 0, 820, 0, H, [[0, '#0a1036'], [1, '#04061a']]); ctx.fillRect(-W, 820, W * 3, H);
      // the name
      const nu = env(t, tName - .4, t9 - .1, .5, .4);
      K.nameC(ctx, 'Michael Liebreich', 'ENERGY ANALYST · BLOOMBERGNEF', 960, 330, nu);
      // 2.09 the quote card, timed to the voice; 2.10 it sinks into a window of the city
      const qa = span(t, t9 - .3, t9 + .2), sink = sineIO(span(t, t10 - .35, t10 + .55));
      if (qa > 0 && sink < 1) {
        ctx.save(); const k = lerp(1, .02, sink), cx = lerp(960, WIN[0], sink), cy = lerp(330, WIN[1], sink); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-960, -330); ctx.globalAlpha *= qa * (1 - span(sink, .8, 1));
        K.quoteCard(ctx, t, { x: 330, y: 300, w: 1280, size: 62, words: ZW, who: 'MICHAEL LIEBREICH' }); ctx.restore();
      }
      if (sink > 0) K.halo(ctx, WIN[0], WIN[1], 90, .9 * Math.sin(Math.PI * sink) + .3 * span(sink, .9, 1), GOLD.base, GOLD.core);
      // the needle: awake, but pointing nowhere
      const nd = span(t, t10 - .1, t10 + .6) * (1 - span(t, t11 + .2, t11 + .9));
      if (nd > 0) { const cx = 960, cy = 360, L = 230, ang = t * 2.3 + 1.4 * Math.sin(t * 1.7) + .9 * Math.sin(t * 3.1);
        ctx.save(); ctx.globalAlpha *= nd; K.halo(ctx, cx, cy, 160, .35, GOLD.base, GOLD.core); ctx.strokeStyle = rgba(GOLD.lit, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, L + 24, 0, 7); ctx.stroke();
          ctx.translate(cx, cy); ctx.rotate(ang); ctx.fillStyle = K.lin(ctx, 0, -14, 0, 14, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.shade]]);
          ctx.beginPath(); ctx.moveTo(-L * .55, 0); ctx.lineTo(0, -12); ctx.lineTo(L, 0); ctx.lineTo(0, 12); ctx.closePath(); ctx.fill(); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); ctx.restore();
        lab(ctx, 'NOT A DIRECTION', 960, 690, span(t, tDir - .1, tDir + .5) * (1 - span(t, t11 - .2, t11 + .3)), { size: 32, col: P.cream }); }
      // 2.11 the savings A.I. could bring: dashed, empty; the policies "still lacking"
      const sv = span(t, tSav - .3, tSav + .6);
      const gu = gains(t, s.b).u;
      if (sv > 0) { const x0 = 380, w = 1160, y0 = 240, h = 180, lk = span(t, tLack - .3, tLack + .4);
        caps(ctx, 'SAVINGS A.I. COULD BRING TO ENERGY', x0, y0 - 22, sv, { size: 22, col: GOLD.lit, spacing: .18 });
        ctx.save(); ctx.globalAlpha *= sv; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 3; ctx.setLineDash([12, 9]); ctx.lineDashOffset = -t * 9; ctx.beginPath(); ctx.roundRect(x0, y0, w * expoOut(sv), h, 10); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = rgba(GOLD.base, .08); ctx.fill(); ctx.restore();
        // the ghosts of what it could bring (phone, heat, city), one by one along the bar; they dim at "still lacking"
        GAINS.forEach(([kind, x, y], i) => { const k = span(t, tSav + .2 + i * .25, tSav + .9 + i * .25); if (k <= 0) return; const sol = span(gu, i * .15, i * .15 + .7);
          K.weight(ctx, kind, x, y + 6 * Math.sin(t * 1.3 + i * 2), GS, t, { a: (1 - sol) * k * lerp(.3, .17, lk) * (1 + .15 * Math.sin(t * 2.1 + i)) }); });
        caps(ctx, 'POLICIES TO GET THEM', x0, y0 + h + 72, span(t, tLack - 1.6, tLack - 1.0), { size: 22, col: INK.sub, spacing: .18 });
        if (lk > 0) big(ctx, [['“still lacking”', .2]], x0, y0 + h + 152, 74, lk); }
      // (from the start of the out pan the carrier draws them: no double image)
      if (gu > 0 && t < s.b - .35) GAINS.forEach(([kind, x, y], i) => { const k = span(gu, i * .15, i * .15 + .7); K.weight(ctx, kind, x, y, GS, t, { a: k }); });
    } };

  // ================================================================ S212 THE SCALE SWINGS BACK · NOT LEVEL · TODAY · 2050 ?
  const cam12 = (t) => ({ x: K.drift(t, 4, 2) + 40 * Math.sin(t * .2), y: K.drift(t, 2, 4) + 10, z: 1.03 + .03 * sineIO(span(t, R['2.12'], R['2.15'] + 4)), fx: 960, fy: 560 });
  const panPt = (t, side, dy = 0) => { const G = K.scaleGeom({ x: SC.x, y: SC.y, s: SC.s, tilt: tilt(t) }), p = side === 'L' ? G.pL : G.pR; return scalePt(cam12(t), p[0], p[1] + dy); };
  function S212above(t) { const [x, y] = panPt(t, 'R', 0); return [x, y - 250]; }
  const S212 = { id: '2.12', pre: .1,
    draw(ctx, t, s) {
      const t12 = s.r('2.12'), t13 = s.r('2.13'), t14 = s.r('2.14'), t15 = s.r('2.15');
      const tLevel = s.w('level', 0, t13 + .4), tToday = s.w('Today', 0, t14 + .05), tHeavy = s.w('heavier', 0, t14 + 1.7), tReal = s.w('real', 0, t15 + .8), tFifty = s.w('fifty', 0, t15 + 4.0);
      const cam = cam12(t), tr = span(t, t15 - .2, t15 + .8), trem = .035 * tr * Math.sin(t * 9) * (1 + .5 * Math.sin(t * 3.3));
      const ab = S212above(t), land = [t12 + .65, t12 + .8, t12 + .95];   // after the pan (it ends at s.a + .65)
      const wR = [['phone', 0], ['sky', 1], ['geo', 2]].map(([kind, slot], i) => ({ kind, slot, u: t >= land[i] ? 1 : span(t, s.a + .65, land[i]), from: [ab[0] + (i - 1) * 90, ab[1], 1] }));
      wR.push({ kind: 'eff', slot: 1.35, u: 1 });
      const wL = ['gas', 'japan', 'dry'].map((kind, i) => ({ kind, slot: i, u: 1 }));
      scaleWorld(ctx, t, { cam, tilt: tilt(t) + trem, glowL: .55 + .5 * env(t, tHeavy - .4, 1e9), glowR: .9, labL: 1, labR: 1, wL, wR,
        after: (c, G) => {
          const lv = span(t, tLevel - .4, tLevel + .3) * (1 - span(t, t15 + 1.5, t15 + 2.2));
          if (lv > 0) { const [px, py] = scalePt(cam, G.piv[0], G.piv[1]); c.save(); c.strokeStyle = rgba(P.cream, .6 * lv); c.lineWidth = 2; c.setLineDash([10, 10]); c.beginPath(); c.moveTo(px - 520 * lv, py); c.lineTo(px + 520 * lv, py); c.stroke(); c.restore();
            lab(c, 'NOT LEVEL', px - 330, py - 24, span(t, tLevel - .1, tLevel + .4) * (1 - span(t, t14 - .3, t14)), { size: 26, col: P.cream }); }
          const td = span(t, tToday - .15, tToday + .4) * (1 - span(t, tFifty - .8, tFifty - .3));
          lab(c, 'TODAY', 960, 120, td, { size: 34, col: STEEL.lit, spacing: .3 });
          const f = span(t, tFifty - .5, tFifty + .3);
          if (f > 0) { big(c, [['2050', .9]], 920, 150, 110, f, { align: 'center' }); K.T(c, '?', 1060, 150, { size: 110, serif: true, col: GOLD.lit, align: 'center', a: span(t, tFifty + .2, tFifty + .7) }); }
        } });
    } };

  return [S204, S206, S208, S212];
}
