// Film 88 · c10 YOUR PART · THE POINTE · THE END (6.22–6.35, E.01–E.03, END; B3). In: PORTAL through c09's list (6.21).
// S1 '6.22'  YOUR KITCHEN TABLE at night: one lamp, the phone on the table, you · SMALL, BUT REAL     carrier: PORTAL into the phone on the table →
// S2 '6.23'  YOUR PHONE: UPDATE → INSTALL TONIGHT, a new lock arrives · the login with a SECOND STEP (code · passkey), the stolen password
//    bounces off · the shouting message, STOP · swiped away: BAIT FOR FRAUD · the bank page, its small lock
//    carrier: IRIS out of the small lock on your money →
// S3 '6.27'  ANCHOR, THE HALL: the big lock and you · STILL SHUT? · FOR TODAY, YES (the shackle is pulled and holds) · behind it the next
//    lock in its scaffold · the hook's dial still runs · the title returns: EVERY LOCK OPENS   carrier: PORTAL into the rows of the hall →
// S4 '6.32'  THE ROW TEST: machine discs test lock after lock, weak ones crack and drop and are replaced, strong ones glow ·
//    IN THE OPEN. ON OUR SIDE. FIRST. · only glowing locks are left          carrier: IRIS, a glowing lock becomes a light on the globe →
// S5 '6.34'  THE END PICTURE: the globe of lights, every light a lock, steel creeping up · the scale and the calendar band small ·
//    WHO FINISHES FIRST? · the quiet subscribe mark · WAITLIST, PINNED COMMENT · from END on the right half is free for the end cards
import * as K from '../lib/f88_kit.mjs';
import * as B from '../lib/f88_b3.mjs';
import { hookDialAng } from './c01.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, big, caps, OLD, NEW, CRIM, CYAN, INK, PAPER } = K;
const XS = [240, 480, 720, 960, 1200, 1440, 1680], ROW = { y: 430, w: 150 };
const CAL = { x: 150, y0: 330, dy: 118, size: 84 };
function callouts(ctx, t, lines, tOut) {
  const out = span(t, tOut - .3, tOut + .1);
  lines.forEach(([txt, tw, bad], i) => { const u = span(t, tw - .05, tw + .4) * (1 - out); if (u <= 0) return; const y = CAL.y0 + i * CAL.dy; const m = big(ctx, txt, CAL.x, y, CAL.size, u, { col: bad ? CRIM.hot : P.cream, glow: !bad }); if (!bad) K.uiCheck(ctx, CAL.x + m.w + 62, y - 30, 44, P.halo0, span(t, tw + .25, tw + .6) * (1 - out)); });
}
export default async function c10(Tm, R) {
  // ================================================================ S1 the kitchen table
  const TB = { x0: 330, x1: 1590, y: 640 }, PHT = [1010, 618, 150, 84];
  const S1 = { id: '6.22', out: { k: 'portal', lead: .6, dur: 1.3, win: [PHT[0] - 60, PHT[1] - 34, 120, 67.5], radius: 6, fadeTo: .55 },
    draw(ctx, t, s) {
      const a = s.a, tSm = s.w('small'), tRe = s.w('real');
      K.ground(ctx, t, { glow: [960, 500, 900, .4], stars: 0 });
      B.zoomAt(ctx, PHT[0], 560, 1 + .07 * sineIO(span(t, a - .5, s.b + .5)));
      // the window (night outside), the lamp
      ctx.fillStyle = '#0d1640'; ctx.beginPath(); ctx.roundRect(300, 170, 300, 300, 8); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.rect(300, 170, 300, 300); ctx.clip(); K.stars(ctx, 9, 40, t, [300, 170, 300, 300], .8); ctx.restore();
      ctx.strokeStyle = rgba('#7f93d6', .5); ctx.lineWidth = 6; ctx.strokeRect(300, 170, 300, 300); ctx.beginPath(); ctx.moveTo(450, 170); ctx.lineTo(450, 470); ctx.moveTo(300, 320); ctx.lineTo(600, 320); ctx.stroke();
      const fl = .92 + .08 * Math.sin(t * 2.1) * Math.sin(t * .7);
      K.lightCone(ctx, 960, TB.y + 30, 520, .9 * fl);
      ctx.strokeStyle = '#0a1030'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(960, -60); ctx.lineTo(960, 150); ctx.stroke(); ctx.fillStyle = '#1a2560'; ctx.beginPath(); ctx.moveTo(900, 196); ctx.quadraticCurveTo(960, 110, 1020, 196); ctx.closePath(); ctx.fill(); K.halo(ctx, 960, 200, 150, .8 * fl); ctx.fillStyle = P.core0; ctx.beginPath(); ctx.ellipse(960, 198, 44, 9, 0, 0, 7); ctx.fill();
      // you, behind the table
      K.du(ctx, 800, 870, 440 * (1 + .006 * Math.sin(t * 1.8)), { pose: 'stand', armR: [.9, 1.75 + .05 * Math.sin(t * .9)], look: -.25, lean: .1, light: 1 });
      // the table
      ctx.fillStyle = K.lin(ctx, 0, TB.y, 0, TB.y + 70, [[0, '#3a4c9e'], [.18, '#243070'], [1, '#111848']]); ctx.beginPath(); ctx.roundRect(TB.x0, TB.y, TB.x1 - TB.x0, 62, 8); ctx.fill();
      ctx.fillStyle = rgba(P.halo0, .22 * fl); ctx.fillRect(TB.x0 + 250, TB.y, TB.x1 - TB.x0 - 500, 5);
      ctx.fillStyle = '#0c1238'; ctx.fillRect(TB.x0 + 60, TB.y + 62, 46, 420); ctx.fillRect(TB.x1 - 106, TB.y + 62, 46, 420);
      // the phone on the table: its screen lights the air above it
      K.halo(ctx, PHT[0], PHT[1], 210, .4 + .12 * Math.sin(t * 1.3), P.blue0, '#9db8ff');
      ctx.save(); ctx.translate(PHT[0], PHT[1]); ctx.transform(1, 0, -.35, .42, 0, 0); ctx.fillStyle = '#0a1030'; ctx.beginPath(); ctx.roundRect(-PHT[2] / 2 - 6, -PHT[3] - 6, PHT[2] + 12, PHT[3] * 2 + 12, 16); ctx.fill(); ctx.fillStyle = K.lin(ctx, 0, -PHT[3], 0, PHT[3], [[0, '#35509f'], [1, '#1c2c70']]); ctx.beginPath(); ctx.roundRect(-PHT[2] / 2, -PHT[3], PHT[2], PHT[3] * 2, 10); ctx.fill(); ctx.fillStyle = P.halo0; ctx.beginPath(); ctx.roundRect(-40, -18, 80, 30, 12); ctx.fill(); ctx.restore();
      big(ctx, [['Your part: small, ', 0], ['but real', .9]], 960, 826, 84, span(t, tSm - .25, tSm + .2) * (1 - span(t, s.b - .7, s.b - .35)), { align: 'center' });
    } };
  // ================================================================ S2 the phone: update · second step · stop
  const PH = { x: 1300, y: 452, h: 770 }, kP = 770 / 860, ICON = [PH.x + (318 - 200) * kP, PH.y + (318 - 410) * kP];
  const S2 = { id: '6.23', out: { k: 'iris', lead: .5, dur: 1.05, c: [ICON[0], ICON[1], 22] },
    draw(ctx, t, s) {
      const a = s.a, t24 = s.r('6.24'), t25 = s.r('6.25'), t26 = s.r('6.26'), tUp = s.w('update'), tYes = s.w('yes'), tNi = s.w('that night'), tNew = s.w('new locks'), tSec = s.w('second'), tCode = s.w('code'), tPk = s.w('passkey'), tSt = s.w('stolen'), tAl = s.w('alone'), tNo = s.w('nothing'), tMsg = s.w('message'), tSh = s.w('shouts'), tMv = s.w('move'), tStop = s.w('stop'), tBait = s.w('bait'), tFr = s.w('fraud');
      K.ground(ctx, t, { glow: [PH.x - 80, PH.y, 1000, .55] });
      ctx.save(); B.zoomAt(ctx, 960, 480, B.push(t, a));
      const p2 = expoOut(span(t, t24 - .25, t24 + .45)), p3 = expoOut(span(t, t26 - .1, t26 + .7));
      // the stolen password: a crimson tag flies at the phone and bounces off (6.24)
      const fly = span(t, tSt - .1, tAl + .1), bo = span(t, tAl + .1, tNo + .5);
      if (fly > 0 && bo < 1) { const x = lerp(520, 980, expoOut(fly)) - 330 * expoOut(bo), y = 660 + 120 * expoIn(bo), al = clamp(fly * 4) * (1 - span(bo, .6, 1)); ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(-.06 + bo * -.5); ctx.fillStyle = CRIM.deep; ctx.beginPath(); ctx.roundRect(-150, -34, 300, 68, 12); ctx.fill(); ctx.strokeStyle = CRIM.hot; ctx.lineWidth = 2.5; ctx.stroke(); T(ctx, '••••••••', -128, 12, { size: 34, weight: 600, col: CRIM.core }); T(ctx, 'STOLEN', 46, 8, { size: 18, weight: 600, col: CRIM.hot, spacing: .16 }); ctx.restore(); }
      K.phone(ctx, t, { ...PH, thumb: .08 * Math.sin(t * .7) - .5 * bump(t, tYes - .15, .5) - .7 * bump(t, tBait - .5, .8) }, (c, w, h) => {
        // page 1: the update
        if (p2 < 1) {
          c.fillStyle = '#0f1740'; c.fillRect(0, 0, w, h);
          const b = (k) => expoOut(span(t, a - .1 + k * .1, a + .4 + k * .1)), yes = span(t, tYes - .05, tYes + .3), pg = sineIO(span(t, tYes + .2, tNew - .1)), nl = span(t, tNew - .15, tNew + .5);
          T(c, 'SOFTWARE UPDATE', w / 2, 120, { size: 20, weight: 600, col: INK.sub, align: 'center', spacing: .18, a: b(0) });
          T(c, 'Update available', w / 2, 190, { size: 42, serif: true, col: P.cream, align: 'center', a: b(1) * (1 - span(t, tNew - .2, tNew + .1)) }); T(c, 'New locks installed', w / 2, 190, { size: 40, serif: true, col: P.cream, align: 'center', a: span(t, tNew, tNew + .4) });
          K.uiBar(c, 40, 250, 320, 70, K.mixHex(P.halo1, P.core1, bump(t, tYes, .5)), b(2) * (1 - .75 * span(t, tYes + .3, tYes + .7)), 35); T(c, 'INSTALL TONIGHT', w / 2, 294, { size: 20, weight: 600, col: '#1b2a66', align: 'center', spacing: .14, a: b(2) * (1 - .6 * span(t, tYes + .3, tYes + .7)) });
          T(c, 'LATER', w / 2, 360, { size: 15, weight: 600, col: INK.faint, align: 'center', spacing: .16, a: b(3) * (1 - yes) });
          K.uiBar(c, 50, 400, 300, 12, '#1c2a66', yes, 6); K.uiBar(c, 50, 400, 300 * pg, 12, P.halo0, yes, 6);
          if (nl > 0) { const yy = lerp(420, 580, back(nl)); K.halo(c, w / 2, yy, 190, .6 * nl, NEW.base, NEW.core); K.padlock(c, w / 2, yy, 130, t, { kind: 'new', mark: 'dots', a: clamp(nl * 2.5) }); K.uiCheck(c, w / 2 + 110, yy + 60, 34, P.halo0, span(t, tNew + .45, tNew + .8)); }
        }
        // page 2: the login with a second step
        if (p2 > 0 && p3 < 1) {
          c.save(); c.translate(0, (1 - p2) * h); c.fillStyle = '#101a48'; c.fillRect(0, 0, w, h);
          T(c, 'YOUR BANK', w / 2, 130, { size: 38, serif: true, col: P.cream, align: 'center' }); c.fillStyle = P.halo0; c.fillRect(w / 2 - 36, 148, 72, 3);
          T(c, 'STEP 1 · PASSWORD', 40, 222, { size: 15, weight: 600, col: INK.sub, spacing: .16 }); K.uiBar(c, 40, 240, 320, 56, '#1a2760', 1, 10); for (let i = 0; i < 8; i++) { c.fillStyle = P.cream; c.beginPath(); c.arc(64 + i * 22, 268, 6, 0, 7); c.fill(); }
          const s2 = span(t, tSec - .15, tSec + .35), cd = span(t, tCode - .1, tCode + .5), pk = span(t, tPk - .1, tPk + .4), sh = bump(t, tAl + .1, .45);
          c.save(); c.globalAlpha = s2; c.translate((1 - expoOut(s2)) * 60 + 7 * sh * Math.sin(t * 60), 0);
          T(c, 'STEP 2', 40, 356, { size: 15, weight: 600, col: P.core1, spacing: .16 }); c.strokeStyle = rgba(P.halo0, .85); c.lineWidth = 2.5; c.beginPath(); c.roundRect(30, 372, 340, 240, 14); c.stroke();
          for (let i = 0; i < 6; i++) { K.uiBar(c, 48 + i * 52, 392, 44, 56, '#1a2760', 1, 8); const k = span(cd, i / 7, i / 7 + .25); if (k > 0) T(c, '482913'[i], 70 + i * 52, 432, { size: 32, serif: true, col: P.cream, align: 'center', a: k }); }
          T(c, 'CODE', 48, 478, { size: 14, weight: 600, col: INK.sub, spacing: .16, a: cd }); T(c, 'OR', w / 2, 508, { size: 14, weight: 600, col: INK.faint, align: 'center', spacing: .16, a: pk });
          if (pk > 0) { c.save(); c.globalAlpha *= pk; K.uiBar(c, 48, 526, 304, 64, '#22307a', 1, 32); c.strokeStyle = P.core1; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(92, 558, 13, 0, 7); c.stroke(); c.beginPath(); c.moveTo(105, 558); c.lineTo(146, 558); c.moveTo(134, 558); c.lineTo(134, 570); c.moveTo(146, 558); c.lineTo(146, 568); c.stroke(); T(c, 'PASSKEY', 172, 566, { size: 18, weight: 600, col: P.cream, spacing: .16 }); c.restore(); }
          c.restore();
          const shut = span(t, tNo - .1, tNo + .3); K.lockIcon(c, w / 2, 690, 54, K.mixHex('#8d9bd0', P.core1, shut), 0, s2); if (shut > 0) K.halo(c, w / 2, 696, 110, .5 * shut); T(c, 'STAYS SHUT', w / 2, 760, { size: 16, weight: 600, col: P.core1, align: 'center', spacing: .18, a: shut });
          c.restore();
        }
        // page 3: the bank page with its small lock (after the swipe)
        if (p3 > 0) {
          c.save(); c.globalAlpha = clamp(p3 * 1.5); c.fillStyle = '#101a48'; c.fillRect(0, 0, w, h);
          T(c, 'YOUR BANK', 40, 110, { size: 30, serif: true, col: P.cream }); c.fillStyle = P.halo0; c.fillRect(40, 124, 56, 3);
          T(c, 'BALANCE', 40, 250, { size: 15, weight: 600, col: INK.sub, spacing: .18 }); T(c, '4,271.36', 40, 338, { size: 72, serif: true, col: P.cream });
          const p = 1 + .12 * Math.sin(t * 3.2); K.halo(c, 318, 318, 60 * p, .55); K.lockIcon(c, 318, 318, 40, P.core1, 0, 1);
          for (let i = 0; i < 4; i++) { K.uiBar(c, 40, 430 + i * 84, 320, 64, '#172258', 1, 12); K.uiBar(c, 60, 452 + i * 84, 130 - i * 14, 10, rgba('#a9b2d8', .5)); K.uiBar(c, 290, 452 + i * 84, 50, 10, rgba('#a9b2d8', .35)); }
          c.restore();
        }
        // the shouting message (6.25): drops in from the top, shakes on "shouts", is swiped away on "bait"
        const mi = expoOut(span(t, tMsg - .25, tMsg + .3)), sw = expoIn(span(t, tBait - .45, tBait + .05));
        if (mi > 0 && sw < 1) { const shk = (bump(t, tSh - .05, .7) + bump(t, tMv, 1)) * 5; c.save(); c.translate(sw * 520 + shk * Math.sin(t * 55), lerp(-260, 40, mi) + shk * Math.cos(t * 47)); c.rotate(sw * .12);
          c.fillStyle = '#2a0c20'; c.beginPath(); c.roundRect(16, 0, 368, 236, 22); c.fill(); c.strokeStyle = CRIM.hot; c.lineWidth = 3; c.stroke();
          c.fillStyle = CRIM.hot; c.beginPath(); c.arc(52, 40, 14, 0, 7); c.fill(); T(c, '!', 52, 48, { size: 22, weight: 600, col: '#2a0c20', align: 'center' }); T(c, 'UNKNOWN NUMBER · NOW', 78, 46, { size: 14, weight: 600, col: CRIM.core, spacing: .14 });
          ['“Your account is', 'compromised. Move', 'your money now.”'].forEach((ln, i) => T(c, ln, 36, 100 + i * 44, { size: 33, weight: 600, col: P.cream, a: span(t, tMsg + .1 + i * .3, tMsg + .4 + i * .3) }));
          c.restore(); }
      });
      ctx.restore();
      // left column: one line per sentence
      if (t < t24 + .2) callouts(ctx, t, [['Update? Say yes', tYes - .2], ['That night', tNi], ['New locks reach you', tNew - .1]], t24);
      else if (t < t25 + .2) callouts(ctx, t, [['A second step', tSec - .1], ['Code or passkey', tCode - .05], ['Stolen password: nothing', tAl, true]], t25);
      else { const o = 1 - span(t, s.b - .5, s.b - .15);
        caps(ctx, 'A MESSAGE SHOUTS', 156, 330, span(t, tSh - .1, tSh + .3) * (1 - span(t, t26 - .2, t26 + .1)), { size: 24, col: CRIM.hot });
        big(ctx, [['Stop.', .9]], 150, 500, 170, span(t, tStop - .1, tStop + .35) * (1 - span(t, t26 - .2, t26 + .1)));
        K.stamp(ctx, 'BAIT FOR FRAUD', 520, 470, span(t, tBait + .05, tBait + .5) * o, { size: 62, rot: -.08 });
        caps(ctx, 'WEEKS LIKE THIS ONE', 160, 340, span(t, t26 + .1, t26 + .5) * o, { size: 24 }); }
    } };
  // ================================================================ S3 the anchor: the hall, the big lock, you
  const camZ = (t, s) => 2.5 + .9 * sineIO(span(t, s.a, s.b + 1));
  const S3 = { id: '6.27', out: { k: 'portal', lead: .8, dur: 1.65, win: [240, 250, 520, 292.5], fadeTo: .6 },
    draw(ctx, t, s) {
      const a = s.a, t28 = s.r('6.28'), t29 = s.r('6.29'), t30 = s.r('6.30'), t31 = s.r('6.31'), tSh = s.w('shut'), tYes = s.w('yes'), tFo = s.w('forever'), tUn = s.w('until'), tNx = s.w('next lock'), tNo = s.w('no one'), tBr = s.w('breaks');
      const tO = (i, r, c) => tBr + .02 + (r - 1) * .13 + ((c * 37) % 5) * .025;
      const h = K.hall(ctx, t, { cam: { z: camZ(t, s), x: K.drift(t, .03, 2) }, swap: (i, r) => (r < 2 ? 1 : null), bigPull: -.6 * bump(t, tYes - .2, .55), bigLit: .85 + .15 * span(t, tYes, tYes + .5) - .25 * bump(t, t31, 3.2),
        newBehind: span(t, tFo - .7, tFo + .5), flash: (i, r, c) => .5 * bump(t, tO(i, r, c), .6) });
      const b = h.big; K.dial(ctx, b.x + b.w * .82, b.y - b.w * .62, Math.max(14, b.w * .13), hookDialAng(t, s), { a: span(t, tUn - .3, tUn + .3) * (1 - span(t, s.b - .5, s.b)) });
      const ty = 800;
      big(ctx, [['Still ', 0], ['shut?', .9]], W / 2, ty, 112, span(t, tSh - .45, tSh) * (1 - span(t, t28 - .3, t28)), { align: 'center' });
      big(ctx, [['For today: ', 0], ['yes.', .9]], W / 2, ty, 112, span(t, t28, t28 + .4) * (1 - span(t, t29 - .25, t29 + .05)), { align: 'center' });
      big(ctx, 'Not forever.', W / 2, ty, 96, span(t, tFo - .25, tFo + .15) * (1 - span(t, t30 - .25, t30 + .05)), { align: 'center' });
      big(ctx, [['Only until the ', 0], ['next lock', .9], [' is in place', 0]], W / 2, ty, 84, span(t, tNx - .5, tNx - .05) * (1 - span(t, t31 - .3, t31)), { align: 'center' });
      let x = 0; const sz = 112, segs = [['EVERY ', 0], ['LOCK ', 0], ['OPENS', .9]], tot = segs.reduce((q, [w]) => q + K.measure(w, sz), 0);
      segs.forEach(([w, warm], i) => { big(ctx, w, W / 2 - tot / 2 + x, ty, sz, span(t, tNo - .1 + i * .22, tNo + .35 + i * .22) * (1 - span(t, s.b - .6, s.b - .25)), { warm }); x += K.measure(w, sz); });
    } };
  // ================================================================ S4 the row test
  const WEAK = [1, 4], TT = (s, i) => lerp(s.w('unless') + .1, s.w('before') - .2, i / 6);
  const S4 = { id: '6.32', out: { k: 'iris', lead: .5, dur: 1.1, c: [XS[3], ROW.y, 46], rim: NEW.lit },
    draw(ctx, t, s) {
      const a = s.a, t33 = s.r('6.33'), tOp = s.w('open'), tSide = s.w('our side'), tBef = s.w('before'), tOnly = s.w('only locks'), tNot = s.w('could not');
      K.ground(ctx, t, { glow: [960, 430, 1100, .5 + .1 * span(t, t33, t33 + 1.5)] });
      B.zoomAt(ctx, 960, 460, B.push(t, a));
      const left = span(t, t33 - .3, t33 + .5);
      XS.forEach((x, i) => {
        const tt = TT(s, i), weak = WEAK.includes(i), tested = span(t, tt + .35, tt + .8), cr = weak ? span(t, tt + .2, tt + .6) : 0, drop = weak ? span(t, tt + .7, tt + 1.4) : 0, rep = weak ? expoOut(span(t, tt + 1.3, tt + 2.0)) : 0, glow = weak ? span(t, tt + 2.1, tt + 2.6) : tested, gl2 = glow * (.55 + .45 * span(t, tNot - .2 + i * .06, tNot + .4 + i * .06));
        B.hang(ctx, x, ROW.y - ROW.w * .9, .5);
        if (weak && drop < 1) K.padlock(ctx, x, ROW.y + expoIn(drop) * 640, ROW.w, t, { kind: 'new', mark: 'dots', lit: .9 - .4 * cr, crack: cr, a: 1 - span(drop, .6, 1) });
        if (!weak || rep > 0) { if (gl2 > 0) K.halo(ctx, x, ROW.y, ROW.w * 1.7, .4 * gl2, NEW.base, NEW.core); K.padlock(ctx, x, lerp(-200, ROW.y, weak ? rep : 1) + K.drift(t, 1.5, i * 2.3), ROW.w, t, { kind: 'new', mark: 'dots', lit: .8 + .2 * glow, glow: .9 * gl2, pull: -4 * bump(t, tt + .1, .4) }); }
        if (weak) caps(ctx, 'REPLACED', x, ROW.y + ROW.w * .5 + 40, span(t, tt + 1.6, tt + 2) * (1 - left), { size: 16, align: 'center' });
        // its tester
        const du = span(t, tt - .5, tt + .1), up = span(t, tt + (weak ? 2.6 : 1.1), tt + (weak ? 3.2 : 1.7)), away = Math.max(up, left); if (du <= 0 || away >= 1) return;
        B.picker(ctx, x - 62 + K.drift(t, 4, i), lerp(-70, 210, expoOut(du)) - 330 * expoIn(away), 24, t, { to: [x, ROW.y - ROW.w * .1], phase: t * (13 + i) + i, pick: span(du, .7, 1) * (1 - span(away, 0, .3)), think: .9 });
      });
      caps(ctx, 'THE ONES IT COULD NOT BREAK', 960, 640, span(t, tNot - .1, tNot + .35), { size: 28, align: 'center', col: NEW.lit });
      K.wordsIn(ctx, t, [['In the open.', tOp - .25], ['On our side.', tSide - .1], ['First.', tBef, .9]], 960, 800, 92, { align: 'center' });
    } };
  // ================================================================ S5 the end picture
  const G = { x: 660, y: 448, r: 318 }, RX = 1400;
  const S5 = { id: '6.34', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, t35 = s.r('6.35'), e1 = s.r('E.01'), e1c = s.r('E.01c'), e2 = s.r('E.02'), e3 = s.r('E.03'), tEnd = s.r('END'), tWho = s.w('who'), tFirst = s.w('first'), tSub = s.T.G('subscribe', 0, e1), tWait = s.T.G('waitlist', 0, e2), tPin = s.T.G('pinned', 0, e2);
      const free = 1 - span(t, tEnd - 1.1, tEnd - .2);
      K.ground(ctx, t, { glow: [G.x, G.y, 1000, .5] });
      ctx.save(); B.zoomAt(ctx, G.x, G.y, 1.5 - .5 * quartIO(span(t, a - .6, a + 2.6)) + .03 * sineIO(span(t, tEnd, s.b)), K.drift(t, 5, 3), K.drift(t, 4, 8));
      K.globe(ctx, t, { x: G.x, y: G.y, r: G.r, swapped: .5 + .0042 * (t - a) + .02 * smooth(span(t, a, a + 2)), icons: true, spin: .4 });
      K.dust(ctx, 44, 160, G.x, G.y, G.r * 1.2, G.r * 1.1, t, .35, NEW.lit);
      // the scale (small, left) and the calendar band (below)
      const su = span(t, a + 1.6, a + 2.6);
      K.ladder(ctx, t, { x: 170, y0: 740, y1: 190, lo: 768, hi: 2100, a: .85 * su, marker: 896, marks: [{ bits: 896, label: '896', sub: 'BROKEN IN PUBLIC', size: 26 }, { bits: 2048, label: '2048', sub: 'YOUR BANK’S LOCK', size: 26 }] });
      const bu = quartIO(span(t, a + 1.9, a + 3.2)), bx0 = 360, bx1 = 960, by = 824;
      if (bu > 0) { ctx.strokeStyle = rgba('#a9b2d8', .6); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx0, by); ctx.lineTo(lerp(bx0, bx1, bu), by); ctx.stroke(); for (let i = 0; i <= 12; i++) { const x = lerp(bx0, bx1, i / 12); if (x > lerp(bx0, bx1, bu)) break; ctx.fillStyle = rgba('#a9b2d8', i % 3 ? .3 : .6); ctx.fillRect(x - 1, by - (i % 3 ? 6 : 11), 2, i % 3 ? 12 : 22); }
        const nx = bx0 + 40 + 1.1 * (t - a); K.halo(ctx, nx, by, 40, .5); ctx.fillStyle = P.core1; ctx.beginPath(); ctx.arc(nx, by, 6, 0, 7); ctx.fill(); T(ctx, 'TODAY', nx, by - 20, { size: 14, weight: 600, col: P.cream, align: 'center', spacing: .16, a: bu }); }
      ctx.restore();
      caps(ctx, 'EVERY LOCK ON EARTH', RX, 300, span(t, a + .5, a + .9) * (1 - span(t, e1 - .4, e1 - .1)), { size: 24, align: 'center' });
      caps(ctx, 'IS BEING CHANGED', RX, 338, span(t, s.w('changed') - .1, s.w('changed') + .3) * (1 - span(t, e1 - .4, e1 - .1)), { size: 24, align: 'center', col: NEW.lit });
      const oq = 1 - span(t, e1 - .4, e1 - .1);
      big(ctx, 'Who finishes', RX, 470, 116, span(t, tWho - .1, tWho + .35) * oq, { align: 'center' }); big(ctx, [['first?', .9]], RX, 590, 116, span(t, tFirst - .1, tFirst + .35) * oq, { align: 'center' });
      // the quiet subscribe mark · the waitlist
      B.subscribeMark(ctx, RX, 410, span(t, e1 + .2, e1 + .9) * free, t, { lit: bump(t, tSub - .1, 1.3) });
      caps(ctx, 'SO THAT IT GOES WELL · FOR EVERYBODY', RX, 300, span(t, s.T.G('goes', 0, e1) - .1, s.T.G('goes', 0, e1) + .4) * free, { size: 18, align: 'center' });
      big(ctx, 'Course waitlist', RX, 600, 84, span(t, tWait - .1, tWait + .35) * free, { align: 'center' });
      caps(ctx, 'IN THE PINNED COMMENT', RX, 660, span(t, tPin - .1, tPin + .3) * free, { size: 24, align: 'center', col: P.core1 });
      const au = span(t, tPin + .15, tPin + .6) * free; if (au > 0) { const yy = 700 + 8 * Math.sin(t * 2.4); ctx.save(); ctx.globalAlpha = au; ctx.strokeStyle = P.core1; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(RX, yy); ctx.lineTo(RX, yy + 70 * expoOut(au)); ctx.moveTo(RX - 16, yy + 70 * expoOut(au) - 16); ctx.lineTo(RX, yy + 70 * expoOut(au)); ctx.lineTo(RX + 16, yy + 70 * expoOut(au) - 16); ctx.stroke(); ctx.restore(); }
    } };
  return [S1, S2, S3, S4, S5];
}
