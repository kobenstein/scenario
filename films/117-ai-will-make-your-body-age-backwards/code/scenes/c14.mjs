// Film 117 · c14 · Builder B3 · CH 5 · ranges not promises, the pipeline, the checkup in the late 2030s (printout again), not the rich: the sick
// rows 5.32–5.51 · ~12:20.5–13:35.6 (anchor on row ids / Tm.G(phrase) only: the placeholder slot of C14 lies after this chunk, C3/C7 before it)
// Shots (2):
//   I  (5.32–5.40) THE RANGE · THE PIPELINE: it starts on the flat amber line the C6 voice plate ended on (matched cut at the clip edge) –
//      the line turns gold and becomes an AGE axis. 5.32 a band instead of a point: A REALISTIC RANGE, the single promise point goes ash
//      (NOT A PROMISE). 5.33 AGE 50 · TODAY, ticks; the first band ≈ 10 YEARS: SINGLE DISEASES (eye, lung icons) · IF THE TRIALS HOLD. 5.34
//      a second, dashed band further out: REVERSE AGING FOR AGING ITSELF · FURTHER OUT; 5.35 it fills: LATE 60s – 70s. 5.36 the camera
//      tilts down (with a depth dip) onto the pipeline under the axis: a cyan disc lines up candidates; 5.37 the TRIALS lane runs at a fixed
//      pace (a walker on fixed step marks, the machine's ›› fast-forward goes ash): A BODY HEALS ON ITS OWN SCHEDULE; 5.38 the SEARCH
//      segment BEFORE THE TRIALS lights; 5.39 it shrinks YEARS → MONTHS, more gold candidates reach the start line, the ash long shots drop
//      out. 5.40 the lane ends at a clinic door: LATE 2030s stamps on it → PORTAL into its window …
//   J  (5.41–5.51) … a doctor's office in morning light: you in the chair, the doctor. 5.42 the printout rises (your name, CHOLESTEROL +
//      11 ORGAN AGES), one line flagged; 5.43 LIVER +9 YEARS; 5.44 the file folder tries to close and springs open again; 5.45 an arrow
//      from the line to NEXT STEP; 5.46 R: SIX MONTHS LATER, a fresh tube goes into the same analyzer, the liver marker slides back
//      (ghost + ‹‹); 5.47 no fanfare (only the paper settles); 5.48 a tick: THE RIGHT WAY. 5.49 the printout slides off, the chair is empty:
//      a stack of coins on it is struck, NOT THE RICH; 5.50 patients come in first: THE SICK · TRIALS BEGIN WITH PATIENTS; 5.51 everything
//      shrinks to ONE gold point at the frame centre → MR5 HARD CUT (the point rhymes with the single reading point on the ruler of 6.01).
// IN : cut from c13 at the end of C6 (the flat voice line, y 650, x 160–1760)   OUT: MR5 hard cut at T.MR(5) on one point (960, 540)
// Wow: none (chapter 5's wows are 5.16 and 5.23). R gestures: 5.46 (the liver marker slides back).
import * as K from '../lib/f117_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, caps, GOLD, AMBER, CY, ASH, DAWN, prng, halo, withCam, camPt, camPath, GOLDT } = K;

const VL = { y: 650, x0: 160, x1: 1760 };
const AX = (a) => 300 + (a - 50) * 40;   // the age axis: 50 → x 300, 85 → x 1700
// a candidate token (a small hexagon molecule): o.gold · o.ash · o.a
function token(ctx, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const col = o.ash ? ASH.lit : o.gold ? GOLD.lit : CY.lit;
  ctx.strokeStyle = col; ctx.lineWidth = s * .16; ctx.beginPath(); for (let i = 0; i <= 6; i++) { const q = i / 6 * Math.PI * 2 + Math.PI / 6; ctx.lineTo(x + Math.cos(q) * s, y + Math.sin(q) * s); } ctx.stroke();
  ctx.fillStyle = rgba(col, .25); ctx.fill(); ctx.restore();
}

export default async function c14(Tm, R) {
  const r = (id) => R[id];
  const G = (ph, after, fb) => { try { const v = Tm.G(ph, 0, after); if (v - after < 9) return v; } catch {} if (process.env.GDBG) console.error('G miss', ph, after, fb); return fb; };   // a phrase found far after its row = a miss: use the fallback
  const MR5 = Tm.MR(5);

  // ================================================================ I · THE RANGE · THE PIPELINE (5.32–5.40)
  const t32 = r('5.32'), t33 = r('5.33'), t34 = r('5.34'), t35 = r('5.35'), t36 = r('5.36'), t37 = r('5.37'), t38 = r('5.38'), t39 = r('5.39'), t40 = r('5.40'), t41 = r('5.41');
  const tRange = G('realistic range', t32, t32 + .4), tProm = G('not a promise', t32, t32 + 1.8), tFifty = G('fifty today', t33, t33 + .25), tSingle = G('single diseases', t33, t33 + 2.3);
  const tEye = G('an eye', t33, t33 + 3.6), tLung = G('a lung', t33, t33 + 4.2), tTen = G('ten years', t33, t33 + 6.6), tHold = G('trials hold', t33, t33 + 7.8);
  const tRev = G('reverse aging', t34, t34 + .1), tFur = G('further out', t34, t34 + 3.5), tLate = G('late sixties', t35, t35 + .4);
  const tSoft = G('software', t36, t36), tLine = G('line up', t36, t36 + .7), tHeal = G('heal', t37, t37 + 1.3), tFaster = G('faster schedule', t37, t37 + 2);
  const tSave = G('save time', t38, t38 + 1), tBefore = G('before the trials', t38, t38 + 1.9), tYears = G('years', t39, t39 + 1.1), tMonths = G('months', t39, t39 + 2.2), tStart = G('starting line', t39, t39 + 4.4), tLong = G('long shots', t39, t39 + 6.4);
  const tLate30 = G('twenty-thirties', t40, t40 + .4);
  const PY = 1440, SR = [560, 1160], TR = [1160, 1640], DOOR = [1700, PY - 260, 150, 260];   // the pipeline (world): lane y, SEARCH x-range (shrinks), TRIALS x-range, the clinic door
  const searchL = (t) => lerp(SR[0], 950, sineIO(span(t, tMonths - .6, tMonths + .6)));
  const camI = camPath([[t32 - .5, 1, 960, 540, 960, 540, 0], [t36 - .4, 1, 960, 540, 960, 540, .16], [t36 + 1.1, 1.08, 1060, 1360, 960, 560, 0], [tLate30 - .8, 1.1, 1100, 1360, 960, 560, 0],
    [tLate30 + .5, 1.5, DOOR[0] + DOOR[2] / 2, DOOR[1] + 80, 1180, 470, 0], [t41 + 1, 1.5, DOOR[0] + DOOR[2] / 2, DOOR[1] + 80, 1180, 470, 0]]);
  const doorWin = (c) => { const [x0, y0] = camPt(c, DOOR[0] + 30, DOOR[1] + 34), [x1, y1] = camPt(c, DOOR[0] + DOOR[2] - 30, DOOR[1] + 34 + (DOOR[2] - 60) * 9 / 16); return [x0, y0, x1 - x0, y1 - y0]; };
  const TOK = (() => { const rr = prng(536), out = []; for (let i = 0; i < 22; i++) out.push({ sx: 200 + rr() * 380, sy: 1240 + rr() * 380, ph: rr() * 7, long: rr() < .45, d: rr() }); return out; })();
  const I = { id: '5.32', pre: 0,
    out: { k: 'portal', lead: .45, dur: 1.2, ease: sineIO, fadeTo: .3, radius: 8, win: (t) => doorWin(camI(t)) },
    draw(ctx, t, s) {
      const c = camI(t), gold = span(t, t32, t32 + .9);
      K.night(ctx, t, { dawn: .55, glow: [960, VL.y, 1000, .32], stars: 30, seed: 531 });
      withCam(ctx, c, () => {
        // ---- the axis (the voice line, now gold)
        halo(ctx, 960, VL.y, 500, .048 * (1 - gold), AMBER.base, AMBER.core);
        ctx.strokeStyle = rgba(mixHex(AMBER.lit, GOLD.lit, gold), .8 + .15 * gold); ctx.lineWidth = 3 + 1 * gold; ctx.beginPath(); ctx.moveTo(VL.x0, VL.y); ctx.lineTo(VL.x1, VL.y); ctx.stroke();
        const tk = span(t, tFifty - .3, tFifty + .9);
        if (tk > 0) for (let a = 50; a <= 85; a += 5) { const x = AX(a), k = span(tk, (a - 50) / 50, (a - 50) / 50 + .3); if (k <= 0) continue; ctx.fillStyle = rgba(P.cream, .6 * k); ctx.fillRect(x - 1, VL.y - 10, 2, 20); caps(ctx, String(a), x, VL.y + 42, k * .8, { size: 18, col: '#c4cff6', align: 'center', spacing: .1 }); }
        // today: AGE 50
        const tu = span(t, tFifty - .2, tFifty + .3); if (tu > 0) { ctx.fillStyle = rgba(P.cream, tu); ctx.beginPath(); ctx.arc(AX(50), VL.y, 11 * back(tu), 0, 7); ctx.fill(); caps(ctx, 'AGE 50 · TODAY', AX(50), VL.y + 78, tu, { size: 18, col: P.cream, align: 'center', spacing: .2 }); }
        // 5.32 the promise point (ash, gone) and the first band (the range)
        const pp = span(t, t32 - .1, t32 + .3) * (1 - span(t, tProm + .2, tProm + .9)); if (pp > 0) { const col = mixHex(GOLD.lit, ASH.lit, span(t, tProm - .1, tProm + .3)); ctx.fillStyle = rgba(col, pp); ctx.beginPath(); ctx.arc(AX(60), VL.y, 13, 0, 7); ctx.fill(); if (t > tProm) K.cross(ctx, AX(60), VL.y, 34, span(t, tProm, tProm + .35) * pp); }
        const b1 = expoOut(span(t, tRange - .2, tRange + .7)); if (b1 > 0) { const x0 = lerp(AX(60), AX(57), b1), x1 = lerp(AX(60), AX(63), b1);
          ctx.fillStyle = rgba(GOLD.lit, .3 + .15 * Math.sin(t * 1.4)); ctx.beginPath(); ctx.roundRect(x0, VL.y - 16, x1 - x0, 32, 6); ctx.fill(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.stroke();
          const lab1 = t < tSingle - .3; caps(ctx, 'A REALISTIC RANGE', AX(60), VL.y - 44, span(t, tRange, tRange + .4) * (1 - span(t, tSingle - .5, tSingle - .1)), { size: 20, col: GOLD.lit, align: 'center', spacing: .2 });
          caps(ctx, 'NOT A PROMISE', AX(60), VL.y - 76, span(t, tProm, tProm + .4) * (1 - span(t, tSingle - .5, tSingle - .1)), { size: 18, col: ASH.lit, align: 'center', spacing: .2 });
          if (!lab1) { caps(ctx, 'SINGLE DISEASES', AX(60), VL.y - 44, span(t, tSingle - .2, tSingle + .3), { size: 20, col: GOLD.lit, align: 'center', spacing: .2 });
            K.organIcon(ctx, 'eye', AX(60) - 40, VL.y - 112, 52, { a: span(t, tEye - .2, tEye + .2), col: GOLD.lit }); K.organIcon(ctx, 'lung', AX(60) + 40, VL.y - 112, 52, { a: span(t, tLung - .2, tLung + .2), col: GOLD.lit });
            caps(ctx, '≈ 10 YEARS', AX(60), VL.y + 120, span(t, tTen - .2, tTen + .3), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
            caps(ctx, 'IF THE TRIALS HOLD', AX(60), VL.y + 152, span(t, tHold - .2, tHold + .3), { size: 18, col: '#c4cff6', align: 'center', spacing: .2 }); } }
        // 5.34 the second band, dashed, further out · 5.35 it fills: LATE 60s – 70s
        const b2 = expoOut(span(t, tRev - .2, tRev + .8)), f2 = span(t, tLate - .3, tLate + .6); if (b2 > 0) { const x0 = AX(67), x1 = lerp(AX(67), AX(79), b2);
          if (f2 > 0) { ctx.fillStyle = rgba(GOLD.lit, (.28 + .12 * Math.sin(t * 1.4)) * f2); ctx.beginPath(); ctx.roundRect(x0, VL.y - 16, x1 - x0, 32, 6); ctx.fill(); halo(ctx, (x0 + x1) / 2, VL.y, 260, .3 * f2, GOLD.base, GOLD.core); }
          ctx.save(); ctx.setLineDash([10, 8]); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x0, VL.y - 16, x1 - x0, 32, 6); ctx.stroke(); ctx.restore();
          caps(ctx, 'REVERSE AGING', AX(73), VL.y - 76, span(t, tRev, tRev + .5), { size: 20, col: GOLD.lit, align: 'center', spacing: .2 });
          caps(ctx, 'FOR AGING ITSELF', AX(73), VL.y - 44, span(t, tRev + .3, tRev + .8), { size: 18, col: '#c4cff6', align: 'center', spacing: .2 });
          caps(ctx, 'FURTHER OUT', AX(73), VL.y + 120, span(t, tFur - .2, tFur + .3) * (1 - f2), { size: 22, col: '#c4cff6', align: 'center', spacing: .2 });
          caps(ctx, 'LATE 60s – 70s', AX(73), VL.y + 120, f2, { size: 24, col: GOLD.lit, align: 'center', spacing: .2 }); }

        // ---- the pipeline (under the axis)
        const pu = span(t, t36 - .6, t36 + .6); if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu;
          const sl = searchL(t), bt = span(t, tBefore - .3, tBefore + .3);
          // lane bed
          ctx.fillStyle = rgba('#0a0f34', .6); ctx.beginPath(); ctx.roundRect(sl - 20, PY - 34, DOOR[0] - sl + 20, 68, 34); ctx.fill();
          // SEARCH (before the trials): lights on 5.38, shrinks on 5.39
          ctx.fillStyle = rgba(mixHex('#3a4290', GOLD.base, bt), .55 + .3 * bt); ctx.beginPath(); ctx.roundRect(sl, PY - 22, SR[1] - sl - 8, 44, 22); ctx.fill();
          const yrs = span(t, tMonths - .3, tMonths + .3);
          caps(ctx, 'SEARCH', (sl + SR[1]) / 2, PY - 52, 1, { size: 18, col: bt > .5 ? GOLD.lit : '#c4cff6', align: 'center', spacing: .22 });
          caps(ctx, 'YEARS', (sl + SR[1]) / 2, PY + 8, span(t, tYears - .3, tYears + .2) * (1 - yrs), { size: 18, col: P.cream, align: 'center', spacing: .2 });
          caps(ctx, 'MONTHS', (sl + SR[1]) / 2, PY + 8, yrs, { size: 16, col: '#1a1440', align: 'center', spacing: .14 });
          caps(ctx, 'BEFORE THE TRIALS', (sl + SR[1]) / 2, PY + 76, bt, { size: 18, col: GOLD.lit, align: 'center', spacing: .2 });
          // TRIALS: fixed step marks, a walker at a fixed pace
          ctx.fillStyle = rgba('#5a64b0', .6); ctx.beginPath(); ctx.roundRect(TR[0], PY - 22, TR[1] - TR[0], 44, 22); ctx.fill();
          for (let x = TR[0] + 30; x < TR[1]; x += 40) { ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(x, PY - 6, 3, 12); }
          caps(ctx, 'TRIALS', (TR[0] + TR[1]) / 2, PY - 52, 1, { size: 18, col: '#c4cff6', align: 'center', spacing: .22 });
          const wk = ((t - t36) * 46) % (TR[1] - TR[0] - 60); K.person(ctx, TR[0] + 30 + wk, PY - 24, 110, { view: 'side', dir: 1, walk: wk / 18, light: -1, back: .3, rim: GOLD.lit });
          const ff = span(t, tFaster - .5, tFaster); if (ff > 0) { const ash = span(t, tFaster, tFaster + .5); caps(ctx, '››', TR[0] + 120, PY - 100, ff, { size: 44, col: mixHex(CY.lit, ASH.lit, ash) }); if (ash > 0) K.strike(ctx, TR[0] + 110, PY - 112, 70, ash, { col: ASH.lit, lw: 5 }); }
          caps(ctx, 'A BODY HEALS ON ITS OWN SCHEDULE', (TR[0] + TR[1]) / 2, PY + 76, span(t, tHeal - .2, tHeal + .4) * (1 - bt), { size: 18, col: GOLD.lit, align: 'center', spacing: .2 });
          // the clinic door at the end of the lane
          const [dx, dy, dw, dh] = DOOR; ctx.fillStyle = '#25296c'; ctx.fillRect(dx - 20, dy - 20, dw + 40, dh + 20); ctx.fillStyle = K.lin(ctx, 0, dy, 0, dy + dh, [[0, '#3a4288'], [1, '#2a2f72']]); ctx.fillRect(dx, dy, dw, dh);
          ctx.fillStyle = K.lin(ctx, 0, dy + 34, 0, dy + 34 + (dw - 60) * 9 / 16, [[0, mixHex(DAWN.sun, '#ffffff', .3)], [1, DAWN.low]]); ctx.fillRect(dx + 30, dy + 34, dw - 60, (dw - 60) * 9 / 16);
          ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(dx + dw - 22, dy + dh * .55, 6, 0, 7); ctx.fill();
          caps(ctx, 'PATIENTS', dx + dw / 2, dy - 34, 1, { size: 16, col: '#c4cff6', align: 'center', spacing: .24 });
          ctx.restore();
          // the machine lines up candidates: tokens fly from the cloud into a row at the start of SEARCH; 5.39 more reach the start, long shots drop
          K.ai(ctx, 300, 1300, 60, t, { a: pu * span(t, tSoft - .3, tSoft + .3), think: .4, label: 'SOFTWARE' });
          const lk = span(t, tLine - .5, tLine + .9), more = span(t, tStart - .9, tStart + .4), drop = span(t, tLong - .5, tLong + .7);
          const yq = span(t, tMonths - .3, tMonths + .9);
          TOK.forEach((q, i) => { const inRow = i < 8 || more > q.d, k = inRow ? sineIO(clamp((i < 8 ? lk : more) * 1.6 - q.d * .6)) : 0, isLong = q.long && i >= 8;
            const qx = lerp(lerp(sl + 34, SR[1] - 34, Math.min(i, 7) / 7), TR[0] - 26 - i * 30, yq), x = lerp(q.sx + 10 * Math.sin(t + q.ph), qx, k), y = lerp(q.sy + 8 * Math.cos(t * .8 + q.ph), PY, k);
            const fall = isLong ? drop : 0; token(ctx, x, y + fall * 160, 14, { a: pu * span(t, t36 - .2 + q.d * .4, t36 + .3 + q.d * .4) * (1 - fall), gold: k > .9 && !isLong, ash: isLong && drop > 0 }); });
        }
        // 5.40 LATE 2030s stamps on the door
        K.stamp(ctx, 'LATE 2030s', DOOR[0] + DOOR[2] / 2, DOOR[1] + DOOR[3] * .72, span(t, tLate30 - .2, tLate30 + .3), { size: 26, rot: -.06 });
      });
      K.say(ctx, t, { a: tRange - .3, ca: tProm, b: t33 + .1, big: 'A realistic', big2: [['range', GOLDT]], caps: 'NOT A PROMISE', size: 84, y: 300 });
      K.say(ctx, t, { a: tFifty - .3, ca: tTen, b: t34 + .05, big: 'If you are 50', caps: 'SINGLE DISEASES · ≈ 10 YEARS', size: 80, y: 300 });
      K.say(ctx, t, { a: tRev - .2, ca: tLate, b: t36 - .3, big: 'Aging itself:', big2: [['further out', GOLDT]], caps: 'YOUR LATE 60s OR 70s', size: 80, y: 300 });
      K.say(ctx, t, { a: t36 + .9, b: t37 + .05, big: 'Software', big2: 'lines up candidates', size: 72, y: 300 });
      K.say(ctx, t, { a: tHeal - .6, b: t38 + .05, big: 'A body heals', big2: [['on its own ', null], ['schedule', GOLDT]], size: 72, y: 300 });
      K.say(ctx, t, { a: tSave - .4, ca: tBefore, b: t39 + .05, big: 'Machines save time', caps: 'BEFORE THE TRIALS', size: 72, y: 300 });
      K.say(ctx, t, { a: tYears - .3, a2: tMonths - .2, ca: tStart, b: t40 + .05, big: [['Years', null]], big2: [['→ ', null], ['months', GOLDT]], caps: 'MORE CANDIDATES · FEWER LONG SHOTS', size: 80, y: 300 });
      K.say(ctx, t, { a: tLate30 - .3, b: s.b + .3, big: 'The late 2030s', size: 84, y: 300 });
    } };
  // ================================================================ J · THE CHECKUP (5.41–5.51)
  const t42 = r('5.42'), t43 = r('5.43'), t44 = r('5.44'), t45 = r('5.45'), t46 = r('5.46'), t47 = r('5.47'), t48 = r('5.48'), t49 = r('5.49'), t50 = r('5.50'), t51 = r('5.51');
  const tChk = G('routine checkup', t41, t41 + .1), tChol = G('cholesterol', t42, t42 + .5), tPrint = G('printout', t42, t42 + 1.6), tEleven = G('eleven organ', t42, t42 + 2.6), tFlag = G('flagged', t42, t42 + 5);
  const tLiver = G('liver', t43, t43 + .1), tNine = G('nine years', t43, t43 + .8), tFile = G('file', t44, t44 + 2.8), tNext = G('go next', t45, t45 + .9);
  const tSix = G('six months later', t46, t46), tSample = G('fresh sample', t46, t46 + 1.1), tMach = G('same machine', t46, t46 + 2.5), tMoved = G('moved', t46, t46 + 4.4), tFan = G('fanfare', t47, t47 + .1), tRight = G('right way', t48, t48 + 1.1);
  const tRich = G('the rich', t49, t49 + 1.8), tSick = G('the sick', t50, t50 + .3), tPat = G('patients', t50, t50 + 2.5), tOne = G('one thing', t51, t51 + 1.8);
  const ROWS = [['heart', 61], ['lung', 63], ['liver', 71], ['kidney', 64], ['brain', 60], ['intestine', 62], ['pancreas', 61], ['artery', 63], ['immune', 60], ['muscle', 59], ['fat', 62]], LI = 2;
  const rowsAt = (t) => ROWS.map(([organ, v], i) => (i === LI ? { organ, v: lerp(71, 65, quartIO(span(t, tMoved - .9, tMoved + .9))), ghost: t > tMoved - .9 ? 71 : undefined } : { organ, v }));
  const PRT = { x: 980, y: 110, w: 680 };
  const DESK = [820, 700, 760], CHAIR = [900, 760], DOC = [1520, 930, 380], YOU = [930, 930, 380], AN = [1330, 700];   // desk (x, top y, w) · chair seat · doctor · you · analyzer on the desk
  const prtU = (t) => span(t, tPrint - .6, tPrint + .5) * (1 - span(t, t49 - .5, t49 + .3));
  const shrink = (t) => sineIO(span(t, tOne - 1.1, tOne + .25));
  const J = { id: '5.41', pre: 0, out: { k: 'cut' },   // MR5: the hard cut lands on 6.01 (c15, pre = R['6.01'] − T.MR(5))
    draw(ctx, t, s) {
      const pu = prtU(t), dim = .55 * pu, sh = shrink(t), empty = span(t, t49 - .9, t49 - .2);
      K.night(ctx, t, { dawn: lerp(.85, .3, sh), glow: [960, 540, lerp(1000, 300, sh), .3], stars: Math.round(40 * sh), seed: 541 });
      ctx.save(); const z = lerp(1.1, .004, sh) * (1 + .03 * sineIO(span(t, t41, t42))); K.zoomAt(ctx, z, 960, 540); ctx.translate(0, -110 * (1 - sh)); ctx.globalAlpha *= 1 - span(sh, .7, 1);
      // ---- the office: wall, window with morning light, desk, analyzer, the doctor, you in the chair
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, 940, [[0, '#2c3176'], [1, '#22276a']]); ctx.fillRect(-200, -200, 2400, 1140);
      ctx.fillStyle = '#1a1e5a'; ctx.fillRect(1640, 140, 220, 420); ctx.fillStyle = K.lin(ctx, 0, 160, 0, 540, [[0, mixHex(DAWN.sun, '#ffffff', .35)], [1, DAWN.low]]); ctx.fillRect(1656, 156, 188, 388);
      ctx.fillStyle = '#1a1e5a'; ctx.fillRect(1746, 156, 8, 388); ctx.fillRect(1656, 346, 188, 8); halo(ctx, 1750, 560, 420, .4, DAWN.low, DAWN.sun);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 1750, 350, 1100, 940, [[0, rgba(DAWN.sun, .16)], [1, rgba(DAWN.sun, 0)]]); ctx.beginPath(); ctx.moveTo(1656, 156); ctx.lineTo(1844, 544); ctx.lineTo(1300, 940); ctx.lineTo(1000, 940); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#2b2f6e'; ctx.fillRect(-200, 930, 2400, 300); ctx.fillStyle = rgba(DAWN.sun, .22); ctx.fillRect(-200, 930, 2400, 2);
      // the doctor behind the desk (facing you)
      K.person(ctx, DOC[0], DOC[1], DOC[2], { view: 'side', dir: -1, light: 1, back: .35, rim: DAWN.sun, long: true, armR: [1.2, 1.6] });
      // the desk
      const [dx, dy, dw] = DESK; ctx.fillStyle = '#3a3f86'; ctx.fillRect(dx, dy, dw, 16); ctx.fillStyle = '#272c70'; ctx.fillRect(dx + 30, dy + 16, dw - 60, 214); ctx.fillStyle = rgba(DAWN.sun, .3); ctx.fillRect(dx, dy, dw, 2);
      // the analyzer (the same machine, 5.46): a box with a slot and a small cyan light
      ctx.fillStyle = '#4a508f'; ctx.beginPath(); ctx.roundRect(AN[0] - 70, AN[1] - 110, 140, 110, 10); ctx.fill(); ctx.fillStyle = '#141850'; ctx.fillRect(AN[0] - 30, AN[1] - 96, 60, 10);
      const busy = span(t, tMach - .3, tMach + .2) * (1 - span(t, tMoved + .2, tMoved + .8)); ctx.fillStyle = mixHex(CY.deep, CY.lit, .4 + .6 * busy * (.5 + .5 * Math.sin(t * 9))); ctx.beginPath(); ctx.arc(AN[0] + 44, AN[1] - 30, 7, 0, 7); ctx.fill();
      // the tube goes into the slot (5.46)
      const tb = span(t, tSample - .5, tMach + .2); if (tb > 0 && tb < 1) { const k = sineIO(tb), x = lerp(AN[0] - 260, AN[0], k), y = lerp(AN[1] - 60, AN[1] - 96, k) - Math.sin(Math.PI * k) * 80; ctx.save(); ctx.beginPath(); ctx.rect(x - 40, AN[1] - 400, 80, 400 - 6 - (k > .85 ? 100 * span(k, .85, 1) : 0)); ctx.clip(); K.tube(ctx, t, x, y + (k > .85 ? 60 * span(k, .85, 1) : 0), 90, { u: clamp(tb * 4) }); ctx.restore(); }
      // you in the chair: the chair's body hides your legs
      const yu = 1 - empty; if (yu > 0) { ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, YOU[0] - 40 * empty, YOU[1], YOU[2], { view: 'side', dir: 1, hood: false, light: 1, back: .45, rim: mixHex(GOLD.lit, DAWN.sun, .5), armR: [.7, 1.2] }); ctx.restore(); }
      const [cx, cy] = CHAIR; ctx.fillStyle = '#3c4288'; ctx.beginPath(); ctx.roundRect(cx - 110, cy - 10, 210, 30, 10); ctx.fill(); ctx.fillStyle = '#2e3378'; ctx.fillRect(cx - 100, cy + 20, 190, 150); ctx.fillStyle = '#343a80'; ctx.beginPath(); ctx.roundRect(cx - 130, cy - 230, 34, 400, 12); ctx.fill();
      // 5.49 the empty chair: a stack of coins on it, struck (NOT THE RICH)
      const co = span(t, t49 - .2, t49 + .5) * (1 - span(t, tSick - .3, tSick + .3)); if (co > 0) { ctx.save(); ctx.globalAlpha *= co; for (let i = 0; i < 6; i++) { ctx.fillStyle = mixHex(GOLD.shade, GOLD.lit, i / 6); ctx.beginPath(); ctx.ellipse(cx, cy - 20 - i * 14 * back(clamp(co * 1.4 - i * .08)), 46, 13, 0, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD.deep, .6); ctx.lineWidth = 2; ctx.stroke(); }
        ctx.restore(); if (t > tRich - .1) K.strike(ctx, cx - 90, cy - 70, 180, span(t, tRich - .1, tRich + .3) * co, { col: P.cream, lw: 7, tilt: -.3 }); caps(ctx, 'NOT THE RICH', cx, cy - 150, span(t, tRich, tRich + .4) * co, { size: 22, col: GOLD.lit, align: 'center', spacing: .22 }); }
      // 5.50 the patients come in first (from the left, the first one sits down)
      const pa = span(t, tSick - .6, tSick + .2); if (pa > 0) for (let i = 0; i < 3; i++) { const k = span(t, tSick - .4 + i * .35, tPat + 1.2 + i * .35), x = lerp(-120 - i * 150, 700 - i * 150, sineIO(k));
        ctx.save(); ctx.globalAlpha *= clamp(pa * 2); K.person(ctx, x, 930, 340 - i * 10, { view: 'side', dir: 1, walk: k < 1 ? x / 40 : undefined, light: 1, back: .45, rim: GOLD.lit, lean: .06 }); ctx.restore(); }
      caps(ctx, 'THE SICK · TRIALS BEGIN WITH PATIENTS', 1250, 260, span(t, tPat - .3, tPat + .3) * (1 - sh), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
      ctx.restore();
      // ---- the printout (5.42–5.48) over a dimmed room
      if (dim > 0) { ctx.fillStyle = rgba('#070b2a', dim); ctx.fillRect(0, 0, W, H); }
      if (pu > 0) {
        const fold = span(t, tFile - .9, tFile + .2), bounce = span(t, tFile - .1, tFile + .9);
        const slideX = (1 - expoOut(clamp(pu * 1.3))) * 300 + 900 * sineIO(span(t, t49 - .5, t49 + .3));
        ctx.save(); ctx.translate(slideX, 0);
        // the file folder behind the paper (5.44): its flap swings shut and springs open again
        const fo = fold * (1 - span(t, tNext - .6, tNext)); if (fo > 0) { ctx.save(); ctx.globalAlpha *= fo; ctx.fillStyle = '#c9a26a'; ctx.beginPath(); ctx.roundRect(PRT.x - 40, PRT.y + 40, PRT.w + 80, 640, 12); ctx.fill(); ctx.fillStyle = '#b48c58'; ctx.fillRect(PRT.x - 40, PRT.y + 20, 220, 40); ctx.restore(); }
        const out = K.printout(ctx, t, { x: PRT.x, y: PRT.y, w: PRT.w, u: pu, rows: rowsAt(t), ref: 62, rowH: 40, labelW: 300, labelSize: 16, head: 'YOUR CHECKUP · CHOLESTEROL 182 · 11 ORGAN AGES', sel: t > tFlag - .3 ? LI : null, refLabel: 'YOU 62' });
        const ry = out.rows[LI] ? out.rows[LI].y + 20 : PRT.y + 200;
        if (fold > 0) { const fl = Math.sin(Math.PI * clamp(fold * .6 + bounce * .4)) * (1 - span(bounce, .7, 1)) * .9 + 0 * fold; const ang = lerp(-1.4, 0, fl); if (fl > .03) {
          ctx.save(); ctx.translate(PRT.x - 40, PRT.y + 40); ctx.transform(1, 0, 0, Math.cos(ang), 0, 0); ctx.fillStyle = rgba('#d8b47c', .96); ctx.beginPath(); ctx.roundRect(0, 0, PRT.w + 80, 640, 12); ctx.fill(); ctx.restore(); } }
        // the flag (5.42) + LIVER +9 YEARS (5.43)
        const fg = span(t, tFlag - .3, tFlag + .2); if (fg > 0) { ctx.fillStyle = rgba(GOLD.lit, fg); ctx.beginPath(); ctx.moveTo(PRT.x - 18, ry - 18); ctx.lineTo(PRT.x + 8, ry); ctx.lineTo(PRT.x - 18, ry + 18); ctx.closePath(); ctx.fill(); }
        const lv = span(t, tNine - .3, tNine + .3) * (1 - span(t, tMoved - .4, tMoved)); if (lv > 0) caps(ctx, 'LIVER +9 YEARS', PRT.x - 40, ry + 6, lv, { size: 24, col: GOLD.lit, align: 'right', spacing: .2 });
        // 5.45 arrow to NEXT STEP
        const nx = span(t, tNext - .6, tNext + .2); if (nx > 0) { const x0 = PRT.x - 40, y0 = ry + 30, x1 = 820, y1 = 760, k = expoOut(nx);
          ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 - 80, y1 - 40, lerp(x0, x1 + 150, k), lerp(y0, y1, k)); ctx.stroke();
          if (k > .9) { ctx.fillStyle = rgba('#070b2a', .7); ctx.beginPath(); ctx.roundRect(x1 - 150, y1 - 34, 300, 68, 12); ctx.fill(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 2; ctx.stroke(); caps(ctx, 'NEXT STEP →', x1, y1 + 8, span(nx, .9, 1), { size: 22, col: GOLD.lit, align: 'center', spacing: .22 }); } }
        // 5.46 SIX MONTHS LATER · the marker slides back (‹‹) · 5.48 a tick: THE RIGHT WAY
        K.stamp(ctx, 'SIX MONTHS LATER', PRT.x + PRT.w / 2, PRT.y + out.h + 60, span(t, tSix - .2, tSix + .3) * (1 - span(t, t48 + 1, t48 + 1.6)), { size: 24, rot: -.04 });
        if (t > tMoved - .9 && out.rows[LI]) { caps(ctx, '‹‹', out.rows[LI].X(rowsAt(t)[LI].v) - 50, ry + 8, span(t, tMoved - .5, tMoved) * (1 - span(t, tMoved + 1.2, tMoved + 1.8)), { size: 24, col: GOLD.deep }); }
        if (t > tRight - .5) { K.tick(ctx, PRT.x + PRT.w + 46, ry, 44, span(t, tRight - .3, tRight + .2)); caps(ctx, 'THE RIGHT WAY', PRT.x + PRT.w + 46, ry + 52, span(t, tRight, tRight + .4), { size: 16, col: GOLD.lit, align: 'center', spacing: .2 }); }
        ctx.restore();
      }
      // 5.51 one point
      const pt = span(t, tOne - .6, tOne + .2); if (pt > 0) { halo(ctx, 960, 540, 120, .55 * pt, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, pt); ctx.beginPath(); ctx.arc(960, 540, 13 * (1 + .06 * Math.sin(t * 3)), 0, 7); ctx.fill(); }
      K.say(ctx, t, { a: tChk - .4, b: t42 + .2, big: 'A routine', big2: [['checkup', GOLDT]], size: 84, y: 300 });
      K.say(ctx, t, { a: tEleven - .4, ca: tFlag, b: t43 + .05, big: '11 organ ages', caps: 'ONE LINE IS FLAGGED', size: 76, y: 300 });
      K.say(ctx, t, { a: tLiver - .2, b: t44 + .05, big: [['Liver ', null], ['+9', GOLDT]], size: 92, y: 300 });
      K.say(ctx, t, { a: tFile - .9, b: t45 + .05, big: 'Not just', big2: 'in your file', size: 80, y: 300 });
      K.say(ctx, t, { a: tNext - .5, b: tSix - .25, big: 'Somewhere', big2: [['to go ', null], ['next', GOLDT]], size: 80, y: 300 });
      K.say(ctx, t, { a: tSix - .2, ca: tMach, b: t47 + .05, big: 'Six months later', caps: 'THE SAME MACHINE', size: 76, y: 300 });
      K.say(ctx, t, { a: tFan - .3, a2: tRight - .3, b: t49 - .3, big: 'No fanfare', big2: [['the ', null], ['right way', GOLDT]], size: 80, y: 300 });
      K.say(ctx, t, { a: tRich - .9, b: t50 + .05, big: [['Not the ', null], ['rich', GOLDT]], size: 88, y: 300 });
      K.say(ctx, t, { a: tSick - .3, ca: tPat, b: t51 + .05, big: [['The ', null], ['sick', GOLDT]], caps: 'WHO HAVE SOMETHING TO LOSE', size: 88, y: 300 });
      K.say(ctx, t, { a: t51 - .1, ca: tOne - .2, b: MR5 + .2, big: 'It rests', big2: [['on ', null], ['one thing', GOLDT]], size: 80, y: 300 });
    } };

  return [I, J];
}
