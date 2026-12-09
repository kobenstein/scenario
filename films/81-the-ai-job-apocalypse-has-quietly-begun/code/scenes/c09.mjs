// Film 81 · c09 THE EXPERIMENT → YOU HOLD THE DOOR → THE CLOSE (5.19–E.07, B3). Sources: faktenzettel F30 (NBER w34851), faktencheck #33.
// S1 '5.19' two runners' lines (flat): the one without a degree behind · 5.20 the AI assistant joins: the gap 0.55 → 0.14 σ · 5.21 the
//    assistant leaves: much of the gap came back            (in: the street's ground line opens as a slot)   carrier: the runner opens the next →
// S2 '5.22' a cyan disc lifts a beginner a step · 5.23 it can't fill the figure: LEARNING          carrier: IRIS out of the disc →
// S3 '5.24' a mentor and a beginner at one desk under one lamp                                       carrier: IRIS out of the lamp →
// S4 '5.25' COMPANIES · GOVERNMENTS · YOU                                                            carrier: YOU opens into the office →
// S5 '5.26' you inside the lit office · 5.27 you hold the glass door open, a young figure steps in (WOW of c09) · 5.28 the team's lit desks
//    · 5.29 the young figure inside, the door still held      carrier: the door frame opens into the jobs report →
// S6 'E.01' the jobs report plate: UNEMPLOYMENT RATE: LOW      carrier: PULL into the counter's plate →
// S7 'E.02' the kernsatz with the counting gate · E.03 IT DOESN'T COUNT DOORS     carrier: the uncounted door outline opens the street →
// S8 'E.04' the street, a soft light runs along it: COUNTED SOMEWHERE ELSE · E.05 A FIRST JOB · E.06 A CALLBACK · E.07 AN ANSWER
//    carrier into c10: PORTAL into door 2's glass
import * as K from '../lib/f81_kit.mjs';
import * as B3 from '../lib/f81_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, measure, GOLD, STEEL, AMBER, CYAN, NIGHT, INK, STREET } = K;
const src = (ctx, s, u) => K.source(ctx, s, u);

export default async function c09(Tm, R) {
  // ================================================================ S1 the experiment
  const X0 = 470, XE = 1330, SD = 760, LA = 430, LB = 600;   // SD = px per standard deviation (honest scale for the gap)
  const S1 = { id: '5.19', pre: .3, out: { k: 'fn', lead: .45, dur: 1.15, fn: K.revealFn((t) => S1.run || [1180, 470, 120, 150], { edge: GOLD.lit, radius: 6 }) },
    draw(ctx, t, s) {
      const tCatch = s.w('catch up'), tExp = s.w('experiment'), tWith = s.w('without a degree'), tAss = s.w('assistant closed'), tClosed = s.w('closed most'), tOne = s.w('with one');
      const t21 = s.r('5.21'), tAway = s.w('away, and'), tMuch = s.w('much of the gap'), tBack = s.w('came back');
      K.ground(ctx, t, { glow: [960, 520, 1100, .45], stars: 30 });
      const z = 1.02 + .03 * sineIO(span(t, s.a, s.b + .6)), cam = { z, fx: 960, fy: 520, x: K.drift(t, 4, 17) };
      const run = sineIO(span(t, s.a - .2, tCatch + .4));
      const gap = lerp(.548, .139, sineIO(span(t, tClosed - .3, tClosed + 1.3))), back = sineIO(span(t, tAway, tBack + .4));
      const gapNow = gap + (.38 - .139) * back;   // after: wider again; NOT a measured value (drawn dashed, no number)
      const xa = lerp(X0, XE, run), xb = lerp(X0, XE - .548 * SD, run) + (.548 - gapNow) * SD * span(run, .99, 1);
      const ai = span(t, tAss - .4, tAss + .3) * (1 - span(t, tAway - .2, tAway + .6));
      K.view(ctx, cam, 1, () => {
        // the track: two lanes, a start line
        ctx.fillStyle = rgba(P.blue0, .5); ctx.fillRect(X0 - 2, LA - 60, 3, LB - LA + 120);
        [[LA, STEEL.base, 'WITH A DEGREE', xa], [LB, GOLD.lit, 'WITHOUT A DEGREE', xb]].forEach(([y, col, lab, x], i) => {
          ctx.fillStyle = rgba(INK.sub, .18); ctx.fillRect(X0, y + 2, XE - X0 + 100, 2);
          ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X0, y); ctx.lineTo(x, y); ctx.stroke();
          K.person(ctx, x + 6, y - 6, 84, { pose: 'walk', walk: t * (run < 1 ? 6 : 2.2) + i * 2, dir: 1, light: 1 });
          caps(ctx, lab, X0 - 24, y + 8, span(t, tWith - .4 + i * .2, tWith + .1 + i * .2), { size: 20, col, align: 'right' }); });
        // the AI assistant: a small cyan disc rides with the lane without a degree
        if (ai > 0) { K.machine(ctx, xb - 70, LB - 110, 16, t, { a: ai, think: .5 }); caps(ctx, 'WITH AN AI ASSISTANT', xb - 70, LB + 60, ai, { size: 18, col: CYAN.body, align: 'center' }); }
        // the gap bracket between the two line ends
        const bk = span(t, tWith, tWith + .6); if (bk > 0) { const bx = XE + 40, ya = LA, yb = LB;
          ctx.save(); ctx.globalAlpha *= bk; ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 1.5; ctx.setLineDash(back > .05 ? [8, 7] : []);
          ctx.beginPath(); ctx.moveTo(xb, yb - 26); ctx.lineTo(xb, ya + 26); ctx.moveTo(xa, ya + 26); ctx.lineTo(xa, ya - 0); ctx.stroke(); ctx.setLineDash([]);
          ctx.strokeStyle = back > .05 ? GOLD.lit : P.cream; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xb, (ya + yb) / 2); ctx.lineTo(xa, (ya + yb) / 2); ctx.moveTo(xb, (ya + yb) / 2 - 12); ctx.lineTo(xb, (ya + yb) / 2 + 12); ctx.moveTo(xa, (ya + yb) / 2 - 12); ctx.lineTo(xa, (ya + yb) / 2 + 12); ctx.stroke(); ctx.restore();
          const num = back > .05 ? null : gap.toFixed(2).replace(/^0/, '0');
          if (num) { big(ctx, [[num, ai > .5 ? .8 : .3]], bx + 30, (ya + yb) / 2 + 24, 76, bk); caps(ctx, 'STANDARD DEVIATIONS', bx + 34, (ya + yb) / 2 + 62, bk, { size: 15, col: INK.sub }); caps(ctx, 'THE GAP', bx + 34, (ya + yb) / 2 - 50, bk, { size: 18, col: INK.sub }); } }
        caps(ctx, 'MUCH OF THE GAP CAME BACK', XE + 70, (LA + LB) / 2 + 10, span(t, tMuch - .2, tMuch + .3), { size: 22, col: GOLD.lit });
        caps(ctx, 'WIDTH SHOWN: NOT A MEASURED VALUE', XE + 70, (LA + LB) / 2 + 44, span(t, tBack, tBack + .4), { size: 14, col: INK.faint });
      });
      S1.run = K.viewRect(cam, 1, xb - 50, LB - 110, 120, 140);
      caps(ctx, 'RANDOMIZED EXPERIMENT · 1,174 ADULTS, ARGENTINA', 110, 190, span(t, tExp - .1, tExp + .4), { size: 22, col: STEEL.lit });
      caps(ctx, 'A BUSINESS TASK · WITH OR WITHOUT AN AI ASSISTANT', 110, 228, span(t, tExp + .3, tExp + .8) * (1 - span(t, t21 - .3, t21)), { size: 18, col: INK.sub });
      caps(ctx, 'THEN THE SAME KIND OF TASK, WITHOUT THE ASSISTANT', 110, 228, span(t, tAway - .1, tAway + .4), { size: 18, col: GOLD.lit });
      src(ctx, 'SOURCE: NBER WORKING PAPER 34851, REVISED OCT 2026 · GAP 0.548 → 0.139 SD', span(t, tExp, tExp + .6));
      void tOne;
    } };

  // ================================================================ S2 the disc lifts a beginner · it can't fill the figure
  const BX = 860, GY = 770, DSC = [1220, 470];
  const S2 = { id: '5.22', pre: .3, out: { k: 'iris', lead: .45, dur: 1.1, c: (t) => [...(S2.disc || DSC), 40] },
    draw(ctx, t, s) {
      const tLift = s.w('lift'), t23 = s.r('5.23'), tLearn = s.w('learning');
      K.ground(ctx, t, { glow: [1000, 520, 1000, .4], stars: 40 });
      const z = 1.02 + .04 * sineIO(span(t, s.a, s.b + .5)), cam = { z, fx: 1000, fy: 560, x: K.drift(t, 4, 19) };
      const lift = expoOut(span(t, tLift - .1, tLift + .9)), ph = 90 * lift;
      K.view(ctx, cam, 1, () => {
        ctx.fillStyle = K.lin(ctx, 0, GY, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-200, GY, W + 400, 500); ctx.fillStyle = rgba(P.blue0, .4); ctx.fillRect(-200, GY, W + 400, 2);
        // the step rises under the beginner (one plinth; no ladder, no stairs)
        if (ph > 1) { ctx.fillStyle = mixHex(NIGHT.c, CYAN.deep, .35); ctx.fillRect(BX - 130, GY - ph, 260, ph); ctx.fillStyle = rgba(CYAN.body, .5); ctx.fillRect(BX - 130, GY - ph, 260, 3); }
        // the beam from the disc to the step
        const beam = span(t, tLift - .3, tLift + .2) * (1 - .5 * span(t, t23 + .2, t23 + .8));
        if (beam > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, DSC[0], 0, BX, 0, [[0, rgba(CYAN.body, .28 * beam)], [1, rgba(CYAN.body, .06 * beam)]]);
          ctx.beginPath(); ctx.moveTo(DSC[0], DSC[1] - 20); ctx.lineTo(BX + 130, GY - ph); ctx.lineTo(BX - 130, GY - ph); ctx.lineTo(DSC[0], DSC[1] + 20); ctx.closePath(); ctx.fill(); ctx.restore(); }
        // 5.23: the shape the beginner still has to grow into: an outline the light cannot fill
        const ol = span(t, t23 - .2, t23 + .6);
        if (ol > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, DSC[0] - 60, DSC[1], 260, [[0, rgba(CYAN.body, .12 * ol)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(DSC[0] - 400, DSC[1] - 300, 600, 600); ctx.restore();
          B3.outlineFigure(ctx, BX, GY - ph, 330, t, { a: ol, col: GOLD.lit }); }
        K.person(ctx, BX, GY - ph + 4, 200, { pose: 'stand', dir: 1, look: .25 + .15 * lift + .04 * Math.sin(t * .8), light: 1 });
        K.machine(ctx, DSC[0], DSC[1], 40, t, { think: .4 });
      });
      S2.disc = K.viewPt(cam, 1, ...DSC).slice(0, 2);
      caps(ctx, 'A BEGINNER', K.viewPt(cam, 1, BX, 0)[0], 838, span(t, s.a, s.a + .5) * (1 - span(t, t23 - .3, t23)), { size: 20, col: INK.sub, align: 'center' });
      caps(ctx, 'LEARNING', K.viewPt(cam, 1, BX - 260, 0)[0], 420, span(t, tLearn - .2, tLearn + .3), { size: 30, col: GOLD.lit, align: 'center' });
      caps(ctx, 'STILL TO BE FILLED', K.viewPt(cam, 1, BX - 260, 0)[0], 458, span(t, tLearn + .2, tLearn + .6), { size: 16, col: INK.sub, align: 'center' });
    } };

  // ================================================================ S3 the mentor and the beginner at one desk
  const S3 = { id: '5.24', out: { k: 'iris', lead: .45, dur: 1.15, c: (t) => [...(S3.lamp || [800, 600]), 12] },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [900, 560, 900, .3], stars: 0 });
      const z = 1.06 - .04 * sineIO(span(t, s.a - .5, s.b + .5)), cam = { z, fx: 920, fy: 620, x: K.drift(t, 4, 21) };
      K.view(ctx, cam, 1, () => {
        ctx.fillStyle = K.lin(ctx, 0, 800, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-200, 800, W + 400, 500);
        K.lightCone(ctx, 920, 800, 380, .8);
        const d = K.desk(ctx, 920, 800, 480, t, { who: 'person', whoH: 330, dir: 1, look: .05 + .04 * Math.sin(t * .7) });
        K.person(ctx, 1270, 806, 290, { pose: 'stand', dir: -1, look: -.05 + .03 * Math.sin(t * .9), light: -1, armR: [.5, .9] });
        if (d) S3.lamp = K.viewPt(cam, 1, ...d.lamp).slice(0, 2);
      });
      caps(ctx, 'A MENTOR · A BEGINNER', 960, 230, span(t, s.a + .2, s.a + .7), { size: 22, col: INK.sub, align: 'center' });
    } };

  // ================================================================ S4 COMPANIES · GOVERNMENTS · YOU
  const IC = [480, 960, 1440], IG = 690;
  const S4 = { id: '5.25', out: { k: 'fn', lead: .45, dur: 1.2, fn: K.revealFn([IC[2] - 110, IG - 280, 220, 300], { edge: GOLD.lit, radius: 8 }) },
    draw(ctx, t, s) {
      const tDo = s.w('doors open'), tCo = s.w('companies'), tGo = s.w('governments'), tYou = s.w('like you');
      K.ground(ctx, t, { glow: [960, 520, 1100, .4], stars: 40 });
      const z = 1.02 + .03 * sineIO(span(t, s.a, s.b + .5)), cam = { z, fx: 960, fy: 560, x: K.drift(t, 4, 23) };
      K.view(ctx, cam, 1, () => {
        ctx.fillStyle = rgba(P.blue0, .35); ctx.fillRect(200, IG + 2, 1520, 2);
        const du = (tw) => expoOut(span(t, tw - .25, tw + .5));
        let k = du(tCo); if (k > 0) B3.firmIcon(ctx, IC[0], IG + (1 - k) * 30, 220, 250, t, { a: clamp(k * 2), seed: 31 });
        k = du(tGo); if (k > 0) B3.govIcon(ctx, IC[1], IG + (1 - k) * 30, 280, 230, t, { a: clamp(k * 2) });
        k = du(tYou); if (k > 0) { ctx.save(); ctx.globalAlpha *= clamp(k * 2); K.halo(ctx, IC[2], IG - 140, 260, .22 * k, P.halo0, GOLD.core); K.you(ctx, IC[2], IG + 4 + (1 - k) * 20, 250, { dir: -1, look: .2 + .04 * Math.sin(t * .8) }); ctx.restore(); }
        caps(ctx, 'COMPANIES', IC[0], IG + 60, span(t, tCo - .1, tCo + .4), { size: 26, col: STEEL.lit, align: 'center' });
        caps(ctx, 'GOVERNMENTS', IC[1], IG + 60, span(t, tGo - .1, tGo + .4), { size: 26, col: STEEL.lit, align: 'center' });
        caps(ctx, 'YOU', IC[2], IG + 60, span(t, tYou - .1, tYou + .4), { size: 30, col: P.coat, align: 'center' });
        // the three doors above: whether they open
        for (let i = 0; i < 3; i++) K.doorIcon(ctx, 820 + i * 140, 300, 90, i, { lit: span(t, tDo - .3 + i * .1, tDo + .3 + i * .1), open: .5 * span(t, tDo + i * .1, tDo + .8 + i * .1), a: span(t, s.a - .3, s.a + .3) }, t);
      });
      caps(ctx, 'WHO OPENS THE DOORS', 960, 168, span(t, tDo - .2, tDo + .3), { size: 20, col: INK.sub, align: 'center' });
    } };

  // ================================================================ S5 you inside: you hold the door open
  const S5 = { id: '5.26', pre: .25, out: { k: 'fn', lead: .5, dur: 1.2, fn: K.revealFn((t) => S5.door || [1366, 216, 348, 618], { edge: GOLD.lit, radius: 4 }) },
    draw(ctx, t, s) {
      const tSay = s.w('more say'), t27 = s.r('5.27'), tHold = s.w('holds a door'), t28 = s.r('5.28'), tExp = s.w('experts'), t29 = s.r('5.29'), tKids = s.w('kids get');
      const walk = span(t, t27 - .3, tHold - .3), yx = lerp(1120, 1460, sineIO(walk));
      const open = sineIO(span(t, tHold - .9, tHold + .5)), guest = span(t, tHold - .1, t28 + 1.6);
      const pan = sineIO(span(t, t28 - .3, t28 + 2.2)), back = sineIO(span(t, t29 - .2, s.b + .5));
      const cam = { z: 1.04 + .04 * sineIO(span(t, s.a, t27)) - .08 * back, fx: lerp(1250, 700, pan) + 400 * back, fy: 560, x: K.drift(t, 4, 25) };
      const r = B3.officeInside(ctx, t, { cam, open, guest, team: .75 + .25 * span(t, tExp - .4, tExp + .3), you: walk > 0 && walk < 1 ? { x: yx, walk: t * 4.2 } : { x: yx, armUp: span(t, tHold - .6, tHold) } });
      S5.door = r.door;
      const k1 = span(t, tSay - .2, tSay + .3) * (1 - span(t, t27 + .5, t27 + 1));
      big(ctx, [['More ', 0], ['say', .9], [' than you think', 0]], 110, 230, 76, k1);
      caps(ctx, "IF YOU'RE INSIDE", 114, 150, span(t, s.a, s.a + .5) * (1 - span(t, t27 + .5, t27 + 1)), { size: 22, col: GOLD.lit });
      caps(ctx, 'HOLDS A DOOR OPEN', 114, 200, span(t, tHold - .1, tHold + .4) * (1 - span(t, t28 - .3, t28 + .2)), { size: 26, col: GOLD.lit });
      caps(ctx, 'THE TEAM · TOMORROW\'S EXPERTS', 114, 200, span(t, tExp - .3, tExp + .2) * (1 - span(t, t29 - .2, t29 + .3)), { size: 24, col: P.cream });
      caps(ctx, 'HOW YOUR KIDS GET IN', 114, 200, span(t, tKids - .3, tKids + .2), { size: 24, col: GOLD.lit });
    } };

  // ================================================================ S6 the jobs report
  const PX = 470, PY = 190, PW = 980, PH = 520;
  const S6 = { id: 'E.01', pre: .3, out: { k: 'pull', lead: .5, dur: 1.3, win: (t) => S7.plate || [780, 340, 360, 120], radius: 6, fadeFrom: .5, fadeTo: .98 },
    draw(ctx, t, s) {
      const tRep = s.w('jobs report'), tLow = s.w('low, remember'), tRem = s.w('remember');
      K.ground(ctx, t, { glow: [960, 480, 1100, .4], stars: 30 });
      const z = 1.02 + .04 * sineIO(span(t, s.a, s.b + .5));
      K.view(ctx, { z, fx: 960, fy: 450, x: K.drift(t, 4, 27) }, 1, () => {
        K.plate(ctx, PX, PY, PW, PH, t, span(t, s.a - .2, s.a + .7), { head: 'THE MONTHLY JOBS REPORT · REBUILT' });
        const u = span(t, tRep - .2, tRep + .4);
        K.T(ctx, 'Unemployment rate', PX + 60, PY + 260, { size: 92, serif: true, col: K.PAPER.ink, a: u });
        const lw = measure('low', 120, true), lk = span(t, tLow - .15, tLow + .35);
        if (lk > 0) { ctx.fillStyle = rgba(K.PAPER.mark, .35); ctx.fillRect(PX + 52, PY + 312, (lw + 24) * sineIO(lk), 120); K.T(ctx, 'low', PX + 64, PY + 410, { size: 120, serif: true, col: K.PAPER.ink, a: lk }); }
        caps(ctx, 'COUNTS PEOPLE', PX + 380, PY + 380, span(t, tRem - .1, tRem + .4), { size: 24, col: K.PAPER.ink2 });
      });
    } };

  // ================================================================ S7 the kernsatz: counts people · doesn't count doors
  const GX = 960, GYc = 780;
  const S7 = { id: 'E.02', pre: .3, out: { k: 'fn', lead: .45, dur: 1.2, fn: K.revealFn((t) => S7.dr || [GX + 500, GYc - 230, 120, 230], { edge: GOLD.lit, radius: 2 }) },
    draw(ctx, t, s) {
      const tCount = s.w('counts people'), t3 = s.r('E.03'), tDoors = s.w('doors.'), tE4 = s.r('E.04');
      K.ground(ctx, t, { glow: [960, 560, 1000, .45], stars: 30 });
      const dk = span(t, tDoors - .9, tE4 + .1);
      K.countGate(ctx, t, { x: GX, y: GYc, pass: span(t, s.a - .8, tE4 + .3), door: dk });
      S7.plate = [GX - 180, GYc - 300 - 140, 360, 120];
      S7.dr = [lerp(GX - 700, GX + 560, sineIO(Math.max(dk, .01))) - 60, GYc - 230, 120, 230];
      B3.sayLine(ctx, t, [['The', s.w('The unemployment')], ['unemployment', s.w('unemployment rate counts')], ['rate', s.w('rate counts')], ['counts', tCount], ['people.', s.w('people.')]], 960, 170, 66, { align: 'center' });
      B3.sayLine(ctx, t, [["It", s.w("It doesn't")], ["doesn't", s.w("doesn't count")], ['count', s.w('count doors')], ['doors.', tDoors, .95]], 960, 262, 66, { align: 'center' });
      caps(ctx, 'NOT COUNTED', S7.dr[0] + 60, GYc + 46, span(t, tDoors + .1, tDoors + .5), { size: 20, col: GOLD.lit, align: 'center' });
      void t3;
    } };

  // ================================================================ S8 the street: doors are counted somewhere else
  const S8 = { id: 'E.04', pre: .3, out: { k: 'portal', lead: .5, dur: 1.25, win: (t) => S8.d2 || [845, 390, 230, 400], radius: 2 },
    draw(ctx, t, s) {
      const tSome = s.w('somewhere else'), t5 = s.r('E.05'), t6 = s.r('E.06'), tCall = s.w('callback'), t7 = s.r('E.07'), tAns = s.w('an answer');
      const cam = { z: 1.0 + .04 * sineIO(span(t, s.a, s.b + .5)), fx: 960, fy: 600, x: K.drift(t, 4, 29) };
      const o1 = sineIO(span(t, t5 - .3, t5 + 1.0)), o3 = sineIO(span(t, t6 - .3, t6 + 1.0)), o2 = sineIO(span(t, t7 - .3, t7 + 1.0));
      const r = K.street(ctx, t, { cam, lit: [.5 + .5 * o1, .5 + .5 * o2, .5 + .5 * o3], open: [o1 * .8, o2 * .7, o3 * .8] });
      S8.d2 = r.doors[1];
      K.view(ctx, cam, 1, () => {
        // a soft light runs along the street
        const run = span(t, s.a - .1, tSome + .6); if (run > 0 && run < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const x = lerp(-200, W + 200, sineIO(run));
          ctx.fillStyle = K.rad(ctx, x, STREET.gy, 260, [[0, rgba(GOLD.lit, .45)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(x - 300, STREET.gy - 260, 600, 420); ctx.restore(); }
        // E.05: a young figure walks into door 1
        const w1 = span(t, t5 - .5, t5 + 1.6); if (w1 > 0 && w1 < 1) { const x = lerp(160, STREET.xs[0] + 40, w1); ctx.save(); ctx.globalAlpha *= 1 - span(w1, .75, 1); K.person(ctx, x, STREET.gy + 8, 120, { pose: 'walk', walk: t * 4.4, dir: 1, light: 1 }); ctx.restore(); }
        // E.06: a call line comes back out of door 3 to a figure waiting beside it
        ctx.save(); ctx.globalAlpha *= span(t, t6 - .6, t6); K.person(ctx, 1760, STREET.gy + 8, 124, { pose: 'stand', dir: -1, look: .2, light: 1, long: true }); ctx.restore();
        B3.phoneArc(ctx, STREET.xs[2], STREET.gy - 230, 1755, STREET.gy - 96, span(t, tCall - .4, tCall + .7), t, { col: AMBER.base, lift: 120 });
        // E.07: an application card comes back out of door 2, answered, to a figure in front of it
        ctx.save(); ctx.globalAlpha *= span(t, t7 - .6, t7); K.person(ctx, 1180, STREET.gy + 8, 118, { pose: 'stand', dir: -1, look: .25, light: 1 }); ctx.restore();
        const ck = span(t, tAns - .9, tAns + .3); if (ck > 0) { const x = lerp(STREET.xs[1], 1150, sineIO(ck)), y = lerp(STREET.gy - 250, STREET.gy - 90, sineIO(ck)) - 90 * Math.sin(Math.PI * ck);
          K.appCard(ctx, x, y, 80, t, { rot: lerp(.3, -.05, ck), label: 'ANSWERED', a: clamp(ck * 4) }); }
      });
      const lx = (i) => K.viewPt(cam, 1, STREET.xs[i], 0)[0];
      caps(ctx, 'COUNTED SOMEWHERE ELSE', 960, 180, span(t, tSome - .2, tSome + .3) * (1 - span(t, t5 - .2, t5 + .3)), { size: 28, col: P.cream, align: 'center' });
      caps(ctx, 'A FIRST JOB', lx(0), 262, span(t, t5 - .1, t5 + .4), { size: 26, col: GOLD.lit, align: 'center' });
      caps(ctx, 'A CALLBACK', lx(2), 262, span(t, tCall - .1, tCall + .4), { size: 26, col: AMBER.base, align: 'center' });
      caps(ctx, 'AN ANSWER', lx(1), 262, span(t, tAns - .2, tAns + .3), { size: 26, col: STEEL.lit, align: 'center' });
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8];
}
