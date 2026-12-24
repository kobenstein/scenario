// Film 111 · P3 · Kapitel 5a · 5.01–5.28 + Clips C1, C3 Erdil · 11:08–13:00 (anchors: row ids + phrases only)
// SHOTS (Träger = element of A that turns into a form of B; each row = its own picture):
// S501 '5.01' HARD CUT MR4: Marcus's card, the gold strike runs L→R on y≈522 (rhymes with P2's pen stroke) · NOT MARCUS, card slides off ·
//      5.02 the strike drops into Erdil's underline: A QUIETER ONE · Ege Erdil · RESEARCHER · GOOGLE DEEPMIND, his silhouette in a pool ·
//      5.03 the underline stretches into the year axis, the machines' cyan line runs to 2040: ALL OUR WORK · ONLY AROUND 2040 ·
//      5.04 your gold line under it: 50 TODAY → RETIREMENT ≈ 2043, 2040 drops before it (AGE 64) · 5.05 other forecast pins land, Erdil's is
//      the far one: THE CAUTIOUS ONE · 5.06 the axis opens 2027 into its months: END OF NEXT YEAR (December tick) ·
//      5.07 the December tick grows into a game screen, an unknown city in fog, the disc's explorer line runs through it: ANY NEW VIDEO GAME ·
//      ALL THE WAY THROUGH · 5.08 the city grows dense: Even GTA VI                     carrier: PORTAL into the screen → C1
// C1   Erdil clip (slot; frames from clips.json/clipframes, else the kit's quote card)    carrier: designed CUT → 5.09
// …    further shots follow below (5.09 …).
import * as K from '../lib/f111_kit.mjs';
import * as Q from '../lib/f111_p3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, caps, lin, CYAN, PAPER, INK, GOLD, STEEL } = K;
const { env, key, say, lab, src, gline, cline, pin, ring, AX, axX } = Q;

export const ROWS = ["5.01", "5.02", "5.03", "5.04", "5.05", "5.06", "5.07", "5.08", "C1", "5.09", "5.10", "5.11", "5.12", "5.13", "5.14", "5.15", "5.16", "5.17", "5.18", "5.19", "5.20", "5.21", "5.22", "C3", "5.23", "5.24", "5.25", "5.26", "5.27", "5.28"];

export default async function p3_k5(Tm, R) {
  const G = (ph, after, nth = 0) => { try { return Tm.G(ph, nth, after - .3); } catch { console.warn(`[p3_k5] phrase not found: "${ph}"`); return after + 1; } };
  const r = (id) => R[id];
  const shots = [];

  // ================================================================ S501 · 5.01–5.08
  {
    const tCut = Tm.MR(4), r1 = r('5.01'), r2 = r('5.02'), r3 = r('5.03'), r4 = r('5.04'), r5 = r('5.05'), r6 = r('5.06'), r7 = r('5.07'), r8 = r('5.08');
    const tNot = G('Not Marcus', r1), tQuiet = G('quieter', r2), tEge = G('Ege Erdil', r2), tRes = G('researcher at Google', r2);
    const tTake = G('take over', r3), tAll = G('all of our work', r3), tOnly = G('only around', r3), t2040 = G('twenty forty', r3);
    const tFifty = G('fifty today', r4), tBefore = G('before you', r4), tRetire = G('retire', r4), tCaut = G('cautious', r5);
    const tEnd = G('end of next year', r6), tNext = G('next year', r6), tGame = G('any new video game', r7), tThrough = G('all the way through', r7);
    const tEven = G('Even Grand', r8), tGTA = G('Grand Theft', r8), tSix = G('Auto Six', r8) + .28;
    const SCR = [560, 236, 800, 450], YL = 720;   // the game screen · your line
    const mSlide = tNot + .55, und0 = tNot + .35, und1 = tQuiet + .25, ax0 = r3 - .1, ax1 = r3 + .75;
    shots.push({ id: '5.01', pre: K.midroll(Tm, R, 4, '5.01'),
      out: { k: 'portal', lead: .75, dur: 1.25, ease: sineIO, fadeFrom: .12, fadeTo: .5, radius: 16, win: SCR },
      draw(ctx, t) {
        Q.grd(ctx, t);
        // ---- 5.01 Marcus's card, struck, slides away left
        const sl = expoIn(span(t, mSlide, mSlide + .75));
        if (sl < 1) { ctx.save(); ctx.translate(-sl * 1150, 0); ctx.globalAlpha *= 1 - span(sl, .55, 1);
          Q.glowT(ctx, 'Gary Marcus', 960, 560, { size: 132, serif: true, align: 'center', glow: true });
          caps(ctx, 'PROFESSOR EMERITUS, NYU', 960, 628, 1, { size: 24, col: INK.sub, align: 'center', spacing: .2 }); ctx.restore(); }
        lab(ctx, 'NOT MARCUS', 960, 400, t, tNot + .05, { gold: true, size: 30, t1: mSlide + .45 });
        // ---- the one gold line: strike → Erdil's underline → the year axis
        const s1 = Q.qo(span(t, tCut, tNot + .1)), u2 = quartIO(span(t, und0, und1)), u3 = quartIO(span(t, ax0, ax1));
        let L = [600, 528, lerp(600, 1322, s1), 520];
        L = Q.rl(L, [700, 594, 1220, 594], u2); L = Q.rl(L, [AX.x0, AX.y, axX(2046.4), AX.y], u3);
        const z6 = span(t, r6 - .1, tNext + .45), gone7 = span(t, r7 - .35, r7 + .35);
        if (u3 >= 1) { L[0] = axX(2026, z6); L[2] = Math.min(W + 200, axX(2046.4, z6)); }
        ctx.save(); ctx.globalAlpha *= 1 - gone7; ctx.translate(0, 40 * expoIn(gone7));
        gline(ctx, L[0], L[1], L[2], L[3], 1, { col: mixHex(GOLD.mark, '#b9bccf', u3), w: lerp(5, 3, u3), glow: u3 < 1, a: lerp(1, .7, u3) });
        // ---- 5.02 Erdil
        lab(ctx, 'A QUIETER ONE', 960, 446, t, tQuiet, { col: INK.sub, size: 24, t1: r3 - .25 });
        say(ctx, 'Ege Erdil', 960, 560, 132, t, tEge, { align: 'center', t1: r3 - .2 });
        lab(ctx, 'RESEARCHER · GOOGLE DEEPMIND', 960, 652, t, tRes, { size: 24, t1: r3 - .15 });
        const ea = env(t, tEge - .15, r3 + .5, .7, .5);
        if (ea > 0) { ctx.save(); ctx.globalAlpha *= ea; K.halo(ctx, 1480, 700, 260, .16, P.blue0, '#9db8ff'); K.other(ctx, 1480, 806 + (1 - ea) * 24, 270, t, { dir: -1, pose: 'stand', back: .35 }); ctx.restore(); }
        // ---- 5.03 the axis, the machines' line to 2040
        const tu = span(t, r3 + .15, r3 + 1.0);
        if (tu > 0) {
          Q.axis(ctx, t, { u: tu, z: z6, noLine: true, dec: span(t, tEnd - .1, tEnd + .4) });
          const m = sineIO(span(t, tTake - .2, t2040 + .05)), mx0 = axX(2027, z6), mx1 = axX(2040, z6);
          const head = Q.cline(ctx, [[mx0, AX.y], [mx1, AX.y]], m, { w: 6, a: 1 - z6 });
          if (head && m > 0) K.machine(ctx, head[0], AX.y, 13, t, { pupil: false, think: .6, a: span(m, 0, .08) * (1 - z6) });
          lab(ctx, 'ALL OUR WORK', axX(2033.5, z6), AX.y - 34, t, tAll, { col: CYAN.body, size: 24, a: 1 - z6 });
          // Erdil's forecast pin at 2040 + labels
          const pu = span(t, t2040 - .4, t2040 + .25), px = axX(2040, z6);
          pin(ctx, px, AX.y - 2, pu, { r: 11, len: 42, col: GOLD.lit, a: 1 - z6 });
          say(ctx, '2040', px, AX.y - 74, 92, t, t2040, { align: 'center', warm: .55, a: 1 - z6 });
          lab(ctx, 'ONLY AROUND', px, AX.y - 168, t, tOnly, { size: 24, t1: tCaut - .35 });
          lab(ctx, 'THE CAUTIOUS ONE', px, AX.y - 168, t, tCaut - .05, { gold: true, size: 24, a: 1 - z6 });
          ring(ctx, px, AX.y - 44, 22, span(t, tCaut - .1, tCaut + .5), { w: 3, a: 1 - z6 });
          src(ctx, 'SOURCE · DWARKESH PODCAST, NOV 2026', t, t2040 - .2, r6 + .2);
          // ---- 5.05 the other forecasts land (faster ones, to the left)
          [[2027, 'CLARK'], [2028.4, ''], [2030, '']].forEach(([yr, nm], i) => { const u = span(t, r5 - .1 + i * .1, r5 + .35 + i * .1);
            pin(ctx, axX(yr, z6), AX.y - 2, u, { r: 8, len: 30, col: STEEL.lit, a: 1 - z6 * (yr < 2028 ? 0 : 1) });
            if (nm) lab(ctx, nm, axX(yr, z6), AX.y - 58, t, r5 + .05, { size: 18, col: INK.sub, a: 1 - z6 }); });
          // ---- 5.04 your line: 50 today → retirement ≈ 2043
          const ya = 1 - span(t, r6 - .2, r6 + .35);
          if (ya > 0) { ctx.save(); ctx.globalAlpha *= ya;
            const yu = span(t, r4 - .25, r4 + .35), lu = sineIO(span(t, tFifty - .1, tRetire + .1));
            if (yu > 0) { ctx.save(); ctx.globalAlpha *= yu; K.you(ctx, axX(2026), YL + (1 - yu) * 20, 104, t, { pose: 'look' }); ctx.restore(); }
            gline(ctx, axX(2026) + 26, YL, axX(2043), YL, lu, { w: 4 });
            lab(ctx, '50 TODAY', axX(2026), YL + 52, t, tFifty, { gold: true, size: 22 });
            const ru = span(t, tRetire - .2, tRetire + .3); if (ru > 0) { gline(ctx, axX(2043), YL + 14, axX(2043), YL - 22, ru, { w: 4 }); }
            lab(ctx, 'RETIREMENT ≈ 2043', axX(2043) + 22, YL + 8, t, tRetire - .1, { size: 22, align: 'left' });
            const du = span(t, tBefore - .25, tBefore + .35);
            gline(ctx, axX(2040), AX.y + 18, axX(2040), YL - 6, du, { w: 3, dash: [6, 8], col: GOLD.lit });
            if (du > 0) { ctx.save(); ctx.globalAlpha *= du; ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(axX(2040), YL, 7 * du, 0, 7); ctx.fill(); ctx.restore(); }
            lab(ctx, 'AGE 64', axX(2040), YL + 52, t, tBefore + .1, { size: 22, col: GOLD.lit });
            ctx.restore(); }
          // ---- 5.06 end of next year
          say(ctx, '2027', AX.zx0 - 34, AX.y + 14, 64, t, r6 + .25, { align: 'right', a: z6 });
          const eu = span(t, tEnd - .05, tEnd + .4), ex = axX(2028, z6);
          if (eu > 0) { ctx.save(); ctx.globalAlpha *= 1 - span(t, r7 - .3, r7); gline(ctx, ex, AX.y + 30, ex, AX.y - 60, eu, { w: 5 }); ctx.restore(); }
          lab(ctx, 'END OF NEXT YEAR', ex - 40, AX.y - 92, t, tEnd + .05, { gold: true, size: 26, align: 'right', t1: r7 - .4 });
        }
        ctx.restore();
        // ---- 5.07 the December tick grows into a game screen
        const g = quartIO(span(t, r7 - .3, r7 + .75));
        if (g > 0) {
          const rc = Q.rl([axX(2028, 1) - 3, AX.y - 60, 6, 90], SCR, g), rad = lerp(2, 16, g);
          Q.screen(ctx, rc[0], rc[1], rc[2], rc[3], { r: rad, glow: g, a: clamp(g * 3) });
          const dn = span(t, r8 - .25, tGTA + .3), rv = sineIO(span(t, tGame - .45, tThrough + .55));
          Q.drawMap(ctx, t, rc, { r: rad, fog: 1 - .35 * dn, reveal: rv, dense: dn, a: span(g, .35, 1), frame: false });
          if (g >= 1) {
            const pts = Q.mapPath(SCR), head = cline(ctx, pts, rv, { w: 4 });
            const ma = span(t, tGame - .6, tGame - .2);
            if (head && ma > 0) K.machine(ctx, head[0], head[1], 11, t, { pupil: false, think: .8, a: ma });
            const fp = pts[pts.length - 1]; Q.finish(ctx, fp[0], fp[1], 15, span(rv, .93, 1), t);
            if (dn > 0) { ctx.save(); ctx.globalAlpha *= dn * .55; ctx.fillStyle = '#050820'; Q.rr(ctx, SCR[0], SCR[1], SCR[2], SCR[3], 16); ctx.fill(); ctx.restore(); }
            Q.words(ctx, t, [['Even', tEven], ['GTA', tGTA], ['VI', tSix, .6]], 960, 500, 112, { align: 'center' });
          }
          lab(ctx, 'ANY NEW VIDEO GAME', 960, 186, t, tGame, { size: 28, t1: r8 - .15 });
          lab(ctx, 'ALL THE WAY THROUGH', 960, 776, t, tThrough, { gold: true, size: 28, t1: R['C1'] - .7 });
        }
      } });
  }

  // ================================================================ C1 · Erdil (clip slot) → PULL back into the TV of the Christmas room
  const { ROOM } = Q, r9 = r('5.09');
  const camB1 = (t) => Q.cam(t, [[r9 - .9, { x: 960, y: 540, z: 1 }], [r('5.10') + .6, { x: 1000, y: 552, z: 1.06 }, 's'], [r('5.11') + .7, { x: 1180, y: 552, z: 1.22 }, 'q'], [r('5.12') + 3.3, { x: 1320, y: 530, z: 1.42 }, 's']], .8);
  const tvScr = (t) => { const c = camB1(t), [x, y, w, h] = ROOM.tv, p0 = Q.toScr(c, x, y); return [p0[0], p0[1], w * c.z, h * c.z]; };
  shots.push(K.clipShot(Tm, R, 'C1', '5.09', { out: { k: 'pull', lead: .8, dur: 1.45, ease: sineIO, fadeFrom: .5, fadeTo: .97, radius: 10, win: tvScr } }));

  // ================================================================ B1 · 5.09–5.12 Christmas morning: a kid, a new game, the evening disappears
  {
    const r10 = r('5.10'), r11 = r('5.11'), r12 = r('5.12'), r13 = r('5.13');
    const tXmas = G('Christmas morning', r9), tTears = G('tears', r10), tGame = G('new game', r10), tFumb = G('fumbling', r11);
    const tClick = G('click', r12), tMap = G('map makes sense', r12), tEve = G('evening disappears', r12);
    const MAPIN = (rc) => [rc[0] + rc[2] * .0417, rc[1] + rc[3] * .0556, rc[2] * .9167, rc[3] * .8889];   // the same inset as the full-frame map of B2
    shots.push({ id: '5.09', out: { k: 'portal', lead: .9, dur: 1.3, ease: sineIO, fadeFrom: .1, fadeTo: .45, radius: 8, win: tvScr },
      draw(ctx, t) {
        const c = camB1(t), day = Q.key(t, [[r9, 0], [r11 + .2, .12], [tClick, .42, 's'], [tEve + .9, 1, 's']]), on = span(t, r11 - .5, r11 + .1);
        const tear = span(t, tTears - .05, tTears + 1.1), [kx, ky, kh] = ROOM.kid;
        Q.withCam(ctx, c, () => {
          Q.room(ctx, t, { day });
          Q.tree(ctx, ...ROOM.tree, t);
          Q.gift(ctx, 262, 800, 84, 60, PAPER.body); Q.gift(ctx, 352, 800, 70, 84, '#2a3a8c'); Q.gift(ctx, 520, 800, 96, 52, '#3a2a6c', GOLD.lit);
          const mess = 1 - quartIO(span(t, tClick - .05, tClick + .5)), lines = span(t, tMap - .1, tMap + 1.4);
          Q.tvSet(ctx, ROOM.tv, t, { glow: .4 + .9 * on, on: 1, draw: (cx, rc) => {
            const sb = 1 - on; if (sb > 0) { cx.save(); cx.globalAlpha *= sb; K.halo(cx, rc[0] + rc[2] / 2, rc[1] + rc[3] / 2, rc[2] * .6, .25 + .08 * Math.sin(t * 1.7), P.blue0, '#bcd6ff'); cx.restore(); }
            if (on > 0) { cx.save(); cx.globalAlpha *= on; Q.drawMap(cx, t, MAPIN(rc), { mess, lines, frame: false }); cx.restore(); } } });
          Q.bigGift(ctx, ...ROOM.gift, t, tear);
          // the kid: reaches into the gift, then holds the controller (hands meet at the chest), leans in when it clicks
          const reach = span(t, tTears - .7, tTears - .15) * (1 - span(t, tTears + .5, tTears + 1.1)), hold = span(t, r11 - .7, r11 - .1);
          const lean = .22 * reach + .07 * Q.pulse(t, tClick - .1, .9) + .04 * Math.sin(t * 1.9) * span(t, tMap, tMap + 1);
          const hands = K.other(ctx, kx, ky, kh, t, { dir: 1, lean, back: .55, look: .15 * hold, armR: [lerp(.2, 1.25, reach) * (1 - hold) + .62 * hold, lerp(.1, 1.45, reach) * (1 - hold) + 2.2 * hold], armL: [lerp(-.2, 1.05, reach) * (1 - hold) + .5 * hold, lerp(-.1, 1.3, reach) * (1 - hold) + 2.05 * hold] });
          if (hold > 0) { const hx = (hands.R[0] + hands.L[0]) / 2, hy = (hands.R[1] + hands.L[1]) / 2; ctx.save(); ctx.globalAlpha *= hold; Q.pad(ctx, hx + 4, hy, 17, -.05); ctx.restore();
            const ck = span(t, tClick - .04, tClick + .55); if (ck > 0 && ck < 1) { Q.ring(ctx, hx + 4, hy, 14 + 46 * expoOut(ck), 1, { col: CYAN.core, w: 3, a: 1 - ck }); K.halo(ctx, hx + 4, hy, 60, .5 * (1 - ck), CYAN.body, CYAN.core); } }
          // an hour of fumbling: question marks rise from the kid (staggered), gone when it clicks
          for (let i = 0; i < 3; i++) { const t0 = r11 - .1 + i * .55, u = span(t, t0, t0 + 1.5) * (1 - span(t, tClick - .3, tClick + .1)); if (u <= 0) continue;
            Q.glowT(ctx, '?', kx - 40 + i * 42, ky - kh - 30 - 70 * sineIO(span(t, t0, t0 + 2.2)), { size: 54, serif: true, col: P.cream, a: Math.sin(Math.PI * clamp(u * 1.1)) * .9, align: 'center' }); }
        });
        Q.lab(ctx, 'CHRISTMAS MORNING', 1290, 150, t, tXmas, { gold: true, t1: r10 - .1 });
        Q.lab(ctx, 'A NEW GAME', 1290, 150, t, tGame, { t1: r11 - .25 });
        Q.lab(ctx, 'AN HOUR OF FUMBLING', 1290, 150, t, tFumb - .1, { t1: r12 + .05 });
        Q.lab(ctx, 'THE EVENING DISAPPEARS', 1290, 150, t, tEve, { gold: true, t1: r13 - 1.0 });
      } });
  }

  // ================================================================ B2 · 5.13–5.17 the machine in a world it has never seen → your world
  {
    const r13 = r('5.13'), r14 = r('5.14'), r15 = r('5.15'), r16 = r('5.16'), r17 = r('5.17'), r18 = r('5.18');
    const tNever = G('never seen', r13), tTraf = G('Traffic', r14), tShops = G('shops', r14), tStr = G('strangers', r14), tStory = G('a story', r14);
    const tLearn = G('learns the streets', r15), tRules = G('works out the rules', r15), tFin = G('finishes', r15), tMan = G('manual', r16);
    const tGame = G('with a game', r17), tYour = G('your world', r17);
    const MR = [80, 60, 1760, 990], pts0 = Q.mapPath(MR), fp = pts0[pts0.length - 1];
    const rvK = [[r13 - 1, 0], [r13 + 1.1, .05], [tTraf - .35, .13], [tTraf + .25, .18], [tShops + .25, .32], [tStr + .25, .5], [tStory + .25, .69], [tFin, 1, 's']];
    const HX = 600, HB = 842, HS = 60, OFX = 860, OFB = 842;
    const discAt = (t) => Q.along(pts0, Q.key(t, rvK));
    const camB2 = (t) => {   // carrier-driven: the look target trails the disc (mean of its last 0.4 s), clamped so the map edge stays outside
      let sx = 0, sy = 0; for (let k = 0; k < 5; k++) { const p0 = discAt(t - .1 * k); sx += p0[0]; sy += p0[1]; } sx /= 5; sy /= 5;
      const z = Q.key(t, [[r13 + .4, 1], [r13 + 2.6, 1.16], [tStory + .5, 1.16], [tFin + .9, 1.0], [tGame + .3, 1.0], [tYour + .8, 1.34, 'q']]);
      const fw = Q.key(t, [[r13 + .4, 0], [r13 + 2.4, 1], [tFin - .3, 1], [tFin + .9, 0]]), hw = sineIO(span(t, tGame + .3, tYour + .8));
      const hx = W / 2 / z, hy = H / 2 / z, cx = clamp(lerp(960, sx, fw), MR[0] + hx - 30, MR[0] + MR[2] - hx + 30), cy = clamp(lerp(540, sy, fw), MR[1] + hy - 20, MR[1] + MR[3] - hy + 20);
      return { x: lerp(cx, HX + 60, hw) + K.drift(t, 5, 1.3), y: lerp(cy, HB - 70, hw) + K.drift(t, 3, 4.1), z: z * (1 + .004 * Math.sin(t * .43)) };
    };
    const hwin = (t) => { const c = camB2(t), [x, y, w, h] = Q.HOUSE_WIN(HX, HB, HS), p0 = Q.toScr(c, x, y); return [p0[0], p0[1], w * c.z, h * c.z]; };
    shots.push({ id: '5.13', out: { k: 'portal', lead: .9, dur: 1.35, ease: sineIO, fadeFrom: .12, fadeTo: .5, radius: 3, win: hwin },
      draw(ctx, t) {
        const c = camB2(t), rv = Q.key(t, rvK), wo = quartIO(span(t, tGame + .5, tYour + .3)), fog = span(t, r13 - .9, r13 + .3) * (1 - span(t, tFin - .2, tFin + .8));
        const lines = span(t, tLearn - .1, tLearn + 1.5), pts = Q.mapPath(MR, wo), head = Q.along(pts0, rv);
        ctx.fillStyle = '#05081e'; ctx.fillRect(-W, -H, 3 * W, 3 * H);
        Q.withCam(ctx, c, () => {
          Q.drawMap(ctx, t, MR, { fog, reveal: rv, lines, world: wo, frame: false });
          // 5.14 what a world has: traffic, shops, strangers, a story (each where the explorer has just been)
          const ia = 1 - span(t, tGame, tGame + .6);
          if (ia > 0) { ctx.save(); ctx.globalAlpha *= ia;
            const tu = span(t, tTraf - .15, tTraf + .35); if (tu > 0) { ctx.save(); ctx.globalAlpha *= tu; for (let i = 0; i < 2; i++) { const xx = 300 + ((t * 70 + i * 190) % 380); Q.car(ctx, xx, 763 + (i ? 12 : -12), 17, i ? Math.PI : 0, t); } ctx.restore(); }
            const su = span(t, tShops - .15, tShops + .35); if (su > 0) { ctx.save(); ctx.globalAlpha *= su; ctx.translate(590, 742); ctx.scale(su, su); Q.shop(ctx, 0, 0, 42); ctx.restore(); }
            const pu = span(t, tStr - .15, tStr + .35); if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; K.halo(ctx, 880, 450, 120, .25, P.blue0, '#cfe0ff'); [[832, 1], [878, -1], [928, -1]].forEach(([xx, d], i) => K.other(ctx, xx + Math.sin(t * .8 + i) * 6, 482, 80, t, { dir: d, back: .9 })); ctx.restore(); }
            const qu = span(t, tStory - .15, tStory + .45); if (qu > 0) { ctx.save(); ctx.globalAlpha *= qu; Q.quest(ctx, 1246, 380, 22 * expoOut(qu), t); ctx.restore(); }
            // 5.15 the rules: small lights at the crossings blink on one by one
            const ru = span(t, tRules - .1, tRules + .8); if (ru > 0) for (let i = 1; i < 8; i++) for (let j = 1; j < 7; j++) { const k = clamp(ru * 14 - ((i * 3 + j * 5) % 14)); if (k <= 0) continue; const [px, py] = Q.mapPt(MR, i, j, wo);
              ctx.fillStyle = rgba((i + j) % 2 ? GOLD.lit : CYAN.body, .85 * k); ctx.beginPath(); ctx.arc(px, py, 4.5, 0, 7); ctx.fill(); }
            ctx.restore(); }
          // the explorer line + the disc (B2 is its world)
          const la = 1 - span(t, tGame, tGame + .7); Q.cline(ctx, pts0, rv, { w: 5, a: la });
          ctx.save(); ctx.globalAlpha *= la; Q.finish(ctx, fp[0], fp[1], 24, span(t, tFin - .15, tFin + .5), t); ctx.restore();
          // 5.16 nobody hands it a manual: an open booklet drops in, claps shut, is struck out
          const ba = 1 - span(t, r17 - .2, r17 + .3); if (ba > 0) Q.manual(ctx, 1480, 262, 200, 136, t, { u: span(t, r16 - .15, r16 + .35), close: span(t, tMan - .35, tMan + .15), strike: span(t, tMan + .1, tMan + .45), a: ba });
          // 5.17 your world: home + office grow from the blocks, the disc flies to your home
          const hu = span(t, tYour - .6, tYour + .2);
          if (hu > 0) { ctx.save(); ctx.globalAlpha *= hu; ctx.translate(HX, HB); ctx.scale(1, expoOut(hu)); ctx.translate(-HX, -HB); Q.house(ctx, HX, HB, HS, span(t, tYour, tYour + .5), t); ctx.restore();
            ctx.save(); ctx.globalAlpha *= hu; ctx.translate(OFX, OFB); ctx.scale(1, expoOut(span(t, tYour - .4, tYour + .4))); ctx.translate(-OFX, -OFB); Q.office(ctx, OFX, OFB, 110, 170, t); ctx.restore();
            ctx.save(); ctx.globalAlpha *= span(t, tYour, tYour + .5); K.you(ctx, HX - 92, HB + 4, 54, t, { pose: 'look', dir: 1 }); ctx.restore(); }
          const fly = sineIO(span(t, tGame + .2, tYour + .5)), arc = Math.sin(Math.PI * fly) * -160;
          const dx = lerp(head[0], HX + 150, fly), dy = lerp(head[1], HB - 120, fly) + arc;
          K.machine(ctx, dx, dy, 18, t, { pupil: false, think: .7, a: span(t, r13 - .8, r13 + .2) });
        });
        Q.lab(ctx, 'A WORLD IT HAS NEVER SEEN', 960, 150, t, tNever - .1, { t1: r14 - .2 });
        const tagAt = (s0, x, y, t0) => { const p = Q.toScr(c, x, y); Q.lab(ctx, s0, p[0], p[1], t, t0, { size: 22, t1: r15 + .1 }); };
        tagAt('TRAFFIC', 490, 820, tTraf); tagAt('SHOPS', 590, 690, tShops); tagAt('STRANGERS', 880, 372, tStr); tagAt('A STORY', 1300, 336, tStory);
        Q.lab(ctx, 'IT LEARNS THE STREETS', 960, 150, t, tLearn, { t1: tRules - .3 });
        Q.lab(ctx, 'WORKS OUT THE RULES', 960, 150, t, tRules, { t1: r16 - .2 });
        { const p = Q.toScr(c, fp[0], fp[1] + 62); Q.lab(ctx, 'FINISHES', p[0], p[1], t, tFin, { gold: true, size: 24, t1: r16 + .2 }); }
        { const p = Q.toScr(c, 1430, 446); Q.lab(ctx, 'NO MANUAL', p[0], p[1], t, tMan + .05, { size: 24, t1: r17 - .1 }); }
        Q.lab(ctx, 'IF IT CAN DO THAT WITH A GAME', 960, 150, t, tGame - .2, { t1: tYour - .3 });
        Q.lab(ctx, 'IT COULD DO IT WITH YOUR WORLD, TOO', 960, 150, t, tYour, { gold: true, t1: r18 - .8 });
      } });
  }

  // ================================================================ B3 · 5.18–5.20 the tax form, the office software, the part you look forward to
  {
    const r18 = r('5.18'), r19 = r('5.19'), r20 = r('5.20'), r21 = r('5.21');
    const tTax = G('tax form', r18), tDread = G('dread', r18), tSoft = G('software', r19), tAvoid = G('avoids', r19), tFwd = G('look forward', r20);
    const FORM = [910, 180, 340, 450], MON = [1080, 330, 480, 270], BADGE = [MON[0] + MON[2] - 40, MON[1] + 40, 30];
    const camB3 = (t) => Q.cam(t, [[r18 - 1, { x: 1080, y: 405, z: 1.45 }], [r19 - .2, { x: 1110, y: 420, z: 1.48 }], [r19 + .7, { x: 1320, y: 462, z: 1.62 }, 'q'], [r20 - .1, { x: 1320, y: 462, z: 1.6 }], [r20 + 1.6, { x: 1090, y: 505, z: 1.16 }, 'q']], .7);
    const bc = (t) => { const c = camB3(t), p0 = Q.toScr(c, BADGE[0], BADGE[1]); return [p0[0], p0[1], BADGE[2] * c.z]; };
    shots.push({ id: '5.18', out: { k: 'iris', lead: .55, dur: 1.2, c: bc, flare: [GOLD.core, GOLD.mark] },
      draw(ctx, t) {
        const c = camB3(t), m = quartIO(span(t, r19 - .35, r19 + .55)), fill = span(t, tTax - .2, tDread + .6);
        ctx.fillStyle = '#0a0d30'; ctx.fillRect(-W, -H, 3 * W, 3 * H);
        Q.withCam(ctx, c, () => {
          ctx.fillStyle = lin(ctx, 0, 0, 0, 770, [[0, '#0b1038'], [1, '#18143e']]); ctx.fillRect(-200, -200, W + 400, 970);
          K.halo(ctx, 1660, 420, 700, .22, '#f0b46a', '#ffe0a8');   // desk lamp light
          ctx.fillStyle = '#0d1236'; ctx.fillRect(-200, 770, W + 400, 500); ctx.fillStyle = '#26204a'; ctx.fillRect(420, 760, 1400, 22);
          // desk lamp
          ctx.strokeStyle = '#2a2350'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1700, 760); ctx.lineTo(1660, 560); ctx.lineTo(1740, 470); ctx.stroke();
          ctx.fillStyle = '#2a2350'; ctx.beginPath(); ctx.moveTo(1700, 430); ctx.lineTo(1800, 470); ctx.lineTo(1760, 520); ctx.closePath(); ctx.fill(); K.halo(ctx, 1770, 510, 120, .5, GOLD.base, GOLD.core);
          // monitor
          ctx.fillStyle = '#05081e'; ctx.fillRect(MON[0] + MON[2] / 2 - 18, MON[1] + MON[2] * .56, 36, 760 - MON[1] - MON[2] * .56); ctx.fillRect(MON[0] + MON[2] / 2 - 90, 748, 180, 14);
          Q.screen(ctx, MON[0], MON[1], MON[2], MON[3], { r: 8, glow: .6 * m + .3 * span(t, r20, r20 + 1) });
          // you, leaning back (5.20): the desk hides the legs; the chair behind
          const ya = span(t, r20 - .3, r20 + .8), lean = -.2 * ya2(t);
          if (ya > 0) { ctx.save(); ctx.globalAlpha *= ya; ctx.fillStyle = '#100c2c'; rr0(ctx, 690, 520, 150, 260, 30); K.you(ctx, 812, 930, 330, t, { dir: 1, lean, look: .1 + .3 * ya2(t), armR: [lerp(.9, .32, ya2(t)), lerp(1.4, .5, ya2(t))], armL: [lerp(.8, .26, ya2(t)), lerp(1.3, .42, ya2(t))] }); ctx.restore();
            ctx.fillStyle = '#26204a'; ctx.fillRect(420, 760, 1400, 22); ctx.fillStyle = '#0d1236'; ctx.fillRect(420, 782, 1400, 400); }
          // the paper form becomes the program window
          const rc = Q.rl(FORM, MON, m);
          if (m < 1) Q.form(ctx, rc[0], rc[1], rc[2], rc[3], fill, t, { a: 1 - span(m, .55, 1), rot: -.02 * (1 - m) });
          if (m > .4) { const hot = span(t, tSoft, tAvoid + .9), k = Math.floor(hot * 9); Q.software(ctx, rc[0], rc[1], rc[2], rc[3], t, { a: span(m, .4, .85), hot: hot > 0 && hot < 1 ? [k % 2, (k * 3) % 7] : null, hotA: 1 - span(t, tAvoid + .8, tAvoid + 1) }); }
          // the machine working: a small disc moving down the fields, then clicking through the program
          const fy = rc[1] + rc[3] * (.24 + .6 * fill), dA = span(t, r18 - .6, r18) * (1 - span(t, r20 + .2, r20 + .8));
          const dx = lerp(rc[0] + rc[2] + 30, MON[0] + MON[2] * .83, m), dy = lerp(fy, MON[1] + MON[3] * (.25 + .5 * span(t, tSoft, tAvoid + .9)), m);
          K.machine(ctx, dx, dy, 13 / Math.max(1, c.z * .8), t, { pupil: false, think: .8, a: dA });
          // done: a gold tick badge on the screen (5.20)
          const bu = span(t, tFwd - .6, tFwd); if (bu > 0) { ctx.fillStyle = rgba(GOLD.mark, .25 * bu); ctx.beginPath(); ctx.arc(BADGE[0], BADGE[1], BADGE[2] * back(bu), 0, 7); ctx.fill(); Q.ring(ctx, BADGE[0], BADGE[1], BADGE[2], bu, { w: 3 }); Q.tick(ctx, BADGE[0], BADGE[1] + 2, 30, span(t, tFwd - .3, tFwd + .2)); }
        });
        Q.lab(ctx, 'THE TAX FORM YOU DREAD', 960, 132, t, tTax - .05, { t1: r19 - .25 });
        Q.lab(ctx, 'THE SOFTWARE YOUR OFFICE AVOIDS', 960, 132, t, tSoft - .05, { t1: r20 - .1 });
        Q.lab(ctx, 'YOU MIGHT LOOK FORWARD TO IT', 960, 132, t, tFwd - .1, { gold: true, t1: r21 - .5 });
      } });
  }
  function rr0(ctx, x, y, w, h, r0) { Q.rr(ctx, x, y, w, h, r0); ctx.fill(); }
  const tFwd2 = G('look forward', r('5.20')), ya2 = (t) => sineIO(span(t, r('5.20') + .5, tFwd2 + .3));
  const back = K.back;

  // ================================================================ B4 · 5.21–5.22 Clark's ten years in one → ten years in six months?
  {
    const r21 = r('5.21'), r22 = r('5.22'), tWild = G('wilder', r21), tTen = G('ten years in one', r21), tSix = G('six months', r22);
    shots.push({ id: '5.21', out: { k: 'portal', lead: .7, dur: 1.2, ease: sineIO, fadeFrom: .15, fadeTo: .5, radius: 6, win: [Q.CARD[0], Q.CARD[1], Q.CARD[2] / 2, Q.CARD[3]] },
      draw(ctx, t) {
        Q.grd(ctx, t);
        const u = span(t, r21 - .3, tTen + .2), half = span(t, tSix - .9, tSix + .35);
        Q.yearCard(ctx, t, { u, half });
        Q.lab(ctx, 'CLARK', Q.CARD[0], Q.CARD[1] - 30, t, tTen - .5, { size: 22, align: 'left', col: INK.sub, t1: r22 + .1 });
        Q.say(ctx, [['10 years in ', 0], ['1', .7]], 960, 320, 84, t, tTen, { align: 'center', t1: r22 - .05 });
        Q.lab(ctx, 'SOMETHING WILDER', 960, 214, t, tWild - .1, { size: 22, col: INK.sub, t1: r22 - .1 });
        Q.say(ctx, [['10 years in ', 0], ['6 months', .7], ['?', 1]], 960, 320, 84, t, tSix - .25, { align: 'center' });
      } });
  }

  // ================================================================ C3 · Erdil (clip slot) → PULL back into the band of his answer (10–20 %)
  { const b = Q.BAND(); shots.push(K.clipShot(Tm, R, 'C3', '5.23', { into: [b[0], b[1], b[2]] })); }

  // ================================================================ B5 · 5.23–5.28 not a yes · won't rule it out · Marcus will · the verdict · across the board
  {
    const r23 = r('5.23'), r24 = r('5.24'), r25 = r('5.25'), r26 = r('5.26'), r27 = r('5.27'), r28 = r('5.28'), r29 = r('5.29');
    const tYes = G('not a yes', r23), tRule = G('rule it out', r24), tGary = G('Gary Marcus', r25), tWill = G('will', tGary + .3), tVer = G('verdict', r26), tBlunt = G('blunt', r26);
    const QW = ['We', 'will', 'not', 'get', 'artificial', 'general', 'intelligence', 'in'], qt = []; let after = r27;
    for (const w of QW) { const tw = G(w, after); qt.push(tw); after = tw + .05; }
    const t27 = G('twenty twenty-seven', r27), tWhat = G('what we can', r28), tAcross = G('across the board', r28);
    const land = tVer - .02, SL = [360, 300, 1200, 380];
    shots.push({ id: '5.23', out: { k: 'cut' },
      draw(ctx, t) {
        const shake = Math.sin(t * 90) * 7 * (1 - span(t, land, land + .4)) * span(t, land - .02, land);
        const c = Q.cam(t, [[r23, Q.HOME]], 1);
        Q.grd(ctx, t);
        Q.withCam(ctx, { x: c.x, y: c.y + shake, z: c.z }, () => {
          // the bar (fades down when the verdict lands)
          const bx = span(t, land - .35, land + .02), ba = 1 - bx;
          if (ba > 0) { ctx.save(); ctx.globalAlpha *= ba; ctx.translate(0, 70 * bx * bx);
            Q.probBar(ctx, t, { u: span(t, r23 - .9, r23 + .4) });
            Q.band(ctx, t, { cool: .7 * span(t, tGary, tGary + .6) });
            Q.say(ctx, '10–20 %', Q.pbX(15), Q.PB.y - 80, 60, t, r23 + .1, { align: 'center' });
            // not a yes: a blue-grey bracket from the band to YES
            const yu = span(t, tYes - .3, tYes + .5); Q.gline(ctx, Q.pbX(20) + 20, Q.PB.y - 74, Q.pbX(100), Q.PB.y - 74, yu, { col: STEEL.lit, w: 2, glow: false });
            Q.lab(ctx, 'NOT A YES', Q.pbX(60), Q.PB.y - 96, t, tYes, { col: STEEL.lit, size: 24 });
            // won't rule it out: a gold bracket from NO to the band
            const nu = span(t, tRule - .3, tRule + .4); Q.gline(ctx, Q.pbX(0), Q.PB.y + 104, Q.pbX(10), Q.PB.y + 104, nu, { w: 3 });
            Q.lab(ctx, "HE WON'T RULE IT OUT", Q.pbX(5) - 40, Q.PB.y + 150, t, tRule, { gold: true, size: 24, align: 'left' });
            // Gary Marcus will: a heavy pin at 0 %
            Q.pin(ctx, Q.pbX(0), Q.PB.y - 4, span(t, tGary - .3, tGary + .25), { r: 15, len: 58, col: GOLD.mark });
            Q.say(ctx, 'Gary Marcus', Q.pbX(0) - 10, Q.PB.y - 170, 76, t, tGary + .05, { align: 'left' });
            Q.say(ctx, 'will.', Q.pbX(0) - 10 + K.measure('Gary Marcus ', 76, true), Q.PB.y - 170, 76, t, tWill, { align: 'left', warm: .9 });
            ctx.restore(); }
          // the verdict: a heavy paper slab drops and lands (squash, shake, dust); it carries the quote
          const fall = span(t, land - .65, land), sq = Q.pulse(t, land, .28), col = sineIO(span(t, r28 - .2, r28 + .45));
          if (fall > 0 && col < 1) {
            const yy = lerp(-SL[3] - 30, SL[1], fall * fall), sx = 1 + .03 * sq, sy = 1 - .06 * sq;
            ctx.save(); ctx.translate(960, yy + SL[3]); ctx.scale(sx, sy); ctx.translate(-960, -(yy + SL[3]));
            // 5.28: the slab folds down into the board line (its baseline becomes the line under the skills)
            if (col > 0) { ctx.translate(960, Q.BOARD.y); ctx.scale(lerp(1, (Q.BOARD.x1 - Q.BOARD.x0) / SL[2], col), Math.max(1 - col, .004)); ctx.translate(-960, -Q.BOARD.y); }
            Q.paper(ctx, SL[0], yy, SL[2], SL[3], { r: 6, draw: (cx, w, h) => {
              cx.fillStyle = PAPER.ink; cx.fillRect(60, 56, 120 + 240 * expoOut(span(t, tBlunt - .1, tBlunt + .4)), 5); K.T(cx, 'THE VERDICT', 60, 44, { size: 20, weight: 600, col: PAPER.ink2, spacing: .2 });
              K.T(cx, '“', 14, 290, { size: 300, serif: true, col: rgba(GOLD.mark, .2) });
              const line1 = [['“We', 0], ['will', 1], ['not', 2], ['get', 3], ['artificial', 4], ['general', 5]], line2 = [['intelligence', 6], ['in', 7]];
              let xx = 60; for (const [w0, i] of line1) { const u = span(t, qt[i] - .08, qt[i] + .3); if (u > 0) Q.mline(cx, [[w0, 0]], xx, 170, 72, 1 - (1 - u) ** 3, { col: PAPER.ink, glow: false }); xx += K.measure(w0 + ' ', 72, true); }
              xx = 60; for (const [w0, i] of line2) { const u = span(t, qt[i] - .08, qt[i] + .3); if (u > 0) Q.mline(cx, [[w0, 0]], xx, 262, 72, 1 - (1 - u) ** 3, { col: PAPER.ink, glow: false }); xx += K.measure(w0 + ' ', 72, true); }
              const u7 = span(t, t27 - .08, t27 + .35); if (u7 > 0) Q.mline(cx, [['2027.”', 0]], xx, 262, 72, 1 - (1 - u7) ** 3, { col: '#9a6a12', glow: false });
              const wu = span(t, t27 + .5, t27 + 1); if (wu > 0) K.T(cx, 'GARY MARCUS · GITEX DUBAI, DEC 2026', 60, 334, { size: 20, weight: 600, col: PAPER.ink2, spacing: .16, a: wu });
            } });
            ctx.restore();
            if (sq > 0) for (let i = 0; i < 10; i++) { const k = span(t, land, land + .6), sd = i % 2 ? 1 : -1, px = 960 + sd * (SL[2] / 2 + 10 + k * (60 + i * 14)), py = SL[1] + SL[3] - k * (20 + (i % 5) * 9);
              ctx.fillStyle = rgba(PAPER.lit, .4 * (1 - k)); ctx.beginPath(); ctx.arc(px, py, 5 + i % 3 * 2, 0, 7); ctx.fill(); }
          }
          // across the board: what we can do, on one line; the machines' light reaches only some of it
          const sa = span(t, r28 - .2, r28 + .6);
          Q.skills(ctx, t, { a: sa, u: span(t, r28 + .2, r28 + 1.1), lit: [0, 2, 4].reduce((a0, i, j) => { a0[i] = span(t, tWhat - .3 + j * .12, tWhat + .2 + j * .12); return a0; }, []), fold: span(t, r29 - 1.15, r29 - .1) });
        });
        Q.lab(ctx, 'HIS VERDICT IS BLUNT', 960, 214, t, tVer - .05, { size: 24, col: INK.sub, t1: r27 - .2 });
        Q.src(ctx, 'SOURCE · GITEX DUBAI, DEC 2026', t, r27, r28 + .2);
        Q.lab(ctx, 'WHAT WE CAN DO', 960, 420, t, tWhat - .05, { t1: r29 - .55 });
        Q.lab(ctx, 'NOT ACROSS THE BOARD', 960, 716, t, tAcross - .05, { gold: true, t1: r29 - .35 });
      } });
  }

  const done = new Set(shots.map((s) => s.id).concat(['5.02', '5.03', '5.04', '5.05', '5.06', '5.07', '5.08', '5.10', '5.11', '5.12', '5.14', '5.15', '5.16', '5.17', '5.19', '5.20', '5.22', '5.24', '5.25', '5.26', '5.27', '5.28']));
  return [...shots, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
