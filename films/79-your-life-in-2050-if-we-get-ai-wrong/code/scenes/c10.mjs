// c10 · B3 · TODAY (T.01–T.13) · the other 2050 (Z.01–Z.13) · END SCREEN (639.2–654.2)   docs/shots.md · docs/MOTION.md · BRIEF c10
//  The big stamp 2050 → 2026 runs over c09's last shot (bigStamp, drawn by both shots so the iris never cuts it).
//  Shot 'T.02' your bedroom, 2026 morning (2.5D): you walk to the window; the window shows the real street (T.03's own picture,
//      cover-fit) → PORTAL through the window.
//  Shot 'T.03' your street TODAY, alive (anchor T.03): seen from your window; a neighbour shuts a car door (accent on "door"), waves up
//      at you, somebody runs late for the bus → PORTAL BACK: the room pulls back out of the window.
//  Shot 'T.07' the room again: the camera pushes onto the brass clock on the nightstand (ticking) · T.08 the clock folds into the
//      cylinder (clockToCyl, one chamber crimson) · T.09 the nightstand top runs out into the long table (front view), the residents rise
//      behind it, you among them · T.10 the morning light falls on your seat · T.11 WORK · VOTE · VOICE: three amber lines to the players'
//      end · T.12 the OPEN LETTER → the LAW seal fills amber · T.13 the cylinder opens into the revolver lying on the table (pointing at
//      nobody), every resident's line holds it down: IT STAYS ON THE TABLE · the window behind turns to #74's street → PORTAL into it.
//  Shot 'Z.01' #74's street (quote, warm, one continuous camera): kids chalking the road · SUBSCRIBE (pressed on "subscribe") · PINNED
//      COMMENT · ghost cars → the apple trees in the bays · the granddaughter lifts your old alarm clock · the workshop door open,
//      people at work · noon: a light point in every window at once · the #74 title → IRIS BACK into the clock dial on the END table.
//  Shot 'END' the table at night from above (centre column only), warm lamp, residents seated, the revolver lying still, the clock
//      ticking; left and right thirds calm night: no type, no HUD.  Never violence: no hand on the revolver, it points at nobody.
import * as K from '../lib/f79_kit.mjs';
import * as Y from '../lib/f79_cyl.mjs';
import * as Q from '../lib/f74q_kit.mjs';
import * as QS from '../lib/f74q_street.mjs';
import { street50, look, carRear } from '../lib/f79_street50.mjs';
import { bigStamp } from './c09.mjs';
import * as B from '../lib/f79v2_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, expoOut, expoIn, quartIO, sineIO, AMBER } = K;
const { mt, xcam, xview, xpt, YOU, SUB, ROOM } = B;

export default function c10(TT, R) {
  const r = (id) => R[id];
  const g = (w, row, nth = 0) => TT.G(w, nth, r(row) - .2);
  // today, warmer than look('today') alone: the payoff of the cold 2050 parts (scenario-motion §1, solution part); same keys, 75 % toward #74's morning
  const LS = (() => { const A = look('today', 8.3), Bq = Q.hourLook(8.3), L = { ...A }; for (const k of ['top', 'low', 'sunCol', 'light', 'shade', 'haze', 'ink', 'wall', 'wallS', 'roof', 'roofS', 'leaf', 'leafS', 'grass', 'road', 'roadS', 'walk']) L[k] = mixHex(A[k], Bq[k], .5); return L; })();
  // ================================================================ the street today (T.03), also seen through the window
  // T.03 wide from your window · T.04/T.05 a slow push onto the neighbour at the car · T.06 pulls wide again with the runner
  const camS = (t) => K.camK(t, [[r('T.02'), K.cam3({ x: -330, y: -250, z: -240 })], [r('T.03') + .4, K.cam3({ x: -310, y: -245, z: -200 })],
    [r('T.04') + 1.1, K.aim(2600, 1110, 760, 1.32, 1000, 560), 'q'], [r('T.06') - .3, K.aim(2600, 1120, 760, 1.36, 1000, 560)], [r('T.07') + 1.6, K.cam3({ x: -230, y: -215, z: -60 }), 'q']], .8);
  const tDoor = g('door', 'T.04'), tWave = g('neighbor', 'T.05'), tRun = g('Somebody', 'T.06');
  const CAR = [1250, 880, .95];
  function near(c, t) {   // the neighbour at a car in the near bay: shuts the door (T.04), waves up at your window (T.05)
    const [x, base, s] = CAR, shut = expoIn(span(t, tDoor - .3, tDoor)), bump = Math.sin(Math.PI * span(t, tDoor, tDoor + .25)) * (1 - span(t, tDoor, tDoor + .25)) * 4;
    const nx = x - 150 * s, wave = span(t, tWave - .25, tWave + .2) * (1 - span(t, r('T.06') + .2, r('T.06') + .8));
    const armR = wave > 0 ? [lerp(.9, 2.7, expoOut(wave)) + .25 * Math.sin(t * 9) * wave, lerp(1.1, 2.9, expoOut(wave)) + .3 * Math.sin(t * 9 + .6) * wave] : [lerp(1.3, .2, shut), lerp(1.5, .3, shut)];
    if (shut < 1) { const w = lerp(70, 6, shut) * s; c.fillStyle = mixHex('#3a5a8a', LS.shade, .35); c.beginPath(); c.moveTo(x - 95 * s, base - 118 * s); c.lineTo(x - 95 * s - w, base - 108 * s + shut * 8); c.lineTo(x - 95 * s - w, base - 22 * s); c.lineTo(x - 95 * s, base - 14 * s); c.closePath(); c.fill(); }
    carRear(c, x, base - bump, s, '#3a5a8a', LS);
    K.folk(c, t, 5, nx, base + 6, 250, { armR, look: wave > 0 ? .55 : .1, dir: 1 });
    runner(c, t);
  }
  function runner(c, t) {   // somebody running late (T.06): crosses the near pavement, a bag bouncing
    const u = span(t, tRun - .5, tRun + 2.6); if (u <= 0 || u >= 1) return; const x = lerp(-160, 2080, u);
    K.folk(c, t, 7, x, 845, 190, { walk: t * 12, pose: 'walk', dir: 1, lean: .12 });
  }
  const streetT = (c, t) => street50(c, t, camS(t), LS, { v: 'today', people: 12, walk: true, near });
  // ================================================================ the #74 street (Z.01–Z.13), also seen through the window at T.13
  const LZ = (t) => Q.hourLook(lerp(10.4, 12, span(t, r('Z.08'), r('Z.11'))));
  const camZ = (t) => Q.camK(t, [
    [r('Z.01') - .8, Q.cam3({ z: -160, y: -20 })], [r('Z.03'), Q.cam3({ z: -60, y: -30, x: 20 })], [r('Z.07') + 1.2, Q.cam3({ z: 110, y: -30, x: 30 })],
    [g('stood', 'Z.08') + .3, Q.cam3({ z: 240, y: 30, x: 10 })], [r('Z.09') + 1.2, Q.aim(1700, 880, 860, 1.6, 940, 560), 'q'], [r('Z.10') - .35, Q.aim(1700, 880, 860, 1.65, 940, 560)],
    [r('Z.10') + 2.6, Q.aim(2600, 1560, 700, 1.35, 1060, 520), 's'], [r('Z.11') - .85, Q.aim(2600, 1560, 700, 1.37, 1060, 520)], [g('chimes', 'Z.11') + .1, Q.cam3({ z: -150, y: -30 }), 's'], [r('END') + 1, Q.cam3({ z: -210, y: -30 })]], .7);
  const tHold = g('holds', 'Z.09'), tPark = g('parked', 'Z.08'), tStood = g('stood', 'Z.08');
  function kids(c, t, L) {   // two kids chalking the road; at Z.09 the granddaughter lifts your old alarm clock off the road
    QS.chalk(c, t, 700, 940, 1, L);
    K.folk(c, t, 2, 610, 960, 120, { pose: 'sit', look: .4 });
    const lift = expoOut(span(t, tHold - .2, tHold + .7)), down = span(t, r('Z.10') + .3, r('Z.10') + 1.2), hu = lift * (1 - quartIO(down));
    const hnd = Q.girl(c, t, 820 + Math.sin(t * .6) * 10 * (1 - hu), 972, 128, { armR: [lerp(1.2 + .2 * Math.sin(t * 2.2), 2.75, hu), lerp(1.6, 2.95, hu)], look: lerp(-.3, .8, hu) });
    const gx = 880, gy = 968, [hx, hy] = hnd.R; const cx = lerp(gx, hx, hu), cy = lerp(gy, hy - 26, hu);
    c.fillStyle = rgba(L.ink, .3 * (1 - hu)); c.beginPath(); c.ellipse(gx + 4, gy + 4, 30, 5, 0, 0, 7); c.fill();
    QS.alarmClock(c, t, cx, cy, .36, { rot: lerp(-1.38, .1 * Math.sin(t * 1.3), hu) });
    Q.you(c, t, 1010, 1000, 236, { dir: -1, look: lerp(-.1, -.35, hu) });
  }
  const streetZ = (c, t) => {
    const L = LZ(t), gw = span(t, tPark - .2, tPark + .8), gc = 1 - span(t, tStood + .1, tStood + .9);
    return QS.street(c, t, camZ(t), L, { walkers: true, apples: true, bayTrees: 1, ghostCars: t > tPark - .2 ? .85 * gc : 0, ghostWipe: gw,
      garage: span(t, g('Work', 'Z.10') - .2, g('optional', 'Z.10') + .3), workers: true, chime: span(t, g('chimes', 'Z.11') - .08, g('chimes', 'Z.11') + .5),
      focus: (cc, tt) => kids(cc, tt, L), fore: false });
  };
  // ================================================================ SHOT T.02 · your bedroom, 2026 morning
  const LR = look('today', 7.6);
  const camR2 = (t) => K.camK(t, [[r('T.02') - .7, K.cam3({ x: 40, y: -10, z: -230 })], [r('T.03') + .3, K.aim(4200, 1355, 390, 1.18), 'q']], .6);
  const youX = (t) => lerp(560, 960, sineIO(span(t, r('T.02') - .4, r('T.03') + .1)));
  const room2 = (c, t) => B.bedroom26(c, t, camR2(t), LR, { view: (cc) => streetT(cc, t), you: [youX(t), 930, 440, (youX(t) - 560) / 22, .2] });
  const T02 = {
    id: 'T.02',
    draw(ctx, t) { room2(ctx, t); bigStamp(ctx, t, R, TT); },
    out: { k: 'fn', fn: B.portalSoft((t) => winOf(camR2(t))), lead: .3, dur: 1.15 },
  };
  function winOf(cam) { const [wx, wy, ww, wh] = ROOM.win, a = K.project(cam, ROOM.Zw, wx, wy), b = K.project(cam, ROOM.Zw, wx + ww, wy + wh); return [a[0], a[1], b[0] - a[0], b[1] - a[1]]; }
  // ================================================================ SHOT T.03 · the street, alive
  const T03 = {
    id: 'T.03',
    draw(ctx, t) { streetT(ctx, t); },
    out: { k: 'fn', fn: B.portalBack((t) => winOf(camR7(t)), { log: true }), lead: .75, dur: 1.8 },
  };
  // ================================================================ SHOT T.07 · the clock → the cylinder → the table (one shot)
  const t7 = r('T.07'), t8 = r('T.08'), t9 = r('T.09'), t10 = r('T.10'), t11 = r('T.11'), t12 = r('T.12'), t13 = r('T.13'), tZ = r('Z.01');
  const camR7 = (t) => K.camK(t, [[t7 - .6, K.cam3({ x: 30, y: -10, z: -150 })], [t7 + .9, K.cam3({ x: 20, y: 0, z: -125 })],
    [g('ticking', 'T.07') + .5, K.aim(1700, ROOM.clock[0], ROOM.clock[1], 2.4, 760, 470), 'q'], [t8 + 1.0, K.aim(1700, ROOM.clock[0], ROOM.clock[1], 2.55, 760, 470)],
    [t9 + 1.6, K.cam3({ x: 100, y: -20, z: -320 }), 'q'], [tZ + 2, K.cam3({ x: 140, y: -30, z: -240 })]], .6);
  const cylU = (t) => span(t, g('One', 'T.08') - .15, g('six', 'T.08') + .25);
  const tabU = (t) => quartIO(span(t, t9 - .2, t9 + 1.3));
  const TB = { x0: 110, x1: 1810, yb: 604, yf: 664 };
  const SEATS = Array.from({ length: 10 }, (_, i) => 250 + i * 124), YOUI = 3, PLAY = [1585, 1680, 1775];
  const wipeZ = (t) => quartIO(span(t, g('table', 'T.13') - .15, tZ - .68));
  const view7 = (t) => (c) => {   // the window: the street today, then #74's street sweeps in from the left (T.13 → Z.01)
    const w = wipeZ(t); if (w <= 0) return streetT(c, t); if (w >= 1) return streetZ(c, t);
    c.save(); c.beginPath(); c.rect(W * w, -H, W * 3, H * 3); c.clip(); streetT(c, t); c.restore();
    c.save(); c.beginPath(); c.rect(-W, -H, W * (1 + w), H * 3); c.clip(); streetZ(c, t); c.restore();
  };
  const revU = (t) => quartIO(span(t, g('stays', 'T.13') - .35, g('stays', 'T.13') + .7));
  const T07 = {
    id: 'T.07',
    draw(ctx, t) {
      const cu = cylU(t), tu = tabU(t);
      const room = B.bedroom26(ctx, t, camR7(t), LR, { view: view7(t), clock: cu > 0 ? 0 : 1, ns: 1 - span(tu, .6, 1) });
      const [clx, cly, clr] = room.clock;
      // the room recedes into the explainer: a night-blue veil over the room (not the window: the street stays bright and alive)
      K.scr(ctx, (c) => { if (tu <= 0) return; c.fillStyle = rgba('#0b1238', .5 * tu); c.beginPath(); c.rect(-W, -H, W * 3, H * 3); const [a, b, w, h] = room.win; c.rect(a + w, b, -w, h); c.fill('evenodd'); });
      K.scr(ctx, (c) => {
        // T.10 the morning light from the window falls on your seat
        const sun = span(t, g('sitting', 'T.10') - .3, g('sitting', 'T.10') + .6) * (1 - span(t, tZ - .8, tZ));
        if (sun > 0) { const [a, b, w, h] = room.win, sx2 = SEATS[YOUI]; c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = K.lin(c, a, b + h, sx2, TB.yb, [[0, rgba('#ffd59a', .05 * sun)], [1, rgba('#ffd59a', .2 * sun)]]);
          c.beginPath(); c.moveTo(a + w * .1, b + h * .6); c.lineTo(a + w * .55, b + h * .6); c.lineTo(sx2 + 110, TB.yf); c.lineTo(sx2 - 110, TB.yf); c.closePath(); c.fill(); c.restore(); }
        // the residents rise behind the table (left → right, out of the nightstand), the players stand at the far end
        if (tu > 0) {
          SEATS.forEach((x, i) => { const u = expoOut(span(t, t9 + .1 + i * .07, t9 + .8 + i * .07)); if (u <= 0) return; const y = 752 + (1 - u) * 190;
            if (i === YOUI) { const gl = span(t, g('sitting', 'T.10') - .2, g('sitting', 'T.10') + .4); if (gl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = K.rad(c, x, 540, 150, [[0, rgba(AMBER.body, .3 * gl)], [1, rgba(AMBER.body, 0)]]); c.fillRect(x - 150, 390, 300, 300); c.restore(); }
              K.you(c, t, x, y, 270, { look: .1 + .1 * Math.sin(t * .5), dir: 1 }); }
            else K.folk(c, t, i, x, y, 262 + (i % 3) * 8, { look: .1 * Math.sin(t * .4 + i), dir: i < 5 ? 1 : -1 }); });
          const pu = span(t, g('players', 'T.11') - .3, g('players', 'T.11') + .5);
          PLAY.forEach((x, k) => { const u = expoOut(span(t, t9 + .7 + k * .1, t9 + 1.4 + k * .1)); if (u <= 0) return;
            K.figureRaw(c, x, 770 + (1 - u) * 200, 330, { dir: -1, look: .15 * pu + .05 * Math.sin(t * .3 + k) }, B.DARKFIG, false); });
        }
        // the table: its top runs out of the nightstand top
        if (tu > 0) {
          const [nx, ny, nw] = room.nsTop, x0 = lerp(nx, TB.x0, tu), x1 = lerp(nx + nw, TB.x1, tu), yb = lerp(ny, TB.yb, tu), yf = lerp(ny + 16, TB.yf, tu), ins = lerp(0, 50, tu);
          c.fillStyle = K.lin(c, 0, yf, 0, 1100, [[0, '#3a2a3a'], [1, '#140f24']]); c.fillRect(x0, yf, x1 - x0, 1100 - yf);
          c.fillStyle = K.lin(c, 0, yb, 0, yf, [[0, '#6a4a3e'], [1, '#8a6048']]); c.beginPath(); c.moveTo(x0 + ins, yb); c.lineTo(x1 - ins, yb); c.lineTo(x1, yf); c.lineTo(x0, yf); c.closePath(); c.fill();
          c.fillStyle = rgba('#ffe2b0', .25); c.fillRect(x0, yf - 2, x1 - x0, 3);
        }
        // T.08 the clock folds into the cylinder; T.09 the cylinder moves onto the table; T.13 it opens into the revolver
        if (cu > 0) {
          const m = quartIO(span(t, t9 - .2, t9 + 1.2)), ru = revU(t), x = lerp(clx, 960, m), y = lerp(cly, 590, m), rr = lerp(clr, 48, m) * (1 - expoIn(span(ru, 0, .55)));
          if (rr > .5) Y.clockToCyl(c, t, x, y, rr, cu, { rot: .02 * (t - t8), spd: .02, loaded: 0, tilt: .25 * m, glow: .8 });
          if (ru > 0) { const w = 760 * ru; c.save(); c.beginPath(); c.rect(960 - w / 2, 480, w, 240); c.clip(); c.translate(1000, 628); c.scale(-1, .5); Y.revolverTop(c, t, 0, 0, .7, { ang: 0 }); c.restore(); }
        }
        // T.11 WORK · VOTE · VOICE: three amber lines from you to the players' end
        const yx = SEATS[YOUI], lo = span(t, t12 - .45, t12 + .1);
        [['WORK', 'work', 470], ['VOTE', 'vote', 410], ['VOICE', 'voice', 350]].forEach(([lab, w, ay], k) => {
          const tw0 = g(w, 'T.11'), u = expoOut(span(t, tw0 - .25, tw0 + .6)); if (u <= 0 || lo >= 1) return;
          const p0 = [yx + 20, 500], p1 = [PLAY[1] - 20, 470], pts = Array.from({ length: 25 }, (_, i) => { const s = i / 24; return [lerp(p0[0], p1[0], s), lerp(p0[1], p1[1], s) - Math.sin(Math.PI * s) * (500 - ay + 40)]; });
          c.save(); c.strokeStyle = rgba(YOU, .9); c.lineWidth = 3.5; c.lineCap = 'round'; c.shadowColor = rgba(AMBER.body, .6); c.shadowBlur = 10;
          const vis = pts.slice(Math.floor(lo * 24)); K.strokeIn(c, vis, u); c.restore();
          const lp = pts[7]; mt(c, lab, lp[0] - 14, lp[1] - 16, { size: 26, align: 'center', spacing: .22, in: span(t, tw0 - .15, tw0 + .35), out: lo });
        });
        // T.12 the open letter → the LAW seal; it sinks behind the table at T.13
        const lu = span(t, g('letter', 'T.12') - .5, g('letter', 'T.12') + .6), fill = span(t, g('law', 'T.12') - .05, g('law', 'T.12') + .7), sink = expoIn(span(t, t13 - .4, t13 + .25));
        if (lu > 0 && sink < 1) { c.save(); c.beginPath(); c.rect(0, -100, W, TB.yb + 100); c.clip(); c.translate(560, 330 + sink * 560); c.scale(.85, .85); B.letterLaw(c, t, 0, 0, lu, fill); c.restore(); }
        // T.13 every resident's line holds the revolver down: IT STAYS ON THE TABLE
        const hold = span(t, g('enough', 'T.13') - .2, g('stays', 'T.13') + .3), hz = 1 - span(t, tZ + .6, tZ + 1.2);
        if (hold > 0 && hz > 0) SEATS.forEach((x, i) => { const u = expoOut(span(hold, i * .05, .55 + i * .05)); if (u <= 0) return;
          c.save(); c.strokeStyle = rgba(YOU, (i === YOUI ? .9 : .55) * hz); c.lineWidth = i === YOUI ? 3 : 2; c.lineCap = 'round'; K.strokeIn(c, [[x, 560], [lerp(x, 960 + (i - 4.5) * 26, .5), 600], [960 + (i - 4.5) * 26, 624]], u); c.restore(); });
        mt(c, 'IT STAYS ON THE TABLE', 760, 212, { size: 64, serif: true, align: 'center', in: span(t, g('stays', 'T.13') - .2, g('stays', 'T.13') + .4), out: span(t, tZ - .7, tZ - .25) });
      });
      B.src(ctx, 'OPEN LETTER, 13 OCT 2026 · SIGNED BY 400+ SCIENTISTS (AL JAZEERA)', span(t, g('letter', 'T.12') + .2, g('letter', 'T.12') + .7), span(t, t13 - .3, t13 + .1));
    },
    out: { k: 'fn', fn: B.portalSoft((t) => winOf(camR7(t)), { log: true }), lead: .55, dur: 1.9 },
  };
  // ================================================================ SHOT Z.01 · the other 2050: #74's street, warm
  const tZ13 = r('Z.13'), tEnd = r('END');
  const Z01 = {
    id: 'Z.01',
    draw(ctx, t) {
      streetZ(ctx, t);
      K.scr(ctx, (c) => {
        const press = span(t, g('subscribe', 'Z.05') - .05, g('subscribe', 'Z.05') + .55);
        B.subscribe(c, t, 960, 300, span(t, g('exists', 'Z.03') - .3, g('exists', 'Z.03') + .5), press, span(t, r('Z.06') - .45, r('Z.06') - .05));
        B.pinned(c, t, 960, 300, span(t, g('learn', 'Z.06') - .3, g('learn', 'Z.06') + .5), span(t, r('Z.08') - .5, r('Z.08') - .1));
        // Z.13 the #74 title (the end-screen layout begins: centred, calm)
        const tu = span(t, tZ13 - .1, tZ13 + .5); if (tu > 0) { c.fillStyle = K.rad(c, 960, 420, 640, [[0, rgba('#2a1a0c', .44 * tu)], [.6, rgba('#2a1a0c', .2 * tu)], [1, rgba('#2a1a0c', 0)]]); c.fillRect(260, 20, 1400, 800); }
        mt(c, 'FILM #74 · ON YOUR SCREEN NOW', 960, 322, { size: 24, align: 'center', col: '#fff1cf', spacing: .24, in: span(t, g('screen', 'Z.13') - .3, g('screen', 'Z.13') + .3) });
        mt(c, 'Your Life in 2050', 960, 432, { size: 104, serif: true, align: 'center', col: '#fff8e8', in: span(t, g('Life', 'Z.13') - .35, g('Life', 'Z.13') + .35) });
        mt(c, 'IF WE GET AI RIGHT', 960, 506, { size: 38, align: 'center', col: '#ffd982', spacing: .2, in: span(t, g('If', 'Z.13') - .2, g('If', 'Z.13') + .5) });
      });
    },
    out: { k: 'fn', fn: B.irisBack((t) => { const cm = camE(t), [x, y] = xpt(cm, CLK[0], CLK[1]); return [x, y, 31 * cm.z]; }, { zB: 1.2, rim: '#ffe2a0' }), lead: .35, dur: 2.1 },
  };
  // ================================================================ SHOT END · the table at night from above (15 s, centre column only)
  const TAB = { x: 960, y: 500, rx: 150, ry: 300 }, CLK = [TAB.x + TAB.rx * .32, TAB.y + TAB.ry * .34];
  const camE = (t) => xcam(t, [[tEnd - 1.5, { x: 960, y: 510, z: 1.07 }], [tEnd + 16, { x: 960, y: 500, z: 1.0 }]], .5);
  const END = {
    id: 'END',
    draw(ctx, t) {
      K.scr(ctx, (c) => { c.fillStyle = '#060918'; c.fillRect(-W, -H, W * 3, H * 3); const br = 1 + .03 * Math.sin(t * .9);
        c.fillStyle = K.rad(c, 960, 500, 620 * br, [[0, rgba('#2a2448', .9)], [.55, rgba('#141a3a', .5)], [1, rgba('#060918', 0)]]); c.fillRect(0, 0, W, H); });
      xview(ctx, camE(t), (c) => B.tableTop(c, t, { ...TAB, lamp: 1, seats: 1, you: 3, youGlow: .55 + .1 * Math.sin(t * .8), players: 1, clock: 1, rev: 1, revS: .36, ang: Math.PI / 2 }));
    },
  };
  return [T02, T03, T07, Z01, END];
}
