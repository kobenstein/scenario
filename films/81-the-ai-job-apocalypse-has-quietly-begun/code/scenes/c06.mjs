// Film 81 · c06 THE MACHINE AT THE SLOT → THE KERNSATZ (3.15–3.36, B2). Ends on MR 3 (hard cut on the dark middle door).
// S1 '3.15' your application slides through the slot of a door; behind it nobody · 3.16 a cyan disc scans it: SOFTWARE
//                                                                          carrier: the card opens into the time strip →
// S2 '3.17' the time strip 12:55 AM APPLIED → 1:50 AM REJECTED (a CLAIM in Mobley v. Workday, no ruling; no clock face) · 3.18 the second
//    card opposite: THE SOFTWARE COMPANY SAYS EMPLOYERS MAKE THE DECISIONS     carrier: the two cards part like door leaves (split) →
// S3 '3.19' the street: door 3 opens a crack · 3.20 you push it: heavy (counter: door 3 HEAVY)    carrier: the door's edge opens →
// S4 '3.21' the split: AI? | OTHER REASONS                                   carrier: pan right, following the OTHER REASONS side →
// S5 '3.22' young people with and without a degree, both in the same shadow (EPI)   carrier: the shadow opens →
// S6 '3.23' two statements to investors: BECAUSE OF AI (lit) · BUSINESS IS SLOW (dim) (Oxford Economics)   carrier: the lit card opens →
// S7 '3.24' MARTHA GIMBEL name card + the paraphrase (no quotation marks) · 3.25 the card settles   carrier: its gold rule becomes a line →
// S8 '3.26' 4.0 % and its calm line: THE BIG NUMBER IS CALM · 3.27 the line breaks into three door icons (wow of the explainer part)
//                                                                          carrier: PORTAL into icon 3 →
// S9 '3.28' ANCHOR the glass door: HAS IT BEGUN? · 3.29 NO MASS FIRINGS · 3.30 AT THE DOORS: YES · 3.31 quietly, pull back
//                                                                          carrier: the street light becomes a line, the strip opens (slot) →
// S10 '3.32' the 37 month tiles return                                       carrier: the strip opens into the kernsatz →
// S11 '3.33' KERNSATZ: The unemployment rate counts people. (figures tick the gate) · 3.34 It doesn't count doors. (a door outline passes,
//    no tick: THE WOW MOMENT OF THE FILM) · 3.35 the type clears, the outline stays       carrier: PULL, the outline becomes door 2 →
// S12 '3.36' the street, all three doors dark: WHAT IF THEY STAY SHUT? → out: CUT (MR 3)
import * as K from '../lib/f81_kit.mjs';
import * as B2 from '../lib/f81_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, measure, GOLD, STEEL, AMBER, CYAN, NIGHT, INK, PAPER, GD, STREET } = K;
const src = (ctx, s, u) => K.source(ctx, s, u);
export const C06_CAM = { z: 1.0, fx: 960, fy: 600 };   // the street camera at MR 3 (c07 opens on the same place)
export const STATE3 = { lit: [.35, .2, .8], shut: [.6, 1, 0], heavy: [0, 0, 1] };   // door 1 closing · door 2 closed · door 3 heavy

export default async function c06(Tm, R) {
  // ================================================================ S1 the slot and the scan
  const WALL = [930, 990], SLOT = 470, TRAY = [1340, 640];
  const cardPos = (t, s) => { const t0 = s.w('first to read') - .6, k = span(t, t0, t0 + 2.0), drop = span(t, t0 + 2.0, t0 + 2.6);
    if (k < 1) return [lerp(760, 1180, sineIO(k)), SLOT, 0]; return [lerp(1180, TRAY[0], sineIO(drop)), lerp(SLOT, TRAY[1] - 60, expoIn(drop) * .4 + sineIO(drop) * .6), .06 * drop]; };
  const S1 = { id: '3.15', pre: .3, out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn((t) => S1.card || [1280, 560, 130, 86], { edge: CYAN.body, radius: 6 }) },
    draw(ctx, t, s) {
      const tSoft = s.w('software'), tPerson = s.w('person');
      K.ground(ctx, t, { glow: [1300, 500, 900, .35], stars: 30 });
      const z = 1.02 + .04 * sineIO(span(t, s.a, s.b + .5));
      K.view(ctx, { z, fx: 1100, fy: 520, x: K.drift(t, 4, 6) }, 1, () => {
        // inside (right of the wall): a dim room, an empty chair at a desk, nobody
        ctx.fillStyle = K.lin(ctx, WALL[1], 0, W + 200, 0, [[0, mixHex(P.ind1, GOLD.shade, .12)], [1, P.night1]]); ctx.fillRect(WALL[1], 140, W, 640);
        ctx.fillStyle = K.lin(ctx, 0, 780, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, 780, W * 3, 500); ctx.fillStyle = rgba(P.blue0, .4); ctx.fillRect(-W, 780, W * 3, 2);
        K.desk(ctx, 1420, 780, 300, t, { empty: true, lamp: .25, screen: .4 });
        caps(ctx, 'NOBODY', 1500, 830, span(t, tPerson - .2, tPerson + .3) * (1 - span(t, tSoft - .2, tSoft + .2)), { size: 18, align: 'center', col: INK.sub });
        // the wall in section, the slot through it (gold rim: the way in)
        ctx.fillStyle = mixHex(NIGHT.c, P.night0, .3); ctx.fillRect(WALL[0], 120, WALL[1] - WALL[0], SLOT - 12 - 120); ctx.fillRect(WALL[0], SLOT + 12, WALL[1] - WALL[0], 780 - SLOT - 12);
        ctx.fillStyle = rgba(AMBER.lit, .55); ctx.fillRect(WALL[0], SLOT - 13, WALL[1] - WALL[0], 2); ctx.fillRect(WALL[0], SLOT + 11, WALL[1] - WALL[0], 2);
        // outside: you hand it in
        K.you(ctx, 690, 782, 230, { pose: 'stand', dir: 1, look: .1, back: .4, armR: [1.45 - .2 * span(t, s.a, s.a + 1.5), 1.6] });
        // the card: through the slot (clipped at the wall), then onto the desk inside
        const [cx, cy, rot] = cardPos(t, s);
        ctx.save(); ctx.beginPath(); ctx.rect(-W, 0, WALL[0] + W, H); ctx.rect(WALL[0], SLOT - 12, WALL[1] - WALL[0], 24); ctx.rect(WALL[1], 0, W * 2, H); ctx.clip();
        K.appCard(ctx, cx, cy, 120, t, { rot, label: 'APPLICATION' }); ctx.restore();
        S1.card = K.viewRect({ z, fx: 1100, fy: 520, x: K.drift(t, 4, 6) }, 1, cx - 66, cy - 44, 132, 88);
        // 3.16: the disc scans it with thin lines
        const sk = span(t, tSoft - .4, tSoft + .2);
        if (sk > 0) { const mx = TRAY[0] + 60, my = 330; K.machine(ctx, mx, my, 40 * expoOut(sk), t, { a: sk, think: .8 });
          const sc = (t - tSoft) * 1.6 % 1; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .55 * sk); ctx.lineWidth = 1.5; ctx.beginPath();
          for (let i = 0; i < 6; i++) { const yy = cy - 34 + i * 13 + 6 * Math.sin(t * 2 + i); ctx.moveTo(mx, my + 30); ctx.lineTo(cx - 60 + 120 * ((sc + i / 6) % 1), yy); } ctx.stroke(); ctx.restore();
          caps(ctx, 'SOFTWARE READS IT FIRST', mx, my - 90, span(t, tSoft - .1, tSoft + .4), { size: 22, align: 'center', col: CYAN.body }); }
        caps(ctx, 'THE FIRST READER', mx0(), 250, span(t, s.w('first') - .1, s.w('first') + .4) * (1 - span(t, tSoft - .5, tSoft - .1)), { size: 22, align: 'center', col: INK.sub });
      });
    } };
  const mx0 = () => 1400;

  // ================================================================ S2 the time strip (a claim) and the company's answer
  const X0 = 240, X1 = 1680, M0 = 30, M1 = 120;   // 12:30 AM … 2:00 AM (minutes after midnight)
  const mx = (m) => lerp(X0, X1, (m - M0) / (M1 - M0)), SY = 430;
  const S2 = { id: '3.17', pre: .2, out: { k: 'fn', lead: .55, dur: 1.25, fn: B2.splitFn({ col: AMBER.lit }) },
    draw(ctx, t, s) {
      const t18 = s.r('3.18'), tLaw = s.w('lawsuit'), tApp = s.w('applied'), tNight = s.w('night'), tRej = s.w('rejected'), tHour = s.w('within the hour'), tDec = s.w('decisions');
      K.ground(ctx, t, { glow: [960, 420, 1100, .35], stars: 50 });
      const up = quartIO(span(t, t18 - .3, t18 + .6)), dy = -60 * up;
      caps(ctx, 'IN ONE LAWSUIT, AN OLDER APPLICANT SAYS:', X0, 220 + dy, span(t, tLaw - .2, tLaw + .3), { size: 22, col: P.cream });
      caps(ctx, 'A CLAIM IN MOBLEY v. WORKDAY · NO RULING', X0, 252 + dy, span(t, tLaw + .2, tLaw + .7), { size: 18, col: GOLD.lit });
      // the strip: the hours after midnight
      const su = span(t, s.a + .1, tApp), yy = SY + dy;
      ctx.save(); ctx.strokeStyle = rgba(STEEL.base, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X0, yy); ctx.lineTo(lerp(X0, X1, sineIO(su)), yy); ctx.stroke(); ctx.restore();
      for (let m = 30; m <= 120; m += 15) { const x = mx(m), k = span(su, (m - 30) / 90 - .05, (m - 30) / 90 + .1); if (k <= 0) continue; ctx.fillStyle = rgba(STEEL.base, .6 * k); ctx.fillRect(x - 1, yy - 8, 2, 16);
        const hh = Math.floor(m / 60), mm = m % 60; caps(ctx, `${hh === 0 ? 12 : hh}:${String(mm).padStart(2, '0')} AM`, x, yy + 42, k, { size: 15, align: 'center', col: INK.faint }); }
      caps(ctx, 'THE MIDDLE OF THE NIGHT', X0, yy - 30, span(t, tNight - .2, tNight + .3), { size: 16, col: INK.sub });
      // 12:55 applied (the card), 1:50 rejected
      const a1 = span(t, tApp - .2, tApp + .3), r1 = span(t, tRej - .2, tRej + .3), xa = mx(55), xr = mx(110);
      if (a1 > 0) { K.appCard(ctx, xa, yy - 90 + (1 - expoOut(a1)) * 20, 96, t, { a: a1, rot: -.04 }); ctx.fillStyle = rgba(GOLD.lit, a1); ctx.beginPath(); ctx.arc(xa, yy, 7, 0, 7); ctx.fill();
        big(ctx, '12:55 AM', xa, yy + 110, 54, a1, { align: 'center' }); caps(ctx, 'APPLIED', xa, yy + 146, a1, { size: 18, align: 'center', col: GOLD.lit }); }
      if (r1 > 0) { ctx.fillStyle = rgba(P.cream, r1); ctx.beginPath(); ctx.arc(xr, yy, 7, 0, 7); ctx.fill();
        big(ctx, '1:50 AM', xr, yy + 110, 54, r1, { align: 'center' }); caps(ctx, 'REJECTED', xr, yy + 146, r1, { size: 18, align: 'center', col: INK.sub }); }
      // the bracket: less than an hour
      const hb = span(t, tHour - .2, tHour + .5) * (1 - .6 * up);
      if (hb > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .9 * hb); ctx.lineWidth = 2.5; ctx.beginPath(); const xm = lerp(xa, xr, sineIO(hb)); ctx.moveTo(xa, yy - 26); ctx.lineTo(xa, yy - 36); ctx.lineTo(xm, yy - 36); if (hb > .95) ctx.lineTo(xr, yy - 26); ctx.stroke(); ctx.restore();
        caps(ctx, 'LESS THAN AN HOUR', (xa + xr) / 2, yy - 52, span(hb, .5, 1), { size: 20, align: 'center', col: GOLD.lit }); }
      // 3.18: the second card, opposite: the company's answer
      const cu = span(t, t18 - .05, t18 + .7);
      B2.card(ctx, t, 1040, 640, 680, 170, cu, { head: 'THE SOFTWARE COMPANY SAYS', lines: ['Employers make the decisions.'], size: 44, hot: .25 * span(t, tDec - .3, tDec + .3) });
      caps(ctx, 'IT DENIES THE CLAIM', 1060, 840, span(t, tDec - .1, tDec + .4), { size: 16, col: INK.sub });
      src(ctx, 'SOURCE: COURT FILINGS, MOBLEY v. WORKDAY (N.D. CAL.) · THE CASE IS ONGOING', span(t, tLaw, tLaw + .5) * (1 - cu));
    } };

  // ================================================================ S3 the street: door 3 opens a crack, heavy
  const S3 = { id: '3.19', pre: .3, out: { k: 'fn', lead: .5, dur: 1.2, fn: K.revealFn((t) => { const d = S3.d3 || [1385, 390, 230, 400]; return [d[0] + d[2] - 8, d[1], 8, d[3]]; }, { edge: AMBER.lit, radius: 2 }) },
    draw(ctx, t, s) {
      const t20 = s.r('3.20'), tOpen = s.w('opens'), tHeavy = s.w('heavier'), tUsed = s.w('used to');
      const cam = { z: lerp(1.0, 1.28, sineIO(span(t, s.a, t20 + 1.5))), fx: lerp(960, 1420, sineIO(span(t, s.a, t20 + .5))), fy: 620, x: K.drift(t, 4, 7) };
      const crack = .09 * sineIO(span(t, tOpen - .3, tOpen + .9)), push = span(t, tHeavy - .4, tUsed + .8);
      const walk = span(t, s.a, t20 + .1), yx = lerp(1180, 1330, sineIO(walk));
      const r = K.street(ctx, t, { cam, lit: [STATE3.lit[0], STATE3.lit[1], .7 + .3 * span(t, tOpen - .3, tOpen + .3)], shut: STATE3.shut, heavy: [0, 0, span(t, tHeavy - .2, tHeavy + .5)], open: [0, 0, crack + .05 * sineIO(push)], names: [0, 0, span(t, s.a, s.a + .6)],
        you: { x: yx, h: 120, walk: walk < 1 ? (t - s.a) * 4 : null, dir: 1, look: .25, armR: walk >= 1 ? [lerp(.4, 1.55, sineIO(span(t, t20 - .1, t20 + .5))), 1.6] : undefined, lean: .08 * sineIO(push) } });
      S3.d3 = r.doors[2];
      const p = K.viewPt(cam, 1, STREET.xs[2], STREET.gy - STREET.h - 110);
      caps(ctx, 'STILL OPENS', p[0], p[1], span(t, tOpen - .1, tOpen + .4) * (1 - span(t, tHeavy - .3, tHeavy)), { size: 22, align: 'center', col: AMBER.lit });
      caps(ctx, 'HEAVIER THAN IT USED TO BE', p[0], p[1], span(t, tHeavy, tHeavy + .5), { size: 22, align: 'center', col: AMBER.base });
    } };

  // ================================================================ S4 the split: AI? | OTHER REASONS
  const S4 = { id: '3.21', pre: .3, out: { k: 'fn', lead: .5, dur: 1.2, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tEvery = s.w('every economist'), tBehind = s.w('behind');
      K.ground(ctx, t, { glow: [960, 480, 1000, .35], stars: 40 });
      const lu = span(t, s.a - .1, s.a + .8), sway = Math.sin(t * .9) * 3 + 14 * bump(t, tBehind - .2, 1.0);
      ctx.save(); ctx.strokeStyle = rgba(P.cream, .55 * lu); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(960, 470 - 290 * sineIO(lu)); ctx.quadraticCurveTo(960 + sway, 470, 960, 470 + 290 * sineIO(lu)); ctx.stroke(); ctx.restore();
      caps(ctx, 'NOT EVERY ECONOMIST AGREES', 960, 150, span(t, tEvery - .2, tEvery + .3), { size: 22, align: 'center', col: INK.sub });
      const l = span(t, s.w('thinks') - .2, s.w('thinks') + .4), rr = span(t, tBehind - .1, tBehind + .5);
      if (l > 0) { K.machine(ctx, 560, 380, 34, t, { a: l }); big(ctx, [['AI?', 0]], 560, 560, 110, l, { align: 'center' }); }
      if (rr > 0) { [[-70, 0], [0, -26], [70, 0]].forEach(([ox, oy], i) => { const k = span(t, tBehind - .1 + i * .1, tBehind + .4 + i * .1); ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = STEEL.base; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(1360 + ox, 380 + oy, 18, 0, 7); ctx.stroke(); ctx.restore(); });
        big(ctx, [['Other reasons', 0]], 1360, 560, 92, rr, { align: 'center' }); }
    } };

  // ================================================================ S5 with a degree / without one: both in the same shadow
  const S5 = { id: '3.22', pre: .2, out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn([560, 150, 800, 120], { edge: STEEL.lit, radius: 8 }) },
    draw(ctx, t, s) {
      const tWithout = s.w('without degrees'), tStrug = s.w('struggling'), tPoints = s.w('points');
      K.ground(ctx, t, { glow: [960, 560, 1000, .3], stars: 30 });
      const z = 1.03 + .03 * sineIO(span(t, s.a, s.b));
      K.view(ctx, { z, fx: 960, fy: 600 }, 1, () => {
        ctx.fillStyle = K.lin(ctx, 0, 760, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, 760, W * 3, 500); ctx.fillStyle = rgba(P.blue0, .4); ctx.fillRect(-W, 760, W * 3, 2);
        [[600, 'WITH A DEGREE', true], [1320, 'WITHOUT ONE', false]].forEach(([cx, label, deg], gi) => { const k = span(t, s.a + gi * .3 - .1, s.a + .7 + gi * .3) * (gi ? span(t, tWithout - .4, tWithout + .3) : 1); if (k <= 0) return;
          ctx.save(); ctx.globalAlpha *= k;
          for (let i = 0; i < 5; i++) { const xx = cx + (i - 2) * 96 + (i % 2 ? 8 : -6), hh = 220 + ((i * 37 + gi * 11) % 30);
            K.person(ctx, xx, 760, hh, { pose: 'stand', dir: (i + gi) % 2 ? 1 : -1, look: .05 + .05 * Math.sin(t * .6 + i), light: 1, long: (i + gi) % 3 === 0 });
            if (deg) B2.mortar(ctx, xx, 760, hh); }
          ctx.restore();
          caps(ctx, label, cx, 805, k, { size: 20, align: 'center', col: P.cream }); });
        // the one shadow over both: a dark band from above that sinks onto both groups
        const sh = span(t, tStrug - .3, tStrug + .7);
        if (sh > 0) { ctx.save(); ctx.fillStyle = K.lin(ctx, 0, 200, 0, 780, [[0, rgba(P.night0, .0)], [.5, rgba(P.night0, .45 * sh)], [1, rgba(P.night0, .25 * sh)]]); ctx.fillRect(300, 200 + 200 * (1 - sh), 1320, 580); ctx.restore(); }
      });
      caps(ctx, 'BOTH STRUGGLING', 960, 230, span(t, tStrug - .1, tStrug + .4), { size: 26, align: 'center', col: P.cream });
      caps(ctx, 'POINTS TO MORE THAN AI', 960, 268, span(t, tPoints - .1, tPoints + .4), { size: 20, align: 'center', col: STEEL.lit });
      src(ctx, 'SOURCE: ECONOMIC POLICY INSTITUTE, CLASS OF 2026', span(t, tWithout, tWithout + .5));
    } };
  // a fixed degree offset is not needed: others() places figures with its own seeded jitter; the caps sit on its nominal slots

  // ================================================================ S6 what sounds better to investors
  const LIT = [250, 380, 640, 230], DIM = [1030, 380, 640, 230];
  const S6 = { id: '3.23', pre: .2, out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn(LIT, { edge: GOLD.lit, radius: 12 }) },
    draw(ctx, t, s) {
      const tBlame = s.w('blaming'), tInv = s.w('investors'), tAdmit = s.w('admitting');
      K.ground(ctx, t, { glow: [600, 480, 1000, .35], stars: 30 });
      caps(ctx, 'WHAT A COMPANY CAN TELL INVESTORS', 960, 250, span(t, tInv - .3, tInv + .3), { size: 22, align: 'center', col: INK.sub });
      const lu = span(t, tBlame - .2, tBlame + .5), du = span(t, tAdmit - .2, tAdmit + .5);
      B2.card(ctx, t, ...LIT, lu, { head: 'THE LAYOFFS ARE', lines: ['Because of AI'], size: 64, hot: span(t, tBlame, s.w('better') + .3), col: GOLD.lit });
      B2.card(ctx, t, ...DIM, du, { head: 'THE LAYOFFS ARE', lines: ['Business is slow'], size: 64, dim: .7 });
      caps(ctx, 'SOUNDS BETTER', LIT[0] + LIT[2] / 2, LIT[1] + LIT[3] + 50, span(t, s.w('sound better') - .1, s.w('sound better') + .4), { size: 20, align: 'center', col: GOLD.lit });
      src(ctx, 'SOURCE: OXFORD ECONOMICS, JAN 2026 (VIA FORTUNE, JAN 7, 2026)', span(t, tBlame, tBlame + .5));
    } };

  // ================================================================ S7 Martha Gimbel (paraphrase, no quotation marks) · fair enough
  const NX = 200, NY = 380;
  const S7 = { id: '3.24', pre: .2, out: { k: 'fn', lead: .5, dur: 1.2, fn: K.revealFn([NX - 26, NY - 52, 5, 96], { edge: GOLD.lit, radius: 2 }) },
    draw(ctx, t, s) {
      const t25 = s.r('3.25'), tEcon = s.w('economists don'), tYoung = s.w('young workers');
      K.ground(ctx, t, { glow: [700, 460, 1000, .35], stars: 30 });
      const settle = sineIO(span(t, t25 - .2, t25 + 1.0)), dy = 10 * settle;
      K.nameCard(ctx, 'Martha Gimbel', 'LABOR ECONOMIST · YALE BUDGET LAB · ON CNN, JUNE 2026', NX, NY + dy, span(t, s.a + .1, s.a + .9), { size: 70 });
      caps(ctx, 'IN HER WORDS, PARAPHRASED:', NX, 560 + dy, span(t, tEcon - .4, tEcon), { size: 17, col: INK.sub });
      B2.sayLine(ctx, t, [['Economists', tEcon], ["don't", s.w("don't yet")], ['yet', s.w('yet have')], ['have', s.w('have a good')], ['a', s.w('a good')], ['good', s.w('good explanation')], ['explanation', s.w('explanation'), .9]], NX, 640 + dy, 54);
      B2.sayLine(ctx, t, [['for', s.w('for what')], ["what's", s.w("what's happening")], ['happening', s.w('happening')], ['with', s.w('with young')], ['young', tYoung], ['workers.', s.w('workers')]], NX, 712 + dy, 54);
      caps(ctx, 'FAIR ENOUGH', 1700, 380, span(t, t25 - .1, t25 + .3), { size: 22, align: 'right', col: P.cream });
    } };

  // ================================================================ S8 the big number is calm · the doors are not (the line breaks into three doors)
  const BY = 680, IX = [620, 960, 1300], IH = 230;
  const S8 = { id: '3.26', pre: .2, out: { k: 'portal', lead: .6, dur: 1.7, win: () => [IX[2] - IH * .28, BY - IH, IH * .56, IH], radius: 2 },
    draw(ctx, t, s) {
      const t27 = s.r('3.27'), tCalm = s.w('calm'), tNot = s.w('are not');
      K.ground(ctx, t, { glow: [960, 520, 1100, .4], stars: 40 });
      const brk = span(t, t27 - .1, t27 + .8), nu = span(t, s.a + .1, s.a + .8) * (1 - span(t, t27 - .2, t27 + .4));
      // the line: whole and calm, then it breaks into three pieces that gather under the three icons
      const segs = [[160, 760], [760, 1160], [1160, 1760]];
      if (brk <= 0) K.band(ctx, 160, 1760, BY, t, { u: span(t, s.a - .3, s.a + .7) });
      else segs.forEach(([x0, x1], i) => { const e = quartIO(brk); K.band(ctx, lerp(x0, IX[i] - 70, e), lerp(x1, IX[i] + 70, e), BY, t, { u: 1, a: 1 - .3 * e }); });
      big(ctx, [['4.0 %', .55]], 960, 470, 150, nu, { align: 'center' });
      caps(ctx, 'UNEMPLOYMENT · NOV 2026', 960, 530, nu, { size: 20, align: 'center', col: STEEL.lit });
      caps(ctx, 'THE BIG NUMBER IS CALM', 960, BY + 70, span(t, tCalm - .2, tCalm + .3) * (1 - span(t, t27 - .3, t27)), { size: 24, align: 'center', col: P.cream });
      src(ctx, 'SOURCE: BLS, DEC 4, 2026', nu);
      const ST = [{ shut: .6, lit: .5, l: 'CLOSING' }, { shut: 1, lit: .3, l: 'CLOSED' }, { heavy: 1, lit: .8, l: 'HEAVY' }];
      IX.forEach((x, i) => { const k = expoOut(span(t, tNot - .3 + i * .12, tNot + .6 + i * .12)); if (k <= 0) return;
        K.doorIcon(ctx, x, BY, IH * k, i, { ...ST[i], a: clamp(k * 2) }, t);
        K.T(ctx, String(i + 1), x - IH * .28 - 14, BY - IH * k + 24, { size: 34, serif: true, col: K.DOORS[i].col, align: 'right', a: k });
        caps(ctx, ST[i].l, x, BY + 52, span(k, .4, 1), { size: 22, align: 'center', col: K.DOORS[i].col }); });
      big(ctx, [['The doors are ', 0], ['not', .9]], 960, 330, 84, span(t, tNot - .3, tNot + .2), { align: 'center' });
    } };

  // ================================================================ S9 ANCHOR: the glass door at night
  const S9 = { id: '3.28', out: { k: 'fn', lead: .5, dur: 1.15, fn: B2.slotFn(GD.gy, 470 + 32) },
    draw(ctx, t, s) {
      const t29 = s.r('3.29'), t30 = s.r('3.30'), t31 = s.r('3.31'), tBegun = s.w('begun'), tYes = s.w('yes');
      const z = 1.0 + .05 * sineIO(span(t, s.a, t31)) - .07 * sineIO(span(t, t31 - .2, s.b + .6));
      const swell = span(t, t30 - .1, tYes + .5);
      K.glassDoor(ctx, t, { cam: { z, fx: 1400, fy: 560, x: K.drift(t, 5, 3) }, inside: .9 + .1 * swell, you: { x: 880, y: 930, h: 150, look: .3 + .1 * swell + .04 * Math.sin(t * .8) } });
      if (swell > 0) K.halo(ctx, 1500, 520, 700, .14 * swell, rgba(GOLD.lit, 1), GOLD.core);
      const q = span(t, tBegun - .4, tBegun + .2) * (1 - span(t, t29 - .3, t29));
      B2.sayLine(ctx, t, [['Has', s.w('has the')], ['it', s.w('A.I. job')], ['begun?', tBegun, .6]], 110, 470, 96, { out: 1 - span(t, t29 - .3, t29) });
      caps(ctx, 'THE AI JOB APOCALYPSE', 114, 360, q, { size: 22, col: INK.sub });
      caps(ctx, 'NO MASS FIRINGS', 114, 470, span(t, s.w('mass') - .2, s.w('mass') + .3) * (1 - span(t, t30 - .3, t30)), { size: 34, col: P.cream });
      big(ctx, [['At the doors: ', 0], ['yes', .9]], 110, 470, 96, span(t, s.w('at the doors') - .2, tYes + .2) * (1 - span(t, s.b - .5, s.b - .1)));
      caps(ctx, 'QUIETLY', 114, 540, span(t, t31 - .1, t31 + .4) * (1 - span(t, s.b - .5, s.b - .1)), { size: 24, col: GOLD.lit });
    } };

  // ================================================================ S10 month after month: the 37 tiles return
  const STRIP = { x: 146, y: 470, tw: 38, gap: 6, th: 64 };
  const S10 = { id: '3.32', pre: .15, out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn([STRIP.x, STRIP.y, 37 * 44 - 6, STRIP.th], { edge: GOLD.lit }) },
    draw(ctx, t, s) {
      const tAfter = s.w('after month');
      K.ground(ctx, t, { glow: [960, 500, 1100, .4], stars: 40 });
      const fill = span(t, s.a - .3, tAfter + .4);
      const r = K.monthTiles(ctx, t, { x: STRIP.x, y: STRIP.y, tw: STRIP.tw, gap: STRIP.gap, th: STRIP.th, fill, minus: fill, from: [2023, 9] });
      caps(ctx, 'OCT 2023', STRIP.x, STRIP.y - 22, span(fill, 0, .2), { size: 16, col: INK.sub }); caps(ctx, 'OCT 2026', r.x1, STRIP.y - 22, span(fill, .9, 1), { size: 16, col: INK.sub, align: 'right' });
      const n = Math.round(37 * fill); big(ctx, [[String(n), .5], [' months', 0]], STRIP.x, 360, 92, span(t, s.a, s.a + .4));
      caps(ctx, 'IN A ROW BELOW THE YEAR BEFORE · AGES 22–25 · JOBS MOST EXPOSED TO AI', STRIP.x + 4, 404, span(t, s.a + .2, s.a + .7), { size: 18, col: INK.sub });
      // the next month waits as an empty outline: it keeps adding
      const gx = r.x1 + 8; ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .5 * span(fill, .9, 1) * (.6 + .4 * Math.sin(t * 3))); ctx.setLineDash([5, 5]); ctx.lineWidth = 1.5; ctx.strokeRect(gx, STRIP.y, STRIP.tw * .6, STRIP.th); ctx.setLineDash([]); ctx.restore();
      src(ctx, 'SOURCE: ADP RESEARCH / STANFORD DIGITAL ECONOMY LAB · ADP PAYROLL DATA · NOV 18, 2026', span(t, s.a, s.a + .5));
    } };

  // ================================================================ S11 THE KERNSATZ (the wow moment): counts people · doesn't count doors
  const GX = 1240, GY = 800;
  const outline = (t, s) => { const tD = s.we('count doors'), t35 = s.r('3.35');
    const k = span(t, tD - 1.25, tD + .35), x = lerp(360, 1580, sineIO(k)), settle = sineIO(span(t, t35 - .1, t35 + 1.5));
    return { a: span(t, tD - 1.3, tD - 1.0), x: lerp(x, 960, settle), y: lerp(GY, STREET.gy, settle), h: lerp(230, STREET.h, settle), w: lerp(120, STREET.w, settle) }; };
  const DOOR2 = [STREET.xs[1] - STREET.w / 2, STREET.gy - STREET.h, STREET.w, STREET.h];   // door 2 of the street at C06_CAM (z 1)
  const S11 = { id: '3.33', pre: .1, out: { k: 'fn', lead: .45, dur: 1.3, fn: K.revealFn(DOOR2, { edge: GOLD.lit, radius: 2, pushA: 1.03 }) },
    draw(ctx, t, s) {
      const t34 = s.r('3.34'), t35 = s.r('3.35'), tPeople = s.w('people'), tDoors = s.w('count doors'), tDoorW = s.w('doors.');
      const clear = span(t, t35 - .1, t35 + .7);
      const z = 1 + .06 * sineIO(span(t, s.a, t35)) + .025 * bump(t, tDoorW - .2, 1.4);
      K.ground(ctx, t, { glow: [lerp(GX, 960, clear), 560, 1100, .42 + .1 * bump(t, tDoorW - .2, 1.6)], stars: 40 });
      K.view(ctx, { z, fx: 960, fy: 560 }, 1, () => {
        ctx.save(); ctx.globalAlpha *= 1 - clear;
        K.countGate(ctx, t, { x: GX, y: GY, pass: span(t, s.a - .8, t35 + .4) * .75, label: 'UNEMPLOYMENT RATE' });
        caps(ctx, 'COUNTED', GX - 40, GY + 40, span(t, tPeople - .1, tPeople + .4), { size: 18, col: STEEL.lit, align: 'right' });
        ctx.restore();
      });
      {   // the door outline (screen space): glides through the gate with a soft gold glow, the tally does not move; then it stays alone and
          // settles exactly on the place of door 2 of the street (the next shot opens out of it)
        const o = outline(t, s); if (o.a > 0) { const w = o.w; ctx.save(); ctx.globalAlpha *= o.a;
          K.halo(ctx, o.x, o.y - o.h / 2, o.h * 1.1, .14 + .1 * bump(t, tDoorW - .2, 1.4), rgba(GOLD.lit, 1), GOLD.core);
          ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3.5; ctx.setLineDash([14, 9]); ctx.lineDashOffset = -t * 10; ctx.strokeRect(o.x - w / 2, o.y - o.h, w, o.h); ctx.setLineDash([]); ctx.restore();
          caps(ctx, 'NOT COUNTED', o.x, o.y + 44, span(t, tDoorW + .1, tDoorW + .5) * (1 - clear), { size: 20, align: 'center', col: GOLD.lit }); }
      }
      // the type (left), one line per spoken phrase; it sinks away on 3.35
      const out = 1 - clear;
      B2.sayLine(ctx, t, [['The', s.w('The unemployment')], ['unemployment', s.w('unemployment')], ['rate', s.w('rate counts')]], 110, 300, 84, { out });
      B2.sayLine(ctx, t, [['counts', s.w('counts people')], ['people.', tPeople]], 110, 400, 84, { out });
      B2.sayLine(ctx, t, [["It", s.w("It doesn't")], ["doesn't", s.w("doesn't count")], ['count', tDoors], ['doors.', tDoorW, .95]], 110, 560, 96, { out });
    } };

  // ================================================================ S12 the street, all dark: what if they stay shut? (→ MR 3 hard cut)
  const S12 = { id: '3.36', pre: 0, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tStay = s.w('stay shut'), tWhat = s.w('What happens');
      const dark = (i) => span(t, tStay - .4 + i * .3, tStay + .2 + i * .3);
      const cam = { ...C06_CAM, x: K.drift(t, 3, 9) };
      K.street(ctx, t, { cam, lit: STATE3.lit.map((l, i) => l * (1 - dark(i))), shut: STATE3.shut.map((v, i) => Math.max(v, dark(i))), heavy: STATE3.heavy, you: { x: 1230, h: 120, look: .3 + .1 * Math.sin(t * .7) } });
      B2.sayLine(ctx, t, [['What', tWhat], ['if', s.w('if those')], ['they', s.w('those doors')], ['stay', s.w('stay')], ['shut?', tStay, .4]], 960, 230, 76, { align: 'center' });
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
}
