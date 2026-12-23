// Film 98 · c01 HOOK (H.01 – 1.12 + clip C1, LEAD; the quality bar for c02–c10, docs/BRIEF-builders.md).
// S1 'H.01' THE LEITBILD (thumbnail A): the golden capsule moon over your town, you on the hill with a small lit box. Title YOUR HEALTH IN 2050,
//    IF WE GET A.I. RIGHT; on "pay" the capsule's light pours over every roof alike.     carrier: PORTAL into the capsule →
// S2 'H.02' THE PRESCRIPTION: we land on the same capsule, printed on a doctor's slip (the camera pulls out of it); the line writes itself
//    · H.03 the camera trucks right: a cyan molecule assembles (A.I. designed it), MONTHS (gold) / NOT YEARS (steel, struck); the molecule
//    turns gold (a medicine)                                                              carrier: IRIS out of the molecule's centre →
// S3 'H.04' THE PHARMACY at evening: you walk to the lit door (gold cross)                carrier: PORTAL into the door →
// S4 'H.05' THE COUNTER: the box slides across to your yellow sleeve · H.06 a till slip prints, empty: NO BILL · H.07 the camera pushes in,
//    a PRICE tag swings onto the box: SETTLED · THE DAY IT WAS DISCOVERED                 carrier: IRIS out of the capsule mark on the box →
// S5 'H.08' THE FORK: a cyan machine disc releases capsules faster and faster; the stream forks: the upper lane to lit houses (WHO CAN PAY),
//    the lower lane, thin, to you. WILL THEY REACH YOU?                                   carrier: the two lanes stay where they are (SLIDE) →
// S6 '1.01' THE WAIT: the same two lanes become a year strip 0–10 years after first launch: the rich box lands at ≈3, the poorest box travels
//    on to ≈8 (1.02), 8 YEARS (1.03), the gap bracket (1.04), stamp NOT A LAW OF NATURE (1.05); the poorest box rises into the sky
//                                                                                         carrier: IRIS out of the rising box →
// S7 '1.06' THE LEITBILD, wider (visit 2, the hook's WOW): A CURE IS A DISCOVERY. · 1.07 the light spreads over every roof, across the river,
//    the camera pulls back: A CURE FOR EVERYONE IS A DECISION.                            carrier: PORTAL into the capsule (it becomes the lamp) →
// S8 '1.08' THE CONTRACT under the lamp: CURES FOUND WITH A.I. · ACCESS FOR EVERYONE, an empty line, stamp STILL OPEN · 1.09 the line warms
//    gold: WE CAN STILL GET IT RIGHT                                                      carrier: SLIDE (the gold line runs on into the bench edge) →
// S9 '1.10' THE LAB BENCH: molecules assemble one after another: DISCOVERY · ALREADY UNDER WAY · 1.11 they gather left, name card DEMIS
//    HASSABIS · CEO, ISOMORPHIC LABS · 1.12 a 16:9 frame draws in                         carrier: the clip OPENS out of the frame (openFn) →
// C1 the clip (Hassabis, full frame, ORIGINAL FOOTAGE tag + lower third, scenes/clips98.mjs). Out: PULL into C01_INTO, a 16:9 rect of c02's
//    first shot (1.13): B1 MUST draw a 16:9 object (a screen / frame) exactly there at the start of 1.13.
// Every time comes from the words of audio/timing.json (s.w / s.we) or the clip slot; no seconds are written here.
import * as K from '../lib/f98_kit.mjs';
import { openFn, clipShot } from './clips98.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, measure, drift, GOLD, CYAN, INK, STEEL, CAPS, CT, PH } = K;

export const C01_INTO = [720, 400, 480];   // [x, y, w] 16:9: where the clip C1 lands in c02's first shot (1.13)

// ---------------------------------------------------------------- shared
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 }
function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
// "land inside an object": at k = 1 the point (gx, gy) sits at the frame centre, scaled Z; at k = 0 the shot is at rest
const landIn = (ctx, k, Z, gx, gy) => { const z = lerp(1, Z, k); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-lerp(W / 2, gx, k), -lerp(H / 2, gy, k)); };
const ease = (t, a, b) => sineIO(span(t, a, b));

export default async function c01(Tm, R) {
  // ================================================================ S1 the leitbild (thumbnail A)
  const cam1 = (t) => ({ x: drift(t, 8, 1) + 30 * ease(t, 0, 7), y: drift(t, 4, 3) - 20 * ease(t, 0, 7), z: 1 + .07 * ease(t, -.5, 7), fx: CT.cap.x, fy: CT.cap.y });
  const capRect = (c, L = CT.cap.L) => { const [x, y, z] = K.viewPt(c, .2, CT.cap.x, CT.cap.y); const w = L * .78 * z; return [x - w / 2, y - w * 9 / 32, w, w * 9 / 16]; };
  const S1 = { id: 'H.01', out: { k: 'portal', lead: .5, dur: 1.2, ease: sineIO, fadeTo: .25, win: (t) => capRect(cam1(t)) },
    draw(ctx, t, s) {
      const tA = s.w('if we get'), tP = s.w('doesn\'t depend'), tPay = s.w('can pay'), out = 1 - span(t, s.b - .75, s.b - .35);
      K.capsuleTown(ctx, t, { cam: cam1(t), lit: .35 + .3 * ease(t, tPay - .2, tPay + 1.2), spread: .15 + .6 * ease(t, tPay - .2, tPay + 1.4), you: { box: 1 } });
      // frame 0 = the thumbnail: no type until the voice starts; then the title rises word by word
      sayLine(ctx, t, [['Your', s.w('Your health')], ['health', s.w('health')], ['in', s.w('in twenty')], ['2050', s.w('twenty fifty')]], 1400, 230, 96, { align: 'center', out });
      caps(ctx, 'IF WE GET A.I. RIGHT', 1400, 300, span(t, tA - .1, tA + .4) * out, { size: 26, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, 'NOT ON WHAT YOU CAN PAY', 1400, 352, span(t, tP, tP + .5) * out, { size: 22, col: P.cream, align: 'center', spacing: .24 });
    } };

  // ================================================================ S2 the prescription → months, not years
  const RX = { x: 330, y: 150, w: 430 }, RXG = [RX.x + RX.w * .5, RX.y + RX.w * 1.3 - RX.w * .18];   // the capsule glyph on the slip
  const MOL = [1560, 430];
  const pan2 = (t, s) => 560 * quartIO(span(t, s.r('H.03') - .25, s.r('H.03') + 1.1)) + 20 * span(t, s.a, s.b);
  const S2 = { id: 'H.02', out: { k: 'iris', lead: .45, dur: 1.05, pushA: .4, c: (t, s) => [MOL[0] - pan2(t, s), MOL[1], 40] },
    draw(ctx, t, s) {
      const land = 1 - quartIO(span(t, s.a - .2, s.a + 1.5)), tRx = s.w('prescribes'), tBn = s.w('brand-new'), tAI = s.r('H.03'), tMo = s.w('months'), tNY = s.w('not years');
      ctx.save(); landIn(ctx, land, 3.4, RXG[0], RXG[1]);
      K.ground(ctx, t, { glow: [700, 380, 1100, .45], col: mixHex(P.blue0, CAPS.deep, .25), stars: 30, seed: 9 });
      ctx.translate(-pan2(t, s), 0);
      ctx.fillStyle = rgba(CAPS.lit, .3); ctx.fillRect(-200, 840, 2600, 2);   // the desk edge, one line through both halves of the pan
      K.prescription(ctx, RX.x, RX.y, RX.w, t, { u: span(t, tRx - .2, tBn + .6), cap: 1, rot: -.04, lines: ['A BRAND-NEW MEDICINE'] });
      // the molecule (A.I. designs it), then it turns into a medicine (gold)
      const mu = span(t, tAI - .1, s.w('design') + .5), gold = span(t, tNY + .3, tNY + 1.1);
      K.molecule(ctx, MOL[0], MOL[1], 190, t, { u: mu, seed: 7, n: 12, col: mixHex(CYAN.body, CAPS.lit, gold) });
      if (mu > 0) caps(ctx, 'DESIGNED WITH A.I.', MOL[0], MOL[1] - 250, span(t, tAI, tAI + .5), { size: 22, col: CYAN.body, align: 'center', spacing: .24 });
      big(ctx, [['MONTHS', .95]], MOL[0], 730, 92, span(t, tMo - .1, tMo + .35), { align: 'center' });
      const ny = span(t, tNY - .05, tNY + .3);
      if (ny > 0) { caps(ctx, 'NOT YEARS', MOL[0], 790, ny, { size: 26, col: STEEL.lit, align: 'center', spacing: .3 }); const w0 = K.capsW('NOT YEARS', 26, .3); ctx.fillStyle = rgba(STEEL.lit, .9); ctx.fillRect(MOL[0] - w0 / 2 - 8, 781, (w0 + 16) * expoOut(span(t, tNY + .25, tNY + .6)), 3); }
      ctx.restore();
    } };

  // ================================================================ S3 the pharmacy
  const cam3 = (t, s) => ({ x: drift(t, 6, 2) + 60 * ease(t, s.a - .6, s.b + 1), y: drift(t, 3, 5), z: 1 + .12 * ease(t, s.a - .6, s.b + 1), fx: PH.door[0] + 75, fy: PH.door[1] + 120 });
  const S3 = { id: 'H.04', out: { k: 'portal', lead: .4, dur: 1.0, ease: sineIO, fadeTo: .3, win: (t, s) => { const c = cam3(t, s), p = K.viewPt(c, 1, PH.door[0], PH.door[1]), q = K.viewPt(c, 1, PH.door[0] + PH.door[2], PH.door[1] + PH.door[3]); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; } },
    draw(ctx, t, s) {
      const k = span(t, s.a - .8, s.b + .4), tA = s.w('that afternoon');
      K.pharmacy(ctx, t, { cam: cam3(t, s), door: .75 + .25 * Math.sin(t * 2.3) ** 2, you: { x: lerp(620, 1080, sineIO(k)), h: 200, walk: t * 5.5 } });
      caps(ctx, 'THAT AFTERNOON', 1400, 200, span(t, tA - .1, tA + .4) * (1 - span(t, s.b - .5, s.b - .2)), { size: 24, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  // ================================================================ S4 the counter: no bill, the price tag
  const BOXW = 150, boxX = (sl) => lerp(820, 1240, quartIO(sl));
  const cam4 = (t, s) => ({ x: drift(t, 5, 1), y: drift(t, 3, 4), z: 1 + .03 * span(t, s.a, s.b) + .3 * quartIO(span(t, s.r('H.07') - .3, s.r('H.07') + 1.0)), fx: 1240, fy: 560 });
  const markAt = (t, s) => { const c = cam4(t, s), p = K.viewPt(c, 1, boxX(1) - BOXW * .22, 642 - BOXW * .62 * .68); return [p[0], p[1], 14 * p[2]]; };
  const S4 = { id: 'H.05', out: { k: 'iris', lead: .5, dur: 1.1, pushA: .5, c: markAt },
    draw(ctx, t, s) {
      const tH = s.w('hands it'), tB = s.w('no bill'), tP = s.r('H.07'), tD = s.w('discovered'), sl = span(t, tH - .15, tH + .75), c = cam4(t, s);
      K.counter(ctx, t, { cam: c, slide: sl, hand: span(t, tH - .5, tH + .3), box: { w: BOXW } });
      // H.06 the till slip prints … and stays empty: NO BILL
      K.view(ctx, c, .9, () => {
        const pu = span(t, tB - .5, tB + .4), hh = 300 * expoOut(pu); if (pu <= 0) return;
        ctx.fillStyle = mixHex(P.night1, '#3a3350', .5); ctx.fillRect(1500, 340, 220, 40);
        ctx.fillStyle = K.lin(ctx, 0, 380, 0, 680, [[0, K.PAPER.lit], [1, K.PAPER.body]]); ctx.fillRect(1525, 380, 170, hh);
        for (let i = 0; i < 5; i++) if (hh > 40 + i * 50) { ctx.fillStyle = rgba(K.PAPER.ink2, .18); ctx.fillRect(1545, 420 + i * 50, 130, 2); }
        K.stamp(ctx, 'NO BILL', 1610, 560, span(t, tB + .1, tB + .5), { col: GOLD.core, size: 34, rot: -.16 });
      });
      // H.07 the price tag swings onto the box
      K.view(ctx, c, 1, () => K.priceTag(ctx, boxX(sl) + BOXW / 2 + 16, 642 - BOXW * .62 - 18, 250, t, { u: span(t, tP + .05, tP + .9), head: 'PRICE', title: 'Settled', lines: [span(t, tD - .2, tD) > 0 ? 'THE DAY IT WAS DISCOVERED' : ''] }));
    } };

  // ================================================================ S5 the fork: faster cures, whose door?
  const LN = { y1: 430, y2: 640, x0: 300, xf: 860 };   // the two lanes (S6 keeps them where they are)
  const path5 = (p, lane) => {   // p 0..1 along: source → fork → lane end
    const xf = LN.xf, xe = 2050; if (p < .3) return [lerp(LN.x0, xf, p / .3), 535];
    const q = (p - .3) / .7, yy = lerp(535, lane ? LN.y2 : LN.y1, sineIO(clamp(q * 2.2))); return [lerp(xf, xe, q), yy];
  };
  const S5 = { id: 'H.08', out: { k: 'slide', lead: .35, dur: .9, dir: -1 },
    draw(ctx, t, s) {
      const tF = s.w('finds cures'), tFa = s.w('faster'), tR = s.w('reach you'), tY = s.w('you,'), tO = s.w('or only'), tPe = s.w('the people');
      K.ground(ctx, t, { glow: [960, 520, 1000, .4], stars: 50, seed: 15 });
      ctx.save(); zoomAt(ctx, 1 + .04 * span(t, s.a, s.b), 960, 540);
      ctx.strokeStyle = rgba(INK.sub, .25); ctx.lineWidth = 2; for (const lane of [0, 1]) { ctx.beginPath(); for (let p = 0; p <= 1; p += .02) { const [x, y] = path5(p, lane); p ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
      // the houses that can pay (upper lane end, lit gold) and you (lower lane end)
      const hu = span(t, tPe - .3, tPe + .5);
      for (let i = 0; i < 5; i++) { const hx = 1500 + i * 70, hh = 90 + (i * 37) % 60; ctx.fillStyle = mixHex(P.night1, P.ind1, .5); ctx.fillRect(hx, LN.y1 - 30 - hh, 60, hh); for (let j = 0; j < 3; j++) { ctx.fillStyle = rgba(CAPS.hot, .25 + .65 * hu * ((i + j) % 3 ? 1 : .4)); ctx.fillRect(hx + 12 + (j % 2) * 22, LN.y1 - 14 - hh + 20 + Math.floor(j / 2) * 34, 14, 18); } }
      caps(ctx, 'WHO CAN PAY', 1660, LN.y1 + 44, hu, { size: 20, col: GOLD.lit, align: 'center', spacing: .24 });
      K.you(ctx, 1640, LN.y2 + 110, 120, { look: -.3 + .1 * Math.sin(t * .6) });
      caps(ctx, 'YOU', 1640, LN.y2 + 150, span(t, tY - .1, tY + .3), { size: 20, col: GOLD.lit, align: 'center', spacing: .3 });
      // the machine disc releases capsules; the rate rises on "faster"; most take the upper lane
      K.machine(ctx, LN.x0 - 80, 535, 84, t);
      const rate = (tt) => 1.4 + 5 * span(tt, tFa - .2, tFa + 1.2), r = K.prng(23);
      let tt = tF - .3, n = 0;
      while (tt < t && n < 90) { const age = t - tt, lane = r() < .78 ? 0 : 1, v = .32 - lane * .12, p = age * v; if (p <= 1) { const [x, y] = path5(p, lane); K.capsule(ctx, x, y, 44, -.2 + .3 * Math.sin(tt * 3), t, { glow: .35, a: clamp(age * 4) * (lane ? .75 : 1) }); } tt += 1 / rate(tt); n++; }
      ctx.restore();
      const out = 1 - span(t, s.b - .5, s.b - .2);
      sayLine(ctx, t, [['Will', s.w('will they')], ['they', s.w('they reach')], ['reach', tR], ['you?', tY, .95]], 960, 170, 78, { align: 'center', out });
      caps(ctx, 'OR ONLY THE PEOPLE WHO CAN PAY?', 960, 236, span(t, tO - .1, tO + .4) * out, { size: 26, col: P.cream, align: 'center', spacing: .22 });
    } };

  // ================================================================ S6 the wait: ≈3 vs ≈8 years
  const X0 = 520, X1 = 1760, XY = (y) => lerp(X0, X1, y / 10);
  const box2At = (t, s) => { const rz = sineIO(span(t, s.b - 1.0, s.b + .6)), xx = XY(8 * sineIO(span(t, s.w('poorest') - .1, s.w('eight.') + .15))); return [xx, lerp(LN.y2, 380, rz), rz]; };
  const S6 = { id: '1.01', out: { k: 'iris', lead: .35, dur: 1.15, pushA: .3, c: (t, s) => { const [x, y] = box2At(t, s); return [x, y - 30, 46]; } },
    draw(ctx, t, s) {
      const tR = s.w('rich countries'), tY = s.w('few years'), tPo = s.w('poorest'), tE8 = s.w('eight.'), tE = s.w('Eight years'), tG = s.w('gap'), tC = s.w('closing'), tL = s.w('law of'), fade = 1 - span(t, s.b - .6, s.b + .4);
      K.ground(ctx, t, { glow: [1100, 540, 1100, .35], stars: 40, seed: 21 });
      ctx.save(); zoomAt(ctx, 1 + .05 * ease(t, s.a, s.b), 1300, 600);
      // axis 0 … 10 years after first launch
      const au = span(t, s.a - .3, s.a + 1.2);
      ctx.save(); ctx.globalAlpha *= fade; ctx.fillStyle = rgba(INK.sub, .6); ctx.fillRect(X0, 770, (X1 - X0) * expoOut(au), 2);
      for (let y = 0; y <= 10; y++) { const k = span(au, y * .06, y * .06 + .3); if (k <= 0) continue; ctx.fillStyle = rgba(INK.sub, .6 * k); ctx.fillRect(XY(y) - 1, 760, 2, 20); K.T(ctx, String(y), XY(y), 812, { size: 24, weight: 600, col: INK.sub, align: 'center', a: k }); }
      caps(ctx, 'YEARS AFTER A MEDICINE\'S FIRST LAUNCH', X0, 850, au, { size: 18, col: INK.sub, spacing: .2 }); ctx.restore();
      // the lanes (the same lines as S5) and their names
      ctx.strokeStyle = rgba(INK.sub, .25); ctx.lineWidth = 2; for (const y of [LN.y1, LN.y2]) { ctx.beginPath(); ctx.moveTo(-40, y); ctx.lineTo(W + 40, y); ctx.stroke(); }
      caps(ctx, 'RICH COUNTRIES', 110, LN.y1 - 26, span(t, tR - .2, tR + .3) * fade, { size: 28, col: P.cream, spacing: .22 });
      caps(ctx, 'POOREST COUNTRIES', 110, LN.y2 - 26, span(t, tPo - .2, tPo + .3) * fade, { size: 28, col: P.cream, spacing: .22 });
      // 1.01 the rich box lands at ≈ 3 (median 2.7)
      const b1 = sineIO(span(t, tR - .1, tY + .3)), x1 = XY(2.7 * b1);
      if (t > tR - .4) K.medicineBox(ctx, x1, LN.y1 + 4, 130, t, { a: clamp((t - tR + .4) * 3) * fade });
      caps(ctx, '≈ 3 YEARS', XY(2.7), LN.y1 - 130, span(t, tY, tY + .4) * fade, { size: 30, col: P.cream, align: 'center', spacing: .2 });
      // 1.02 the poorest box travels on to ≈ 8; 1.03 the 8 years light as one bar
      const [x2, y2, rz] = box2At(t, s), bar = span(t, tE - .1, tE + .6);
      if (bar > 0) { ctx.fillStyle = rgba(GOLD.lit, .85 * fade); ctx.fillRect(XY(0), LN.y2 - 3, (XY(8) - XY(0)) * expoOut(bar), 6); K.halo(ctx, XY(8), LN.y2, 80, .3 * bar * fade, rgba(GOLD.lit, 1), GOLD.core); }
      if (t > tPo - .4) K.medicineBox(ctx, x2, y2 + 4, 130, t, { a: clamp((t - tPo + .4) * 3), glow: rz, rot: .1 * Math.sin(Math.PI * rz) });
      caps(ctx, '≈ 8 YEARS', XY(8), LN.y2 - 130, span(t, tE8, tE8 + .4) * fade * (1 - rz), { size: 30, col: P.cream, align: 'center', spacing: .2 });
      big(ctx, [['8 years', .95]], XY(4), LN.y2 + 100, 96, span(t, tE - .1, tE + .35) * fade * (1 - span(t, tL - .2, tL + .1)), { align: 'center' });
      // 1.04 the gap: a bracket from ≈3 to ≈8, between the lanes
      const g = span(t, tG - .1, tG + .6);
      if (g > 0) { const yb = (LN.y1 + LN.y2) / 2; ctx.save(); ctx.globalAlpha *= fade; ctx.strokeStyle = rgba(STEEL.lit, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(XY(2.7), yb - 14); ctx.lineTo(XY(2.7), yb); ctx.lineTo(lerp(XY(2.7), XY(8), sineIO(g)), yb); if (g > .97) ctx.lineTo(XY(8), yb - 14); ctx.stroke(); ctx.restore();
        caps(ctx, 'THE GAP · NOT CLOSING', (XY(2.7) + XY(8)) / 2, yb + 36, span(t, tC - .2, tC + .3) * fade, { size: 26, col: STEEL.lit, align: 'center', spacing: .22 }); }
      caps(ctx, 'MEDIANS · WOUTERS & KUHA, HEALTH AFFAIRS 2024', X1, 850, au * fade, { size: 15, col: INK.sub, align: 'right', spacing: .16 });
      ctx.restore();
      // 1.05 the stamp on the 8-year bar
      K.stamp(ctx, 'NOT A LAW OF NATURE', XY(4), LN.y2 + 80, span(t, tL - .05, tL + .4), { col: GOLD.core, size: 44, rot: -.07, off: span(t, s.b - 1.0, s.b - .4) });
    } };

  // ================================================================ S7 the leitbild, wider: discovery / decision (WOW)
  const cap7 = { x: 560, y: 320, L: 470, ang: -.58 };
  const cam7 = (t, s) => { const tE = s.w('everyone'); return { x: drift(t, 7, 2) - 40 * ease(t, s.a, s.b), y: drift(t, 4, 6) + 10 * ease(t, tE - .3, tE + 1.8), z: 1.1 - .1 * quartIO(span(t, tE - .3, tE + 1.8)), fx: 960, fy: 520 }; };
  const S7 = { id: '1.06', out: { k: 'portal', lead: .45, dur: 1.15, ease: sineIO, fadeTo: .3, win: (t, s) => { const c = cam7(t, s), [x, y, z] = K.viewPt(c, .2, cap7.x, cap7.y), w = cap7.L * .7 * z; return [x - w / 2, y - w * 9 / 32, w, w * 9 / 16]; } },
    draw(ctx, t, s) {
      const tE = s.w('everyone'), tD = s.w('decision.'), out = 1 - span(t, s.b - .7, s.b - .3), sp = ease(t, tE - .3, tE + 1.6);
      K.capsuleTown(ctx, t, { cam: cam7(t, s), capsule: cap7, lit: .12 + .78 * sp, spread: sp, you: { box: 1 } });
      sayLine(ctx, t, [['A', s.w('A cure is')], ['cure', s.w('cure is')], ['is', s.w('is a discovery')], ['a', s.w('a discovery')], ['discovery.', s.w('discovery.')]], 1330, 200, 72, { align: 'center', out });
      sayLine(ctx, t, [['A', s.w('A cure for')], ['cure', s.w('cure for')], ['for', s.w('for everyone')], ['everyone', tE], ['is', s.w('is a decision')], ['a', s.w('a decision')], ['decision.', tD, .95]], 1330, 292, 72, { align: 'center', out });
    } };

  // ================================================================ S8 the contract: still open
  const S8 = { id: '1.08', out: { k: 'slide', lead: .35, dur: .95, dir: -1 },
    draw(ctx, t, s) {
      const tO = s.w('still open'), tR = s.r('1.09'), tS = s.w('still get'), land = 1 - quartIO(span(t, s.a - .2, s.a + 1.3));
      ctx.save(); landIn(ctx, land, 2.4, 960, 80);
      K.ground(ctx, t, { glow: [960, 120, 900, .5], col: mixHex(P.blue0, CAPS.deep, .45), stars: 0 });
      K.halo(ctx, 960, 60, 260, .55, rgba(CAPS.lit, 1), CAPS.core); K.capsule(ctx, 960, 40, 120, 0, t, { glow: .6 });
      ctx.save(); zoomAt(ctx, 1 + .04 * span(t, s.a, s.b), 960, 500);
      K.doc(ctx, t, { x: 560, y: 190, w: 800, h: 560, u: span(t, s.a - .3, s.a + .5), rot: -.01, head: 'CURES FOUND WITH A.I.', title: 'Access for everyone', lines: ['Who gets them, at what price, how soon:'], size: 30, seed: 3 });
      // the empty line (dashed), then it warms gold from the left (1.09)
      const ly = 600, lx = 620, lw = 680, g = span(t, tR - .1, tR + 1.0);
      ctx.save(); ctx.setLineDash([12, 9]); ctx.strokeStyle = rgba(K.PAPER.ink2, .6); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + lw, ly); ctx.stroke(); ctx.restore();
      if (g > 0) { ctx.fillStyle = GOLD.base; ctx.fillRect(lx, ly - 3, lw * expoOut(g), 6); K.halo(ctx, lx + lw * expoOut(g), ly, 50, .5 * (1 - g * .5), rgba(GOLD.lit, 1), GOLD.core); }
      K.stamp(ctx, 'STILL OPEN', 1180, 690, span(t, tO - .05, tO + .4), { col: STEEL.base, size: 40, rot: -.08, off: span(t, tR + .1, tR + .7) });
      ctx.restore(); ctx.restore();
      caps(ctx, 'WE CAN STILL GET IT RIGHT', 960, 820, span(t, tS - .1, tS + .4) * (1 - span(t, s.b - .45, s.b - .15)), { size: 26, col: GOLD.lit, align: 'center', spacing: .28 });
    } };

  // ================================================================ S9 the lab bench, Hassabis, the frame for C1
  const FR = [1090, 430, 600];   // the 16:9 frame the clip opens out of
  const S9 = { id: '1.10', out: { k: 'fn', lead: .5, dur: 1.05, fn: openFn(FR) },
    draw(ctx, t, s) {
      const tD = s.w('discovery part'), tU = s.w('under way'), tH = s.r('1.11'), tDe = s.w('design new'), tB = s.r('1.12');
      K.ground(ctx, t, { glow: [800, 420, 1000, .4], col: mixHex(P.blue0, CYAN.deep, .3), stars: 30, seed: 31 });
      ctx.save(); zoomAt(ctx, 1.02 + .05 * span(t, s.a, s.b), 1100, 540);
      // the bench: one long gold-lit edge (carried in from the contract's line)
      ctx.fillStyle = K.lin(ctx, 0, 700, 0, H, [[0, mixHex(P.night1, P.ind1, .4)], [1, P.night0]]); ctx.fillRect(-W, 700, W * 3, H);
      ctx.fillStyle = rgba(GOLD.lit, .7); ctx.fillRect(-W, 698, W * 3, 3);
      // molecules assemble one after another, then gather left for the name card
      const gather = quartIO(span(t, tH - .2, tH + 1.2));
      [[420, 0], [860, .6], [1300, 1.2]].forEach(([mx, d], i) => {
        const x = lerp(mx, 260 + i * 250, gather), y = lerp(500, 540 + (i % 2) * 60, gather), r = lerp(150, 105, gather);
        K.molecule(ctx, x, y, r, t, { u: span(t, tD - .2 + d, tD + .9 + d), seed: 11 + i * 4, n: 10 + i });
        ctx.fillStyle = rgba(CYAN.body, .25 * span(t, tD + d, tD + d + .6)); ctx.beginPath(); ctx.ellipse(x, 700, r * .7, 8, 0, 0, 7); ctx.fill();
      });
      ctx.restore();
      caps(ctx, 'DISCOVERY · ALREADY UNDER WAY', 960, 790, span(t, tU - .2, tU + .3) * (1 - span(t, tH - .3, tH + .2)), { size: 26, col: CYAN.body, align: 'center', spacing: .28 });
      // the name card (1.11) and the frame (1.12)
      K.nameCard(ctx, 'Demis Hassabis', 'CEO, ISOMORPHIC LABS', 1090, 290, span(t, tH - .1, tH + .6));
      caps(ctx, 'DESIGNS NEW MEDICINES WITH A.I.', 1092, 382, span(t, tDe - .1, tDe + .4), { size: 20, col: CYAN.body, spacing: .22 });
      const f = span(t, tB - .15, tB + .6); if (f > 0) {
        const [x, y, w] = FR, h = w * 9 / 16, e = expoOut(f);
        ctx.fillStyle = rgba('#05070f', .55 * e); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
        K.halo(ctx, x + w / 2, y + h / 2, w * .5, .25 * e, rgba(P.cream, 1), P.cream);
        ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.setLineDash([2 * (w + h) * e, 1e5]); ctx.roundRect(x, y, w, h, 10); ctx.stroke(); ctx.setLineDash([]);
        caps(ctx, 'ORIGINAL FOOTAGE', x + 18, y + h - 18, span(f, .5, 1), { size: 16, col: GOLD.lit, spacing: .2 });
      }
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8, S9, clipShot(Tm, R, 'C1', '1.13', { into: C01_INTO })];
}
