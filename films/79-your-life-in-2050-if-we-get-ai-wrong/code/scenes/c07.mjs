// Film 79 v2 · c07 THE PLAYERS (P.01–P.17 + C6, BUILDER B2). Plan (docs/shots.md rows, docs/MOTION.md, BRIEF §3–§6):
// ONE explainer world on the night ground, one camera (log-zoom keys + perpetual drift), every move motivated by the carrier:
//   P.01 c06's last picture (lever, you, sand timer) sinks away while the FOUR WAYS compact draws out of a bullet · P.02 push into the
//   bullet; it turns and drops (the camera follows it) into the top chamber of the CYLINDER lying on the TABLE · P.03 pull back: the
//   table from above, the cylinder spins on "spinning", truck to the players' end · P.04 one seat lights: A PLAYER · P.05 a line rises
//   from the seat to the board row ELON MUSK · xAI · ~20 % + the dial at 20 % on "twenty" · P.06 truck right to a launch LIVESTREAM
//   screen, it grows into the plate (C6) · P.07 the plate folds back into the screen: "Alive to see it." · P.08 zoom dip back to his
//   seat: HIS OWN LIFE · P.09 pull back, the cylinder spins, its crimson RANGE spreads over every seat (WOW: NOT ONLY HIS) · P.10 the
//   range draws back, a second seat lights: ANTHROPIC · DARIO AMODEI, CEO · P.11 tilt up to the exact wording card (JUNE 2026) · P.12
//   pan left onto the race lanes: one ring pauses, another takes the front, "it would change who the front-runner is" · P.13 back to
//   the players: the cylinder slides to a player; on "leaves" his seat pushes back and the cylinder slides to the next player · P.14 an
//   amber tick · P.15 tilt down to a balance: STOPPING vs a weight COST · BILLIONS · P.16 the FEAR and CALM cards rise out of the two
//   pans, both stamped NOT ON TRUST · P.17 CALM falls away, FEAR comes to the centre and turns over: the ad frame, MARKETING?
// Seams: in = c06's D.17 picture (drawD17, out 'cut', identical pixels at P.01) · out = B3's drawMarketing (scenes/c08.mjs): P.17 ends on
//   exactly that call, out 'cut'; G.01 turns the card over into Hinton's name card.
// Wow: P.09 (the range covers the residents). Hard accents: the cylinder spin (P.03), the stamps (P.16) + the card turn (P.17).
import * as K from '../lib/f79_kit.mjs';
import * as Y from '../lib/f79_cyl.mjs';
import * as X from '../lib/f79_x2.mjs';
import * as B from '../lib/f79v2_b2.mjs';
import { CARD, adCard, xview } from '../lib/f79v2_b3.mjs';
import { clipPlate } from './clips.mjs';
import * as Wy from '../lib/f79_ways.mjs';
import { drawD17 } from './c06.mjs';
import { drawMarketing } from './c08.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, drift, CARM, expoOut, expoIn, quartIO, sineIO } = K;
const { txt, serif, env, RISK, YOU, REST, SUB, PALE, CREAM } = B;
const TAU = Math.PI * 2;
const TB = { x: 960, y: 1400 }, CYL_R = 80;
const PL = [[390, 1255], [300, 1400], [390, 1545]];   // the three players' seats at the left end of the table (world)
const BOARD_AT = [160, 760], DIAL = [1560, 1040, 100], SCREEN = { x: 2300, y: 880, w: 560, h: 315 };
const QUOTE = 'we expect that we would slow down or temporarily pause, if other developers at or near the frontier also did so in a verifiable manner';
const LANE = { x0: -1400, x1: -120, y0: 650, gap: 120 };
const BAL = [960, 2180], CARDS = [[690, 2300], [1230, 2300]], CK = .62;

export default function c07(T, R) {
  const r = (id) => R[id], G = (ph, row, n = 0) => T.G(ph, n, R[row] - .2);
  const p1 = r('P.01'), p2 = r('P.02'), p3 = r('P.03'), p4 = r('P.04'), p5 = r('P.05'), p6 = r('P.06'), p7 = r('P.07'), p8 = r('P.08'), p9 = r('P.09');
  const p10 = r('P.10'), p11 = r('P.11'), p12 = r('P.12'), p13 = r('P.13'), p14 = r('P.14'), p15 = r('P.15'), p16 = r('P.16'), p17 = r('P.17'), g1 = r('G.01');
  const c6 = T.clip('C6') || { start: r('C6'), end: p7 - .6 };
  const w = {
    spin: G('spinning', 'P.03'), cyl: G('cylinder', 'P.03'), player: G('player', 'P.04'), twenty: G('twenty', 'P.05'), launch: G('launch', 'P.06'),
    alive: G('Alive', 'P.07'), own: G('own', 'P.08'), spin2: G('spinning', 'P.09'), notOnly: G('not only', 'P.09'), dario: G('Dario', 'P.10'),
    careful: G('careful', 'P.10'), ifW: G('if the other', 'P.11'), says: G('says', 'P.12'), pause: G('pause', 'P.12'), front: G('front', 'P.12'),
    leaves: G('leaves', 'P.13'), hands: G('hands', 'P.13'), next: G('next player', 'P.13'), trueW: G('true', 'P.14'), stop: G('stopping', 'P.15'),
    cost: G('cost', 'P.15'), billions: G('billions', 'P.15'), fear: G('fear', 'P.16'), calm: G('calm', 'P.16'), trust: G('trust', 'P.16'),
    even: G('Even fear', 'P.17'), mkt: G('marketing', 'P.17'),
  };
  // ---------------------------------------------------------------- the bullet (P.01–P.02): four ways → one bullet → into the top chamber
  const B0 = [520, 540], drop = [p2 + .45, p2 + 1.35];
  const chamber0 = () => { const [x, y] = Y.chamberAt(TB.x, TB.y, CYL_R, 0, 0); return [x, y]; };
  function bulletAt(t) {
    const u = quartIO(span(t, drop[0], drop[1])), [ex, ey] = chamber0();
    const x = lerp(B0[0], ex, u) + Math.sin(Math.PI * u) * 160, y = lerp(B0[1], ey, u);
    return { x, y, s: .9 * expoOut(span(t, p1 - .05, p1 + .3)) * lerp(1, .32, u), ang: lerp(0, Math.PI / 2, quartIO(span(t, drop[0] - .25, drop[0] + .4))), a: 1 - span(t, drop[1] - .12, drop[1] + .02), u };
  }
  // ---------------------------------------------------------------- the cylinder: where it lies, how it turns
  const cylSpins = [[w.spin, 2], [w.spin2, 1.5], [w.hands - .1, .5]];
  function cylRot(t) {
    let a = .05 * Math.sin(t * .23), v = 0, from = 0;
    for (const [t0, turns] of cylSpins) { if (t < t0 - .25) break; const sp = Y.spin(t, t0, { from, turns, dur: turns > 1 ? 1.5 : .8 }); a = sp.a + .05 * Math.sin(t * .23); v = sp.v; from = sp.to; }
    return { a, v };
  }
  const SEAT_FRONT = (k) => [PL[k][0] + 130, PL[k][1] + (k === 1 ? 0 : (k - 1) * -30)];
  function cylPos(t) {
    const a = quartIO(span(t, p13 + .3, p13 + 1.3)), b = quartIO(span(t, w.hands - .05, w.next + .2));
    const f1 = SEAT_FRONT(1), f2 = SEAT_FRONT(2);
    const x = lerp(lerp(TB.x, f1[0], a), f2[0], b), y = lerp(lerp(TB.y, f1[1], a), f2[1], b) - Math.sin(Math.PI * b) * 30;
    return [x, y];
  }
  // ---------------------------------------------------------------- the camera (board point at the centre, zoom), never still
  const KEYS = [
    [p1, { x: 960, y: 540, z: 1 }], [p2 - .15, { x: 960, y: 540, z: 1.04 }],
    [drop[0] - .05, { x: B0[0] + 40, y: B0[1], z: 1.9 }, 'q'],
    [drop[1] + .05, { x: TB.x, y: TB.y - 40, z: 1.7 }, 'q'],
    [p3 + .3, { x: TB.x, y: TB.y - 30, z: 1.6 }],
    [p3 + 1.6, { x: TB.x - 40, y: TB.y + 10, z: .8 }, 'q'],
    [w.cyl + .2, { x: TB.x - 60, y: TB.y + 10, z: .82 }],
    [p4 - .2, { x: 600, y: TB.y, z: 1 }, 'q'],
    [w.player + .3, { x: 440, y: TB.y, z: 1.25 }, 'q'],
    [p5 - .3, { x: 450, y: TB.y - 10, z: 1.26 }],
    [p5 + .9, { x: 960, y: 880, z: 1 }, 'q'],
    [p6 - .2, { x: 980, y: 885, z: 1.02 }],
    [p6 + 1.1, { x: SCREEN.x, y: SCREEN.y - 20, z: 1.15 }, 'q'],
    [p8 - .3, { x: SCREEN.x - 20, y: SCREEN.y - 30, z: 1.17 }],
    [p8 + 1.1, { x: 440, y: TB.y, z: 1.25 }, 'd'],
    [p9 - .2, { x: 450, y: TB.y + 5, z: 1.26 }],
    [p9 + .9, { x: TB.x - 20, y: TB.y + 20, z: .8 }, 'q'],
    [p10 - .3, { x: TB.x - 30, y: TB.y + 20, z: .81 }],
    [p10 + 1.0, { x: 560, y: 1330, z: 1.15 }, 'q'],
    [p11 - .5, { x: 570, y: 1325, z: 1.16 }],
    [p11 + .5, { x: 850, y: 800, z: 1 }, 'q'],
    [p12 - .45, { x: 860, y: 800, z: 1.02 }],
    [p12 + .75, { x: -760, y: 820, z: 1 }, 'q'],
    [p13 - .3, { x: -740, y: 820, z: 1.02 }],
    [p13 + 1.0, { x: 500, y: 1420, z: 1.05 }, 'q'],
    [p15 - .35, { x: 490, y: 1440, z: 1.07 }],
    [p15 + .8, { x: 960, y: 2330, z: 1 }, 'q'],
    [g1, { x: 960, y: 2330, z: 1.03 }],
  ];
  function cam(t) {
    let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
    const a = KEYS[i], b = KEYS[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])), kind = b[2];
    const e = kind === 'q' || kind === 'd' ? quartIO(u) : sineIO(u);
    let z = Math.exp(lerp(Math.log(a[1].z), Math.log(b[1].z), e));
    if (kind === 'd') z *= 1 - .5 * Math.sin(Math.PI * sineIO(u));   // a zoom dip: out to the whole map, back in
    let x = lerp(a[1].x, b[1].x, e), y = lerp(a[1].y, b[1].y, e);
    if (t > drop[0] - .05 && t < drop[1] + .05) { const bp = bulletAt(t), k = span(t, drop[0] - .05, drop[0] + .3) * (1 - span(t, drop[1] - .2, drop[1] + .05)); x = lerp(x, bp.x + 20, k * .8); y = lerp(y, bp.y, k * .8); }   // follow the bullet
    const amt = span(t, p1, p1 + 1.5);
    return { x: x + drift(t, 7 * amt, 1.3) / z, y: y + drift(t, 5 * amt, 4.1) / z, z: z * (1 + .006 * amt * Math.sin(t * .31 + .4)) };
  }
  const mOf = (cm) => ({ k: cm.z, e: W / 2 - cm.x * cm.z, f: H / 2 - cm.y * cm.z });
  const toS = (cm, x, y) => [W / 2 + (x - cm.x) * cm.z, H / 2 + (y - cm.y) * cm.z];
  // ---------------------------------------------------------------- pieces
  function ways(ctx, t) {   // the four ways compact (as X.fourWays, labels masked, lines retract on P.02)
    const u = span(t, p1 - .05, p1 + 1.0), ret = span(t, p2 - .2, p2 + .5); if (u <= 0 || ret >= 1) return;
    X.WAYS.forEach(([wy, n], i) => {
      const a = span(u, .2 + i * .12, .5 + i * .12) * (1 - span(ret, (3 - i) * .1, .5 + (3 - i) * .1)); if (a <= 0) return;
      const ty = lerp(230, 790, i / 3), tx = 1180;
      K.scr(ctx, (c) => { c.strokeStyle = rgba(PALE, .7); c.lineWidth = 3; c.lineCap = 'round'; K.strokeIn(c, [[B0[0] + 100, B0[1]], [B0[0] + 260, B0[1]], [tx - 200, ty], [tx - 104, ty]], expoOut(a));
        Wy.icon(c, t, i, tx - 58, ty + 8, 64, { a: expoOut(a) }); });   // each way's signature (lib/f79_ways.mjs)
      txt(ctx, wy, tx, ty - 6, a, { size: 24, col: Wy.WAY[i].col }); txt(ctx, n, tx, ty + 32, a, { size: 34 });
    });
  }
  function bullet(ctx, t) { const b = bulletAt(t); if (b.a <= 0 || b.s <= 0) return; K.scr(ctx, (c) => Y.bulletSide(c, b.x, b.y, b.s, { ang: b.ang, a: b.a })); }
  function players(ctx, t) {
    const lit1 = env(t, w.player - .1, p5 + 4.6, .5, .6) + env(t, p8 + .3, p9 + 1.2, .5, .6) + env(t, p13 + 1.1, w.leaves + .3, .5, .5);
    const lit0 = env(t, w.dario - .15, p11 + .6, .6, .6);
    const lit2 = span(t, w.next - .2, w.next + .4);
    const back = quartIO(span(t, w.leaves - .1, w.leaves + .7));
    K.scr(ctx, (c) => PL.forEach(([x, y], k) => {
      const dx = k === 1 ? -110 * back : 0, a = k === 1 ? 1 - .45 * back : 1, on = [lit0, lit1, lit2][k];
      B.seat(c, x + dx + drift(t, 2, k * 3), y, '#0a0d24', a, clamp(on), CREAM);
    }));
  }
  function range(ctx, t) {   // P.09: the cylinder's crimson range spreads over every seat (the residents included)
    const u = span(t, w.notOnly - .35, w.notOnly + .75) * (1 - span(t, p10 - .4, p10 + .4)); if (u <= 0) return;
    const e = expoOut(u), RX = 820, RY = 430, [cx, cy] = cylPos(t);
    K.scr(ctx, (c) => {
      c.fillStyle = rgba(RISK, .07 * e); c.beginPath(); c.ellipse(cx, cy, RX * e, RY * e, 0, 0, TAU); c.fill();
      c.save(); c.setLineDash([16, 12]); c.lineDashOffset = -t * 20; c.strokeStyle = rgba(RISK, .85); c.lineWidth = 4; c.beginPath(); c.ellipse(cx, cy, RX * e, RY * e, 0, 0, TAU); c.stroke(); c.restore();
      const sp = B.seatPos(), seats = [...sp.res.map(([x, y]) => [TB.x + x, TB.y + y, '#4a5488']), ...PL.map(([x, y]) => [x, y, '#0a0d24'])];
      for (const [x, y, col] of seats) { const d = Math.hypot((x - cx) / RX, (y - cy) / RY), on = span(e, d - .1, d + .04); if (on > 0) B.seat(c, x, y, col, 1, on, RISK); }
    });
  }
  function livestream(ctx, t, cm) {   // P.06: a launch stage on a livestream screen (generic: a machine ring on a stage, LIVE)
    const u = span(t, w.launch - .35, w.launch + .35); if (u <= 0) return;
    const { x, y, w: sw, h: sh } = SCREEN, e = expoOut(u), hh = sh * e;
    K.scr(ctx, (c) => {
      c.fillStyle = rgba('#02030f', .45); c.beginPath(); c.roundRect(x - sw / 2 + 12, y - hh / 2 + 16, sw, hh, 8); c.fill();
      c.save(); c.beginPath(); c.roundRect(x - sw / 2, y - hh / 2, sw, hh, 8); c.clip();
      const g = c.createRadialGradient(x, y - 20, 10, x, y - 20, sw * .6); g.addColorStop(0, '#1c2458'); g.addColorStop(1, '#070a22'); c.fillStyle = g; c.fillRect(x - sw / 2, y - hh / 2, sw, hh);
      B.labRing(c, t, x, y - 30, 62, RISK, 1);
      c.fillStyle = '#0a0d26'; c.fillRect(x - sw / 2, y + 70, sw, sh);   // the stage edge
      c.strokeStyle = rgba(PALE, .25); c.lineWidth = 2; c.beginPath(); c.moveTo(x - sw / 2, y + 70); c.lineTo(x + sw / 2, y + 70); c.stroke();
      for (const [fx, fh] of [[x - 150, 92], [x + 120, 86]]) K.figureRaw(c, fx, y + 70, fh, { look: .1 * Math.sin(t * .5 + fx) }, B.PALEFIG, false);
      c.fillStyle = RISK; c.beginPath(); c.arc(x - sw / 2 + 30, y - hh / 2 + 30, 7 * (.85 + .15 * Math.sin(t * 5)), 0, TAU); c.fill();
      K.glowText(c, 'LIVE', x - sw / 2 + 46, y - hh / 2 + 38, { size: 22, weight: 700, col: CREAM, glow: false, spacing: .14 });
      K.glowText(c, 'NEW MODEL · LAUNCH STREAM', x - sw / 2 + 24, y + hh / 2 - 22, { size: 22, weight: 600, col: SUB, glow: false, spacing: .12 });
      c.fillStyle = rgba(PALE, .25); c.fillRect(x - sw / 2 + 24, y + hh / 2 - 10, sw - 48, 3); c.fillStyle = RISK; c.fillRect(x - sw / 2 + 24, y + hh / 2 - 10, (sw - 48) * (.3 + .02 * (t - w.launch)), 3);
      c.restore();
      c.strokeStyle = rgba(CREAM, .7); c.lineWidth = 2.5; c.beginPath(); c.roundRect(x - sw / 2, y - hh / 2, sw, hh, 8); c.stroke();
    });
  }
  function lanes(ctx, t) {   // P.12: alone, a pause only changes who is in front
    const u = span(t, p12 - .5, p12 + .5) * (1 - span(t, p13 + .4, p13 + 1.0)); if (u <= 0) return;
    const stop = quartIO(span(t, w.pause - .1, w.pause + 1.5)), pass = quartIO(span(t, w.pause + .6, w.front + .1));
    const pos = (i) => [lerp(.72, .3, stop), lerp(.6, .8, pass), .48][i] + .004 * Math.sin(t * 1.3 + i);
    const rings = B.lanes(ctx, t, { ...LANE, n: 3, u, r: 24, pos, col: (i) => (i === 0 ? mixHex(RISK, REST, stop) : RISK), vel: (i) => (i === 0 ? 1 - stop : 1) });
    if (rings.length === 3) {
      const fx = Math.max(rings[0][0], rings[1][0]) + 44;
      K.scr(ctx, (c) => { c.save(); c.globalAlpha = expoOut(u); c.setLineDash([6, 10]); c.strokeStyle = rgba(CREAM, .5); c.lineWidth = 2; c.beginPath(); c.moveTo(fx, LANE.y0 - 70); c.lineTo(fx, LANE.y0 + 2 * LANE.gap + 40); c.stroke(); c.restore(); });
      txt(ctx, 'FRONT', fx, LANE.y0 - 84, u, { size: 24, align: 'center', col: SUB });
      txt(ctx, 'PAUSE', rings[0][0], LANE.y0 + 60, env(t, w.pause, p13 + .8, .4, .5), { size: 26, align: 'center' });
    }
    serif(ctx, 'Alone', (LANE.x0 + LANE.x1) / 2, LANE.y0 - 170, 64, env(t, p12 - .1, p13 + .7, .5, .5), { align: 'center' });
    serif(ctx, '“it would change who the front-runner is”', (LANE.x0 + LANE.x1) / 2, LANE.y0 + 2 * LANE.gap + 140, 44, env(t, w.says - .1, p13 + .7, .6, .5), { align: 'center' });
    txt(ctx, 'ANTHROPIC · WHEN AI BUILDS ITSELF · JUNE 2026', (LANE.x0 + LANE.x1) / 2, LANE.y0 + 2 * LANE.gap + 190, env(t, w.says + .3, p13 + .7, .6, .5), { size: 22, align: 'center', col: SUB });
  }
  function fearCard(ctx, t, cm, flipU) {   // the FEAR card: in the world on P.16, to the CARD frame of c08 on P.17 (screen space)
    const u = span(t, w.fear - .25, w.fear + .35); if (u <= 0) return;
    const st = span(t, w.trust - .05, w.trust + .35), go = quartIO(span(t, w.even - .25, w.even + .65));
    const [sx0, sy0] = toS(cm, CARDS[0][0], CARDS[0][1]), k0 = CK * cm.z;
    const cmB = b3cm(t), [sx1, sy1] = [W / 2 + (CARD.x - cmB.x) * cmB.z, H / 2 + (CARD.y - cmB.y) * cmB.z], k1 = cmB.z;
    const x = lerp(sx0, sx1, go), y = lerp(sy0, sy1, go) - Math.sin(Math.PI * go) * 40, k = Math.exp(lerp(Math.log(k0), Math.log(k1), go));
    if (flipU >= .5) return;
    K.outer({ k, e: x - x * k, f: y - y * k }, () => B.trustCard(ctx, t, x, y, CARD.w, CARD.h, 'Fear', { u, stamp: st, flip: flipU, rot: -.03 * (1 - go) }));
  }
  function calmCard(ctx, t, cm) {
    const u = span(t, w.calm - .25, w.calm + .35); if (u <= 0) return;
    const st = span(t, w.trust + .07, w.trust + .47), off = expoIn(span(t, w.even - .2, w.even + .7)); if (off >= 1) return;
    let [x, y] = toS(cm, CARDS[1][0], CARDS[1][1]); const k = CK * cm.z; x += 1100 * off; y += 260 * off;
    K.outer({ k, e: x - x * k, f: y - y * k }, () => B.trustCard(ctx, t, x, y, CARD.w, CARD.h, 'Calm', { u, stamp: st, rot: .035 + .5 * off }));
  }
  const b3cm = (t) => ({ x: CARD.x + drift(t, 7, 1.3), y: CARD.y + drift(t, 5, 4.1), z: 1 + .006 * Math.sin(t * .31 + .4) });   // = drawMarketing's camera
  // ================================================================ THE SHOT
  const flipA = w.mkt - .2, flipB = w.mkt + .35;
  const P01 = {
    id: 'P.01',
    draw(ctx, t) {
      if (t >= flipB) { drawMarketing(ctx, t); return; }
      const cm = cam(t), m = mOf(cm), ex = quartIO(span(t, p1, p1 + .6));
      if (t < p1 + .8) drawD17(ctx, t, T, R, { exit: ex });
      else K.dusk(ctx, t, { glow: [W * .5, H * lerp(.45, .42, span(t, p1 + .8, p1 + 2.8))] });
      K.zoomed(m, () => {
        // ---- P.01–P.02 the four ways, the one bullet
        ways(ctx, t);
        // ---- the table (from P.02 on, below the four ways in the world)
        if (t > p2 && t < p16 + 1) {
          X.table(ctx, t, { x: TB.x, y: TB.y, felt: 1, seats: 1, lit: () => .55 });
          players(ctx, t);
          range(ctx, t);
          const [cx, cy] = cylPos(t), cr = cylRot(t);
          K.scr(ctx, (c) => Y.cylinder(c, t, cx, cy, CYL_R, { rot: cr.a, spd: cr.v, loaded: 0, bulletIn: span(t, drop[1] - .12, drop[1] + .3), glow: .8 }));
          // labels at the players' end
          txt(ctx, 'A PLAYER', PL[1][0] - 70, PL[1][1] + 10, env(t, w.player, p5 + .4, .5, .5), { size: 30, align: 'right' });
          txt(ctx, 'HIS OWN LIFE', PL[1][0] - 70, PL[1][1] + 10, env(t, w.own - .1, p9 + 1.0, .5, .5), { size: 30, align: 'right' });
          txt(ctx, 'NOT ONLY HIS', TB.x, TB.y - 470, env(t, w.notOnly - .05, p10 + .2, .5, .5), { size: 40, align: 'center' });
          txt(ctx, 'ANTHROPIC', PL[0][0] - 70, PL[0][1] - 40, env(t, w.dario, p11 + .5, .5, .5), { size: 24, align: 'right', col: SUB });
          txt(ctx, 'DARIO AMODEI, CEO', PL[0][0] - 70, PL[0][1] + 2, env(t, w.dario + .15, p11 + .5, .5, .5), { size: 30, align: 'right' });
          txt(ctx, 'THE NEXT PLAYER', PL[2][0] - 90, PL[2][1] + 12, env(t, w.next - .1, p15 + .4, .5, .5), { size: 30, align: 'right' });
          B.tick(ctx, PL[2][0] - 60, PL[2][1] + 80, 50, span(t, w.trueW - .15, w.trueW + .35) * (1 - span(t, p15 + .0, p15 + .5)));
          // the line from the lit seat up to the board row (P.05)
          const lu = span(t, p5 - .1, p5 + .7) * (1 - span(t, p6 - .4, p6 + .2));
          if (lu > 0) K.scr(ctx, (c) => { c.strokeStyle = rgba(CREAM, .55); c.lineWidth = 2; c.lineCap = 'round'; K.strokeIn(c, [[PL[1][0], PL[1][1] - 46], [PL[1][0], BOARD_AT[1] + 80]], expoOut(lu)); });
        }
        bullet(ctx, t);
        // ---- P.05 the board row + the dial (above the table)
        const bu = span(t, p5 - .1, p5 + 1.2) * (1 - span(t, p6 - .5, p6 + .3));
        if (bu > 0) X.board(ctx, t, { u: bu, rows: [X.BOARD[1]], x: BOARD_AT[0], y: BOARD_AT[1] });
        B.dial(ctx, t, DIAL[0], DIAL[1], DIAL[2], 20, span(t, w.twenty - .7, w.twenty + .3) * (1 - span(t, p6 - .5, p6 + .2)));
        // ---- P.06–P.07 the livestream screen, ALIVE TO SEE IT
        if (t > p6 - .5 && t < p8 + 1.5) livestream(ctx, t, cm);
        serif(ctx, 'Alive to see it.', SCREEN.x, SCREEN.y - SCREEN.h / 2 - 70, 76, env(t, w.alive - .1, p8 + .4, .5, .4), { align: 'center' });
        // ---- P.11 the exact wording (above the players' end)
        const qu = span(t, p11 - .1, p11 + 3.2) * (1 - span(t, p12 + 1.0, p12 + 1.4));
        if (qu > 0) X.quote(ctx, t, { u: qu, text: QUOTE, x: 300, y: 700, w: 1120, size: 50, who: 'ANTHROPIC · WHEN AI BUILDS ITSELF · JUNE 2026' });
        // ---- P.12 the race lanes (left of the wording)
        if (t > p12 - .6 && t < p13 + 1.2) lanes(ctx, t);
        // ---- P.15 the balance (below the table)
        const balU = span(t, p15 - .1, p15 + .9) * (1 - span(t, p16 - .1, p16 + .7));
        if (balU > 0) B.balance(ctx, t, BAL[0], BAL[1], .02 * Math.sin(t * .8) + .75 * expoOut(span(t, w.cost - .1, w.billions + .5)), balU, { weight: span(t, w.billions - .35, w.billions + .25) });
      });
      // ---- P.16–P.17 the cards (screen space, they leave the world camera)
      const flipU = span(t, flipA, flipB);
      calmCard(ctx, t, cm);
      fearCard(ctx, t, cm, flipU);
      if (flipU >= .5) xview(ctx, b3cm(t), (c) => adCard(c, t, CARD.x, CARD.y, { sx: -Math.cos(Math.PI * flipU) }));
      // ---- C6: the screen grows into the plate, and folds back
      const pm = span(t, c6.start - 1.0, c6.start + .1) * (1 - span(t, c6.end - .35, c6.end + .55));
      if (pm > 0) {   // the stage's machine ring opens (a circle from its centre) onto the plate, and closes into it again at the end
        const [x0, y0] = toS(cm, SCREEN.x - SCREEN.w / 2, SCREEN.y - SCREEN.h / 2), [rx, ry] = toS(cm, SCREEN.x, SCREEN.y - 30);
        const op = span(t, c6.start - 1.05, c6.start - .45) * (1 - span(t, c6.end + .05, c6.end + .6));
        const rr = Math.exp(lerp(Math.log(60 * cm.z), Math.log(Math.hypot(W, H)), quartIO(op)));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(rx, ry, rr, 0, TAU); ctx.clip();
        clipPlate(ctx, t, T, 'C6', [x0, y0, SCREEN.w * cm.z, SCREEN.h * cm.z], pm); ctx.restore();
        if (op < .97) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = rgba('#ffb8c6', .7 * (1 - op)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(rx, ry, rr, 0, TAU); ctx.stroke(); ctx.restore(); } }
    },
    out: { k: 'cut' },
  };
  return [P01];
}
