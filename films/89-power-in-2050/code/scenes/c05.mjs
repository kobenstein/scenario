// Film 89 · c05 ACT 4 (4.01–4.29, clip K6 Brynjolfsson): the first warning, the clock, and how hard people land.
// S401 '4.01' the leverage holds (tension arrows) · 4.02 FOR NOW, a strand springs · 4.03 the camera finds a small gold warning lamp
//                                                                     carrier: PORTAL into the lamp →
// S404 '4.04' the gauge UNEMPLOYMENT RATE 4.0 % · BLIND SPOT (a dark wedge) · 4.05 ERIK BRYNJOLFSSON, a gold lens finds the people in it
//                                                                     carrier: PORTAL into the lens → K6 clip → PULL into the office window →
// S406 '4.06' NOT FIRED (the desks stay lit) · 4.07 NEVER HIRED (the queue, the door shuts) · 4.08 you at your desk · 4.09 your kid at the door
//                                                                     carrier: IRIS out of the child →
// S410 '4.10' HOW LONG? a fuse cord burns along the ground toward the many, the camera rides the spark · HARD CUT at mid-roll 2
// S411 '4.11' (from MR2) the same spark, now on a time line · MAYBE NOT LONG · 4.12 DARON ACEMOGLU, 80 YEARS · 4.13 WOW: 1–2 YEARS ·
//      4.14 JOB DATA, NO CLEAR BREAK YET · 4.15 a DEADLINE card with no date                carrier: IRIS out of the card →
// S416 '4.16' a shock wave knocks two figures off one edge: one lands in a net, one on bare ground     carrier: PORTAL into the net →
// S417 '4.17' THE RUHR (one camera truck): the map, headframes go dark 1958→2018 · 4.18 one table · 4.19 a bridge of coins into
//      retirement · 4.20 NO FORCED LAYOFFS                             carrier: SLIDE (the truck carries on) →
// S421 '4.21' AMERICA: containers hit the factory towns · 4.22 the help reaches few · 4.23 EXPIRED 2022          carrier: SLIDE →
// S424 '4.24' TWO SHOCKS · 4.25 TWO LANDINGS · 4.26 TECHNOLOGY crossed · 4.27 A DEAL (TIME · A SEAT · A BRIDGE) · 4.28 the TIME line
//      burns short · 4.29 SIGNED → before the shock                    carrier: PULL into the sheet on the table (c06)
import * as K from '../lib/f89_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { towerStage, plate, camAt, word, backing } from './world89.mjs';
import { clipShot } from './clips89.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, view, viewPt, GOLD, CYAN, STEEL, NIGHT, INK, caps, lab, big, T, prng, drift } = K;
const pan = (t, a, b) => { const i = expoOut(span(t, a - .25, a + .45)), o = sineIO(span(t, b - .45, b)); return { k: i * (1 - o), dy: (1 - i) * 50 - o * 40 }; };
const inP = (ctx, p, fn) => { if (p.k <= 0) return; ctx.save(); ctx.globalAlpha *= p.k; ctx.translate(0, p.dy); fn(); ctx.restore(); };
// a camera that puts world point P at screen point S with zoom z (no drift: used where a hard cut must rhyme to the pixel)
const camOn = (P_, S, z) => ({ z, fx: W / 2, fy: H / 2, x: P_[0] - W / 2 - (S[0] - W / 2) / z, y: P_[1] - H / 2 - (S[1] - H / 2) / z });

// --- small props
function headframe(ctx, x, yb, h, lit, t) {        // a pit headframe: two splayed legs, a back strut, the wheel on top, a shed (no rungs)
  const top = [x, yb - h], c = mixHex(NIGHT.d, STEEL.shade, .55);
  ctx.save(); ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineWidth = h * .05;
  ctx.beginPath(); ctx.moveTo(x - h * .16, yb); ctx.lineTo(top[0], top[1] + h * .08); ctx.lineTo(x + h * .16, yb); ctx.moveTo(top[0], top[1] + h * .1); ctx.lineTo(x + h * .42, yb); ctx.stroke();
  const rot = t * .8 * lit; ctx.lineWidth = h * .025; ctx.beginPath(); ctx.arc(top[0], top[1], h * .11, 0, 7); ctx.stroke();
  for (let i = 0; i < 4; i++) { const a = rot + i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(top[0] + Math.cos(a) * h * .11, top[1] + Math.sin(a) * h * .11); ctx.lineTo(top[0] - Math.cos(a) * h * .11, top[1] - Math.sin(a) * h * .11); ctx.stroke(); }
  ctx.fillStyle = c; ctx.fillRect(x - h * .3, yb - h * .2, h * .32, h * .2);
  if (lit > 0) { K.halo(ctx, x - h * .14, yb - h * .1, h * .3, .45 * lit, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, .9 * lit); ctx.fillRect(x - h * .22, yb - h * .15, h * .06, h * .06); ctx.fillRect(x - h * .1, yb - h * .15, h * .06, h * .06); }
  ctx.restore();
}
function factory(ctx, x, yb, w, h, lit) {          // a saw-tooth factory hall with one chimney
  const c = mixHex(NIGHT.d, STEEL.shade, .5); ctx.save(); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - w / 2, yb); const n = 4, sw = w / n;
  for (let i = 0; i < n; i++) { ctx.lineTo(x - w / 2 + i * sw, yb - h * .7); ctx.lineTo(x - w / 2 + (i + 1) * sw, yb - h); ctx.lineTo(x - w / 2 + (i + 1) * sw, yb - h * .7); }
  ctx.lineTo(x + w / 2, yb); ctx.closePath(); ctx.fill(); ctx.fillRect(x + w * .3, yb - h * 1.5, w * .08, h * .8);
  for (let i = 0; i < 5; i++) { ctx.fillStyle = rgba(GOLD.core, (.25 + .6 * lit) * (i % 2 ? .8 : 1)); ctx.fillRect(x - w * .42 + i * w * .18, yb - h * .42, w * .09, h * .16); }
  ctx.restore();
}
function net(ctx, x0, x1, y, sag, u, t, dip = 0) {  // a gold net between two posts; dip = how far a body pushes it down
  if (u <= 0) return; const col = GOLD; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.lineCap = 'round';
  ctx.strokeStyle = mixHex(NIGHT.d, STEEL.shade, .6); ctx.lineWidth = 8; for (const x of [x0, x1]) { ctx.beginPath(); ctx.moveTo(x, y + 90); ctx.lineTo(x, y - 30); ctx.stroke(); }
  const s = sag + dip, mx = (x0 + x1) / 2, ex = expoOut(clamp(u));
  for (let j = 0; j < 4; j++) { ctx.strokeStyle = rgba(col.lit, .75 - j * .12); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y - 20 + j * 8); ctx.quadraticCurveTo(mx, y - 20 + j * 8 + s * 2 * ex, lerp(x0, x1, ex), y - 20 + j * 8); ctx.stroke(); }
  for (let i = 1; i < 8; i++) { const k = i / 8, x = lerp(x0, x1, k), d = 4 * k * (1 - k) * s * ex; ctx.strokeStyle = rgba(col.lit, .45 * ex); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 20 + d); ctx.lineTo(x, y + 4 + d); ctx.stroke(); }
  K.halo(ctx, mx, y + s, (x1 - x0) * .5, .22 * ex, GOLD.base, GOLD.core); ctx.restore();
}
function faller(ctx, x, y, h, rot, o = {}) {       // a person, rotated about the body centre (falling / lying)
  ctx.save(); ctx.translate(x, y - h / 2); ctx.rotate(rot); K.person(ctx, 0, h / 2, h, { dir: o.dir ?? 1, look: o.look ?? .2, rim: o.rim || P.cream, light: 1, armR: o.armR, armL: o.armL, back: o.back ?? .5 }); ctx.restore();
}
function puff(ctx, x, y, u, r0 = 60) { if (u <= 0 || u >= 1) return; const r = prng(7); for (let i = 0; i < 9; i++) { const a = Math.PI + r() * Math.PI, d = r0 * expoOut(u) * (.5 + r()), k = 1 - u; ctx.fillStyle = rgba(STEEL.lit, .35 * k); ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * .35, 10 + 16 * u * r(), 0, 7); ctx.fill(); } }

export default async function c05(Tm, R) {
  const r = (id) => R[id], MR2 = Tm.MR(2);
  // ================================================================ S401 THE LEVERAGE HOLDS · FOR NOW · THE FIRST WARNING
  const t401 = r('4.01'), t402 = r('4.02'), t403 = r('4.03');
  const LP = [462, 772], cam401 = (t) => camAt(t, { z: 1.0 }, [[t403 - .25, 2.5, { x: LP[0] - W / 2, y: LP[1] - H / 2 - 20, z: 2.3 }, sineIO]]);
  const S401 = { id: '4.01', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, win: (t) => { const p = viewPt(cam401(t), 1, LP[0], LP[1]); return [p[0] - 64, p[1] - 36, 128, 72]; } },
    draw(ctx, t, s) {
      const tHold = s.w('holds', 0, t401 + .9), tNow = s.w('now', 0, t402 + .3), tWarn = s.w('warning', 0, t403 + 1.0), tMiss = s.w('miss', 0, t403 + 2.0);
      const cam = cam401(t);
      const hold = span(t, tHold - .5, tHold + .3) * (1 - .6 * span(t, tNow - .1, tNow + .4)), spring = span(t, tNow - .08, tNow + .25);
      towerStage(ctx, t, { cam, sway: .012 * Math.sin(Math.PI * spring) * (1 - spring), arrows: span(t, tHold - .5, tHold + .7) * (1 - span(t, tNow, tNow + .7)),
        ropes: { WORK: { tag: 1, lit: hold, fray: .32 * expoOut(spring), at: .5 }, VOTE: { tag: 1, lit: hold * .8 }, TAXES: { tag: 1, lit: hold * .8 } } });
      // the lamp: tiny, at the feet of the WORK holders, blinking gold (easy to miss)
      const bl = .55 + .45 * Math.sin(t * 5.2), lu = span(t, t401 + .4, t401 + 1.2);
      view(ctx, cam, 1, () => { ctx.save(); ctx.globalAlpha *= lu; ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .6); ctx.fillRect(LP[0] - 2, LP[1], 4, 40); ctx.fillRect(LP[0] - 9, LP[1] + 38, 18, 4);
        K.halo(ctx, LP[0], LP[1], 34, .55 * bl, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, .5 + .5 * bl); ctx.beginPath(); ctx.arc(LP[0], LP[1], 6, 0, 7); ctx.fill();
        caps(ctx, 'FIRST WARNING', LP[0] + 16, LP[1] - 18, span(t, tWarn - .05, tWarn + .4) * (1 - span(t, tMiss + .5, tMiss + .9)), { size: 11, col: GOLD.lit, spacing: .2 }); ctx.restore(); });
      { const k = span(t, tNow - .05, tNow + .4) * (1 - span(t, t403 + .2, t403 + .7)); if (k > 0) { backing(ctx, 960, 150, 560, 150, k); word(ctx, 'for now', 960, 182, k, { size: 92, warm: .3 }); } }
    } };

  // ================================================================ S404 THE GAUGE · BLIND SPOT · BRYNJOLFSSON FOUND IT
  const t404 = r('4.04'), t405 = r('4.05');
  const G = { x: 960, y: 736, r: 300 }, BS = [.56, .8], qm = Math.PI * (1 + (BS[0] + BS[1]) / 2), LZ = [G.x + Math.cos(qm) * G.r * .62, G.y + Math.sin(qm) * G.r * .62];
  const cam404 = (t, s) => camAt(t, { z: 1.06, fy: 640 }, [[t404, 4, { z: 1.0 }, sineIO], [s.w('found', 0, t405 + 2.4) + .1, 1.4, { z: 1.32, fx: LZ[0], fy: LZ[1] }, sineIO]]);
  const S404 = { id: '4.04', out: { k: 'portal', lead: .4, dur: 1.0, ease: sineIO, win: (t, s) => { const p = viewPt(cam404(t, s), 1, LZ[0], LZ[1]); return [p[0] - 84, p[1] - 47, 168, 94]; } },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 620, 1000, .4], seed: 41 });
      const tNum = s.w('number', 0, t404 + .3), tRate = s.w('unemployment', 0, t404 + 2.0), tBlind = s.w('blind', 0, t404 + 3.9), tName = s.w('Brynjolfsson', 0, t405 + 1.4), tFound = s.w('found', 0, t405 + 2.4);
      const lens = sineIO(span(t, tFound - .5, tFound + .5));
      const cam = cam404(t, s);
      view(ctx, cam, 1, () => {
        const gu = span(t, tNum - .3, tRate + .6);
        Q.arcGauge(ctx, G.x, G.y, G.r, .4, gu, { mark: .4 + .004 * Math.sin(t * 3), txt: '4.0 %', label: 'UNEMPLOYMENT RATE · U.S. · NOV 2026' });
        caps(ctx, '0 %', G.x - G.r, G.y + 46, gu, { size: 18, col: INK.sub, align: 'center' }); caps(ctx, '10 %', G.x + G.r, G.y + 46, gu, { size: 18, col: INK.sub, align: 'center' });
        // the blind spot: a dark wedge that swallows part of the dial
        const bu = expoOut(span(t, tBlind - .2, tBlind + .6));
        if (bu > 0) { const q0 = Math.PI * (1 + BS[0]), q1 = Math.PI * (1 + lerp(BS[0], BS[1], bu));
          ctx.save(); ctx.fillStyle = rgba('#02040f', .86); ctx.beginPath(); ctx.arc(G.x, G.y, G.r * 1.18, q0, q1); ctx.arc(G.x, G.y, G.r * .3, q1, q0, true); ctx.closePath(); ctx.fill();
          ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(P.cream, .4); ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
          const qL = Math.PI * (1 + BS[1]) + .05; caps(ctx, 'BLIND SPOT', G.x + Math.cos(qL) * G.r * 1.28 + 40, G.y + Math.sin(qL) * G.r * 1.28, span(t, tBlind, tBlind + .5), { size: 26, col: P.cream, align: 'left', spacing: .2 }); }
        // the lens: from the name down into the wedge; inside it, the people the number doesn't see
        if (lens > 0) { const x = lerp(960, LZ[0], lens), y = lerp(250, LZ[1], lens) - Math.sin(Math.PI * lens) * 60, rr = 74;
          ctx.save(); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.clip(); ctx.fillStyle = mixHex(NIGHT.a, '#1b2350', .5); ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2);
          K.halo(ctx, x, y + 10, rr, .35, GOLD.base, GOLD.core); for (let i = 0; i < 5; i++) K.person(ctx, x - 50 + i * 25, y + 46, 52 + (i % 2) * 6, { dir: -1, look: .3, rim: P.cream, light: -1, back: .5 }); ctx.restore();
          ctx.strokeStyle = rgba(GOLD.lit, .95); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.stroke(); K.halo(ctx, x, y, rr * 1.5, .3 * lens, GOLD.base, GOLD.core); }
      });
      K.nameC(ctx, 'Erik Brynjolfsson', 'ECONOMIST · STANFORD', 960, 230, span(t, tName - .3, tName + .5) * (1 - span(t, tFound + .4, tFound + .9)), { size: 84 });
    } };
  const K6 = clipShot(Tm, R, 'K6', '4.06', { into: [520, 300, 300] });

  // ================================================================ S406 NOT FIRED · NEVER HIRED · YOU · YOUR KIDS
  const t406 = r('4.06'), t407 = r('4.07'), t408 = r('4.08'), t409 = r('4.09');
  const WINS = [[160, 300], [520, 300], [880, 300], [160, 540], [520, 540], [880, 540]], WW = 300, WH = 169, DOOR = [1262, 640, 76, 160], KID = [1800, 800];
  const cam406 = (t) => camAt(t, { z: 1.0 }, [[t408 - .25, 1.3, { x: 310 - W / 2, y: 640 - H / 2, z: 1.55 }, sineIO], [t409 - .15, 1.4, { x: KID[0] - 60 - W / 2, y: KID[1] - 120 - H / 2, z: 1.7 }, sineIO]]);
  const S406 = { id: '4.06', out: { k: 'iris', lead: .45, dur: 1.1, c: (t) => { const p = viewPt(cam406(t), 1, KID[0], KID[1] - 56); return [p[0], p[1], 36]; } },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [900, 520, 1100, .36], seed: 46, stars: 30 });
      const tFired = s.w('fired', 0, t406 + .5), tHired = s.w('hired', 0, t407 + .8), tNot = s.w('notice', 0, t408 + .8), tKids = s.w('kids', 0, t409 + .4);
      const cam = cam406(t);
      const shut = expoOut(span(t, tHired - .2, tHired + .5));
      view(ctx, cam, 1, () => {
        ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .3); ctx.fillRect(110, 250, 1110, 550); ctx.fillRect(1220, 600, 140, 200);
        ctx.fillStyle = rgba(STEEL.lit, .18); ctx.fillRect(110, 250, 1110, 4); ctx.fillStyle = NIGHT.d; ctx.fillRect(-200, 800, 2400, 300);
        WINS.forEach(([x, y], i) => {
          const warm = .55 + .45 * span(t, tFired - .3 + i * .05, tFired + .2 + i * .05);
          ctx.save(); ctx.beginPath(); ctx.rect(x, y, WW, WH); ctx.clip();
          ctx.fillStyle = K.lin(ctx, x, y, x, y + WH, [[0, mixHex('#2a2140', GOLD.base, .25 * warm)], [1, mixHex('#3a2a30', GOLD.base, .45 * warm)]]); ctx.fillRect(x, y, WW, WH);
          K.desk(ctx, x + WW / 2 + (i % 2 ? 20 : -20), y + WH + 6, 190, t, { who: i === 3 ? 'you' : 'person', dir: i % 2 ? -1 : 1, lamp: warm, look: i === 3 ? -.1 : 0 });
          ctx.restore(); ctx.strokeStyle = rgba(NIGHT.d, .9); ctx.lineWidth = 8; ctx.strokeRect(x, y, WW, WH);
        });
        // the door: lit and open, then it swings shut (a thin line of light stays under it)
        const [dx, dy, dw, dh] = DOOR; ctx.fillStyle = rgba(GOLD.lit, .85 * (1 - shut)); ctx.fillRect(dx, dy, dw, dh); K.halo(ctx, dx + dw / 2, dy + dh * .6, 140, .5 * (1 - shut), GOLD.base, GOLD.core);
        ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .55); ctx.fillRect(dx, dy, dw * (.15 + .85 * shut), dh); ctx.fillStyle = rgba(GOLD.core, .55); ctx.fillRect(dx, dy + dh - 3, dw, 3);
        // the queue of the young, facing the door; the child in the yellow coat at its end
        const r_ = prng(12); for (let i = 0; i < 8; i++) { const x = 1420 + i * 44 + r_() * 10; K.person(ctx, x, 800, 128 + r_() * 22, { dir: -1, look: .2 + .2 * shut, rim: P.cream, light: -1, back: .55, lean: .03 * shut }); }
        K.du(ctx, KID[0], KID[1], 96, { pose: 'stand', dir: -1, look: .35, light: -1, hood: false });
        caps(ctx, 'NOT FIRED', 665, 222, span(t, tFired - .1, tFired + .4), { size: 32, col: P.cream, align: 'center', spacing: .22 });
        Q.tick(ctx, 840, 214, 34, span(t, tFired, tFired + .4), { col: GOLD.lit });
        caps(ctx, 'NEVER HIRED', 1590, 600, span(t, tHired - .1, tHired + .4), { size: 32, col: GOLD.lit, align: 'center', spacing: .22 });
      });
    } };

  // ================================================================ S410 HOW LONG DO WE HAVE? (the fuse cord; hard cut at MR2)
  const t410 = r('4.10');
  const cordPt = (u) => [lerp(1010, 1640, u), lerp(812, 848, u) + 5 * Math.sin(u * 9)];
  const uS = (t) => .12 + (t - (MR2 - 1.8)) * .08;
  const SC = [760, 640], Z_CUT = 1.6;
  const S410 = { id: '4.10', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tLong = s.w('long', 0, t410 + .3), k = sineIO(span(t, s.a - .2, MR2)), z = lerp(1.12, Z_CUT, k);
      const sp = cordPt(clamp(uS(t))), cam = camOn(sp, [lerp(1010, SC[0], k), lerp(600, SC[1], k)], z);
      towerStage(ctx, t, { cam, ropes: { WORK: { tag: 0, lit: .2 }, VOTE: { tag: 0 }, TAXES: { tag: 0, lit: .2 } } });
      const pts = []; for (let i = 0; i <= 40; i++) { const p = cordPt(i / 40); pts.push(viewPt(cam, 1, p[0], p[1]).slice(0, 2)); }
      K.fuse(ctx, pts, clamp(uS(t)), t, { w: 3 * z });
      K.qmark(ctx, 1430, 330, 190, span(t, tLong - .25, tLong + .3), t);
    } };

  // ================================================================ S411 MAYBE NOT LONG · 80 YEARS → 1–2 YEARS · NO CLEAR BREAK · NO DATE
  const t411 = r('4.11'), t412 = r('4.12'), t413 = r('4.13'), t414 = r('4.14'), t415 = r('4.15');
  const LY = SC[1], X0 = 140, X1 = 1780, BX0 = 300, BX1 = 1620;
  const spx = (t) => { const tau = Math.max(0, t - MR2); return SC[0] + 40 * (1 - Math.exp(-2 * tau)) + 8 * tau; };
  const cam411 = (t) => ({ x: drift(t, 5, 1) * span(t, MR2, MR2 + 2), y: drift(t, 3, 4) * span(t, MR2, MR2 + 2), z: 1 }), cardX = (t) => 1260 + 150 * Math.sin((t - t415) * 1.1) + 40 * Math.sin((t - t415) * 2.3);
  const S411 = { id: '4.11', pre: () => R['4.11'] - MR2, out: { k: 'iris', lead: .45, dur: 1.1, c: (t) => { const c = cam411(t); return [cardX(t) - c.x, 430 - c.y, 40]; } },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 520, 1100, .34], seed: 52 });
      const w_ = (ph, fb) => s.w(ph, 0, fb), tLong = w_('long', t411 + .6), tAce = w_('Acemoglu', t412 + 1.6), tFirst = w_('first phase', t412 + 3.6), tEighty = w_('eighty years', t412 + 6.8),
        tOne = w_('one or two', t413 + 2.4), tBreak = w_('clear break', t414 + 1.8), tYet = w_('yet', t414 + 3.1), tHonest = w_('honest', t415 + .3), tDate = w_('no date', t415 + 2.7);
      const c = cam411(t);
      const panels = 1 - .65 * span(t, t412 - .3, t412 + .4) * (1 - span(t, t415 - .4, t415 + .2));
      view(ctx, c, 1, () => {
        // the fuse, now a time line (the spark = now)
        ctx.save(); ctx.globalAlpha *= panels; K.fuse(ctx, [[X0, LY], [X1, LY]], (spx(t) - X0) / (X1 - X0), t, { w: 3 * Z_CUT }); ctx.restore();
        { const r_ = prng(19); ctx.save(); ctx.globalAlpha *= .55 * panels; for (let i = 0; i < 7; i++) K.person(ctx, X1 + 20 + i * 26 + r_() * 8, LY + 4, 70 + r_() * 14, { dir: -1, back: .7, look: .4, rim: GOLD.lit, light: -1, armR: i % 3 === 0 ? [2.6, 2.9] : undefined }); ctx.restore(); }
        caps(ctx, 'NOW', spx(t), LY + 52, span(t, MR2 + .4, MR2 + .9) * panels, { size: 18, col: GOLD.lit, align: 'center', spacing: .24 });
        inP(ctx, pan(t, MR2 + .3, t412 + .2), () => { word(ctx, 'maybe not long', 960, 500, span(t, tLong - .35, tLong + .25), { size: 96, warm: .25 }); });
        // the 80-year bar, then the sliver (the wow: the same transformation squeezed into one or two years)
        inP(ctx, pan(t, tFirst - .2, t414 + .1), () => {
          const bu = sineIO(span(t, tFirst - .1, tEighty + .7)), hit = span(t, tOne - .08, tOne + .1), shake = Math.sin(Math.PI * span(t, tOne, tOne + .45)) * Math.sin(t * 46) * 7;
          ctx.save(); ctx.translate(shake, 0);
          ctx.fillStyle = rgba(GOLD.base, .75 - .4 * hit); ctx.fillRect(BX0, 368, (BX1 - BX0) * bu, 48);
          for (let i = 0; i < 14; i++) { const x = BX0 + 40 + i * 92, k = span(bu, i / 15, i / 15 + .08); if (k <= 0) continue; const hh = 26 + (i * 37 % 30); ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .6); ctx.fillRect(x, 368 - hh * expoOut(k), 14, hh * expoOut(k));
            const sm = (t * .4 + i * .31) % 1; ctx.fillStyle = rgba(STEEL.lit, .25 * (1 - sm) * k); ctx.beginPath(); ctx.arc(x + 7 + sm * 20, 368 - hh - 10 - sm * 34, 6 + sm * 10, 0, 7); ctx.fill(); }
          caps(ctx, 'FIRST PHASE · INDUSTRIAL REVOLUTION', BX0, 448, span(t, tFirst, tFirst + .5), { size: 20, col: INK.sub, spacing: .16 });
          Q.count(ctx, 80, BX1, 352, 64, span(t, tEighty - .6, tEighty + .3), { suf: ' YEARS', align: 'right', warm: .4 });
          const su = expoOut(span(t, tOne - .12, tOne + .25)); if (su > 0) { const sw = (BX1 - BX0) / 80 * 2 * su;
            K.halo(ctx, BX0 + sw / 2, 512, 190, .85 * su, GOLD.base, GOLD.core); K.halo(ctx, BX0 + sw / 2, 512, 60, .9 * su, GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.core; ctx.fillRect(BX0, 480, sw, 64); ctx.fillStyle = rgba(NIGHT.d, .6); ctx.fillRect(BX0 + sw / 2 - 1, 480, 2, 64);
            big(ctx, [['1–2 years', .95]], BX0 + 80, 538, 92, span(t, tOne - .05, tOne + .35), { align: 'left' }); caps(ctx, 'THIS ONE · HE WARNS', BX0 + 86, 584, span(t, tOne + .2, tOne + .7), { size: 20, col: GOLD.lit, spacing: .2 }); }
          ctx.restore();
        });
        // the job data: a line that wanders on, a scanner finds no break
        inP(ctx, pan(t, t414 - .1, t415 + .2), () => {
          const u = span(t, t414 - .2, tBreak + .6), N = 90; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 4; ctx.beginPath();
          for (let i = 0; i <= N * u; i++) { const x = lerp(BX0, BX1, i / N), y = 470 - i * .35 + 10 * Math.sin(i * .7) * Math.sin(i * .13 + 1); ctx[i ? 'lineTo' : 'moveTo'](x, y); } ctx.stroke();
          const sx = lerp(BX0, BX1, span(t, tBreak - .4, tYet + .6)); ctx.setLineDash([6, 8]); ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, 340); ctx.lineTo(sx, 560); ctx.stroke(); ctx.setLineDash([]);
          caps(ctx, 'JOB DATA · NO CLEAR BREAK', 960, 330, span(t, tBreak - .1, tBreak + .4), { size: 26, col: P.cream, align: 'center', spacing: .2 }); caps(ctx, 'YET', 960, 372, span(t, tYet - .05, tYet + .35), { size: 26, col: GOLD.lit, align: 'center', spacing: .3 });
        });
        // the deadline card: hangs over the line, but it won't settle on a date
        inP(ctx, pan(t, t415 - .1, s.b + 2), () => {
          const x = cardX(t), y = 430;
          ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + 125); ctx.lineTo(x, LY - 8); ctx.stroke();
          K.sheet89(ctx, x, y, t, { w: 300, h: 250, head: 'THE DEADLINE', title: '— — · — — · — —', titleSize: 32, blank: true, signLine: false, rot: .04 * Math.sin(t * 1.3), glow: .5 });
          caps(ctx, 'NO DATE', x, y + 172, span(t, tDate - .05, tDate + .4), { size: 28, col: GOLD.lit, align: 'center', spacing: .24 });
          caps(ctx, 'THE HONEST ANSWER', 960, 250, span(t, tHonest - .1, tHonest + .4), { size: 24, col: INK.sub, align: 'center', spacing: .22 });
        });
      });
      K.nameC(ctx, 'Daron Acemoglu', 'NOBEL LAUREATE · ECONOMICS', 960, 210, span(t, tAce - .3, tAce + .5) * (1 - span(t, t414 - .5, t414)), { size: 80 });
    } };

  // ================================================================ S416 HOW HARD PEOPLE LAND (two falls, one net)
  const t416 = r('4.16'), NET = [560, 880, 660], GROUND = 700, EDGE = 240;
  const S416 = { id: '4.16', out: { k: 'portal', lead: .4, dur: 1.1, ease: sineIO, win: () => { const p = viewPt({ z: 1.2, fx: 960, fy: 480 }, 1, (NET[0] + NET[1]) / 2, NET[2] - 20); return [p[0] - 150, p[1] - 84, 300, 168]; } },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 420, 1100, .36], seed: 61 });
      const tHard = s.w('how hard', 0, t416 + .4), tLand = s.w('land', 0, t416 + 1.4), tShock = s.w('shock', 0, t416 + 3.2), tAlone = s.w('alone', 0, t416 + 3.6);
      const cam = camAt(t, { z: 1.26, fy: 480 }, [[tLand - .2, 2.6, { z: 1.2 }, sineIO]]);
      view(ctx, cam, 1, () => {
        ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(360, EDGE, 1200, 3); ctx.fillStyle = NIGHT.d; ctx.fillRect(-300, GROUND, 2500, 400);
        // the shock: a steel wave rolls along the edge from the right and knocks both off
        const wv = span(t, t416 - .3, tHard + .1); if (wv > 0 && wv < 1) { const x = lerp(1620, 380, expoOut(wv)); ctx.strokeStyle = rgba(STEEL.lit, .75 * (1 - wv)); ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(x, EDGE, 70 + 60 * wv, -Math.PI * .9, Math.PI * .9); ctx.stroke(); }
        net(ctx, NET[0], NET[1], NET[2], 26, span(t, s.a - .3, s.a + .4), t, 40 * Math.sin(Math.PI * span(t, tLand, tLand + .7)) * Math.exp(-2 * span(t, tLand, tLand + 2)));
        for (const [x, soft] of [[720, 1], [1240, 0]]) {
          const f = span(t, tHard - .15, tLand), g = f * f, y = lerp(EDGE, soft ? NET[2] + 14 : GROUND, g), land = span(t, tLand, tLand + .6);
          const rot = soft ? .6 * Math.sin(Math.PI * f) * (1 - land) : lerp(0, 1.3, expoOut(clamp(f * 1.1))) + (Math.PI / 2 - 1.3) * expoOut(land);
          const bounce = soft ? -30 * Math.sin(Math.PI * span(t, tLand, tLand + .7)) * Math.exp(-2 * land) : 0;
          faller(ctx, x + (soft ? 0 : 24 * f), y + bounce, 150, rot, { armR: [-2.4 + f, -2.2], armL: [2.4 - f, 2.2], rim: soft ? GOLD.lit : P.cream });
          if (!soft) puff(ctx, x + 50, GROUND, span(t, tLand - .02, tLand + 1.2), 100);
        }
        caps(ctx, 'NOT THE SHOCK ALONE', 960, 180, span(t, tAlone - .3, tAlone + .2), { size: 30, col: P.cream, align: 'center', spacing: .22 });
      });
    } };

  // ================================================================ S417 THE RUHR (one truck): 60 YEARS · ONE TABLE · A BRIDGE · NO FORCED LAYOFFS
  const t417 = r('4.17'), t418 = r('4.18'), t419 = r('4.19'), t420 = r('4.20'), YB = 700;
  const S417 = { id: '4.17', out: { k: 'slide', lead: .45, dur: 1.0, dir: -1 },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 520, 1200, .4], seed: 63 });
      const tRuhr = s.w('Ruhr', 0, t417 + 1.6), tSixty = s.w('sixty years', 0, t417 + 4.2), tGov = s.w('Government', 0, t418 + .3), tUnion = s.w('union', 0, t418 + 1.0), tComp = s.w('company', 0, t418 + 1.6),
        tTable = s.w('table', 0, t418 + 3.0), tMoney = s.w('Public money', 0, t419 + .3), tRet = s.w('retirement', 0, t419 + 2.2), tForced = s.w('forced layoffs', 0, t420 + 2.0), tLarg = s.w('largely', 0, t420 + 1.0);
      const cam = camAt(t, { x: 0, z: 1.0 }, [[t417 + 1.8, 3.4, { x: 520 }, sineIO], [t418 - .5, 2.2, { x: 1280 }, sineIO], [t419 - .4, 2.0, { x: 1880 }, sineIO], [t420 - .2, 2.6, { x: 2040, z: .96 }, sineIO]]);
      // the far layer: low hills
      view(ctx, cam, .5, () => { ctx.fillStyle = mixHex(NIGHT.a, '#1b2350', .5); ctx.beginPath(); ctx.moveTo(-600, YB); for (let x = -600; x <= 4200; x += 60) ctx.lineTo(x, YB - 60 - 40 * Math.sin(x * .004) - 20 * Math.sin(x * .011)); ctx.lineTo(4200, YB); ctx.fill(); });
      view(ctx, cam, 1, () => {
        ctx.fillStyle = NIGHT.d; ctx.fillRect(-600, YB, 5000, 400);
        // Germany with the Ruhr
        const mu = span(t, t417 - .3, t417 + .6), F = K.mapShape(ctx, 'DEU', [150, 230, 380, 430], { fill: rgba(mixHex(NIGHT.d, STEEL.shade, .45), mu), stroke: rgba(STEEL.lit, .6 * mu), lw: 1.5 });
        const [rx, ry] = F.P(7.2, 51.5); K.pin(ctx, rx, ry, 'RUHR', span(t, tRuhr - .3, tRuhr + .3), t, { h: 40, size: 22 });
        // the headframes go dark one by one: 1958 → 2018
        const yu = span(t, tRuhr + .2, tSixty + 1.0), yr = Math.round(lerp(1958, 2018, sineIO(yu)));
        for (let i = 0; i < 8; i++) { const x = 720 + i * 120, lit = 1 - span(sineIO(yu), i / 8 + .05, i / 8 + .15); headframe(ctx, x, YB, 150 + (i % 3) * 22, lit, t); }
        if (yu > 0) { T(ctx, String(yr), 1140, 330, { size: 88, serif: true, col: P.cream, align: 'center', a: clamp(yu * 4) }); caps(ctx, '60 YEARS', 1140, 380, span(t, tSixty - .1, tSixty + .4), { size: 30, col: GOLD.lit, align: 'center', spacing: .24 }); }
        // one table: government, union, company
        ctx.fillStyle = mixHex(NIGHT.d, '#6a4a2e', .55); ctx.fillRect(1780, YB - 132, 660, 24); ctx.fillRect(1812, YB - 108, 16, 108); ctx.fillRect(2392, YB - 108, 16, 108);
        K.halo(ctx, 2110, YB - 160, 340, .35 * span(t, tTable - .4, tTable + .5), GOLD.base, GOLD.core);
        [['GOVERNMENT', 1890, tGov], ['UNION', 2110, tUnion], ['COMPANY', 2330, tComp]].forEach(([nm, x, tw], i) => { const k = span(t, tw - .3, tw + .3); if (k <= 0) return;
          ctx.save(); ctx.globalAlpha *= clamp(k * 2); K.person(ctx, x, YB - 26 + (1 - expoOut(k)) * 20, 196, { pose: 'sit', dir: i === 2 ? -1 : 1, look: .3, rim: GOLD.lit, light: 1 }); ctx.restore();
          caps(ctx, nm, x, YB - 270, k, { size: 26, col: P.cream, align: 'center', spacing: .2 }); });
        // a bridge of coins into retirement; miners walk over it
        const bu = span(t, tMoney - .3, tRet + .4), BX = [2480, 3160];
        for (let i = 0; i < 26; i++) { const k = i / 25; if (k > bu) break; const x = lerp(BX[0], BX[1], k), y = YB - 30 - Math.sin(Math.PI * k) * 160; Q.coin(ctx, x, y, 16, { a: span(bu, k - .02, k + .06) }); }
        K.domeHouse(ctx, 3290, YB, 190, 170, t, { dome: 1, domeH: .7, door: 1, lit: span(t, tRet - .3, tRet + .4), seed: 77, rows: 1, cols: 2 });
        caps(ctx, 'RETIREMENT', 3290, YB - 210, span(t, tRet - .1, tRet + .4), { size: 26, col: GOLD.lit, align: 'center', spacing: .22 });
        for (let i = 0; i < 4; i++) { const ph = clamp((t - tMoney) * .22 - i * .14); if (ph <= 0 || ph >= 1) continue; const k = ph, x = lerp(BX[0], BX[1], k), y = YB - 44 - Math.sin(Math.PI * k) * 160;
          K.person(ctx, x, y, 108, { walk: t * 2.2 + i, pose: 'walk', dir: 1, look: .1, rim: GOLD.lit, light: 1 }); }
        // the end came largely without forced layoffs
        const nu = span(t, tForced - .3, tForced + .3); if (nu > 0) { backing(ctx, 2860, 380, 640, 180, nu); caps(ctx, 'NO FORCED LAYOFFS', 2860, 392, nu, { size: 36, col: P.cream, align: 'center', spacing: .2 }); Q.tick(ctx, 3150, 380, 40, span(t, tForced, tForced + .4), { col: GOLD.lit }); }
        caps(ctx, 'LARGELY', 2860, 440, span(t, tLarg - .05, tLarg + .4) * clamp(nu * 3 + span(t, tLarg, tLarg + .4)), { size: 20, col: GOLD.lit, align: 'center', spacing: .3 });
      });
    } };

  // ================================================================ S421 AMERICA: IMPORTS HIT · THE HELP MISSED MOST · EXPIRED
  const t421 = r('4.21'), t422 = r('4.22'), t423 = r('4.23');
  const US = { lon0: -125, lon1: -66, lat0: 24, lat1: 50 }, TOWNS = [[-81.3, 35.7], [-79.9, 36.7], [-84.97, 34.77], [-88.7, 34.26], [-85.98, 41.68], [-80.65, 41.1], [-83.69, 43.01], [-79.4, 36.59], [-87.9, 43.0], [-75.7, 41.4]];
  const S421 = { id: '4.21', out: { k: 'slide', lead: .45, dur: 1.0, dir: -1 },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [800, 500, 1100, .36], seed: 67 });
      const tExp = s.w('experiment', 0, t421 + 1.3), tImp = s.w('imports', 0, t422 + .8), tTowns = s.w('factory towns', 0, t422 + 2.2), tHelp = s.w('federal help', 0, t422 + 3.0), tMissed = s.w('missed', 0, t422 + 4.6), tExpired = s.w('expired', 0, t423 + .5);
      const cam = camAt(t, { z: 1.03 }, [[t421, 9, { z: 1.0, x: 30 }, sineIO]]);
      view(ctx, cam, 1, () => {
        const F = K.mapFrame(US, [120, 250, 980, 520]), mu = span(t, t421 - .3, t421 + .6);
        ctx.save(); ctx.beginPath(); ctx.rect(100, 230, 1020, 560); ctx.clip(); ctx.globalAlpha *= mu; K.mapDraw(ctx, F, { shapes: [['USA', mixHex(NIGHT.d, STEEL.shade, .4), rgba(STEEL.lit, .55), 1]], lw: 1.5 }); ctx.restore();
        caps(ctx, 'THE OTHER EXPERIMENT', 610, 230, span(t, tExp - .2, tExp + .3), { size: 24, col: INK.sub, align: 'center', spacing: .22 });
        // containers drop on the factory towns
        TOWNS.forEach(([lo, la], i) => { const [x, y] = F.P(lo, la), d = span(t, tImp - .2 + i * .09, tImp + .35 + i * .09); if (d <= 0) return;
          const e = d * d, cy = lerp(y - 260, y - 8, e); if (d < 1) { ctx.fillStyle = [STEEL.lit, '#7f8fb8', '#a9b2d8'][i % 3]; ctx.fillRect(x - 14, cy - 8, 28, 14); }
          else { factory(ctx, x, y + 2, 34, 22, 1 - span(t, tTowns - .2 + i * .05, tTowns + .5 + i * .05)); ctx.fillStyle = '#7f8fb8'; ctx.fillRect(x + 12, y - 12, 18, 10); } });
        // the help: one thin beam from the capital reaches a few of the many
        const hu = span(t, tHelp - .3, tMissed + .4), [cx, cy] = F.P(-77.0, 38.9);
        for (let i = 0; i < 30; i++) { const x = 1240 + (i % 10) * 54, y = 420 + Math.floor(i / 10) * 112, hit = i === 4 || i === 17 || i === 25;
          K.person(ctx, x, y + 80, 74, { dir: -1, look: .2, rim: hit && hu > .6 ? GOLD.lit : P.cream, light: -1, back: .55 });
          if (hit && hu > 0) { const k = span(hu, .1 + i * .01, .6 + i * .01); ctx.strokeStyle = rgba(GOLD.lit, .55 * k); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo((cx + x) / 2, Math.min(cy, y) - 120, lerp(cx, x, k), lerp(cy, y + 30, k)); ctx.stroke(); } }
        K.pin(ctx, cx, cy, '', span(t, tHelp - .3, tHelp + .2), t, { h: 20 });
        caps(ctx, 'UP TO 2 MILLION JOBS LOST', 1484, 352, span(t, tTowns, tTowns + .5), { size: 22, col: P.cream, align: 'center', spacing: .16 });
        caps(ctx, '≈ 130,000 HELPED A YEAR · 2004–06', 1484, 780, span(t, tMissed - .1, tMissed + .4), { size: 22, col: GOLD.lit, align: 'center', spacing: .16 });
        const eu = span(t, t423 - .2, t423 + .4); if (eu > 0) { const e = expoOut(eu); K.sheet89(ctx, 960, 560 + (1 - e) * 60, t, { w: 330, h: 300, head: 'U.S. DEPARTMENT OF LABOR', title: 'TRADE ADJUSTMENT', titleSize: 30, sub: 'ASSISTANCE', lines: 3, signLine: false, stamp: span(t, tExpired - .1, tExpired + .25), stampText: 'EXPIRED 2022', a: clamp(eu * 3), rot: -.03 }); }
      });
    } };

  // ================================================================ S424 TWO SHOCKS · TWO LANDINGS · A DEAL · TIME · SIGNED BEFORE THE SHOCK
  const ids = ['4.24', '4.25', '4.26', '4.27', '4.28', '4.29'], T_ = Object.fromEntries(ids.map((i) => [i, r(i)]));
  const SHEET = { x: 960, y: 440, w: 500 };
  const S424 = { id: '4.24', out: { k: 'pull', lead: .5, dur: 1.3, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 8, win: [880, 560, 160, 90] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 500, 1100, .4], seed: 71 });
      const w_ = (ph, fb) => s.w(ph, 0, fb), tShocks = w_('shocks', T_['4.24'] + .5), tLand = w_('landings', T_['4.25'] + .5), tTech = w_('technology', T_['4.26'] + 1.2), tDeal = w_('deal', T_['4.27'] + .5),
        tTime = w_('time', T_['4.27'] + 1.0), tSeat = w_('seat', T_['4.27'] + 1.9), tBridge = w_('bridge', T_['4.27'] + 4.9), tGive = w_('give us', T_['4.28'] + 2.2), tSigned = w_('signed', T_['4.29'] + 2.0), tBefore = w_('before', T_['4.29'] + 2.5), tAfter = w_('after', T_['4.29'] + 3.6);
      const split = 1 - sineIO(span(t, tDeal - .5, tDeal + .5)), cam = camAt(t, { z: 1.0 }, [[tDeal - .5, 1.5, { z: 1.03 }, sineIO], [tSigned - .4, 2.2, { z: 1.12, fy: 600 }, sineIO]]);
      view(ctx, cam, 1, () => {
        if (split > 0) { ctx.save(); ctx.globalAlpha *= split; ctx.translate(0, (1 - split) * 40);
          ctx.fillStyle = rgba(P.cream, .25); ctx.fillRect(958, 260, 4, 520);
          headframe(ctx, 330, 640, 170, .6, t); factory(ctx, 1600, 640, 220, 110, .5);
          caps(ctx, 'THE RUHR', 520, 250, 1, { size: 24, col: INK.sub, align: 'center', spacing: .22 }); caps(ctx, 'AMERICA', 1400, 250, 1, { size: 24, col: INK.sub, align: 'center', spacing: .22 });
          for (const cx of [520, 1400]) { const k = span(t, tShocks - .15, tShocks + .7); if (k > 0 && k < 1) { ctx.strokeStyle = rgba(STEEL.lit, .8 * (1 - k)); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, 420, 40 + 320 * expoOut(k), 0, 7); ctx.stroke(); } }
          ctx.fillStyle = NIGHT.d; ctx.fillRect(0, 760, W, 200);
          net(ctx, 380, 660, 700, 22, 1, t, 30 * Math.sin(Math.PI * span(t, tLand, tLand + .7)) * Math.exp(-2 * span(t, tLand, tLand + 2)));
          const f = span(t, tLand - .7, tLand), g = f * f, land = span(t, tLand, tLand + .6);
          faller(ctx, 520, lerp(330, 710, g) - 24 * Math.sin(Math.PI * land) * (1 - land), 110, .5 * Math.sin(Math.PI * f) * (1 - land), { rim: GOLD.lit, armR: [-2.2, -2], armL: [2.2, 2] });
          faller(ctx, 1400, lerp(330, 760, g), 110, lerp(0, Math.PI / 2, expoOut(land)) + .9 * f * (1 - land), { armR: [-2.2, -2], armL: [2.2, 2] }); puff(ctx, 1430, 760, span(t, tLand, tLand + 1.2), 80);
          K.chip(ctx, 'TECHNOLOGY', 960, 520, span(t, tTech - .35, tTech + .2), { size: 30, cross: span(t, tTech + .15, tTech + .55) });
          ctx.restore(); }
        // the deal: a sheet with three lines; the TIME line burns short; then signed
        const du = expoOut(span(t, tDeal - .4, tDeal + .5)); if (du > 0) {
          const x = SHEET.x, y = SHEET.y + (1 - du) * 80, w = SHEET.w, h = w * 1.18;
          K.sheet89(ctx, x, y, t, { w, h, head: 'A DEAL', title: 'BEFORE THE SHOCK', titleSize: 34, items: [['TIME', span(t, tTime - .1, tTime + .3)], ['A SEAT FOR EVERYONE', span(t, tSeat - .1, tSeat + .3)], ['MONEY AS A BRIDGE', span(t, tBridge - .1, tBridge + .3)]],
            lines: 2, sign: span(t, tSigned - .1, tSigned + 1.0), signGlow: 1, a: clamp(du * 2), rot: -.015, glow: .6 });
          // the TIME fuse: a line under TIME that burns down fast (A.I. may not give us time)
          const fu = span(t, T_['4.28'] - .2, tGive + .3); if (fu > 0) { const x0 = x - w / 2 + w * .1, yy = y - h / 2 + w * .1 * 1.35 + w * .035 + w * .1 + w * .07 + 12; K.fuse(ctx, [[x0, yy], [x0 + w * .8, yy]], .85 * fu, t, { w: 3 }); }
          // sign → shock, in that order
          const ou = span(t, tBefore - .3, tBefore + .3); if (ou > 0) { const yy = y + h / 2 + 52; ctx.save(); ctx.globalAlpha *= ou; ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(x - 260, yy, 520, 3);
            ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x - 200, yy + 1, 11, 0, 7); ctx.fill(); ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.arc(x + 200, yy + 1, 11, 0, 7); ctx.fill(); ctx.restore();
            caps(ctx, 'SIGN', x - 200, yy - 22, ou, { size: 22, col: GOLD.lit, align: 'center', spacing: .24 }); caps(ctx, 'SHOCK', x + 200, yy - 22, ou, { size: 22, col: STEEL.lit, align: 'center', spacing: .24 });
            caps(ctx, 'NOT AFTER', x, yy + 44, span(t, tAfter - .1, tAfter + .3), { size: 20, col: INK.sub, align: 'center', spacing: .24 }); }
        }
        caps(ctx, 'TWO SHOCKS', 960, 190, span(t, tShocks - .1, tShocks + .3) * (1 - span(t, tLand - .45, tLand - .2)), { size: 34, col: P.cream, align: 'center', spacing: .24 });
        caps(ctx, 'TWO LANDINGS', 960, 190, span(t, tLand - .1, tLand + .3) * (1 - span(t, tTech - .5, tTech - .2)), { size: 34, col: GOLD.lit, align: 'center', spacing: .24 });
      });
    } };
  return [S401, S404, K6, S406, S410, S411, S416, S417, S421, S424].filter(Boolean);
}
