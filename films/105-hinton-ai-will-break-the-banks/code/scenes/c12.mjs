// Film 105 · c12 CLOSE (S.01–END): the verdict, your part, the lawmakers' part, the leitbild, subscribe, the course, the last picture.
// S501 'S.01' the clip K2 shrinks into a frame: the first picture of the film again (bank, golden crack, HINTON: AI WILL BREAK THE BANKS):
//      Is he right about the banks? · S.02 a stamp on the thesis: FORECAST · A.I. WILL BREAK THEM · still a forecast · S.03 the crack
//      glows, a tick: The danger is real · BANK OF ENGLAND · FEDERAL RESERVE · BANK OF GHANA · CENTRAL BANKS SAY SO    carrier: SLIDE →
// S504 'S.04' the street with the three banks, a coin stack before each door: His three banks? · S.05 a tick, a dashed limit line over
//      each stack: A SOUND HABIT · with limits                               carrier: SLIDE →
// S506 'S.06' the night room, you with the phone by the window, a list: Your part · S.07 ☑ CHECK YOUR INSURANCE LIMIT · S.08 ☑ KEEP AN
//      ACCOUNT AT A SECOND BANK · S.09 ☑ REPORT A STRANGE PAYMENT FAST     carrier: PORTAL into the window →
// S510 'S.10' a parliament dome at night: ASK YOUR LAWMAKERS · the part no saver · can do alone · S.11 PROTECTION FOR INSIDERS WHO SPEAK ·
//      S.12 EXAMINERS INSIDE THE LABS · S.13 A DIRECT LINE THAT ACTUALLY EXISTS (its dashed line turns solid gold)
//                                                                            carrier: IRIS out of the dome's lantern →
// S514 'S.14' LEITBILD anchor 3: your coin splits in three, a ring round you: SPLITTING YOUR SAVINGS · protects · you · S.15 (wow) people
//      walk up and stand with you, the crack fills with a gold seam: ONLY ALL OF US · can protect · the bank · S.16 a gold light rises out
//      of the seam into the sky and becomes the channel's ring: THE GOOD TAKEOFF · goes well for everybody · NOT ONLY FOR THE SAVERS WHO
//      SAW IT COMING · S.17 Want that too? · S.18 click: SUBSCRIBED          carrier: IRIS out of the ring →
// S519 'S.19' three frames of one picture: SKETCH → FLAT → FINAL: How films like this are made · S.20 a badge: SOON · S.21 a pin drops on
//      a comment card: PINNED COMMENT · Waitlist                             carrier: SLIDE →
// S522 'S.22' the bank's computer of H.10 again, your row lights: SOMEWHERE ON A BANK'S COMPUTER · a number · with your name
//                                                                            carrier: PULL: the computer shrinks into the bank of the leitbild →
// S523 'S.23' LEITBILD anchor 4: the bank with the gold seam, the people on the steps, a slow pull back: IT IS WORTH · guarding · together ·
//      END the last picture, calm, 15 s, no text: the left two thirds stay free for the end cards
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { room } from './c02.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, big, caps, capsW, GOLD, CYAN, STEEL, INK, STONE, env, prng } = K;

// the leitbild (or any plate-space drawing) inside a frame [x, y, w, h] of the screen
function inFrame(ctx, fr, draw, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.roundRect(fr[0], fr[1], fr[2], fr[3], o.r ?? 10); ctx.clip();
  ctx.translate(fr[0], fr[1]); ctx.scale(fr[2] / W, fr[3] / H); draw(ctx); ctx.restore();
  ctx.strokeStyle = rgba(o.edge || GOLD.lit, o.ea ?? .55); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(fr[0], fr[1], fr[2], fr[3], o.r ?? 10); ctx.stroke();
}
// the leitbild drawn as a pencil sketch (frame 1 of S519): outlines only, slightly wobbly, revealed left → right with u
function sketch(ctx, t, u) {
  ctx.fillStyle = '#0c1440'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = rgba('#9db0e8', .12); ctx.lineWidth = 2; for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * u, H); ctx.clip();
  const r = prng(519), ln = (x0, y0, x1, y1) => { for (let k = 0; k < 2; k++) { const j = () => (r() - .5) * 5; ctx.beginPath(); ctx.moveTo(x0 + j(), y0 + j()); ctx.lineTo(x1 + j(), y1 + j()); ctx.stroke(); } };
  const box = (x, y, w, h) => { ln(x, y, x + w, y); ln(x + w, y, x + w, y + h); ln(x + w, y + h, x, y + h); ln(x, y + h, x, y); };
  ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 3; ctx.lineCap = 'round';
  const [cx, yb, w] = K.LEIT.temple, g = K.templeGeo(cx, yb, w, { tall: .5 });
  for (let i = 0; i < 3; i++) { const ww = w * (1.02 - i * .045), y = yb - (i + 1) * w * .024; box(cx - ww / 2, y, ww, w * .024); }
  for (let i = 0; i < 6; i++) { const x = cx - w * .42 + i * (w * .84 - w * .072) / 5; box(x, g.yC, w * .072, g.yS - g.yC); }
  box(cx - w * .48, g.yE, w * .96, g.yC - g.yE); ln(cx - w * .5, g.yE, cx, g.yP); ln(cx, g.yP, cx + w * .5, g.yE); ln(cx - w * .5, g.yE, cx + w * .5, g.yE);
  ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 4; for (let i = 1; i < K.LEIT.crack.length; i++) ln(...K.LEIT.crack[i - 1], ...K.LEIT.crack[i]);
  ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 3; ln(0, 958, W, 958);
  const [px, py, ph] = K.LEIT.you; ctx.beginPath(); ctx.arc(px, py - ph * .86, ph * .1, 0, 7); ctx.stroke(); ln(px, py - ph * .76, px, py - ph * .38); ln(px, py - ph * .38, px - ph * .12, py); ln(px, py - ph * .38, px + ph * .12, py); ln(px, py - ph * .62, px - ph * .16, py - ph * .45); ln(px, py - ph * .62, px + ph * .16, py - ph * .45);
  for (let i = 0; i < 9; i++) { const x = 60 + r() * 1100, y = 40 + r() * 500; ln(x - 8, y, x + 8, y); ln(x, y - 8, x, y + 8); }
  for (let x = 30; x < 900; x += 70 + r() * 50) { const h = 120 + r() * 200; box(x, 958 - h, 50 + r() * 40, h); }
  ctx.restore();
}
// the leitbild in flat colour (frame 2 of S519): no grain, no light, no texture
function flat(ctx, t) {
  ctx.fillStyle = '#0b1650'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#16297a'; ctx.fillRect(0, 640, W, 320);
  const r = prng(7); for (let x = -20; x < 980; x += 38 + r() * 40) { const h = 90 + r() * 230, w = 40 + r() * 60; ctx.fillStyle = '#0a1238'; ctx.fillRect(x, 980 - h, w, h); }
  ctx.fillStyle = '#121c52'; ctx.fillRect(0, 958, W, H - 958);
  K.temple(ctx, K.LEIT.temple[0], K.LEIT.temple[1], K.LEIT.temple[2], { crack: 1, lit: .45, glow: 0, tall: .5, seed: 3, crackPts: K.LEIT.crack });
  K.du(ctx, K.LEIT.you[0], K.LEIT.you[1], K.LEIT.you[2], { pose: 'look', view: 'back', look: .5, light: 0, back: 0 });
}
const pushPin = (ctx, x, y, s, a = 1) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(STEEL.lit, .9); ctx.lineWidth = s * .12; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + s * 1.1); ctx.stroke();
  K.halo(ctx, x, y, s * 2, .5, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, y, s * .55, 0, 7); ctx.fill(); ctx.fillStyle = GOLD.shade; ctx.beginPath(); ctx.arc(x + s * .15, y + s * .15, s * .2, 0, 7); ctx.fill(); ctx.restore(); };

export default async function c12(Tm, R) {
  // ================================================================ S501 IS HE RIGHT? · FORECAST · THE DANGER IS REAL
  const F1 = [110, 240, 880, 495];   // = the frame the clip K2 shrinks into (scenes/clips105.mjs)
  const S501 = { id: 'S.01', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r1 = s.r('S.01'), r2 = s.r('S.02'), r3 = s.r('S.03');
      const tFc = s.w('forecast', 0, r2 + 2.1), tReal = s.w('real', 0, r3 + 1.4), tCB = s.w('central banks', 0, r3 + 2.2), tThem = s.w('themselves', 0, r3 + 3.4);
      K.ground(ctx, t, { glow: [560, 480, 1000, .4], stars: 50, seed: 501 });
      inFrame(ctx, F1, (c) => {
        K.leitbild(c, t, { cam: { z: 1.02, fx: 1440, fy: 540 }, breath: 1 + 2.4 * span(t, tReal - .4, tReal + .5) });
        caps(c, 'HINTON:', 112, 330, 1, { size: 46, col: GOLD.lit, spacing: .24 });
        big(c, 'AI WILL BREAK', 104, 476, 124, 1); big(c, [['THE BANKS', .9]], 104, 618, 124, 1);
      }, { r: 12 });
      const st = span(t, tFc - .25, tFc + .2); if (st > 0) K.gstamp(ctx, 'FORECAST', F1[0] + F1[2] * .27, F1[1] + F1[3] * .62, st, { size: 58, rot: -.09 });
      const X = 1450, a1 = env(t, r1 - .1, r2 - .1, .4, .3), a2 = env(t, r2 - .1, r3 - .1, .4, .3);
      big(ctx, 'Is he right', X, 430, 92, a1 * span(t, r1 - .1, r1 + .5), { align: 'center' });
      big(ctx, [['about the banks?', .7]], X, 536, 92, a1 * span(t, r1 + .7, r1 + 1.3), { align: 'center' });
      caps(ctx, 'A.I. WILL BREAK THEM', X, 400, a2, { size: 34, col: P.cream, align: 'center', spacing: .22 });
      big(ctx, [['still a forecast', .7]], X, 510, 92, a2 * span(t, tFc - .7, tFc - .1), { align: 'center' });
      if (t > r3 - .2) {
        const ru = span(t, tReal - .35, tReal + .25);
        Q.tick(ctx, 1110, 318, 56, ru); big(ctx, [['The danger is real', .6]], 1168, 340, 72, ru);
        ['BANK OF ENGLAND', 'FEDERAL RESERVE', 'BANK OF GHANA'].forEach((nm, i) => { const k = span(t, tCB - .35 + i * .22, tCB + .15 + i * .22), y = 476 + i * 82;
          if (k > 0) { ctx.save(); ctx.globalAlpha *= k; K.bankIcon(ctx, 1136, y + 12, 66, { lit: .6, glow: .25, t, seed: 60 + i }); ctx.restore(); }
          caps(ctx, nm, 1196, y, k, { size: 30, col: P.cream, spacing: .2 }); });
        caps(ctx, 'CENTRAL BANKS SAY SO', 1110, 748, span(t, tThem - .4, tThem + .2), { size: 32, col: GOLD.lit, spacing: .24 });
      }
    } };

  // ================================================================ S504 HIS THREE BANKS? A SOUND HABIT, WITH LIMITS
  const S504 = { id: 'S.04', pre: .2, out: { k: 'slide', lead: .3, dur: 1.1, dir: 1 },
    draw(ctx, t, s) {
      const r4 = s.r('S.04'), r5 = s.r('S.05'), tThree = s.w('three', 0, r4 + .3), tHab = s.w('habit', 0, r5 + .4), tLim = s.w('limits', 0, r5 + 1.2);
      const cam = { x: K.drift(t, 6, 1), y: K.drift(t, 3, 2), z: 1.02 + .03 * sineIO(span(t, s.a, s.b)), fx: 960, fy: 640 };
      const hb = span(t, tHab - .3, tHab + .3), lm = span(t, tLim - .35, tLim + .35);
      K.street(ctx, t, { cam, banks: [0, 1, 2].map((i) => ({ lit: .4 + .35 * span(t, tThree - .3 + i * .15, tThree + .2 + i * .15), glow: .3 + .35 * hb, door: .35 + .35 * hb })),
        you: { x: 230, y: 905, h: 150, pose: 'stand', look: .3 },
        after(c) { K.BANKS3.forEach(([x], i) => { const k = span(t, tThree - .2 + i * .15, tThree + .3 + i * .15); if (k <= 0) return;
          c.save(); c.globalAlpha *= k; K.halo(c, x, 740, 70, .35 * k, GOLD.base, GOLD.core); Q.coinStack(c, x, 770, 26, 4); c.restore();
          if (lm > 0) { const e = expoOut(lm); c.save(); c.setLineDash([12, 9]); c.strokeStyle = rgba(GOLD.lit, .95 * lm); c.lineWidth = 4; c.beginPath(); c.moveTo(x - 64 * e, 722); c.lineTo(x + 64 * e, 722); c.stroke(); c.restore();
            caps(c, 'LIMIT', x + 74, 730, span(lm, .4, 1), { size: 18, col: GOLD.lit, spacing: .2 }); } }); } });
      big(ctx, 'His three banks?', 960, 250, 104, env(t, r4 - .15, r5 - .05, .4, .3), { align: 'center' });
      const hw = capsW('A SOUND HABIT', 40, .26);
      Q.tick(ctx, 960 - hw / 2 - 46, 156, 44, hb); caps(ctx, 'A SOUND HABIT', 960, 172, hb, { size: 40, col: GOLD.lit, align: 'center', spacing: .26 });
      big(ctx, [['with limits', .6]], 960, 282, 104, lm, { align: 'center' });
    } };

  // ================================================================ S506 YOUR PART: THE CHECKLIST
  const WIN = [1100, 200, 560, 315];   // the window of the room (scenes/c02.mjs)
  const S506 = { id: 'S.06', pre: .1, out: { k: 'portal', lead: .3, dur: 1.2, ease: sineIO, fadeFrom: .05, fadeTo: .45, win: WIN },
    draw(ctx, t, s) {
      const r6 = s.r('S.06'), r7 = s.r('S.07'), r8 = s.r('S.08'), r9 = s.r('S.09');
      const k7 = s.w('limit', 0, r7 + .9), k8 = s.w('bank', 0, r8 + 1.2), k9 = s.w('fast', 0, r9 + 1.5);
      room(ctx, t, { youX: 1000, glow: .7 + .3 * span(t, r6 - .2, r6 + .5) });
      const pu = span(t, s.a, r6 + .3);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= clamp(pu * 2); ctx.translate((1 - expoOut(pu)) * -40, 0); K.panel(ctx, 80, 200, 870, 560, 1, { fill: '#0a1238', fa: .93, edge: GOLD.lit, ea: .35, r: 20 }); ctx.restore(); }
      caps(ctx, 'SO DO', 515, 262, span(t, r6 - .1, r6 + .4), { size: 26, col: INK.sub, align: 'center', spacing: .26 });
      big(ctx, [['Your part', .6]], 515, 358, 96, span(t, r6 + .3, r6 + .9), { align: 'center' });
      [['CHECK YOUR INSURANCE LIMIT', r7, k7], ['KEEP AN ACCOUNT AT A SECOND BANK', r8, k8], ['REPORT A STRANGE PAYMENT FAST', r9, k9]]
        .forEach(([txt, a, b], i) => K.checkRow(ctx, 130, 490 + i * 92, txt, span(t, a - .2, a + .35), span(t, b - .2, b + .3), { size: 28 }));
    } };

  // ================================================================ S510 ASK YOUR LAWMAKERS: THREE THINGS
  const DX = 470, DY = 800, DW = 640, zD = (t, s) => 1 + .05 * sineIO(span(t, s.a, s.b));
  const icon = (ctx, i, x, y, u, solid = 0) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.strokeStyle = GOLD.lit; ctx.fillStyle = GOLD.lit; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    if (i === 0) { ctx.beginPath(); ctx.arc(x - 16, y, 6, 0, 7); ctx.fill(); for (const rr of [13, 23, 33]) { ctx.beginPath(); ctx.arc(x - 16, y, rr, -.65, .65); ctx.stroke(); } }
    else if (i === 1) K.magnifier(ctx, x - 6, y - 6, 15, { col: GOLD.lit });
    else { K.halo(ctx, x, y, 50, .5 * solid, GOLD.base, GOLD.core); ctx.setLineDash(solid > .5 ? [] : [6, 6]); ctx.beginPath(); ctx.moveTo(x - 24, y); ctx.lineTo(x + 24, y); ctx.stroke(); ctx.setLineDash([]);
      for (const dx of [-26, 26]) { ctx.beginPath(); ctx.arc(x + dx, y, 6, 0, 7); ctx.fill(); } }
    ctx.restore(); };
  const S510 = { id: 'S.10', pre: .1, out: { k: 'iris', lead: .3, dur: 1.2, pushA: .6, rim: '#fff2c4', flare: true, c: (t, s) => [DX, 600 + (418 - 600) * zD(t, s), 26] },
    draw(ctx, t, s) {
      const r10 = s.r('S.10'), r11 = s.r('S.11'), r12 = s.r('S.12'), r13 = s.r('S.13');
      const tLaw = s.w('lawmakers', 0, r10 + .8), tSaver = s.w('saver', 0, r10 + 2.3), tAlone = s.w('alone', 0, r10 + 3), tAct = s.w('actually', 0, r13 + 2.2);
      K.ground(ctx, t, { glow: [DX, 560, 820, .45], stars: 90, seed: 510 });
      ctx.save(); K.zoomAt(ctx, zD(t, s), DX, 600);
      K.halo(ctx, DX, 560, 460, .3, '#2a4fb0', '#8fb0ff');
      K.dome(ctx, DX, DY, DW, { a: 1 });
      const wl = span(t, tLaw - .3, tLaw + .6), rw = prng(511);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 8; i++) { const x = DX - DW * .4 + i * DW * .1 + DW * .036, k = span(wl, i * .06, i * .06 + .4) * (.65 + .35 * rw()); ctx.fillStyle = rgba(K.AMBER.lit, .7 * k); ctx.fillRect(x, DY - DW * .165, DW * .042, DW * .09); } ctx.restore();
      K.halo(ctx, DX, DY - DW * .12, 340, .25 * wl, K.AMBER.base, K.AMBER.core);
      K.halo(ctx, DX, 418, 70, .6 + .25 * Math.sin(t * 2.2), GOLD.base, GOLD.core);
      ctx.fillStyle = K.lin(ctx, 0, DY, 0, H, [[0, '#141f5c'], [1, '#070b28']]); ctx.fillRect(-W, DY, W * 3, H);
      ctx.fillStyle = rgba('#8fb0ff', .1); ctx.fillRect(-W, DY, W * 3, 2);
      // you walk up to the parliament
      const wk = sineIO(span(t, s.a, tLaw + 1.6)), yx = lerp(1000, 820, wk), walking = wk > 0 && wk < 1;
      K.du(ctx, yx, 852, 118, { walk: walking ? t * 6 : undefined, pose: walking ? 'walk' : 'look', dir: -1, look: .4, light: 1, back: .5, view: walking ? 'side' : 'back' });
      ctx.restore();
      const X = 1390;
      caps(ctx, 'ASK YOUR LAWMAKERS', X, 190, span(t, tLaw - .35, tLaw + .25), { size: 40, col: GOLD.lit, align: 'center', spacing: .26 });
      big(ctx, 'the part no saver', X, 286, 70, span(t, tSaver - .5, tSaver + .1), { align: 'center' });
      big(ctx, [['can do alone', .7]], X, 362, 70, span(t, tAlone - .45, tAlone + .1), { align: 'center' });
      const rows = [['PROTECTION FOR INSIDERS WHO SPEAK', r11], ['EXAMINERS INSIDE THE LABS', r12], ['A DIRECT LINE THAT ACTUALLY EXISTS', r13]], solid = span(t, tAct - .2, tAct + .4);
      rows.forEach(([txt, a], i) => { const u = span(t, a - .2, a + .35), y = 488 + i * 96; if (u <= 0) return;
        ctx.save(); ctx.translate((1 - expoOut(u)) * 40, 0); icon(ctx, i, 1010, y - 10, u, solid); caps(ctx, txt, 1066, y, clamp(u * 2), { size: 28, col: i === 2 && solid > 0 ? mixHex(P.cream, GOLD.lit, solid) : P.cream, spacing: .14 }); ctx.restore(); });
    } };

  // ================================================================ S514 LEITBILD 3: SPLITTING PROTECTS YOU · ONLY ALL OF US · THE RING · SUBSCRIBE
  const cam5 = (t, s) => ({ z: 1 + .08 * sineIO(span(t, s.a, s.b)), fx: 1400, fy: 780 });
  const RG = [520, 380, 150], toScr = (c, x, y) => [c.fx + (x - c.fx) * c.z, c.fy + (y - c.fy) * c.z];
  const S514 = { id: 'S.14', pre: .2, out: { k: 'iris', lead: .35, dur: 1.2, pushA: .5, rim: GOLD.core, flare: false, c: RG },
    draw(ctx, t, s) {
      const r14 = s.r('S.14'), r15 = s.r('S.15'), r16 = s.r('S.16'), r17 = s.r('S.17'), r18 = s.r('S.18');
      const tProt = s.w('protects', 0, r14 + 1.4), tAll = s.w('all of us', 0, r15 + .3), tPr2 = s.w('protect the bank', 0, r15 + 1.2), tBank = s.w('bank', 0, r15 + 1.7);
      const tGoes = s.w('goes well', 0, r16 + 3.3), tEv = s.w('everybody', 0, r16 + 4.1), tNot = s.w('not only', 0, r16 + 5.2), tSub = s.w('subscribe', 0, r18 + .15);
      const c = cam5(t, s);
      K.leitbild(ctx, t, { cam: c, breath: 1 + .8 * span(t, tPr2 - .3, tBank + .8), coins: span(t, r14 - .2, r14 + 1.2), shield: span(t, tProt - .2, tProt + .8) * (1 - span(t, r15 + .2, r15 + 1.2)),
        people: span(t, tAll - .5, tAll + 2.6), seam: span(t, tPr2 - .35, tBank + 1.3) });
      // S.14 / S.15: the words in the left sky (as in the hook)
      const a1 = env(t, r14 - .15, r15 - .1, .4, .3), a2 = env(t, r15 - .15, r16 - .1, .4, .35);
      caps(ctx, 'SPLITTING YOUR SAVINGS', 112, 330, a1, { size: 40, col: GOLD.lit, spacing: .24 });
      big(ctx, 'protects', 104, 470, 120, a1 * span(t, tProt - .25, tProt + .3)); big(ctx, [['you', .8]], 104, 610, 120, a1 * span(t, tProt + .2, tProt + .7));
      caps(ctx, 'ONLY ALL OF US', 112, 330, a2, { size: 46, col: GOLD.lit, spacing: .24 });
      big(ctx, 'can protect', 104, 470, 120, a2 * span(t, tPr2 - .3, tPr2 + .2)); big(ctx, [['the bank', .9]], 104, 610, 120, a2 * span(t, tBank - .3, tBank + .2));
      // S.16 a light rises out of the seam into the sky and becomes the channel's ring
      const ru = sineIO(span(t, r16 - .1, r16 + 1.3));
      if (ru > 0 && ru < 1) { const [sx, sy] = toScr(c, ...K.LEIT.crack[3]), x = lerp(sx, RG[0], ru), y = lerp(sy, RG[1], ru) - Math.sin(Math.PI * ru) * 120;
        K.halo(ctx, x, y, 90, .9, GOLD.base, GOLD.core); K.ring(ctx, x, y, lerp(12, RG[2], ru * ru), 1, t); }
      const su = span(t, r16 + 1.0, r16 + 2.2), pulse = env(t, r17 - .1, tSub, .3, .2) * (.5 + .5 * Math.sin(t * 9)) + span(t, tSub + .1, tSub + .9), click = span(t, tSub - .05, tSub + .3);
      if (su > 0) { Q.backing(ctx, RG[0], RG[1] + 120, 900, 700, su); Q.subscribeRing(ctx, ...RG, t, { u: su, click, pulse: clamp(pulse) }); }
      const b1 = env(t, tGoes - .3, r17 - .1, .4, .3);
      big(ctx, [['goes well ', 0], ['for everybody', .8]], RG[0], 640, 72, b1, { align: 'center' });
      caps(ctx, 'NOT ONLY FOR THE SAVERS WHO SAW IT COMING', RG[0], 706, b1 * span(t, tNot - .3, tNot + .3), { size: 22, col: INK.sub, align: 'center', spacing: .18 });
      big(ctx, 'Want that too?', RG[0], 640, 80, span(t, r17 - .15, r17 + .3), { align: 'center' });
    } };

  // ================================================================ S519 HOW FILMS LIKE THIS ARE MADE · SOON · WAITLIST
  const FR = [[180, 320, 480, 270], [720, 320, 480, 270], [1260, 320, 480, 270]];
  const S519 = { id: 'S.19', pre: .2, out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r19 = s.r('S.19'), r20 = s.r('S.20'), r21 = s.r('S.21'), tMade = s.w('made', 0, r19 + 1.6), tSoon = s.w('soon', 0, r20 + 1), tPin = s.w('pinned', 0, r21 + 1);
      K.ground(ctx, t, { glow: [960, 470, 1000, .38], stars: 40, seed: 519 });
      FR.forEach((fr, i) => { const u = span(t, r19 - .1 + i * .45, r19 + .5 + i * .45); if (u <= 0) return; const e = expoOut(u);
        ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, (1 - e) * 40);
        inFrame(ctx, fr, (c) => { if (i === 0) sketch(c, t, span(t, r19 - .1, r19 + 1.4)); else if (i === 1) flat(c, t); else K.leitbild(c, t, { cam: { z: 1 }, seam: 0 }); }, { r: 8, edge: i === 2 ? GOLD.lit : STEEL.lit, ea: i === 2 ? .7 : .4 });
        caps(ctx, ['SKETCH', 'FLAT', 'FINAL'][i], fr[0] + fr[2] / 2, fr[1] + fr[3] + 46, 1, { size: 24, col: i === 2 ? GOLD.lit : INK.sub, align: 'center', spacing: .26 });
        ctx.restore();
        if (i > 0) { const ax = fr[0] - 30, k = span(t, r19 + .2 + i * .45, r19 + .6 + i * .45); ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax - 9, fr[1] + 120); ctx.lineTo(ax + 7, fr[1] + 135); ctx.lineTo(ax - 9, fr[1] + 150); ctx.stroke(); ctx.restore(); } });
      big(ctx, [['How films like this are ', 0], ['made', .8]], 960, 190, 76, span(t, r19 - .15, tMade + .1), { align: 'center' });
      caps(ctx, 'I WILL SHARE MY KNOWLEDGE', 960, 262, span(t, r20 - .2, r20 + .3), { size: 26, col: P.cream, align: 'center', spacing: .22 });
      const sn = span(t, tSoon - .25, tSoon + .2); if (sn > 0) K.gstamp(ctx, 'SOON', FR[2][0] + FR[2][2] - 30, FR[2][1] + 4, sn, { size: 44, rot: .08 });
      // S.21 the pinned comment
      const cu = span(t, r21 - .25, r21 + .35), pd = span(t, tPin - .45, tPin), CX = 560, CY = 672, CW = 800, CH = 128;
      if (cu > 0) { ctx.save(); ctx.globalAlpha *= clamp(cu * 2); ctx.translate(0, (1 - expoOut(cu)) * 40);
        K.panel(ctx, CX, CY, CW, CH, 1, { fill: '#0a1238', fa: .95, edge: GOLD.lit, ea: .25 + .45 * pd, r: 16 });
        ctx.fillStyle = mixHex(STONE.base, GOLD.base, .5); ctx.beginPath(); ctx.arc(CX + 66, CY + CH / 2, 30, 0, 7); ctx.fill();
        caps(ctx, 'PINNED COMMENT', CX + 122, CY + 46, span(t, tPin - .2, tPin + .3), { size: 20, col: GOLD.lit, spacing: .22 });
        big(ctx, 'Waitlist', CX + 120, CY + 104, 54, span(cu, .3, 1));
        ctx.fillStyle = rgba(INK.sub, .35); ctx.fillRect(CX + 340, CY + 80, 300, 10); ctx.fillRect(CX + 340, CY + 100, 220, 10);
        ctx.restore();
        if (pd > 0) pushPin(ctx, CX + CW - 40, lerp(CY - 160, CY + 18, expoOut(pd)) - Math.sin(Math.PI * span(t, tPin, tPin + .35)) * 10, 18, clamp(pd * 3)); }
    } };

  // ================================================================ S522 A NUMBER WITH YOUR NAME → S523 LEITBILD 4: WORTH GUARDING TOGETHER · END
  const LG = { x: 1010, y: 160, w: 680, rows: 9, hi: 4 };
  const cam6 = (t) => { const a = R['S.23'] - .2; return { z: 1.22 - .22 * sineIO(span(t, a, a + 7)), fx: 1440, fy: 640 }; };
  const PR = [1310, 560, 288, 162];   // where the computer goes: the bank's heart, on the crack (plate space; ~5× pull, not 12×: the plate stays sharp)
  const pullWin = (t) => { const c = cam6(t), [x, y] = toScr(c, PR[0], PR[1]); return [x, y, PR[2] * c.z, PR[3] * c.z]; };
  const S522 = { id: 'S.22', pre: .2, out: { k: 'pull', lead: .45, dur: 1.35, ease: sineIO, fadeFrom: .55, fadeTo: .95, radius: 10, win: (t) => pullWin(t) },
    draw(ctx, t, s) {
      const r22 = s.r('S.22'), tComp = s.w('computer', 0, r22 + 1), tNum = s.w('number', 0, r22 + 2), tName = s.w('name', 0, r22 + 2.75);
      K.ground(ctx, t, { glow: [1350, 470, 900, .4], stars: 40, seed: 522 });
      ctx.save(); K.zoomAt(ctx, 1 + .04 * sineIO(span(t, s.a, s.b)), 1350, 400);
      K.ledger(ctx, t, { ...LG, u: span(t, s.a, s.a + 1.2), hu: span(t, tName - .35, tName + .35), head: "THE BANK'S COMPUTER" });
      ctx.restore();
      caps(ctx, "SOMEWHERE ON A BANK'S COMPUTER", 120, 330, span(t, r22 - .1, tComp + .3), { size: 30, col: INK.sub, spacing: .2 });
      big(ctx, 'a number', 112, 470, 120, span(t, tNum - .25, tNum + .3));
      big(ctx, [['with your name', .8]], 112, 600, 96, span(t, tName - .45, tName + .15));
    } };
  const S523 = { id: 'S.23', pre: .2,
    draw(ctx, t, s) {
      const r23 = s.r('S.23'), tEnd = s.r('END'), tGu = s.w('guarding', 0, r23 + .6), tTog = s.w('together', 0, r23 + 1);
      K.leitbild(ctx, t, { cam: cam6(t), breath: 1.3 + .3 * Math.sin(t * .6), seam: 1, people: 1 });
      const a = env(t, r23 - .2, tEnd + .3, .4, .7);
      caps(ctx, 'IT IS WORTH', 112, 330, a, { size: 46, col: GOLD.lit, spacing: .24 });
      big(ctx, 'guarding', 104, 476, 124, a * span(t, tGu - .3, tGu + .3)); big(ctx, [['together', .9]], 104, 618, 124, a * span(t, tTog - .3, tTog + .3));
    } };
  return [S501, S504, S506, S510, S514, S519, S522, S523];
}
