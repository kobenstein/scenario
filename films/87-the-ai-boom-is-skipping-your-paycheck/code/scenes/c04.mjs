// Film 87 · c04 THE FIRST JOB · THE PULL · MID-ROLL 1 · MARCH (A.24–A.40 + C3, B.01–B.04 + C2, B1). Helpers: lib/f87_b1.mjs.
// S1 'A.24' (arrives through the rule paper of c03, portal): the K, its lower arm runs down to a company door; a young person with a
//    backpack walks off the arm's end to the door (A.24), two more join, you behind them (A.25) · name card MARY C. DALY (A.26) · one
//    lit window of the company opens into C3 and folds back after it (A.27) · the door gets a plain ON HOLD sign, no villain (A.28) · the
//    calendar flips, the waiting line grows (A.29) · the queue becomes a row of 10 graduates, 4 step into a box: MORE THAN 4 IN 10 (A.30)
//    · a second door rises beside the first and opens warm (A.31), a pay stub DAY 1 on it (A.32)
//    carrier: PULL (the whole door picture shrinks into the 4th icon at the lower arm of the next K) →
// S2 'A.33' THE PULL (wow): the K, four threads pull the lower arm down, each lands on its words with an icon and a line of the list
//    · the chart frame falls away (A.34) · the K lies down: your street along the lower arm, the bright hill of data centres at the
//    end of the upper arm (A.35) · anchor: A K-SHAPED SOCIETY, you at the knick (A.36) · HERE FOR GOOD? (A.37) · NOT YET, the lower arm
//    flickers (A.38) · stamp 2026, the K stands up, the lower arm bends upward (A.39) · ? at the bend (A.40)   HARD CUT (mid-roll 1) →
// S3 'B.01' the calendar leaf MARCH 2026 exactly where the ? was · the bank, paychecks land as lights (B.02) · TOP THIRD +5.6 % vs BOTTOM
//    THIRD ~+1 % (B.03) · spending by income: three lines from one point form the same K, they fold into the upright K whose fork opens
//    into C2 (B.04); after C2 the plate folds back into the fork and the shot ends on exactly seamB05 (c05 starts on it).
import * as K from '../lib/f87_kit.mjs';
import { seamB05, KB05, K4 } from '../lib/f87_seams.mjs';
import { clipPlate } from './clips.mjs';
import { glowLine, cutPts, resample, youngster, leaf, miniStub, house , kLetterA } from '../lib/f87_b1.mjs';
const { W, H, P, rgba, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, big, caps, GOLD, BLUE, CYAN, PAPER, INK, KV } = K;

// ---- S1: the K whose lower arm ends at the company door
const VD = { ...KV.upright, hy: 528, f: 1200, x: .565, su: 1.6 }, GD = { climb: .12, slide: .12 };
const GY = 770, BLD = { x: 1250, w: 460, h: 560 }, DOOR = { x: 1480, h: 300 }, WIN = 9;
const QX = [1395, 1330, 1265, 1200, 1135, 1070];                    // the queue in front of the door
const ROWX = Array.from({ length: 10 }, (_, i) => 330 + i * 104), ROWY = 660, STEP = [1, 4, 6, 8];   // the 10 graduates, the 4 who step into the box
const BOX = [1420, 450, 420, 230];
// ---- S2: the K of the four threads
const V33 = { ...KV.upright, hy: 450, f: 1500, x: .9, su: 1.7 };
const PULL_F = [.3, .5, .7, .9], ANCH = (() => { const Pj = K.kProj(V33), g = K.kGeom({ climb: .12, slide: .12 }); return PULL_F.map((f, i) => { const p = cutPts(g.lower, f).at(-1), s = Pj(p[0], p[1]); return [s[0] + (i - 1.5) * 34, 800]; }); })();
const ICON4 = [ANCH[3][0] - 80, ANCH[3][1] - 45 - 36, 160, 90];
// ---- the ? at the bend (A.40) = where the calendar leaf lands after the cut (B.01)
const QPOS = (() => { const g = K.kGeom(K4.geom), p = cutPts(g.lower, .8).at(-1), s = K.kProj(K4.view)(p[0], p[1]); return [s[0], s[1] + 112]; })();

export default async function c04(Tm, R) {
  // ================================================================ S1 the doors
  const S1 = { id: 'A.24', out: { k: 'pull', lead: .5, dur: 1.5, win: ICON4, radius: 6 },
    draw(ctx, t, s) {
      const a = s.a, tKids = s.w('kids'), tGrand = s.w('grandkids'), t26 = s.r('A.26'), t27 = s.r('A.27'), tComp = s.w('companies'), c = s.T.clip('C3') || { start: a + 9.8, end: a + 19.8 };
      const t28 = s.r('A.28'), t29 = s.r('A.29'), tWait = s.w('waiting'), tHired = s.w('hired'), t30 = s.r('A.30'), tFour = s.w('four in ten'), tGrad = s.w('graduates'), tWork = s.w('work in jobs'), tDeg = s.w('degree');
      const t31 = s.r('A.31'), tMore = s.w('more than one'), tWay = s.w('way in'), t32 = s.r('A.32'), tDay = s.w('day one');
      K.ground(ctx, t, { glow: [1150, 560, 1000, .45] });
      ctx.fillStyle = K.lin(ctx, 0, GY, 0, H, [[0, '#18235a'], [1, P.night0]]); ctx.fillRect(-W, GY, W * 3, H); ctx.fillStyle = rgba('#7f93d6', .22); ctx.fillRect(-W, GY, W * 3, 2);
      let plateC3 = null; K.halo(ctx, 1280, GY - 40, 520, .16 * (1 - span(t, t31 - .3, t31 + .5)), P.halo0, P.core1);
      const pb = quartIO(span(t, t30 - .3, t30 + 1.1)), pc = quartIO(span(t, t31 - .35, t31 + .8)), sceneA = 1 - pb;
      // ---- (a) the K, the company, the door
      if (sceneA > 0) {
        ctx.save(); ctx.globalAlpha *= sceneA;
        const k = kLetterA(ctx, t, { view: { ...VD, f: VD.f * (1 + .03 * sineIO(span(t, a, t30))) }, geom: GD, fork: .3, a: 1 - .45 * span(t, t26 - .3, t26 + .6) });
        const lit = (i) => (i === WIN ? .95 + .05 * Math.sin(t * 2) : [2, 5, 13, 16, 20].includes(i) ? .55 : 0);
        const b = K.building(ctx, t, BLD.x, GY, BLD.w, BLD.h, { kind: 'office', seed: 24, lit });
        const onHold = span(t, t28 - .15, t28 + .35);
        K.door(ctx, t, DOOR.x, GY, DOOR.h, { sign: onHold > 0 ? 'ON HOLD' : undefined, a: 1, cool: true });
        if (onHold > 0 && onHold < 1) K.halo(ctx, DOOR.x, GY - DOOR.h * .68, 120, .4 * (1 - onHold), P.halo0, P.core1);
        const wr = b.win[WIN]; if (wr && t > tComp - .6) K.halo(ctx, wr[0] + wr[2] / 2, wr[1] + wr[3] / 2, 120, .5 * span(t, tComp - .6, tComp), P.halo0, P.core0);
        // the calendar flips while they wait (A.29)
        const cu = span(t, t29 - .1, t29 + .5); if (cu > 0) { const M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL'], f = clamp((t - t29 - .4) / .45, 0, M.length - 1.001), i = Math.floor(f); leaf(ctx, 1180, 560, 112, 'WAITING', M[i], { a: cu, next: M[Math.min(i + 1, M.length - 1)], flip: f >= M.length - 1.01 ? 0 : sineIO(span(f - i, .5, 1)) }); }
        // you behind them
        const yu = expoOut(span(t, tGrand - .4, tGrand + .6));
        if (yu > 0) K.du(ctx, lerp(760, 990, yu), GY, 104, { pose: 'look', look: .3, walk: yu < 1 ? t * 7 : undefined });
        // name card (A.26)
        K.nameCard(ctx, 'Mary C. Daly', 'PRESIDENT · FEDERAL RESERVE BANK OF SAN FRANCISCO', 190, 210, span(t, t26 - .2, t26 + .45) * (1 - span(t, c.start - 1, c.start - .5)), { size: 62, sub: 19 });
        caps(ctx, 'WHAT SHE SEES SOME COMPANIES DOING', 192, 300, span(t, tComp - .4, tComp + .1) * (1 - span(t, c.start - .5, c.start)), { size: 18, col: GOLD.lit });
        // the waiting line (A.29)
        const wl = span(t, tWait - .2, tHired + .4); if (wl > 0) { const x1 = DOOR.x - 70, x0 = lerp(x1, QX[5] - 60, expoOut(wl)); glowLine(ctx, [[x0, GY + 22], [x1, GY + 22]], BLUE.lit, 3, .8); caps(ctx, 'NOT HIRED YET', x0, GY + 58, span(t, tHired - .2, tHired + .3), { size: 18, col: BLUE.lit }); }
        // C3 opens out of the lit window and folds back into it
        const m = Math.min(span(t, c.start - .6, c.start), 1 - span(t, c.end, c.end + .6));
        plateC3 = m > 0 && wr ? [wr, m] : null;
        ctx.restore();
      }
      // ---- the young people (queue → row of graduates → one stays between the two doors)
      const arrive = [s.a + .1, tKids - .3, tGrand - .2, tWait - .1, tWait + .5, tWait + 1.1];
      for (let i = 0; i < 10; i++) {
        let x, y = GY, walk, a2 = 1, dir = 1, cap = span(t, tGrad - .3 + i * .05, tGrad + .2 + i * .05);
        if (i < 6) { const au = expoOut(span(t, arrive[i], arrive[i] + 1.3)); x = i === 0 ? lerp(1180, QX[0], au) : lerp(-80, QX[i], au); if (au > 0 && au < .97) walk = t * 7 + i; if (au <= 0) continue; }
        else { x = -100; a2 = 0; }
        // to the row of 10 (A.30): the 6 of the queue take the right slots, 4 more walk in from the left
        const slot = i < 6 ? 4 + (5 - i) : i - 6, ru = sineIO(span(t, t30 - .2 + (i % 5) * .08, t30 + 1.2 + (i % 5) * .08));
        if (i >= 6) { x = lerp(-120, ROWX[slot], expoOut(span(t, t30 - .1 + slot * .1, t30 + 1.3 + slot * .1))); a2 = span(t, t30 - .1, t30 + .3); if (a2 > 0 && t < t30 + 1.3) walk = t * 7 + i; }
        else if (ru > 0) { x = lerp(x, ROWX[slot], ru); y = lerp(GY, ROWY, ru); if (ru < 1) walk = t * 7 + i; dir = ru > 0 && ru < 1 ? -1 : 1; }
        if (t > t30 - .2) y = lerp(GY, ROWY, sineIO(span(t, t30 - .2, t30 + 1)));
        const si = STEP.indexOf(slot);
        if (si >= 0) { const su = quartIO(span(t, tWork - .2 + si * .25, tWork + .7 + si * .25)); if (su > 0) { x = lerp(x, BOX[0] + 60 + si * 86, su); if (su < 1) walk = t * 7 + i; } }
        // A.31: all but one leave; slot 5 stays between the doors
        if (pc > 0) { if (slot === 5) { x = lerp(x, 975, pc); y = lerp(y, GY, pc); } else a2 *= 1 - pc; }
        if (a2 <= 0) continue;
        youngster(ctx, x, y, lerp(100, 130, pb * (1 - pc)), { a: a2, walk, dir, cap: pc > 0 && slot === 5 ? cap * (1 - pc) : cap, look: slot === 5 ? .4 * span(t, tWay, tWay + .6) : 0 });
      }
      // ---- (b) 4 in 10 (A.30)
      const bu = pb * (1 - pc);
      if (bu > 0) {
        ctx.save(); ctx.globalAlpha *= bu;
        ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(BOX[0], BOX[1], BOX[2], BOX[3], 10); ctx.stroke();
        ctx.fillStyle = rgba(P.ind2, .55); ctx.fillRect(BOX[0] + 2, BOX[1] + 2, BOX[2] - 4, BOX[3] - 4);
        caps(ctx, 'JOBS THAT TYPICALLY', BOX[0], BOX[1] - 48, span(t, tWork - .2, tWork + .3), { size: 18, col: P.cream });
        caps(ctx, 'DON\'T REQUIRE A DEGREE', BOX[0], BOX[1] - 20, span(t, tDeg - .4, tDeg + .1), { size: 18, col: P.cream });
        big(ctx, [['More than ', 0], ['4 in 10', .9]], 160, 250, 80, span(t, tFour - .5, tFour + .1));
        caps(ctx, 'RECENT COLLEGE GRADUATES · 42 % · Q2 2026', 164, 300, span(t, tGrad - .2, tGrad + .3), { size: 19 });
        ctx.restore();
        K.source(ctx, 'NEW YORK FED · THE LABOR MARKET FOR RECENT COLLEGE GRADUATES · Q2 2026', bu * span(t, tFour - .3, tFour + .3));
      }
      // ---- (c) the second door (A.31-A.32)
      if (pc > 0) {
        const d1 = expoOut(span(t, t31 - .2, t31 + .6)), d2 = expoOut(span(t, tMore - .2, tMore + .5));
        ctx.save(); ctx.globalAlpha *= d1; K.door(ctx, t, 800, GY + (1 - d1) * 40, 300, { sign: 'ON HOLD', cool: true }); ctx.restore();
        if (d2 > 0) { ctx.save(); ctx.globalAlpha *= d2; const op = sineIO(span(t, tWay - .25, tWay + .9)) * .85 + .05 * Math.sin(t * 1.3) * span(t, tWay, tWay + 1); K.door(ctx, t, 1150, GY + (1 - d2) * 40, 300, { open: op }); ctx.restore(); }
        const su = expoOut(span(t, tDay - .45, tDay + .2));
        if (su > 0) { miniStub(ctx, 1150, GY - 360 - (1 - su) * 30 + K.drift(t, 2, 1), .8, -.05, su); caps(ctx, 'PAYS FROM DAY 1', 1150, GY - 418, span(t, tDay - .1, tDay + .4), { size: 20, align: 'center', col: GOLD.lit }); }
        caps(ctx, 'MORE THAN ONE WAY IN', 975, 300, span(t, tMore - .2, tMore + .3), { size: 22, align: 'center', col: P.cream });
      }
      if (plateC3) clipPlate(ctx, t, s.T, 'C3', plateC3[0], plateC3[1]);
    } };

  // ================================================================ S2 the pull · in your life · a K-shaped society · not yet · the bend
  const viewAt = (t, s) => {
    const t35 = s.r('A.35'), t36 = s.r('A.36'), t39 = s.w('against'), up = { ...V33, f: V33.f * (1 + .03 * sineIO(span(t, s.a, t35))) };
    const g = { ...KV.ground, f: lerp(600, 520, sineIO(span(t, t36 - .2, t36 + 3.2))), x: KV.ground.x + K.drift(t, .006, 1) };
    let v = K.kViewMix(up, g, sineIO(span(t, t35 - .35, t35 + 1.5)));
    v = K.kViewMix(v, { ...K4.view }, sineIO(span(t, t39 - .3, t39 + 2)));
    return v;
  };
  const S2 = { id: 'A.33', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tPull = s.w('pull'), tw = [s.w('raise spent'), s.w('growth without'), s.w('bill that'), s.w('first job')], t34 = s.r('A.34'), tChart = s.w('chart');
      const t35 = s.r('A.35'), t36 = s.r('A.36'), tKs = s.w('K-shaped'), t37 = s.r('A.37'), tGood = s.w('for good'), t38 = s.r('A.38'), tYet = s.w('yet'), t39 = s.r('A.39'), tY = s.w('twenty'), tAg = s.w('against'), tBent = s.w('bent upward'), t40 = s.r('A.40');
      const V = viewAt(t, s), tilt = V.tilt;
      // the light gathers at the bend toward the mid-roll (keeps the hold alive; B.01 starts from the same glow)
      const gq = sineIO(span(t, t40 - .4, s.b + .3));
      K.ground(ctx, t, { glow: [lerp(960, QPOS[0], gq), lerp(500, QPOS[1] - 60, gq), lerp(950, 700, gq), lerp(.45, .58, gq)] });
      const pl = 1 - smooth(span(tilt, 0, .7)); if (pl > 0) { ctx.save(); ctx.globalAlpha *= pl; K.plain(ctx, t, V, { starA: 1 }); ctx.restore(); }
      const pulls = tw.map((x) => back(span(t, x - .05, x + .85))), relax = sineIO(span(t, tAg - .3, tAg + 1.6));
      const slide = lerp(.12 + .065 * pulls.reduce((p, q) => p + q, 0), .12, relax), bend = K4.geom.bend * back(span(t, tBent - .1, tBent + 1.1));
      const flick = span(t, t38 - .1, t38 + .2) * (1 - span(t, t39 - .3, t39)), lowA = 1 - .55 * flick * (Math.sin(t * 31) > .2 ? 1 : 0);
      const warm = K4.warm * span(t, tBent, tBent + 1.2) + .35 * flick * (Math.sin(t * 17) > 0 ? 1 : 0);
      const k = kLetterA(ctx, t, { view: V, geom: { climb: .12, slide, bend }, warm, lowA, fork: .35 + .4 * bump(t, tKs - .2, 1.4) });
      // ---- A.33 the chart frame, the four threads, the list (all fall away on "chart", A.34)
      const fall = expoIn(span(t, tChart - .15, tChart + .75)), fa = 1 - span(t, tChart, tChart + .7);
      if (fa > 0) {
        ctx.save(); ctx.globalAlpha *= fa; ctx.translate(0, 520 * fall);
        const fu = span(t, a + .1, a + .9);
        ctx.strokeStyle = rgba(INK.sub, .35 * fu); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(560, 130); ctx.lineTo(560, 800 - 2); ctx.lineTo(560 + 1220 * sineIO(fu), 800 - 2); ctx.stroke();
        for (const gy of [250, 400, 550, 700]) { ctx.strokeStyle = rgba(INK.sub, .1 * fu); ctx.setLineDash([4, 9]); ctx.beginPath(); ctx.moveTo(560, gy); ctx.lineTo(560 + 1220 * sineIO(fu), gy); ctx.stroke(); ctx.setLineDash([]); }
        big(ctx, [['The ', 0], ['pull.', .9]], 1290, 170, 70, span(t, tPull - .2, tPull + .3));
        const items = [['machine', 'A raise spent on machines'], ['clock', 'Growth without new hours'], ['bill', 'A bill that grows'], ['door', 'A first job that waits']];
        items.forEach(([kind, txt], i) => {
          const u = span(t, tw[i] - .15, tw[i] + .45), p = k.low(PULL_F[i]), [ax, ay] = ANCH[i];
          if (u > 0) K.thread(ctx, p[0], p[1], ax, ay - 40, u, { col: i === 3 ? BLUE.lit : GOLD.lit, t, tension: .9 });
          const iu = i === 3 ? 1 : expoOut(span(t, tw[i] + .15, tw[i] + .6));
          if (iu > 0) {
            ctx.save(); ctx.globalAlpha *= iu; const y = ay - (1 - iu) * 30;
            if (kind === 'machine') K.machine(ctx, ax, y, 26, t, { think: .6 });
            else if (kind === 'clock') K.icon87(ctx, 'clock', ax, y, 66, t, { col: P.cream });
            else if (kind === 'bill') K.envelope(ctx, ax, y, 76, { rot: -.05 });
            else K.door(ctx, t, ax, y + 40, 86, { cool: true });
            ctx.restore();
          }
          big(ctx, txt, 1290, 260 + i * 78, 44, span(t, tw[i] - .1, tw[i] + .35));
          caps(ctx, String(i + 1), 1262, 248 + i * 78, span(t, tw[i] - .1, tw[i] + .35), { size: 16, col: i === 3 ? BLUE.lit : GOLD.lit });
        });
        ctx.restore();
      }
      big(ctx, 'Not on a chart.', 160, 230, 64, span(t, t34 - .1, t34 + .3) * (1 - span(t, t35 - .2, t35 + .2)));
      // ---- A.35-A.38 the K lies down: houses along the arms, the hill of data centres, you at the knick
      const ga = 1 - span(tilt, .08, .45);
      if (ga > 0) {
        ctx.save(); ctx.globalAlpha *= ga;
        const items = [], g = k.geom;
        const put = (pts, f, side, lit, kind) => { const n = (pts.length - 1) * f, i = Math.min(pts.length - 2, Math.floor(n)), q = n - i, p = [lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q)], dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1], m = Math.hypot(dx, dy) || 1; const s0 = k.P(p[0] - dy / m * .045 * side, p[1] + dx / m * .045 * side); if (s0[3] > .32) items.push({ x: s0[0], y: s0[1], pw: s0[2] / V.S, lit, kind, f }); };
        { const s0 = k.low(.004), s1 = k.low(.04), dx = s1[0] - s0[0], dy = s1[1] - s0[1], m = Math.hypot(dx, dy) || 1, ux = dx / m, uy = dy / m;   // your street: dim houses beside the near part of the lower arm (screen space: it runs out of the frame)
          [[150, 1, 70], [250, 2, 92], [420, 1, 140], [560, 2, 170], [800, 1, 240]].forEach(([L, sd, sz], j) => { const w = sd === 1 ? 20 + L * .1 : 90 + L * .22; sd = -1; items.push({ x: k.F[0] + ux * L - uy * w * sd, y: k.F[1] + uy * L + ux * w * sd + sz * .15, pw: sz / .24, lit: (j === 1 ? .25 : .06) * span(t, t36, t36 + 1), kind: 'house', f: .05 * j }); }); }
        for (let j = 0; j < 10; j++) put(g.upper, .08 + j * .075, j % 2 ? -1 : 1, .9, 'house');
        for (let j = 0; j < 3; j++) put(g.upper, .86 + j * .06, j % 2 ? 1.2 : -1.2, 1, 'dc');
        items.sort((p, q) => p.y - q.y);
        const hu = span(t, t35 - .1, t35 + 1.2);
        items.forEach((it, i) => { const sz = it.pw * (it.kind === 'dc' ? .7 : .24); if (sz > 380 || it.y - sz > 1080 || it.x > 2100) return; const u = expoOut(span(hu, Math.min(it.f, .9) * .5, Math.min(it.f, .9) * .5 + .5)); if (u <= 0) return;
          if (it.kind === 'dc') { K.halo(ctx, it.x, it.y - sz * .2, sz * 1.6, .35 * u, CYAN.deep, CYAN.body); K.dataCenter(ctx, t, it.x, it.y, sz, { a: u, lit: 1, seed: 30 + i, halo: 0, fans: 0 }); }
          else house(ctx, it.x, it.y, sz, it.lit, u); });
        caps(ctx, 'YOUR STREET', k.low(.03)[0] + 60, k.low(.03)[1] - 120, span(t, t35, t35 + .5) * (1 - span(t, t36 + .5, t36 + 1)), { size: 20, col: BLUE.lit });
        const hp = k.up(.96); caps(ctx, 'THE DATA CENTERS', hp[0] - 60, hp[1] - 60, span(t, t35 + .3, t35 + .8) * (1 - span(t, t36 + .5, t36 + 1)), { size: 18, col: CYAN.body });
        K.du(ctx, k.F[0] + k.pw * .12, k.F[1] + k.pw * .01, k.pw * .17, { pose: 'look', look: .35 + .4 * span(t, t37, t37 + 1) });
        ctx.restore();
        const ttl = span(t, tKs - .25, tKs + .35) * (1 - span(t, t37 - .3, t37 + .1));
        if (ttl > 0) { const segs = [['A ', 0], ['K-shaped', .95], [' society', 0]], sz = 100, tot = segs.reduce((p, [w]) => p + K.measure(w, sz), 0); big(ctx, segs, W / 2 - tot / 2, 200, sz, ttl); }
        big(ctx, [['Here for good', 0], ['?', .9]], W / 2, 200, 84, span(t, tGood - .35, tGood + .2) * (1 - span(t, t38 - .38, t38 - .06)), { align: 'center' });   // gone before 'Not yet.' rises (no double text)
        big(ctx, [['Not ', 0], ['yet.', .9]], W / 2, 200, 96, span(t, Math.max(tYet - .25, t38 - .02), tYet + .2) * (1 - span(t, tY - .1, tY + .3)), { align: 'center' });
      }
      // ---- A.39 stamp 2026, the K stands up and bends; A.40 ? at the bend
      K.stamp(ctx, '2026', 1500, 230, span(t, tY - .05, tY + .45), { col: GOLD.lit, size: 64, rot: -.07, off: span(t, t40 - .2, t40 + .6) });
      const qu = span(t, t40 - .1, t40 + .5); if (qu > 0) { K.halo(ctx, QPOS[0], QPOS[1] - 50, 150, .45 * qu, GOLD.base, GOLD.core); const qb = Math.sin((t - t40) * 2.3) * 7 * qu; big(ctx, [['?', .9]], QPOS[0], QPOS[1] + qb, 120, qu, { align: 'center' }); }
    } };

  // ================================================================ S3 March · the bank · ×5 · the spending K → C2 → seamB05
  const F5 = K.kProj(KB05.view)(0, 0), UP5 = (() => { const g = K.kGeom(KB05.geom), Pj = K.kProj(KB05.view); return [Pj(...g.upper.at(-1)), Pj(...g.lower.at(-1))]; })();
  const S3 = { id: 'B.01', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, t02 = s.r('B.02'), tTr = s.w('tracks'), tAcc = s.w('accounts'), t03 = s.r('B.03'), tTop = s.w('top'), tBot = s.w('bottom'), tFive = s.w('five times');
      const t04 = s.r('B.04'), tTeam = s.w('second team'), tLet = s.w('same letter'), tSp = s.w('household spending'), c = s.T.clip('C2') || { start: s.b - 10.6, end: s.b - .4 };
      const fEnd = Math.min(c.end + .5, s.b - .04);
      if (t >= fEnd) { seamB05(ctx, t); return; }
      const g2 = sineIO(span(t, a - .5, t02 + .4));
      K.ground(ctx, t, { glow: [lerp(QPOS[0], 960, g2), lerp(QPOS[1] - 60, 520, g2), lerp(700, 950, g2), lerp(.58, .45, g2)] });
      // the leaf: lands where the ? was, then becomes the date marker top left
      const lm = quartIO(span(t, t02 - .2, t02 + .9)), la = 1 - span(t, t04 - .3, t04 + .4);
      if (la > 0) leaf(ctx, lerp(QPOS[0], 200, lm), lerp(QPOS[1] - 44, 250, lm) + K.drift(t, 2, 1) * (1 - lm), lerp(lerp(118, 132, expoOut(span(t, a, a + .9))), 92, lm), 'MARCH', '2026', { a: la, rot: lerp(-.03 * (1 - back(span(t, a, a + .6))) + .045 * Math.sin((t - a) * 2.6) * span(t, a, a + .4), -.04, lm) });
      // B.02 the bank: paychecks land as small lights
      const bk = expoOut(span(t, t02 - .1, t02 + .8)), bo = quartIO(span(t, t04 - .3, t04 + .6)), bx = lerp(620, 300, quartIO(span(t, t03 - .2, t03 + .8)));
      if (bk > 0 && bo < 1) {
        ctx.save(); ctx.globalAlpha *= bk * (1 - bo); ctx.translate(0, (1 - bk) * 60);
        K.building(ctx, t, bx, 760, 400, 380, { kind: 'bank', seed: 5 });
        caps(ctx, 'BANK OF AMERICA INSTITUTE', bx + 200, 340, span(t, t02 + .2, t02 + .8), { size: 20, align: 'center', col: P.cream });
        caps(ctx, 'ANONYMIZED DEPOSITS', bx + 200, 806, span(t, tAcc - .2, tAcc + .3), { size: 18, align: 'center' });
        const r = K.prng(55); for (let i = 0; i < 60; i++) { const t0 = tTr - .3 + i * .17, age = t - t0, x = bx + 40 + r() * 320, col = r() < .5 ? GOLD.lit : BLUE.lit; if (age < 0 || age > 1.1) continue; const y = lerp(-20, 470, expoIn(age / 1.1)); K.halo(ctx, x, y, 18, .8 * (1 - span(age, .9, 1.1)), col, P.core0); }
        ctx.restore();
      }
      // B.03 the bars
      const ba = span(t, t03 - .1, t03 + .4) * (1 - bo);
      if (ba > 0) {
        K.bars(ctx, t, { x: 860, y: 400, w: 800, max: 6, h: 54, gap: 110, a: ba, rows: [{ label: 'TOP THIRD', v: 5.6, text: '+5.6 %', col: GOLD.base, u: span(t, tTop - .1, tTop + .9) }, { label: 'BOTTOM THIRD', v: 1, text: '~+1 %', col: BLUE.lit, u: span(t, tTop + .5, tTop + 1.3) }] });
        caps(ctx, 'TAKE-HOME PAY GROWTH, YEAR OVER YEAR · MARCH 2026', 860, 330, ba, { size: 20 });
        caps(ctx, 'MORE THAN 5 × AS FAST', 860, 700, span(t, tFive - .15, tFive + .35) * (1 - bo), { size: 24, col: GOLD.lit });
        K.source(ctx, 'BANK OF AMERICA INSTITUTE · EMPLOYMENT REPORT · MARCH 2026', ba);
      }
      // B.04 spending by income: three lines from one point → the same K → the plate (C2) opens out of its fork
      const lu = span(t, tTeam - .1, tSp + .2), km = quartIO(span(t, tLet - .1, tSp + .7));
      if (lu > 0) {
        const ends0 = [[1560, 250], [1560, 470], [1560, 610]], ends1 = [UP5[0], [F5[0] + 200, F5[1] + 20], UP5[1]];
        const cols = [GOLD.base, P.halo2, BLUE.lit], labs = ['TOP INCOMES', 'MIDDLE', 'BOTTOM INCOMES'];
        ends0.forEach((e0, i) => { const e = [lerp(e0[0], ends1[i][0], km), lerp(e0[1], ends1[i][1], km)], mid = [lerp(F5[0], e[0], .5), lerp(F5[1], e[1], .5) + (i === 0 ? 30 : i === 2 ? -20 : 8) * (1 - km)];
          glowLine(ctx, cutPts(resample([[F5[0], F5[1]], mid, e], 12), expoOut(span(lu, i * .08, .7 + i * .08))), cols[i], 6, (1 - km) * (i === 1 ? .8 : 1));
          caps(ctx, labs[i], e[0] + 24, e[1] + 8, span(lu, .5 + i * .1, .8 + i * .1) * (1 - km), { size: 18, col: cols[i] }); });
        caps(ctx, 'HOUSEHOLD SPENDING GROWTH SINCE 2023, BY INCOME', 860, 170, span(lu, 0, .3) * (1 - km), { size: 20 });
        K.source(ctx, 'NEW YORK FED · LIBERTY STREET ECONOMICS · 1 MAY 2026', span(lu, 0, .3) * (1 - km));
        if (km > 0) kLetterA(ctx, t, { view: KB05.view, geom: KB05.geom, warm: KB05.warm, fork: .35, a: km });
      }
      const m = Math.min(span(t, c.start - .6, c.start), 1 - span(t, c.end, fEnd));
      if (m > 0) clipPlate(ctx, t, s.T, 'C2', [F5[0] - 60, F5[1] - 34, 120, 68], m);
    } };
  return [S1, S2, S3];
}
