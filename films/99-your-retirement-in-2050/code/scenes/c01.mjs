// Film 99 · c01 HOOK (H.01–H.19, LEAD; the quality bar for c02–c10, docs/BRIEF-builders.md). Six shots, each one continuous scene:
// S1 'H.01' THE LEITBILD (thumbnail A): the park under the huge golden sun, you (yellow coat, white bun, cane) arm in arm with the carer, the
//    helper with the grocery bags a step behind. Frame 0 reads like the thumbnail (RETIRED IN 2050); the title rises word by word.
//                                                     carrier: the sun becomes the round stairwell window (circleMatch) →
// S2 'H.02' THE STAIRWELL HOUSE (H.02–H.09, one shot, the camera follows the action): the flat, the old work bag; the helper climbs the stairs
//    with the box (camera follows it), sets it down at your door; the bell rings; NOT A ROBOT: it steps aside; the carer comes up, the door
//    opens, EVERY WEEK; the pay slip from her bag (CARE WORK · PAID WELL); the two of you at the table, the hour ring closes: TIME FOR YOU.
//                                                     carrier: PORTAL into the envelope on the table →
// S3 'H.10' THE ENVELOPE (H.10–H.11): PAID IN FULL lands on "full"; it multiplies backwards into a row of twelve months.
//                                                     carrier: PULL — the row of envelopes becomes the row of lit windows of your house →
// S4 'H.12' THE CITY OF 2050: machines at work, people living; WHO PAYS FOR YOUR OLD AGE?   carrier: PORTAL into your window →
// S5 'H.13' ON PAPER (H.13–H.14): the envelope opens into a sheet, IN − OUT = ?, DOESN'T ADD UP; the camera tilts down the IN pipe to the
//    workers whose slips drop coins into the PENSION box; the machine works too, no slip, no coin.
//                                                     carrier: PULL — the row of workers shrinks into the working-age glyphs of China →
// S6 'H.15' THE RATIO → THE VAULT (H.15–H.19, one shot): CHINA 1.8 · GERMANY 1.7 · JAPAN 1.3 (UN WPP 2024), fewer slips, more envelopes;
//    the envelopes fall (the camera tilts down with them) into the vault of the pension fund; it opens: the gold slice of the machine economy.
// Hand-over to c02 (1.01): S6.out = PORTAL into the lifted gold slice (C01_SLICE); c02's first shot { id: '1.01' } starts INSIDE the slice
// (a gold field with cyan chips, the type THAT LAST PART · ISN'T FICTION).
import * as K from '../lib/f99_kit.mjs';
const { NIGHT, W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, measure, drift, GOLD, CYAN, STEEL, INK, PAPER, SUN, HS, PARK, CITY, ROOM } = K;

// ---------------------------------------------------------------- shared
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 }
function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
// a camera that centres (cx, cy) of a world drawn in its own space, zoom z: screen = (W/2 + (x - cx) z, H/2 + (y - cy) z)
const camApply = (ctx, c) => { ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy); };
const camPt = (c, x, y) => [W / 2 + (x - c.cx) * c.z, H / 2 + (y - c.cy) * c.z];
const camRect = (c, x, y, w, h) => { const p = camPt(c, x, y); return [p[0], p[1], w * c.z, h * c.z]; };
// keyframed camera: keys [{ t, z, cx, cy (numbers or fn(t)) }]; each key glides in over d seconds (sineIO), starting .45 s before its time
function camKeys(keys, d = 1.3) {
  const v = (x, t) => (typeof x === 'function' ? x(t) : x);
  return (t) => { let z = v(keys[0].z, t), cx = v(keys[0].cx, t), cy = v(keys[0].cy, t);
    for (let i = 1; i < keys.length; i++) { const k = keys[i], e = sineIO(span(t, k.t - .45, k.t - .45 + (k.d ?? d))); if (e <= 0) break; z = Math.exp(lerp(Math.log(z), Math.log(v(k.z, t)), e)); cx = lerp(cx, v(k.cx, t), e); cy = lerp(cy, v(k.cy, t), e); }
    return { z: z * (1 + .006 * Math.sin(t * .4)), cx: cx + drift(t, 6, 1), cy: cy + drift(t, 4, 3) }; };
}
export const C01_SLICE = { vault: [640, 470, 205], a0: -1.25, a1: -.3 };   // the vault of S6 (screen at rest) and the cut of its slice (c02: 1.01 starts inside it)

export default async function c01(Tm, R) {
  const w = (ph, after = 0) => Tm.G(ph, 0, after), we = (ph, after = 0) => Tm.GE(ph, 0, after);
  const r = (id) => R[id];

  // ================================================================ S1 THE LEITBILD (thumbnail A)
  const camS1 = (t) => ({ x: drift(t, 8, 1), y: drift(t, 4, 4) - 6 * sineIO(span(t, 0, 5.4)), z: 1 + .07 * sineIO(span(t, -.3, 5.6)), fx: PARK.sun[0], fy: PARK.sun[1] - 40 });
  const tY = w('Your retirement'), tR = w('retirement'), tIn = w('in 2050'), t50 = w('2050'), tIf = w('if we get'), tWe = w('we get'), tGet = w('get A.I.'), tAI = w('A.I. right'), tRi = w('right');
  const S1 = { id: 'H.01', out: { k: 'fn', lead: .75, dur: 2.0, fn: K.circleMatch((t) => { const c = camS1(t), p = K.viewPt(c, .14, PARK.sun[0], PARK.sun[1]); return [p[0], p[1], PARK.sun[2] * p[2]]; }, (t) => { const c = camS2(t), p = camPt(c, HS.win[0], HS.win[1]); return [p[0], p[1], HS.win[2] * c.z]; }, { pushA: 1.35, open: .85 }) },
    draw(ctx, t, s) {
      const out = 1 - span(t, r('H.02') - .9, r('H.02') - .45);
      K.park(ctx, t, { cam: camS1(t), sun: .92 + .08 * span(t, 0, 3), warm: .45 + .1 * span(t, 0, 5), pair: { h: 285 * (1 + .025 * t) }, helper: { h: 120 * (1 + .025 * t) }, birds: 7, birdsU: .25 + .03 * t });
      // frame 0 = the thumbnail's line (RETIRED IN 2050), sinking as the spoken title rises
      { const k = (1 - span(t, r('H.02') - .9, r('H.02') - .45)); ctx.save(); ctx.fillStyle = K.rad(ctx, W / 2, 150, 620, [[0, rgba(P.night0, .5 * k)], [1, rgba(P.night0, 0)]]); ctx.fillRect(0, 0, W, 420); ctx.restore(); }
      const th = 1 - span(t, .35, .85);
      if (th > 0) K.maskLine(ctx, [['RETIRED IN ', 0], ['2050', .9]], W / 2, 168, 118, K.rise(th), { serif: false, weight: 600, glow: true, align: 'center' });
      sayLine(ctx, t, [['Your', tY], ['retirement', tR], ['in', tIn], ['2050', t50, .95]], W / 2, 150, 104, { align: 'center', out });
      caps(ctx, 'IF WE GET A.I. RIGHT', W / 2, 220, span(t, tIf - .1, tIf + .45) * out, { size: 34, col: P.cream, align: 'center', spacing: .34 });
    } };

  // ================================================================ S2 THE STAIRWELL HOUSE (H.02–H.09)
  const tTu = w('Tuesday'), tSt = w('You stopped'), tMa = w('A machine carried'), tBe = w('doorbell'), tRg = w('rings', tBe), tNR = w('Not a robot'), tPe = w('A person who'), tEv = w('every week'), tWk = w('week', tEv);
  const tPaid = w("She's paid"), tWell = w('well', tPaid), tTime = w('And she has time'), tTm = w('time for you'), tPn = w('Your pension came');
  // the helper: up the second flight (u .5 → 1), along the landing to your door, sets the box down, steps aside to the left of the landing
  const up0 = tMa - .3, up1 = tMa + 2.1, toDoor = up1 + .55, drop0 = toDoor + .05, drop1 = drop0 + .55, aside0 = tNR - .05, aside1 = tNR + 1.15;
  const helperAt = (t) => {
    if (t < up1) { const u = lerp(.5, 1, sineIO(span(t, up0, up1))); const p = HS.stairAt(u); return { x: p[0], y: p[1], step: t * 7, dir: 1, load: 1 }; }
    if (t < aside0) { const e = sineIO(span(t, up1, toDoor)); return { x: lerp(705, 728, e), y: 470, step: e < 1 ? t * 7 : null, dir: 1, load: 1 - sineIO(span(t, drop0, drop1)) }; }
    const e = sineIO(span(t, aside0, aside1)); return { x: lerp(728, 470, e), y: 470, step: e > 0 && e < 1 ? t * 6 : null, dir: e > 0 && e < 1 ? -1 : (t > aside1 ? 1 : 1), load: 0 };
  };
  // the carer: up the flight while the helper steps aside, waits at the door, enters, then crosses to the table
  const cUp0 = tNR + .2, cUp1 = tPe + .05, cIn0 = tWk + .2, cIn1 = cIn0 + 1.0, cT0 = tTime - .5, cT1 = tTime + .6;
  const carerAt = (t) => {
    if (t < cUp1) { const p = HS.stairAt(lerp(.82, 1, sineIO(span(t, cUp0, cUp1)))); return { x: p[0] + 10, y: p[1], walk: t < cUp1 && t > cUp0 ? t * 5 : null, dir: 1, a: span(t, cUp0 - .05, cUp0 + .25) }; }
    if (t < cIn1 || t < cT0) { const e = sineIO(span(t, cIn0, cIn1)); return { x: lerp(735, 905, e), y: 470, walk: e > 0 && e < 1 ? t * 5 : null, dir: 1, a: 1 }; }
    const e = sineIO(span(t, cT0, cT1)); return { x: lerp(905, 1355, e), y: 470, walk: e > 0 && e < 1 ? t * 5 : null, dir: e >= 1 ? -1 : 1, a: 1 };
  };
  // you: at the window with a cup; on the bell you turn; you go to the door and open it, step back, then to the table
  const yGo0 = tRg + .35, yGo1 = tPe - .2, yBk0 = tPe + .25, yBk1 = yBk0 + .8, yT0 = tTime - .45, yT1 = tTime + .45;
  const youAt = (t) => {
    if (t < yGo0) return { x: 1410, dir: t > tRg + .05 ? -1 : 1, walk: null, look: t > tRg ? .05 : .12 + drift(t, .03, 2) };
    if (t < yBk0) { const e = sineIO(span(t, yGo0, yGo1)); return { x: lerp(1410, 900, e), dir: -1, walk: e > 0 && e < 1 ? t * 3.6 : null, look: .05 }; }
    if (t < yT0) { const e = sineIO(span(t, yBk0, yBk1)); return { x: lerp(900, 1005, e), dir: e > 0 && e < 1 ? 1 : -1, walk: e > 0 && e < 1 ? t * 3.6 : null, look: .05 }; }
    const e = sineIO(span(t, yT0, yT1)); return { x: lerp(1005, 1065, e), dir: 1, walk: e > 0 && e < 1 ? t * 3.6 : null, look: .08 };
  };
  const camS2 = camKeys([
    { t: 0, z: .8, cx: 960, cy: 540 },
    { t: tSt, z: 1.55, cx: 1245, cy: 330 },
    { t: tMa, z: 1.3, cx: (t) => helperAt(t).x + 140, cy: (t) => helperAt(t).y - 120, d: 1.5 },
    { t: tBe - .2, z: 1.85, cx: 800, cy: 380 },
    { t: tPe + .1, z: 1.55, cx: 860, cy: 360 },
    { t: tTime, z: 1.75, cx: 1210, cy: 345, d: 1.6 },
  ]);
  const ENV = [1180, 372, 62, 22];   // the envelope lying on the table (house space)
  const S2 = { id: 'H.02', out: { k: 'portal', lead: .7, dur: 1.6, ease: sineIO, win: (t) => { const c = camS2(t); return camRect(c, ENV[0] + ENV[2] / 2 - 150, ENV[1] - 84, 300, 169); }, fadeTo: .3 },
    draw(ctx, t, s) {
      const c = camS2(t), hp = helperAt(t), cp = carerAt(t), yp = youAt(t);
      ctx.save(); camApply(ctx, c);
      K.house(ctx, t, { sun: .8 + .2 * span(t, s.a, s.a + 3), door: sineIO(span(t, tPe - .15, tPe + .55)) * (1 - .0), bell: K.bump(t, tRg - .12, 1.6) + .15, ring: t - tRg, cups: t > tTime - .2 ? 2 : 1, lamp: .55 + .35 * span(t, tTime - .5, tTime + .5), dust: 1 });
      // the envelope on the table (seen small; the portal opens into it)
      ctx.save(); ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.roundRect(ENV[0], ENV[1] - ENV[3] / 2 + 6, ENV[2], ENV[3] - 6, 2); ctx.fill(); ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(ENV[0] + ENV[2] / 2, ENV[1] + 1, 3, 0, 7); ctx.fill(); ctx.restore();
      // EVERY WEEK: small gold marks run back from her feet along the landing (the Tuesdays before this one)
      const ew = span(t, tEv - .1, tWk + .7); if (ew > 0) for (let i = 1; i <= 10; i++) { const k = clamp(ew * 12 - i); if (k <= 0) continue; ctx.fillStyle = rgba(GOLD.lit, k * (1 - i * .08) * (1 - span(t, tPaid, tPaid + .6))); ctx.beginPath(); ctx.roundRect(735 - i * 26 - 6, 476, 12, 5, 2); ctx.fill(); }
      // the helper (box on the landing once set down)
      const box = { x: 745, y: 470 };
      if (hp.load < 1) K.crate(ctx, box.x - 22, box.y - 30, 44, 30, t, { goods: true });
      K.helper(ctx, hp.x, hp.y, 112, t, { carry: hp.load > 0 ? 'box' : null, step: hp.step ?? undefined, dir: hp.dir, load: hp.load, drop: [box.x, box.y], a: 1 - .35 * span(t, aside1, aside1 + 1.5) });
      // the carer (behind you while she passes)
      if (cp.a > 0) { ctx.save(); ctx.globalAlpha *= cp.a; const hd = K.carer(ctx, cp.x, cp.y, 206, t, { dir: cp.dir, walk: cp.walk ?? undefined, look: .04 + drift(t, .03, 6), back: .3 }); ctx.restore();
        // H.08 the pay slip slides out of her bag and turns toward us
        const ps = span(t, tPaid - .15, tPaid + .7) * (1 - span(t, cT0 - .2, cT0 + .3)); if (ps > 0 && hd.bag) { const e = expoOut(ps); K.paySlip(ctx, hd.bag[0] + lerp(0, -36, e), hd.bag[1] - lerp(0, 70, e), lerp(20, 64, e), t, { a: clamp(ps * 3), rot: lerp(.5, -.06, e) }); } }
      K.elder(ctx, yp.x, 470, 200, { dir: yp.dir, walk: yp.walk ?? undefined, pose: yp.walk == null ? 'hold' : undefined, cup: yp.walk == null && t < yGo0 ? 'R' : undefined, look: yp.look, back: .35, cane: yp.walk == null && t < yGo0 ? false : 'L' });
      // H.09 THE HOUR: a thin gold ring closes at a calm, even pace round the two of you
      const hr = span(t, tTime - .1, tTime + 7.5); if (hr > 0) K.hourRing(ctx, 1210, 352, 205, t, { u: hr, w: 2.2, a: clamp(hr * 8) });
      ctx.restore();
      // labels in screen space (they do not zoom)
      const lab = (txt, x, y, u0, u1, col = P.cream) => { const k = span(t, u0 - .1, u0 + .35) * (1 - span(t, u1, u1 + .4)); if (k > 0) { const p = camPt(c, x, y); caps(ctx, txt, p[0], p[1], k, { size: 26, col, align: 'center', spacing: .3 }); } };
      lab('NOT A ROBOT', 470, 425, tNR, tPe - .1, CYAN.body);
      lab('EVERY WEEK', 640, 545, tEv, tPaid - .1, GOLD.lit);
      { const k = span(t, tPaid - .05, tPaid + .4) * (1 - span(t, cT0 - .1, cT0 + .3)); if (k > 0) { const p = camPt(c, cp.x - 150, 250); caps(ctx, 'CARE WORK', p[0], p[1], k, { size: 26, col: P.cream, align: 'center', spacing: .3 }); caps(ctx, 'PAID WELL', p[0], p[1] + 38, span(t, tWell - .1, tWell + .35) * (1 - span(t, cT0 - .1, cT0 + .3)), { size: 26, col: GOLD.lit, align: 'center', spacing: .3 }); } }
      { const k = span(t, tTm - .1, tTm + .4); if (k > 0) { const p = camPt(c, 1210, 352 + 205 + 2); caps(ctx, 'TIME FOR YOU', p[0], p[1] + 46, k, { size: 28, col: GOLD.lit, align: 'center', spacing: .34 }); } }
    } };

  // ================================================================ S3 THE ENVELOPE (H.10–H.11)
  const tFull = w('full', tPn), tLk = w('Like every month'), tWo = w('In a world');
  const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const S3cam = (t) => { const e = sineIO(span(t, tLk - .35, tLk + 1.25)); return { z: Math.exp(lerp(Math.log(1), Math.log(.255), e)), x: lerp(0, 3300, e) + drift(t, 4, 2), y: drift(t, 3, 5) }; };
  // the pull lands the twelve envelopes on the twelve windows of your row (lead pass): a 16:9 window as wide as the row, zoom ratio ~3.7×.
  // Before, the window was the row's thin strip itself (~520×53 px): contain shrank the table to ~95×53 px, a 20× zoom = a 22-frame lurch at 26 s.
  const S3 = { id: 'H.10', out: { k: 'pull', lead: .8, dur: 2.2, ease: sineIO, fadeFrom: .4, fadeTo: .85, win: (t) => { const r = city0(t).row, ww = r[2]; return [r[0], r[1] + r[3] / 2 - ww * 9 / 32, ww, ww * 9 / 16]; } },
    draw(ctx, t, s) {
      const c = S3cam(t);
      // the table top seen from above: wood, the lamp's pool, two cups
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, mixHex(ROOM.woodLit, NIGHT.c, .6)], [1, mixHex(ROOM.wood, NIGHT.a, .6)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(c.x, c.y);
      ctx.fillStyle = rgba(P.night0, .16); for (let i = -40; i < 40; i++) ctx.fillRect(-9000, i * 120 + 50, 18000, 3);   // planks
      ctx.restore();
      K.halo(ctx, W / 2, H / 2 - 40, 900, .35, GOLD.lit, GOLD.core);
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(c.x, c.y);
      for (const [cx, cy] of [[-640, -260], [620, 250]]) { ctx.fillStyle = rgba(P.night0, .3); ctx.beginPath(); ctx.arc(cx + 14, cy + 18, 96, 0, 7); ctx.fill(); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.arc(cx, cy, 92, 0, 7); ctx.fill(); ctx.fillStyle = mixHex(GOLD.shade, P.night0, .4); ctx.beginPath(); ctx.arc(cx, cy, 70, 0, 7); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, .3); ctx.beginPath(); ctx.ellipse(cx - 18 + drift(t, 4, cx), cy - 20, 22, 10, -.5, 0, 7); ctx.fill(); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(cx + 88, cy - 18, 46, 36, 14); ctx.fill(); }
      // the twelve months: the copies run back to the left (DEC = this month, at the right end)
      for (let i = 0; i < 12; i++) {
        const back = 11 - i, k = i === 11 ? 1 : span(t, tLk - .05 + back * .045, tLk + .4 + back * .045); if (k <= 0) continue;
        const x = (i - 11) * 600, e = expoOut(k);
        K.envelope(ctx, x + (1 - e) * 260, (1 - e) * 20, 560, t, { a: clamp(k * 3), stamp: { text: 'PAID IN FULL', u: i === 11 ? span(t, tFull - .08, tFull + .25) : 1, size: 46 }, label: 'PENSION', rot: (i === 11 ? -.02 : .02 * Math.sin(i * 2.1)) * (1 - .5 * e) });
        if (i < 11 || t > tLk) caps(ctx, MON[i], x, 300, span(t, tLk + back * .045, tLk + .5 + back * .045), { size: 64, col: P.cream, align: 'center', spacing: .3 });
      }
      ctx.restore();
    } };

  // ================================================================ S4 THE CITY OF 2050 (H.12)
  const tWho = w('who pays', tWo), tPy = w('pays', tWho), tFor = w('for your', tWho), tYo = w('your old', tWho), tOld = w('old age', tWho), tAge = w('age', tOld), tOP = w('On paper');
  const camCity = (t) => { const e = sineIO(span(t, r('H.12') + .9, r('H.12') + 4.4)); return { x: drift(t, 6, 2), y: drift(t, 3, 1), z: Math.exp(lerp(Math.log(2.1), Math.log(1.03), e)) * (1 + .02 * span(t, r('H.12') + 3, tOP)), fx: 960, fy: 463 }; };
  const city0 = (t) => ({ row: K.viewRect(camCity(t), .6, ...CITY.row), yours: K.viewRect(camCity(t), .6, ...CITY.yours) });
  // the portal (lead pass): window 420 → 540 px wide (zoom 4.7× → 3.6×) and 1.6 → 2.2 s (lead .65 → .8): a 10-frame lurch at 31 s
  const S4 = { id: 'H.12', out: { k: 'portal', lead: .8, dur: 2.2, ease: sineIO, win: (t) => { const y = city0(t).yours; const ww = 540; return [y[0] + y[2] / 2 - ww / 2, y[1] + y[3] / 2 - ww * 9 / 32, ww, ww * 9 / 16]; } },
    draw(ctx, t, s) {
      K.city(ctx, t, { cam: camCity(t), yours: span(t, tOP - 1.2, tOP - .3) });
      sayLine(ctx, t, [['Who', tWho], ['pays', tPy], ['for', tFor], ['your', tYo], ['old', tOld, .95], ['age?', tAge, .95]], W / 2, 190, 92, { align: 'center' });
    } };

  // ================================================================ S5 ON PAPER → THE WORKERS (H.13–H.14)
  const tAdd = w('add up', tOP), tMe = w('A machine earns'), tNP = w('no paycheck', tMe), tPn2 = w('pays no', tMe), tCo = w('contributions', tMe), tBy = w('And by then');
  const tiltY = (t) => 840 * quartIO(span(t, tMe - .55, tMe + .9));
  const WK = [360, 560, 760, 960, 1160], MX = 1370, BOX = [1640, 1660];   // workers' x, the machine, the PENSION box (world: the floor at y 1660)
  const S5 = { id: 'H.13', out: { k: 'pull', lead: .6, dur: 1.6, ease: sineIO, fadeFrom: .5, fadeTo: .95, win: [690, 238, 196, 110] },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 420, 1000, .5] });
      ctx.save(); ctx.translate(drift(t, 5, 2), -tiltY(t) + drift(t, 3, 4));
      // the envelope opens and the sheet rises out of it
      const op = span(t, s.a - .1, s.a + .6), up = sineIO(span(t, s.a + .25, s.a + 1.05));
      const sx = 560, sy = lerp(330, 140, up), sw = 800, sh = 470, sk = lerp(.42, 1, up);
      ctx.save(); ctx.translate(960, sy + sh / 2); ctx.scale(sk, sk); ctx.translate(-960, -(sy + sh / 2)); ctx.globalAlpha *= span(t, s.a + .1, s.a + .35);
      ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(sx + 12, sy + 16, sw, sh);
      ctx.fillStyle = K.lin(ctx, sx, sy, sx + sw, sy + sh, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 6); ctx.fill();
      K.T(ctx, 'YOUR PENSION · ON PAPER', sx + 50, sy + 62, { size: 18, weight: 600, col: PAPER.ink2, spacing: .16 }); ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(sx + 50, sy + 82, sw - 100, 2);
      const row = (y, a, b, sign, k) => { if (k <= 0) return; K.T(ctx, sign, sx + 60, y, { size: 46, serif: true, col: PAPER.ink, a: k }); K.T(ctx, a, sx + 120, y, { size: 22, weight: 600, col: PAPER.ink, spacing: .16, a: k }); K.T(ctx, b, sx + 120, y + 32, { size: 18, weight: 600, col: PAPER.ink2, spacing: .14, a: k }); };
      row(sy + 165, 'IN', 'CONTRIBUTIONS FROM PAYCHECKS', '+', span(t, s.a + .7, s.a + 1.1));
      ctx.fillStyle = rgba(GOLD.base, span(t, s.a + .8, s.a + 1.3)); ctx.fillRect(sx + sw - 270, sy + 140, 200 * (1 - .45 * span(t, tAdd - .3, tAdd + .6)), 18);   // IN shrinks
      row(sy + 255, 'OUT', 'PENSIONS', '−', span(t, s.a + .9, s.a + 1.3));
      ctx.fillStyle = rgba(STEEL.shade, span(t, s.a + 1, s.a + 1.5)); ctx.fillRect(sx + sw - 270, sy + 230, 200 * (1 + .0 * t), 18);
      ctx.fillStyle = rgba(PAPER.ink, .6); ctx.fillRect(sx + 50, sy + 320, sw - 100, 2);
      K.T(ctx, '=', sx + 60, sy + 395, { size: 54, serif: true, col: PAPER.ink, a: span(t, s.a + 1.1, s.a + 1.5) });
      ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(PAPER.ink2, .7 * span(t, s.a + 1.1, s.a + 1.5)); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(sx + 120, sy + 350, 260, 64, 6); ctx.stroke(); ctx.restore();
      ctx.restore();
      K.envelope(ctx, 960, lerp(470, 900, sineIO(span(t, s.a + .35, s.a + 1.3))), 420, t, { open: op, glow: op, a: 1 - span(t, s.a + .9, s.a + 1.3) });
      K.stamp(ctx, "DOESN'T ADD UP", sx + sw - 230, sy + 390, span(t, tAdd - .05, tAdd + .3), { size: 40, col: STEEL.shade, rot: -.08 });
      // the IN pipe: from the sheet down to the PENSION box of the workers
      const pk = span(t, tMe - .8, tMe + .2); if (pk > 0) { ctx.strokeStyle = rgba(GOLD.lit, .65); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx + sw - 170, sy + sh - 10); ctx.lineTo(sx + sw - 170, lerp(sy + sh, 1400, pk)); if (pk >= 1) { ctx.lineTo(BOX[0], 1400); ctx.lineTo(BOX[0], BOX[1] - 200); } ctx.stroke(); }
      // the workers: each pay slip drops a coin into the PENSION box; the machine works too: no slip, no coin
      const wk = span(t, tMe - .6, tMe + .4);
      if (wk > 0) {
        ctx.fillStyle = rgba(INK.sub, .4); ctx.fillRect(200, BOX[1], 1560, 2);
        K.pensionBox(ctx, BOX[0], BOX[1], 220, t, { fill: .25 + .25 * span(t, tMe, tBy) });
        WK.forEach((x, i) => { const k = span(t, tMe - .55 + i * .07, tMe + .2 + i * .07); if (k <= 0) return; K.person(ctx, x, BOX[1] + (1 - expoOut(k)) * 20, 220, { pose: 'stand', dir: 1, look: .1 + drift(t, .04, i), light: 1, back: .35, long: i % 2 === 1, armR: [.9 + .1 * Math.sin(t * 1.3 + i), 1.6] });
          K.paySlip(ctx, x, BOX[1] - 300 + drift(t, 3, i), 86, t, { text: 'PAY', a: k, rot: -.06 + i * .03 });
          const per = 1.8, p = ((t - tMe - i * .33) % per + per) % per / per; if (t > tMe && p < .75) { const e = p / .75, cx = lerp(x, BOX[0] - 20, e), cy = lerp(BOX[1] - 280, BOX[1] - 160, e) - Math.sin(Math.PI * e) * 160; K.coin(ctx, cx, cy, 13, { a: clamp(e * 6) * (1 - span(e, .9, 1)), tilt: .4 * Math.sin(t * 5 + i) ** 2 }); } });
        const km = span(t, tMe - .3, tMe + .5); K.helper(ctx, MX, BOX[1], 200, t, { carry: 'crate', step: t * 2.2, a: km });
        K.paySlip(ctx, MX, BOX[1] - 300, 86, t, { ghost: true, a: span(t, tNP - .2, tNP + .3) });
        caps(ctx, 'NO PAYCHECK', MX, BOX[1] - 380, span(t, tNP - .1, tNP + .35), { size: 26, col: CYAN.body, align: 'center', spacing: .3 });
        caps(ctx, 'NO CONTRIBUTIONS', MX, BOX[1] - 340, span(t, tPn2 - .1, tPn2 + .35), { size: 26, col: P.cream, align: 'center', spacing: .3 });
        ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = rgba(CYAN.body, .6 * span(t, tCo - .4, tCo)); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(MX + 120, BOX[1] - 200, 13, 0, 7); ctx.stroke(); ctx.restore();
      }
      ctx.restore();
    } };

  // ================================================================ S6 THE RATIO → THE VAULT (H.15–H.19)
  const tUN = w('U.N. projections'), tCh = w('China', tBy), tDe = w('Germany', tBy), tJa = w('Japan', tBy), tTwo = w('two people', tBy), tOP2 = w('older person', tBy);
  const tFP = w('Fewer paychecks'), tMP = w('More pensions'), tYet = w('And yet the money'), tThere = w('there', tYet), tBc = w('Because the fund'), tFd = w('fund', tBc), tPays = w('pays your', tBc), tPen = w('pension', tPays), tOwns = w('owns a piece', tBc), tPc = w('piece', tOwns), tMach = w('machines', tOwns);
  const ROWS = [['CHINA', 1.8, tCh, 330], ['GERMANY', 1.7, tDe, 510], ['JAPAN', 1.3, tJa, 690]];
  const vaultTilt = (t) => 1080 * quartIO(span(t, tYet - .45, tYet + .95));
  const [VX, VY, VR] = C01_SLICE.vault;
  const slicePt = (t) => { const lf = .32 * sineIO(span(t, tOwns - .6, tOwns + .9)), m = (C01_SLICE.a0 + C01_SLICE.a1) / 2, rr = VR * .92, push = S6push(t); const x = VX + Math.cos(m) * rr * (lf + .55), y = VY + Math.sin(m) * rr * (lf + .55); return [W / 2 + (x - W / 2) * push, H / 2 + (y - H / 2) * push]; };
  const S6push = (t) => 1 + .05 * sineIO(span(t, tBc, tMach + 2));
  // the portal starts right after 'machines.' and runs 2.6 s (lead: was .6 / 1.5 s → a lurch of 18 at 58.6 s; 1.01 still starts on 'That')
  const S6 = { id: 'H.15', out: { k: 'portal', lead: 1.3, dur: 2.6, ease: sineIO, win: (t) => { const [x, y] = slicePt(t), ww = 150 * S6push(t); return [x - ww / 2, y - ww * 9 / 32, ww, ww * 9 / 16]; } },
    draw(ctx, t, s) {
      const ty = vaultTilt(t), z = S6push(t);
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
      K.ground(ctx, t, { glow: [960, 480 - ty * .3, 1000, .5 + .25 * span(t, tYet, tThere + .5)], col: ty > 300 ? mixHex(P.blue0, GOLD.shade, .25 * span(t, tYet, tBc)) : P.blue0 });
      ctx.save(); ctx.translate(drift(t, 5, 3), -ty + drift(t, 3, 1));
      // --- the ratio graphic (one hue: gold for working age, steel for 65+, direct labels, source)
      caps(ctx, 'PEOPLE OF WORKING AGE (20–64) FOR EVERY PERSON 65+', 960, 176, span(t, s.a + .3, s.a + 1), { size: 24, col: P.cream, align: 'center', spacing: .2 });
      const g = 86 * .62, x2 = 640 + 86 * .55 + g * .9 + 1.5 * g;
      ROWS.forEach(([lab, v, tw, y], i) => K.ratioRow(ctx, t, { x: 560, y, label: lab, v, u: i === 0 ? Math.max(.72, span(t, tw - .35, tw + 1.0)) : span(t, tw - .35, tw + 1.0), parts: i === 0 ? { label: span(t, tw - .35, tw), elder: span(t, tw - .3, tw + .05), number: span(t, tw + .4, tw + .7) } : undefined, slips: t > tFP - .4 ? 1 - .5 * span(t, tFP, tFP + .8) : (t > tFP - 1.2 ? span(t, tFP - 1.2, tFP - .4) : null), bills: 3.2 * span(t, tMP - .1, tMP + 1.1) * (1 - span(t, tYet - .45, tYet - .3)) }));
      // the line at TWO: all three rows stop short of it
      const k2 = span(t, tTwo - .2, tTwo + .4); if (k2 > 0) { ctx.save(); ctx.setLineDash([9, 8]); ctx.strokeStyle = rgba(GOLD.core, .75 * k2); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x2, 220); ctx.lineTo(x2, 220 + 520 * sineIO(k2)); ctx.stroke(); ctx.restore(); caps(ctx, 'TWO', x2, 214, k2, { size: 20, col: GOLD.core, align: 'center', spacing: .3 }); caps(ctx, 'FEWER THAN TWO', x2 + 560, 520, span(t, tTwo - .1, tTwo + .5), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 }); }
      caps(ctx, 'FEWER PAYCHECKS', x2 + 560, 470, span(t, tFP - .1, tFP + .35) * (1 - span(t, tMP + .9, tMP + 1.3)), { size: 26, col: P.cream, align: 'center', spacing: .3 });
      caps(ctx, 'MORE PENSIONS TO PAY', x2 + 560, 600, span(t, tMP - .1, tMP + .35) * (1 - span(t, tYet - .5, tYet - .2)), { size: 26, col: P.cream, align: 'center', spacing: .3 });
      K.source(ctx, 'UN WORLD POPULATION PROSPECTS 2024 · MEDIUM VARIANT · AGES 20–64 PER 65+', span(t, tCh, tCh + .6), { y: 830 });
      // --- the envelopes fall into the vault (world: one screen below)
      const fall = span(t, tYet - .45, tYet + 1.2);
      if (fall > 0 && fall < 1) ROWS.forEach(([, , , y], i) => { for (let j = 0; j < 3; j++) { const e = quartIO(clamp(fall * 1.15 - j * .06 - i * .04)), x0 = 640, y0 = y - 86 * 1.2 - j * 17, x1 = VX, y1 = 1080 + VY; K.envelope(ctx, lerp(x0, x1, e) + Math.sin(e * 3 + i + j) * 30 * (1 - e), lerp(y0, y1, e), 53 * (1 - .6 * e), t, { a: 1 - span(e, .85, 1), rot: e * (j - 1) * .8 }); } });
      // --- the vault of the pension fund
      ctx.save(); ctx.translate(0, 1080);
      const op = quartIO(span(t, tBc - .1, tFd + .9));
      K.vault(ctx, VX, VY, VR, t, { open: op, glow: span(t, tYet + .2, tThere + .4), label: 'YOUR PENSION FUND', inside: (c2, x, y, rr) => K.econDisc(c2, x, y, rr * .92, t, { u: span(t, tBc, tFd + 1), cut: { a0: C01_SLICE.a0, a1: C01_SLICE.a1, u: span(t, tPc - .9, tPc - .3), lift: sineIO(span(t, tOwns - .6, tOwns + .9)) } }) });
      // the slice lifted out of the opening is drawn again on top, so it stands in front of the door's rim
      const lf = sineIO(span(t, tOwns - .6, tOwns + .9)); if (lf > 0) { const m = (C01_SLICE.a0 + C01_SLICE.a1) / 2, rr = VR * .92 * .92; K.slice(ctx, VX + Math.cos(m) * rr * .32 * lf * 1.08, VY + Math.sin(m) * rr * .32 * lf * 1.08, rr, C01_SLICE.a0, C01_SLICE.a1, t, { a: span(lf, .35, .7), glow: .8 }); }
      // the type: YOUR PENSION FUND / OWNS A PIECE / OF THE MACHINES.
      // (lead: the type dissolves while the portal push carries it off: big bright type flying past made the push lurch)
      const tx = 1010; ctx.save(); ctx.globalAlpha *= 1 - span(t, s.b - .9, s.b - .2);
      sayLine(ctx, t, [['The', tBc + .1], ['fund', tFd, .3], ['that', w('that pays', tBc)], ['pays', tPays], ['your', w('your pension', tBc)], ['pension', tPen]], tx, 360, 56);
      sayLine(ctx, t, [['owns', tOwns, .95], ['a', w('a piece', tOwns)], ['piece', tPc, .95]], tx, 470, 92);
      sayLine(ctx, t, [['of', w('of the machines', tOwns)], ['the', w('the machines', tOwns)], ['machines.', tMach]], tx, 572, 92);
      ctx.restore();
      ctx.restore();
      ctx.restore(); ctx.restore();
    } };

  return [S1, S2, S3, S4, S5, S6];
}
