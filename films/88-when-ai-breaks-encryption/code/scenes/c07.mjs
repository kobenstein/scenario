// Film 88 · c07 (B2) · rows 4.01–4.10 + M.01–M.03 · the lock change so far, subscribe 1.
// S10 '4.01' THE GLOBE continues (lib/f88_b2.mjs globeScene, identical frame with c06 '3.43'): the locks change their shackle one after
//     another · START EARLY · the calendar band rolls back: YEARS AGO · QUIETLY          carrier: IRIS out of a light at the centre of the globe →
// S11 '4.04' ONE WORLD, the camera travels to the right: the old lock and the SHADOW of the quantum computer (the chandelier of rings
//     descends, its shadow falls on the lock: EXPECTED ONE DAY; the lock stays shut) → the lattice plinth, three NEW locks grow on it:
//     DIFFERENT MATHEMATICS → Monday's thin line reaches the first one, the shackle is pulled and holds: CANNOT OPEN → ten lanes of
//     traffic, seven through the new lock: ABOUT 70 % (wow of the chunk; one hue per lock kind, direct labels, source line)
//     carrier: PULL (the traffic picture shrinks into the phone's screen) →
// S13 '4.08' A PHONE AND A LAPTOP, one switch each: ON BY DEFAULT · the phone sinks into your coat pocket and glows there: A NEW LOCK IN
//     YOUR POCKET · the update page opens out of the pocket: INSTALLED · NEW LOCK · VERIFIED
//     carrier: SHRINK (the picture of you in the coat shrinks onto you in the hall) →
// S15 'M.01' THE HALL (anchor): K.hall(ctx, t, { cam: { z: 0, x: K.drift(t, .03, 2) }, swap: (i, r) => (r < 2 ? 1 : null) }) + the quiet
//     subscribe mark; the mark sinks before 5.01 − .4 and the shot holds exactly that call (seam c07 → c08, out: cut).
import * as K from '../lib/f88_kit.mjs';
import * as B from '../lib/f88_b2.mjs';
import { DOT } from './c06.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, big, caps, OLD, NEW, CRIM, CYAN, INK, PAPER } = K;
const { zoom } = B;
export const hallM = (ctx, t) => K.hall(ctx, t, { cam: { z: 0, x: K.drift(t, .03, 2) }, swap: (i, r) => (r < 2 ? 1 : null) });
export default async function c07(Tm, R) {
  const S10 = { id: '4.01', out: { k: 'iris', lead: .5, dur: 1.15, c: () => [B.S_GLOBE.c[0], B.S_GLOBE.c[1], 12], pushA: .3 }, draw(ctx, t, s) { B.globeScene(ctx, t, s, DOT); } };
  // ================================================================ S11 the quantum shadow → the new locks → cannot open → about 70 %
  const OL = { x: 560, y: 640, w: 210 }, QX = 1330, NLK = [2050, 2450, 2850], LK = { x: 3960, y: 500, w: 300 }, OK2 = { x: 3960, y: 744, w: 116 };
  const S11 = { id: '4.04', out: { k: 'pull', lead: .55, dur: 1.2, win: [501, 385, 278, 156], radius: 10, fadeFrom: .5, fadeTo: .92 },
    draw(ctx, t, s) {
      const t05 = s.r('4.05'), t06 = s.r('4.06'), t07 = s.r('4.07');
      const tBack = s.w('back then'), tAn = s.w('another machine'), tQC = s.w('quantum computer'), tEx = s.w('long expected'), tBrk = s.w('break the old'), tOne = s.w('one day');
      const tNew = s.w('new locks'), tDiff = s.w('different'), tMon = s.w('Monday’s'), tCan = s.w('cannot'), tSev = s.w('seventy'), tTra = s.w('browser traffic'), tTrv = s.w('travels'), tBeh = s.w('behind the new');
      const camX = 1500 * quartIO(span(t, t05 - .55, t05 + .95)) + 1500 * quartIO(span(t, t07 - .55, t07 + .95)) + 36 * sineIO(span(t, s.a, s.b));
      K.ground(ctx, t, { glow: [960, 470, 950, .5] });
      ctx.save(); ctx.translate(-camX, 0);
      // ---- A: the old lock under the shadow of the quantum computer
      if (camX < 1750) {
        const qd = span(t, tAn - .35, tAn + 1.15), sh = smooth(span(t, tBrk - .3, tBrk + .9));
        K.padlock(ctx, OL.x, OL.y + K.drift(t, 1.5, 3), OL.w, t, { mark: 'RSA', lit: 1 - .5 * sh, glow: (.9 + .12 * Math.sin(t * .9)) * (1 - sh) }); K.dust(ctx, 21, 200, OL.x, OL.y, OL.w * 1.1, OL.w, t, .6 * (1 - sh), P.halo0);
        if (qd > 0) B.quantum(ctx, QX, 170, 560, t, { lit: .03 + .13 * smooth(span(t, tQC - .1, tQC + .8)), a: clamp(qd * 4), drop: (1 - quartIO(.5 + .5 * qd)) * 2 * 900 });
        if (sh > 0) { ctx.save(); ctx.globalAlpha = .55 * sh; ctx.fillStyle = K.rad(ctx, lerp(QX, OL.x + 40, sh), OL.y + 10, 330, [[0, rgba('#03051a', 1)], [.6, rgba('#03051a', .7)], [1, rgba('#03051a', 0)]]); ctx.beginPath(); ctx.ellipse(lerp(QX, OL.x + 40, sh), OL.y + 10, 330, 260, 0, 0, 7); ctx.fill(); ctx.restore(); }
        caps(ctx, 'THE REASON, BACK THEN', 154, 210, span(t, s.w('reason') - .15, s.w('reason') + .4), { size: 24, col: P.halo0 });
        big(ctx, 'Another machine:', 150, 296, 80, span(t, tAn - .1, tAn + .4));
        big(ctx, [['the quantum computer', .9]], 150, 392, 80, span(t, tQC - .1, tQC + .4));
        caps(ctx, 'LONG EXPECTED TO BREAK THE OLD LOCKS', 154, 820, span(t, tEx - .1, tEx + .4), { size: 22 });
        caps(ctx, '· ONE DAY', 154 + K.capsW('LONG EXPECTED TO BREAK THE OLD LOCKS ', 22), 820, span(t, tOne - .1, tOne + .4), { size: 22, col: P.core1 });
      }
      // ---- B: the lattice plinth and the new locks · C: Monday's line cannot open them
      if (camX > 100 && camX < 3300) {
        const lu = span(t, t05 - .2, t05 + 1.3), hold = bump(t, tCan + .02, .55);
        K.lattice(ctx, t, { x: 1680, y: 590, w: 1560, h: 230, nx: 19, ny: 4, skew: .6, u: lu });
        const holes = NLK.map((x, i) => { const u = span(t, tNew - .15 + i * .28, tNew + .5 + i * .28); if (u <= 0) return [x, 500]; const w = 190 * back(u); return K.padlock(ctx, x, 512 + K.drift(t, 1.5, i * 3), w, t, { kind: 'new', mark: 'dots', glow: .85, a: clamp(u * 2.5), pull: i === 0 ? -w * .035 * hold : 0 }).hole; });
        caps(ctx, 'THE NEW LOCKS', 1764, 190, span(t, tNew - .05, tNew + .4), { size: 24, col: NEW.lit });
        big(ctx, [['Different ', .9], ['mathematics', 0]], 1760, 300, 100, span(t, tDiff - .1, tDiff + .4) * (1 - span(t, tMon - .45, tMon - .1)));
        const pts = [[1380, 800], [1560, 770], [1700, 700], [1790, 610], [1880, 600], holes[0]];
        B.trace(ctx, pts, sineIO(span(t, tMon - .35, tCan + .05)), {});
        if (hold > 0) K.halo(ctx, holes[0][0], holes[0][1], 100, .5 * hold, CYAN.body, CYAN.core);
        caps(ctx, 'MONDAY’S ATTACK', 1560, 838, span(t, tMon - .1, tMon + .4), { size: 18, col: CYAN.body });
        big(ctx, [['Cannot ', .9], ['open', .9]], 1760, 300, 110, span(t, tCan - .08, tCan + .4));
      }
      // ---- D: ten lanes, seven through the new lock
      if (camX > 1700) {
        const X0 = 3000, ext = X0 + 1960 * sineIO(span(t, tSev - .3, tTrv + .5)), lane = (y, isNew, i) => {
          ctx.strokeStyle = rgba('#a9b2d8', .16); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X0 - 40, y); ctx.lineTo(Math.min(ext, X0 + 1960), y); ctx.stroke();
          const sp = 250 + 14 * (i % 3), ph = (t * sp + i * 97) % 92; ctx.lineWidth = 6; ctx.lineCap = 'round';
          for (let x = X0 - 92 + ph; x < ext; x += 92) { const after = x > LK.x, col = after ? (isNew ? NEW.lit : OLD.base) : '#cfd6f2'; ctx.strokeStyle = rgba(col, after ? .95 : .6); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(Math.min(x + 28, ext), y); ctx.stroke(); } };
        for (let i = 0; i < 7; i++) lane(402 + i * 33, true, i); for (let i = 0; i < 3; i++) lane(716 + i * 28, false, i + 7);
        const lk = span(t, tSev - .5, tSev + .2);
        if (lk > 0) { K.padlock(ctx, LK.x, LK.y + K.drift(t, 1.5, 2), LK.w * back(lk), t, { kind: 'new', mark: 'dots', glow: .9, a: clamp(lk * 2.5) }); K.padlock(ctx, OK2.x, OK2.y, OK2.w * back(span(lk, .2, 1)), t, { lit: .8, a: clamp(lk * 2.5), hole: true }); }
        big(ctx, [['About ', 0], ['70%', .9]], 3170, 230, 150, span(t, tSev - .1, tSev + .4));
        caps(ctx, 'OF THE BROWSER TRAFFIC REACHING CLOUDFLARE', 3176, 290, span(t, tTra - .1, tTra + .4), { size: 22 });
        caps(ctx, '7 OF 10 · BEHIND THE NEW LOCKS', 4250, 372, span(t, tBeh - .2, tBeh + .3), { size: 22, col: NEW.lit });
        caps(ctx, '3 OF 10 · THE OLD LOCKS', 4250, 690, span(t, tBeh + .3, tBeh + .8), { size: 20, col: OLD.lit });
      }
      ctx.restore();
      K.source(ctx, 'SOURCE: CLOUDFLARE · AUTUMN 2026', span(t, tTra + .3, tTra + .8));
    } };
  // ================================================================ S13 phone + laptop: on by default → your pocket → the update
  const PH = { x: 640, y: 470, h: 640 }, POCKET = [742, 612], YOU = { x: 700, y: 838, h: 640 }, PH2 = { x: 1510, y: 462, h: 660 };
  const devScreen = (c, w, h, t, on, name) => { c.fillStyle = '#101a48'; c.fillRect(0, 0, w, h); const cx = w / 2, cy = h * .36, sz = Math.min(w, h) * .3;
    K.halo(c, cx, cy, sz * 1.6, .35 * on, NEW.base, NEW.core); K.lockIcon(c, cx, cy, sz, mixHex('#8d9bd0', NEW.lit, on), 0, 1);
    T(c, 'NEW LOCKS', cx, cy + sz * .95, { size: sz * .17, weight: 600, col: INK.sub, align: 'center', spacing: .18 }); B.toggle(c, cx, cy + sz * 1.5, sz * .8, on);
    T(c, on > .5 ? 'ON' : 'OFF', cx, cy + sz * 2.12, { size: sz * .2, weight: 600, col: mixHex('#a9b2d8', P.cream, on), align: 'center', spacing: .2 }); };
  const S13 = { id: '4.08', out: { k: 'fn', lead: .5, dur: 1.25, fn: (ctx, u, dA, dB) => B.shrinkInto(ctx, u, [812, 622, 176, 99], dA, dB, { radius: 8, fadeFrom: .6 }) },
    draw(ctx, t, s) {
      const t09 = s.r('4.09'), t10 = s.r('4.10'), tIph = s.w('iPhones'), tMac = s.w('Macs'), tSw = s.w('switches'), tDef = s.w('by default'), tMay = s.w('may already'), tCarry = s.w('new lock in'), tPo = s.w('pocket'), tAr = s.w('arrived'), tUp = s.w('update');
      const u9 = quartIO(span(t, t09 - .45, t09 + .85)), u10 = span(t, t10 - .25, t10 + .6);
      K.ground(ctx, t, { glow: [lerp(960, 800, u9), 470, 950, .5] });
      const z = 1 + .035 * sineIO(span(t, s.a, s.b)); ctx.save(); zoom(ctx, z, 960, 480);
      // you (rise into the frame as the camera pulls back)
      if (u9 > 0) K.lightCone(ctx, YOU.x, YOU.y, 340, .8 * u9);
      if (u9 > 0) K.du(ctx, YOU.x, YOU.y + (1 - u9) * 820, YOU.h * (1 + .004 * Math.sin(t * 1.9)), { pose: 'stand', lean: .03, look: -.25 });
      // the laptop leaves to the right
      const onP = span(t, tSw - .05, tSw + .45), onL = span(t, tSw + .12, tSw + .62), lapX = 1300 + expoIn(span(t, t09 - .45, t09 + .35)) * 1300;
      if (lapX < 2500) B.laptop(ctx, t, { x: lapX, y: 540, w: 600 }, (c, w, h) => devScreen(c, w, h, t, onL));
      // the phone sinks into the pocket
      const pk = lerp(1, .105, u9), px = lerp(PH.x, POCKET[0], u9), py = lerp(PH.y, POCKET[1], u9);
      ctx.save(); ctx.translate(px, py); ctx.scale(pk, pk); ctx.rotate(.12 * u9); ctx.translate(-PH.x, -PH.y);
      K.phone(ctx, t, { ...PH, hand: false, rot: -.02, glow: 1 + 2 * u9 }, (c, w, h) => devScreen(c, w, h, t, onP)); ctx.restore();
      if (u9 > .55) { const a = span(u9, .55, .95); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = K.lin(ctx, 0, POCKET[1], 0, POCKET[1] + 70, [[0, '#e3a826'], [1, '#c98f1c']]); ctx.beginPath(); ctx.roundRect(POCKET[0] - 40, POCKET[1] - 2, 80, 70, [3, 3, 14, 14]); ctx.fill(); ctx.strokeStyle = rgba('#8a5f12', .55); ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = rgba('#8a5f12', .7); ctx.fillRect(POCKET[0] - 40, POCKET[1] - 2, 80, 4); ctx.restore();
        K.halo(ctx, POCKET[0], POCKET[1] - 10, 150 * (1 + .08 * Math.sin(t * 2.2)), .55 * a, NEW.base, NEW.core); }
      const o8 = 1 - span(t, t09 - .45, t09 - .1);
      caps(ctx, 'iPHONE', PH.x, 838, span(t, tIph - .1, tIph + .4) * o8, { size: 22, align: 'center' }); caps(ctx, 'MAC', 1300, 820, span(t, tMac - .1, tMac + .4) * o8, { size: 22, align: 'center' });
      big(ctx, [['On by ', 0], ['default', .9]], 1300, 250, 104, span(t, tDef - .3, tDef + .25) * o8, { align: 'center' });
      // 4.09 type
      const o9 = 1 - span(t, t10 - .4, t10 - .05), TX = 1010;
      caps(ctx, 'YOU MAY ALREADY CARRY', TX + 4, 350, span(t, tMay - .1, tMay + .4) * o9, { size: 24 });
      big(ctx, [['a new lock', .9]], TX, 470, 128, span(t, tCarry - .1, tCarry + .4) * o9); big(ctx, 'in your pocket', TX, 600, 128, span(t, tPo - .25, tPo + .3) * o9);
      // 4.10 the update page opens out of the pocket
      if (u10 > 0) {
        const e = expoOut(u10), k2 = lerp(.1, 1, e), cx = lerp(POCKET[0], PH2.x, e), cy = lerp(POCKET[1], PH2.y, e);
        ctx.save(); ctx.strokeStyle = rgba(NEW.lit, .35 * e); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(POCKET[0] + 30, POCKET[1] - 10); ctx.lineTo(cx - 190 * k2, cy + 120 * k2); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.translate(cx, cy); ctx.scale(k2, k2); ctx.translate(-PH2.x, -PH2.y); ctx.globalAlpha = clamp(u10 * 3);
        K.phone(ctx, t, { ...PH2, hand: false, rot: .02 }, (c, w, h) => {
          c.fillStyle = '#0f1740'; c.fillRect(0, 0, w, h);
          T(c, 'SYSTEM UPDATE', w / 2, 120, { size: 20, weight: 600, col: INK.sub, align: 'center', spacing: .18 }); T(c, 'Installed', w / 2, 184, { size: 44, serif: true, col: P.cream, align: 'center' });
          const pg = sineIO(span(t, t10 - .1, tUp)); K.uiBar(c, 50, 222, 300, 12, '#1c2a66', 1, 6); K.uiBar(c, 50, 222, 300 * pg, 12, P.halo0, 1, 6);
          const nk = span(t, tUp - .15, tUp + .3); K.uiBar(c, 40, 280, 320, 84, '#172258', 1, 14); K.lockIcon(c, 84, 322, 40, mixHex('#8d9bd0', NEW.lit, nk), 0, 1); T(c, 'NEW LOCK', 124, 330, { size: 20, weight: 600, col: P.cream, spacing: .14 }); K.uiCheck(c, 326, 322, 26, NEW.lit, nk);
          const sl = back(span(t, tUp + .1, tUp + .6)); if (sl > 0) { c.save(); c.translate(w / 2, 540); c.scale(sl, sl); K.halo(c, 0, 0, 160, .5); c.fillStyle = P.halo0; c.beginPath(); c.arc(0, 0, 66, 0, 7); c.fill(); c.strokeStyle = rgba('#0f1740', .9); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 53, 0, 7); c.stroke(); K.uiCheck(c, 0, -4, 48, '#0f1740', span(t, tUp + .25, tUp + .65)); c.restore(); T(c, 'VERIFIED', w / 2, 660, { size: 22, weight: 600, col: P.halo0, align: 'center', spacing: .2, a: span(t, tUp + .35, tUp + .75) }); }
        }); ctx.restore();
        caps(ctx, 'IT ARRIVED', TX - 60, 420, span(t, tAr - .1, tAr + .4), { size: 26 }); big(ctx, [['in an ', 0], ['update', .9]], TX - 64, 530, 104, span(t, tUp - .3, tUp + .25));
      }
      ctx.restore();
      K.source(ctx, 'SOURCE: APPLE PLATFORM SECURITY · iOS 26 · macOS 26', span(t, tDef + .2, tDef + .7) * o8, { x: 980 });
    } };
  // ================================================================ S15 the hall: subscribe 1
  const S15 = { id: 'M.01', pre: .35, out: { k: 'cut' },
    draw(ctx, t, s) {
      const m2 = s.r('M.02'), m3 = s.r('M.03'), tEnd = s.r('5.01') - .4, tWell = s.w('goes well'), tEv = s.w('everybody'), tSub = s.w('subscribe');
      hallM(ctx, t);
      const out = span(t, tEnd - .65, tEnd - .12), o1 = 1 - span(t, m2 - .35, m2 - .05);
      caps(ctx, 'THIS CHANNEL EXISTS FOR ONE REASON', W / 2, 112, span(t, s.w('This channel') - .05, s.w('This channel') + .5) * o1, { size: 22, align: 'center' });
      big(ctx, [['goes ', 0], ['well', .9], [' for everybody', 0]], W / 2, 204, 84, span(t, tWell - .12, tWell + .4) * o1, { align: 'center' });
      B.subscribeMark(ctx, t, W / 2, 168, span(t, m2 - .1, m2 + .45) * (1 - out), bump(t, tSub - .05, 1.5) * (1 - out), { breathe: 1 });
    } };
  return [S10, S11, S13, S15];
}
