// Film 88 · c09 HIRE THE LOCK-PICKER (6.01–6.21 incl. clip slot C4, B3). Starts on a HARD CUT (mid-roll) from c08's 5.15: the same
// picture of the lock, the locksmith and the picker (c08.duo), same place and size.
// S1 '6.01'  the picker crosses over to the locksmith's side · HIRE THE LOCK-PICKER · name card VAIKUNTANATHAN · his post (29 NOV 2026)
//    carrier: PORTAL through the post →
// S2 '6.04'  A ROW OF NEW LOCKS, small machine discs turn on them: OUR OWN LOCKS, FIRST · the plinth under them: A BET, TOO
//    carrier: match push onto the centre lock (PORTAL on the rect that maps it onto the big lock) →
// S3 '6.06'  ONE LOCK and the marks of every mind that tried and failed · HUMAN → MACHINE, the counter that never stops · the gold seal:
//    MORE TRUST                                  carrier: PULL back, the sealed lock is one of the row →
// S4 '6.10'  THE ROW: one lock cracks · CLIP C4 opens out of the cracked lock and folds back into it · the shelf: PLAN A breaks, B moves up
//    carrier: PULL, the picture shrinks into the paper of the statement →
// S5 '6.12'  THE 21's STATEMENT: three lines, each with its picture (keep changing · two locks on one bolt · the slot: one out, one in)
//    carrier: PORTAL through the slot →
// S6 '6.17'  THE LAB opens its gate for researchers · 16 NOV → 30 NOV · the sealed folder, ? · it travels to the government building
//    carrier: SLIDE (the light edge of the folder's paper) →
// S7 '6.21'  THE LIST for every lab: REPORT WHAT YOU TRIED · INCLUDING THE ATTACKS THAT FAILED      carrier (c10): PORTAL through the list
import * as K from '../lib/f88_kit.mjs';
import * as B from '../lib/f88_b3.mjs';
import { clipPlate } from './clips.mjs';
import { duo, PICK } from './c08.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, big, caps, OLD, NEW, CRIM, CYAN, INK, PAPER } = K;
const XS = [240, 480, 720, 960, 1200, 1440, 1680], ROW = { y: 430, w: 150 }, ONE = [560, 450, 330];
export const LIST = { x: 300, y: 120, w: 800, h: 680 }, LIST_WIN = [500, 330, 400, 225];
export default async function c09(Tm, R) {
  // ================================================================ S1 hire the lock-picker
  const POST = { x: 880, y: 470, w: 860 };
  const S1 = { id: '6.01', out: { k: 'portal', lead: .6, dur: 1.3, win: [POST.x + 40, POST.y + 20, 400, 225], radius: 12, fadeTo: .5 },
    draw(ctx, t, s) {
      const a = s.a, t2 = s.r('6.02'), t3 = s.r('6.03'), tH = s.w('hire'), g = quartIO(span(t, t2 - .35, t2 + .65));
      duo(ctx, t, { t0: a - 6.2, tPick: a - 9, tSmith: a - 9, tLearn: null, tOut: a + .35, speed: lerp(3.6, 1, span(t, a, a + 1.2)), cross: span(t, a + .1, a + 1.5), g });
      big(ctx, [['Hire ', 0], ['the lock-picker', .9]], W / 2, 820, 104, span(t, tH - .05, tH + .4) * (1 - span(t, t2 - .4, t2 - .1)), { align: 'center' });
      caps(ctx, 'ONE OF THE TWENTY-ONE', POST.x + 4, 250, span(t, s.w('twenty-one') - .1, s.w('twenty-one') + .3), { size: 22, col: P.core1 });
      K.nameCard(ctx, 'Vinod Vaikuntanathan', 'MIT · MEMBER OF THE REVIEW GROUP', POST.x + 4, 350, span(t, s.w('Vinod') - .1, s.w('Vinod') + .5), { size: 84 });
      const pu = span(t, t3 - .15, t3 + .5), tM = s.w('must');
      if (pu > 0) { ctx.save(); ctx.translate(0, (1 - expoOut(pu)) * 60); K.postCard(ctx, t, { ...POST, y: POST.y + K.drift(t, 3, 2), u: pu, name: 'Vinod Vaikuntanathan', sub: 'MIT · 29 NOV 2026', text: '“Cryptanalysis by AI models is a must.”', size: 44, hot: span(t, tM - .1, tM + .4) }); ctx.restore(); }
      K.source(ctx, 'HIS POST · 29 NOV 2026', span(t, t3 + .5, t3 + 1) * (1 - span(t, s.b - .7, s.b - .4)), { x: POST.x + 4, y: 760 });
    } };
  // ================================================================ S2 the machines on our own locks
  const kb = ONE[2] / ROW.w, WIN23 = [XS[3] - ONE[0] / kb, ROW.y - ONE[1] / kb, W / kb, H / kb];
  const S2 = { id: '6.04', out: { k: 'portal', lead: .55, dur: 1.2, win: WIN23, fadeFrom: .25, fadeTo: .8 },
    draw(ctx, t, s) {
      const a = s.a, t5 = s.r('6.05'), tM = s.w('machines'), tOwn = s.w('our own'), tF = s.w('first'), tBet = s.w('bet');
      K.ground(ctx, t, { glow: [960, 430, 1100, .5] });
      B.zoomAt(ctx, 960, 470, B.push(t, a));
      const pl = span(t, t5 - .1, t5 + .7); B.plinth(ctx, 960, ROW.y + ROW.w * .47, 1640, 150, pl, 'A BET, TOO', { size: 40, la: span(t, tBet - .1, tBet + .3) });
      B.lockRow(ctx, t, XS, ROW.y, ROW.w, (i) => ({ glow: .35 + .25 * bump(t, tOwn + i * .05, .8) }));
      XS.forEach((x, i) => { const u = expoOut(span(t, tM - .25 + i * .09, tM + .45 + i * .09)), up = quartIO(span(t, t5 - .2, t5 + .6)); if (u <= 0) return; const y = lerp(-80, 215, u) - 40 * up; B.picker(ctx, x - 64 + K.drift(t, 5, i), y + K.drift(t, 4, i + 3), 24, t, { to: [x, ROW.y - ROW.w * .1], speed: 1.4 + (i % 3) * .4, phase: t * (11 + i * 1.7) + i, pick: span(u, .7, 1) * (1 - up), think: .7 }); });
      caps(ctx, 'A.I. AGENTS', 960, 150, span(t, tM, tM + .4) * (1 - span(t, t5 - .2, t5 + .2)), { size: 24, align: 'center', col: CYAN.core });
      caps(ctx, 'OUR OWN LOCKS', 960, 630, span(t, tOwn - .1, tOwn + .3) * (1 - span(t, t5 - .3, t5)), { size: 30, align: 'center', col: NEW.lit });
      big(ctx, [['First', .9]], 960, 790, 130, span(t, tF - .1, tF + .35) * (1 - span(t, t5 - .3, t5)), { align: 'center' });
      big(ctx, [['The new locks rest on ', 0], ['a bet', .9], [', too', 0]], 960, 800, 76, span(t, tBet - .5, tBet) * (1 - span(t, s.b - .5, s.b - .2)), { align: 'center' });
    } };
  // ================================================================ S3 one lock: tried and failed · human → machine · the seal
  const MK = (() => { const r = K.prng(61), m = []; for (let i = 0; i < 64; i++) { const q = -2.4 + (i < 14 ? i / 14 : r()) * 4.6 + (i < 14 ? 0 : -.2), rr = i < 14 ? 300 : 250 + r() * 150; m.push([Math.cos(q) * rr * 1.08, Math.sin(q) * rr * .92, r() * 6]); } return m; })();
  const kc = ROW.w / ONE[2], WIN34 = [XS[2] - ONE[0] * kc, ROW.y - ONE[1] * kc, W * kc, H * kc];
  const S3 = { id: '6.06', out: { k: 'pull', lead: .55, dur: 1.2, win: WIN34, fadeFrom: .2, fadeTo: .75 },
    draw(ctx, t, s) {
      const a = s.a, t7 = s.r('6.07'), t8 = s.r('6.08'), t9 = s.r('6.09'), tCl = s.w('cleverest'), tTr = s.w('tried'), tFl = s.w('failed'), tHu = s.w('human'), tAt = s.w('attacker'), tNv = s.w('never'), tSv = s.w('survives'), tTrust = s.w('trust'), tAny = s.w('any lock');
      const sl = span(t, tTrust - .35, tTrust + .2);
      K.ground(ctx, t, { glow: [ONE[0], ONE[1], 1000, .5 + .12 * sl] });
      B.zoomAt(ctx, 760, 470, B.push(t, a));
      const [lx, ly, lw] = ONE;
      // the marks of the attempts: 14 human ones (cream), then the machine's, without end (cyan)
      MK.forEach(([mx, my, ph], i) => {
        const tm = i < 14 ? lerp(tCl - .2, tFl + .1, i / 13) : t8 + .2 + (i - 14) * .11, u = span(t, tm, tm + .3); if (u <= 0) return;
        const x = lx + mx, y = ly + my - 30, d = Math.hypot(mx, my), ux = -mx / d, uy = -my / d, col = i < 14 ? P.cream : CYAN.body, hit = bump(t, tm, .5), fade = i < 14 ? 1 - .5 * span(t, t8, t8 + 1) : 1;
        ctx.save(); ctx.globalAlpha = u * fade * (.55 + .45 * hit); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + ux * 46 * expoOut(u), y + uy * 46 * expoOut(u)); ctx.stroke();
        ctx.lineWidth = 3; const cx = x + ux * 60, cy = y + uy * 60, k = 7 * span(u, .5, 1); ctx.beginPath(); ctx.moveTo(cx - k, cy - k); ctx.lineTo(cx + k, cy + k); ctx.moveTo(cx + k, cy - k); ctx.lineTo(cx - k, cy + k); ctx.stroke();
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); ctx.restore();
      });
      K.padlock(ctx, lx, ly + K.drift(t, 1.5, 6.9), lw, t, { kind: 'new', mark: 'dots', glow: .7 + .12 * Math.sin(t * 1.2) + .5 * sl, pull: -lw * .02 * bump(t, tFl, .5) });
      K.dust(ctx, 33, 220, lx, ly, lw * 1.1, lw, t, .45 + .4 * sl, sl > .5 ? P.halo0 : NEW.lit);
      B.seal(ctx, lx + lw * .36, ly + lw * .2, 62, sl, t);
      // right column
      const RX = 1000, o6 = 1 - span(t, t7 - .35, t7 - .05);
      big(ctx, 'Only as strong as', RX, 340, 76, span(t, s.w('strong') - .3, s.w('strong') + .15) * o6);
      big(ctx, [['the ', 0], ['cleverest mind', .9]], RX, 440, 76, span(t, tCl - .1, tCl + .35) * o6);
      big(ctx, 'that tried, and failed', RX, 540, 76, span(t, tTr - .1, tTr + .35) * o6);
      const up = quartIO(span(t, t9 - .4, t9 + .5)), hy = lerp(440, 250, up), hs = lerp(96, 54, up), o7 = 1 - .45 * up;
      const hu = span(t, tHu - .35, tHu + .1), mu = span(t, tAt - .1, tAt + .4);
      if (hu > 0) { ctx.save(); ctx.globalAlpha = o7; const m = big(ctx, 'Human', RX, hy, hs, hu, { col: mixHex(P.cream, '#8d98c4', span(t, t8, t8 + .6)) }); const x1 = RX + (m ? m.w : 220) + 30;
        B.arrow(ctx, x1, hy - hs * .28, x1 + 150, span(t, tHu + .2, tHu + .9) , P.cream, 4);
        if (mu > 0) { K.machine(ctx, x1 + 150 + 30 + hs * .42, hy - hs * .3, hs * .36 * back(mu), t, { think: 1 }); big(ctx, 'Machine', x1 + 150 + 50 + hs * .9, hy, hs, mu, { col: CYAN.core }); }
        ctx.restore(); }
      const cu = span(t, tNv - .15, tNv + .3) * (1 - span(t, t9 - .3, t9 + .1));
      if (cu > 0) { const n = Math.floor(14 + 380 * Math.pow(Math.max(0, t - tNv + .2), 2.4) + 97 * Math.max(0, t - tNv)); caps(ctx, 'ATTEMPTS', RX + 4, 540, cu, { size: 22 }); big(ctx, n.toLocaleString('en-US'), RX, 640, 96, cu, { col: CYAN.core }); caps(ctx, 'NEVER TIRES', RX + 4, 700, span(t, tNv + .3, tNv + .7) * cu, { size: 22, col: CYAN.core }); }
      caps(ctx, 'A LOCK THAT SURVIVES IT', RX + 4, 380, span(t, tSv - .1, tSv + .3), { size: 24 });
      big(ctx, [['More trust', .9]], RX, 500, 124, span(t, tTrust - .3, tTrust + .15));
      caps(ctx, 'THAN ANY LOCK BEFORE IT', RX + 4, 566, span(t, tAny - .1, tAny + .3), { size: 26, col: P.cream });
      caps(ctx, 'HE ARGUES', RX + 4, 620, span(t, s.w('he argues') - .1, s.w('he argues') + .3), { size: 18 });
    } };
  // ================================================================ S4 the row: the crack · C4 · the shelf
  const CR = 4, SH = { y: 205, w: 96 }, DOC5 = { x: 130, y: 130, w: 900, h: 660 };
  const S4 = { id: '6.10', out: { k: 'pull', lead: 1.0, dur: 2.0, win: [DOC5.x + 60, DOC5.y + 150, 720, 405], radius: 6 },
    draw(ctx, t, s) {
      const a = s.a, c = s.T.clip('C4'), t11 = s.r('6.11'), tNot = s.w('not survive'), tSp = s.w('spare'), tBu = s.w('built'), tFa = s.w('fails');
      const m = span(t, c.start - .6, c.start) * (1 - span(t, c.end, c.end + .6));
      K.ground(ctx, t, { glow: [960, 430, 1100, .5] });
      ctx.save(); B.zoomAt(ctx, 960, 470, B.push(t, a));
      const cr = span(t, tNot - .15, tNot + .55), drop = span(t, tFa - .1, tFa + .7), bUp = quartIO(span(t, tFa + .25, tFa + 1.05)), sp = span(t, tSp - .3, tSp + .5);
      // the shelf with the spares (they come out from behind A)
      if (sp > 0) { const e = expoOut(sp), sy = SH.y + SH.w * .5; ctx.fillStyle = rgba('#b9c8ff', .5 * e); ctx.fillRect(XS[CR] - 60, sy, 400 * e, 5); ctx.fillStyle = rgba(P.night0, .4 * e); ctx.fillRect(XS[CR] - 60, sy + 5, 400 * e, 8);
        [['B', 0], ['C', 1]].forEach(([nm, j]) => { const x0 = XS[CR] + j * 190 + 30, isB = j === 0, x = lerp(XS[CR], x0, e), y = lerp(ROW.y, SH.y, e), xx = isB ? lerp(x, XS[CR], bUp) : lerp(x, XS[CR] + 30, bUp), yy = isB ? lerp(y, ROW.y, bUp) : y, ww = isB ? lerp(SH.w, ROW.w, bUp) : SH.w;
          K.padlock(ctx, xx, yy + K.drift(t, 1.5, j + 8), ww, t, { kind: 'new', mark: 'dots', lit: .9, a: clamp(sp * 3), glow: isB ? .6 * bUp : 0 }); caps(ctx, 'PLAN ' + nm, xx, yy + ww * .5 + 34, span(sp, .5, 1), { size: 18, align: 'center', col: isB ? mixHex(INK.sub, P.core1, bUp) : INK.sub }); }); }
      B.lockRow(ctx, t, XS, ROW.y, ROW.w, (i) => (i === CR ? { crack: cr, lit: .9 - .35 * cr, dy: expoIn(drop) * 620, a: 1 - span(drop, .6, 1), dx: 0 } : { glow: i === 2 ? .5 : .2 }));
      if (cr > 0 && drop < 1) K.halo(ctx, XS[CR], ROW.y, 260, .3 * bump(t, tNot - .1, 1.2), CRIM.hot, CRIM.core);
      B.seal(ctx, XS[2] + ROW.w * .36, ROW.y + ROW.w * .2 + K.drift(t, 1.5, 4.6), 28, 1, t);
      caps(ctx, 'PLAN A', XS[CR], ROW.y + ROW.w * .5 + 40, span(t, tSp - .1, tSp + .3) * (1 - span(drop, .2, .6)), { size: 18, align: 'center', col: CRIM.hot });
      ctx.restore();
      big(ctx, [['And one that does ', 0], ['not', .9], [' survive?', 0]], 960, 800, 84, span(t, tNot - .5, tNot - .05) * (1 - span(t, c.start - .7, c.start - .4)), { align: 'center' });
      big(ctx, [['Spare locks, ', .9], ['built before the first one fails', 0]], 960, 800, 76, span(t, tSp - .05, tSp + .4) * (1 - span(t, s.b - .55, s.b - .25)), { align: 'center' });
      if (m > 0) { ctx.fillStyle = rgba(P.night0, .55 * m); ctx.fillRect(-W, -H, W * 3, H * 3); clipPlate(ctx, t, s.T, 'C4', [XS[CR] - 110, ROW.y - 85, 220, 124], m); }
    } };
  // ================================================================ S5 the statement of the twenty-one
  const STG = [1440, 430], SLOT = [1240, 318, 400, 225];
  const S5 = { id: '6.12', out: { k: 'portal', lead: .6, dur: 1.25, win: SLOT, radius: 10, fadeTo: .5 },
    draw(ctx, t, s) {
      const a = s.a, t14 = s.r('6.14'), t15 = s.r('6.15'), t16 = s.r('6.16'), tK = s.w('keep'), tC = s.w('combine'), tD = s.w('different'), tSw = s.w('swapped'), tB = s.w('build');
      K.ground(ctx, t, { glow: [1100, 430, 1000, .5] });
      B.zoomAt(ctx, 960, 470, B.push(t, a));
      K.doc(ctx, t, { ...DOC5, u: 1, rot: -.008, head: 'CRYPTOGRAPHY INCIDENT REVIEW GROUP · 21 CRYPTOGRAPHERS · 30 NOV 2026', title: 'Statement No. 1, in short', size: 46, titleSize: 54, seed: 12,
        lines: ['1   Keep changing the locks.', null, '2   Combine locks built on', '      different mathematics.', null, '3   Be ready to swap fast.'],
        marks: [{ line: 0, from: .08, u: span(t, tK - .1, tK + .7) }, { line: 2, from: .09, u: span(t, tC - .1, tC + .6) }, { line: 3, from: .1, u: span(t, tD - .1, tD + .6) }, { line: 5, from: .08, u: span(t, tSw - .5, tSw + .3) }] });
      const [cx, cy] = STG, vis = (t0, t1) => span(t, t0 - .15, t0 + .4) * (1 - span(t, t1 - .4, t1 - .1));
      // 1 keep changing: three locks, the shackles are exchanged one after the other
      const v1 = vis(t14 + .1, t15); if (v1 > 0) { ctx.save(); ctx.globalAlpha = v1; ctx.translate((1 - expoOut(span(t, t14 - .05, t14 + .5))) * -120, 0); [-220, 0, 220].forEach((dx, i) => K.padlock(ctx, cx + dx, cy + K.drift(t, 2, i), 170, t, { swap: i === 0 ? 1 : span(t, tK - .1 + (i - 1) * .9, tK + 1.3 + (i - 1) * .9), lit: .9, mark: i === 0 ? 'dots' : null })); ctx.restore(); caps(ctx, 'KEEP CHANGING', cx, cy + 180, span(t, tK - .1, tK + .3) * v1, { size: 22, align: 'center' }); }
      // 2 combine: two different locks on ONE bolt
      const v2 = vis(tC, t16); if (v2 > 0) { const e = expoOut(span(t, tC - .15, tC + .5)), jn = quartIO(span(t, tC + .1, tD + .2)); ctx.save(); ctx.globalAlpha = v2;
        ctx.fillStyle = K.lin(ctx, 0, cy - 150, 0, cy - 120, [[0, '#dfe8ff'], [1, '#6f86ad']]); ctx.beginPath(); ctx.roundRect(cx - 290 * e, cy - 176, 580 * e, 28, 14); ctx.fill();
        K.padlock(ctx, cx - lerp(280, 115, jn), cy + 40 + K.drift(t, 2, 1), 190, t, { kind: 'old', lit: .95, mark: 'EC' }); K.padlock(ctx, cx + lerp(280, 115, jn), cy + 40 + K.drift(t, 2, 2), 190, t, { kind: 'new', lit: .95, mark: 'dots' }); ctx.restore();
        caps(ctx, 'TWO LOCKS · ONE BOLT', cx, cy + 210, span(t, tD - .1, tD + .3) * v2, { size: 22, align: 'center' }); }
      // 3 the slot: one lock slides out, another in
      const v3 = span(t, tB - .25, tB + .3); if (v3 > 0) { const e = expoOut(v3), mv = quartIO(span(t, tSw - .45, tSw + .55)); ctx.save(); ctx.globalAlpha = v3;
        ctx.strokeStyle = rgba('#b9c8ff', .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx - 200 * e, SLOT[1], 400 * e, SLOT[3], 10); ctx.stroke(); ctx.fillStyle = rgba(P.night0, .4); ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.rect(cx - 520, SLOT[1] - 40, 1040, SLOT[3] + 80); ctx.clip();
        K.padlock(ctx, cx + mv * 420, cy + 20, 140, t, { kind: 'new', mark: 'dots', lit: .8, a: 1 - span(mv, .6, 1) }); K.padlock(ctx, cx - (1 - mv) * 420, cy + 20, 140, t, { kind: 'new', lit: 1, a: span(mv, 0, .4), glow: .5 * mv, k: 1 }); ctx.restore(); ctx.restore();
        caps(ctx, 'ONE OUT · ONE IN', cx, SLOT[1] + SLOT[3] + 50, span(t, tSw - .1, tSw + .3) * (1 - span(t, s.b - .7, s.b - .4)), { size: 22, align: 'center' }); }
      caps(ctx, 'THE TWENTY-ONE SAY THE SAME', cx, 200, span(t, a + .1, a + .5) * (1 - span(t, t14 - .1, t14 + .2)), { size: 22, align: 'center', col: P.core1 });
    } };
  // ================================================================ S6 the labs in the open · the second discovery
  const LAB = [420, 730, 420, 330], GOV = [1500, 730, 380, 300];
  const S6 = { id: '6.17', out: { k: 'slide', lead: .5, dur: 1.0, dir: -1 },
    draw(ctx, t, s) {
      const a = s.a, t18 = s.r('6.18'), t19 = s.r('6.19'), t20 = s.r('6.20'), tOp = s.w('open'), tSh = s.w('showed'), tTw = s.w('two weeks'), tPu = s.w('publishing'), tBr = s.w('brought'), tGv = s.w('government'), tTh = s.w('themselves');
      K.ground(ctx, t, { glow: [lerp(520, 1300, quartIO(span(t, t20, t20 + 2))), 470, 1000, .5] });
      B.zoomAt(ctx, 960, 480, B.push(t, a), 22 - 3.2 * (t - a), K.drift(t, 4, 2));
      ctx.fillStyle = K.lin(ctx, 0, LAB[1], 0, H + 100, [[0, '#17235c'], [1, P.night0]]); ctx.fillRect(-W, LAB[1], W * 3, H); ctx.fillStyle = rgba(P.halo0, .12); ctx.fillRect(-W, LAB[1] - 1, W * 3, 3);
      const gate = span(t, tOp - 1.2, tOp - .1), gl = span(t, t20 - .2, tGv + .3);
      const gv = B.building(ctx, GOV[0], GOV[1], GOV[2], GOV[3], t, { kind: 'gov', a: .45 + .55 * gl }), lb = B.building(ctx, LAB[0], LAB[1], LAB[2], LAB[3], t, { kind: 'lab', gate });
      caps(ctx, 'THE A.I. LAB', LAB[0], LAB[1] + 50, span(t, a + .1, a + .5), { size: 20, align: 'center', col: CYAN.core }); caps(ctx, 'THE GOVERNMENT', GOV[0], GOV[1] + 50, span(t, tGv - .1, tGv + .3), { size: 20, align: 'center', col: P.cream });
      // the researchers walk in
      for (let i = 0; i < 4; i++) { const u = span(t, a - .6 + i * .35, t18 + .4 + i * .35), x = lerp(1040 + i * 30, LAB[0] + 10, sineIO(u)), al = span(u, 0, .12) * (1 - span(u, .86, 1)); if (al <= 0) continue; ctx.save(); ctx.globalAlpha = al; K.person(ctx, x, LAB[1] + 4 + (i % 2) * 8, 150 - (i % 3) * 8, { dir: -1, walk: (t * 5.2 + i * 1.3), long: i % 2 === 0 }); ctx.restore(); }
      big(ctx, [['In the ', 0], ['open', .9]], 1160, 330, 120, span(t, tOp - .35, tOp + .1) * (1 - span(t, t18 - .2, t18 + .1)), { align: 'center' });
      // 6.18 the calendar: 16 NOV → 30 NOV
      const o18 = 1 - span(t, t19 - .35, t19 - .05), u1 = span(t, tSh - .15, tSh + .4) * o18, u2 = span(t, tPu - .25, tPu + .3) * o18;
      if (u1 > 0) { B.calLeaf(ctx, 830, 300 + (1 - expoOut(u1)) * 50 + K.drift(t, 2, 1), 180, { head: 'NOV 2026', day: 16, a: clamp(u1 * 2) }); caps(ctx, 'SHOWN TO MEMBERS', 830, 440, span(t, s.w('members') - .1, s.w('members') + .3) * o18, { size: 18, align: 'center' }); caps(ctx, 'OF THE GROUP', 830, 466, span(t, s.w('members') + .2, s.w('members') + .6) * o18, { size: 18, align: 'center' }); }
      if (o18 > 0) { ctx.save(); ctx.globalAlpha = o18; B.arrow(ctx, 935, 300, 1065, span(t, tTw - .2, tTw + .5), P.core1, 4); ctx.restore(); caps(ctx, 'TWO WEEKS', 1000, 270, span(t, tTw - .05, tTw + .35) * o18, { size: 18, align: 'center', col: P.core1 }); }
      if (u2 > 0) { B.calLeaf(ctx, 1170, 300 + (1 - expoOut(u2)) * 50 + K.drift(t, 2, 4), 180, { head: 'NOV 2026', day: 30, a: clamp(u2 * 2) }); caps(ctx, 'PUBLISHED', 1170, 440, span(t, tPu, tPu + .4) * o18, { size: 18, align: 'center', col: P.cream }); }
      K.source(ctx, 'ANTHROPIC’S PAPERS · PUBLISHED 30 NOV 2026', span(t, tSh + .2, tSh + .7) * o18);
      // 6.19 the sealed folder · 6.20 it travels to the government
      const fu = span(t, t19 - .15, t19 + .45), tr = quartIO(span(t, tBr - .2, tGv + .5));
      if (fu > 0) { const fx = lerp(lb.door[0], gv.door[0], tr), fy = lerp(lb.door[1] - 30 * expoOut(fu), gv.door[1] - 10, tr) - Math.sin(Math.PI * tr) * 250, sc = lerp(.3, 1, expoOut(fu)) * (1 - .25 * span(tr, .7, 1));
        K.halo(ctx, fx, fy, 220, .25 * fu, CRIM.hot, CRIM.core); K.folder(ctx, t, fx, fy, { w: 170 * sc, sealed: span(fu, .4, 1), a: clamp(fu * 3) });
        big(ctx, [['?', .9]], fx + 120, fy - 40, 150, span(t, s.w('second discovery') + .25, s.w('second discovery') + .7) * (1 - span(t, t20 - .2, t20 + .2)));
        caps(ctx, 'THE SECOND DISCOVERY · STILL SECRET', 960, 250, span(t, s.w('second discovery') - .1, s.w('second discovery') + .3) * (1 - span(t, tBr - .3, tBr)), { size: 24, align: 'center', col: P.cream }); }
      big(ctx, 'Brought by the companies', 960, 250, 84, span(t, tBr - .1, tBr + .35) * (1 - span(t, s.b - .5, s.b - .2)), { align: 'center' });
      big(ctx, [['themselves', .9]], 960, 345, 84, span(t, tTh - .15, tTh + .3) * (1 - span(t, s.b - .5, s.b - .2)), { align: 'center' });
      K.source(ctx, 'ACCORDING TO THE NSA · 2 DEC 2026', span(t, t20 + .1, t20 + .6) * (1 - span(t, s.b - .6, s.b - .3)));
    } };
  // ================================================================ S7 the list for every lab
  const S7 = { id: '6.21', out: { k: 'portal', lead: 1.05, dur: 2.1, win: LIST_WIN, radius: 8, fadeTo: .5 },
    draw(ctx, t, s) { listPic(ctx, t, s); } };
  return [S1, S2, S3, S4, S5, S6, S7];
}
function listPic(ctx, t, s) {
  const a = s.r('6.21'), tEv = s.T.G('every', 0, a), tRep = s.T.G('report', 0, a), tTr = s.T.G('tried', 0, a), tInc = s.T.G('including', 0, a), tFail = s.T.G('failed', 0, a);
  K.ground(ctx, t, { glow: [800, 450, 1000, .5] });
  ctx.save(); B.zoomAt(ctx, 800, 470, B.push(t, a));
  const d = K.doc(ctx, t, { ...LIST, u: 1, rot: .006, head: 'THE REVIEW GROUP ASKS', title: 'To every A.I. lab', size: 52, titleSize: 64, seed: 3,
    lines: ['Report what you tried', null, 'including the attacks', 'that failed', null], marks: [{ line: 0, u: span(t, tRep - .1, tTr + .4) }, { line: 2, u: span(t, tInc - .1, tInc + .7) }, { line: 3, u: span(t, tFail - .25, tFail + .35) }] });
  [[0, tTr + .2], [3, tFail + .2]].forEach(([li, tt]) => { const L = d.lines[li], u = span(t, tt, tt + .4); if (u > 0 && L) { ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.arc(LIST.x + LIST.w - 80, L.y - 16, 26 * back(u), 0, 7); ctx.fill(); K.uiCheck(ctx, LIST.x + LIST.w - 80, L.y - 18, 26, PAPER.mark, u); } });
  // every lab: three discs, each gets the list
  for (let i = 0; i < 3; i++) { const u = span(t, tEv - .15 + i * .14, tEv + .35 + i * .14), x = 1400, y = 270 + i * 200; if (u <= 0) continue; const e = expoOut(u);
    ctx.strokeStyle = rgba('#a9b2d8', .45 * u); ctx.lineWidth = 2; ctx.setLineDash([5, 8]); ctx.beginPath(); ctx.moveTo(LIST.x + LIST.w + 10, 450); ctx.lineTo(lerp(LIST.x + LIST.w + 10, x - 70, e), lerp(450, y, e)); ctx.stroke(); ctx.setLineDash([]);
    K.machine(ctx, x, y + K.drift(t, 3, i), 34 * e, t, { think: .3 + .2 * i }); caps(ctx, 'A.I. LAB', x + 70, y + 8, u, { size: 20, col: CYAN.core });
    K.uiCheck(ctx, x + 230, y, 24, P.halo0, span(t, tFail + .3 + i * .15, tFail + .7 + i * .15)); }
  ctx.restore();
}
export { listPic };
