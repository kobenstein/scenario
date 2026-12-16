// Film 98 · c10 · B3 · rows 6.01 – END (the fork returns · the kernsatz on the board · subscribe · the making desk · 2050: the same box).
// S1 6.01 it opens on c09's last picture (edgeFrame: the wall and the gold rule of the list's paper edge, pixel-matched cut). The rule forks:
//      the hook's fork returns once (the cyan source, capsules, the upper lane to the houses WHO CAN PAY, YOU at the lower lane).
//      6.02 the source steps aside: NOT UP TO A.I. · 6.03 the lanes straighten into the year strip, the gold stem drops onto the poorest
//      lane and grows to 8 years: SCIENCE DIDN'T SET IT · 6.04 three people rise at the bar's end: People did. · 6.05 the bar lifts and
//      becomes the gold header of the ARRIVALS board, the board unrolls, A CURE IS A DISCOVERY. flaps in word by word · 6.06 A CURE FOR
//      EVERYONE IS A DECISION. (DECISION gold). out: pull, the board shrinks into one lit window of your town.
// S2 6.07 your town (left) and Kisumu (right) at night; a cyan disc rises between them (the arrival), its light turns warm and the windows
//      light in both towns (Goes well for everybody. · YOUR TOWN · KISUMU) · 6.08 one window in each town glows brighter (Want that too?)
//      · 6.09 a spark leaves each window, they meet between the towns: a light, SUBSCRIBE. out: iris out of that light.
// S3 6.10 the making desk: a lamp, a sketchbook with this film's frames, a drawing draws itself (How films like this are made?) · 6.11 the
//      pages turn, 'Soon' writes itself · 6.12 a small note is pinned on the page: Waitlist · IN THE PINNED COMMENT. out: portal into the
//      lamp's bulb, whose light is the capsule moon.
// S4 6.13 the leitbild B (capsule moon over both towns); the camera pulls back from the moon, 2026 rolls to 2050 and flies into the tag
//      6.14 a panel opens out of a window of your town: at your pharmacy counter the box slides to you, your yellow sleeve takes it
//      6.15 a panel opens out of a window in Kisumu: an afternoon street, Akinyi opens the same box for a child; both boxes open, mirrored
//      6.16 a gold line joins the two boxes: SAME MEDICINE · 6.17 the panels close back into their windows, the line stays between the
//      towns, ZERO YEARS APART flaps in on a small board · END 15 s: the same picture breathes (slow push), thirds free, nothing new starts.
// Every time comes from the words of audio/timing.json (Tm.G / spoken()); no seconds are written here.
import * as K from '../lib/f98_kit.mjs';
import { ease, sayLine, wall, edgeFrame, glintB3, EDGE, listExit, zoomAt, landIn, spoken, flapRow, twoTowns, heroWin, heroHouse, TWO, kisumuStreet, sketchbook, pinNote, rollYear } from '../lib/f98_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, caps, big, drift, halo, lin, rad, GOLD, CYAN, INK, STEEL, CAPS, PAPER, NIGHT, AMBER, SUN } = K;

export default async function c10(Tm, R) {
  const G = (ph, from, nth = 0) => Tm.G(ph, nth, from), r = (id) => R[id], X = listExit(Tm, R), up = (ws) => ws.map(([w, tw]) => [w.toUpperCase(), tw]);
  // ================================================================ S1: the fork → the year strip → the board
  const a1 = r('6.01'), a2 = r('6.02'), a3 = r('6.03'), a4 = r('6.04'), a5 = r('6.05'), a6 = r('6.06'), a7 = r('6.07');
  const tWill = G('will the', a1), tThe = G('the cures', a1), tCures = G('cures', a1), tReach = G('reach', a1), tYou = G('you or', a1), tOr = G('or only', a1), tPay = G('pay', a1);
  const tIsnt = G('isnt up', a2), tEight = G('eight years', a3), tDid = G('did', a4);
  const ROW1 = up(spoken(Tm, a5 - .05, 'A cure is a discovery.')), ROW2 = up(spoken(Tm, a6 - .05, 'A cure for everyone is a decision.')).map(([w, tw]) => [w, tw, w.startsWith('DECISION')]);
  const tDec = ROW2[ROW2.length - 1][1];
  const LN = { y1: 430, y2: 640, x0: 300, xf: 860, xe: 2050 }, XY = (v) => lerp(520, 1760, v / 10);
  const BX = 260, BW = 1400, BY = 372, HEAD = 66, RY1 = BY + HEAD + 40, RY2 = RY1 + 52 + 34, BB = RY2 + 52 + 40, SZ = 44;
  const fkA = X.cut + .02, fkB = a1 + .75;
  const fkAt = (t) => ease(t, fkA, fkB), stAt = (t) => ease(t, a3 - .45, a3 + .55), goneAt = (t) => quartIO(span(t, a5 - .25, a5 + .45));
  const laneY = (x, lane, fk, st) => { const ly = lane ? LN.y2 : LN.y1, q = (x - LN.xf) / (LN.xe - LN.xf), fy = x <= LN.xf ? 535 : lerp(535, ly, sineIO(clamp(q * 2.2)) * fk); return lerp(fy, ly, st); };
  const cam1 = (t) => 1 + .03 * ease(t, a5 - .2, a7 + .4);

  function d1(ctx, t) {
    if (t <= fkA) { edgeFrame(ctx, t, X.cut); return; }   // the cut: exactly c09's last picture
    wall(ctx, t);
    const fk = fkAt(t), st = stAt(t), gone = goneAt(t), dk = ease(t, X.cut, X.cut + 1.5);
    ctx.save(); ctx.translate(drift(t, 5, 1) * dk, drift(t, 3, 4) * dk); zoomAt(ctx, cam1(t), 960, 450);
    // ---- the lanes (gold rule → the hook's thin lanes → the year strip → pulled away right when the board comes)
    const xe = lerp(EDGE.x1, LN.xe, fk), xs = lerp(lerp(LN.xf, -40, st), W + 80, gone);
    if (xs < xe) for (const lane of [0, 1]) { ctx.strokeStyle = rgba(mixHex(GOLD.lit, INK.sub, fk), lerp(1, .35, fk)); ctx.lineWidth = lerp(5, 2, fk); ctx.beginPath(); for (let x = xs; x <= xe + 9; x += 10) { const xx = Math.min(x, xe), y = laneY(xx, lane, fk, st); x === xs ? ctx.moveTo(xx, y) : ctx.lineTo(xx, y); } ctx.stroke(); }
    caps(ctx, 'RICH COUNTRIES', 110, LN.y1 - 26, st * (1 - gone), { size: 26, col: P.cream, spacing: .22 });
    caps(ctx, 'POOREST COUNTRIES', 110, LN.y2 - 26, st * (1 - gone), { size: 26, col: P.cream, spacing: .22 });
    // ---- the houses that can pay (rise out of the upper lane, light on "pay") and you (rise at the lower lane); both sink at 6.03
    const sink = quartIO(span(t, a3 - .5, a3 + .1)), hu = span(t, tPay - .3, tPay + .3);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, LN.y1 - 2); ctx.clip();
    for (let i = 0; i < 5; i++) { const hk = expoOut(span(t, tOr - .1 + i * .06, tOr + .5 + i * .06)) * (1 - sink); if (hk <= 0) continue; const hx = 1500 + i * 70, hh = 90 + (i * 37) % 60, dy = (1 - hk) * (hh + 10);
      ctx.fillStyle = mixHex(P.night1, P.ind1, .5); ctx.fillRect(hx, LN.y1 - 2 - hh + dy, 60, hh);
      for (let j = 0; j < 3; j++) { ctx.fillStyle = rgba(CAPS.hot, .2 + .7 * hu * ((i + j) % 3 ? 1 : .4)); ctx.fillRect(hx + 12 + (j % 2) * 22, LN.y1 - 2 - hh + 18 + Math.floor(j / 2) * 34 + dy, 14, 18); } }
    ctx.restore();
    caps(ctx, 'WHO CAN PAY', 1640, LN.y1 + 44, span(t, tPay - .1, tPay + .3) * (1 - sink), { size: 22, col: GOLD.lit, align: 'center', spacing: .24 });
    const yk = expoOut(span(t, tReach - .15, tReach + .45)) * (1 - sink); if (yk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 752); ctx.clip(); K.you(ctx, 1640, 750 + (1 - yk) * 130, 120, { look: -.3 + .1 * Math.sin(t * .6) }); ctx.restore(); }
    caps(ctx, 'YOU', 1640, 792, span(t, tYou - .1, tYou + .3) * (1 - sink), { size: 22, col: GOLD.lit, align: 'center', spacing: .3 });
    // ---- the cures: capsules leave the source and mostly take the upper lane (78 %), slower on the lower one; they stop when it steps aside
    const e0 = tCures - .35, e1 = tIsnt - .1, rr = K.prng(77); let tt = e0, n = 0;
    while (tt < Math.min(t, e1) && n < 60) { const lane = rr() < .78 ? 0 : 1, v = .32 - lane * .12, age = t - tt, p = age * v;
      if (p <= 1) { const x = p < .3 ? lerp(LN.x0, LN.xf, p / .3) : lerp(LN.xf, LN.xe, (p - .3) / .7), y = laneY(x, lane, 1, st); if (x > xs) K.capsule(ctx, x, y, 40, -.2 + .3 * Math.sin(tt * 3), t, { glow: .35, a: clamp(age * 4) * (lane ? .75 : 1) }); }
      tt += 1 / 2.4; n++; }
    // ---- the gold stem: the rule's left part → drops onto the poorest lane, grows to 8 years → lifts and becomes the board's gold header
    const eg = expoOut(span(t, tEight - .3, tEight + .5)), lu = quartIO(span(t, a5 - .3, a5 + .4));
    let sx0 = lerp(LN.x0, XY(0), st), sx1 = lerp(lerp(lerp(EDGE.x1, LN.xf, fk), XY(3), st), XY(8), eg), sy = lerp(535, LN.y2, st), th = 5 + st;
    sx0 = lerp(sx0, BX, lu); sx1 = lerp(sx1, BX + BW, lu); sy = lerp(sy, BY + HEAD / 2, lu); th = lerp(th, HEAD, lu);
    // the board's body unrolls down from the header (6.05)
    const pu = expoOut(span(t, a5 + .1, a5 + .7)), bh = (BB - BY - HEAD) * pu;
    if (pu > 0) { ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(BX + 12, BY + 16, BW, HEAD + bh, 14); ctx.fill();
      ctx.fillStyle = lin(ctx, 0, BY, 0, BB, [[0, '#18225a'], [1, '#0c1338']]); ctx.beginPath(); ctx.roundRect(BX, BY, BW, HEAD + bh, 14); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.rect(BX, BY + HEAD, BW, bh); ctx.clip();
      const r2 = flapRow(ctx, t, ROW2, 960, RY2, SZ, { align: 'center', seed: 5 });
      flapRow(ctx, t, ROW1, r2.x, RY1, SZ, { seed: 1 });
      const bl = Math.sin(Math.PI * span(t, tDec + .1, tDec + 2.6)); if (bl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; halo(ctx, r2.at(25) + 4 * SZ * .8, RY2 + 26, 330, .2 * bl, GOLD.lit, GOLD.core); ctx.restore(); }
      ctx.restore();
      ctx.strokeStyle = rgba(GOLD.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(BX, BY, BW, HEAD + bh, 14); ctx.stroke(); }
    if (sx1 > sx0) {
      const hl = lerp(lerp(820, 580, fk), (sx0 + sx1) / 2, Math.max(st, lu)), hr = lerp(lerp(520, 280, fk), clamp((sx1 - sx0) * .5, 40, 520), Math.max(st, lu));
      halo(ctx, hl, sy, hr * (1 - .5 * lu), (.22 + .04 * Math.sin(t * 1.3)) * (1 - lu * .6), rgba(GOLD.lit, 1), GOLD.core);
      if (lu <= 0) { ctx.fillStyle = lin(ctx, 0, sy - 3, 0, sy + 3, [[0, GOLD.core], [1, GOLD.base]]); ctx.fillRect(sx0, sy - th / 2, sx1 - sx0, th); }
      else { ctx.fillStyle = lin(ctx, sx0, 0, sx1, 0, [[0, mixHex(GOLD.core, GOLD.base, lu)], [1, mixHex(GOLD.base, GOLD.shade, lu)]]); ctx.beginPath(); ctx.roundRect(sx0, sy - th / 2, sx1 - sx0, th, [14 * lu, 14 * lu, 0, 0]); ctx.fill();
        K.T(ctx, 'ARRIVALS · NEW MEDICINES', BX + SZ * .6, BY + HEAD * .66, { size: SZ * .58, weight: 700, col: '#1b1a3a', spacing: .18, a: span(lu, .75, 1) }); }
      if (lu < 1) glintB3(ctx, t, sx0, sx1, sy, X.cut, 1 - lu);   // the rule's running light (as edgeLine), on top of the rule
    }
    caps(ctx, "SCIENCE DIDN'T SET IT", XY(4), 548, span(t, a3 - .05, a3 + .4) * (1 - span(t, a5 - .45, a5 - .15)), { size: 36, col: P.cream, align: 'center', spacing: .2 });
    big(ctx, [['8 years', .95]], XY(4), 745, 96, span(t, tEight - .1, tEight + .35) * (1 - span(t, a5 - .45, a5 - .1)), { align: 'center' });
    K.source(ctx, "TODAY'S WAIT FOR A VITAL NEW MEDICINE · WOUTERS & KUHA, HEALTH AFFAIRS 2024", span(t, tEight, tEight + .5) * (1 - span(t, a5 - .45, a5 - .1)));
    // ---- the people who did it: three indigo figures rise at the bar's end (6.04)
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, LN.y2 + 1); ctx.clip();
    [[1572, 150, 'hold'], [1660, 168, 'stand'], [1742, 142, 'stand']].forEach(([px, ph, pose], i) => { const pk = expoOut(span(t, a4 - .2 + i * .07, a4 + .4 + i * .07)) * (1 - quartIO(span(t, a5 - .35 + i * .04, a5 + .05 + i * .04))); if (pk <= 0) return;
      K.person(ctx, px, LN.y2 + (1 - pk) * (ph + 10), ph, { pose, dir: -1, look: .05 + .05 * Math.sin(t * .8 + i), light: 1, back: .5, long: i === 1 }); });
    ctx.restore();
    sayLine(ctx, t, [['People', a4], ['did.', tDid, .95]], 1660, 392, 80, { align: 'center', out: 1 - span(t, a5 - .3, a5 - .02) });
    ctx.restore();
    // ---- screen space: the source disc and the question
    const mk = expoOut(span(t, fkA, fkA + .7)), ak = quartIO(span(t, tIsnt - .3, tIsnt + .5)), ex = expoIn(span(t, a5 - .45, a5 + .15));
    const mx = lerp(lerp(LN.x0, 220, mk), 190, ak) - 360 * ex, my = lerp(535, 252, ak) - Math.sin(Math.PI * ak) * 40, mr = lerp(76, 56, ak) * mk;
    if (mr > 1) K.machine(ctx, mx, my, mr, t, { think: .5 * span(t, tCures - .4, tCures + .4) * (1 - ak) });
    caps(ctx, 'NOT UP TO A.I.', mx + mr + 30, my + 14, span(t, tIsnt, tIsnt + .45) * (1 - span(t, a3 + .9, a3 + 1.3)), { size: 40, col: CYAN.core, spacing: .18 });
    const qo = 1 - span(t, tIsnt - .35, tIsnt + .05);
    sayLine(ctx, t, [['Will', tWill], ['the', tThe], ['cures', tCures], ['reach', tReach], ['you?', tYou, .95]], 960, 170, 78, { align: 'center', out: qo });
    caps(ctx, 'OR ONLY THE PEOPLE WHO CAN PAY?', 960, 236, span(t, tOr - .1, tOr + .4) * qo, { size: 26, col: P.cream, align: 'center', spacing: .22 });
  }

  // ================================================================ S2: two towns at night · subscribe
  const a8 = r('6.08'), a9 = r('6.09'), a10 = r('6.10');
  const tArr = G('arrival', a7), tSuper = G('superintelligence', a7), tGoes = G('goes well', a7), tWell = G('well for', a7), tFor = G('for everybody', a7), tEvery = G('everybody', a7), tTown = G('your town', a7), tKis = G('Kisumu', a7);
  const tThat = G('that too', a8), tToo = G('too', a8), tSub = G('subscribe', a9);
  const LIGHT = [960, 468];
  const cam2 = (t) => ({ x: drift(t, 10, 2), y: drift(t, 5, 6), z: 1.06 - .06 * ease(t, a7 - .3, a10), fx: 960, fy: 640 });
  function d2(ctx, t) {
    const c = cam2(t), warm = ease(t, tGoes - .2, tGoes + .6), lit = .16 + .74 * ease(t, tGoes - .1, tEvery + .9), hg = ease(t, a8 - .1, a8 + .5);
    const dy = lerp(780, 470, ease(t, tArr - .5, tSuper + .7)) + 330 * quartIO(span(t, a8 - .2, a8 + .9));
    const res = twoTowns(ctx, t, { cam: c, lit, litFrom: [960, 640, 420 + 2300 * ease(t, tGoes - .1, tEvery + 1.2)], heroes: { glow: [Math.max(hg, .8 * (1 - ease(t, a7 + .2, a7 + 1.8))), hg] },
      rise: (cx) => { K.machine(cx, 960, dy, 46, t, { think: .4 }); if (warm > 0) { cx.save(); cx.globalCompositeOperation = 'lighter'; halo(cx, 960, dy, 240, .45 * warm, CAPS.lit, CAPS.core); cx.restore(); } } });
    sayLine(ctx, t, [['Goes', tGoes], ['well', tWell], ['for', tFor], ['everybody.', tEvery, .95]], 960, 200, 76, { align: 'center', out: 1 - span(t, a8 - .4, a8 - .08) });
    caps(ctx, 'YOUR TOWN', 330, 800, span(t, tTown - .1, tTown + .35), { size: 30, col: P.cream, align: 'center', spacing: .24 });
    caps(ctx, 'KISUMU', 1580, 800, span(t, tKis - .1, tKis + .35), { size: 30, col: P.cream, align: 'center', spacing: .24 });
    sayLine(ctx, t, [['Want', a8], ['that', tThat], ['too?', tToo, .95]], 960, 200, 76, { align: 'center', out: 1 - span(t, tSub + .25, tSub + .55) });
    // 6.09 a spark leaves each bright window; they meet between the towns and become one light: SUBSCRIBE
    const sp = quartIO(span(t, a9 - .35, tSub + .05)), orb = expoOut(span(t, tSub - .05, tSub + .45));
    if (sp > 0 && sp < 1) for (const w of [res.winL, res.winR]) { const sx = w[0] + w[2] / 2, sy = w[1] + w[3] / 2, x = lerp(sx, LIGHT[0], sp), y = lerp(sy, LIGHT[1], sp) - Math.sin(Math.PI * sp) * 160;
      halo(ctx, x, y, 50, .7, CAPS.lit, CAPS.core); ctx.fillStyle = CAPS.core; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); }
    if (orb > 0) { halo(ctx, LIGHT[0], LIGHT[1], 160 * orb, .6 * orb, CAPS.lit, CAPS.core); ctx.fillStyle = mixHex(CAPS.hot, CAPS.core, .5 + .5 * Math.sin(t * 2)); ctx.beginPath(); ctx.arc(LIGHT[0], LIGHT[1], 20 * orb, 0, 7); ctx.fill(); }
    caps(ctx, 'SUBSCRIBE', LIGHT[0], LIGHT[1] + 96, span(t, tSub, tSub + .4), { size: 40, col: GOLD.lit, align: 'center', spacing: .3 });
  }

  // ================================================================ S3: the making desk
  const a11 = r('6.11'), a12 = r('6.12'), a13 = r('6.13');
  const HOW = spoken(Tm, a10, 'Want to learn how films like this are made?').slice(3).map(([w, tw], i, arr) => [i ? w : 'How', tw, i === arr.length - 1 ? .95 : 0]);
  const tShare = G('share', a11), tSoon = G('soon', a11), tWait = G('waitlist', a12), tPinned = G('pinned', a12);
  const BK = { cx: 1010, cy: 590, pw: 430, ph: 400 }, BULB = [552, 206];
  const z3 = (t) => 1 + .045 * ease(t, a10 - .6, a13);
  const bulbRect = (t) => { const z = z3(t), bx = 1000 + (BULB[0] - 1000) * z, by = 560 + (BULB[1] - 560) * z; return [bx - 72, by - 40, 144, 81]; };
  function d3(ctx, t) {
    ctx.save(); zoomAt(ctx, z3(t), 1000, 560);
    ctx.fillStyle = lin(ctx, 0, -100, 0, 300, [[0, NIGHT.a], [1, mixHex(NIGHT.b, AMBER.shade, .12)]]); ctx.fillRect(-100, -100, W + 200, 400);   // the wall
    ctx.fillStyle = lin(ctx, 0, 270, 0, H + 100, [[0, mixHex(NIGHT.d, AMBER.shade, .3)], [.1, mixHex(NIGHT.c, AMBER.shade, .14)], [1, NIGHT.a]]); ctx.fillRect(-100, 270, W + 200, H);   // the desk
    ctx.fillStyle = rgba(GOLD.lit, .25); ctx.fillRect(-100, 270, W + 200, 2);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 600, 760, [[0, rgba(AMBER.lit, .2)], [1, rgba(AMBER.lit, 0)]]); ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = lin(ctx, BULB[0], BULB[1], 1000, 640, [[0, rgba(SUN.hot, .2)], [1, rgba(SUN.hot, 0)]]); ctx.beginPath(); ctx.moveTo(BULB[0] - 10, BULB[1]); ctx.lineTo(BULB[0] + 40, BULB[1] - 20); ctx.lineTo(1560, 860); ctx.lineTo(560, 900); ctx.closePath(); ctx.fill(); ctx.restore();
    // the lamp: base, arm, shade, bulb
    ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .35); ctx.beginPath(); ctx.ellipse(330, 436, 70, 18, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(330, 430); ctx.lineTo(400, 180); ctx.lineTo(500, 150); ctx.stroke();
    ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .45); ctx.beginPath(); ctx.moveTo(470, 128); ctx.lineTo(540, 150); ctx.lineTo(600, 214); ctx.lineTo(500, 222); ctx.closePath(); ctx.fill();
    halo(ctx, BULB[0], BULB[1], 130, .6, SUN.hot, SUN.core); ctx.fillStyle = SUN.core; ctx.beginPath(); ctx.arc(BULB[0], BULB[1], 15, 0, 7); ctx.fill();
    // the sketchbook with this film's frames
    const flip = clamp(span(t, tShare - .15, tShare + .3) + span(t, tShare + .35, tSoon - .02), 0, 2), dp = span(t, a10 + .2, a11 - .3), tip = sketchbook(ctx, t, BK.cx, BK.cy, BK.pw, BK.ph, { flip, draw: dp, soon: span(t, tSoon - .05, tSoon + .6) });
    // the pencil follows the drawing, then rests on the desk
    const rest = [1560, 760], pd = ease(t, a11 - .3, a11 + .4), mx0 = BK.cx + BK.pw * .12, my0 = BK.cy - BK.ph / 2 + BK.ph * .12, [px, py] = tip || (dp <= 0 ? [mx0, my0 + BK.ph * .25] : [lerp(mx0 + BK.pw * .76, rest[0], pd), lerp(my0 + BK.ph * .39, rest[1], pd)]);
    ctx.save(); ctx.translate(px, py); ctx.rotate(-.9 + .5 * pd); ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(10, 14, 230, 18);
    ctx.fillStyle = mixHex(GOLD.base, AMBER.shade, .2); ctx.fillRect(22, -9, 210, 18); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(24, -9); ctx.lineTo(24, 9); ctx.closePath(); ctx.fill(); ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(8, -3); ctx.lineTo(8, 3); ctx.closePath(); ctx.fill(); ctx.restore();
    // 6.12 the quiet PINNED COMMENT tag: a note slides in and is pinned on the page
    const nk = expoOut(span(t, tWait - .25, tWait + .45)), pin = span(t, tPinned - .1, tPinned + .35);
    if (nk > 0) pinNote(ctx, t, lerp(2080, 1300, nk), 682 - 30 * Math.sin(Math.PI * nk), 340, { rot: lerp(.25, .03, nk) + .03 * Math.sin(Math.PI * pin) * (1 - pin) + drift(t, .006, 3), pin });
    ctx.restore();
    sayLine(ctx, t, HOW, 1110, 176, 62, { align: 'center', out: 1 - span(t, a11 - .1, a11 + .25) });
  }

  // ================================================================ S4: 2050 · the same box · the end picture
  const a14 = r('6.14'), a15 = r('6.15'), a16 = r('6.16'), a17 = r('6.17'), tEnd = r('END');
  const tFifty = G('fifty', a13), tPick = G('pick up', a14), tMed = G('medicine', a14), tAfter = G('afternoon', a15), tAk = G('Akinyi', a15), tOpens = G('opens', a15), tSameBox = G('same box', a15), tChild = G('child', a15), tStreet = G('street', a15);
  const ZERO = up(spoken(Tm, a17 - .05, 'Zero years apart.')).map(([w, tw]) => [w, tw, true]);
  const ZM = 1.9, MOON = { x: 960, y: 205, L: 360, ang: 0 }, PL = [80, 330, 840, 473], PR = [1000, 330, 840, 473], REG = [760, 400, 840, 473], PW = 660, PH = 372;
  const cam4 = (t) => ({ x: drift(t, 8, 3), y: drift(t, 4, 1), z: 1, fx: 960, fy: 540 });
  const k4 = (t) => 1 - ease(t, a13 + .05, a14 - .2);   // 1 = landed in the moon (what the bulb showed), 0 = the leitbild at rest
  const zEnd = (t) => 1 + .025 * ease(t, tEnd, tEnd + 15);
  const lerpR = (p, q, u) => p.map((v, i) => lerp(v, q[i], u));
  const toScreen = (t, x, y) => { const k = k4(t), Z = lerp(1, ZM, k), z = zEnd(t); let sx = W / 2 + (x - lerp(W / 2, MOON.x, k)) * Z, sy = H / 2 + (y - lerp(H / 2, MOON.y, k)) * Z; return [960 + (sx - 960) * z, 540 + (sy - 540) * z]; };
  const winS = (t, side) => { const w = heroWin(cam4(t), side), p = toScreen(t, w[0], w[1]), q = toScreen(t, w[0] + w[2], w[1] + w[3]); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; };
  const plAt = (t) => expoOut(span(t, a14 - .12, a14 + .55)) * (1 - quartIO(span(t, a17 - .5, a17 + .35)));
  const prAt = (t) => expoOut(span(t, tAfter - .1, tAfter + .55)) * (1 - quartIO(span(t, a17 - .45, a17 + .4)));
  function panel(ctx, t, rect, u, fn) {
    if (u <= 0) return; const [x, y, w, h] = rect, rr = 6 + 8 * u;
    ctx.fillStyle = rgba(P.night0, .5 * u); ctx.beginPath(); ctx.roundRect(x + 10, y + 14, w, h, rr); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.clip(); fn(); ctx.restore();
    ctx.strokeStyle = rgba(GOLD.lit, .75); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.stroke();
  }
  function d4(ctx, t) {
    const c = cam4(t), k = k4(t), glowL = ease(t, a14 - .5, a14 - .1) * (1 - ease(t, a14, a14 + .3)) + .5 * ease(t, a17, a17 + .9), glowR = ease(t, tAfter - .5, tAfter - .1) * (1 - ease(t, tAfter, tAfter + .3)) + .5 * ease(t, a17, a17 + .9);
    ctx.save(); zoomAt(ctx, zEnd(t), 960, 540); landIn(ctx, k, ZM, MOON.x, MOON.y);
    K.capsuleTown(ctx, t, { cam: c, both: true, capsule: { ...MOON, glow: 1.1 }, lit: .9, spread: .6, you: null, hill: 0 });
    K.view(ctx, c, .8, () => { heroHouse(ctx, t, TWO.L[0], K.CT.base, TWO.L[1], TWO.L[2], { kind: TWO.L[3], glow: glowL }); heroHouse(ctx, t, TWO.R[0], K.CT.base, TWO.R[1], TWO.R[2], { kind: TWO.R[3], glow: glowR }); });
    ctx.restore();
    // 2026 rolls to 2050 on "twenty fifty", then flies into the scenario tag (top left)
    const ru = span(t, a13 - .2, tFifty + .12), fl = quartIO(span(t, tFifty + .75, tFifty + 1.35));
    if (ru > 0 && fl < 1) { ctx.save(); ctx.globalAlpha *= 1 - span(fl, .7, 1); const x = lerp(960, 326, fl), y = lerp(842, 70, fl), s = lerp(1, .18, fl); ctx.translate(x, y); ctx.scale(s, s); rollYear(ctx, 0, 0, 120, 2026, 2050, ru); ctx.restore(); }
    // the two panels open out of the two windows
    const pl = plAt(t), pr = prAt(t), wl = winS(t, 'L'), wr = winS(t, 'R'), rl = lerpR(wl, PL, pl), rR = lerpR(wr, PR, pr);
    let boxL = null, boxR = null;
    panel(ctx, t, rl, pl, () => { const sx = rl[2] / REG[2], sy = rl[3] / REG[3]; ctx.translate(rl[0], rl[1]); ctx.scale(sx, sy); ctx.translate(-REG[0], -REG[1]);
      const res = K.counter(ctx, t, { slide: span(t, tPick - .1, tMed + .15), hand: span(t, tPick + .35, tMed + .35), box: { w: 150, open: span(t, tSameBox - .05, tSameBox + .55) } });
      if (res && res.box) boxL = [rl[0] + (res.box[0] - REG[0]) * sx, rl[1] + (res.box[1] - 100 - REG[1]) * sy];
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, REG[0], REG[1], REG[0] + REG[2] * .7, REG[1] + REG[3], [[0, rgba(SUN.hot, .2)], [1, rgba(SUN.hot, 0)]]); ctx.fillRect(REG[0], REG[1], REG[2], REG[3]); ctx.restore(); });
    panel(ctx, t, rR, pr, () => { const s = rR[2] / PW; ctx.translate(rR[0], rR[1]); ctx.scale(s, rR[3] / PH);
      const top = kisumuStreet(ctx, t, PW, PH, { open: span(t, tOpens - .05, tOpens + .55), lift: ease(t, tAk - .2, tAk + .4), child: ease(t, tChild - .3, tChild + .5), truck: -30 * ease(t, tAfter, tStreet + 1.5) });
      boxR = [rR[0] + top[0] * s, rR[1] + top[1] * (rR[3] / PH)]; });
    if (!boxL && pl <= 0) boxL = [wl[0] + wl[2] / 2, wl[1] + wl[3] / 2];
    if (!boxR && pr <= 0) boxR = [wr[0] + wr[2] / 2, wr[1] + wr[3] / 2];
    // 6.16 a gold line joins the two boxes (it stays between the two towns' windows in the end picture)
    const gl = quartIO(span(t, a16 - .15, a16 + .5));
    if (gl > 0 && boxL && boxR) { const [x0, y0] = boxL, [x1, y1] = boxR, mxp = (x0 + x1) / 2, myp = Math.min(y0, y1) - 70 * (1 - .6 * (1 - pl)), N = 40, m = Math.max(1, Math.round(N * gl));
      ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = rgba(GOLD.lit, .95); ctx.lineWidth = 4; ctx.shadowColor = rgba(GOLD.base, .8); ctx.shadowBlur = 14; ctx.beginPath();
      let hx = x0, hy = y0; for (let i = 0; i <= m; i++) { const q = i / N, a = (1 - q) * (1 - q), b = 2 * q * (1 - q), cc = q * q; hx = a * x0 + b * mxp + cc * x1; hy = a * y0 + b * myp + cc * y1; i ? ctx.lineTo(hx, hy) : ctx.moveTo(hx, hy); }
      ctx.stroke(); ctx.restore(); if (gl < 1) halo(ctx, hx, hy, 46, .8, GOLD.lit, GOLD.core); }
    caps(ctx, 'SAME MEDICINE', 960, 842, span(t, a16 - .05, a16 + .4) * (1 - span(t, a17 + .1, a17 + .45)), { size: 36, col: GOLD.lit, align: 'center', spacing: .26 });
    // 6.17 the last row of the arrivals board: ZERO YEARS APART (it stays in the end picture, centre third)
    const bu = expoOut(span(t, a17 + .02, a17 + .5)), bx = 632, bw = 656, by = 400, bhh = 132;
    if (bu > 0) { ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(bx + 10, by + 14, bw, 34 + (bhh - 34) * bu, 12); ctx.fill();
      ctx.fillStyle = lin(ctx, 0, by, 0, by + bhh, [[0, '#18225a'], [1, '#0c1338']]); ctx.beginPath(); ctx.roundRect(bx, by, bw, 34 + (bhh - 34) * bu, 12); ctx.fill();
      ctx.fillStyle = lin(ctx, bx, 0, bx + bw, 0, [[0, GOLD.base], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(bx, by, bw, 34, [12, 12, 0, 0]); ctx.fill();
      K.T(ctx, 'ARRIVALS', bx + 20, by + 24, { size: 18, weight: 700, col: '#1b1a3a', spacing: .2 });
      ctx.save(); ctx.beginPath(); ctx.rect(bx, by + 34, bw, (bhh - 34) * bu); ctx.clip(); flapRow(ctx, t, ZERO, 960, by + 58, 42, { align: 'center', seed: 9 }); ctx.restore();
      ctx.strokeStyle = rgba(GOLD.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(bx, by, bw, 34 + (bhh - 34) * bu, 12); ctx.stroke(); }
  }

  return [
    { id: '6.01', pre: a1 - X.cut, draw: (ctx, t) => d1(ctx, t), out: { k: 'pull', win: (t) => heroWin(cam2(t), 'L'), lead: 1.0, dur: 2.3, ease: sineIO } },
    { id: '6.07', draw: (ctx, t) => d2(ctx, t), out: { k: 'iris', c: [LIGHT[0], LIGHT[1], 22], lead: .8, dur: 1.9 } },
    { id: '6.10', draw: (ctx, t) => d3(ctx, t), out: { k: 'portal', win: (t) => bulbRect(t), lead: .95, dur: 2.2, ease: sineIO } },
    { id: '6.13', draw: (ctx, t) => d4(ctx, t), out: { k: 'cut' } },
  ];
}
