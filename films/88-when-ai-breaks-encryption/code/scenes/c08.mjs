// Film 88 · c08 WHY THE HURRY (5.01–5.15, B3). Seam in: c07 holds K.hall({ cam z 0, rows 0-1 changed }) = my first frame (5.01 − .35).
// S1 '5.01'  THE HALL, the camera travels along the rows to where the changed locks end · ONLY HALF DONE
//    carrier: IRIS out of one of the changed (steel) locks of the hall →
// S2 '5.01b' THE TWO JOBS again: SECRET (envelope) hangs on a NEW lock · PROOF (bank sign + tick) still on the OLD one · ALMOST EVERYWHERE
//    carrier: PULL, the picture shrinks into the calendar leaf →
// S3 '5.02'  THIS WEEK: the leaf flips to 2 DEC · the NSA release (IMMEDIATE marked) · the leaf flips to 3 DEC, Cloudflare's flag 2029 → 2027
//    carrier: IRIS out of the flag's foot on the line →
// S4 '5.05'  THE OLD LOCK, shut · WHY THE HURRY? · your phone's locked messages are copied into a store · the dial runs, IF a lock falls
//    the copies open · HARVEST NOW, DECRYPT LATER · your old messages, readable         carrier: IRIS out of the running dial →
// S5 '5.10'  THE CALENDAR BAND + the clock: QUANTUM, STILL FAR OFF · the statement, "discoveries" marked: A SECOND SOURCE ·
//    the paper folds into a second clock: A.I., its hand faster                         carrier: IRIS out of the A.I. clock (disc → disc) →
// S6 '5.15'  TWO AT ONE LOCK: the locksmith works calmly, the lock-picker (the machine with a pick) gets faster · HARD CUT (mid-roll)
import * as K from '../lib/f88_kit.mjs';
import * as B from '../lib/f88_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, big, caps, OLD, NEW, CRIM, CYAN, INK, PAPER } = K;
// the picker of 5.15 / 6.01 (the hard cut lands on it: same place, same size on both sides)
export const PICK = { lock: [960, 450, 300], disc: [1420, 420, 64], smith: [520, 770, 430] };
export const camZ1 = (t, s) => 1.6 * quartIO(span(t, s.r('5.01') - .35, s.r('5.01b') + .5));
export default async function c08(Tm, R) {
  // ================================================================ S1 the hall, half done
  const lock1 = (t, s) => { const [x, y, w] = B.hallLock(t, 1, 3, { z: camZ1(t, s), x: K.drift(t, .03, 2) }); return [x, y, w * .34]; };
  const S1 = { id: '5.01', pre: .35, out: { k: 'iris', lead: .5, dur: 1.05, c: lock1, rim: NEW.lit },
    draw(ctx, t, s) {
      const z = camZ1(t, s), tH = s.w('half');
      K.hall(ctx, t, { cam: { z, x: K.drift(t, .03, 2) }, swap: (i, r) => (r < 2 ? 1 : null), flash: (i, r) => (r === 2 ? .35 * bump(t, tH + .1, 1.4) : 0) });
      big(ctx, [['Only ', 0], ['half done', .9]], W / 2, 800, 112, span(t, tH - .25, tH + .25) * (1 - span(t, s.b - .45, s.b - .1)), { align: 'center' });
    } };
  // ================================================================ S2 the two jobs
  const LN = [520, 300, 290], LO = [1400, 300, 290];
  const S2 = { id: '5.01b', out: { k: 'pull', lead: .55, dur: 1.1, win: [700, 300, 520, 292.5], radius: 14 },
    draw(ctx, t, s) {
      const a = s.a, tc = s.r('5.01c'), tSec = s.w('secrets'), tPr = s.w('proof'), tBank = s.w('bank'), tOld = s.w('old ones'), tAl = s.w('almost');
      K.ground(ctx, t, { glow: [960, 420, 1000, .5] });
      B.zoomAt(ctx, 960, 480, B.push(t, a));
      // job 1: the secret, on a NEW lock
      B.hang(ctx, LN[0], LN[1] - LN[2] * .9); K.padlock(ctx, LN[0], LN[1] + K.drift(t, 4, 1), LN[2], t, { kind: 'new', mark: 'dots', glow: .7 + .15 * Math.sin(t * 1.3) }); K.dust(ctx, 23, 220, LN[0], LN[1], LN[2] * 1.1, LN[2], t, .55, NEW.lit);
      const e1 = expoOut(span(t, tSec - .45, tSec + .2)); B.chain(ctx, LN[0], LN[1] + LN[2] * .42, 540, e1);
      B.envelope(ctx, LN[0], 620 + (1 - e1) * -120 + K.drift(t, 2, 3), 270, { a: span(t, tSec - .45, tSec - .2), rot: .03 * Math.sin(t * .9) });
      caps(ctx, 'SECRET', LN[0], 762, span(t, tSec - .1, tSec + .3), { size: 36, align: 'center', col: P.cream });
      caps(ctx, 'ON A NEW LOCK', LN[0], 800, span(t, tSec + .15, tSec + .55), { size: 22, align: 'center', col: NEW.lit });
      // job 2: the proof, still on the OLD lock (it comes down on its line)
      const dn = expoOut(span(t, tc - .3, tc + .5)), oy = LO[1] - (1 - dn) * 520;
      if (dn > 0) {
        B.hang(ctx, LO[0], oy - LO[2] * .9); K.padlock(ctx, LO[0], oy + K.drift(t, 2, 5), LO[2], t, { kind: 'old', glow: .5 + .4 * span(t, tOld - .1, tOld + .4), lit: .8 + .2 * span(t, tOld - .1, tOld + .4) });
        const e2 = expoOut(span(t, tPr - .15, tPr + .5)); B.chain(ctx, LO[0], oy + LO[2] * .42, 528, e2 * dn);
        B.bankSign(ctx, LO[0], 618 + (1 - e2) * -120 + K.drift(t, 2, 7), 250, { a: span(t, tPr - .15, tPr + .1), tick: span(t, tBank + .7, tBank + 1.15) });
        caps(ctx, 'PROOF', LO[0], 762, span(t, tPr - .05, tPr + .35), { size: 36, align: 'center', col: P.cream });
        caps(ctx, 'STILL ON THE OLD LOCK', LO[0], 800, span(t, tOld - .1, tOld + .3), { size: 22, align: 'center', col: OLD.lit });
      }
      big(ctx, [['Almost ', 0], ['everywhere', .9]], 960, 340, 76, span(t, tAl - .1, tAl + .35) * (1 - span(t, s.b - .5, s.b - .2)), { align: 'center' });
    } };
  // ================================================================ S3 this week: NSA, Cloudflare
  const LEAF0 = [960, 450, 400], LEAF1 = [330, 330, 250], TL = { x0: 700, x1: 1700, y: 610 };
  const S3 = { id: '5.02', out: { k: 'iris', lead: .5, dur: 1.05, c: [TL.x0 + (TL.x1 - TL.x0) * 1.5 / 4, TL.y, 12] },
    draw(ctx, t, s) {
      const a = s.a, t3 = s.r('5.03'), t4 = s.r('5.04'), tQ = s.w('quiet'), tOp = s.w('operators'), tIm = s.w('immediately'), tFw = s.w('forward'), t27 = s.w('twenty twenty-seven');
      K.ground(ctx, t, { glow: [960, 450, 1000, .5] });
      B.zoomAt(ctx, 960, 480, B.push(t, a));
      // the leaf: big in the centre, then small top left as the date of everything that follows
      const mv = quartIO(span(t, t3 - .45, t3 + .45)), lx = lerp(LEAF0[0], LEAF1[0], mv), ly = lerp(LEAF0[1], LEAF1[1], mv), lw = lerp(LEAF0[2], LEAF1[2], mv);
      const f1 = quartIO(span(t, tQ - .75, tQ + .05)), f2 = quartIO(span(t, t4 - .15, t4 + .6));
      B.calLeaf(ctx, lx, ly + K.drift(t, 2, 3), lw, f2 > 0 ? { head: 'DECEMBER 2026', day: 3, sub: 'THURSDAY', flip: f2, old: { day: 2, sub: 'WEDNESDAY' } } : { head: 'DECEMBER 2026', day: 2, sub: 'WEDNESDAY', flip: f1, old: { day: 'last week', sub: 'QUIET' }, rot: -.02 * (1 - mv) });
      big(ctx, [['The quiet ', 0], ['ended', .9]], 960, 800, 96, span(t, tQ - .1, tQ + .35) * (1 - span(t, t3 - .5, t3 - .2)), { align: 'center' });
      // 5.03 the NSA release
      const dU = span(t, t3 - .2, t3 + .6) * (1 - span(t, t4 - .35, t4 + .15));
      if (dU > 0) {
        const l0 = 'NSA Advises Immediate Transition', f0 = K.measure('NSA Advises ', 46) / K.measure(l0, 46), f1b = K.measure('NSA Advises Immediate', 46) / K.measure(l0, 46);
        K.doc(ctx, t, { x: 700, y: 150, w: 1040, h: 560, u: dU, rot: .008, head: 'NATIONAL SECURITY AGENCY · PRESS RELEASE · 2 DEC 2026', size: 46, seed: 4,
          lines: [l0, 'to Post-Quantum Cryptography to Protect', 'National Security Systems', null, null, null], marks: [{ line: 0, from: f0, to: f1b, u: span(t, tIm - .15, tIm + .5) }] });
      }
      const o3 = 1 - span(t, t4 - .35, t4 - .05);
      caps(ctx, 'TO THE OPERATORS OF', 150, 560, span(t, tOp - .1, tOp + .3) * o3, { size: 22 }); caps(ctx, 'NATIONAL SECURITY SYSTEMS', 150, 596, span(t, tOp + .5, tOp + .9) * o3, { size: 22, col: P.cream });
      big(ctx, [['“immediately”', .9]], 146, 710, 84, span(t, tIm - .1, tIm + .35) * o3);
      // 5.04 Cloudflare's finish line
      const lU = span(t, t4 - .1, t4 + .7);
      if (lU > 0) {
        const X = (yr) => lerp(TL.x0, TL.x1, (yr - 2026) / 4), e = quartIO(lU), mvF = quartIO(span(t, tFw - .25, tFw + .75)), fx = lerp(X(2029.5), X(2027.5), mvF), hop = Math.sin(Math.PI * mvF) * 70;
        ctx.strokeStyle = rgba('#a9b2d8', .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(TL.x0, TL.y); ctx.lineTo(lerp(TL.x0, TL.x1, e), TL.y); ctx.stroke();
        [2026, 2027, 2028, 2029, 2030].forEach((yr, i) => { const k = span(lU, .2 + i * .15, .5 + i * .15); if (k <= 0) return; const hot = yr === 2027 ? span(t, t27 - .1, t27 + .4) : 0; ctx.fillStyle = rgba('#a9b2d8', k); ctx.fillRect(X(yr) - 1.5, TL.y - 14, 3, 28); if (yr < 2030) T(ctx, String(yr), X(yr + .5), TL.y + 70, { size: 44 + 14 * hot, serif: true, col: mixHex(yr === 2029 ? mixHex(P.cream, '#7b86b4', mvF) : P.cream, P.core1, hot), align: 'center', a: k }); });
        T(ctx, 'TODAY', X(2026.93), TL.y - 26, { size: 15, weight: 600, col: INK.sub, align: 'center', spacing: .16, a: span(lU, .5, 1) }); ctx.fillStyle = rgba(P.cream, span(lU, .5, 1)); ctx.beginPath(); ctx.arc(X(2026.93), TL.y, 6, 0, 7); ctx.fill();
        const fA = span(t, s.w('finish') - .2, s.w('finish') + .25);
        if (fA > 0) { ctx.setLineDash([6, 8]); ctx.strokeStyle = rgba(P.halo0, .6 * span(mvF, .5, 1)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(2029.5), TL.y - 150); ctx.lineTo(X(2027.5) + 125, TL.y - 150); ctx.stroke(); ctx.setLineDash([]);
          caps(ctx, '2 YEARS EARLIER', (X(2027.5) + X(2029.5)) / 2 + 60, TL.y - 166, span(t, s.w('two years') - .05, s.w('two years') + .4), { size: 22, col: P.core1, align: 'center' });
          K.halo(ctx, fx, TL.y - hop, 120, .35 * span(mvF, .8, 1)); B.flag(ctx, fx, TL.y - hop - (1 - expoOut(fA)) * 40, 190, t, { a: fA });
          ctx.fillStyle = P.core1; ctx.beginPath(); ctx.arc(fx, TL.y - hop, 8, 0, 7); ctx.fill(); }
        big(ctx, 'Cloudflare', TL.x0, 330, 96, span(t, t4 - .05, t4 + .4)); caps(ctx, 'ITS OWN FINISH LINE · FULLY POST-QUANTUM', TL.x0 + 4, 384, span(t, s.w('finish') - .1, s.w('finish') + .3), { size: 20 });
        K.source(ctx, 'CLOUDFLARE · 3 DEC 2026', span(t, t4 + .6, t4 + 1.1) * (1 - span(t, s.b - .5, s.b - .2)));
      }
    } };
  // ================================================================ S4 why the hurry: harvest now, decrypt later
  const PH = { x: 400, y: 486, h: 690 }, ST = { x: 1010, y: 340, dx: 224, dy: 140 }, DL = [1440, 226, 46], TXT = ['see you at 8', 'the code is 4471', 'don’t tell anyone', 'my new address', 'love you', 'sent you the money', 'call me tonight', 'it’s our secret', 'results are in'];
  const S4 = { id: '5.05', out: { k: 'iris', lead: .5, dur: 1.05, c: DL },
    draw(ctx, t, s) {
      const a = s.a, t6 = s.r('5.06'), t7 = s.r('5.07'), t8 = s.r('5.08'), t9 = s.r('5.09'), tWhy = s.w('why'), tNo = s.w('no immediate'), tCopy = s.w('copy'), tStore = s.w('store'), tWait = s.w('wait'), tFalls = s.w('falls'), tRead = s.w('read'), tHar = s.w('harvest'), tDec = s.w('decrypt'), tMsg = s.w('old messages');
      const mv = quartIO(span(t, t6 - .5, t6 + .5));
      K.ground(ctx, t, { glow: [lerp(700, 960, mv), 470, 1000, .52] });
      B.zoomAt(ctx, 960, 480, B.push(t, a));
      // the store of copies
      if (mv > 0) {
        caps(ctx, 'COPIED TODAY · STORED', ST.x, ST.y - 100, span(t, tStore - .1, tStore + .3), { size: 20 });
        for (let i = 0; i < 9; i++) {
          const cx = ST.x + (i % 3) * ST.dx, cy = ST.y + Math.floor(i / 3) * ST.dy, u = expoOut(span(t, tCopy - .05 + i * .1, tCopy + .6 + i * .1)); if (u <= 0) continue;
          ctx.save(); ctx.translate(lerp(PH.x + 60 - cx, 0, u), lerp(PH.y - 200 + (i % 6) * 60 - cy, 0, u) - Math.sin(Math.PI * u) * 50); ctx.translate(cx + 100, cy + 56); ctx.scale(lerp(.6, 1, u), lerp(.6, 1, u)); ctx.translate(-cx - 100, -cy - 56);
          B.copyCard(ctx, cx, cy, { a: clamp(u * 3), text: TXT[i], rd: span(t, tRead + .1 + i * .06, tRead + .7 + i * .06), fall: span(t, tRead - .1 + i * .06, tRead + .6 + i * .06), dir: i % 2 ? 1 : -1 }); ctx.restore();
        }
      }
      // the old lock: big and shut (5.05), then small above the store; IF it falls (5.07) its shackle springs
      const lx = lerp(620, 1570, mv), ly = lerp(480, 236, mv), lw = lerp(360, 92, mv), op = span(t, tFalls - .05, tFalls + .5);
      K.halo(ctx, lx, ly, lw * 2.4, .5 * bump(t, tFalls, .9) * mv); K.dust(ctx, 21, 260, lx, ly, lw * .9, lw * .8, t, .5 * (1 - mv), P.halo0);
      K.padlock(ctx, lx, ly + K.drift(t, 3, 4), lw, t, { kind: 'old', glow: (.9 + .12 * Math.sin(t * .9)) * (1 - .6 * mv), open: op, pull: -lw * .03 * bump(t, tNo, .5) * (1 - mv) });
      { const k = span(t, tFalls - .15, tFalls + .25); caps(ctx, 'IF AN OLD', 1640, 222, k, { size: 17, col: CRIM.hot }); caps(ctx, 'LOCK FALLS', 1640, 248, k, { size: 17, col: CRIM.hot }); }
      const o5 = 1 - span(t, t6 - .5, t6 - .15);
      big(ctx, [['Why the ', 0], ['hurry?', .9]], 990, 480, 130, span(t, tWhy - .1, tWhy + .4) * o5);
      caps(ctx, '“NO IMMEDIATE THREAT”', 996, 560, span(t, tNo - .1, tNo + .35) * o5, { size: 24 });
      // the dial of waiting: years
      const dA = span(t, tWait - .25, tWait + .2); K.dial(ctx, DL[0], DL[1], DL[2], .05 * Math.max(0, t - tWait) + 2.2 * smooth(span(t, t7, tRead)) + .12 * Math.max(0, t - tRead), { a: dA });
      caps(ctx, 'WAIT', DL[0], DL[1] + 76, span(t, tWait - .1, tWait + .3) * (1 - span(t, t7 + .6, t7 + .9)), { size: 17, align: 'center' });
      caps(ctx, 'YEARS LATER', DL[0], DL[1] + 76, span(t, t7 + .95, t7 + 1.35), { size: 17, align: 'center', col: P.core1 });
      // your phone: the locked messages (5.06), readable at 5.09
      if (mv > 0) {
        ctx.save(); ctx.translate(0, (1 - mv) * 900);
        K.phone(ctx, t, { ...PH, thumb: .06 * Math.sin(t * .7) }, (c, w, h) => B.msgScreen(c, w, h, t, { in: (i) => expoOut(span(t, t6 - .1 + i * .06, t6 + .4 + i * .06)), rd: (i) => span(t, tMsg - .1 + i * .08, tMsg + .5 + i * .08), fall: (i) => span(t, tMsg - .3 + i * .08, tMsg + .4 + i * .08), lit: span(t, tMsg - .2, tMsg + .3) }));
        ctx.restore();
        caps(ctx, 'YOUR LOCKED DATA · TODAY', 700, 190, span(t, s.w('locked') - .1, s.w('locked') + .3) * (1 - span(t, t9 - .3, t9)), { size: 20 });
        caps(ctx, 'YOUR OLD MESSAGES · READ', 700, 190, span(t, tMsg, tMsg + .4), { size: 20, col: CRIM.hot });
      }
      K.wordsIn(ctx, t, [['Harvest', tHar], ['now,', s.w('now', 1) > tHar ? tHar + .45 : tHar + .45], ['decrypt', tDec, .9], ['later', tDec + .42, .9]], 1334, 822, 84, { align: 'center' });
    } };
  // ================================================================ S5 the two clocks
  const BAND = { x0: 170, x1: 1750, y: 660 }, Q0 = [960, 400, 150], Q1 = [1500, 410, 120], AI = [640, 410, 120];
  const S5 = { id: '5.10', out: { k: 'iris', lead: .5, dur: 1.05, c: [AI[0], AI[1], AI[2] * .9], rim: CYAN.core },
    draw(ctx, t, s) {
      const a = s.a, t11 = s.r('5.11'), t12 = s.r('5.12'), t13 = s.r('5.13'), t14 = s.r('5.14'), tQ = s.w('quantum'), tFar = s.w('far'), tDisc = s.w('discoveries'), tSrc = s.w('second source'), tAI = s.w('A.I.'), tFa = s.w('faster');
      K.ground(ctx, t, { glow: [960, 430, 1000, .5] });
      B.zoomAt(ctx, 960, 480, B.push(t, a));
      // the calendar band
      const bU = quartIO(span(t, a - .2, a + 1.2)), xe = lerp(BAND.x0, BAND.x1, bU);
      ctx.strokeStyle = rgba('#a9b2d8', .65); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(BAND.x0, BAND.y); ctx.lineTo(xe, BAND.y); ctx.stroke();
      for (let i = 0; i <= 28; i++) { const x = lerp(BAND.x0, BAND.x1, i / 28); if (x > xe) break; ctx.fillStyle = rgba('#a9b2d8', i % 2 ? .3 : .6); ctx.fillRect(x - 1, BAND.y - (i % 2 ? 7 : 14), 2, i % 2 ? 14 : 28); }
      ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(BAND.x0 + 56, BAND.y, 7, 0, 7); ctx.fill(); T(ctx, 'TODAY', BAND.x0 + 56, BAND.y + 52, { size: 17, weight: 600, col: P.cream, align: 'center', spacing: .16, a: span(t, a, a + .5) });
      T(ctx, 'YEARS  →', BAND.x1 - 60, BAND.y + 52, { size: 17, weight: 600, col: INK.sub, align: 'center', spacing: .16, a: span(bU, .8, 1) });
      // the quantum clock (gold, slow): centre, then far to the right
      const mq = quartIO(span(t, t11 - .2, t11 + 1)), qx = lerp(Q0[0], Q1[0], mq), qy = lerp(Q0[1], Q1[1], mq), qr = lerp(Q0[2], Q1[2], mq);
      K.halo(ctx, qx, qy + K.drift(t, 3, 2), qr * 2.2, .22 + .06 * Math.sin(t * 1.1)); K.dust(ctx, 27, 200, qx, qy, qr * 1.6, qr * 1.5, t, .5, P.halo0); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.arc(qx, qy, qr, 0, 7); ctx.fill();
      K.dial(ctx, qx, qy + K.drift(t, 3, 2), qr, .1 + .02 * (t - a));
      ctx.strokeStyle = rgba(P.halo0, .55); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(qx, qy + qr); ctx.lineTo(qx, BAND.y); ctx.stroke();
      const o11 = 1 - span(t, t12 - .4, t12 - .1);
      caps(ctx, 'THE COMFORTABLE THOUGHT', 200, 250, span(t, t11 - .05, t11 + .35) * o11, { size: 22 });
      big(ctx, 'Only a quantum computer', 196, 350, 84, span(t, tQ - .35, tQ + .15) * o11);
      big(ctx, [['still ', 0], ['far off', .9]], 196, 450, 84, span(t, tFar - .35, tFar + .1) * o11);
      caps(ctx, 'QUANTUM COMPUTER', qx, qy - qr - 24, span(t, tQ - .1, tQ + .3), { size: 20, align: 'center', col: P.core1 });
      const far = span(t, tFar - .2, tFar + .6); if (far > 0) { ctx.setLineDash([5, 9]); ctx.strokeStyle = rgba(P.halo0, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(BAND.x0 + 56, BAND.y - 40); ctx.lineTo(lerp(BAND.x0 + 56, qx - 14, quartIO(far)), BAND.y - 40); ctx.stroke(); ctx.setLineDash([]); }
      // 5.12 the statement: "discoveries"
      const L0 = '… A.I. companies have reported discoveries that', FR = (q) => K.measure(q, 37) / K.measure(L0, 37);
      const dOut = quartIO(span(t, t13 - .35, t13 + .35)), dU = span(t, t12 - .2, t12 + .6);
      if (dU > 0 && dOut < 1) {
        ctx.save(); ctx.translate(AI[0], AI[1]); ctx.scale(1 - dOut * .86, 1 - dOut * .86); ctx.translate(-AI[0], -AI[1]); ctx.globalAlpha = 1 - span(dOut, .55, 1);
        K.doc(ctx, t, { x: 180, y: 150, w: 920, h: 450, u: dU, rot: -.01, head: 'THE WHITE HOUSE · ONCD   NSA   CISA · 2 DEC 2026', title: 'Joint Statement', size: 37, titleSize: 42, seed: 7,
          lines: ['… A.I. companies have reported discoveries that', 'impact the security of some cryptography', 'currently in use.', null], marks: [{ line: 0, from: FR('… A.I. companies have reported '), to: FR('… A.I. companies have reported discoveries'), u: span(t, tDisc - .15, tDisc + .5) }, { line: 0, from: FR('… '), to: FR('… A.I. companies'), u: span(t, tAI - .1, tAI + .5) }] });
        ctx.restore();
      }
      caps(ctx, 'A SECOND SOURCE', 1130, 590, span(t, tSrc - .05, tSrc + .35) * (1 - span(t, t13 - .3, t13)), { size: 22, col: P.core1 });
      // 5.13 the second clock: A.I. (cyan), 5.14 its hand runs faster
      const cU = span(t, t13 - .15, t13 + .5);
      if (cU > 0) {
        const k = back(cU), fa = smooth(span(t, tFa - .5, tFa + .6)), r = AI[2] * k;
        K.halo(ctx, AI[0], AI[1], r * 2.4, .3 + .25 * fa, CYAN.body, CYAN.core); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.arc(AI[0], AI[1], r, 0, 7); ctx.fill();
        K.dial(ctx, AI[0], AI[1], r, .1 + .05 * (t - t13) + .5 * Math.max(0, t - tFa + .5) * fa, { col: CYAN.body, hand: CYAN.core });
        ctx.strokeStyle = rgba(CYAN.body, .55 * cU); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(AI[0], AI[1] + r); ctx.lineTo(AI[0], BAND.y); ctx.stroke();
        caps(ctx, 'A.I.', AI[0], AI[1] - AI[2] - 24, span(t, t13 + .1, t13 + .5), { size: 20, align: 'center', col: CYAN.core });
        big(ctx, 'A second clock', 812, 350, 76, span(t, s.w('second clock') - .1, s.w('second clock') + .4));
        big(ctx, [['maybe the ', 0], ['faster', .9], [' one', 0]], 812, 440, 76, span(t, tFa - .35, tFa + .1));
      }
    } };
  // ================================================================ S6 the locksmith and the lock-picker
  const S6 = { id: '5.15', out: { k: 'cut' },
    draw(ctx, t, s) { duo(ctx, t, { a: s.a, tPick: s.w('lock-picker'), tLearn: s.w('learns'), tSmith: s.w('locksmith'), speed: 1 + 2.6 * smooth(span(t, s.w('learns') - .2, s.b)), cross: 0, tOut: 1e9, t0: s.a }); } };
  return [S1, S2, S3, S4, S5, S6];
}
// the picture of 5.15 and 6.01: ONE new lock, the locksmith left, the lock-picker (machine + pick) right; cross 0..1 = the picker changes sides
export function duo(ctx, t, o) {
  const [lx, ly, lw] = PICK.lock, [dx, dy, dr] = PICK.disc, [sx, sy, sh] = PICK.smith, c = quartIO(clamp(o.cross ?? 0)), g = o.g ?? 0;
  K.ground(ctx, t, { glow: [960, 440, 1000, .5 + .08 * c] });
  ctx.save(); B.zoomAt(ctx, 960, 480, B.push(t, o.t0));
  ctx.translate(-g * 420, 0); ctx.translate(lx, ly); ctx.scale(1 - .22 * g, 1 - .22 * g); ctx.translate(-lx, -ly);
  K.lightCone(ctx, lx, ly + lw * .62, 330, .7);
  const lk = K.padlock(ctx, lx, ly + K.drift(t, 1.5, 4), lw, t, { kind: 'new', mark: 'dots', glow: .8 });
  B.locksmith(ctx, sx, sy, sh, t, {});
  // the picker: right of the lock, its pick in the keyhole; crossing = an arc over the lock to the locksmith's side, the pick becomes a tool at the shackle
  const px = lerp(dx, sx + 190, c), py = lerp(dy, 330, c) - Math.sin(Math.PI * c) * 250, to = [lerp(lk.hole[0] + lw * .05, lx - lw * .32, c), lerp(lk.hole[1] + lw * .02, ly - lw * .62, c)];
  B.picker(ctx, px, py, dr, t, { to, speed: o.speed, phase: o.phase, pick: 1 - .999 * bump(c, .15, .7), think: .3 + .25 * o.speed });
  const cA = 1 - span(t, o.tOut - .3, o.tOut);
  caps(ctx, 'THE LOCKSMITH', sx - 30, sy + 44, span(t, o.tSmith - .1, o.tSmith + .3) * cA, { size: 20, align: 'center' });
  caps(ctx, 'THE LOCK-PICKER', lerp(dx, sx + 190, c), lerp(dy + 130, 200, c), span(t, o.tPick - .1, o.tPick + .3) * cA, { size: 20, align: 'center', col: CYAN.core });
  if (o.tLearn != null) caps(ctx, 'LEARNS FASTER?', dx, dy - 130, span(t, o.tLearn - .05, o.tLearn + .35), { size: 22, align: 'center', col: P.core1 });
  ctx.restore();
}
