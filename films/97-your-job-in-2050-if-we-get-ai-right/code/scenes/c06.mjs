// Film 97 · c06 CHAPTER 3 · NO TO A.I. USED AGAINST YOU (3.01–3.16 + C1, C6, builder B2). Six own shots, two clips, five carriers.
// S1 '3.01' (opens on the MR 2 cut) CHAPTER CARD 3: the machine disc sits in the sign's frame exactly where c05 left it; the signature draws.
//    The disc lifts out of the frame, the band sinks into a floor line, two plain company blocks rise out of it: BUILD A.I. · BUY A.I., the
//    disc lands on them · 3.02 a worker walks in, DARON ACEMOGLU (lower third), the disc grows a handle that points AWAY from the worker,
//    a 16:9 frame draws round the blocks                                  carrier: C1 opens out of the frame (openFn) →
// C1 Acemoglu (full frame)                                                carrier: PULL back into the same frame →
// S3 = S1 continued: 3.03 NOT MALICE · 3.04 a post lifts the disc into a balance, the money pan sinks: INCENTIVES · 3.05 the balance folds,
//    the handle swings between INSTEAD OF THE WORKER and TOWARD THE WORKER: Who has a say? · 3.06 your hand (yellow sleeve) catches the
//    handle and sets it toward the worker: A say can be won.             carrier: PORTAL into the BUY A.I. block →
// S4 '3.07' HYMER (type only): the camper-van hall, the agreement slides in (GROUP WORKS AGREEMENT ON A.I., two signatures) · 3.08 / 3.09
//    the two clauses light · 3.10 the quote (translated), name and role exact          carrier: the quote shrinks into a container →
// S5 '3.11' THE PORT AT DUSK: U.S. EAST COAST · 3.12 the crane sign unrolls · 3.13 the pay bar +62 % (by the union's count) · 3.14 the port
//    pulls back into a 16:9 frame, DUNCAN CRABTREE-IRELAND (lower third)  carrier: C6 opens out of it (openFn) →
// C6 Crabtree-Ireland (full frame)                                        carrier: PULL into the agreement frame →
// S7 '3.15' THE AGREEMENT FRAME: the disc knocks at the frame, two signatures, the frame opens, the disc enters the workplace:
//    NO A.I. WITHOUT AN AGREEMENT                                         carrier: the sheet opens round the signed frame; it lands as line 3's sign (liftFn) →
// S8 '3.16' THE TIMESHEET: line 3 fills ice blue on "no to A.I." (the wow of c06); c07 continues the same picture (B.sheet34).
import * as K from '../lib/f97_kit.mjs';
import * as B from '../lib/f97_b2.mjs';
import { clipShot, openFn, cont } from './clips97.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, drift, big, caps, T, halo, GOLD, STEEL, CH, NIGHT, INK, PAPER, SHEET } = K;
const C3 = CH[3];
const GROUND = { glow: [960, 470, 1150, .45], col: mixHex(P.blue0, C3.col, .18), stars: 60, seed: 12 };   // = chapterCard(3)'s own ground
const [CBX, CBY, CBW, CBH] = K.CARD.band;
const SG3 = { x: CBX + CBW * .115, y: CBY + CBH * .5 - .1 * CBH * .7, r: .17 * CBH * .7 };   // the card sign's disc = c05's last frame
const backOut = (u) => { u = clamp(u); const c = 1.4; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
const CFR = [B.CF[0], B.CF[1], B.CF[2], B.CF[2] * 9 / 16];

// ---------------------------------------------------------------- S1 / S3: the card, the company blocks, the tool, the balance
const FZ = [960, 600];   // the camera's zoom centre on the company picture
const camZ = (t, s) => 1 + .03 * sineIO(span(t, s.r('3.01') + 2.2, s.r('3.02') + 7.5)) + .03 * sineIO(span(t, s.r('3.03') + .4, s.r('3.06') + 1.4));
const TL = (s) => { const r1 = s.r('3.01'); return { r1, lift: r1 + .86, sink0: r1 + .85, sink1: r1 + 2.25, land: r1 + 2.6, bl: r1 + 1.85, br: r1 + 1.98 }; };   // the blocks rise once the band is under the floor
function discCo(t, s) {   // [x, y, r] of the disc (world = screen while the camera is 1)
  const k = TL(s), D = B.CO.disc, P0 = [SG3.x, SG3.y + drift(t, 3, 3)];
  if (t < k.lift) return [P0[0], P0[1], SG3.r];
  if (t < k.land) { const e = sineIO(span(t, k.lift, k.land)), q = 1 - e, C = [640, 236];
    return [q * q * P0[0] + 2 * q * e * C[0] + e * e * D[0], q * q * P0[1] + 2 * q * e * C[1] + e * e * D[1], lerp(SG3.r, D[2], e)]; }
  const tP = s.w('Incentives') - .2, lift = sineIO(span(t, tP, tP + .65)), land = 5 * Math.sin(Math.PI * span(t, k.land, k.land + .45)) * (1 - span(t, k.land, k.land + .45));
  return [D[0], lerp(D[1] + land, B.CO.piv[1], lift) + 2 * Math.sin(t * 1.1) * (1 - lift), D[2]];
}
// the handle: { phi, L } (phi 0 = hanging down, + = toward the worker on the right)
function handle(t, s) {
  const tT = s.w('tools that'), ti = s.w('Incentives'), tW = s.w('Which way'), tA = s.w('And a say');
  let L = 300 * expoOut(span(t, tT - .05, tT + .6)) + 100 * sineIO(span(t, tW, tW + .8)), phi = -2.0;
  const beta = tilt(t, s);
  phi = lerp(phi, beta, sineIO(span(t, ti - .2, ti + .5)));
  const tau = t - (tW + .12), swing = tau > 0 ? -1.4 * Math.exp(-.42 * tau) * Math.sin(2 * Math.PI / 1.55 * tau) * smooth(span(tau, 0, .35)) : 0;
  phi += swing;
  const c = sineIO(span(t, tA + .05, tA + .5)); phi = lerp(phi, 0, c);                    // your hand catches it
  const pu = backOut(span(t, tA + .5, tA + 1.12)); phi = lerp(phi, 1.04, pu);             // … and sets it toward the worker
  L += 90 * sineIO(span(t, tA + .55, tA + 1.2));                                          // (it reaches the worker's hand)
  return { phi, L };
}
function tilt(t, s) {   // the balance: + = the money side (left) lower
  const ti = s.w('Incentives'), tW = s.w('Which way'), u = span(t, ti + .7, ti + 1.35);
  const sp = u <= 0 ? 0 : 1 - Math.exp(-5 * u) * Math.cos(7 * u);
  return .096 * sp * (1 - sineIO(span(t, tW, tW + .5)));
}
function drawCompany(ctx, t, s) {
  const k = TL(s), mr = s.T.MR(2), z = camZ(t, s), CO = B.CO;
  const tb = s.w('build A.I.'), tbuy = s.w('buy it'), tT = s.w('tools that');
  K.ground(ctx, t, GROUND);
  // the chapter card (sinks into the floor line)
  const sk = sineIO(span(t, k.sink0, k.sink1));   // 1.4 s, soft: a quartIO whip here lurched (smooth.py 13–23)
  if (sk < 1) { ctx.save(); ctx.translate(0, 560 * sk); K.chapterCard(ctx, t, 3, { u: 1, text: span(t, mr + .05, mr + .85), sign: lerp(.42, 1, span(t, mr + .15, mr + 1.2)), strip: 1, ground: false }); ctx.restore(); }
  ctx.save(); B.zoomAt(ctx, z, FZ[0], FZ[1]);
  B.coFloor(ctx, t, { ground: GROUND, line: span(t, k.sink0 + .35, k.sink0 + .95) });
  // after 3.02: the worker (walks in, stands; raises a hand when the handle comes to him)
  const tWk = s.w('has studied'), x0 = CO.wk[0] + 6 * CO.wk[2] * .335, wk = sineIO(span(t, tWk, tWk + 2.1)) * .25 + span(t, tWk, tWk + 2.1) * .75, wx = lerp(x0, CO.wk[0], wk);
  const tA = s.w('And a say'), reach = sineIO(span(t, tA + .75, tA + 1.25));
  if (t > tWk) K.person(ctx, wx, CO.gy, CO.wk[2], wk < 1 ? { pose: 'walk', walk: K.walkPhase(x0 - wx, CO.wk[2]), dir: -1, look: .1, light: 1 }
    : { pose: 'stand', dir: -1, look: .12 + .25 * reach, light: 1, armR: [lerp(.2, 2.12, reach), lerp(.1, 2.36, reach)] });
  // the blocks
  B.coBlock(ctx, CO.bl, t, { u: span(t, k.bl, k.bl + .78), label: 'BUILD A.I.', lu: span(t, tb - .12, tb + .4), seed: 5, inner: 1 });
  B.coBlock(ctx, CO.br, t, { u: span(t, k.br, k.br + .78), label: 'BUY A.I.', lu: span(t, tbuy - .12, tbuy + .4), seed: 8, inner: -1 });
  // the device: post, handle, balance, disc
  const [dx, dy, dr] = discCo(t, s), h = handle(t, s), ti = s.w('Incentives'), tW = s.w('Which way');
  const tP = ti - .2; if (t > tP - .45) B.post(ctx, CO.piv[0], t < tP ? lerp(CO.gy + 4, dy + 30, sineIO(span(t, tP - .45, tP))) : dy, t);
  if (t > tT - .1) B.tool(ctx, dx, dy, h.phi, h.L, t);
  const half = B.CO.beam * expoOut(span(t, ti + .15, ti + .6)) * (1 - sineIO(span(t, tW + .2, tW + .6))), drop = span(t, ti + .35, ti + .8) * (1 - span(t, tW, tW + .35));
  B.balance(ctx, t, { x: dx, y: dy, half, beta: tilt(t, s), drop });
  K.machine(ctx, dx, dy, dr, t, { think: .5 });
  // your hand (3.06): catches the swinging grip and sets it toward the worker, then lets go
  const g = [dx + Math.sin(h.phi) * h.L, dy + Math.cos(h.phi) * h.L], hin = sineIO(span(t, tA - .1, tA + .45)), hout = sineIO(span(t, tA + 1.3, tA + 1.9));
  if (hin > 0 && hout < 1) { const off = [-40, 76], far = [1060, 1260], wx2 = lerp(far[0], g[0] + off[0], hin) + (far[0] - g[0]) * hout * .5, wy2 = lerp(far[1], g[1] + off[1], hin) + 560 * hout;
    K.sleeveHand(ctx, wx2, wy2, Math.atan2(g[1] - wy2, g[0] - wx2), 50, t, { pose: 'hold', curl: .6 * hin * (1 - hout), light: .8 }); }
  ctx.restore();
  // the disc in the card (screen space, before the blocks catch it: the camera is still 1 there)
  return { z };
}
function drawS1(ctx, t, s) {
  const { z } = drawCompany(ctx, t, s);
  const tD = s.w('Daron'), tF = s.r('3.02') + 6.85, tm = s.w('malice'), ti = s.w('Incentives'), tW = s.w('Which way'), tQ = s.w('who has a'), tA = s.w('And a say');
  K.lowerThird(ctx, 'Daron Acemoglu', 'MIT · Nobel Prize in Economics 2024', span(t, tD - .12, tD + .7) * (1 - span(t, tF - .3, tF + .3)));
  // the 16:9 frame round the blocks (C1 opens out of it and lands back in it); the picture round it dims
  const fr = span(t, tF, tF + .9) * (1 - span(t, s.r('3.03') + .35, s.r('3.03') + 1.0)), dim = smooth(span(t, tF + .3, tF + 1.0)) * (1 - smooth(span(t, s.r('3.03') + .3, s.r('3.03') + 1.0)));
  if (dim > 0) { ctx.save(); ctx.fillStyle = rgba(P.night0, .4 * dim); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.roundRect(...CFR, 10); ctx.fill('evenodd'); ctx.restore(); }
  if (fr > 0) { const [x, y, w, h] = CFR, per = 2 * (w + h); ctx.save(); ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.setLineDash([per * sineIO(fr), per]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.stroke(); ctx.restore(); }
  // 3.03 NOT MALICE · 3.04 INCENTIVES (the same place) · 3.05 the two directions · Who has a say? · 3.06 A say can be won.
  caps(ctx, 'NOT MALICE', 960, 214, span(t, tm - .12, tm + .35) * (1 - span(t, ti - .3, ti - .05)), { size: 46, col: P.cream, align: 'center', spacing: .22 });
  caps(ctx, 'INCENTIVES', 960, 214, span(t, ti - .05, ti + .4) * (1 - span(t, tW - .1, tW + .25)), { size: 46, col: P.cream, align: 'center', spacing: .22 });
  const lab = (s1, x, u0) => { const p = B.zp([x, 262], z, FZ[0], FZ[1]); caps(ctx, s1, p[0], p[1], span(t, u0, u0 + .5), { size: 26, col: C3.col, align: 'center', spacing: .18 }); };
  if (t > tW) { lab('INSTEAD OF THE WORKER', 600, tW + .2); lab('TOWARD THE WORKER', 1320, tW + .4); }
  K.question(ctx, 'Who has a say?', 960, 168, 70, span(t, tQ - .05, tQ + .9) * (1 - span(t, tA - .35, tA - .05)), { warm: 'say' });
  K.question(ctx, 'A say can be won.', 960, 168, 70, span(t, s.w('say can') - .05, s.w('say can') + .9), { warm: 'won' });
}
const buyRect = (t, s) => B.zr(B.CO.br, camZ(t, s), FZ[0], FZ[1]);

// ---------------------------------------------------------------- S4 HYMER: the hall, the agreement, the quote
const camH = (t, s) => 1 + .045 * sineIO(span(t, s.a - .8, s.r('3.10') + 4));
const QUOTE = { x: 172, y: 438, size: 60, w: 640 };
const QRECT = [110, 350, 1060, 300], DDX = 230;   // the card holds the whole name line; the agreement steps aside by DDX
function drawS4(ctx, t, s) {
  const tWc = s.w('works council'), tS = s.w('signed'), t8 = s.r('3.08'), t9 = s.r('3.09'), tQ = s.r('3.10'), z = camH(t, s);
  ctx.save(); B.zoomAt(ctx, z, 620, 470); B.hymerHall(ctx, t, { t0: s.a }); ctx.restore();
  const du = span(t, tWc - .1, tWc + .8), q = smooth(span(t, tQ - .15, tQ + .7));
  ctx.fillStyle = rgba(P.night0, .28 * smooth(du) + .3 * q); ctx.fillRect(0, 0, W, H);
  B.agreementDoc(ctx, t, { u: du, sig: [span(t, tS - .05, tS + .55), span(t, tS + .35, tS + .95)], l1: span(t, t8 - .05, t8 + .85), l2: span(t, t9 - .05, t9 + .95), dx: DDX * q, veil: .5 * q });
  // 3.10 the quote: the words rise as they are said
  if (t > tQ - .2) {
    const ws = ['You', "don't", 'get', 'an', 'agreement', 'like', 'that', 'by', 'smiling.”'], t0 = s.w("you don't get");
    const idx = s.T.words.findIndex((w) => Math.abs(w.s - t0) < 1e-3), words = ws.map((w, i) => [w, s.T.words[idx + i].s, w === 'smiling.”' ? .9 : 0]);
    const cu = span(t, tQ - .15, tQ + .75), ce = quartIO(cu), cx = lerp(B.DOC[0] + DDX * q, QRECT[0], ce), cw = lerp(120, QRECT[2], ce);
    if (cu > 0) { ctx.save(); ctx.fillStyle = rgba(P.night0, .5 * cu); ctx.beginPath(); ctx.roundRect(cx + 12, QRECT[1] + 16, cw, QRECT[3], 14); ctx.fill();
      ctx.fillStyle = rgba('#0d1645', .94 * clamp(cu * 3)); ctx.beginPath(); ctx.roundRect(cx, QRECT[1], cw, QRECT[3], 14); ctx.fill();
      ctx.strokeStyle = rgba(C3.col, .45 * cu); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    K.quoteCard(ctx, t, { ...QUOTE, u: span(t, tQ + .55, tQ + 1.05), words, who: 'JANUSZ EICHENDORFF · CHAIR, GROUP WORKS COUNCIL, HYMER (2025)', src: 'MAGAZIN MITBESTIMMUNG 05/2025 · TRANSLATED FROM GERMAN' });
  }
}

// ---------------------------------------------------------------- S5 THE PORT: sign, pay bar; 3.14 the port pulls back into a 16:9 frame
const PF = [600, 196, 720], PFR = [PF[0], PF[1], PF[2], PF[2] * 9 / 16];
const camP = (t, s) => 1 + .035 * sineIO(span(t, s.a + .5, s.r('3.14')));
const pullP = (t, s) => sineIO(span(t, s.r('3.14') - .1, s.r('3.14') + 1.7));
function portWorld(ctx, t, s) {
  const z = camP(t, s), tN = s.r('3.12'), t62 = s.w('sixty-two'), tU = s.w("union's count"), tO = s.w('over the contract');
  ctx.save(); B.zoomAt(ctx, z, 960, 430);
  B.portScene(ctx, t, {});
  B.craneSign(ctx, t, span(t, tN - .08, tN + .75));
  B.payBar(ctx, t, { line: span(t, tU - .2, tU + .35), u: span(t, t62 - .1, t62 + 1.0), lab: span(t, tU - .05, tU + .45), lab2: span(t, tO - .1, tO + .4) });
  ctx.restore();
}
function drawS5(ctx, t, s) {
  const p = pullP(t, s), t62 = s.w('sixty-two'), tD = s.w('Duncan');
  if (p <= 0) portWorld(ctx, t, s);
  else {
    K.ground(ctx, t, { glow: [960, 420, 1000, .45], col: mixHex(P.blue0, C3.col, .12), stars: 40, seed: 31 });
    const r = K.lerpRect([0, 0, W, H], PFR, p);
    ctx.save(); ctx.fillStyle = rgba(P.night0, .45 * p); ctx.beginPath(); ctx.roundRect(r[0] + 12, r[1] + 16, r[2], r[3], 10 * p); ctx.fill(); ctx.restore();
    B.inRect(ctx, r, (c) => portWorld(c, t, s), 10 * p);
    ctx.save(); ctx.strokeStyle = rgba(P.cream, .85 * p); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], 10 * p); ctx.stroke(); ctx.restore();
  }
  K.source(ctx, 'REUTERS / GCAPTAIN · 26 FEB 2025 · ILA–USMX CONTRACT, RATIFIED 25 FEB 2025 · BASE WAGE PER HOUR', span(t, t62 - .1, t62 + .5) * (1 - span(t, tD - .6, tD - .2)));
  K.lowerThird(ctx, 'Duncan Crabtree-Ireland', 'Chief negotiator, SAG-AFTRA', span(t, tD - .05, tD + .75) * (1 - span(t, s.T.clip('C6').start - .9, s.T.clip('C6').start - .4)));
}
const boxS = (t, s) => B.zr(B.PORT_BOX, camP(t, s), 960, 430);   // the container the quote lands in (through S5's camera)

// ---------------------------------------------------------------- S7 THE AGREEMENT FRAME: the disc enters only through the signed frame
function discF(t, s) {   // [x, y, r, inside]
  const t0 = s.w('third deal'), tN = s.w('no A.I. at'), tWk = s.w('who work there'), [ax, ay, aw, ah] = B.AFR, scr = [ax + aw * B.ROOM_SCR[0], ay + ah * B.ROOM_SCR[1]];
  const yC = ay + ah * .52, xKnock = ax - 18 - 46;
  let x = lerp(-140, xKnock - 6, expoOut(span(t, t0 + .1, tN + .15))), y = yC + drift(t, 4, 6), r = 46;
  const kn = span(t, tN + .1, tN + .55); x -= 44 * Math.sin(Math.PI * kn) * (1 - kn * .3) + 30 * smooth(kn);
  const e = sineIO(span(t, tWk - .05, tWk + .85));
  if (e > 0) { x = lerp(x, scr[0], e); y = lerp(y, scr[1], e) - 60 * Math.sin(Math.PI * e); r = lerp(46, 15, expoIn(e) * .5 + e * .5); }
  return [x, y, r, x > ax + 10];
}
function drawS7(ctx, t, s) {
  const tN = s.w('no A.I. at'), tAg = s.w('without an agreement'), tP = s.w('with the people'), tWk = s.w('who work there'), [ax, ay, aw, ah] = B.AFR;
  const z = 1 + .03 * sineIO(span(t, s.a - 1, s.r('3.16')));
  K.ground(ctx, t, { glow: [960, 420, 1000, .5], col: mixHex(P.blue0, C3.col, .2), stars: 50, seed: 27 });
  ctx.save(); B.zoomAt(ctx, z, 960, 420);
  const [dx, dy, dr, inside] = discF(t, s), lit = span(t, tWk + .6, tWk + 1.0);
  ctx.save(); ctx.beginPath(); ctx.roundRect(ax, ay, aw, ah, 6); ctx.clip(); B.workRoom(ctx, t, B.AFR, { lit }); if (inside) K.machine(ctx, dx, dy, dr, t, { think: .4 }); ctx.restore();
  B.agreementFrame(ctx, t, { sig: [span(t, tAg + .3, tAg + .9), span(t, tP - .05, tP + .55)], open: span(t, tP + .45, tP + .85), knock: Math.sin(Math.PI * span(t, tN + .05, tN + .45)) });
  if (!inside) K.machine(ctx, dx, dy, dr, t, { think: .4 });
  ctx.restore();
  caps(ctx, 'NO A.I. WITHOUT AN AGREEMENT', 960, 770, span(t, tAg - .1, tAg + .45), { size: 36, col: P.cream, align: 'center', spacing: .2 });
}
const frameS = (t, s) => B.zr(B.AF_OUT, 1 + .03 * sineIO(span(t, s.a - 1, s.r('3.16'))), 960, 420);

// ---------------------------------------------------------------- S8 the timesheet: line 3 fills (c07 continues the same picture)
function drawS8(ctx, t, s) { B.sheet34(ctx, t, s.T, s.R); }

export default async function c06(Tm, R) {
  const S1 = { id: '3.01', pre: R['3.01'] - Tm.MR(2), out: { k: 'fn', lead: .45, dur: .9, fn: openFn(B.CF) }, draw: drawS1 };
  const C1 = clipShot(Tm, R, 'C1', '3.03', { into: B.CF });
  const S3 = cont(S1, '3.03', R, Tm, { pre: 0, out: { k: 'portal', lead: .8, dur: 2.2, ease: K.trapEase(.24), zlin: .45, dimA: .8, fadeFrom: .05, fadeTo: .4, radius: 8, win: (t, h) => buyRect(t, h) } });
  const S4 = { id: '3.07', out: { k: 'fn', lead: .45, dur: 1.35, fn: K.shrinkFn(QRECT, (t) => boxS(t, S5.h), { fadeFrom: .55, fadeTo: .95, radius: 14 }) }, draw: drawS4 };
  const S5 = { id: '3.11', out: { k: 'fn', lead: .45, dur: .9, fn: openFn(PF) }, draw: drawS5 };
  const C6 = clipShot(Tm, R, 'C6', '3.15', { into: B.AF });
  const S7 = { id: '3.15', out: { k: 'fn', lead: .45, dur: 1.75, fn: B.liftFn((t) => frameS(t, S7.h), (t) => B.sheetSignRect(t, R, 3), { ease: (u) => quartIO(clamp(u / .8)), aspect: true, arc: 40, radius: 16, bg: .5, reveal: true, ring: SHEET.halo, fadeFrom: .8, fadeTo: 1 }) }, draw: drawS7 };
  const S8 = { id: '3.16', out: { k: 'cut' }, draw: drawS8 };
  return [S1, C1, S3, S4, S5, C6, S7, S8];
}
