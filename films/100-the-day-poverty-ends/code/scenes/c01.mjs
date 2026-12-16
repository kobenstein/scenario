// Film 100 · c01 HOOK (H.01–H.14, LEAD; the quality bar for c02–c11, docs/BRIEF-builders.md).
// S1 'H.01' THE LEITBILD (thumbnail A): the zero ring over the village street at dawn, people with raised arms, you small in the yellow coat.
//    Frame 0 = the thumbnail (type 2050 / POVERTY ENDS top left) · H.02 card SCENARIO · 2050 – IF WE GET AI RIGHT; the arms rise · at the end
//    the ring narrows into a serif "0" and a digit row slides in left of it: the ring IS the last zero of a long number
//                                                                   carrier: PULL back: the whole picture shrinks into the market-square screen →
// S2 'H.03' FOUR SCREENS (stadium · living room · a bus in Lomé · the market square): the same number falling on each
//                                                                   carrier: PORTAL into the market screen →
// S3 'H.04' THE COUNTER as a graphic: big serif digits running down, PEOPLE IN EXTREME POVERTY, a field of figure dots going dark
//                                                                   carrier: PULL back into the market screen →
// S4 'H.05' THE MARKET SQUARE at night: a crowd under the big screen, you among them; 3 – 2 – 1 · H.06 every digit lands on 0, a held breath
//    (slow push on the screen) · H.07 ZERO: the 0 lifts off the screen, grows and becomes THE RING over the square, the hands go up (wow)
//                                                                   carrier: the ring's lower arc flattens into the line of history (fn) →
// S5 'H.08' HISTORY, schematic: a long line, the band ALMOST NOTHING under it empties at its end; gold point FIRST TIME · H.09 the question ·
//    H.10 HARD ACCENT: TODAY · 2026, the counter snaps 0 → 811,000,000 (digits run UP), the gold point 2050 slides out of reach · H.11 the line
//    2026 → 2030 bends UP: MORE THAN TODAY (source World Bank 2026)  carrier: IRIS out of the line's end point →
// S6 'H.12' THE PRICE TAG: one gold coin = every $1 the world earns; a sliver of less than half a cent lights up and lifts out ·
//    H.13 AFFORDABLE. (the sliver becomes its full stop) · H.14 NOT AUTOMATIC. on a gold rule
// Hand-over to c02 (2.01): the GOLD RULE C01_RULE stays where it is; B1 draws 2.01's big counter on it (K.bigCounter with
// y = C01_RULE.y - 33, size 150, x = C01_RULE.x): the type above lifts away, the digits rise onto the same rule (out = fn below).
import * as K from '../lib/f100_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, bump, big, caps, measure, maskLine, rise, GOLD, STEEL, AMBER, INK, SUN, VIL, MS, FS } = K;

// ---------------------------------------------------------------- shared
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 }
function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
// the market screen inside the four-screens picture (FS[3] panel; see K.fourScreens) – the number lives on this screen through the hook
const FSM = (() => { const [x, y, w, h] = FS[3], s = MS.scr; return [x + s[0] * w / W, y + (s[1] + 120) * h / H, s[2] * w / W, s[3] * h / H]; })();
// the history line (S5) and the rule handed to c02
const HL = { x0: 170, x1: 1700, y: 600, band: 170 };
export const C01_RULE = { x: W / 2, y: 600, w: 760 };
const CHART = { x0: 420, x1: 1500, y0: 640, y1: 330 };   // H.11 mini chart: 2026 → 2030; value axis: TODAY at y 520

export default async function c01(Tm, R) {
  const G = (ph, fb) => { try { return Tm.G(ph); } catch { return fb; } };
  // ---- the countdown (one clock across S2 – S4): 811,000,000 falls (log scale) until "last seconds", then 3 · 2 · 1 · 0
  const t0 = R['H.03'], t3 = G('seconds of', 16.9), t2 = G("New Year's", 17.6), t1 = G('Eve.', 18.3), tz = G('the number stops', 19.3) + .35;
  const countdown = (t) => {
    if (t < t3) { const p = clamp((t - t0 - .4) / (t3 - t0 - .4)); return Math.exp(lerp(Math.log(811e6), Math.log(3.2), p ** 1.7)); }
    if (t < t2) return K.rollTo(t, t3, 3.2, 3, .3);
    if (t < t1) return K.rollTo(t, t2, 3, 2, .35);
    if (t < tz) return K.rollTo(t, t1, 2, 1, .35);
    return K.rollTo(t, tz, 1, 0, .35);
  };

  // ================================================================ S1 the leitbild (thumbnail A)
  const S1 = { id: 'H.01', out: { k: 'pull', lead: .35, dur: 1.15, ease: sineIO, fadeFrom: .45, fadeTo: .9, radius: 8, win: FSM },
    draw(ctx, t, s) {
      const tTw = s.w('Twenty fifty'), tR = s.we('get A.I. right'), z = 1 + .05 * sineIO(span(t, -.3, s.b));
      const fold = sineIO(span(t, s.b - 1.0, s.b - .15));   // the ring narrows into a serif zero, digits slide in
      ctx.save(); zoomAt(ctx, z, VIL.rx, VIL.ry + 120);
      K.village(ctx, t, { cam: { x: K.drift(t, 6, 1), y: K.drift(t, 3, 4) }, dawn: .3 + .08 * span(t, 0, 6), ring: 1, crowd: 1, lift: .75 + .25 * span(t, tTw - .2, tTw + 1.2), ringSx: lerp(1, .74, fold), rays: 1 - .6 * fold });
      if (fold > 0) {   // "811,000,00" left of the ring: the ring becomes the last digit of the number
        const S = VIL.R * 2 / .7 * (1 - .02 * fold), base = VIL.ry + VIL.R * .98, xr = VIL.rx - VIL.R * .74 - S * .06;
        ctx.save(); ctx.globalAlpha *= fold; ctx.translate(-(1 - fold) * 260, 0);
        K.T(ctx, '811,000,00', xr, base, { size: S, serif: true, col: mixHex(P.cream, GOLD.lit, .35), align: 'right' }); ctx.restore();
      }
      ctx.restore();
      // frame 0 = the thumbnail type (POVERTY ENDS cream / 2050 gold, as fixed thumbnail A, bold condensed, top left); it sinks as the card rises
      const ty = 1 - span(t, s.b - 1.55, s.b - 1.05);
      if (ty > 0) {
        maskLine(ctx, [['POVERTY', 0]], 120, 270, 150, rise(ty), { serif: false, weight: 800, glow: true });
        maskLine(ctx, [['ENDS', 0]], 120, 420, 150, rise(ty), { serif: false, weight: 800, glow: true });
        maskLine(ctx, [['2050', 0]], 120, 570, 150, rise(ty), { serif: false, weight: 800, glow: true, col: '#F2B632' });
        const cu = span(t, tTw - .1, tTw + .5) * ty;
        caps(ctx, 'SCENARIO · 2050', 124, 640, cu, { size: 24, col: GOLD.lit, spacing: .3 });
        caps(ctx, 'IF WE GET A.I. RIGHT', 124, 676, span(t, s.w('if we') - .1, s.w('if we') + .5) * ty, { size: 24, col: P.cream, spacing: .3 });
      }
    } };

  // ================================================================ S2 four screens, the same number falling
  const S2 = { id: 'H.03', out: { k: 'portal', lead: .3, dur: 1.0, ease: sineIO, win: FSM },
    draw(ctx, t, s) {
      const u = [0, 1, 2, 3].map((i) => i === 3 ? 1 : span(t, s.a - .1 + i * .22, s.a + .6 + i * .22));
      const z = 1 + .03 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, FSM[0] + FSM[2] / 2, FSM[1] + FSM[3] / 2); K.fourScreens(ctx, t, { v: countdown(t), u }); ctx.restore();
    } };

  // ================================================================ S3 the counter as a graphic
  const S3 = { id: 'H.04', out: { k: 'pull', lead: .3, dur: 1.0, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 8, win: (() => { const [x, y, w, h] = MS.scr; return [x + 60, y + 10, w - 120, h - 20]; })() },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 420, 900, .5] });
      const v = countdown(t), u = span(t, s.a - .3, s.a + .4);
      K.bigCounter(ctx, t, { v, x: W / 2, y: 470, size: 170, u, label: '' });
      caps(ctx, 'PEOPLE IN EXTREME POVERTY', W / 2, 560, span(t, s.w('extreme poverty') - .2, s.w('extreme poverty') + .4), { size: 28, col: GOLD.lit, align: 'center', spacing: .26 });
      const p = clamp(1 - Math.log(Math.max(1, v)) / Math.log(811e6));   // share of the way to zero
      K.dotField(ctx, t, { x: 330, y: 660, cols: 42, rows: 4, s: 30, col: P.cream, u: span(t, s.w('counts every') - .2, s.w('every person') + .6), k: p * 168 * 1.4, seed: 4 });
    } };

  // ================================================================ S4 the market square: 3 – 2 – 1 – ZERO, the zero becomes the ring
  const tZ = R['H.07'];
  const RING = { x: 960, y: 330, R: 250, r: 168 };
  // ring morph after "Zero.": from the screen's last digit (a serif 0) up to the ring over the square
  const ringAt = (t, scr) => { const k = sineIO(span(t, tZ - .05, tZ + 1.1)); const [dx, dy, ds] = scr.digit;
    return { k, x: lerp(dx, RING.x, k), y: lerp(dy - ds * .36, RING.y, k), R: lerp(ds * .36, RING.R, k), r: lerp(ds * .27, RING.r, k), sx: lerp(.72, 1, k) }; };
  const camS4 = (t, s) => { const push = sineIO(span(t, s.r('H.06') - .4, tZ)), back = sineIO(span(t, tZ, tZ + 1.6));
    const z = 1 + .3 * push * (1 - back) + .02 * span(t, s.a, s.b); return { z, fx: 960, fy: lerp(320, 420, back), y: -60 * back, x: K.drift(t, 8, 3) }; };
  const S4 = { id: 'H.05', pre: .3,
    out: { k: 'fn', lead: .25, dur: 1.5, fn: (ctx, u, dA, dB, t) => {
      // the ring's lower arc flattens into the line of history: the ring stretches sideways, its height collapses onto HL.y; B rises behind
      const e = quartIO(clamp(u)); ctx.save(); ctx.globalAlpha = 1 - span(u, .05, .55); dA(ctx); ctx.restore();
      ctx.save(); ctx.globalAlpha = span(u, .45, 1); dB(ctx); ctx.restore();
      const rx = lerp(RING.R, (HL.x1 - HL.x0) / 2, e), ry = lerp(RING.R, 2, e), cx = lerp(RING.x, (HL.x0 + HL.x1) / 2, e), cy = lerp(RING.y, HL.y, e), th = lerp(RING.R - RING.r, 4, e);
      ctx.save(); ctx.globalAlpha = 1 - span(u, .8, 1); ctx.strokeStyle = mixHex(SUN.core, P.cream, e); ctx.lineWidth = th; ctx.shadowColor = rgba(SUN.gold, .8); ctx.shadowBlur = 30 * (1 - e);
      ctx.beginPath(); ctx.ellipse(cx, cy - ry * (1 - e) * 0, rx, Math.max(1, ry), 0, 0, 7); ctx.stroke(); ctx.restore();
    } },
    draw(ctx, t, s) {
      const cam = camS4(t, s), lift = Math.max(sineIO(span(t, tZ - .05, tZ + .45)), .25 * span(t, t3, t1));
      const zero = span(t, tz - .1, tz + .3), lifting = span(t, tZ - .05, tZ + .2);
      const v = countdown(t), sc = K.marketSquare(ctx, t, { cam, v: lifting > 0 ? null : v, lift, screenA: 1 - .5 * span(t, tZ + .2, tZ + 1.2) });
      // H.06 the held breath: a thin gold line under the 0 on the screen
      if (zero > 0 && lifting < 1) { const [dx, dy, ds] = sc.digit; ctx.fillStyle = rgba(GOLD.lit, .8 * zero * (1 - lifting)); ctx.fillRect(dx - ds * .3, dy + ds * .1, ds * .6 * sineIO(zero), 3); }
      if (lifting > 0) { const g = ringAt(t, sc);
        // the light of the ring over the square (the crowd below is already lit gold by the screen)
        K.ring(ctx, g.x, g.y, g.R, g.r, t, { a: 1, rays: g.k, sx: g.sx, inner: g.k > .5 ? mixHex(K.NIGHT.c, K.DAWN.b, .3) : null }); }
    } };

  // ================================================================ S5 history → the question → TODAY → the next five years
  const S5 = { id: 'H.08', out: { k: 'fn', lead: .15, dur: .5, fn: (ctx, u, dA, dB) => { dA(ctx); ctx.save(); ctx.globalAlpha = sineIO(clamp(u)); dB(ctx); ctx.restore(); } } };
  const t10 = R['H.10'], t11 = R['H.11'];
  // the chart's end point (gold) – the iris opens out of it into the coin
  const endPt = (t, s) => { const g = sineIO(span(t, s.w('more people') - .3, s.we('this decade'))); return [CHART.x1, lerp(520, 400, g)]; };
  S5.draw = (ctx, t, s) => {
    K.ground(ctx, t, { glow: [1100, 520, 1000, .4] });
    const away = sineIO(span(t, t10 - .05, t10 + .3));   // the hard accent: history and question drop away fast
    // --- history (H.08): line, band ALMOST NOTHING, gold point FIRST TIME
    if (away < 1) {
      ctx.save(); ctx.globalAlpha *= 1 - away; ctx.translate(0, 140 * away * away);
      const dl = sineIO(span(t, s.a - .1, s.w('history') + .4)), xe = lerp(HL.x0, HL.x1, dl), empt = sineIO(span(t, s.w('nobody') - .2, s.we('almost nothing') + .2));
      const bandH = (x) => { const p = (x - HL.x0) / (HL.x1 - HL.x0); return HL.band * (p < .84 ? 1 : 1 - empt * sineIO(clamp((p - .84) / .16))); };
      // the band under the line (people living on almost nothing): steel, filled up to the drawn point; at the end of history it empties
      ctx.fillStyle = K.lin(ctx, 0, HL.y, 0, HL.y + HL.band, [[0, rgba(STEEL.shade, .75)], [1, rgba(STEEL.deep, .55)]]);
      ctx.beginPath(); ctx.moveTo(HL.x0, HL.y); for (let x = HL.x0; x <= xe; x += 8) ctx.lineTo(x, HL.y + bandH(x)); ctx.lineTo(xe, HL.y + bandH(xe)); ctx.lineTo(xe, HL.y); ctx.closePath(); ctx.fill();
      caps(ctx, 'ALMOST NOTHING', HL.x0 + 30, HL.y + 60, Math.max(span(dl, .3, .6) * .6, span(t, s.w('almost') - .3, s.w('almost') + .3)), { size: 22, col: STEEL.lit, spacing: .2 });
      caps(ctx, 'HUMAN HISTORY', HL.x0, HL.y - 26, span(dl, .05, .35), { size: 20, col: INK.sub, spacing: .22 });
      ctx.fillStyle = P.cream; ctx.fillRect(HL.x0, HL.y - 2, xe - HL.x0, 4);
      const gp = span(t, s.w('nobody') + .3, s.w('nobody') + 1.0);
      if (gp > 0) { K.pin(ctx, HL.x1, HL.y, t, { u: gp, r: 13, col: GOLD.lit, pulse: 1 }); caps(ctx, 'FIRST TIME', HL.x1, HL.y - 40, gp, { size: 22, col: GOLD.lit, align: 'center', spacing: .24 }); }
      // --- H.09 the question (the picture dims to let it stand)
      const tq = R['H.09'], q = (ph) => { try { return Tm.G(ph, 0, tq - .3); } catch { return tq + 1; } };
      sayLine(ctx, t, [['So', tq], ['what', q('what has')], ['has', q('has to')], ['to', q('to happen')], ['happen,', q('happen')], ['starting', q('starting')], ['now,', q('now')]], W / 2, 250, 78, { align: 'center' });
      sayLine(ctx, t, [['for', q('for you')], ['you', q('you to'), 1], ['to', q('to see')], ['see', q('see this')], ['this', q('this day')], ['day?', q('day')]], W / 2, 350, 78, { align: 'center' });
      ctx.restore();
    }
    // --- H.10 TODAY: the counter snaps 0 → 811,000,000, digits run UP; the 2050 point slides out of reach
    if (t >= t10 - .05) {
      const shr = sineIO(span(t, t11 - .2, t11 + .8));   // H.11: the counter shrinks to the chart's start
      const v = t < t10 + .25 ? 0 : K.rollTo(t, t10 + .25, 0, 811e6, 1.1);
      const x = lerp(W / 2, CHART.x0 + 40, shr), y = lerp(470, 470, shr), size = lerp(170, 62, shr);
      K.digits(ctx, v, x, y, size, { align: shr > .5 ? 'left' : 'center', glow: 1 - shr, lead: 1 });
      caps(ctx, 'PEOPLE IN EXTREME POVERTY', W / 2, 560, span(t, t10, t10 + .4) * (1 - shr), { size: 26, col: P.cream, align: 'center', spacing: .24 });
      // the gold point 2050 slides away to the right, out of reach
      const sl = sineIO(span(t, s.w('moving further') - .1, s.we('further away') + .3)), gx = lerp(1640, 2160, sl);
      if (t < t11 + .5) { K.pin(ctx, gx, 470, t, { u: span(t, t10 + .1, t10 + .5), r: 14, col: GOLD.lit }); caps(ctx, '2050', gx, 430, span(t, t10 + .1, t10 + .5) * (1 - span(t, t11 - .2, t11 + .4)), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 }); }
      // --- H.11 the next five years (no past year in minute 1): a line 2026 → 2030 that bends UP
      const cu = span(t, t11 - .1, t11 + .6);
      if (cu > 0) {
        ctx.save(); ctx.globalAlpha *= cu;
        ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(CHART.x0, CHART.y0, CHART.x1 - CHART.x0, 2);
        ['2026', '2027', '2028', '2029', '2030'].forEach((yr, i) => { const x = lerp(CHART.x0, CHART.x1, i / 4); ctx.fillRect(x - 1, CHART.y0, 2, 10); caps(ctx, yr, x, CHART.y0 + 44, 1, { size: 24, col: i === 0 ? STEEL.lit : INK.sub, align: 'center', spacing: .12 }); });
        ctx.setLineDash([10, 9]); ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(CHART.x0, 520); ctx.lineTo(CHART.x1, 520); ctx.stroke(); ctx.setLineDash([]);
        caps(ctx, 'TODAY', CHART.x1 + 18, 527, 1, { size: 18, col: STEEL.lit, spacing: .2 });
        ctx.restore();
        const dl = sineIO(span(t, t11 + .2, s.we('this decade') + .2)), g = sineIO(span(t, s.w('more people') - .3, s.we('this decade')));
        ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
        for (let i = 0; i <= 60 * dl; i++) { const p = i / 60, y = 520 - 120 * g * p ** 1.6 + 4 * Math.sin(p * 9) * (1 - p); i ? ctx.lineTo(lerp(CHART.x0, CHART.x1, p), y) : ctx.moveTo(CHART.x0, y); } ctx.stroke();
        const [ex, ey] = endPt(t, s); if (dl > .98) K.pin(ctx, ex, ey, t, { u: span(t, s.we('this decade'), s.we('this decade') + .4), r: 12, col: GOLD.lit });
        big(ctx, [['More than today', .9]], ex, ey - 60, 58, span(t, s.w('more people') - .1, s.w('more people') + .5), { align: 'right' });
        caps(ctx, 'SOURCE: WORLD BANK, POVERTY, PROSPERITY AND PLANET REPORT 2026', CHART.x0, 790, span(t, t11 + .6, t11 + 1.3), { size: 16, col: INK.sub, spacing: .14 });
      }
    }
  };

  // ================================================================ S6 the price tag → AFFORDABLE. NOT AUTOMATIC.
  const COIN = { x: 560, y: 450, r: 230 };
  const S6 = { id: 'H.12',
    out: (next) => next ? { k: 'fn', lead: .2, dur: 1.0, fn: (ctx, u, dA, dB) => { ctx.save(); ctx.globalAlpha = 1 - span(u, 0, .6); ctx.translate(0, -50 * sineIO(u)); dA(ctx); ctx.restore(); ctx.save(); ctx.globalAlpha = span(u, .25, .8); dB(ctx); ctx.restore(); } } : null,
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [800, 470, 1000, .45] });
      const t13 = s.r('H.13'), t14 = s.r('H.14'), up = sineIO(span(t, t13 - .3, t13 + .5));
      const sl = span(t, s.w('small') - .1, s.w('small') + .7), ang = -.32, fa = 1 - up;
      // the coin and the card (lift away for the kernsatz)
      ctx.save(); ctx.globalAlpha *= 1 - up; ctx.translate(0, -90 * up);
      const g0 = sineIO(span(t, s.a - .15, s.a + .9)), cx = lerp(CHART.x1, COIN.x, g0), cy = lerp(400, COIN.y, g0), cr = lerp(12, COIN.r, g0);
      K.coin(ctx, cx, cy, cr, t, { label: g0 > .5 ? '$1' : '', sliver: g0 > .9 ? { frac: .0046, lift: sl * .28, ang, glow: 1.5 + bump(t, s.w('half a cent'), 1) } : null });
      caps(ctx, 'EVERY $1 THE WORLD EARNS', COIN.x, COIN.y + COIN.r + 66, span(t, s.w('every dollar') - .2, s.w('every dollar') + .4), { size: 22, col: P.cream, align: 'center', spacing: .2 });
      big(ctx, [['Less than ½ cent', .9]], 930, 420, 96, fa * span(t, s.w('less than') - .1, s.w('less than') + .5));
      caps(ctx, 'OF EVERY $1 THE WORLD EARNS', 934, 480, span(t, s.w('of every') - .1, s.w('of every') + .5), { size: 28, col: P.cream, spacing: .2 });
      caps(ctx, 'OUR ESTIMATE AT THE $3 LINE,', 934, 540, span(t, s.w('world earns') - .1, s.w('world earns') + .6), { size: 16, col: INK.sub, spacing: .16 });
      caps(ctx, 'BASED ON SAHOO, BLUMENSTOCK ET AL. 2026', 934, 566, span(t, s.w('world earns'), s.w('world earns') + .7), { size: 16, col: INK.sub, spacing: .16 });
      caps(ctx, 'THE PRICE TAG', 934, 330, span(t, s.w('price tag') - .1, s.w('price tag') + .4), { size: 22, col: GOLD.lit, spacing: .3 });
      ctx.restore();
      // H.13 AFFORDABLE. – the sliver flies in and becomes its full stop
      const sz = 140, wA = measure('Affordable', sz, true), xA = W / 2 - (wA + 30) / 2, yA = 440;
      big(ctx, [['Affordable', .5]], xA, yA, sz, span(t, t13 - .05, t13 + .45));
      const fly = sineIO(span(t, t13 - .1, s.w('affordable') + .2)), dot = [xA + wA + 18, yA - 12];
      const tipNow = [COIN.x + Math.cos(ang) * COIN.r * 1.28, COIN.y + Math.sin(ang) * COIN.r * 1.28];
      if (fly > 0) { const from = [tipNow[0], tipNow[1] - 90 * up], p = K.lerpPt(from, dot, fly), rr = lerp(10, 15, fly);
        K.halo(ctx, p[0], p[1], 60, .5, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(p[0], p[1] - 4 * bump(fly, 0, 1), rr, 0, 7); ctx.fill(); }
      // H.14 NOT AUTOMATIC. on the gold rule (the rule stays for c02's counter)
      const wN = measure('Not automatic.', 110, true);
      big(ctx, [['Not automatic.', 0]], W / 2 - wN / 2, 560, 110, span(t, t14 - .05, t14 + .45));
      const ru = sineIO(span(t, s.w('automatic') - .1, s.w('automatic') + .6)); ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(C01_RULE.x - C01_RULE.w / 2 * ru, C01_RULE.y, C01_RULE.w * ru, 3);
    } };

  return [S1, S2, S3, S4, S5, S6];
}
