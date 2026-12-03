// Film 88 · c05 (B2) · rows 3.12–3.24 · "the discovery you can read": the four papers, the lattice and the new lock, the 21, the two folders.
// Seam in (c04 → c05, 3.12 − .3): the empty night ground K.ground(ctx, t, { glow: [960, 470, 900, .5] }); the lamp cone comes on.
// S1 '3.12' THE LAMP: something real · four booklets rise out of the pool of light, calendar leaf MONDAY 30 NOV · they stand up into the
//    repository plate anthropics/formal-math · the README lines marked as spoken, the machine disc, the proof checked line by line
//    carrier: IRIS out of the last tick of the checker →
// S2 '3.16' THE OLD LOCK steps back, untouched (Monday's thin line passes it) · THE LATTICE grows, the NEW lock grows out of it, the line
//    looks for a way (wow) · it reaches the lock: can it open them? · the 21's statement rises (signature marks), NOT EVEN CLOSE, the
//    line falls back · the QUANTUM COMPUTER (chandelier of rings, shadow first) descends into the way · the lattice shrinks into the core of
//    a galaxy, the way to the lock runs once along its arms: "galactic" · a dashed shorter way: EXPECTED TO IMPROVE
//    carrier: SHRINK (B.shrinkInto: the whole picture becomes one of the four papers of the open folder) →
// S3 '3.23' TWO FOLDERS: the open one in the cone (PUBLISHED · 30 NOV) · the cone wanders to the sealed one (NOT PUBLISHED), push in on
//    the seal → HARD CUT (mid-roll 2) on the seal: c06 starts on the round seal of the US statement, same place, same size.
// On-screen wording: README of the repository (read in the original) · CIRG statement no. 1: only "galactic" is a quote, "not even
// close" is the narrator's summary (no quotation marks).
import * as K from '../lib/f88_kit.mjs';
import * as B from '../lib/f88_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, big, caps, OLD, NEW, CRIM, CYAN, INK, PAPER } = K;
const { zoom, io } = B;
export const SEAL = { x: 1290, y: 520, r: 48 };   // where the seal sits at the mid-roll cut (c06 matches it)
export default async function c05(Tm, R) {
  // ================================================================ S1 the lamp, the four papers, the repository
  const S1 = { id: '3.12', pre: .3, out: { k: 'iris', lead: .5, dur: 1.05, c: (t, s) => S1.tick || [1560, 770, 18] },
    draw(ctx, t, s) {
      const t13 = s.r('3.13'), t14 = s.r('3.14'), t15 = s.r('3.15'), tReal = s.w('real'), tMon = s.w('Monday'), tPart = s.w('first part'), tFour = s.w('four papers'), tMath = s.w('new mathematics');
      K.ground(ctx, t, { glow: [960, 470, 900, .5] });
      const z = 1 + .045 * sineIO(span(t, s.a, s.b + .5)), ZX = 960, ZY = 520; ctx.save(); zoom(ctx, z, ZX, ZY);
      const side = quartIO(span(t, t15 - .35, t15 + .75));   // 3.15: the plate moves to the left, the README comes in on the right
      // the lamp comes on right at the seam (B1's plate folds away upward): a narrow beam swings in from the right, finds its place, opens on "real"
      const on = smooth(span(t, s.a - .28, s.a + .5)), find = quartIO(span(t, s.a - .28, tReal + .1)), open = smooth(span(t, tReal - .3, tReal + .5));
      const coneA = (.6 * on + .4 * open) * (1 - .45 * bump(t, tReal - .05, .16)) * (1 - .55 * side);
      const coneX = lerp(lerp(1330, 960, find) + 26 * (1 - open) * Math.sin(t * 2.3), 520, side);
      K.lightCone(ctx, coneX, 640, lerp(150, 360, .35 * find + .65 * open), coneA);
      K.dust(ctx, 12, 120, coneX, 430, 300, 260, t, .55 * on * (1 - side), P.halo0);
      // 3.12 type
      big(ctx, [['Something ', 0], ['real', .9]], W / 2, 330, 130, span(t, tReal - .12, tReal + .4) * (1 - span(t, t13 - .3, t13)), { align: 'center' });
      // the repository plate (3.14) behind the booklets
      const up = quartIO(span(t, t14 - .3, t14 + .7)), pk = lerp(1, .64, side), pcx = lerp(960, 520, side), pcy = lerp(480, 500, side);
      ctx.save(); ctx.translate(pcx, pcy); ctx.scale(pk, pk); ctx.translate(-960, -480);
      const pu = span(t, t14 - .1, t14 + .6);
      B.plate(ctx, 470, 190, 980, 560, pu);
      if (pu > 0) {
        ctx.save(); ctx.globalAlpha = clamp(pu * 2); ctx.fillStyle = rgba('#7f93d6', .25); ctx.fillRect(470, 268, 980 * expoOut(pu), 2);
        ctx.fillStyle = rgba('#a9b2d8', .8); ctx.beginPath(); ctx.roundRect(504, 216, 26, 30, 4); ctx.fill(); ctx.restore();
        K.T(ctx, 'anthropics', 546, 242, { size: 26, weight: 500, col: INK.sub, a: pu }); K.T(ctx, '/', 546 + K.measure('anthropics', 26, false, 500) + 8, 242, { size: 26, weight: 500, col: INK.faint, a: pu });
        K.T(ctx, 'formal-math', 546 + K.measure('anthropics / ', 26, false, 500) + 6, 242, { size: 26, weight: 600, col: P.cream, a: pu });
        caps(ctx, 'PUBLIC', 1330, 240, span(t, t14 + .3, t14 + .7), { size: 16, col: P.halo0 });
        caps(ctx, 'LATTICES', 510, 316, span(t, t14 + .2, t14 + .6), { size: 22, col: P.cream });
        caps(ctx, 'FOUR PAPERS', 510, 716, span(t, tFour - .1, tFour + .4), { size: 22, col: P.halo0 }); caps(ctx, 'NEW MATHEMATICS', 1432 - K.capsW('NEW MATHEMATICS', 22), 716, span(t, tMath - .1, tMath + .4), { size: 22, col: P.cream });
      }
      // the four booklets: rise out of the pool of light (3.13), stand up into the plate (3.14)
      for (let i = 0; i < 4; i++) {
        const u = expoOut(span(t, tPart - .25 + i * .09, tPart + .45 + i * .09)); if (u <= 0) continue; const e = quartIO(span(t, t14 - .3 + i * .07, t14 + .6 + i * .07));
        const x = lerp(960 + (i - 1.5) * 185, 960 + (i - 1.5) * 220, e), y = lerp(610 + (1 - u) * 70, 508, e), w = lerp(168, 176, e), h = lerp(118, 236, e), rot = lerp((i - 1.5) * .09, 0, e);
        B.booklet(ctx, t, x, y, w, h, rot, i + 1, { a: clamp(u * 2) });
      }
      ctx.restore();
      // calendar leaf (3.13)
      B.calLeaf(ctx, t, 1590, 200, 190, 'MONDAY', '30', 'NOV 2026', span(t, tMon - .1, tMon + .5) * (1 - span(side, 0, .45)));
      // 3.15 the README, marked as spoken · the machine · the checker
      if (t > t15 - .3) {
        const RX = 930, tLab = s.w('According'), tCl = s.w('Claude'), tDis = s.w('discovered'), tWr = s.w('wrote'), tCh = s.w('check every'), tComp = s.w('computer');
        caps(ctx, 'ACCORDING TO THE LAB · README', RX, 250, span(t, tLab - .05, tLab + .4), { size: 20 });
        const q1 = span(t, tLab + .5, tLab + 1.0), l1 = '“The results were discovered by an', l2 = 'internal research Claude model.', sz = 46;
        K.mark(ctx, RX + K.measure('“The results were ', sz), 318, K.measure('discovered by an', sz), sz, span(t, tDis - .1, tDis + .5)); K.mark(ctx, RX, 376, K.measure(l2, sz), sz, span(t, tDis + .35, tDis + 1));
        big(ctx, l1, RX, 318, sz, q1, { glow: false }); big(ctx, l2, RX, 376, sz, span(t, tLab + .62, tLab + 1.12), { glow: false });
        K.machine(ctx, RX + K.measure(l2, sz) + 70, 360, 22 * back(span(t, tCl - .15, tCl + .45)), t, { a: span(t, tCl - .15, tCl + .2), think: 1 });
        const l3 = 'The formalization was written by AI models.”';
        K.mark(ctx, RX + K.measure('The formalization was ', sz), 456, K.measure('written by AI models', sz), sz, span(t, tWr - .05, tWr + .7));
        big(ctx, l3, RX, 456, sz, span(t, tWr - .5, tWr), { glow: false });
        // the checker: six lines of a proof, a scanning bar, a tick per line
        caps(ctx, 'A COMPUTER CHECKS EVERY STEP', RX, 540, span(t, tComp - .1, tComp + .4), { size: 20, col: P.halo0 });
        const rr = K.prng(77);
        for (let i = 0; i < 6; i++) {
          const y = 590 + i * 38, lu = expoOut(span(t, tComp - .2 + i * .07, tComp + .3 + i * .07)), tk = tCh - .25 + i * .3, ck = span(t, tk, tk + .3); let x = RX;
          if (lu <= 0) { for (let j = 0; j < 5; j++) rr(); continue; }
          K.T(ctx, String(i + 1).padStart(2, '0'), x, y + 7, { size: 16, weight: 600, col: INK.faint, a: lu }); x += 44;
          for (let j = 0; j < 5; j++) { const w = (40 + rr() * 90) * lu; K.uiBar(ctx, x, y - 5, w, 10, rgba(mixHex('#a9b2d8', P.core1, ck * .5), .3 + .35 * ck), lu, 5); x += w + 14; }
          K.uiCheck(ctx, RX + 610, y, 24, P.halo0, ck);
          if (ck > 0 && ck < 1) K.halo(ctx, RX + 610, y, 50, .5 * Math.sin(Math.PI * ck));
        }
        const sc = span(t, tCh - .3, tCh + 1.55); if (sc > 0 && sc < 1) { ctx.fillStyle = rgba(P.halo0, .22 * Math.sin(Math.PI * sc)); ctx.fillRect(RX + 36, 574 + sc * 6 * 38, 600, 4); }
        S1.tick = [ZX + (RX + 610 - ZX) * z, ZY + (590 + 5 * 38 - ZY) * z, 15];
      }
      ctx.restore();
    } };
  // ================================================================ S2 the old lock, the lattice, the new lock, the 21, the quantum computer, galactic
  const LAT = { x: 560, y: 205, w: 1280, h: 520 }, NL = { x: 1640, y: 345, w: 180 }, GX = { x: 1300, y: 440, R: 400 };
  const DOC = { x: 110, y: 150, w: 610, h: 640 };
  const S2 = { id: '3.16', out: { k: 'fn', lead: .5, dur: 1.2, fn: (ctx, u, dA, dB) => B.shrinkInto(ctx, u, [497, 280, 180, 101], dA, dB, { radius: 6 }) },
    draw(ctx, t, s) {
      const t17 = s.r('3.17'), t18 = s.r('3.18'), t19 = s.r('3.19'), t20 = s.r('3.20'), t21 = s.r('3.21'), t22 = s.r('3.22');
      const tNT = s.w('not touch'), tOld = s.w('old locks'), tNew = s.w('new ones'), tRep = s.w('replace'), tOpen = s.w('open them'), t21w = s.w('Twenty-one'), tNEC = s.w('not even close'), tQC = s.w('quantum computer'), tGal = s.w('galactic'), tExp = s.w('expect'), tImp = s.w('improve');
      K.ground(ctx, t, { glow: [lerp(760, 1200, smooth(span(t, t17 - .5, t17 + 1.5))), 470, 950, .5] });
      const push = 1 + .03 * sineIO(span(t, s.a, s.b)); ctx.save(); zoom(ctx, push, 1100, 460);
      const docU = span(t, t19 - .25, t19 + .65), wk = lerp(1, .82, quartIO(docU));          // 3.19: the world moves to the right, the statement rises left
      const gal = quartIO(span(t, t21 - .3, t21 + 1.0));                                      // 3.21: the lattice shrinks into the core of a galaxy
      const wpt = (x, y) => [1900 + (x - 1900) * wk, 440 + (y - 440) * wk];
      // ---- the galaxy (behind)
      B.spiral(ctx, GX.x, GX.y, GX.R, t, gal, 1);
      // ---- the lattice
      ctx.save(); zoom(ctx, wk * lerp(1, .16, gal), 1900, 440, lerp(1900, GX.x + (1900 - 1200) * .16, gal), lerp(440, GX.y, gal));
      const lu = span(t, t17 - .15, t17 + 1.5), node = K.lattice(ctx, t, { ...LAT, u: lu, a: 1 - .75 * gal });
      ctx.restore();
      const nd = (i, j) => { const p = node(i, j); return wpt(p[0], p[1]); };
      // ---- the old lock: steps back, untouched
      const stepB = quartIO(span(t, tOld - .1, tOld + .9)), oa = 1 - span(docU, .1, .6);
      const ox = lerp(600, 300, stepB), ow = lerp(300, 170, stepB), oy = lerp(500, 560, stepB);
      K.padlock(ctx, ox, oy + K.drift(t, 1.5, 3), ow, t, { mark: 'RSA', lit: lerp(1, .5, stepB), glow: .8 * (1 - stepB), a: oa });
      caps(ctx, 'THE OLD LOCKS · NOT TOUCHED', ox, oy - ow * 1.0 - 14, span(t, tNT - .05, tNT + .45) * oa, { size: 20, align: 'center' });
      // ---- the new lock grows out of the lattice
      const nlu = span(t, tNew - .25, tNew + .45), nk = back(nlu) * lerp(1, .5, gal), armEnd = B.spiralArm(GX.x, GX.y, GX.R, 1, .97, t * .02), nw0 = wpt(NL.x, NL.y);
      const nx = lerp(nw0[0], armEnd[0] + 30, gal), ny = lerp(nw0[1], armEnd[1] - 30, gal), nwid = NL.w * wk * nk;
      const hold = bump(t, tOpen + .32, .5);
      const lock = nlu > 0 ? K.padlock(ctx, nx, ny + K.drift(t, 1.5, 6), nwid, t, { kind: 'new', mark: 'dots', glow: .9, a: clamp(nlu * 2.5), pull: -nwid * .03 * hold }) : { hole: [nx, ny] };
      caps(ctx, 'THE NEW LOCKS', nx, ny - nwid * 1.02, span(t, tNew + .1, tNew + .5) * (1 - gal), { size: 20, align: 'center', col: NEW.lit });
      caps(ctx, 'BUILT TO REPLACE THE OLD', nx, ny + nwid * .62 + 30, span(t, tRep - .1, tRep + .4) * (1 - span(t, t20 - .3, t20)), { size: 18, align: 'center' });
      // ---- Monday's thin line: passes the old lock, looks for a way through the lattice, reaches the new lock, falls back
      const pathA = [[-80, 800], [160, 772], [330, 742], [470, 700]], pathL = [[1, 6], [2, 5], [3, 5], [4, 3], [6, 4], [7, 2], [9, 3], [10, 1], [12, 2]].map(([i, j]) => nd(i, j));
      const full = [...pathA, ...pathL, lock.hole], nA = pathA.length + 1;
      const reach = span(t, tOpen - .5, tOpen + .3), fall = quartIO(span(t, tNEC - .1, tNEC + .9));
      let lineU = lerp(0, .3, sineIO(span(t, s.a + .1, t17))) + lerp(0, .52, sineIO(span(t, t17 + .2, t18 + .2))) + .18 * sineIO(reach);
      lineU = lerp(lineU, .58, fall);
      const la = (1 - gal);
      // dead ends: the line tries a branch and gives it up
      [[[4, 3], [5, 1], [6, 0]], [[6, 4], [7, 6], [9, 7]], [[9, 3], [11, 4], [12, 6]]].forEach((br, i) => { const tb = t17 + .9 + i * .75, u = bump(t, tb, 1.1); if (u > 0 && la > 0) B.trace(ctx, br.map(([a, b]) => nd(a, b)), u, { a: .55 * la, w: 1.8, head: false }); });
      const head = B.trace(ctx, full, lineU, { a: la });
      if (hold > 0) K.halo(ctx, lock.hole[0], lock.hole[1], 90, .5 * hold, CYAN.body, CYAN.core);
      caps(ctx, 'MONDAY’S ATTACK', 150, 690, span(t, s.a + .5, s.a + 1) * (1 - span(docU, 0, .3)), { size: 18, col: CYAN.body });
      // ---- 3.18 the question
      big(ctx, [['Can it ', 0], ['open', .9], [' them?', 0]], 1100, 822, 96, span(t, tOpen - .35, tOpen + .15) * (1 - span(t, t19 - .3, t19)), { align: 'center' });
      // ---- 3.20 the quantum computer descends into the way (shadow first), 3.21 it sits at the start of the galactic way
      const qd = span(t, t20 - .25, t20 + .75), armStart = B.spiralArm(GX.x, GX.y, GX.R, 0, .97, t * .02), qp = nd(6, 4);
      if (qd > 0) {
        const qs = lerp(300, 120, gal), qx = lerp(qp[0], armStart[0], gal), qy = lerp(qp[1] - 250, armStart[1] - 125, gal);
        B.quantum(ctx, qx, qy, qs, t, { lit: smooth(span(t, tQC - .1, tQC + .6)), a: clamp(qd * 3), drop: (1 - expoOut(qd)) * 560 });
      }
      caps(ctx, 'NEEDS A LARGE QUANTUM COMPUTER', 1280, 800, span(t, tQC - .35, tQC + .15) * (1 - span(t, t21 + .2, t21 + .6)), { size: 30, align: 'center', col: P.core1 });
      // ---- 3.21 the way runs once along the arms of the galaxy; 3.22 a dashed shorter way
      if (gal > 0) {
        const rot = t * .02, way = []; for (let f = .97; f >= 0; f -= .03) way.push(B.spiralArm(GX.x, GX.y, GX.R, 0, f, rot)); for (let f = 0; f <= .97; f += .03) way.push(B.spiralArm(GX.x, GX.y, GX.R, 1, f, rot)); way.push(lock.hole);
        const imp = span(t, tExp - .1, tExp + 1.1);
        B.trace(ctx, way, sineIO(span(t, t21 + .35, tGal + 1.1)), { a: gal * (1 - .6 * smooth(imp)), w: 2.2 });
        const sh = []; for (let k = 0; k <= 12; k++) { const f = k / 12; sh.push([lerp(armStart[0], lock.hole[0], f), lerp(armStart[1], lock.hole[1], f) - 130 * Math.sin(Math.PI * f) * (1 - .3 * f)]); }
        B.trace(ctx, sh, sineIO(imp), { dash: [12, 10], w: 2.5, col: P.core1, blur: 8, head: false });
        const mid = sh[6]; caps(ctx, 'EXPECTED TO IMPROVE', mid[0], mid[1] - 26, span(t, tImp - .25, tImp + .25), { size: 22, align: 'center', col: P.core1 });
      }
      const gq = span(t, tGal - .12, tGal + .4) * (1 - span(t, t22 + .1, t22 + .5));
      if (gq > 0) big(ctx, [['“galactic”', .9]], 1290, 822, 110, gq, { align: 'center' });
      // ---- 3.19 the statement of the 21
      if (docU > 0) {
        K.doc(ctx, t, { ...DOC, u: docU, rot: -.014, head: 'CRYPTOGRAPHY INCIDENT REVIEW GROUP', title: 'Statement No. 1', date: '30 NOVEMBER 2026', size: 34, titleSize: 50, seed: 12,
          lines: [null, null, '“… the scale of the new', 'attack is galactic.”', null], marks: [{ line: 3, from: .44, to: .97, u: span(t, tGal - .1, tGal + .6) }] });
        const sy = DOC.y + 478 + (1 - expoOut(docU)) * 90, su = span(t, t21w - .1, t21w + 1.5);
        ctx.save(); ctx.translate(DOC.x + DOC.w / 2, DOC.y + DOC.h / 2); ctx.rotate(-.014); ctx.translate(-DOC.x - DOC.w / 2, -DOC.y - DOC.h / 2);
        K.T(ctx, 'THE GROUP · 21 CRYPTOGRAPHERS', DOC.x + 44, sy - 24, { size: 15, weight: 600, col: PAPER.ink2, spacing: .14, a: span(su, 0, .3) }); B.signatures(ctx, DOC.x + 44, sy + 8, DOC.w - 70, su);
        ctx.restore();
      }
      big(ctx, [['Not even close', .9]], 1280, 822, 104, span(t, tNEC - .1, tNEC + .4) * (1 - span(t, t20 - .35, t20 - .05)), { align: 'center' });
      ctx.restore();
    } };
  // ================================================================ S3 the two folders
  const FL = { x: 640, y: 520 }, FR = { x: SEAL.x, y: 520 }, FW = 440;
  const S3 = { id: '3.23', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t24 = s.r('3.24'), tRead = s.w('read'), tNot = s.w('not the only'), tOne = s.w('only one') + .22, mv = quartIO(span(t, tNot - .25, tNot + .85));
      K.ground(ctx, t, { glow: [lerp(FL.x, FR.x, mv), 470, 950, .5] });
      const z = 1 + .04 * sineIO(span(t, s.a, t24)) + .16 * sineIO(span(t, t24 - .2, s.b + .3)); ctx.save(); zoom(ctx, z, lerp(960, FR.x, mv), 520, lerp(960, SEAL.x, mv), lerp(520, SEAL.y, mv));
      K.lightCone(ctx, lerp(FL.x, FR.x, mv), 720, 330, 1);
      K.folder(ctx, t, FL.x, FL.y, { w: FW, open: 1 });
      K.folder(ctx, t, FR.x, FR.y, { w: FW, sealed: 1 });
      const veil = (x, a) => { if (a <= 0) return; ctx.fillStyle = K.rad(ctx, x, 470, 420, [[0, rgba(P.night0, a)], [.7, rgba(P.night0, a)], [1, rgba(P.night0, 0)]]); ctx.fillRect(x - 420, 50, 840, 840); };
      veil(FL.x, .5 * mv); veil(FR.x, .55 * (1 - mv));
      caps(ctx, 'DISCOVERY 1', FL.x, 186, span(t, s.a + .2, s.a + .7) * lerp(1, .5, mv), { size: 22, align: 'center' });
      caps(ctx, 'DISCOVERY 2', FR.x, 186, span(t, tNot - .1, tNot + .4), { size: 22, align: 'center', col: P.cream });
      K.stamp(ctx, 'PUBLISHED · 30 NOV', FL.x, 770, span(t, tRead - .05, tRead + .45), { size: 34, rot: -.04, col: P.halo0 });
      K.stamp(ctx, 'NOT PUBLISHED', FR.x, 770, span(t, tOne - .05, tOne + .4), { size: 34, rot: .04 });
      ctx.restore();
    } };
  return [S1, S2, S3];
}
