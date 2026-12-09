// Film 81 · c04 the job opening: Meta's memo · McDermott + C2 · the NY Fed survey · door 2 closes · your desk lamp (2.11–2.29 + C2, B1).
// N '2.11' the rebuilt memo (META · JANELLE GALE, HEAD OF PEOPLE · APRIL 23, 2026) beside a field of figures: ABOUT 8,000 JOBS CUT ·
//    2.12 (wow) beside it 6,000 empty desks light up one after another, nobody at them (1 icon = 100 jobs)
//                                                                         carrier: PORTAL into one empty desk →
// O '2.13' one empty desk, lamp on, chair pulled out: WAITING FOR SOMEONE   carrier: IRIS out of the desk lamp →
// P '2.14' the dark building at night, one window lit; a young figure (no yellow) walks past, not looking up
//                                                                         carrier: PORTAL through the lit window →
// Q '2.15' WHY? over the memo · 2.16 its line lights: "offset the other investments we're making"; the empty desks drain as light into
//    the cyan AI block · 2.17 "This is not an easy tradeoff." · 2.18 the memo flips into the name card BILL McDERMOTT (SELLS AI AGENTS);
//    a person leaves through a door, the desk stays empty: NO BACKFILL · 2.19 the podcast plate (two microphones, NO PRIORS · APRIL 2026)
//    · C2 the clip plate opens out of the podcast plate
// S '2.20' the plate folds back into the dark office building: HIS VIEW: GOOD NEWS · 2.21 the floors light up: INSIDE
//                                                                         carrier: the building opens into the survey sheet (reveal) →
// T '2.22' the NY Fed survey sheet · 2.23 (wow) 4 % laid off vs 15 % hired fewer, 1 firm vs almost 4    carrier: the 15 % bar opens (reveal) →
// U '2.24' 100 firm icons, 4 marked · 2.25 NOT YET · 2.26 three big firms: unposted job cards fold into gold light, flow into the AI block
//                                                                         carrier: PULL into door 2's glass →
// V '2.27' the street: door 2 closes slowly, no stop, no sound; counter door 2 CLOSED; your window lights up   carrier: PORTAL into it →
// W '2.28' you at your desk: SAFE? · 2.29 close on your desk lamp, it flickers once  → HARD CUT (MR 2), lamp head at (960, 470)
import * as K from '../lib/f81_kit.mjs';
import { clipPlate } from './clips.mjs';
import { sayLine, glyph, deskGlyph, firmIcon, mic, memo } from '../lib/f81_b1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, measure, GOLD, STEEL, CYAN, NIGHT, INK, PAPER, STREET, OFFICE } = K;
const src = (ctx, s, u) => K.source(ctx, s, u);
const bez = (p0, p1, p2, u) => [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1]];
const aiBlock = (ctx, t, x, y, w, h, u) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); K.halo(ctx, x + w / 2, y + h / 2, w * 1.1, .35, rgba(CYAN.body, 1), CYAN.core);
  ctx.fillStyle = K.lin(ctx, x, y, x + w, y + h, [[0, mixHex(CYAN.deep, CYAN.body, .35)], [1, CYAN.deep]]); ctx.beginPath(); ctx.roundRect(x, y + (1 - expoOut(u)) * 30, w, h, 14); ctx.fill();
  ctx.strokeStyle = rgba(CYAN.core, .7); ctx.lineWidth = 2; ctx.stroke(); for (let i = 0; i < 3; i++) { const ph = (t * .3 + i / 3) % 1; ctx.strokeStyle = rgba(CYAN.body, .4 * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.roundRect(x - 30 * ph, y - 30 * ph, w + 60 * ph, h + 60 * ph, 14 + 20 * ph); ctx.stroke(); }
  K.T(ctx, 'AI', x + w / 2, y + h / 2 + 18, { size: 50, weight: 700, col: NIGHT.a, align: 'center', spacing: .1 }); ctx.restore(); };

export default async function c04(Tm, R) {
  const c2 = Tm.clip('C2');
  // ================================================================ N the memo · 8,000 cut · 6,000 empty desks
  const FG = { x: 830, y: 420, cols: 10, s: 34, gap: 38 }, DG = { x: 1300, y: 446, cols: 10, dx: 50, dy: 64, s: 36 };
  const deskAt = (i) => [DG.x + (i % DG.cols) * DG.dx, DG.y + Math.floor(i / DG.cols) * DG.dy];
  const camN = (t, s) => ({ z: 1 + .07 * sineIO(span(t, s.w('six thousand') - .5, s.b + .6)), fx: 1520, fy: 560, x: K.drift(t, 3, 3) });
  const N = { id: '2.11', out: { k: 'portal', lead: .6, dur: 1.5, radius: 4, win: (t, h) => { const [x, y] = deskAt(24); return K.viewRect(camN(t, h), 1, x - 90, y - 80, 180, 104); } },
    draw(ctx, t, s) {
      const tCut = s.w('cut about'), tEight = s.w('eight thousand'), tSix = s.w('six thousand'), tOpen = s.w('open jobs'), tFill = s.w('fill');
      K.ground(ctx, t, { glow: [1200, 520, 1000, .38], stars: 30 });
      const foc = span(t, s.b - 1.4, s.b - .6); ctx.save(); ctx.globalAlpha *= 1 - .85 * foc;
      memo(ctx, t, { x: 110, y: 160, w: 620, h: 640, u: span(t, s.a - .9, s.a + .3) });
      K.view(ctx, camN(t, s), 1, () => {
        const fu = span(t, tCut - .4, tEight + .6), dim = span(t, tSix - .4, tSix + .4);
        K.unitGrid(ctx, t, { x: FG.x, y: FG.y, n: 80, cols: FG.cols, s: FG.s, gap: FG.gap, k: 80, col: mixHex(STEEL.base, INK.sub, .3 * dim), u: fu, dim: .55, a: 1 - .45 * dim });
        big(ctx, [['≈ 8,000', .2]], FG.x - 10, 330, 62, span(t, tEight - .3, tEight + .2) * (1 - .35 * dim));
        caps(ctx, 'JOBS CUT', FG.x - 6, 372, span(t, tEight, tEight + .4) * (1 - .35 * dim), { size: 20, col: STEEL.lit });
        // 2.12 the empty desks: they light up one after another, nobody comes
        for (let i = 0; i < 60; i++) { const [x, y] = deskAt(i), r = Math.floor(i / DG.cols), c = i % DG.cols, k = expoOut(span(t, tSix - .2 + (r + c) * .07, tSix + .4 + (r + c) * .07)); if (k <= 0) continue;
          deskGlyph(ctx, x, y + (1 - k) * 12, DG.s, { a: k * (i === 24 ? 0 : 1), lamp: span(t, tOpen - .4 + (r * 3 + c) * .03, tOpen + (r * 3 + c) * .03) * (.85 + .15 * Math.sin(t * 1.3 + i)) }); }
        big(ctx, [['6,000', .9]], DG.x - 20, 330, 62, span(t, tSix - .3, tSix + .2));
        caps(ctx, 'OPEN ROLES · NEVER FILLED', DG.x - 16, 372, span(t, tFill - .4, tFill + .2), { size: 20, col: GOLD.lit });
      });
      caps(ctx, 'EACH ICON = 100 JOBS', FG.x, 800, span(t, tSix, tSix + .5), { size: 16, col: INK.sub });
      src(ctx, 'SOURCE: META MEMO BY JANELLE GALE, APRIL 23, 2026 (NPR, CNBC)', span(t, s.a, s.a + .6));
      ctx.restore();
      K.view(ctx, camN(t, s), 1, () => { const [x, y] = deskAt(24), r = 2, c = 4, k = expoOut(span(t, tSix - .2 + (r + c) * .07, tSix + .4 + (r + c) * .07)); deskGlyph(ctx, x, y + (1 - k) * 12, DG.s, { a: k, lamp: span(t, tOpen - .4 + (r * 3 + c) * .03, tOpen + (r * 3 + c) * .03) }); });
    } };

  // ================================================================ O one empty desk, waiting
  const camO = (t, s) => ({ z: 1.0 + .12 * sineIO(span(t, s.a - .6, s.b + .6)), fx: 860, fy: 480, x: K.drift(t, 10, 1) + 45 * (t - s.a) - 50 });
  const O = { id: '2.13', pre: .1, out: { k: 'iris', lead: .45, dur: 1.15, c: (t) => [...(O.lamp || [780, 440]), 14] },
    draw(ctx, t, s) {
      const tWait = s.w('waiting'), cam = camO(t, s);
      K.ground(ctx, t, { glow: [800, 480, 900, .32], stars: 0 });
      let d;
      K.view(ctx, cam, .5, () => { ctx.fillStyle = mixHex(P.night1, P.ind0, .55); ctx.fillRect(-300, 80, W + 600, 720); for (let i = 0; i < 5; i++) { ctx.fillStyle = rgba(P.night0, .25); ctx.fillRect(140 + i * 380, 80, 6, 720); } });
      K.view(ctx, cam, 1, () => { ctx.fillStyle = K.lin(ctx, 0, 800, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-300, 800, W + 600, 400);
        d = K.desk(ctx, 1000, 800, 620, t, { empty: true, lamp: .9 + .1 * Math.sin(t * 1.7), screen: .2 }); });
      O.lamp = K.viewPt(cam, 1, ...d.lamp).slice(0, 2); K.dust(ctx, 13, 40, O.lamp[0] + 60, O.lamp[1] + 120, 260, 160, t, .7, GOLD.lit);
      caps(ctx, 'WAITING FOR SOMEONE', 960, 210, span(t, tWait - .2, tWait + .4), { size: 26, align: 'center', col: GOLD.lit });
    } };

  // ================================================================ P the dark building, a young figure walks past
  const WIN = [1352, 404, 64, 74];
  const camP = (t, s) => ({ z: 1.0 + .04 * sineIO(span(t, s.a - .5, s.b + .5)), fx: 1300, fy: 500, x: K.drift(t, 4, 6) });
  const Pp = { id: '2.14', pre: .1, out: { k: 'portal', lead: .7, dur: 1.6, ease: K.sineIO, radius: 3, win: (t, h) => K.viewRect(camP(t, h), 1, ...WIN) },
    draw(ctx, t, s) {
      const cam = camP(t, s);
      K.ground(ctx, t, { glow: [1380, 440, 700, .25], stars: 80 });
      K.view(ctx, cam, .4, () => { let x = -200; for (let i = 0; i < 9; i++) { const w = 120 + (i * 37) % 90, h = 120 + (i * 53) % 160; ctx.fillStyle = mixHex(P.night1, P.ind0, .4 + (i % 3) * .12); ctx.fillRect(x, 800 - h, w, h); x += w + 20; } });
      K.view(ctx, cam, 1, () => {
        ctx.fillStyle = K.lin(ctx, 0, 800, 0, H + 100, [[0, NIGHT.b], [1, P.night0]]); ctx.fillRect(-300, 800, W + 600, 400); ctx.fillStyle = rgba(P.blue0, .35); ctx.fillRect(-300, 800, W + 600, 2);
        ctx.fillStyle = K.lin(ctx, 1100, 0, 1720, 0, [[0, mixHex(P.ind1, P.blue0, .3)], [.1, P.ind0], [1, P.night1]]); ctx.fillRect(1100, 110, 620, 690);
        for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) { const x = 1152 + c * 100, y = 140 + r * 88; const lit = x === WIN[0] && y === WIN[1] ? .85 + .1 * Math.sin(t * 1.7) : 0;
          ctx.fillStyle = lit ? rgba(GOLD.lit, lit) : rgba(P.night0, .55); ctx.fillRect(x, y, 64, 74); if (lit) K.halo(ctx, x + 32, y + 37, 120, .3, rgba(GOLD.lit, 1), GOLD.core); }
        // the young figure (indigo, never yellow) walks past, head down
        const wx = lerp(260, 960, span(t, s.a - .4, s.b + 1.2));
        K.person(ctx, wx, 806, 190, { pose: 'walk', walk: t * 3.6, dir: 1, light: 1, look: -.3 });
      });
    } };

  // ================================================================ Q WHY? · the memo lines · McDermott · the podcast plate · C2
  const MQ = { x: 300, y: 130, w: 780, h: 690 }, DESKS = Array.from({ length: 18 }, (_, i) => [1240 + (i % 6) * 58, 640 + Math.floor(i / 6) * 70]), BLK = [1560, 220, 220, 150];
  const NC = { x: 220, y: 420 }, DOORQ = [1560, 790, 180, 360], DSK = [1240, 790, 300], POD = [560, 230, 800, 440];
  const Q = { id: '2.15',
    draw(ctx, t, s) {
      const tWhy = s.w('Why'), t16 = s.r('2.16'), tOff = s.w('offset'), tInv = s.w('investments'), tDeep = s.w('deeper'), t17 = s.r('2.17'), tEasy = s.w('not an easy');
      const t18 = s.r('2.18'), tSells = s.w('sells'), tRep = s.w('replace'), tLeave = s.w('who leave'), t19 = s.r('2.19'), tPod = s.w('podcast');
      K.ground(ctx, t, { glow: [960, 480, 1050, .38], stars: 30 });
      // the memo, then its flip into the name plate on 2.18
      const flip = span(t, t18 - .25, t18 + .35), fx = Math.abs(Math.cos(Math.PI * flip)), pod = quartIO(span(t, t19 - .3, t19 + .5));
      if (flip < .5) { ctx.save(); ctx.translate(MQ.x + MQ.w / 2, 0); ctx.scale(Math.max(.02, fx), 1); ctx.translate(-(MQ.x + MQ.w / 2), 0);
        memo(ctx, t, { ...MQ, size: 32, u: span(t, s.a - 1.2, s.a - .4), marks: [{ line: 3, u: span(t, tOff - .1, tInv + .8) }, { line: 6, u: span(t, tEasy - .1, tEasy + .9) }] }); ctx.restore(); }
      big(ctx, [['Why?', .9]], 1200, 420, 150, span(t, tWhy - .25, tWhy + .15) * (1 - span(t, t16 + .3, t16 + .9)));
      // 2.16: the empty desks drain as light into the cyan AI block
      const dl = span(t, t16 - .2, t16 + .4) * (1 - span(t, t17 + 1.2, t18 - .3));
      if (dl > 0) { DESKS.forEach(([x, y], i) => { const td = lerp(tInv - .3, tDeep + .2, i / 17), go = span(t, td, td + .25);
          deskGlyph(ctx, x, y, 40, { a: dl, lamp: 1 - go });
          const k = span(t, td, td + 1.1); if (k > 0 && k < 1) { const [px, py] = bez([x - 7, y - 32], [lerp(x, BLK[0], .5), 160], [BLK[0] + BLK[2] / 2, BLK[1] + BLK[3] / 2], sineIO(k)); K.halo(ctx, px, py, 26, .8 * dl * Math.sin(Math.PI * k), rgba(GOLD.lit, 1), GOLD.core); } });
        aiBlock(ctx, t, ...BLK, span(t, tOff - .3, tOff + .5) * dl);
        caps(ctx, 'AS META PUSHES DEEPER INTO AI', BLK[0] + BLK[2] / 2, BLK[1] + BLK[3] + 46, span(t, tDeep - .2, tDeep + .3) * dl, { size: 17, align: 'center', col: CYAN.body });
        caps(ctx, 'THE EMPTY DESKS', 1385, 870 - 40, span(t, t16, t16 + .5) * dl, { size: 16, align: 'center', col: INK.sub }); }
      src(ctx, 'SOURCE: META MEMO BY JANELLE GALE, APRIL 23, 2026 (NPR, CNBC)', span(t, s.a, s.a + .5) * (1 - span(t, t18 - .3, t18)));
      // 2.18 the name plate (the memo's back), McDermott, the door: NO BACKFILL
      const off = 600 * expoIn(pod);
      if (flip >= .5 && pod < 1) {
        ctx.save(); ctx.translate(0, off); ctx.globalAlpha *= 1 - pod;
        ctx.save(); ctx.translate(MQ.x + MQ.w / 2, 0); ctx.scale(Math.max(.02, fx), 1); ctx.translate(-(MQ.x + MQ.w / 2), 0);
        ctx.fillStyle = rgba(NIGHT.b, .92); ctx.beginPath(); ctx.roundRect(MQ.x, 300, MQ.w, 260, 12); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .4); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        const nu = span(t, t18 + .25, t18 + .9);
        K.nameCard(ctx, 'Bill McDermott', 'CHAIRMAN AND CEO, SERVICENOW', MQ.x + 70, 420, nu, { size: 72 });
        caps(ctx, 'SELLS AI AGENTS', MQ.x + 72, 500, span(t, tSells - .2, tSells + .3), { size: 20, col: CYAN.body });
        // the door and the desk: someone leaves, nobody replaces them
        const sc = span(t, t18 + .3, t18 + 1.0), walk = span(t, tLeave - .7, tLeave + 1.2), door = bump(t, tLeave - .2, 1.6);
        ctx.save(); ctx.globalAlpha *= sc;
        ctx.fillStyle = rgba(P.blue0, .35); ctx.fillRect(1160, DOORQ[1], 700, 2);
        K.doorLeaf(ctx, DOORQ[0], DOORQ[1], DOORQ[2], DOORQ[3], t, { col: STEEL.base, lit: .7, open: .7 * door, spill: .6 });
        if (walk > 0 && walk < 1) { const x = lerp(DSK[0] + 20, DOORQ[0] + DOORQ[2] * .6, sineIO(walk)); ctx.save(); ctx.globalAlpha *= 1 - span(walk, .75, 1); K.person(ctx, x, DOORQ[1], 230, { pose: 'walk', walk: t * 4.2, dir: 1, light: 1 }); ctx.restore(); }
        K.desk(ctx, DSK[0], DSK[1], DSK[2], t, walk <= 0 ? { who: 'person', whoH: 230, dir: 1 } : { empty: true, lamp: .8 });
        caps(ctx, 'NO BACKFILL', 1500, 360, span(t, tRep - .2, tRep + .4), { size: 26, align: 'center', col: GOLD.lit });
        ctx.restore(); ctx.restore();
      }
      // 2.19 the podcast plate (type only), it opens into C2
      const pu = span(t, t19 - .1, t19 + .6);
      if (pu > 0 && t < c2.start + .1) { ctx.save(); ctx.globalAlpha *= clamp(pu * 2); ctx.translate(0, 40 * (1 - expoOut(pu)));
        ctx.fillStyle = K.lin(ctx, POD[0], POD[1], POD[0], POD[1] + POD[3], [[0, mixHex(NIGHT.c, STEEL.deep, .5)], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(...POD, 14); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2.5; ctx.stroke();
        mic(ctx, POD[0] + 250, POD[1] + 330, 170 + 3 * Math.sin(t * 1.4)); mic(ctx, POD[0] + 550, POD[1] + 330, 170 + 3 * Math.sin(t * 1.4 + 1));
        caps(ctx, 'PODCAST', POD[0] + POD[2] / 2, POD[1] + 70, span(t, tPod - .2, tPod + .3), { size: 22, align: 'center', col: STEEL.lit });
        caps(ctx, 'NO PRIORS · APRIL 2026', POD[0] + POD[2] / 2, POD[1] + 400, span(t, tPod, tPod + .5), { size: 24, align: 'center', col: P.cream });
        ctx.restore(); }
      const m = span(t, c2.start - .6, c2.start);
      if (m > 0 && t < c2.end + .05) clipPlate(ctx, t, s.T, 'C2', POD, m);
    } };

  // ================================================================ S the dark building → INSIDE
  const PL = { x: 560, y: 200, w: 800, h: 420 };
  const camS = (t, s) => ({ z: .9 + .05 * sineIO(span(t, s.a - 1.2, s.b + .5)), fx: 960, fy: 520, x: K.drift(t, 4, 2) + 14 * (t - s.a) });
  const BLD = [OFFICE.x - 30, 860 - 170 * 4 - 30, OFFICE.w + 60, 170 * 4 + 30];
  const S = { id: '2.20', pre: R['2.20'] - c2.end, out: { k: 'pull', lead: .7, dur: 1.6, ease: K.sineIO, win: [PL.x, PL.y, PL.w, PL.h], radius: 6, fadeFrom: .55 },
    draw(ctx, t, s) {
      S.h = s; const tGood = s.w('good news'), t21 = s.r('2.21'), tIn = s.w('inside'), cam = camS(t, s);
      K.ground(ctx, t, { stars: 0 });
      const lit = .12 + .88 * sineIO(span(t, tIn - .5, tIn + .6));
      K.office(ctx, t, { cam, lit, door: { lit: .3 + .5 * lit } });
      caps(ctx, 'HIS VIEW: GOOD NEWS', 140, 250, span(t, tGood - .4, tGood + .1) * (1 - .5 * span(t, t21, t21 + .5)), { size: 24, col: P.cream });
      const [bx, by] = K.viewPt(cam, 1, OFFICE.x - 50, 400);
      caps(ctx, 'INSIDE', bx, by, span(t, tIn - .1, tIn + .4), { size: 26, align: 'right', col: GOLD.lit });
      caps(ctx, 'OUTSIDE', 1720, 760, span(t, tIn + .3, tIn + .8), { size: 20, align: 'right', col: INK.sub });
      const mm = 1 - span(t, c2.end, c2.end + .7);
      if (mm > 0) { ctx.save(); ctx.globalAlpha *= span(mm, 0, .3); clipPlate(ctx, t, s.T, 'C2', K.viewRect(cam, 1, ...BLD), mm); ctx.restore(); }
    } };

  // ================================================================ T the NY Fed survey → 4 % vs 15 %
  const T2 = { id: '2.22', out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn([900, 610 - 17, 720 * 15 / 16, 34], { edge: GOLD.lit, radius: 4 }) },
    draw(ctx, t, s) {
      const t23 = s.r('2.23'), tLet = s.w('let people'), tAlm = s.w('almost four'), tFew = s.w('hired fewer');
      K.ground(ctx, t, { glow: [960, 480, 1000, .38], stars: 30 });
      const side = quartIO(span(t, t23 - .4, t23 + .5)), cx = lerp(960, 390, side), cy = lerp(PL.y + PL.h / 2, 225, side), sc = lerp(1, .44, side);
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-(PL.x + PL.w / 2), -(PL.y + PL.h / 2));
      K.plate(ctx, PL.x, PL.y, PL.w, PL.h, t, span(t, s.a - 1.7, s.a - 1.0), { head: 'FEDERAL RESERVE BANK OF NEW YORK · SEPT 2026', title: 'Survey of service firms', titleSize: 64, lines: ['SERVICE FIRMS IN NEW YORK AND NEW JERSEY', 'LIBERTY STREET ECONOMICS'] });
      ctx.restore();
      const bu = span(t, t23 - .2, t23 + .4);
      caps(ctx, 'SERVICE FIRMS USING AI · NY AND NJ · LAST SIX MONTHS', 140, 400, bu, { size: 20, col: STEEL.lit });
      K.hbars(ctx, t, { x: 900, y: 490, max: 16, L: 720, gap: 120, th: 34, col: GOLD.lit, a: clamp(bu * 2), rows: [
        { label: 'LAID OFF BECAUSE OF AI', v: 4, text: '4 %', u: span(t, tLet - .3, tLet + .7) },
        { label: 'HIRED FEWER BECAUSE OF AI', v: 15, text: '15 %', u: span(t, tAlm - .6, tAlm + .5) }] });
      // 1 firm vs almost 4 (15 / 4 = 3.75: the fourth icon is three quarters)
      const iu = span(t, tAlm - .1, tAlm + .5);
      if (iu > 0) { firmIcon(ctx, 980, 790, 64, { a: iu, win: .7 }); caps(ctx, '1', 1040, 784, iu, { size: 22, col: P.cream });
        for (let i = 0; i < 4; i++) { const k = clamp(iu * 4 - i * .6); if (k <= 0) continue; ctx.save(); if (i === 3) { ctx.beginPath(); ctx.rect(1240 + i * 66 - 40, 700, 23 + 46 * .75 - 6, 120); ctx.clip(); } firmIcon(ctx, 1240 + i * 66, 790, 64, { a: k, win: .7 }); ctx.restore(); }
        caps(ctx, 'ALMOST 4', 1520, 784, span(t, tFew - .2, tFew + .3), { size: 22, col: GOLD.lit }); }
      src(ctx, 'SOURCE: FEDERAL RESERVE BANK OF NEW YORK · LIBERTY STREET ECONOMICS · SEPT 2026', span(t, s.a, s.a + .5));
    } };

  // ================================================================ U 100 firms, 4 marked · NOT YET · paid for with jobs never posted
  const FX = (i) => [200 + (i % 20) * 58, 330 + Math.floor(i / 20) * 86], MARK = [17, 43, 66, 88], BIG = [[520, 1], [760, 1.15], [1000, .95]], BLK2 = [1440, 360, 300, 200];
  const camV = (t) => ({ z: 1.02 + .02 * Math.sin(t * .2), fx: 960, fy: 560, x: K.drift(t, 3, 4) });
  const D2 = (t) => K.viewRect(camV(t), 1, STREET.xs[1] - STREET.w / 2 + 10, STREET.gy - STREET.h + 10, STREET.w - 20, STREET.h - 20);
  const U = { id: '2.24', out: { k: 'pull', lead: .6, dur: 1.5, win: (t) => { const r = D2(t), h = r[2] * 9 / 16; return [r[0], r[1] + (r[3] - h) * .45, r[2], h]; }, radius: 4, fadeFrom: .5 },
    draw(ctx, t, s) {
      const tRep = s.w('replacing'), tNot = s.w('Not yet'), t26 = s.r('2.26'), tBig = s.w('biggest'), tPay = s.w('paying'), tNev = s.w('never get');
      K.ground(ctx, t, { glow: [960, 480, 1000, .38], stars: 30 });
      const away = quartIO(span(t, t26 - .3, t26 + .6));
      ctx.save(); ctx.globalAlpha *= 1 - .93 * away; ctx.translate(0, -60 * away);
      for (let i = 0; i < 100; i++) { const [x, y] = FX(i), k = clamp(span(t, s.a - .6, s.a + .8) * 3 - (i % 20 + Math.floor(i / 20)) * .06); if (k <= 0) continue; const mk = MARK.includes(i);
        firmIcon(ctx, x, y + (1 - k) * 10, 56, { a: k, rim: mk ? span(t, s.a + .2, s.a + .8) : 0, win: mk ? .2 : .55 + .2 * span(t, tRep, tRep + .6) }); }
      caps(ctx, '4 % LET PEOPLE GO BECAUSE OF AI', 200, 250, span(t, s.a + .2, s.a + .7), { size: 20, col: CYAN.body });
      caps(ctx, 'MOST ARE NOT REPLACING PEOPLE WITH AI', 200, 760, span(t, tRep - .2, tRep + .3), { size: 24, col: GOLD.lit });
      ctx.restore();
      big(ctx, [['Not ', 0], ['yet.', .6]], 1440, 560, 110, span(t, tNot - .2, tNot + .2) * (1 - away));
      // 2.26 the biggest firms: job cards that never get posted fold into gold light and flow into the AI block
      if (away > 0) {
        BIG.forEach(([x, sc], j) => firmIcon(ctx, x, 720, 220 * sc * expoOut(span(t, tBig - .3 + j * .12, tBig + .4 + j * .12)), { a: away, win: .8 }));
        caps(ctx, 'SOME OF THE BIGGEST', 760, 790, span(t, tBig, tBig + .4), { size: 20, align: 'center', col: P.cream });
        aiBlock(ctx, t, ...BLK2, span(t, tPay - .4, tPay + .3));
        for (let i = 0; i < 12; i++) { const t0 = tPay - .2 + i * .22, k = span(t, t0, t0 + 1.4); if (k <= 0 || k >= 1) continue; const [bx, sc] = BIG[i % 3], p0 = [bx, 720 - 200 * sc], e = sineIO(k);
          const [x, y] = bez(p0, [lerp(bx, BLK2[0], .5), 160], [BLK2[0] + BLK2[2] / 2, BLK2[1] + BLK2[3] / 2], e), fold = span(k, .25, .55);
          if (fold < 1) K.appCard(ctx, x, y, 110 * (1 - .7 * fold), t, { ghost: true, label: 'JOB OPENING', a: 1 - fold, col: GOLD.lit, rot: .1 * Math.sin(i) });
          if (fold > 0) K.halo(ctx, x, y, 34, .9 * fold * (1 - span(k, .9, 1)), rgba(GOLD.lit, 1), GOLD.core); }
        caps(ctx, 'PAID FOR WITH JOBS THAT NEVER GET POSTED', 960, 830, span(t, tNev - .3, tNev + .3), { size: 24, align: 'center', col: GOLD.lit });
      }
    } };

  // ================================================================ V the street: door 2 closes without a sound · your window
  const YW = [1180, 262, 76, 90];
  const V = { id: '2.27', out: { k: 'portal', lead: .5, dur: 1.15, radius: 3, win: (t) => K.viewRect(camV(t), 1, ...YW) },
    draw(ctx, t, s) {
      const tCl = s.w('closes'), tSnd = s.w('sound'), cam = camV(t);
      const cl = sineIO(span(t, tCl - .5, tCl + 1.9));
      K.street(ctx, t, { cam, lit: [.3, 1 - .7 * cl, .35], open: [0, .5 * (1 - cl), 0], shut: [.45, .55 * cl, 0], names: [0, span(t, s.a, s.a + .6), 0] });
      // your window high in the façade: it lights up, you inside (the only yellow)
      const wl = span(t, tSnd, tSnd + .6);
      K.view(ctx, cam, 1, () => { ctx.fillStyle = mixHex(P.night0, GOLD.lit, .85 * wl); ctx.fillRect(...YW); if (wl > 0) { K.halo(ctx, YW[0] + YW[2] / 2, YW[1] + YW[3] / 2, 120, .3 * wl, rgba(GOLD.lit, 1), GOLD.core);
        ctx.save(); ctx.beginPath(); ctx.rect(...YW); ctx.clip(); K.you(ctx, YW[0] + YW[2] * .55, YW[1] + YW[3] + 14, 66, { look: .1 }); ctx.restore(); }
        ctx.strokeStyle = rgba(P.night0, .9); ctx.lineWidth = 4; ctx.strokeRect(...YW); });
      const d2 = D2(t); caps(ctx, 'CLOSED', d2[0] + d2[2] / 2, d2[1] - 90, span(t, tCl + 1.2, tCl + 1.8), { size: 22, align: 'center', col: STEEL.lit });
    } };

  // ================================================================ W you at your desk: SAFE? · the lamp flickers (MR 2)
  const DW = { x: 1100, y: 800, w: 600 }, LAMP = [DW.x - DW.w * .23, DW.y - DW.w * .57];   // the desk lamp's bulb (design coords)
  const Wd = { id: '2.28', pre: .1, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tSafe = s.w('safe'), t29 = s.r('2.29'), tKeep = s.w('keep it'), mr = s.T.MR(2);
      const push = sineIO(span(t, t29 - .3, mr + .5)), zb = 1.0 + .14 * sineIO(span(t, s.a - .6, t29 + .3));
      const cam = { z: zb * lerp(1, 2.5, push), fx: 960, fy: 470, x: (LAMP[0] - 960) * push + (K.drift(t, 10, 2) + 45 * (t - s.a) - 60) * (1 - push), y: (LAMP[1] - 470) * push + K.drift(t, 5, 4) * (1 - push) };
      const lamp = 1 - .8 * bump(t, tKeep - .05, .14) - .5 * bump(t, tKeep + .14, .1);
      K.ground(ctx, t, { glow: [960, 470, 900, .3], stars: 0 });
      K.view(ctx, cam, .6, () => { ctx.fillStyle = mixHex(P.night1, P.ind0, .6); ctx.fillRect(-400, 60, W + 800, 800);
        ctx.fillStyle = K.lin(ctx, 0, 180, 0, 520, [[0, P.night0], [1, P.ind1]]); ctx.fillRect(260, 180, 420, 340); K.stars(ctx, 9, 16, t, [270, 190, 400, 320], .5); ctx.fillStyle = NIGHT.c; ctx.fillRect(260, 344, 420, 8); ctx.fillRect(466, 180, 8, 340); });
      K.view(ctx, cam, 1, () => { ctx.fillStyle = K.lin(ctx, 0, DW.y, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-400, DW.y, W + 800, 500);
        K.desk(ctx, DW.x, DW.y, DW.w, t, { who: 'you', whoH: 430, dir: -1, lamp, look: -.12 + .04 * Math.sin(t * .8) }); });
      const [lx, ly] = K.viewPt(cam, 1, ...LAMP); K.dust(ctx, 17, 46, lx + 40, ly + 160, 300, 200, t, .6, GOLD.lit); K.halo(ctx, lx, ly, lerp(120, 420, push), (.25 + .35 * push) * lamp, rgba(GOLD.lit, 1), GOLD.core);
      big(ctx, [['Safe?', .9]], 200, 560, 130, span(t, tSafe - .3, tSafe + .1) * (1 - span(t, t29 - .1, t29 + .4)));
    } };

  return [N, O, Pp, Q, S, T2, U, V, Wd];
}
