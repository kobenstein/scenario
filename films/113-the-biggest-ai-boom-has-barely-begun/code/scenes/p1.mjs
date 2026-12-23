// Film 113 · package P1 (hook + station 1 "The feeling lies"): H.01–H.35 + 1.01–1.46, anchored on words of the real VO (audio/timing.json).
// Hook round 2 (docs/motion-kritik.md "Hook – Runde 1"): headline strips with real text, STILL TO COME lights the four, three camera set-ups in
// the room, the dot world grows without a black frame (exactly one dot in five cyan), the title lower with a stronger push and a light burst.
// Shots that share one picture share one draw function and one camera of t (their boundaries are invisible cuts); every other boundary has
// a carrier from the shot before (docs/MOTION.md § 6, last column). The last shot ends on MID-ROLL 1 (hard cut, P2 owns the first frame after).
import * as K from '../lib/f113_kit.mjs';
import { dotWorld, worldDots, mapDots, isNorth, lonlat, headline, cover, teamDesk, podcastCard, block, thought, shopIcon, DESK, nightChart, topBoat, NC } from '../lib/f113_p1.mjs';
const { W, H, P, rgba, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, rise, mixHex, GOLD, CYAN, STEEL, AMBER, PAPER, COAT, halo, LEIT, STREET, BAKERY } = K;
const TAU = Math.PI * 2;
const win2 = (t, a, b, fi = .3, fo = .3) => K.win(t, a, b, fi, fo);
// a screen-space caps label with a soft scrim behind it (readable over busy pictures)
function scrimLabel(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 40, w = K.capsW(s, size, .16) + size * 2, x0 = o.align === 'left' ? x - size : o.align === 'right' ? x - w + size : x - w / 2;
  ctx.save(); ctx.globalAlpha *= .75 * rise(u); ctx.fillStyle = K.lin(ctx, x0, 0, x0 + w, 0, [[0, rgba(P.night0, 0)], [.15, rgba(P.night0, .7)], [.85, rgba(P.night0, .7)], [1, rgba(P.night0, 0)]]); ctx.fillRect(x0, y - size * 1.2, w, size * 1.75); ctx.restore();
  K.label(ctx, s, x, y, u, { size, align: o.align ?? 'center', col: o.col || P.cream });
}

export default async function p1(T) {
  // word times of the real VO: w(row, phrase, nth) = start of the phrase searched from that row on; we() its end
  const warn = new Set();
  const w = (id, ph, nth = 0) => { try { return T.G(ph, nth, T.row(id).start - .01); } catch { if (!warn.has(ph)) { warn.add(ph); console.warn(`[p1] phrase not found: ${id} "${ph}"`); } return T.row(id).start + .3; } };
  const we = (id, ph, nth = 0) => { try { return T.GE(ph, nth, T.row(id).start - .01); } catch { return T.row(id).end; } };
  const r = (id) => T.row(id).start, e = (id) => T.row(id).end;

  // ================================================================== P1.01 · LEITBILD ANCHOR 1 + the title in the sky
  const tB = w('H.01', 'biggest'), tAI = w('H.01', 'artificial'), tBoom = w('H.01', 'boom'), tHas = w('H.01', 'has'), tBar = w('H.01', 'barely'), tBeg = w('H.01', 'begun');
  const tEnd1 = e('H.01'), tIris = r('H.02') - .12;
  // a stronger push onto your boat (the coat ≥ 40 px at 5 s), then the iris opens out of the coat
  const cam1 = (t) => ({ z: 1 + .27 * sineIO(span(t, 0, tIris + .1)) + .012 * Math.sin(Math.PI * span(t, tBoom, tBoom + 1.2)), fx: 956, fy: 800 });
  const title = [
    { y: 300, size: 130, words: [['The', w('H.01', 'the')], ['biggest', tB], ['A.I.', tAI, 1], ['boom', tBoom, 1]], dip: true },
    { y: 392, size: 64, serif: false, spacing: .2, col: GOLD.lit, d: .42, words: [['HAS', tHas], ['BARELY', tBar], ['BEGUN', tBeg]] },
  ];
  const P101 = { id: 'H.01', name: 'P1.01',
    draw(ctx, t) {
      const burst = Math.sin(Math.PI * span(t, tBoom - .04, tBoom + .8)) * (1 - .4 * span(t, tBoom + .3, tBoom + .8));
      K.leitbild(ctx, t, { cam: cam1(t), glint: .7 + .6 * burst, breath: 1 + .25 * burst + .08 * span(t, tBoom, tEnd1), wave: span(t, tBoom, tBoom + 1.3), wake: span(t, tBeg, tBeg + 1.0),
        boats: [{ u: .62 * span(t, tBoom + .2, tIris + .4), n: 5, seed: 2 }] });
      // the light burst on "boom": the disc flares once (a ring of light runs outward from the horizon, then settles)
      if (burst > 0) { const [x, y] = K.leitScr(cam1(t), LEIT.disc[0], LEIT.disc[1] - 70), k = span(t, tBoom - .04, tBoom + .8);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; halo(ctx, x, y, 420 + 260 * k, .3 * burst, GOLD.base, GOLD.core);
        ctx.strokeStyle = rgba(GOLD.core, .35 * (1 - k)); ctx.lineWidth = 6 * (1 - k) + 1; ctx.beginPath(); ctx.ellipse(x, y + 70, 330 + 520 * expoOut(k), 60 + 90 * expoOut(k), 0, Math.PI, TAU); ctx.stroke(); ctx.restore(); }
      K.skyTitle(ctx, t, title, { lift: span(t, tEnd1 + .3, tIris + .5) });
    },
    out: K.out.iris((t) => { const [x, y] = K.leitScr(cam1(t), 956, 805); return [x, y, 50]; }, { lead: .12, dur: 1.0, pushA: .5 }) };

  // ================================================================== P1.02–P1.03 · the room: you (back view) and the five people you know
  const tFive = w('H.02', 'five'), tCount = w('H.03', 'count'), tReally = w('H.03', 'really'), tUse = w('H.03', 'use');
  const tUnop = w('H.04', 'unopened'), tApp = w('H.04', 'app'), tStrike = w('H.04', 'count'), tNow = r('H.05');
  const KINDS = ['coat', 'bag', 'cap', 'apron', 'hoodie'];
  const FIVE = [0, 1, 2, 3, 4].map((i) => { const d = Math.abs(i - 2); return { x: 960 + (i - 2) * 232, y: 694 + 14 * d, h: 246 + 8 * d, kind: KINDS[i], ts: tFive - .2 + i * .07 }; });
  const r2 = r('H.02');
  // three set-ups, only by the camera: the total → up to the numerals on "Count" → a push onto person 3's phone on "really use" →
  // a side move to person 1 for the unopened app → back to the total for "whole world". A slow linear drift keeps it moving in every hold.
  const camRoom = (t) => { const c = K.pushCam(t, [[r2, { z: 1, x: 0, y: 0 }], [tCount - .15, { z: 1.06, x: 10, y: 70 }], [tReally - .05, { z: 1.06, x: 10, y: 70 }], [tReally + .55, { z: 1.4, x: -40, y: -60 }],
    [tUnop - .45, { z: 1.42, x: -60, y: -62 }], [tUnop + .3, { z: 1.32, x: 560, y: -20 }], [tStrike + .5, { z: 1.3, x: 590, y: -16 }], [tNow + .05, { z: 1, x: 0, y: 0 }]]);
    return { ...c, x: c.x + 9 * (t - r2), fx: 960, fy: 560 }; };
  // the room at time t; fold 0..1 shrinks the five to dots at their heads (P1.04): the lamp and the floor stay until the dot world has grown
  function room(ctx, t, fold = 0) {
    const c = camRoom(t), fk = sineIO(clamp(fold * 1.6)), flo = 1 - smooth(span(fold, .55, 1)), heads = [];
    K.night(ctx, t, { glow: [960, 380, 1100, .5 * flo], stars: 26, seed: 5 });
    ctx.save(); K.applyCam(ctx, c);
    ctx.save(); ctx.globalAlpha *= flo;
    K.floorPool(ctx, 960, 650, 1050, 1);
    ctx.save(); ctx.beginPath(); ctx.rect(-W, 640, 3 * W, H); ctx.clip(); ctx.lineWidth = 2;
    for (let i = -14; i <= 14; i++) { const xb = 960 + i * 150; ctx.strokeStyle = rgba('#8fa2e6', .09 - .004 * Math.abs(i)); ctx.beginPath(); ctx.moveTo(960 + i * 26, 640); ctx.lineTo(xb + i * 40, 1100); ctx.stroke(); }
    for (let j = 0; j < 9; j++) { const y = 640 + 460 * (j / 9) ** 1.7; ctx.strokeStyle = rgba('#8fa2e6', .05 + .012 * j); ctx.beginPath(); ctx.moveTo(-W, y); ctx.lineTo(2 * W, y); ctx.stroke(); }
    ctx.restore();
    const sw = .75 * Math.sin(t * 1.9) + .25 * Math.sin(t * .7 + 1.1);
    halo(ctx, 960 + 100 * sw, 540, 640, .4 * (.9 + .1 * Math.sin(t * 1.3)), P.halo0, P.core0);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, 80, 0, 700, [[0, rgba(P.halo0, .17)], [1, rgba(P.halo0, .03)]]); ctx.beginPath(); ctx.moveTo(930, 60); ctx.lineTo(990, 60); ctx.lineTo(960 + 100 * sw + 560, 720); ctx.lineTo(960 + 100 * sw - 560, 720); ctx.closePath(); ctx.fill(); ctx.restore();
    for (let i = 0; i < 5; i++) { const x = 2260 - ((i * 520 + t * (30 + 9 * i)) % 2600), y = 600 + 70 * i, rx = 520 + 60 * i;
      ctx.save(); ctx.translate(x, y); ctx.scale(1, .22); ctx.fillStyle = K.rad(ctx, 0, 0, rx, [[0, rgba('#9fb2f0', .16)], [1, rgba('#9fb2f0', 0)]]); ctx.fillRect(-rx, -rx, rx * 2, rx * 2); ctx.restore(); }
    K.dust(ctx, 7, 150, 960 + 40 * sw, 450, 950, 340, t, 1.4, P.halo0);
    ctx.restore();
    const g3 = t < tReally - .02 ? 0 : t < tReally + .05 ? .7 : t < tReally + .11 ? 0 : .3 + .7 * span(t, tReally + .11, tReally + .45);
    FIVE.forEach((F, i) => {
      const k = smooth(span(t, F.ts, F.ts + .3)), dx = (i - 2 || .35) * 46 * (1 - quartIO(span(t, F.ts, F.ts + .6))) + 4 * Math.sin(t * (.9 + .13 * i) + i * 1.7), hh = F.h * (1 - fk * .985), x = F.x + dx;
      if (k <= 0) return;
      const lift1 = i === 0 ? quartIO(span(t, tUnop - .15, tUnop + .45)) : 0;
      // rim light: the figures read against the floor (back 0, a pale rim)
      const o = { t, kind: F.kind, a: k, look: .1, back: 0, rim: '#c8d6ff' };
      if (i === 2) Object.assign(o, { pose: 'phone', glow: g3 * (1 - fk), screen: 'cyan' });
      if (i === 0) Object.assign(o, { armR: [lerp(.08, .55, lift1), lerp(.1, 2.6, lift1)], look: lerp(.1, -.35, lift1) });
      if (hh > 8) { const hands = K.folk(ctx, x, F.y - 40 * fk, hh, o);
        if (i === 0 && lift1 > 0 && hands) K.handPhone(ctx, hands.R[0], hands.R[1] - hh * .02, hh * .07 * smooth(span(lift1, 0, .4)), { glow: .25 * (1 - fk), col: '#8a93b8' }); }
      else { ctx.fillStyle = i === 2 ? CYAN.body : rgba('#8fa0de', .95 * k); ctx.beginPath(); ctx.arc(x, F.y - 40 * fk - hh * .88, 7, 0, TAU); ctx.fill(); }
      heads.push(K.camPt(c, x, F.y - 40 * fk - hh * .88));
      const nu = span(t, F.ts + .2, F.ts + .6) * (1 - span(fold, 0, .3));
      if (nu > 0) { const cy = i === 2 ? span(t, tReally + .3, tReally + .6) : 0; K.maskLine(ctx, [[String(i + 1), 0]], x, F.y - F.h - 34, 52, rise(nu), { align: 'center', col: K.mixHex(P.cream, CYAN.body, cy), glow: true }); }
    });
    ctx.save(); ctx.globalAlpha *= 1 - span(fold, 0, .5); K.you(ctx, 956, 1000 + 260 * fk, 330, { t, view: 'back', look: .12 }); ctx.restore();
    // the app tile of person 1 (≥ 180 px on screen in the side move): appears on "app", glints, struck on "count"
    const tu = span(t, tApp - .1, tApp + .3) * (1 - span(fold, 0, .3));
    if (tu > 0) { const F = FIVE[0], x = F.x - 215, y = F.y - F.h * .78, k = back(clamp(tu * 1.2)), sh = span(t, tApp + .35, tApp + .85), S = 70;
      ctx.save(); ctx.globalAlpha *= tu; ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.moveTo(F.x + 14, F.y - F.h * .6); ctx.lineTo(x + S, y + 10); ctx.stroke(); ctx.setLineDash([]);
      ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = K.lin(ctx, 0, -S, 0, S, [[0, '#6f789e'], [1, '#474f74']]); ctx.beginPath(); ctx.roundRect(-S, -S, 2 * S, 2 * S, 30); ctx.fill();
      ctx.strokeStyle = rgba('#c9cfe6', .55); ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 29, 0, TAU); ctx.stroke();
      if (sh > 0 && sh < 1) { ctx.save(); ctx.beginPath(); ctx.roundRect(-S, -S, 2 * S, 2 * S, 30); ctx.clip(); ctx.fillStyle = K.lin(ctx, -90 + 230 * sh, 0, -30 + 230 * sh, 0, [[0, rgba('#ffffff', 0)], [.5, rgba('#ffffff', .4)], [1, rgba('#ffffff', 0)]]); ctx.fillRect(-S, -S, 2 * S, 2 * S); ctx.restore(); }
      ctx.restore();
      ctx.save(); ctx.globalAlpha *= tu; K.strike(ctx, x - 90, y + 8, 180, span(t, tStrike - .04, tStrike + .3), { lw: 11 });
      K.label(ctx, 'UNOPENED', x, y + 124, span(t, tUnop + .1, tUnop + .5), { size: 44, align: 'center', col: P.cream }); ctx.restore();
    }
    ctx.restore();
    // the counter, top centre, big: 0 OF 5 on "Count", 1 OF 5 on "use", twitches on the strike and stays
    const cu = span(t, tCount - .05, tCount + .4) * (1 - fk), roll = span(t, tUse, tUse + .45);
    if (cu > 0) { ctx.save(); ctx.globalAlpha *= cu;
      if (roll <= 0) K.countLine(ctx, '', '0 OF 5', 960, 170, 100, rise(cu), { align: 'center' });
      else K.countLine(ctx, '0 OF 5', '1 OF 5', 960, 170, 100, roll, { align: 'center', twitch: span(t, tStrike + .05, tStrike + .5) });
      scrimLabel(ctx, 'REALLY USE A.I.', 960, 236, span(t, tReally, tReally + .4), { size: 40, col: CYAN.body });
      ctx.restore(); }
    return heads;
  }
  const P102 = { id: 'H.02', name: 'P1.02', draw: (ctx, t) => room(ctx, t), out: K.out.cut() };   // same room: an invisible boundary
  const P103 = { id: 'H.03', name: 'P1.03', draw: (ctx, t) => room(ctx, t), out: K.out.cut() };

  // ================================================================== P1.04–P1.08 · the world as dots → 4 IN 5 → the ratio bar → the headlines → you drop in
  const D = worldDots();
  const tFold = tNow - .05, tWorld = w('H.05', 'whole'), tFour = w('H.06', 'four'), tWork = w('H.06', 'working'), tStill = w('H.06', 'still');
  const tR = r('H.07'), tBil = r('H.08'), tHead = r('H.09'), tHl = w('H.09', 'headline'), tOne = w('H.09', 'one in five'), tOther = r('H.10'), tFour2 = w('H.10', 'four'), tStc = w('H.10', 'still');
  const tTo = w('H.10', 'to'), tCome = w('H.10', 'come'), tEnd10 = e('H.10'), tYou = w('H.11', 'you'), tOf4 = w('H.11', 'four'), t12 = r('H.12');
  const [scx, scy] = D.centre;
  // the map sits vertically centred in the whole-world view (round 2: the map spans y 60–738 in map space → +140)
  const MAPY = 140;
  // the map camera: tight on the seed row (z 2.3) → the whole world (z 1) → a slow drift east
  const camMap = (t) => { const k = quartIO(span(t, tFold + .25, tWorld + .75)), z = lerp(2.3, 1, k), dr = sineIO(span(t, tWorld + .5, tR + .2));
    return { z, fx: scx, fy: scy, x: lerp(960 - scx, 0, k) - 26 * dr, y: lerp(520 - scy, MAPY, k) }; };
  const BAR = [520, 250, 880, 470], G = K.ratioGeo(...BAR);
  const segPts = G.segs.map((sg, i) => K.gridDots([sg[0] + 6, sg[1] + 6, sg[2] - 12, sg[3] - 12], i ? 12 : 16));
  const cnt = [0, 0, 0, 0, 0]; const target = D.list.map((d) => { const L = segPts[d.seg]; return L[(cnt[d.seg]++ * 37) % L.length]; });
  const sx1 = G.segs[1][0] + G.segs[1][2] / 2;
  // the bar camera: on "Billions" a push into the four (they read as people) · back out and down for the headlines · on "four" into the four ·
  // on "you" into segment 2, where you land
  const camBar = (t) => { const c = K.pushCam(t, [[tR, { z: 1, x: 0, y: 0 }], [tBil + .05, { z: 1, x: 0, y: 0 }], [tBil + 1.0, { z: 1.55, x: -150, y: -20 }], [tHead + .05, { z: 1.5, x: -150, y: -20 }],
    [tHl + .5, { z: .8, x: 40, y: 250 }], [tOne + .4, { z: .82, x: 50, y: 246 }], [tOther + .35, { z: 1, x: -30, y: 40 }], [tFour2 + .9, { z: 1.12, x: -120, y: 30 }], [tYou - .1, { z: 1.14, x: -130, y: 28 }],
    [tOf4 + .2, { z: 1.62, x: (960 - sx1) * 1.62, y: 10 }], [t12 + .2, { z: 1.7, x: (960 - sx1) * 1.7, y: 8 }]], 1);
    return { ...c, x: c.x - 6 * (t - tR), fx: 960, fy: 480 }; };
  const NH = 5, tH = Array.from({ length: NH }, (_, i) => tHl + .1 + i * (tOne - tHl - .45) / (NH - 1));
  function world(ctx, t) {
    K.night(ctx, t, { glow: [960, 470, 1100, .3], stars: 30, seed: 8 });
    // phase 1: the room folds (the five shrink to five dots at their heads; lamp and floor stay until the map has grown)
    let heads = null;
    if (t < tFold + 1.3) { const f = span(t, tFold, tFold + 1.1); heads = room(ctx, t, f); }
    const fly = quartIO(span(t, tFold + .2, tFold + .6)), grow = span(t, tFold + .3, tWorld + .55);
    const fl = span(t, tR, tR + 1.15), land = smooth(span(t, tR + .7, tBil + .2)), bilk = span(t, tBil, tBil + 1.1);
    const mc = camMap(t), bc = camBar(t);
    if (fl > 0) { ctx.save(); K.applyCam(ctx, bc);
      const dimU = span(t, tOne - .05, tOne + .4) * (1 - span(t, tOther, tOther + .3));
      const geo = K.ratioBar(ctx, ...BAR, t, { u: span(t, tR + .35, tR + 1.3), a: smooth(span(t, tR + .3, tR + .9)), fill: bilk, outline: span(t, tFour2 - .05, tFour2 + .5),
        cyanGlow: 1 + 1.5 * Math.sin(Math.PI * span(t, tOne - .1, tOne + .8)), dim: [0, dimU, dimU, dimU, dimU], you: { seg: 1, u: span(t, tYou - .05, tYou + .95) } });
      // "The other four": the four light warm-gold one after another (120 ms apart, from the left), their people dots stand up and brighten
      for (let i = 1; i < 5; i++) { const wu = span(t, tFour2 + (i - 1) * .12, tFour2 + (i - 1) * .12 + .45); if (wu <= 0) continue; const [x, y, sw, sh] = geo.segs[i], k = expoOut(wu), pulse = 1 + .5 * Math.sin(Math.PI * span(wu, 0, 1));
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.beginPath(); ctx.roundRect(x, y, sw, sh, 10); ctx.clip();
        ctx.fillStyle = K.lin(ctx, 0, y, 0, y + sh, [[0, rgba(GOLD.lit, .28 * k * pulse)], [1, rgba(GOLD.base, .1 * k)]]); ctx.fillRect(x, y, sw, sh); ctx.restore();
        ctx.save(); ctx.strokeStyle = rgba(GOLD.core, .7 * k); ctx.lineWidth = 4; ctx.shadowColor = rgba(GOLD.base, .9); ctx.shadowBlur = 22 * k; ctx.beginPath(); ctx.roundRect(x, y, sw, sh, 10); ctx.stroke(); ctx.restore(); }
      K.label(ctx, 'BILLIONS', 1052, 790, span(t, tBil - .02, tBil + .4) * (1 - span(t, tHead - .25, tHead + .1)), { size: 44, align: 'center', col: GOLD.lit });
      ctx.restore(); }
    // the dots: map → bar (common fate per segment), then they become the bar's fill
    if (t >= tFold + .25) {
      const da = 1 - land;
      if (fl <= 0) { ctx.save(); K.applyCam(ctx, mc); dotWorld(ctx, t, { grow, rim: span(t, tStill - .1, tStill + 1.4), skip: fly < 1 ? (d) => d.seed >= 0 : null }); ctx.restore(); }
      else if (da > 0) { const from = D.list.map((d) => K.camPt(mc, d.x, d.y)), to = target.map(([x, y]) => K.camPt(bc, x, y));
        ctx.save(); ctx.globalAlpha *= da; K.flow(ctx, from, to, fl, { group: (i) => D.list[i].seg, groups: 5, spread: .4, arc: 90, r: 4.1, col: (i) => (D.list[i].cyan ? CYAN.body : rgba('#3d4a92', .7)) }); ctx.restore(); }
      if (fly < 1 && heads) D.seeds.forEach((d, i) => { const [hx, hy] = heads[i], [mx, my] = K.camPt(mc, d.x, d.y), x = lerp(hx, mx, fly), y = lerp(hy, my, fly) - 60 * Math.sin(Math.PI * fly);
        ctx.fillStyle = d.cyan ? CYAN.body : rgba('#8fa0de', .95); ctx.beginPath(); ctx.arc(x, y, lerp(7, 4.1 * mc.z, fly), 0, TAU); ctx.fill(); if (d.cyan) halo(ctx, x, y, 26, .5, CYAN.deep, CYAN.body); });
    }
    // the headline strips (screen space, real type ≥ 40 px) fan up out of the cyan segment; on "one in five" a cyan line ties each to it
    if (t > tH[0] - .1 && t < tOther + 1) {
      const [sx, sy, sw] = G.segs[0], [cx, cy] = K.camPt(bc, sx + sw / 2, sy), lift = expoIn(span(t, tOther, tOther + .8)), link = span(t, tOne - .05, tOne + .5);
      const hk = span(t, tH[0] - .1, tH[0] + .2) * (1 - span(t, tOther - .2, tOther + .2)); if (hk > 0) halo(ctx, cx, cy, 140, .5 * hk, CYAN.deep, CYAN.body);
      for (let i = 0; i < NH; i++) { const ek = expoOut(span(t, tH[i], tH[i] + .5)); if (ek <= 0) continue;
        const ty = cy - 48 - i * 66, x = lerp(cx, cx + 150 + ((i % 2) ? 26 : -18), ek), y = lerp(cy - 10, ty, ek) - 1100 * lift, tilt = ((i % 2) ? .02 : -.016) * ek;
        if (link > 0) { ctx.save(); ctx.globalAlpha *= 1 - lift; ctx.strokeStyle = rgba(CYAN.body, .8 * link); ctx.lineWidth = 3; ctx.shadowColor = rgba(CYAN.body, .8); ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(x - 300, y); ctx.quadraticCurveTo(cx - 70 - i * 18, y + 20, cx - 40 + i * 10, cy + 6); ctx.stroke(); ctx.restore(); }
        headline(ctx, x, y, 600, i, { tilt, a: clamp(ek * 3), size: 44, cyan: link }); }
    }
    // 4 IN 5 over the Atlantic (gold), the label under it; on "Four in five." it rises to head the bar; it leaves upward before the camera moves
    const nu = span(t, tFour - .08, tFour + .4);
    if (nu > 0 && t < tBil + 1.2) { const up = sineIO(span(t, tR, tR + .9)), out = span(t, tBil + .3, tBil + .8), x = lerp(780, 960, up), y = lerp(372 + MAPY, 168, up) - 80 * expoIn(out), size = lerp(190, 118, up);
      ctx.save(); ctx.globalAlpha *= 1 - smooth(out);
      ctx.save(); ctx.translate(x, y - size * .3); ctx.scale(2.2, 1); const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 1.3); sg.addColorStop(0, rgba(P.night0, .75 * (1 - up))); sg.addColorStop(1, rgba(P.night0, 0)); ctx.fillStyle = sg; ctx.fillRect(-size * 1.3, -size * 1.3, size * 2.6, size * 2.6); ctx.restore();
      K.maskLine(ctx, [['4 in 5', 0]], x, y, size, rise(nu), { align: 'center', col: GOLD.lit, glow: true });
      scrimLabel(ctx, "OF WORKING AGE · DON'T USE A.I. YET", x, y + 84, span(t, tWork - .1, tWork + .35) * (1 - span(t, tR - .1, tR + .3)), { size: 44 });
      ctx.restore(); }
    // STILL TO COME (gold, big, word by word on the voice)
    const sc = (1 - span(t, tYou - .3, tYou + .2));
    if (t > tStc - .2 && sc > 0) { ctx.save(); ctx.globalAlpha *= sc; K.title(ctx, t, [['STILL', tStc], ['TO', tTo], ['COME', tCome]], 960, 180, 96, { col: GOLD.lit }); ctx.restore(); }
  }
  const P104 = { id: 'H.05', name: 'P1.04', pre: .1, draw: world, out: K.out.cut() };
  const P105 = { id: 'H.06', name: 'P1.05', draw: world, out: K.out.cut() };
  const P106 = { id: 'H.07', name: 'P1.06', draw: world, out: K.out.cut() };
  const P107 = { id: 'H.09', name: 'P1.07', draw: world, out: K.out.cut() };
  // P1.08: you drop into segment 2; the camera follows you in, then pushes INTO that segment: inside it the wall of winners
  const seg2 = (t) => { const c = camBar(t), [x, y, sw, sh] = G.segs[1], [x0, y0] = K.camPt(c, x, y), [x1, y1] = K.camPt(c, x + sw, y + sh); return [x0, y0, x1 - x0, y1 - y0]; };
  const P108 = { id: 'H.11', name: 'P1.08', draw: world, out: K.out.portal((t) => seg2(t), { lead: .1, dur: 1.0, radius: 10 }) };

  // ================================================================== P1.09 · the wall of winners (H.12–H.14): you small at its foot
  const tLate = w('H.12', 'late'), tPicked = w('H.13', 'picked'), tSome = w('H.14', 'somebody'), tFast = w('H.14', 'fast');
  const WALL = []; for (let row = 0; row < 3; row++) for (let col = 0; col < 7; col++) WALL.push({ x: 960 + (col - 3) * 262 + (row % 2) * 30, y: 150 + row * 330, i: row * 7 + col, row, col });
  const HERO = WALL.find((c) => c.row === 1 && c.col === 4);
  const camWall = (t) => { const c = K.pushCam(t, [[t12 - .4, { z: 1.08, x: 0, y: 40 }], [tLate + .3, { z: 1.0, x: 0, y: 0 }], [tSome - .1, { z: .98, x: -10, y: 0 }], [tFast + .35, { z: 1.18, x: (960 - HERO.x) * 1.18 * .6, y: (540 - HERO.y) * .6 }]]);
    return { ...c, x: c.x - 5 * (t - t12), fx: 960, fy: 540 }; };
  function wall(ctx, t) {
    K.night(ctx, t, { glow: [960, 760, 900, .4], stars: 0 });
    const c = camWall(t); ctx.save(); K.applyCam(ctx, c);
    for (const C of WALL) { const st = t12 - .35 + Math.hypot(C.col - 3, C.row - 2) * .045, k = expoOut(span(t, st, st + .5)); if (k <= 0) continue;
      const tk = span(t, tPicked - .55 + C.col * .07 + C.row * .05, tPicked - .2 + C.col * .07 + C.row * .05), gl = C === HERO ? span(t, tSome, tSome + .4) : 0;
      ctx.save(); ctx.globalAlpha *= 1 - .35 * span(t, tSome, tSome + .5) * (C === HERO ? 0 : 1);
      cover(ctx, C.x, C.y - 40 * (1 - k), 230, 300, C.i, t, { a: clamp(k * 2), tick: tk, glow: gl }); ctx.restore(); }
    ctx.restore();
    // the floor and you, tiny, looking up at the wall (screen space, so you stay small and at the same spot as in the segment)
    ctx.fillStyle = K.lin(ctx, 0, 900, 0, H, [[0, rgba('#060a24', 0)], [.3, '#070b26'], [1, '#050820']]); ctx.fillRect(0, 880, W, 200);
    K.floorPool(ctx, 960, 980, 380, .8);
    K.you(ctx, 960, 1010, 150, { t, view: 'back', look: lerp(.2, .9, span(t, tLate - .3, tLate + .4)) });
  }
  const P109 = { id: 'H.12', name: 'P1.09', last: 'H.14', draw: wall,
    out: K.out.portal((t) => { const c = camWall(t), [x0, y0] = K.camPt(c, HERO.x - 115, HERO.y - 150), [x1, y1] = K.camPt(c, HERO.x + 115, HERO.y + 150); return [x0, y0, x1 - x0, y1 - y0]; }, { lead: .1, dur: 1.1 }) };

  // ================================================================== P1.10 · the small team at a desk (H.15): the model speaks into the mic → A.I. PODCASTS
  const tTeam = w('H.15', 'team'), tPod = w('H.15', 'podcasts'), tArt = w('H.15', 'artificial'), t16 = r('H.16');
  const camDesk = (t) => ({ z: 1.04 + .05 * sineIO(span(t, tFast, t16)), x: -8 * (t - tFast), y: 0, fx: 960, fy: 600 });
  function desk(ctx, t) {
    K.night(ctx, t, { glow: [960, 560, 900, .35] });
    ctx.save(); K.applyCam(ctx, camDesk(t));
    teamDesk(ctx, t, { disc: span(t, tArt - .3, tArt + .3), bars: span(t, tArt, tArt + .6), card: span(t, tPod - .1, tPod + .5), lamp: 1 });
    K.label(ctx, 'A SMALL TEAM', 860, 880, span(t, tTeam - .05, tTeam + .4), { size: 40, align: 'center', col: P.cream });
    ctx.restore();
  }
  // the desk edge becomes the time line: the picture closes onto the desk edge line, the time line opens from it
  const deskLine = (t) => K.camPt(camDesk(t), 960, DESK.y - 30)[1];
  const P110 = { id: 'H.15', name: 'P1.10', pre: (R) => R['H.15'] - (tFast + .25), draw: desk,
    out: K.out.fn((ctx, u, dA, dB, t) => { const y = deskLine(t), k = quartIO(u), hA = lerp(H, 0, k);
      dB(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, y - hA * (y / H), W, hA); ctx.clip(); dA(ctx); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .6 * Math.sin(Math.PI * u)); ctx.fillRect(0, y - 2, W, 4); ctx.restore(); }, { lead: .35, dur: .8 }) };

  // ================================================================== P1.11–P1.12 · the time line (H.16–H.22): early · Spotify's block · +1 DAY · you on the line · the year
  const LY = 730, X0 = 420, X1 = 1500, YX0 = 1960, YX1 = 3060;
  const tEarly = w('H.16', 'early'), tAlmost = w('H.17', 'almost'), tSpot = w('H.17', 'spotify'), tShut = w('H.18', 'shut'), tNext = w('H.18', 'next'), t19 = r('H.19'), tLateQ = w('H.19', 'late');
  const tToday = w('H.20', 'today'), tYear = w('H.20', 'year'), tWiped = w('H.20', 'wiped'), tDay = we('H.20', 'day'), tClue = w('H.21', 'clue'), tSpeed = w('H.22', 'speed'), tSave = w('H.22', 'save'), t23 = r('H.23');
  // the whole first line stays in frame (card, JUNE 2025 … MAY 2026, +1 DAY); then along the line to you and the year, close (× 1.45: you and the
  // box big), then into the box for the clue
  const camTL = (t) => { const c = K.pushCam(t, [[t16 - .4, { z: 1.4, x: 496, y: -112 }], [tAlmost + .1, { z: 1.37, x: 470, y: -108 }], [tSpot - .2, { z: 1.02, x: -(1010 - 960) * 1.02, y: -60 }], [t19 + .2, { z: 1.02, x: -(1020 - 960) * 1.02, y: -60 }], [tToday + .3, { z: 1.3, x: -(2510 - 960) * 1.3, y: -119 }],
    [tClue - .1, { z: 1.33, x: -(2520 - 960) * 1.33, y: -123 }], [tClue + .6, { z: 1.7, x: -(YX1 - 960) * 1.7, y: -(LY - 150 - 600) * 1.7 - 30 }], [t23 - .5, { z: 1.85, x: -(YX1 - 960) * 1.85, y: -(LY - 150 - 600) * 1.85 - 30 }]]);
    return { ...c, fx: 960, fy: 600 }; };
  const flip13 = (t) => span(t, t23 - .45, t23 - .05);   // the clue card turns over (edge-on at t23): the 45 card turns in on the other side
  function timeline(ctx, t) {
    K.night(ctx, t, { glow: [960, 600, 1000, .3], stars: 20, seed: 11 });
    const c = camTL(t), fadeLine = 1 - smooth(span(t, tSpeed - .2, tSave + .3));
    ctx.save(); K.applyCam(ctx, c);
    // the first line: JUNE 2025 (the team, early, alone) → MAY 2026 (Spotify) → +1 DAY
    ctx.save(); ctx.globalAlpha *= fadeLine;
    const run = span(t, tAlmost - .1, tSpot - .1);
    K.timeBar(ctx, X0 - 160, lerp(X0 + 20, X1 + 260, run), LY, 1, { ticks: [{ at: 160 / (lerp(X0 + 20, X1 + 260, run) - X0 + 160), text: 'JUNE 2025', col: GOLD.lit, size: 30 }] });
    if (run > .9) { ctx.fillStyle = rgba(P.cream, .7); ctx.fillRect(X1 - 1.5, LY - 10, 3, 20); K.label(ctx, 'MAY 2026', X1, LY + 46, span(t, tSpot - .2, tSpot + .2), { size: 30, align: 'center', col: P.cream }); }
    K.label(ctx, '~11 MONTHS', (X0 + X1) / 2, LY - 30, span(t, tAlmost + .2, tAlmost + .7), { size: 32, align: 'center', col: P.cream });
    // the team: their card with a lamp at JUNE 2025 · their gold dot on the line
    const out = span(t, tShut - .02, tShut + .08), lampOn = out <= 0 ? 1 : out < .5 ? 0 : out < 1 ? .4 : 0;   // the lamp goes out (3-frame flicker)
    halo(ctx, X0, LY, 60, .6 * lampOn, GOLD.base, GOLD.lit); ctx.fillStyle = mixHex(STEEL.shade, GOLD.lit, lampOn); ctx.beginPath(); ctx.arc(X0, LY, 12, 0, TAU); ctx.fill();
    podcastCard(ctx, X0, LY - 140, .75, t, { u: span(t, t16 - .5, t16), lamp: lampOn, fold: span(t, tShut + .2, tShut + .9), dark: span(t, tShut + .1, tShut + .6) });
    K.label(ctx, 'EARLY', X0, LY - 260, span(t, tEarly - .05, tEarly + .35) * (1 - span(t, tShut, tShut + .3)), { size: 40, align: 'center', col: GOLD.lit });
    // Spotify: a heavy steel block drops onto the line at MAY 2026 (the line shakes)
    const bu = span(t, tSpot - .35, tSpot + .65), shake = 6 * Math.sin(t * 60) * Math.sin(Math.PI * span(bu, .45, .75));
    ctx.save(); ctx.translate(0, shake); block(ctx, X1, LY, 300, 170, 'SPOTIFY', bu, t); ctx.restore();
    // +1 DAY
    const du = span(t, tNext - .1, tNext + .4); if (du > 0) { ctx.fillStyle = rgba(STEEL.lit, du); ctx.fillRect(X1 + 220 - 1.5, LY - 12, 3, 24); K.label(ctx, '+1 DAY', X1 + 220, LY + 46, du, { size: 34, align: 'center', col: STEEL.lit }); }
    ctx.restore();
    // you on the same line, small, the block behind you · the year line ahead with the ? box · the 1 DAY sweep
    const yu = span(t, t19 - .1, t19 + .5);
    if (yu > 0) { ctx.save(); ctx.globalAlpha *= fadeLine;
      const yl = span(t, tToday - .2, tToday + .9);
      // the year ahead as twelve empty month slots above the line: faint outlines as soon as you stand there, each one lights gold as the
      // line reaches it ("what will you have in a year"); the 1 DAY sweep makes them flinch; they sink away before the clue
      const sa = span(t, t19 + .1, t19 + 1.2) * (1 - smooth(span(t, tClue - .5, tClue))), swp = span(t, tWiped - .1, tDay + .2);
      if (sa > 0) for (let i = 0; i < 12; i++) { const cx = YX0 + 120 + i * 74, u = clamp((sineIO(yl) * (YX1 - YX0) - (cx - YX0)) / 120), sxp = lerp(YX0 - 120, YX1 + 160, sineIO(swp)), hit = swp > 0 && swp < 1 ? Math.exp(-(((cx - sxp) / 60) ** 2)) : 0;
        const k = sa * clamp((sa * 14) - i * .6), yy = LY - 222 + 5 * Math.sin(t * 1.1 + i * .8) - 12 * hit; if (k <= 0) continue;
        ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba(mixHex('#141d52', GOLD.deep, u * .5), .9); ctx.beginPath(); ctx.roundRect(cx - 30, yy - 30, 60, 60, 8); ctx.fill();
        ctx.strokeStyle = rgba(mixHex(STEEL.shade, GOLD.lit, u), .5 + .45 * u); ctx.lineWidth = 2 + u; ctx.setLineDash(u < 1 ? [7, 6] : []); ctx.stroke(); ctx.setLineDash([]);
        if (u > 0) { ctx.fillStyle = rgba(GOLD.lit, .5 * u); ctx.fillRect(cx - 1.5, yy + 34, 3, LY - yy - 40); }
        ctx.restore(); }
      K.yearLine(ctx, t, { x0: YX0, x1: YX1, y: LY, u: yl, box: span(t, tYear - .1, tYear + .5), sweep: swp, you: yu, youH: 200, labels: false });
      K.label(ctx, 'TODAY', YX0, LY + 52, span(yl, 0, .4), { size: 30, align: 'center', col: P.cream }); K.label(ctx, 'A YEAR', YX1, LY + 52, span(t, tYear - .1, tYear + .4), { size: 30, align: 'center', col: GOLD.lit });
      ctx.restore(); }
    // "One clue." the ? box flips into the clue card: the podcast team's card, dark, with a speed streak; struck on "didn't save"
    const fu = span(t, tClue - .1, tClue + .35), [bx, by] = [YX1, LY - 30 - 59];
    if (fu > 0) { const f13 = flip13(t), sx = fu < .5 ? 1 - 2 * fu : 2 * fu - 1;
      ctx.save(); ctx.translate(bx, by); ctx.scale(Math.max(.02, sx) * (1 - f13), 1);
      if (fu < .5) { ctx.fillStyle = K.lin(ctx, 0, -59, 0, 59, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(-59, -59, 118, 118, 12); ctx.fill(); }
      else { podcastCard(ctx, 0, 0, .72, t, { dark: .55, streak: span(t, tSpeed - .1, tSpeed + .5) }); K.strike(ctx, -170, 4, 340, span(t, tSave - .05, tSave + .35), { lw: 9 }); }
      ctx.restore(); }
    ctx.restore();
    scrimLabel(ctx, "CAN'T BE WIPED OUT", 960, 230, span(t, tWiped - .1, tWiped + .35) * (1 - span(t, tClue - .3, tClue + .1)), { size: 60, col: GOLD.lit });
  }
  const P111 = { id: 'H.16', name: 'P1.11', draw: timeline, out: K.out.cut() };
  const P112 = { id: 'H.19', name: 'P1.12', draw: timeline, out: K.out.cut() };   // same line, the camera pulls back along it; the card turns over into P1.13

  // ================================================================== P1.13 · 45 (H.23) → P1.14–P1.15 THE STORY (H.24–H.28)
  const tFg = w('H.23', 'fastest'), tAvg = w('H.23', 'average'), t45 = w('H.23', 'forty'), t24 = r('H.24'), tOpp = w('H.24', 'opposite'), tStory = w('H.24', 'story'), tLike = w('H.25', 'like');
  const camCard = (t) => ({ z: 1 + .04 * sineIO(span(t, t23, t24 + 1)), x: -4 * (t - t23), y: 0, fx: 960, fy: 480 });
  // the 45 card (the clue card's other side): founder silhouette (a coat, an older stance), AVERAGE AGE, the 45 rises on "forty-five"
  function fortyFive(ctx, t) {
    const fin = span(t, t23 - .05, t23 + .35), fout = span(t, tOpp - .1, tOpp + .3); if (fin <= 0 || fout >= 1) return;
    const sx = Math.max(.02, fout > 0 ? 1 - fout : fin), wC = 1100, hC = 640;
    ctx.save(); ctx.translate(960, 460); ctx.scale(sx, 1);
    halo(ctx, 0, 0, 760, .3, P.halo1, P.halo0);
    ctx.fillStyle = rgba('#03051a', .5); ctx.beginPath(); ctx.roundRect(-wC / 2 + 12, -hC / 2 + 16, wC, hC, 24); ctx.fill();
    ctx.fillStyle = K.lin(ctx, 0, -hC / 2, 0, hC / 2, [[0, '#24306e'], [1, '#121a4c']]); ctx.beginPath(); ctx.roundRect(-wC / 2, -hC / 2, wC, hC, 24); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 3; ctx.stroke();
    K.lightCone(ctx, 300, 260, 200, .6);
    K.folk(ctx, 300, 270, 470, { t, kind: 'coat', back: 0, rim: '#d6e0ff', look: .15, a: span(t, tFg - .3, tFg + .2) });
    K.big(ctx, [['45', 1]], -150, 150, 420, span(t, t45 - .08, t45 + .4), { align: 'center' });
    K.label(ctx, 'AVERAGE AGE', -150, -230, span(t, tAvg - .1, tAvg + .3), { size: 40, align: 'center', col: GOLD.lit });
    K.label(ctx, 'FASTEST-GROWING FOUNDERS', 0, 270, span(t, tFg, tFg + .4), { size: 40, align: 'center', col: P.cream });
    ctx.restore();
  }
  const tCouple = w('H.26', 'couple'), tSF = w('H.26', 'san'), tMoment = w('H.26', 'one moment'), tFew = w('H.27', 'few'), tYoung = w('H.27', 'young'), tTook = w('H.27', 'took'), tTheEnd = r('H.28'), t29 = r('H.29');
  const SY = 470, SS = .98;
  const storyO = (t) => ({ x: 960, y: SY, s: SS, turn: span(t, tOpp + .15, tOpp + .65), open: span(t, tLike - .2, tLike + .5),
    write: [span(t, tCouple - .15, tCouple + .9), span(t, tSF - .1, tSF + .7), span(t, tMoment - .1, tMoment + .55), span(t, tFew - .2, tFew + 1.1), span(t, tTook - .1, tTook + .7), span(t, tTheEnd - .1, tTheEnd + .3)],
    icons: [span(t, tCouple + .5, tCouple + 1), span(t, tSF + .4, tSF + .9), span(t, tMoment + .2, tMoment + .7), span(t, tYoung + .2, tYoung + .7), span(t, tTook + .3, tTook + .8), 0],
    stamp: span(t, tTheEnd + .05, tTheEnd + .45) });
  const camStory = (t) => ({ z: 1.0 + .07 * sineIO(span(t, tOpp, t29)), x: -5 * (t - tOpp), y: 0, fx: 960, fy: SY });
  function storyShot(ctx, t) {
    K.night(ctx, t, { glow: [960, 460, 1000, .38] });
    ctx.save(); K.applyCam(ctx, camCard(t)); fortyFive(ctx, t); ctx.restore();
    if (t > tOpp + .1) { ctx.save(); K.applyCam(ctx, camStory(t)); K.story(ctx, t, storyO(t)); ctx.restore(); }
  }
  const P113 = { id: 'H.23', name: 'P1.13', draw: storyShot, out: K.out.cut() };   // the clue card turned edge-on, the 45 card turns in from the same edge
  const P114 = { id: 'H.24', name: 'P1.14', draw: storyShot, out: K.out.cut() };
  // the card closes and shrinks into your hand (P1.16): pull, the window = the card in your hand
  const P115 = { id: 'H.26', name: 'P1.15', draw: storyShot,
    out: K.out.pull((t) => { const [x, y] = cardHand(t); return [x - 66, y - 49, 132, 98]; }, { lead: .3, dur: 1.0 }) };

  // ================================================================== P1.16 · under a street light (H.29–H.31): the story in your hand, you stop, a thought
  const tStopped = w('H.30', 'stopped'), tThought = w('H.31', 'thought'), tMach = w('H.31', 'machine'), t32 = r('H.32'), tTyped = w('H.32', 'typed');
  const walkX = (t) => 860 + 90 * sineIO(span(t, t29 - .2, tStopped + .1));
  const walking = (t) => 1 - span(t, tStopped - .15, tStopped + .25);
  const youH = 470, youY = 920;
  const cardHand = (t) => [walkX(t) - 64, youY - youH * .38 + 16 * smooth(span(t, tStopped - .1, tStopped + .5))];
  // three set-ups by the camera: "why you feel late" a push onto the story card in your hand · "stopped you once" back to you, mid-step ·
  // "You had a thought" up to the thought (big); then back for the phone (the portal into the notes)
  const ctr = (px, py, z) => ({ z, x: -(px - 960) * z, y: -(py - 540) * z });
  const camL = (t) => ({ ...K.pushCam(t, [[t29 - .4, ctr(960, 640, 1.02)], [t29 + 1.1, ctr(890, 720, 1.6)], [tStopped - .45, ctr(900, 715, 1.64)], [tStopped + .35, ctr(950, 690, 1.12)],
    [tThought - .35, ctr(960, 660, 1.1)], [tThought + .45, ctr(1070, 430, 1.22)], [tMach + .9, ctr(1080, 420, 1.26)], [t32 - .55, ctr(960, 640, 1.05)]]), fx: 960, fy: 540 });
  function street1(ctx, t) {
    K.night(ctx, t, { glow: [1000, 420, 900, .3], stars: 40, seed: 21 });
    const c = camL(t); ctx.save(); K.applyCam(ctx, c);
    K.floorPool(ctx, 980, 930, 700, 1);
    // the street light (the hero light, amber) and its pool
    ctx.fillStyle = '#0a0f30'; ctx.fillRect(1150, 200, 10, 735); ctx.fillRect(1090, 200, 70, 8); halo(ctx, 1094, 214, 160, .7, AMBER.base, AMBER.core);
    ctx.fillStyle = rgba(AMBER.core, .95); ctx.beginPath(); ctx.arc(1094, 214, 9, 0, TAU); ctx.fill(); K.lightCone(ctx, 1094, 935, 330, .7);
    K.dust(ctx, 23, 40, 1094, 500, 300, 380, t, .6, AMBER.lit);
    const wk = walking(t), ph = (t - t29) * 4.2, x = walkX(t);
    const pose = t > t32 - .6 ? 'phone' : undefined;
    const hands = K.you(ctx, x, youY, youH, { t, view: 'side', dir: 1, walk: wk > .02 ? ph : undefined, pose, glow: span(t, t32 - .5, t32), look: lerp(.1, .25, span(t, tThought - .3, tThought + .2)) });
    // the closed story card in your hand (heavy: it pulls the arm down a little)
    const [cx, cy] = cardHand(t);
    ctx.save(); ctx.translate(cx, cy + 4 * Math.sin(ph) * wk); ctx.rotate(-.08); ctx.fillStyle = K.lin(ctx, -66, 0, 66, 0, [[0, '#2a3672'], [1, '#1b2456']]); ctx.beginPath(); ctx.roundRect(-66, -49, 132, 98, 6); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.lit, .55); ctx.lineWidth = 2; ctx.strokeRect(-58, -41, 116, 82); K.T(ctx, 'THE STORY', 0, 6, { size: 18, serif: true, col: GOLD.lit, align: 'center' }); ctx.restore();
    // the thought rises from your head; on "machine" the dashed line joins the papers and the model
    const tu = span(t, tThought - .2, tThought + .7), drop = expoIn(span(t, tTyped - .5, tTyped + .15));
    if (tu > 0 && drop < 1) { const hx = x + 30, hy = youY - youH - 40; thought(ctx, lerp(hx + 140, hx - 20, drop), lerp(hy - 170, youY - youH * .52, drop), lerp(1.0, .12, drop), t, tu, { link: span(t, tMach - .1, tMach + .5), work: span(t, tMach + .2, tMach + 1.8) }); }
    ctx.restore();
    return hands;
  }
  // your phone (in your hand) is the portal into the notes
  const phoneRect = (t) => { const c = camL(t), x = walkX(t) + youH * .26, y = youY - youH * .56, [a0, b0] = K.camPt(c, x - 22, y - 36), [a1, b1] = K.camPt(c, x + 22, y + 36); return [a0, b0, a1 - a0, b1 - b0]; };
  const P116 = { id: 'H.29', name: 'P1.16', draw: street1, out: K.out.portal(phoneRect, { lead: .05, dur: 1.0, radius: 6 }) };

  // ================================================================== P1.17 · THE NOTE (H.32–H.33): typed, sinks under newer notes · somebody faster: done
  const tNever = w('H.32', 'never'), tSomeb = w('H.33', 'somebody'), tDone = w('H.33', 'done'), t34 = r('H.34');
  const NOTES = ['GROCERIES', 'CALL MUM', 'TRIP', 'GIFT FOR SAM', 'PASSWORDS', 'BOOKS'];
  function notes(ctx, t) {
    K.night(ctx, t, { glow: [800, 480, 900, .35] });
    const two = span(t, tSomeb - .3, tSomeb + .5), x1 = lerp(960, 680, sineIO(two));
    const ins = span(t, tTyped - .1, tTyped + .5), sink = sineIO(span(t, tNever - .2, tNever + 1.6));
    // your phone: the IDEA note is typed in at the top, then newer notes push in above it and it sinks off the bottom
    const items = [...NOTES.map((n) => ({ title: n, lines: 2 })), { title: 'IDEA', lines: 2, hi: true, hiU: 1 - .6 * sink }];
    K.phoneUI(ctx, t, { x: x1, y: 500, h: 860, glow: .5, screen: 'notes', items, scroll: lerp(2.0, .15, sink) * (ins > 0 ? 1 : 1), insert: ins });
    // somebody else's phone, faster (a speed streak), the same note, done with a gold tick
    if (two > 0) { const x2 = lerp(1700, 1320, expoOut(two));
      for (let j = 0; j < 5; j++) { ctx.fillStyle = rgba(CYAN.body, .4 * two * (1 - j * .15)); ctx.fillRect(x2 + 220 + j * 30, 300 + j * 70, 120 - j * 12, 5); }
      K.phoneUI(ctx, t, { x: x2, y: 470, h: 700, glow: .5, rot: .04, hand: false, a: clamp(two * 2), screen: 'notes', items: [{ title: 'IDEA', lines: 2, hi: true, done: span(t, tDone - .1, tDone + .4) }, { title: 'SHIPPED', lines: 1 }, { title: 'CLIENTS', lines: 2 }] });
      K.label(ctx, 'SOMEBODY FASTER', x2, 930 - 100, span(t, tSomeb, tSomeb + .4), { size: 40, align: 'center', col: P.cream }); }
  }
  const noteGlow = () => { const k = 700 / 860; return [1320 + (200 - 200) * k, 470 + (162 - 410) * k, 30]; };
  const P117 = { id: 'H.32', name: 'P1.17', draw: notes, out: K.out.iris(() => noteGlow(), { lead: .25, dur: 1.0, pushA: .4 }) };

  // ---- station 1 and the end of the hook (part B)
  // ================================================================== P1.18 · every word is wrong (H.34–H.35) → P1.19 IN SAN FRANCISCO lifts off and pins the map (1.01–1.03)
  // → P1.20 the wealthy countries, 7 IN 10 (1.04): one picture (the card, then the dot map under it), one camera
  const tWrong = w('H.34', 'wrong'), tEvery = w('H.34', 'every word'), tEnding = w('H.35', 'ending'), t101 = r('1.01'), tPlace = w('1.01', 'place');
  const tSF2 = w('1.02', 'san'), tCity = w('1.03', 'city'), tAllOf = w('1.03', 'all of it'), t104 = r('1.04'), tWealthy = w('1.04', 'wealthy'), tSeven = w('1.04', 'seven'), tStillU = w('1.04', 'still'), t105 = r('1.05');
  const [SFX, SFY] = lonlat(-122.4, 37.8), [CHX, CHY] = (() => { const [x, y] = lonlat(-88, 42); let b = null; for (const d of D.list) if (isNorth(d) && (!b || Math.hypot(d.x - x, d.y - y) < Math.hypot(b.x - x, b.y - y))) b = d; return [b.x, b.y]; })();
  const storyFull = (t) => ({ x: 960, y: SY, s: SS, write: [1, 1, 1, 1, 1, 1], icons: [1, 1, 1, 1, 1, 0], stamp: 1 });
  const camS18 = (t) => ({ z: 1.0 + .2 * sineIO(span(t, r('H.34') - .5, tPlace)), x: -4 * (t - r('H.34')), y: 0, fx: 960, fy: SY - 10 });
  // THE END. as a stamp that can tear: whole until "ending", then it rips along a diagonal and the two halves tip apart
  const tornStamp = (ctx, t, x, y) => { const k = expoOut(span(t, tEnding - .02, tEnding + .55)), tipk = sineIO(span(t, tEnding + .1, tEnding + 1.4));
    const half = (side) => { ctx.save(); ctx.beginPath(); if (side < 0) { ctx.moveTo(x - 300, y - 120); ctx.lineTo(x + 30, y - 120); ctx.lineTo(x - 30, y + 120); ctx.lineTo(x - 300, y + 120); } else { ctx.moveTo(x + 30, y - 120); ctx.lineTo(x + 300, y - 120); ctx.lineTo(x + 300, y + 120); ctx.lineTo(x - 30, y + 120); } ctx.closePath(); ctx.clip();
      ctx.translate(x, y); ctx.translate(side * (12 * k + 10 * tipk), (side < 0 ? 4 : 9) * k + (side < 0 ? 18 : 40) * tipk); ctx.rotate(side * ((side < 0 ? .05 : .08) * k + (side < 0 ? .12 : .3) * tipk)); ctx.translate(-x, -y);
      K.stamp(ctx, 'THE END.', x, y, 1, { col: PAPER.ink, size: 40 * SS, rot: -.08 }); ctx.restore(); };
    if (k <= 0) { K.stamp(ctx, 'THE END.', x, y, 1, { col: PAPER.ink, size: 40 * SS, rot: -.08 }); return; }
    half(-1); half(1);
    // the torn edge: a thin cream fibre line along the rip
    ctx.save(); ctx.globalAlpha *= .7 * (1 - .6 * tipk); ctx.strokeStyle = PAPER.lit; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 10; i++) { const u = i / 10, px = x + 9 - 18 * u + (i % 2 ? 4 : -4) * k, py = y - 36 + 72 * u; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); };
  // the map camera: the whole world → a little toward San Francisco → the rich north → onto one dot in America (it becomes a street lamp)
  const camM = (t) => { const c = K.pushCam(t, [[tPlace, { z: 1.0, x: 0, y: 40 }], [tSF2 + .6, { z: 1.25, x: (960 - SFX) * .5, y: 60 }], [tAllOf + .8, { z: 1.2, x: (960 - SFX) * .45, y: 60 }],
    [tWealthy + .7, { z: 1.32, x: (960 - 860) * 1.32, y: (420 - 250) * 1.32 - 40 }], [t105 - .65, { z: 1.4, x: (960 - 860) * 1.4 - 20, y: (420 - 250) * 1.4 - 40 }], [t105 + .1, { z: 3.2, x: 1210 - 960 - (CHX - 960) * 3.2, y: 530 - 400 - (CHY - 400) * 3.2 }]]);
    return { ...c, x: c.x - 5 * (t - tPlace), fx: 960, fy: 400 }; };
  function storyMap(ctx, t) {
    K.night(ctx, t, { glow: [960, 460, 1000, .38] });
    const lift = span(t, tPlace - .05, tPlace + 1.1), mapA = smooth(span(t, tPlace + .2, tPlace + 1.2));
    // the map (under the card): every dot dims while the light pulls into the pin; in 1.04 the north lights, 3 in 10 cyan
    if (mapA > 0) { const mc = camM(t); ctx.save(); K.applyCam(ctx, mc);
      const pull = span(t, tAllOf - .1, tAllOf + 1.2) * (1 - span(t, t104 - .2, t104 + .3)), nk = span(t, tWealthy - .1, tWealthy + .6), sv = span(t, tSeven - .1, tSeven + .5), rim = span(t, tStillU - .1, tStillU + .5);
      mapDots(ctx, t, { a: mapA, col: (d, tw) => {
        const n = isNorth(d); let col = d.cyan ? CYAN.body : '#3d4a92', al = (d.cyan ? .9 : .5) * tw, rr = d.cyan ? 4.4 : 3.8;
        al *= 1 - .75 * pull;
        if (nk > 0) { if (n) { const cy = d.h < .3; col = cy ? mixHex('#8fa0de', CYAN.body, sv) : mixHex('#8fa0de', '#5260a8', sv); al = lerp(al, (cy ? .95 : .75) * tw, nk); rr = cy ? lerp(3.8, 4.6, sv) : 3.8; } else al *= 1 - .7 * nk; }
        return [col, al, rr]; } });
      if (rim > 0) for (const d of D.list) if (isNorth(d) && d.h >= .3) { ctx.strokeStyle = rgba(GOLD.lit, .65 * rim); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(d.x, d.y, 5.4, 0, TAU); ctx.stroke(); }
      // the light of the world streams into the pin ("all of it in one city")
      if (pull > 0 && pull < 1) { const from = [], to = [[SFX, SFY]]; for (const d of D.list) if (d.cyan) from.push([d.x, d.y]);
        ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * pull); K.flow(ctx, from, to, pull, { order: 'dist', origin: [SFX, SFY], spread: .5, arc: 60, r: 3.4, col: CYAN.body }); ctx.restore(); }
      // the pin of San Francisco
      const pu = span(t, tSF2 - .1, tSF2 + .4) * (1 - span(t, t104 - .3, t104 + .2)); if (pu > 0) { const k = back(pu), gl = 1 + 1.5 * span(t, tAllOf, tAllOf + 1.2);
        halo(ctx, SFX, SFY, 50 * gl, .7 * pu, GOLD.base, GOLD.core); ctx.save(); ctx.globalAlpha *= clamp(pu * 2); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(SFX, SFY - 22 * k, 10 * k, 0, TAU); ctx.fill(); ctx.fillRect(SFX - 1.5, SFY - 22 * k, 3, 22 * k); ctx.restore(); }
      ctx.restore();
      // 7 IN 10 (gold) and STILL DON'T USE IT; HUD: Microsoft, global north
      const s7 = span(t, tSeven - .08, tSeven + .4) * (1 - span(t, t105 - .5, t105 - .1));
      if (s7 > 0) { ctx.save(); ctx.fillStyle = K.rad(ctx, 960, 640, 520, [[0, rgba(P.night0, .7)], [1, rgba(P.night0, 0)]]); ctx.globalAlpha *= s7; ctx.fillRect(400, 420, 1120, 440); ctx.restore();
        K.big(ctx, [['7 in 10', 1]], 960, 690, 150, s7, { align: 'center' }); scrimLabel(ctx, "IN THE WEALTHY COUNTRIES · STILL DON'T USE IT", 960, 770, span(t, tStillU - .1, tStillU + .35) * (1 - span(t, t105 - .5, t105 - .1)), { size: 36 }); }
    }
    // the card: shivers on "wrong", dashed strikes hover over every word, one hovers over THE END. on "ending"; on "place" it sinks away while
    // its line IN SAN FRANCISCO lifts off and flies to the pin, where it becomes the pin's label
    const sink = expoIn(span(t, tPlace + .25, tPlace + 1.3));
    if (sink < 1) { const c = camS18(t); ctx.save(); K.applyCam(ctx, c); ctx.translate(0, 900 * sink);
      // "every word is wrong": the card shivers once on "wrong" and again as the strikes hit; steel strikes run line by line over all
      // five lines (120 ms apart, from the top); on "ending" the stamp THE END. tears diagonally and tips
      const kick = Math.max(span(t, tWrong - .2, tWrong + .4) * (1 - span(t, tWrong + .4, tWrong + .9)), span(t, tEvery, tEvery + .3) * (1 - span(t, tEvery + .75, tEvery + 1.3)));
      const o = { ...storyFull(t), stamp: 0, shiver: kick * (1 - span(t, tPlace - .3, tPlace)), hi: t > tEnding - .1 && t < tPlace ? 'end' : null };
      if (lift > 0) o.write = [1, 0, 1, 1, 1, 1];
      const sh = kick * 3.5; ctx.translate(sh * Math.sin(t * 41), sh * .6 * Math.sin(t * 37));
      const g = K.story(ctx, t, o);
      for (let i = 0; i < 5; i++) { if (i === 1 && lift > 0) continue; const [x, y, lw] = g.lines[i], su = span(t, tEvery + .12 * i, tEvery + .12 * i + .34); if (su > 0) K.strike(ctx, x, y - 16 * SS, lw + 8, su, { lw: 7 * SS, col: STEEL.shade, tilt: -.012 }); }
      { const [x, y] = g.lines[5]; tornStamp(ctx, t, x + 520 * SS, y - 14 * SS); }
      ctx.restore(); }
    if (lift > 0) { const g = K.storyGeo({ x: 960, y: SY, s: SS }), c = camS18(tPlace), [x0, y0] = K.camPt(c, g.lines[1][0], g.lines[1][1]), [px, py] = K.camPt(camM(t), SFX, SFY);
      const k = quartIO(span(lift, .1, 1)), x = lerp(x0, px + 30, k), y = lerp(y0, py - 26, k) - 120 * Math.sin(Math.PI * k), size = lerp(50 * SS, 46, k), fade = 1 - span(t, t104 - .2, t104 + .3);
      if (fade > 0) { ctx.save(); ctx.globalAlpha *= fade; if (k > .7) { ctx.fillStyle = rgba(P.night0, .55 * span(k, .7, 1)); ctx.fillRect(x - 14, y - size, K.measure('IN SAN FRANCISCO', size, true) + 28, size * 1.35); }
        K.glowText(ctx, 'IN SAN FRANCISCO', x, y, { size, serif: true, col: mixHex(PAPER.ink, P.cream, k), glow: k > .5 }); ctx.restore(); }
      K.label(ctx, 'ALL OF IT · ONE CITY', 960, 820, span(t, tCity - .1, tCity + .4) * (1 - span(t, t104 - .2, t104 + .2)), { size: 40, align: 'center', col: P.cream }); }
  }
  const P118 = { id: 'H.34', name: 'P1.18', draw: storyMap, out: K.out.cut() };
  const P119 = { id: '1.01', name: 'P1.19', draw: storyMap, out: K.out.cut() };
  // "Closer": the camera dives onto one dot of America; it opens (iris) as the street lamp of YOUR STREET
  const P120 = { id: '1.04', name: 'P1.20', draw: storyMap, out: K.out.iris((t) => { const [x, y, z] = K.camPt(camM(t), CHX, CHY); return [x, y, 5 * z]; }, { lead: .05, dur: 1.0, pushA: .3 }) };

  // ================================================================== P1.21–P1.23 · YOUR STREET (1.05–1.10): the lamp, a truck along the fronts, then they become four shops
  const tStreet = w('1.06', 'street'), tBakery = w('1.07', 'bakery'), tVan = w('1.08', 'van'), tOffice = w('1.09', 'office'), tPharm = w('1.09', 'pharmacy'), t110 = r('1.10');
  const tSmall = w('1.10', 'smallest'), tThree = w('1.10', 'three'), tDont = w('1.10', "don't"), t111 = r('1.11');
  const camSt = (t) => { const c = K.pushCam(t, [[t105, { z: 1.0, x: 0, y: 0 }], [tStreet + .4, { z: 1.08, x: 0, y: 0 }], [tBakery + .2, { z: 1.45, x: (960 - 520) * 1.45, y: -40 }], [tVan + .2, { z: 1.45, x: 0, y: -40 }],
    [tOffice + .1, { z: 1.4, x: (960 - 1420) * 1.4, y: (540 - 560) * 1.4 }], [t110 + .2, { z: 1.4, x: (960 - 1420) * 1.4 + 40, y: -20 }], [tSmall + .5, { z: .95, x: 0, y: 30 }]]);
    return { ...c, x: c.x - 8 * (t - t105), fx: 960, fy: 540 }; };
  const ICONS = [[640, 'dark'], [880, 'dark'], [1120, 'cyan'], [1360, 'dark']], FROM = [[520, 700], [960, 700], [1420, 720], [1420, 450]];
  function myStreet(ctx, t) {
    const c = camSt(t), mk = sineIO(span(t, tSmall - .1, tSmall + .9));
    K.night(ctx, t, {});
    ctx.save(); ctx.globalAlpha *= 1 - .7 * mk;
    K.street(ctx, t, { cam: c, win: { bakery: { light: .9 }, office: { light: .85 }, pharmacy: { light: .55 } } });
    ctx.save(); K.applyCam(ctx, c); ctx.globalAlpha *= 1 - smooth(clamp(mk * 3));
    K.label(ctx, 'THE BAKERY', 520, 470, span(t, tBakery - .05, tBakery + .35), { size: 32, align: 'center', col: P.cream });
    K.label(ctx, "THE PLUMBER'S VAN", 960, 600, span(t, tVan - .05, tVan + .35), { size: 32, align: 'center', col: P.cream });
    K.label(ctx, 'SMALL ACCOUNTING OFFICE', 1420, 360, span(t, tOffice - .05, tOffice + .35), { size: 28, align: 'center', col: P.cream });
    K.label(ctx, 'PHARMACY', 1420, 585, span(t, tPharm - .05, tPharm + .35), { size: 24, align: 'center', col: P.cream });
    ctx.restore(); ctx.restore();
    scrimLabel(ctx, 'YOUR STREET', 960, 160, span(t, tStreet - .05, tStreet + .4) * (1 - span(t, tBakery - .2, tBakery + .2)), { size: 48, col: GOLD.lit });
    // 1.10: the fronts shrink into four shop icons: three dark with a gold rim, one cyan
    if (mk > 0) { ICONS.forEach(([x, kind], i) => { const [fx, fy] = K.camPt(c, ...FROM[i]), k = sineIO(span(t, tSmall - .1 + i * .08, tSmall + .8 + i * .08));
        shopIcon(ctx, lerp(fx, x, k), lerp(fy, 600, k), lerp(.6, 1.15, k), { kind: k > .5 ? kind : 'dark', u: clamp(k * 3) }); });
      K.big(ctx, [['more than ', 0], ['3 in 4', 1]], 960, 300, 120, span(t, tThree - .08, tThree + .4), { align: 'center' });
      K.label(ctx, 'BUSINESSES OF 1–4 PEOPLE · U.S.', 960, 380, span(t, tSmall + .2, tSmall + .6), { size: 36, align: 'center', col: P.cream });
      K.label(ctx, "DON'T USE A.I.", 880, 700, span(t, tDont - .05, tDont + .35), { size: 48, align: 'center', col: GOLD.lit }); }
  }
  const P121 = { id: '1.05', name: 'P1.21', pre: .05, draw: myStreet, out: K.out.cut() };
  const P122 = { id: '1.07', name: 'P1.22', draw: myStreet, out: K.out.cut() };
  // the story card slides in over the shops (a line runs across the boundary: the card's edge)
  const P123 = { id: '1.10', name: 'P1.23', draw: myStreet, out: K.out.slide({ lead: .35, dur: .9 }) };

  // ================================================================== P1.24 · So much for San Francisco (1.11): strike 1 of 5, ON YOUR STREET in gold
  const tSoMuch = w('1.11', 'san'), t112 = r('1.12');
  const gSF = K.storyGeo({ x: 960, y: SY, s: SS }), [lx, ly] = gSF.word('sf');
  const camSF = (t) => { const z = 1.0 + .5 * sineIO(span(t, t111 - .2, tSoMuch + .4)) + .02 * (t - t111); return { z, x: (960 - (lx + 200)) * (z - 1), y: (480 - (ly - 20)) * (z - 1), fx: 960, fy: SY }; };
  function storySF(ctx, t) {
    K.night(ctx, t, { glow: [960, 460, 1000, .38] });
    ctx.save(); K.applyCam(ctx, camSF(t)); K.story(ctx, t, { ...storyFull(t), strike: { sf: span(t, tSoMuch - .1, tSoMuch + .4) }, replace: { sf: span(t, tSoMuch + .35, tSoMuch + 1.1) }, hi: 'sf' }); ctx.restore();
  }
  // the gold words are the portal: inside them, your street
  const goldRect = (t) => { const c = camSF(t), [a0, b0] = K.camPt(c, lx, ly - 44 * SS - 34), [a1, b1] = K.camPt(c, lx + K.measure('on your street', 32 * SS, true) + 20, ly - 44 * SS + 10); return [a0, b0, a1 - a0, b1 - b0]; };
  // (round 2) no giant letters: the card falls back and fades while the street opens out of the gold words; only the gold "on your street"
  // flies on as a label and lands top centre, where it stays until "still waiting"
  const flyLbl = (t, k) => { const c = camSF(t), [x0, y0] = K.camPt(c, lx + 6, ly - 44 * SS), s0 = 32 * SS * c.z, w0 = K.measure('on your street', s0, true);
    const size = lerp(s0, 64, k); return { x: lerp(x0 + w0 / 2, 960, k), y: lerp(y0, 190, k) - 90 * Math.sin(Math.PI * k), size }; };
  const P124 = { id: '1.11', name: 'P1.24', draw: storySF, out: K.out.fn((ctx, u, dA, dB, t) => { const k = quartIO(u), [gx, gy, gw, gh] = goldRect(t);
    dB(ctx);
    const R = [lerp(gx, 0, k), lerp(gy, 0, k), lerp(gw, W, k), lerp(gh, H, k)]; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(R[0] + R[2], R[1], -R[2], R[3]); ctx.clip('evenodd');
    const dr = expoIn(span(u, .05, .75)); ctx.translate(960, 540 + 1150 * dr); ctx.rotate(.12 * dr); ctx.scale(1 - .1 * dr, 1 - .1 * dr); ctx.translate(-960, -540); dA(ctx); ctx.restore();
    ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .8 * (1 - k)); ctx.lineWidth = 3; ctx.strokeRect(...R); ctx.restore();
    const L = flyLbl(t, k); ctx.save(); ctx.font = `${L.size}px "Instrument Serif Italic"`; ctx.textAlign = 'center'; ctx.fillStyle = GOLD.lit; ctx.shadowColor = rgba(GOLD.base, .7); ctx.shadowBlur = L.size * .35; ctx.fillText('on your street', L.x, L.y); ctx.restore(); }, { lead: .2, dur: 1.1 }) };

  // ================================================================== P1.25 · still waiting, on your street (1.12): gold edges on the bakery, the van, the office
  const tWait1 = w('1.12', 'waiting'), tWait2 = w('1.12', 'waiting', 1), tYour = w('1.12', 'your street'), t113 = r('1.13');
  const camSt2 = (t) => ({ z: 1.02 + .06 * sineIO(span(t, t112 - .3, t113)), x: -9 * (t - t112), y: 0, fx: 960, fy: 600 });
  function waitStreet(ctx, t) {
    K.street(ctx, t, { cam: camSt2(t), win: { bakery: { light: .9, goldEdge: span(t, tWait1 - .1, tWait1 + .4) }, van: { goldEdge: span(t, tWait2 - .1, tWait2 + .4) }, office: { light: .85, goldEdge: span(t, tYour - .1, tYour + .4) }, pharmacy: { light: .55 } } });
    const ly2 = (t >= t112 + 1.0 ? 1 : 0) * (1 - span(t, tWait1 - .3, tWait1 - .05)); if (ly2 > 0) { ctx.save(); ctx.globalAlpha *= ly2; ctx.font = '64px "Instrument Serif Italic"'; ctx.textAlign = 'center'; ctx.fillStyle = GOLD.lit; ctx.shadowColor = rgba(GOLD.base, .7); ctx.shadowBlur = 22; ctx.fillText('on your street', 960, 190 - 30 * (1 - ly2)); ctx.restore(); }
    scrimLabel(ctx, 'STILL WAITING', 960, 170, span(t, tWait1 - .05, tWait1 + .4), { size: 48, col: GOLD.lit });
  }
  // the street's ground line tilts down flat (seen from above): the sea chart opens from it
  const flatten = (gy) => K.out.fn((ctx, u, dA, dB, t) => { const k = quartIO(u); dB(ctx);
    ctx.save(); ctx.globalAlpha *= 1 - smooth(span(u, .65, 1)); ctx.translate(0, gy); ctx.scale(1, Math.max(.002, 1 - k)); ctx.translate(0, -gy); dA(ctx); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .55 * Math.sin(Math.PI * u)); ctx.fillRect(0, gy - 2, W, 4); ctx.restore(); }, { lead: .4, dur: 1.0 });
  const P125 = { id: '1.12', name: 'P1.25', pre: -.1, draw: waitStreet, out: flatten(K.camPt(camSt2(t113), 0, STREET.gy)[1]) };

  // ================================================================== P1.26 · open water (1.13–1.14) · P1.27 the phone (1.15–1.17)
  const tNeed = w('1.13', 'need'), tOpen = w('1.13', 'open water'), tFewB = w('1.14', 'few boats'), t115 = r('1.15'), tCrowd = w('1.15', 'crowded'), tWater = w('1.16', 'water'), t117 = r('1.17'), tPosted = w('1.17', 'posted'), t118 = r('1.18');
  // the few boats under way: far apart on the open water, each with its keel trail (world space of the night chart)
  const FEWB = [[1180, 250, -.35], [1560, 830, -.55], [1880, 470, .08], [1330, 560, -.15]];
  // the overview: the harbor (left, > 1/3 of the frame) and the open sea; a slow top-down drift to the right (≈ 40 px/s)
  const camSea = (t) => ({ z: 1 + .05 * sineIO(span(t, t113 - .4, t118)), x: 150 - 290 * sineIO(span(t, t113 - .6, t115 + .3)) - 5 * (t - t113), y: -2 * (t - t113), fx: 960, fy: 540 });
  const fewBoats = (t) => FEWB.map(([x, y, a], i) => ({ x: x + 16 * (t - tFewB) * Math.cos(a), y: y + 16 * (t - tFewB) * Math.sin(a), ang: a, s: 1.6, wake: span(t, tFewB - .2 + i * .12, tFewB + .8 + i * .12), trail: 170, a: span(t, tFewB - .35 + i * .12, tFewB + .1 + i * .12) }));
  const sea = (ctx, t, o = {}) => nightChart(ctx, t, { cam: camSea(t), boats: fewBoats(t), ...o });
  function openWater(ctx, t) {
    const ou = span(t, tOpen - .08, tOpen + .4);
    sea(ctx, t, { glow: [1450, 470, 760, ou] });
    scrimLabel(ctx, 'A NEED NOBODY SERVES', 960, 150, span(t, tNeed - .05, tNeed + .4) * (1 - span(t, t115 - .3, t115)), { size: 46 });
    if (ou > 0) K.big(ctx, [['open water', 1]], 1240, 520, 124, ou, { align: 'center' });
    scrimLabel(ctx, 'ONLY A FEW BOATS', 1240, 610, span(t, tFewB - .05, tFewB + .4), { size: 42 });
    const hu = span(t, tNeed + .3, tNeed + .8) * (1 - span(t, tOpen - .2, tOpen + .2)); if (hu > 0) { const [hx, hy] = K.camPt(camSea(t), 410, 1050); scrimLabel(ctx, 'THE HARBOR', hx, Math.min(1040, hy), hu, { size: 40 }); }
  }
  const P126 = { id: '1.13', name: 'P1.26', draw: openWater, out: K.out.cut() };   // the phone frame closes around this same chart
  // the phone: from frame size down to a phone in your hands; its screen crops the chart to the crowded harbor, then a feed of the few
  const phH = (t) => lerp(3000, 820, quartIO(span(t, t115 - .15, t115 + .95)));
  const PHY = 560;
  function phoneSea(ctx, t) {
    sea(ctx, t, { a: 1 });
    ctx.fillStyle = rgba(P.night0, .45 * span(t, t115, t115 + 1)); ctx.fillRect(0, 0, W, H);
    // outside the phone: the water, lit gold (your phone never shows it)
    const wu = span(t, tWater - .1, tWater + .5); if (wu > 0) { halo(ctx, 1500, 420, 520, .3 * wu, GOLD.base, GOLD.lit); K.big(ctx, [['the water', 1]], 1520, 440, 90, wu, { align: 'center' }); }
    const h = phH(t), k = h / 860, hz = sineIO(span(t, tCrowd - .4, tCrowd + .5)), feed = sineIO(span(t, t117 - .1, t117 + .7)), tip = 0;
    K.phoneUI(ctx, t, { x: 960, y: PHY, h, glow: .5 * span(t, t115 + .5, t115 + 1), rot: -.02, screenFn: (c, sw, sh) => {
      c.save(); c.translate(200, 410); c.scale(1 / k, 1 / k); c.translate(-960, -PHY);
      nightChart(c, t, { cam: { z: lerp(camSea(t).z, 2.3, hz), x: lerp(camSea(t).x, 960 - 410, hz), y: lerp(camSea(t).y, PHY - 840, hz), fx: lerp(960, 410, hz), fy: lerp(540, 840, hz) }, boats: fewBoats(t) });
      c.restore();
      if (feed > 0) { c.save(); c.translate(0, (1 - feed) * sh); c.fillStyle = '#0e1640'; c.fillRect(0, 0, sw, sh); const stop = span(t, t118 - .9, t118 - .2), off = (t - t117) * 120 * (1 - .9 * stop);
        for (let i = -1; i < 6; i++) { const yy = 30 + i * 200 - (off % 200); c.fillStyle = '#1b2658'; c.beginPath(); c.roundRect(18, yy, sw - 36, 184, 14); c.fill(); c.fillStyle = rgba(STEEL.shade, .6); c.beginPath(); c.arc(60, yy + 42, 28, 0, TAU); c.fill();
          K.chartBoat(c, 60, yy + 42, 1.3, -.3, { col: STEEL.lit }); c.fillStyle = rgba('#a9b2d8', .6); c.fillRect(104, yy + 30, 150, 10); c.fillStyle = rgba('#3a4a8e', .55); c.fillRect(36, yy + 84, sw - 72, 80); K.chartBoat(c, sw / 2, yy + 124, 2.2, -.2, { col: STEEL.base, wake: .8 }); }
        c.restore(); }
    } });
    scrimLabel(ctx, 'CROWDED', 420, 300, span(t, tCrowd - .05, tCrowd + .35) * (1 - span(t, t117 - .3, t117)), { size: 48 });
    const pu = span(t, tPosted - .1, tPosted + .4); if (pu > 0) { scrimLabel(ctx, 'POSTED BY', 400, 420, pu, { size: 40 }); scrimLabel(ctx, 'THE FEW', 400, 490, span(t, tPosted + .4, tPosted + .8), { size: 48, col: STEEL.lit }); scrimLabel(ctx, 'ALREADY OUT THERE', 400, 556, span(t, tPosted + 1.1, tPosted + 1.5), { size: 34 }); }
  }
  // the phone's screen opens to the full frame (a portal): inside it, the harbor itself (the plate, tight on the boats); the feed's boat
  // avatars fly out of the screen and become the boats in front of you (drawn by the wow shot)
  const PHK = 820 / 860, PHS = [960 - 200 * PHK, PHY - 410 * PHK, 400 * PHK, 820 * PHK];
  const P127 = { id: '1.15', name: 'P1.27', pre: .15, draw: phoneSea, out: K.out.portal(() => PHS, { lead: .55, dur: 1.0, radius: 26 }) };

  // ================================================================== P1.28 · LEITBILD ANCHOR 2 = WOW OF STATION 1 (1.18–1.19): tight on the boats → "Look at the ocean."
  const tStaring = w('1.18', 'staring'), tOcean = w('1.19', 'ocean'), t120 = r('1.20'), tEmpty = w('1.20', 'empty');
  // tight on the crowded harbor (z 2.0, the plate's left boats), a slow creep along them while "staring"; on "Look at the ocean" a wide pull
  // back (2.0 → 1.0) and up to the disc: the glint wave runs down the path, the disc flares (the light burst sits on the music section)
  const tLook = w('1.19', 'look');
  const camW = (t) => { const c = K.pushCam(t, [[t118 - .7, { z: 2.05, fx: 230, fy: 1040 }], [tLook - .05, { z: 1.95, fx: 330, fy: 1010 }], [tOcean + 1.5, { z: 1.0, fx: 952, fy: 620 }], [tEmpty, { z: 1.04, fx: 952, fy: 620 }]], 0);
    return { ...c, fx: c.fx + 6 * (t - t118) }; };
  // the boats you have been staring at: the plate's crowded harbor (left); the feed's avatars fly out of the phone and land on three of its boats
  const FG = [[200, 905], [430, 872], [640, 965]];
  function wow(ctx, t) {
    const op = span(t, tOcean - .1, tOcean + 1.6), burst = Math.sin(Math.PI * span(t, tOcean - .05, tOcean + .9));
    K.leitbild(ctx, t, { cam: camW(t), glint: .7 + .5 * op + .5 * burst, open: .85 * sineIO(op), breath: 1 + .3 * op + .3 * burst, wake: 1, wave: span(t, tOcean + .1, tOcean + 1.6) });
    if (burst > 0) { const [x, y] = K.leitScr(camW(t), LEIT.disc[0], LEIT.disc[1] - 70), k = span(t, tOcean - .05, tOcean + .9);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; halo(ctx, x, y, 380 + 300 * k, .28 * burst, GOLD.base, GOLD.core);
      ctx.strokeStyle = rgba(GOLD.core, .3 * (1 - k)); ctx.lineWidth = 5 * (1 - k) + 1; ctx.beginPath(); ctx.ellipse(x, y + 70, 300 + 560 * expoOut(k), 50 + 90 * expoOut(k), 0, Math.PI, TAU); ctx.stroke(); ctx.restore(); }
    // the feed avatars fly out of the phone screen (from the portal's rect) onto the foreground boats; the boats firm up as they land
    const fa = span(t, t118 - .55, t118 + .45);
    FG.forEach(([px, py], i) => { const [x, y] = K.leitScr(camW(t), px, py), land = sineIO(span(fa, i * .12, .7 + i * .1)), k = smooth(span(land, .75, 1));
      if (fa > 0 && land < 1) { const sx = PHS[0] + 60 * PHK, sy = PHS[1] + (72 + i * 200) * PHK, bx = lerp(sx, x, land), by = lerp(sy, y, land) - 160 * Math.sin(Math.PI * land);
        ctx.save(); ctx.globalAlpha *= 1 - k; halo(ctx, bx, by, 70, .45, STEEL.shade, STEEL.lit); K.chartBoat(ctx, bx, by, lerp(1.3, 2.6, land), -.3 + .3 * land, { col: STEEL.lit }); ctx.restore(); }
      const fl = Math.sin(Math.PI * span(land, .8, 1) * (land < 1 ? 1 : 0)) + (land >= 1 ? Math.max(0, 1 - (t - (t118 + .45)) * 2) * 0 : 0);
      if (fl > 0) halo(ctx, x, y, 120, .4 * fl, STEEL.shade, STEEL.lit); });
    scrimLabel(ctx, 'STARING AT THE BOATS', 960, 150, span(t, tStaring - .05, tStaring + .4) * (1 - span(t, tLook - .3, tLook + .1)), { size: 46, col: STEEL.lit });
    K.big(ctx, [['the ocean', 1]], 960, 250, 116, span(t, tLook - .05, tLook + .5) * (1 - span(t, t120 - .2, t120 + .4)), { align: 'center' });
  }
  // the disc on the horizon becomes the round view onto the sea chart (iris out of the disc)
  const P128 = { id: '1.18', name: 'P1.28', pre: .2, draw: wow, out: K.out.iris((t) => { const c = camW(t), [x, y, z] = K.leitScr(c, LEIT.disc[0], LEIT.disc[1] - 90); return [x, y, 150 * z]; }, { lead: .2, dur: 1.1, pushA: .3 }) };

  // ================================================================== P1.29 · why is the water empty? (1.20–1.22): ? · two answers · the baker, no need?
  const tGood = w('1.21', 'good reason'), tBaker = w('1.22', 'baker'), tNeedIt = w('1.22', 'need'), t123 = r('1.23');
  const SHOP = [700, 985, 2.3], tBakeryQ = w('1.22', 'bakery');
  // the open water seen close (no harbor in frame now): contours, a shoal ring, the compass; nothing on it
  const camQ = (t) => ({ z: 1.18 + .05 * sineIO(span(t, tEmpty - 1, t123)), x: 960 - 1380 - 6 * (t - tEmpty), y: 540 - 430, fx: 1380, fy: 430 });
  function whyEmpty(ctx, t) {
    nightChart(ctx, t, { cam: camQ(t), boats: fewBoats(t).slice(1), glow: [1480, 600, 640, .5 + .3 * Math.sin(Math.PI * span(t, tEmpty - .4, tEmpty + 1.4))], rose: [1980, 120, 130] });
    const qu = span(t, tEmpty - .5, tEmpty + .2), q2 = 1 - .6 * span(t, tGood - .2, tGood + .4);
    if (qu > 0) { halo(ctx, 960, 360, 280, .45 * qu * q2, GOLD.base, GOLD.lit); ctx.save(); ctx.globalAlpha *= q2; K.big(ctx, [['?', 1]], 960, 470, 300, qu, { align: 'center' }); ctx.restore(); }
    // two answers fan out of the ?: cream cards with a gold rim, caps ≥ 44 px
    const card = (txt, x, y, u, rot) => { if (u <= 0) return; const k = back(u), cw = K.capsW(txt, 44, .1) + 90; ctx.save(); ctx.translate(lerp(960, x, expoOut(u)), lerp(360, y, expoOut(u))); ctx.rotate(rot * k); ctx.scale(k, k);
      ctx.fillStyle = rgba('#03051a', .5); ctx.fillRect(-cw / 2 + 8, -56 + 10, cw, 112); ctx.fillStyle = K.lin(ctx, 0, -56, 0, 56, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-cw / 2, -56, cw, 112);
      ctx.strokeStyle = rgba(GOLD.base, .95); ctx.lineWidth = 5; ctx.strokeRect(-cw / 2 + 6, -50, cw - 12, 100);
      K.T(ctx, txt, 0, 16, { size: 44, weight: 600, col: PAPER.ink, align: 'center', spacing: .1 }); ctx.restore(); };
    card('NOBODY ARRIVED YET?', 520, 220, span(t, tGood - .1, tGood + .5), -.04);
    card('NO NEED?', 1440, 220, span(t, tGood + .1, tGood + .7), .04);
    // the baker: her shop front grows on "bakery" (≥ 240 px: a cake in the window, the baker inside); a cyan disc beside it; on "need" its dashed
    // line runs to the front and ends on a steel strike: NO NEED?
    const bu = span(t, tBaker - .15, tBaker + .45);
    if (bu > 0) { const [x, y] = SHOP, s = lerp(1.35, SHOP[2], sineIO(span(t, tBakeryQ - .2, tBakeryQ + .5))), w0 = 180 * s, h0 = 170 * s;
      halo(ctx, x, y - h0 * .4, w0 * 1.1, .35 * bu, AMBER.shade, AMBER.base);
      shopIcon(ctx, x, y, s, { kind: 'dark', u: bu });
      const k = back(clamp(bu)), wx = x - w0 * .4 * k, wy = y - h0 * .5 * k, ww = w0 * .46 * k, wh = h0 * .32 * k;
      ctx.save(); ctx.globalAlpha *= clamp(bu * 3); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
      K.folk(ctx, wx + ww * .3, wy + wh * 1.05, wh * 1.25, { t, kind: 'apron', back: 0, rim: '#ffd9a8' });
      const cx = wx + ww * .72, cy = wy + wh * .92; ctx.fillStyle = rgba('#fff0dc', .9); ctx.beginPath(); ctx.ellipse(cx, cy, ww * .2, wh * .06, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#f3e3c4'; ctx.fillRect(cx - ww * .15, cy - wh * .34, ww * .3, wh * .3); ctx.fillStyle = '#d9b98a'; ctx.fillRect(cx - ww * .15, cy - wh * .22, ww * .3, wh * .06);
      ctx.fillStyle = rgba(AMBER.core, .9); ctx.fillRect(cx - 1.5, cy - wh * .46, 3, wh * .12); ctx.restore();
      K.label(ctx, 'THE BAKERY', x, y + 50, span(t, tBakeryQ - .1, tBakeryQ + .3), { size: 40, align: 'center', col: P.cream });
      const dx = 1440, dy = y - h0 * .45, du = span(t, tBaker + .5, tBaker + 1); K.disc(ctx, dx, dy, 66, t, { arrive: du, think: .4 });
      const lu = span(t, tNeedIt - .6, tNeedIt), ex = x + w0 * .5 + 30;
      if (lu > 0) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .85); ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(dx - 70, dy); ctx.lineTo(lerp(dx - 70, ex, sineIO(lu)), dy); ctx.stroke(); ctx.restore(); }
      const su = span(t, tNeedIt, tNeedIt + .35); if (su > 0) { K.strike(ctx, ex - 10, dy - 40, 90, su, { lw: 10, tilt: -.9 }); scrimLabel(ctx, 'NO NEED?', (ex + dx) / 2, dy - 70, su, { size: 48, col: GOLD.lit }); }
    }
  }
  const shopWinRect = (t) => { const c = camQ(t), [x, y, s] = SHOP, [a0, b0] = K.camPt(c, x - 180 * s * .4, y - 170 * s * .5), [a1, b1] = K.camPt(c, x + 180 * s * .06, y - 170 * s * .18); return [a0, b0, a1 - a0, b1 - b0]; };
  const P129 = { id: '1.20', name: 'P1.29', pre: (R) => R['1.20'] - (tEmpty - .35), draw: whyEmpty, out: K.out.portal(shopWinRect, { lead: .3, dur: 1.1 }) };

  // ================================================================== P1.30 · her shop after closing (1.23) · P1.31 the messages (1.24–1.25) · P1.32 one by one (1.26)
  const tClosing = w('1.23', 'closing'), t124 = r('1.24'), tDozens = w('1.24', 'dozens'), tCakes = w('1.24', 'birthday'), t125 = r('1.25'), tDates = w('1.25', 'dates'), tAll = w('1.25', 'allergies'), tPrices = w('1.25', 'prices');
  const t126 = r('1.26'), tOneBy = w('1.26', 'one by one'), tLateN = w('1.26', 'late'), t127 = r('1.27');
  // round 2: a push through the shop door (z 1.0 → 1.4) towards the baker (≥ 200 px → ≈ 460 px at the end); the CLOSED sign hangs in the
  // window from the first frame (it swings on "closing"), a wall clock at ten past ten beside it, the counter is a lit glass case with cakes
  const bkK = (t) => sineIO(span(t, t123 - .4, t124 + .3));
  const camBk = (t) => { const z = 1.0 + .4 * bkK(t); return { z, x: -(1080 - 960) * (z - 1), y: -(600 - 540) * (z - 1), fx: 960, fy: 540 }; };
  const cake = (ctx, x, y, s, tiers = 2, top = '#f6e7cf') => {   // a cake on a stand, base centre (x, y), width ≈ 110·s
    ctx.fillStyle = '#c9b48e'; ctx.fillRect(x - 6 * s, y - 22 * s, 12 * s, 22 * s); ctx.fillStyle = '#e8d9b8'; ctx.beginPath(); ctx.ellipse(x, y - 22 * s, 62 * s, 8 * s, 0, 0, TAU); ctx.fill();
    let yy = y - 26 * s; for (let k = 0; k < tiers; k++) { const w = (52 - k * 15) * s, h = (34 - k * 5) * s;
      ctx.fillStyle = K.lin(ctx, 0, yy - h, 0, yy, [[0, top], [1, mixHex(top, '#b88a5a', .35)]]); ctx.fillRect(x - w, yy - h, 2 * w, h);
      ctx.fillStyle = rgba('#fff7ea', .9); ctx.beginPath(); ctx.ellipse(x, yy - h, w, 6 * s, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = rgba('#c2475a', .8); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.arc(x + i * w * .38, yy - h * .55, 3.2 * s, 0, TAU); ctx.fill(); } yy -= h; }
    ctx.fillStyle = rgba(AMBER.core, .95); ctx.fillRect(x - 1.5 * s, yy - 14 * s, 3 * s, 12 * s); halo(ctx, x, yy - 16 * s, 16 * s, .6, AMBER.base, AMBER.core); };
  function shop(ctx, t) {
    K.bakery(ctx, t, { cam: camBk(t), moon: .18 + .02 * (t - t123), list: .3 });
    ctx.save(); K.applyCam(ctx, camBk(t));
    // the wall clock in the window, ten past ten (hour hand a sixth past 10, minute hand on 2)
    { const cx = 700, cy = 330, R = 56; ctx.fillStyle = rgba('#03051a', .45); ctx.beginPath(); ctx.arc(cx + 5, cy + 7, R + 6, 0, TAU); ctx.fill();
      ctx.fillStyle = K.rad(ctx, cx, cy - 20, R * 1.2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.strokeStyle = '#2a3576'; ctx.lineWidth = 7; ctx.stroke();
      ctx.strokeStyle = PAPER.ink; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, l = i % 3 === 0 ? 12 : 6; ctx.lineWidth = i % 3 === 0 ? 4 : 2; ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * (R - 6), cy - Math.cos(a) * (R - 6)); ctx.lineTo(cx + Math.sin(a) * (R - 6 - l), cy - Math.cos(a) * (R - 6 - l)); ctx.stroke(); }
      const ah = (10 + 10 / 60) / 12 * TAU, am = 10 / 60 * TAU + .004 * Math.sin(t * 6);   // the minute hand ticks a hair
      ctx.lineCap = 'round'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(ah) * R * .5, cy - Math.cos(ah) * R * .5); ctx.stroke();
      ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(am) * R * .78, cy - Math.cos(am) * R * .78); ctx.stroke(); ctx.lineCap = 'butt';
      ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, TAU); ctx.fill(); }
    // the CLOSED sign on its string in the window, from the first frame; on "closing" it swings
    { const sw = Math.sin(t * 1.7) * .03 + .12 * Math.sin((t - tClosing) * 7) * Math.exp(-3 * Math.max(0, t - tClosing)) * (t > tClosing ? 1 : 0);
      ctx.save(); ctx.translate(480, 330); ctx.rotate(sw); ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-70, -60); ctx.lineTo(0, -110); ctx.lineTo(70, -60); ctx.stroke();
      ctx.fillStyle = rgba('#03051a', .45); ctx.fillRect(-145 + 6, -60 + 8, 290, 100); ctx.fillStyle = K.lin(ctx, 0, -60, 0, 40, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-145, -60, 290, 100);
      ctx.strokeStyle = rgba('#b0413e', .85); ctx.lineWidth = 4; ctx.strokeRect(-135, -50, 270, 80); K.T(ctx, 'CLOSED', 0, 8, { size: 52, weight: 700, col: '#8e2f2c', align: 'center', spacing: .2 }); ctx.restore(); }
    // the counter becomes a glass case in the lamp light: two shelves, cakes on top and inside
    { const x0 = 600, x1 = 1360, y0 = 770, y1 = 960, lit = .85 + .15 * Math.sin(t * 1.3);
      ctx.fillStyle = K.lin(ctx, 0, y0, 0, y1, [[0, rgba(AMBER.shade, .55 * lit)], [1, rgba('#1a2358', .9)]]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, 1120, y0, 520, [[0, rgba(AMBER.lit, .22 * lit)], [1, rgba(AMBER.lit, 0)]]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.restore();
      ctx.fillStyle = rgba(AMBER.lit, .5); ctx.fillRect(x0, 862, x1 - x0, 3); ctx.strokeStyle = rgba('#e9e2ff', .25); ctx.lineWidth = 3; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      [[690, 2, '#f6e7cf'], [820, 1, '#f3c6c8'], [950, 2, '#f1dcb0'], [1290, 1, '#e9d2f0']].forEach(([x, n, c]) => cake(ctx, x, 858, .9, n, c));
      for (let i = 0; i < 9; i++) cake(ctx, 660 + i * 80, 952, .5, 1, ['#f3c6c8', '#f6e7cf', '#f1dcb0'][i % 3]);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, 1, [[0, rgba('#ffffff', .08)], [1, rgba('#ffffff', 0)]]); ctx.beginPath(); ctx.moveTo(x0 + 40, y0); ctx.lineTo(x0 + 140, y0); ctx.lineTo(x0 + 60, y1); ctx.lineTo(x0 - 40, y1); ctx.closePath(); ctx.fill();
      // the big cake on the counter top, in the lamp light
      cake(ctx, 900, 742, 1.35, 3, '#f6e7cf'); halo(ctx, 900, 640, 170, .25 * lit, AMBER.shade, AMBER.lit); }
    ctx.restore();
  }
  const P130 = { id: '1.23', name: 'P1.30', draw: shop, out: K.out.portal((t) => { const c = camBk(t), [a0, b0] = K.camPt(c, 1222, 528), [a1, b1] = K.camPt(c, 1252, 578); return [a0, b0, a1 - a0, b1 - b0]; }, { lead: .25, dur: 1.1 }) };
  const NB = 26;
  function messages(ctx, t) {
    K.night(ctx, t, { glow: [960, 500, 900, .4] });
    const n = 4 + (NB - 4) * sineIO(span(t, tDozens - .5, t125 - .1)), chips = [span(t, tDates - .1, tDates + .3), span(t, tAll - .1, tAll + .3), span(t, tPrices - .1, tPrices + .3)];
    K.phoneUI(ctx, t, { x: 960, y: 520, h: 900, glow: .6, rot: -.02, screenFn: (c, sw, sh) => {
      c.fillStyle = '#0e1640'; c.fillRect(0, 0, sw, sh); c.fillStyle = '#16205a'; c.fillRect(0, 0, sw, 92); K.T(c, 'MESSAGES', sw / 2, 60, { size: 26, weight: 600, col: P.cream, align: 'center', spacing: .14 });
      const base = sh - 40, step = 100; c.save(); c.beginPath(); c.rect(0, 92, sw, sh - 92); c.clip();
      for (let i = 0; i < Math.ceil(n); i++) { const k = clamp(n - i), yy = base - (Math.ceil(n) - i) * step + (1 - expoOut(k)) * 40 + (n % 1 > 0 ? 0 : 0) - (n - Math.floor(n)) * step * 0; if (yy < 40) continue;
        c.save(); c.globalAlpha *= clamp(k * 3); c.fillStyle = '#1f2a62'; c.beginPath(); c.roundRect(20, yy, sw * .78, 84, 18); c.fill(); K.tradeIcon(c, 'cake', 52, yy + 36, 15, P.cream);
        c.fillStyle = rgba('#a9b2d8', .55); c.fillRect(84, yy + 24, sw * .48, 8); c.fillRect(84, yy + 42, sw * .34, 8);
        const last = Math.ceil(n) - 1 - i; if (last < 3) K.tag(c, ['SAT 14', 'NO NUTS', '$45'][2 - last], 150 + 0, yy + 68, chips[2 - last], { size: 16, col: last === 1 ? STEEL.shade : '#3a4a8e' });
        c.restore(); }
      c.restore();
    } });
    scrimLabel(ctx, 'DOZENS', 470, 420, span(t, tDozens - .05, tDozens + .35), { size: 56, col: GOLD.lit }); scrimLabel(ctx, 'EVERY WEEK', 470, 490, span(t, tDozens + .2, tDozens + .6), { size: 36 });
    scrimLabel(ctx, 'BIRTHDAY CAKES', 470, 580, span(t, tCakes + .1, tCakes + .5), { size: 36 });
    [['DATES', 'SAT 14'], ['ALLERGIES', 'NO NUTS'], ['PRICES', '$45']].forEach(([a, b], i) => { const u = chips[i]; if (u <= 0) return; K.label(ctx, a, 1480, 330 + i * 140, u, { size: 30, align: 'center', col: INKS }); K.tag(ctx, b, 1480, 380 + i * 140, u, { size: 32, col: i === 1 ? STEEL.shade : '#3a4a8e' }); });
  }
  const INKS = '#a9b2d8';
  const P131 = { id: '1.24', name: 'P1.31', draw: messages, out: K.out.pull((t) => { const c = camBk2(t), [a0, b0] = K.camPt(c, 1218, 522), [a1, b1] = K.camPt(c, 1258, 582); return [a0, b0, a1 - a0, b1 - b0]; }, { lead: .3, dur: 1.0 }) };
  const camBk2 = (t) => ({ z: 1.3 + .08 * sineIO(span(t, t126 - .3, t127)), x: -(1200 - 960) * 1.3, y: -(560 - 540) * 1.3 + 30, fx: 960, fy: 540 });
  function oneByOne(ctx, t) {
    K.bakery(ctx, t, { cam: camBk2(t), moon: lerp(.12, .88, sineIO(span(t, t126 - .3, t127 + .3))), list: .3 + .7 * span(t, t127 - .4, t127), phoneGlow: .8 });
    ctx.save(); K.applyCam(ctx, camBk2(t));
    for (let i = 0; i < 6; i++) { const t0 = tOneBy - .2 + i * .45, u = span(t, t0, t0 + 1.3); if (u <= 0 || u >= 1) continue; const y = 520 - 160 * expoOut(u), k = back(clamp(u * 4));
      ctx.save(); ctx.globalAlpha *= 1 - smooth(span(u, .6, 1)); ctx.translate(1250 + 20 * (i % 2 ? 1 : -1), y); ctx.scale(k, k); ctx.fillStyle = mixHex('#2a3a7a', AMBER.shade, .5); ctx.beginPath(); ctx.roundRect(-46, -20, 92, 40, 14); ctx.fill();
      ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(-30, -6, 56, 6); ctx.restore(); }
    ctx.restore();
    scrimLabel(ctx, 'ONE BY ONE', 560, 160, span(t, tOneBy - .05, tOneBy + .35), { size: 44, col: AMBER.lit }); scrimLabel(ctx, 'LATE AT NIGHT', 560, 230, span(t, tLateN - .05, tLateN + .35), { size: 34 });
  }
  // her price list lights up on the wall: the camera pushes into it
  const P132 = { id: '1.26', name: 'P1.32', draw: oneByOne, out: K.out.portal((t) => { const c = camBk2(t), [x, y, ww, hh] = BAKERY.list, [a0, b0] = K.camPt(c, x, y), [a1, b1] = K.camPt(c, x + ww, y + hh); return [a0, b0, a1 - a0, b1 - b0]; }, { lead: .2, dur: 1.0 }) };

  // ================================================================== P1.33 · the drafts from her price list (1.27–1.28) · P1.34 nobody has shown her (1.29–1.30)
  const tDraft = w('1.27', 'draft'), tEveryOne = w('1.27', 'every one'), tList = w('1.27', 'price list'), t128 = r('1.28'), tRead = w('1.28', 'read'), tSend = w('1.28', 'send'), t129 = r('1.29'), tKnow = we('1.29', 'that');
  const tNobody = w('1.30', 'nobody'), t131 = r('1.31');
  const PRICES = [['BIRTHDAY, 8 IN', '$45'], ['NUT-FREE', '+$5'], ['TWO TIERS', '$80'], ['PICK-UP', 'SAT–SUN']];
  function drafts(ctx, t) {
    K.night(ctx, t, { glow: [800, 480, 1000, .4] });
    const c = { z: 1 + .03 * sineIO(span(t, t127, t129)), x: -5 * (t - t127), y: 0, fx: 960, fy: 520 }; ctx.save(); K.applyCam(ctx, c);
    // the price list (her own): cream card, CAKES, four lines
    const [cx, cy, cw, ch] = [250, 170, 620, 640]; ctx.fillStyle = rgba('#03051a', .5); ctx.fillRect(cx + 12, cy + 16, cw, ch); ctx.fillStyle = K.lin(ctx, cx, cy, cx + cw, cy + ch, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(cx, cy, cw, ch);
    K.T(ctx, 'CAKES', cx + cw / 2, cy + 100, { size: 76, serif: true, col: PAPER.ink, align: 'center' }); ctx.fillStyle = rgba(PAPER.ink2, .5); ctx.fillRect(cx + 50, cy + 140, cw - 100, 2);
    PRICES.forEach(([a, b], i) => { K.T(ctx, a, cx + 50, cy + 230 + i * 100, { size: 40, serif: true, col: PAPER.ink }); K.T(ctx, b, cx + cw - 50, cy + 230 + i * 100, { size: 40, serif: true, col: PAPER.ink, align: 'right' }); });
    // the model reads it: a cyan scan line runs down the card, a beam carries it to the phone
    const sc = span(t, tDraft - .4, tDraft + 1.1), dr = span(t, tEveryOne - .1, tEveryOne + .5) * (1 - span(t, t129 + .1, tKnow + .1));
    K.disc(ctx, cx + cw / 2, cy - 10, 54, t, { arrive: span(t, t127 - .2, t127 + .4), think: sc > 0 && sc < 1 ? 1 : .3, bright: .5 });
    if (sc > 0 && sc < 1) { const y = cy + 30 + (ch - 60) * sineIO(sc); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, y - 30, 0, y + 4, [[0, rgba(CYAN.body, 0)], [1, rgba(CYAN.body, .5)]]); ctx.fillRect(cx, y - 30, cw, 34); ctx.fillStyle = rgba(CYAN.core, .9); ctx.fillRect(cx, y, cw, 3); ctx.restore(); }
    const bu = span(t, tEveryOne - .3, tEveryOne + .3) * (1 - span(t, t129, tKnow)); if (bu > 0) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .7 * bu); ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(cx + cw + 10, cy + 300); ctx.quadraticCurveTo(1060, 200, 1200, 330); ctx.stroke(); ctx.restore(); }
    K.label(ctx, 'HER OWN PRICE LIST', cx + cw / 2, cy - 100, span(t, tList - .1, tList + .3), { size: 34, align: 'center', col: CYAN.body });
    ctx.restore();
    // her phone: every thread gets a draft at once; on "send" the SEND button goes gold
    const sd = span(t, tSend - .05, tSend + .25) * (1 - span(t, t129, t129 + .3));
    K.phoneUI(ctx, t, { x: 1420, y: 500, h: 860, glow: .6, rot: .02, screen: 'chat', bubbles: [0, 1, 2, 3].map((i) => ({ side: 'in', u: span(t, t127 - .4 + i * .08, t127 + i * .08), cake: true, draft: dr })), send: sd });
    scrimLabel(ctx, 'READ', 1180, 200, span(t, tRead - .05, tRead + .3) * (1 - span(t, t129, t129 + .3)), { size: 44 });
  }
  const P133 = { id: '1.27', name: 'P1.33', last: '1.29', draw: drafts, out: K.out.pull((t) => { const c = camBf(t), [x, y, ww, hh] = STREET.win.bakery, [a0, b0] = K.camPt(c, x, y), [a1, b1] = K.camPt(c, x + ww, y + hh); return [a0, b0, a1 - a0, b1 - b0]; }, { lead: .15, dur: 1.0 }) };
  // seen from the street through her window: she types alone; somebody walks past, nobody comes in
  const camBf = (t) => ({ z: 1.8 + .06 * sineIO(span(t, tKnow, t131)), x: (960 - 560) * 1.8, y: (540 - 640) * 1.8, fx: 960, fy: 540 });
  function nobody(ctx, t) {
    const c = camBf(t); K.street(ctx, t, { cam: c, win: { bakery: { light: .95 } } });
    ctx.save(); K.applyCam(ctx, c); const [x, y, ww, hh] = STREET.win.bakery; ctx.save(); ctx.beginPath(); ctx.rect(x, y, ww, hh); ctx.clip(); K.folk(ctx, x + 60, y + hh + 50, 150, { t, kind: 'apron', pose: 'phone', glow: .8, back: .2, dir: -1 }); ctx.restore();
    const wk = span(t, tNobody - .9, tNobody + 2.2), px = lerp(1000, 120, wk); if (wk > 0 && wk < 1) K.folk(ctx, px, STREET.gy + 4, 250, { t, kind: 'coat', walk: t * 7, dir: -1, view: 'side', a: smooth(span(wk, 0, .1)) * (1 - smooth(span(wk, .9, 1))) });
    ctx.restore();
    scrimLabel(ctx, 'NOBODY HAS SHOWN HER', 960, 170, span(t, tNobody - .05, tNobody + .4), { size: 44 });
  }
  const P134 = { id: '1.30', name: 'P1.34', pre: (R) => R['1.30'] - (tKnow + .05), draw: nobody,
    out: K.out.pull(() => { const [x, y, sw, sh] = G.segs[3]; return [x, y, sw, sh]; }, { lead: .3, dur: 1.1 }) };

  // ================================================================== P1.35–P1.37 · the few who started (1.31–1.36): the cyan segment becomes the price chart
  const tStarted = w('1.31', 'started'), tJob = w('1.32', 'job'), tDollar = w('1.32', 'dollar'), t2023 = w('1.32', 'twenty twenty-three'), tNowC = w('1.32', 'now'), tDime = w('1.32', 'dime');
  const t133 = r('1.33'), tExpect = w('1.33', 'expect'), tLess = w('1.33', 'less'), t134 = r('1.34'), tLate25 = w('1.34', 'late'), tSpending = w('1.34', 'spending'), tDoubled = w('1.34', 'doubled');
  const t135 = r('1.35'), tMoreJobs = w('1.35', 'more jobs'), t136 = r('1.36'), tOneIn = w('1.36', 'one in five'), t137 = r('1.37');
  const B1 = [560, 200, 200, 560], B2 = [880, 200, 200, 560], BASE = 760;
  // the chart in its own space (1920 wide); camera pans right for the spending part
  function chartWorld(ctx, t) {
    const drop = sineIO(span(t, tDime - .5, tDime + .4)), h2 = lerp(560, 50, drop);
    // the price part (2023 / TODAY) fades out on "spending" (the camera does not push it off the left edge); it is back when the chart shrinks
    const pa = Math.max(1 - smooth(span(t, tSpending - .3, tSpending + .5)), sineIO(span(t, tOneIn - .05, tOneIn + .4)));
    ctx.fillStyle = rgba(INKS, .4); ctx.fillRect(480, BASE, 1780, 2);
    if (pa > 0) { ctx.save(); ctx.globalAlpha *= pa;
      // bar 1 (2023, $1.00) = the cyan segment, grown
      ctx.fillStyle = K.lin(ctx, 0, B1[1], 0, BASE, [[0, CYAN.body], [1, CYAN.deep]]); ctx.beginPath(); ctx.roundRect(B1[0], B1[1], B1[2], B1[3], 10); ctx.fill();
      K.big(ctx, [['$1.00', 0]], B1[0] + 100, B1[1] - 34, 80, span(t, tDollar - .1, tDollar + .35), { align: 'center' });
      K.label(ctx, '2023', B1[0] + 100, BASE + 50, span(t, t2023 - .1, t2023 + .3), { size: 40, align: 'center', col: P.cream });
      // bar 2 (today): drops to a tenth
      const b2u = span(t, tNowC - .2, tNowC + .4); if (b2u > 0) { const hh = 560 * expoOut(b2u) * (h2 / 560); ctx.fillStyle = K.lin(ctx, 0, BASE - hh, 0, BASE, [[0, CYAN.body], [1, CYAN.deep]]); ctx.beginPath(); ctx.roundRect(B2[0], BASE - Math.max(8, hh), B2[2], Math.max(8, hh), 8); ctx.fill();
        K.label(ctx, 'TODAY', B2[0] + 100, BASE + 50, b2u, { size: 40, align: 'center', col: P.cream }); K.big(ctx, [['< $0.10', 1]], B2[0] + 100, BASE - h2 - 40, 72, span(t, tDime - .1, tDime + .4), { align: 'center' }); }
      K.label(ctx, 'ONE JOB HANDED TO A.I.', (B1[0] + B2[0] + B2[2]) / 2, BASE + 140, span(t, tJob - .1, tJob + .3) * (1 - span(t, tExpect - .4, tExpect - .1)), { size: 46, align: 'center', col: P.cream });
      ctx.restore(); }
    // the spending part folds away as the chart shrinks back into the one cyan segment
    const sa = 1 - smooth(span(t, tOneIn - .8, tOneIn - .35)); if (sa <= 0) return; ctx.save(); ctx.globalAlpha *= sa;
    // you would expect them to spend less: a dotted EXPECTED line falls (its label at its start, clear of the bars)
    const eu = span(t, tExpect - .2, tLess + .3); if (eu > 0) { ctx.save(); ctx.strokeStyle = rgba(INKS, .8); ctx.lineWidth = 4; ctx.setLineDash([10, 12]); ctx.beginPath(); ctx.moveTo(1290, 430); ctx.lineTo(lerp(1290, 1900, sineIO(eu)), lerp(430, 720, sineIO(eu))); ctx.stroke(); ctx.restore();
      K.label(ctx, 'EXPECTED', 1290, 390, span(t, tExpect, tExpect + .4), { size: 40, align: 'center', col: INKS }); }
    // the real spending: doubled since late 2025 (gold = a good fact); 2× sits above the NOW bar
    const s1 = span(t, tLate25 - .2, tLate25 + .4), s2 = sineIO(span(t, tDoubled - .35, tDoubled + .35)), split = span(t, t135 - .1, tMoreJobs + .4);
    if (s1 > 0) { ctx.fillStyle = K.lin(ctx, 0, BASE - 200, 0, BASE, [[0, GOLD.lit], [1, GOLD.shade]]); const h1 = 200 * expoOut(s1); ctx.beginPath(); ctx.roundRect(1340, BASE - h1, 190, h1, 8); ctx.fill();
      K.label(ctx, 'LATE 2025', 1435, BASE + 54, s1, { size: 40, align: 'center', col: P.cream });
      K.label(ctx, 'THEIR SPENDING', 1560, 160, span(t, tSpending - .1, tSpending + .3) * (1 - span(t, t135 - .3, t135)), { size: 40, align: 'center', col: GOLD.lit }); }
    const h3 = 200 + 200 * s2;
    if (s2 > 0) { ctx.fillStyle = K.lin(ctx, 0, BASE - h3, 0, BASE, [[0, GOLD.core], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(1580, BASE - h3, 190, h3, 8); ctx.fill();
      K.label(ctx, 'NOW', 1675, BASE + 54, s2, { size: 44, align: 'center', col: P.cream }); ctx.save(); ctx.globalAlpha *= 1 - smooth(span(split, 0, .25)); K.big(ctx, [['2×', 1]], 1675, BASE - h3 - 34, 120, span(t, tDoubled - .1, tDoubled + .35), { align: 'center' }); ctx.restore(); }
    // the cheaper it gets, the more jobs: job tiles grow out of the top of the NOW bar, up and to the right (never over the dashed line)
    if (split > 0) { const n = Math.floor(lerp(8, 84, sineIO(split))), top = BASE - h3 - 8;
      for (let i = 0; i < n; i++) { const row = Math.floor(i / 12), col = i % 12; if (col > 4 + row * 2) continue; const x = 1580 + col * 42, y = top - 30 - row * 34, k = expoOut(clamp((split * 100 - i) / 8));
        if (k <= 0) continue; ctx.fillStyle = rgba(GOLD.lit, .9 * k); ctx.beginPath(); ctx.roundRect(x + (1 - k) * 10, y + (1 - k) * 10, 36 * k, 28 * k, 4); ctx.fill(); }
      K.label(ctx, 'MORE JOBS', 2120, 330, span(t, tMoreJobs - .1, tMoreJobs + .3), { size: 44, align: 'center', col: GOLD.lit }); }
    ctx.restore();
  }
  const camC = (t) => { const c = K.pushCam(t, [[t131, { z: 1, x: 0, y: 0 }], [t133 - .2, { z: 1, x: -20, y: 0 }], [tExpect + .5, { z: .97, x: -130, y: 10 }], [tSpending - .3, { z: .97, x: -150, y: 10 }], [tSpending + .9, { z: 1, x: -730, y: 40 }], [t136 - .1, { z: 1.02, x: -760, y: 40 }]], .6); return { ...c, x: c.x - 4 * (t - t131), fx: 960, fy: 480 }; };
  function fewStarted(ctx, t) {
    K.night(ctx, t, { glow: [960, 480, 1000, .3], stars: 20, seed: 31 });
    const mk = sineIO(span(t, tStarted - .3, tStarted + .7)), back1 = sineIO(span(t, tOneIn - .7, tOneIn + .4)), [sx, sy, sw, sh] = G.segs[0];
    // the ratio bar: in at the start (the street was segment 4), out while the cyan segment grows into bar 1, back at "the one in five"
    const ba = Math.max(1 - mk, back1);
    if (ba > 0) { ctx.save(); ctx.globalAlpha *= ba; K.ratioBar(ctx, ...BAR, t, { fill: 1, outline: .3 }); ctx.restore(); }
    if (mk > 0 && back1 < 1) {
      // the chart (in chart space) is drawn so that bar 1 sits exactly where the cyan segment is (mk 0) → the chart frame (mk 1) → shrunk into
      // the cyan segment again (back1 1): it all fits inside the one in five
      // bar 1 of the chart sits exactly on the cyan segment at kk = 1 (camera neutral then); between, it grows into the chart frame.
      // on the way back the chart is clipped to the shrinking segment rect: everything after fits inside the one in five
      const c = camC(t), kk = Math.max(1 - mk, back1), sc = lerp(1, sw / B1[2], kk), scy = lerp(1, sh / B1[3], kk);
      ctx.save();
      if (back1 > 0) { const q = sineIO(back1); ctx.beginPath(); ctx.roundRect(lerp(0, sx, q), lerp(0, sy, q), lerp(W, sw, q), lerp(H, sh, q), 10 * q); ctx.clip(); }
      ctx.translate(lerp(0, sx - B1[0] * sw / B1[2], kk), lerp(0, sy - B1[1] * sh / B1[3], kk)); ctx.scale(sc, scy);
      K.applyCam(ctx, { z: lerp(c.z, 1, kk), x: lerp(c.x, 0, kk), y: lerp(c.y, 0, kk), fx: 960, fy: 480 });
      chartWorld(ctx, t); ctx.restore(); }
    if (back1 > 0) { ctx.save(); ctx.globalAlpha *= back1; ctx.strokeStyle = rgba(CYAN.core, .9); ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(sx - 4, sy - 4, sw + 8, sh + 8, 12); ctx.stroke(); ctx.restore();
      K.big(ctx, [['only the 1 in 5', 0]], 960, 180, 90, span(t, tOneIn - .1, tOneIn + .4), { align: 'center' }); }
  }
  const P135 = { id: '1.31', name: 'P1.35', draw: fewStarted, out: K.out.cut() };
  const P136 = { id: '1.33', name: 'P1.36', draw: fewStarted, out: K.out.cut() };
  // the four dark segments flood open into water: the sea chart lies behind them
  const P137 = { id: '1.35', name: 'P1.37', draw: fewStarted, out: K.out.fn((ctx, u, dA, dB, t) => { const k = quartIO(u); dA(ctx); ctx.save(); ctx.beginPath();
    for (let i = 1; i < 5; i++) { const [x, y, sw, sh] = G.segs[i], gx = lerp(x, i === 1 ? 0 : x - 40, k), gy = lerp(y, 0, k), gw = lerp(sw, i === 4 ? W - gx : sw + 80 + (i === 1 ? x : 0), k), gh = lerp(sh, H, k); ctx.rect(gx, gy, gw, gh); }
    ctx.clip(); dB(ctx); ctx.restore(); }, { lead: .3, dur: 1.0 }) };

  // ================================================================== P1.38 · the water is empty for one reason (1.37–1.38): NOT ARRIVED YET
  const tEmpty2 = w('1.37', 'empty'), tArrived = w('1.38', 'arrived'), tNob38 = w('1.38', 'nobody'), t139 = r('1.39');
  // round 2: on "the water is empty" the harbor slides into the left third and the camera pans right onto the open water: EMPTY big over it,
  // only depth soundings under it, no boat; on "nobody" it swings back over the harbor, where the moored boats split into FOUR groups
  const camH = (t) => { const k = sineIO(span(t, t137 - .3, t139)); return { z: lerp(1.58, 1.42, k), x: 960 - 470 + 40 * k, y: 540 - 760 - 30 * k, fx: 470, fy: 760 }; };
  const camE = (t) => { const h = camH(t), o = sineIO(span(t, t137 - .1, tEmpty2 + .3)) * (1 - sineIO(span(t, tNob38 - .35, tNob38 + .55))), sea = { z: 1.15, x: 960 - 1150 - 14 * (t - t137), y: 540 - 640, fx: 1150, fy: 640 };
    const H0 = K.camPt(h, 0, 0), S0 = K.camPt(sea, 0, 0), z = lerp(h.z, sea.z, o), ox = lerp(H0[0], S0[0], o), oy = lerp(H0[1], S0[1], o);
    return { z, x: ox, y: oy, fx: 0, fy: 0 }; };   // the world origin's screen point and the zoom are blended (a straight pan, no swing through)
  const SOUND = Array.from({ length: 16 }, (_, i) => { const a = Math.sin(i * 91.7) * 43758.5, b = Math.sin(i * 12.9) * 9631.3; return [1000 + 640 * (a - Math.floor(a)), 600 + 260 * (b - Math.floor(b)), 9 + ((i * 7) % 23)]; });
  function notArrived(ctx, t) {
    const eu = span(t, tEmpty2 - .2, tEmpty2 + .5), au = span(t, tArrived - .15, tArrived + 1.0), c = camE(t), out = span(t, tNob38 - .4, tNob38);
    nightChart(ctx, t, { cam: c, glow: [1250, 600, 640, eu * (1 - out)], groups: au });
    // the soundings of the empty water light up one after another (cream, readable): depth figures, nothing else
    ctx.save(); K.applyCam(ctx, c); SOUND.forEach(([x, y, n], i) => { const k = span(t, tEmpty2 - .1 + i * .04, tEmpty2 + .3 + i * .04) * (1 - out); if (k <= 0) return;
      K.T(ctx, String(n), x, y, { size: 30, col: rgba(P.cream, .55 * k), align: 'center' }); }); ctx.restore();
    const [ex, ey] = K.camPt(c, 1300, 520);
    scrimLabel(ctx, 'EMPTY', clamp(ex, 300, 1620), clamp(ey, 140, 900), eu * (1 - out), { size: 84, col: GOLD.lit });
    scrimLabel(ctx, 'NOT ARRIVED YET', 960, 120, span(t, tArrived - .1, tArrived + .35), { size: 56, col: GOLD.lit });
    scrimLabel(ctx, 'STILL IN THE HARBOR', 960, 1030, span(t, tArrived + .4, tArrived + .8), { size: 48 });
  }
  const P138 = { id: '1.37', name: 'P1.38', draw: notArrived, out: K.out.portal((t) => { const c = camE(t), [a0, b0] = K.camPt(c, NC.piers[0] - 48, 700), [a1, b1] = K.camPt(c, NC.piers[0] + 48, 1000); return [a0, b0, a1 - a0, b1 - b0]; }, { lead: .3, dur: 1.1 }) };

  // ================================================================== P1.39–P1.40 · your street again (1.39–1.44): the ones you know · they start · somebody shows them · you, one step ahead
  const tKnowYou = w('1.39', 'know'), tSooner = w('1.40', 'sooner'), tStart = w('1.40', 'start'), t141 = r('1.41'), tPaid = w('1.41', 'paid'), tShow = w('1.41', 'show'), tDoIt = w('1.41', 'do it'), t142 = r('1.42');
  const tCould = w('1.42', 'could be you'), tYouB = w('1.42', 'you.'), t143 = r('1.43'), tExpert = w('1.43', 'expert'), t144 = r('1.44'), tStep = w('1.44', 'step'), t145 = r('1.45');
  const PEOPLE = [[600, 'apron'], [1170, 'overall'], [1290, 'suit']];
  const helperX = (t) => { const a = span(t, t141 - .4, tShow - .2), b = span(t, tShow + .3, tDoIt - .2), c = span(t, tCould - .2, t143 + .2); return lerp(lerp(lerp(-80, 500, sineIO(a)), 1060, sineIO(b)), 1080, sineIO(c)); };
  const camP = (t) => { const c = K.pushCam(t, [[t139, { z: 1.0, x: 0, y: 0 }], [t141, { z: 1.0, x: 0, y: 0 }], [tDoIt - .3, { z: 1.02, x: -10, y: 0 }], [tDoIt + .9, { z: 1.3, x: (960 - 1060) * 1.3, y: (560 - 640) * 1.3 }], [tCould - .2, { z: 1.33, x: (960 - 1080) * 1.33, y: (560 - 640) * 1.33 }], [t143 + .4, { z: 1.9, x: (960 - 1110) * 1.9, y: (560 - 700) * 1.9 }], [t145, { z: 2.0, x: (960 - 1125) * 2, y: (560 - 700) * 2 }]]);
    return { ...c, x: c.x - 6 * (t - t139), fx: 960, fy: 560 }; };
  function people(ctx, t) {
    const c = camP(t), sp = (i) => span(t, tSooner + .2 + i * .35, tSooner + .6 + i * .35);
    K.street(ctx, t, { cam: c, win: { bakery: { light: .9, cyanSpark: sp(0) }, van: { cyanSpark: sp(1) }, office: { light: .85, cyanSpark: sp(2) }, pharmacy: { light: .55, cyanSpark: sp(3) } } });
    ctx.save(); K.applyCam(ctx, c); const gy = STREET.gy + 4;
    PEOPLE.forEach(([x, kind], i) => { const u = span(t, tKnowYou - .3 + i * .1, tKnowYou + .3 + i * .1); if (u <= 0) return; K.folk(ctx, x, gy, 210, { t, kind, a: smooth(u), back: 0, rim: mixHex('#c8d6ff', GOLD.lit, .5), pose: sp(i) > 0 ? 'phone' : undefined, glow: sp(i), screen: 'cyan', dir: i === 0 ? 1 : -1 }); });
    // the helper: walks door to door; becomes you (the yellow coat) on "could be you"
    const hx = helperX(t), moving = Math.abs(helperX(t + .05) - hx) > .6, yk = span(t, tCould - .25, tCould + .35);
    if (t > t141 - .4) { const o = { t, view: moving ? 'side' : undefined, walk: moving ? t * 6 : undefined, dir: 1 };
      if (yk < 1) K.folk(ctx, hx, gy, 210, { ...o, kind: 'hoodie', a: 1 - yk, back: 0, rim: mixHex('#c8d6ff', GOLD.lit, .55) }); if (yk > 0) K.you(ctx, hx, gy, 210, { ...o, a: yk });
      const sl = span(t, tPaid - .1, tPaid + .5) * (1 - span(t, tShow, tShow + .3)); if (sl > 0) K.slips(ctx, hx - 50, gy - 260, 1, sl, { w: 100, text: ['PAID'] }); }
    K.tag(ctx, 'SHOW HOW', 520, 460, span(t, tShow - .05, tShow + .3) * (1 - span(t, tDoIt + .2, tDoIt + .6)), { size: 40, col: '#3a4a8e' });
    K.tag(ctx, 'DO IT FOR THEM', 1060, 470, span(t, tDoIt - .05, tDoIt + .3) * (1 - span(t, tCould - .6, tCould - .2)), { size: 36, col: '#3a4a8e' });
    // you don't need to be an expert: the EXPERT badge over you is struck and falls · one step ahead: a gold step between your feet and the plumber's
    const eb = span(t, t143, t143 + .3), es = span(t, tExpert - .05, tExpert + .3), ef = expoIn(span(t, tExpert + .4, tExpert + 1.1));
    if (eb > 0 && ef < 1) { ctx.save(); ctx.translate(0, 300 * ef); ctx.globalAlpha *= 1 - ef; K.tag(ctx, 'EXPERT', hx, gy - 280, eb, { size: 40, col: '#3a4a8e' }); K.strike(ctx, hx - 100, gy - 292, 200, es, { lw: 8 }); ctx.restore(); }
    const st = span(t, tStep - .15, tStep + .35); if (st > 0) { const x0 = 1170 + 26, x1 = hx; ctx.fillStyle = rgba(GOLD.lit, .9 * st); ctx.fillRect(x0, gy + 6, (x1 - x0) * sineIO(st), 5); halo(ctx, x1, gy + 8, 40, .5 * st, GOLD.base, GOLD.lit);
      K.label(ctx, 'ONE STEP', (x0 + x1) / 2, gy + 50, st, { size: 44, align: 'center', col: GOLD.lit }); }
    ctx.restore();
    scrimLabel(ctx, 'THE ONES YOU KNOW', 960, 160, span(t, tKnowYou - .05, tKnowYou + .35) * (1 - span(t, tSooner - .2, tSooner + .1)), { size: 44 });
    scrimLabel(ctx, 'SOONER OR LATER', 960, 160, span(t, tSooner - .05, tSooner + .35) * (1 - span(t, t141 - .2, t141 + .1)), { size: 44, col: CYAN.body });
    scrimLabel(ctx, 'THAT SOMEBODY COULD BE YOU', 960, 160, span(t, tCould - .05, tCould + .4) * (1 - span(t, t143 - .5, t143 - .1)), { size: 44, col: GOLD.lit });
  }
  // the helper moves forward one step on "step" (the camera holds on the two)
  const P139 = { id: '1.39', name: 'P1.39', draw: people, out: K.out.cut() };
  // round 2 (1.44 → 1.45): no squash. Your yellow coat becomes your boat: the figure shrinks and flies as a hull into the harbor, while the sea
  // chart opens in a circle out of the figure (gold edge); it lands exactly on the boat of P1.41 (which shows from the landing on)
  const YLAND = .95;
  const youToBoat = K.out.fn((ctx, u, dA, dB, t) => {
    const c = camP(t), hx = helperX(t), gy = STREET.gy + 4, [fx, fy, fz] = K.camPt(c, hx, gy), fh = 210 * fz, cx = fx, cy = fy - fh * .5;
    dA(ctx);
    const R = 2300 * (.14 * smooth(span(u, 0, .18)) + .86 * quartIO(span(u, .12, 1)));
    if (R > 0) { ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip(); dB(ctx); ctx.restore();
      ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .7 * (1 - u)); ctx.lineWidth = 4; ctx.shadowColor = rgba(GOLD.base, .9); ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke(); ctx.restore(); }
    // the flight: figure (shrinking) → hull (growing), along an arc
    const cg = camG(t, 0), [b0x, b0y] = youPath(0), [b1x, b1y] = youPath(.02), [bx, by, bz] = K.camPt(cg, b0x, b0y), ang = Math.atan2(b1y - b0y, b1x - b0x);
    const f = sineIO(span(u, .1, YLAND)), x = lerp(cx, bx, f), y = lerp(cy, by, f) - 220 * Math.sin(Math.PI * f);
    const sh = 1 - smooth(span(f, 0, .55)); if (sh > 0) { const h = fh * lerp(.25, 1, sh); K.you(ctx, x, y + h * .5, h, { t, a: clamp(sh * 3), look: .2 }); }
    const gb = smooth(span(f, .3, .8)); if (gb > 0) { halo(ctx, x, y, 90 * bz, .5 * Math.sin(Math.PI * clamp(f)), AMBER.shade, AMBER.base);
      topBoat(ctx, x, y, 1.9 * bz * lerp(.4, 1, gb), lerp(-Math.PI / 2, ang, smooth(span(f, .3, 1))), { col: '#f2b632', a: gb, glow: 1, wake: 0, wakeCol: GOLD.lit }); }
  }, { lead: .4, dur: 1.0 });
  const P140 = { id: '1.41', name: 'P1.40', draw: people, out: youToBoat };

  // ================================================================== P1.41 · the gate is open (1.45) · a year's head start, gone in a day (1.46) · MID-ROLL 1
  const tEasiest = w('1.45', 'easiest'), tGetIn = w('1.45', 'get in'), tTeam2 = w('1.46', 'team'), tHeadS = w('1.46', 'head start'), tVanish = w('1.46', 'vanish'), tSingle = w('1.46', 'single'), tQ = e('1.46');
  // the harbor mouth, close: on "easiest" the two gate arms swing open, your boat (amber) rows out of the harbor through the mouth onto the
  // open water (≥ 60 px long), the camera follows it a little; then the podcast team's year bar and the 1 DAY sweep (MID-ROLL 1 after)
  const youPath = (u) => { const k = sineIO(u), x = lerp(lerp(470, 700, k), lerp(700, 1250, k), k), y = lerp(lerp(860, 690, k), lerp(690, 400, k), k); return [x, y]; };
  const camG = (t, bo) => { const [bx, by] = youPath(bo); const k = sineIO(span(t, t145, tTeam2)); return { z: 1.5 - .12 * k, x: 960 - lerp(700, bx, .45) - 4 * (t - t145), y: 540 - lerp(690, by, .45), fx: lerp(700, bx, .45), fy: lerp(690, by, .45) }; };
  function gate(ctx, t) {
    const bu = span(t, tTeam2 - .3, tTeam2 + .5), bo = span(t, tEasiest - .1, tGetIn + 2.6), [yx, yy] = youPath(bo), [nx, ny] = youPath(Math.min(1, bo + .02));
    nightChart(ctx, t, { gate: span(t, tEasiest - .4, tEasiest + .7), cam: camG(t, bo), glow: [1150, 420, 620, .5 + .5 * span(t, tEasiest, tEasiest + 1)], you: { x: yx, y: yy, ang: Math.atan2(ny - yy, nx - yx), s: 1.9, wake: span(bo, 0, .15), trail: 200, a: t < t145 - .4 + YLAND ? 0 : 1 } });
    ctx.fillStyle = rgba(P.night0, .42 * bu); ctx.fillRect(0, 0, W, H);
    scrimLabel(ctx, 'THE EASIEST TIME TO GET IN', 960, 170, span(t, tEasiest - .05, tEasiest + .4) * (1 - span(t, tTeam2 - .3, tTeam2)), { size: 44, col: GOLD.lit });
    // round 2 (1.46): the team's year as a wide band (66 % of the frame, 40 px, twelve month ticks), A.I. PODCASTS on it at the left,
    // ~1 YEAR HEAD START under it; a slow push z 1.0 → 1.2; on "single day" the dark 1 DAY wiper runs in from the right over the whole band and
    // the band breaks into dust behind it. Only the thin line at y 540 stays (P2.01 opens on it after the hard cut)
    if (bu > 0) { const x0 = 330, x1 = 1590, y = 540, bh = 40, ts0 = tSingle - .45, ts1 = tQ + .05, sw = sineIO(span(t, ts0, ts1)), xs = lerp(x1 + 60, x0 - 60, sw), slide = expoOut(bu), dx = -1100 * (1 - slide);
      const z = 1 + .2 * sineIO(span(t, tTeam2, tQ));
      ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960 + dx, -540);
      ctx.fillStyle = rgba(INKS, .6); ctx.fillRect(-400, y - 1, W + 1700, 2);
      const bx1 = Math.min(x1, xs);
      if (bx1 > x0) { ctx.save(); ctx.shadowColor = rgba(GOLD.base, .6); ctx.shadowBlur = 30; ctx.fillStyle = K.lin(ctx, x0, 0, x1, 0, [[0, GOLD.base], [1, GOLD.lit]]); ctx.beginPath(); ctx.roundRect(x0, y - bh / 2, bx1 - x0, bh, 10); ctx.fill(); ctx.restore();
        ctx.fillStyle = rgba(GOLD.deep, .55); for (let i = 1; i < 12; i++) { const mx = x0 + (x1 - x0) * i / 12; if (mx < bx1) ctx.fillRect(mx - 1.5, y - bh / 2 + 6, 3, bh - 12); }
        if (xs >= x1) halo(ctx, x1, y, 90, .45, GOLD.base, GOLD.lit); }
      // the team's lamp at the band's start: on while the band lives, out when the wiper reaches it
      const lamp = 1 - span(sw, .85, 1); halo(ctx, x0, y, 70, .6 * lamp, GOLD.base, GOLD.core); ctx.fillStyle = mixHex(STEEL.shade, GOLD.core, lamp); ctx.beginPath(); ctx.arc(x0, y, 14, 0, TAU); ctx.fill();
      const la = span(t, tTeam2 - .05, tTeam2 + .4) * (1 - span(sw, .55, .9));
      K.label(ctx, 'A.I. PODCASTS', x0, y - 52, la, { size: 52, align: 'left', col: P.cream });
      K.label(ctx, '~1 YEAR HEAD START', (x0 + x1) / 2, y + 96, span(t, tHeadS - .1, tHeadS + .3) * (1 - span(sw, .2, .5)), { size: 56, align: 'center', col: GOLD.lit });
      // dust: each grain leaves the band as the wiper passes its x, drifts right and up, fades
      if (sw > 0) for (let i = 0; i < 220; i++) { const h1 = Math.sin(i * 78.233) * 43758.5 % 1, h2 = Math.sin(i * 12.989) * 24634.6 % 1, px = x0 + (x1 - x0) * Math.abs(h1), py = y + (Math.abs(h2) - .5) * bh;
        const fi = (x1 + 60 - px) / (x1 - x0 + 120), age = (sw - fi) * (ts1 - ts0) * 1.4; if (age <= 0 || age > 1.1) continue;
        const k = age / 1.1; ctx.fillStyle = rgba(i % 3 ? GOLD.lit : GOLD.base, .9 * (1 - k)); ctx.beginPath(); ctx.arc(px + 140 * age + 30 * Math.sin(i + age * 3), py - (40 + 90 * Math.abs(h2)) * age + 30 * age * age, (2.5 + 2 * Math.abs(h1)) * (1 - .5 * k), 0, TAU); ctx.fill(); }
      // the dark 1 DAY wiper (as at H.20): a night panel trailing to the right, a steel edge, 1 DAY big over it
      if (sw > 0 && sw < 1) { ctx.fillStyle = K.lin(ctx, xs, 0, xs + 320, 0, [[0, rgba(P.night0, .9)], [1, rgba(P.night0, 0)]]); ctx.fillRect(xs, -600, 320, H + 1200);
        ctx.strokeStyle = rgba(STEEL.lit, .95); ctx.lineWidth = 4; ctx.shadowColor = rgba(STEEL.lit, .8); ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(xs, y - 170); ctx.lineTo(xs, y + 150); ctx.stroke(); ctx.shadowBlur = 0;
        K.label(ctx, '1 DAY', Math.max(xs, 430), y - 196, clamp(sw * 8) * (1 - span(sw, .92, 1)), { size: 80, align: 'center', col: STEEL.lit }); }
      ctx.restore(); }
  }
  const P141 = { id: '1.45', name: 'P1.41', draw: gate, out: K.out.cut() };   // MID-ROLL 1: hard cut after the question (P2.01 opens on the axis at y 540)

  // calm holds need a continuous camera (MOTION §14a): every shot gets a slow linear push + truck on top of its own camera, enveloped to 0 at
  // both ends so carrier rects of the transitions stay exact (the envelope itself keeps the speed from ever reaching zero)
  const breathe = (S) => { const d0 = S.draw; S.draw = (ctx, t, h) => { const a = h.a, b = h.b, env = span(t, a - .2, a + 1.2) * (1 - span(t, b - 1.4, b + .1)), q = t - a;
    if (env <= 0) return d0(ctx, t, h); const z = 1 + env * Math.min(.07, .0055 * q), x = env * Math.min(48, 4.5 * q) * (S.i0 % 2 ? 1 : -1), y = -env * Math.min(20, 1.8 * q);
    ctx.save(); ctx.translate(960 + x, 540 + y); ctx.scale(z, z); ctx.translate(-960, -540); d0(ctx, t, h); ctx.restore(); }; return S; };
  const ALL = [P101, P102, P103, P104, P105, P106, P107, P108, P109, P110, P111, P112, P113, P114, P115, P116, P117, P118, P119, P120, P121, P122, P123,
    P124, P125, P126, P127, P128, P129, P130, P131, P132, P133, P134, P135, P136, P137, P138, P139, P140, P141];
  ALL.forEach((S, i) => { S.i0 = i; if (S.name !== 'P1.01' && S.name !== 'P1.28') breathe(S); });
  return ALL;
}
