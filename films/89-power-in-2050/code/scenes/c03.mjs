// Film 89 · c03 ACT 2 (2.01–2.12): two gifts that were never given.
// S201 '2.01' HARD CUT after MID-ROLL 1 (rectangle rhyme: the PENSION sheet of 1.35 = the 1880s sheet, same place, same size) on a heavy
//      desk: THEY DIDN'T · 2.02 the chancellor's silhouette signs, 1889 stamp: PENSION FOR WORKERS · 2.03 the quote card (REPORTEDLY)
//                                                                     carrier: PULL into the 24-hour strip →
// S204 '2.04' THE EIGHT-HOUR DAY: 24 cells, 8 gold · 2.05 1918 · 2.06 soldiers stream home, the square fills, the industrialists'
//      tower trembles · 2.07 the pen signs (15 NOV 1918) · 2.08 the factory roofs stay lit (FACTORIES KEPT)   carrier: PORTAL into the sheet →
// S209 '2.09' two sheets, GIFT crossed on each: WON                    carrier: PULL into the tower foot →
// S210 '2.10' the tower and its ropes: the top needed the many · 2.11 the many fade, the signed sheets stay lit (LAW OUTLIVES PRESSURE)
//                                                                     carrier: PORTAL into the right sheet →
// S212 '2.12' SOCIAL SECURITY · SINCE 1935 · STILL PAYING               carrier: PULL into the half tick (c04)
import * as K from '../lib/f89_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { towerStage, plate, camAt, word, backing } from './world89.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, view, viewPt, GOLD, CYAN, STEEL, NIGHT, INK, caps, lab, big, T, prng, drift } = K;
const WOOD = { lit: '#5a3d2a', base: '#3b2718', deep: '#1c120b' };

// the 1880s room: a heavy desk, the sheet, an inkwell; the chancellor (a long-coated silhouette, no face) signs. SHEET at (cx, cy) w 300.
const SHEET = { x: 900, y: 520, w: 300 };
function oldDesk(ctx, t, o = {}) {
  const c = o.cam;
  K.ground(ctx, t, { glow: [1100, 420, 1000, .3], stars: 0, seed: 21, col: '#5a4a8a' });
  view(ctx, c, .6, () => { // a tall window with night outside, a lamp glow
    ctx.fillStyle = rgba('#0a0f30', .9); ctx.fillRect(1240, 120, 300, 520); ctx.strokeStyle = rgba(WOOD.lit, .8); ctx.lineWidth = 10; ctx.strokeRect(1240, 120, 300, 520); ctx.beginPath(); ctx.moveTo(1390, 120); ctx.lineTo(1390, 640); ctx.moveTo(1240, 380); ctx.lineTo(1540, 380); ctx.stroke();
    K.stars(ctx, 4, 24, t, [1250, 130, 280, 500], .6);
    K.halo(ctx, 520, 360, 380, .45, GOLD.base, GOLD.core); });
  view(ctx, c, 1, () => {
    // the chancellor behind the desk (left of the sheet), leaning over it to sign; the desk hides his legs
    const sg = o.sign ?? 0, lk = sineIO(span(sg, 0, .3));
    K.person(ctx, 640, 800, 560, { dir: 1, lean: .32 * lk, armR: [lerp(.2, 1.55, lk), lerp(.1, 1.0, lk)], armL: [-.2, -.1], look: -.35 * lk, long: true, rim: GOLD.lit, light: 1, back: .25 });
    // desk top (a slab in perspective) and its front
    ctx.fillStyle = K.lin(ctx, 0, 600, 0, 700, [[0, WOOD.lit], [1, WOOD.base]]); ctx.beginPath(); ctx.moveTo(260, 600); ctx.lineTo(1600, 600); ctx.lineTo(1720, 700); ctx.lineTo(140, 700); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.lin(ctx, 0, 700, 0, H, [[0, WOOD.base], [1, WOOD.deep]]); ctx.fillRect(140, 700, 1580, 400);
    ctx.fillStyle = rgba('#000', .25); for (const x of [400, 930, 1460]) ctx.fillRect(x - 160, 760, 320, 120);
    // inkwell + pen
    ctx.fillStyle = '#10121e'; ctx.beginPath(); ctx.roundRect(1180, 590, 60, 34, 6); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1222, 590); ctx.lineTo(1260, 520); ctx.stroke();
    // the sheet
    K.sheet89(ctx, SHEET.x, SHEET.y, t, { w: SHEET.w, h: 380, head: 'GERMAN EMPIRE', title: o.title ?? 'PENSION', titleSize: 34, sub: o.sub, lines: 5, sign: sg, stamp: o.stamp ?? 0, stampText: '1889', stampCol: GOLD.base, rot: -.04, glow: o.glow ?? .3 });
  });
}
// the 1918 square: soldiers streaming home (left → right), a crowd filling the square, the industrialists' small tower on the right
function square1918(ctx, t, o = {}) {
  const c = o.cam;
  K.ground(ctx, t, { glow: [960, 480, 1100, .34], stars: 40, seed: 18 });
  view(ctx, c, .4, () => { // factory roofs (sawtooth), lit windows
    const lit = o.lit ?? .6; for (let i = 0; i < 6; i++) { const x = 120 + i * 300; ctx.fillStyle = NIGHT.c; ctx.beginPath(); ctx.moveTo(x, 640); for (let k = 0; k < 4; k++) { ctx.lineTo(x + k * 60, 560); ctx.lineTo(x + k * 60 + 60, 600); } ctx.lineTo(x + 240, 640); ctx.closePath(); ctx.fill();
      ctx.fillStyle = NIGHT.b; ctx.fillRect(x, 600, 240, 80); for (let k = 0; k < 5; k++) { ctx.fillStyle = mixHex(NIGHT.d, GOLD.lit, lit * (.7 + .3 * Math.sin(t + i + k))); ctx.fillRect(x + 14 + k * 46, 620, 28, 30); }
      ctx.fillStyle = NIGHT.c; ctx.fillRect(x + 200, 470, 22, 120); }
  });
  // the tower RISES from behind the ground line (it popped in at full size in one frame before, fix 16.12.): the ground layer below covers its foot
  view(ctx, c, .7, () => { const u = o.tower ?? 0; if (u > 0) { const tr = o.tremble ?? 0, e = 1 - Math.pow(1 - u, 3); ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.translate(0, (1 - e) * 620);
    K.tower(ctx, 1560, 740, 520, t, { w: 150, sway: tr * .02 * Math.sin(t * 13), beam: .3, owners: 1, fh: 30, lean: tr * .2 }); ctx.restore(); } });
  view(ctx, c, 1, () => {
    ctx.fillStyle = K.lin(ctx, 0, 720, 0, H, [[0, '#1b2560'], [1, '#090d2c']]); ctx.fillRect(-W, 720, W * 3, H);
    const n = Math.round(26 * (o.crowd ?? 0)), r = prng(19);
    for (let i = 0; i < n; i++) { const x = 120 + r() * 1180, y = 820 + r() * 50; K.person(ctx, x, y, 190 + r() * 50, { dir: 1, back: .6, look: .4, rim: GOLD.lit, light: 1, armR: r() < .3 ? [2.8, 3] : undefined, long: r() < .5 }); }
    const su = o.soldiers ?? 0; if (su > 0) { for (let i = 0; i < 9; i++) { const ph = (t * .07 + i / 9) % 1, x = -150 + ph * 1500; ctx.save(); ctx.globalAlpha *= clamp(su * 2) * Math.min(1, Math.sin(Math.PI * ph) * 3); K.person(ctx, x, 900 + (i % 3) * 18, 250, { walk: t * 2.6 + i, dir: 1, long: true, rim: STEEL.lit, light: 1 }); ctx.restore(); } }
  });
}

export default async function c03(Tm, R) {
  const r = (id) => R[id];
  const MR1 = Tm.MR(1);
  // ================================================================ S201 THEY DIDN'T · BISMARCK · the quote card
  const t1 = r('2.01'), t2 = r('2.02'), t3 = r('2.03');
  // the camera starts where 1.35's PENSION sheet ended (the 1.35 camera lands on it: (900, 520), 300 px wide) = this sheet
  const camO = (t) => camAt(t, { z: 1.0 }, [[MR1 + .3, 4, { z: .95, y: -20 }, sineIO]]);
  const S201 = { id: '2.01', pre: () => R['2.01'] - MR1, out: { k: 'pull', lead: .5, dur: 1.2, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 10, win: [460, 370, 1000, 70] },
    draw(ctx, t, s) {
      const tBis = s.w('Bismarck', 0, t2 + 3.4), tPush = s.w('pushes through', 0, t2 + 4.6), tPen = s.w('pension', 0, t2 + 5.4), tWhy = s.w('why', 0, t3 + 1.4), tHandle = s.w('handle', 0, t3 + 5);
      // first a close crop of the sheet at the rhyme position, then the room
      const c = camO(t), q = span(t, t3 - .3, t3 + .5);
      oldDesk(ctx, t, { cam: c, sign: span(t, tPush - .2, tPen + 1), stamp: span(t, tPen + .4, tPen + .9), glow: .3 + .5 * span(t, tPen, tPen + .8) });
      { const k = span(t, t1, t1 + .45) * (1 - span(t, t2 - .1, t2 + .3)); if (k > 0) { backing(ctx, 960, 180, 800, 170, k); word(ctx, "they didn't", 960, 214, k, { size: 104 }); } }
      { const k = span(t, tBis - .1, tBis + .4) * (1 - span(t, t3 - .2, t3 + .2)); if (k > 0) { backing(ctx, 960, 170, 900, 150, k); lab(ctx, 'OTTO VON BISMARCK · CHANCELLOR', 960, 160, k, { size: 30 }); caps(ctx, 'PENSION FOR WORKERS · 1889', 960, 206, span(t, tPen, tPen + .5), { size: 26, col: P.cream, align: 'center', spacing: .2 }); } }
      if (q > 0) { ctx.fillStyle = rgba('#050820', .72 * q); ctx.fillRect(-W, -H, W * 3, H * 3);
        K.qcard(ctx, t, { quote: 'Whoever has pensions for his old age is far more easy to handle than one who has no such prospect.', u: span(t, t3 - .1, tHandle + .3), name: 'OTTO VON BISMARCK · 1884', src: 'REPORTEDLY · QUOTED BY A. J. P. TAYLOR', size: 58, w: 1320, y: 360, warm: ['easy', 'handle'] }); }
    } };

  // ================================================================ S204 THE EIGHT-HOUR DAY · 1918
  const t4 = r('2.04'), t5 = r('2.05'), t6 = r('2.06'), t7 = r('2.07'), t8 = r('2.08');
  const S204 = { id: '2.04', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, fadeFrom: .1, fadeTo: .5, radius: 8, win: [810, 380, 300, 169] },
    draw(ctx, t, s) {
      const tEight = s.w('eight-hour', 0, t4 + .1), t1918 = s.w('Nineteen eighteen', 0, t5), tSold = s.w('Soldiers', 0, t6 + .1), tRev = s.w('revolution', 0, t6 + 1.8), tFear = s.w('fear', 0, t6 + 5), tSign = s.w('sign', 0, t7 + .6), tKeep = s.w('keep', 0, t8 + 1.3);
      const strip = 1 - span(t, tSold - .5, tSold + .4);
      const cam = camAt(t, { z: 1.06 }, [[tSold, 3, { z: 1.0, x: 60 }, sineIO], [t7, 1.6, { z: 1.12, fx: 960, fy: 460 }, quartIO], [t8, 2.2, { z: .98, fy: 540 }, quartIO]]);
      square1918(ctx, t, { cam, soldiers: span(t, tSold - .3, tSold + .8), crowd: span(t, tRev - .4, tRev + 1.8), tower: span(t, tFear - 1.2, tFear), tremble: span(t, tFear - .2, tFear + .5) * (1 - span(t, t7, t7 + 1)), lit: .4 + .6 * span(t, tKeep - .3, tKeep + .6) });
      if (strip > 0) { ctx.save(); ctx.globalAlpha *= strip; ctx.fillStyle = rgba('#070b26', .55); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
        Q.strip24(ctx, 360, 470, 1200, 90, t, { u: span(t, t4 - .2, t4 + .5) * strip, fill: (h) => (h >= 9 && h < 17 ? span(t, tEight + .1 + (h - 9) * .06, tEight + .4 + (h - 9) * .06) : 0) });
        { const k = span(t, tEight, tEight + .45) * strip; if (k > 0) word(ctx, 'the eight-hour day', 960, 380, k, { size: 92, warm: .7 }); }
        { const k = span(t, t1918 - .05, t1918 + .35) * strip; if (k > 0) K.stamp(ctx, '1918', 960, 690, k, { col: GOLD.lit, size: 64, rot: -.06 }); } }
      { const k = span(t, tFear - .1, tFear + .4) * (1 - span(t, t7 - .2, t7 + .1)); if (k > 0) { const [x, y] = viewPt(cam, .7, 1560, 160); lab(ctx, 'THE INDUSTRIALISTS', x, y, k, { size: 24, col: P.cream }); } }
      const sg = span(t, tSign - .4, tSign + .9);
      if (t > t7 - .3 && t < t8 + .5) { const k = span(t, t7 - .3, t7 + .2) * (1 - span(t, t8 + .1, t8 + .5)); ctx.save(); ctx.globalAlpha *= k;
        K.sheet89(ctx, 960, 430, t, { w: 300, h: 380, head: 'BERLIN · 15 NOV 1918', title: '8-HOUR DAY', titleSize: 36, lines: 5, sign: sg, signGlow: 1, glow: .6, rot: .03 }); ctx.restore(); }
      { const k = span(t, tKeep - .05, tKeep + .45); if (k > 0) { backing(ctx, 960, 180, 800, 150, k); lab(ctx, 'FACTORIES KEPT', 960, 196, k, { size: 44 }); } }
    } };

  // ================================================================ S209 TWO GIFTS · WON
  const t9 = r('2.09');
  const S209 = { id: '2.09', out: { k: 'pull', lead: .45, dur: 1.2, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 10, win: [836, 520, 248, 140] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 460, 1000, .42], seed: 29 });
      const tGifts = s.w('gifts', 0, t9 + .3), tNeither = s.w('neither', 0, t9 + 1.2), tGiven = s.w('given', 0, t9 + 2.2);
      const cam = camAt(t, { z: 1.0 }, [[s.a, 3.4, { z: 1.06 }, sineIO]]);
      view(ctx, cam, 1, () => {
        K.sheet89(ctx, 640, 470, t, { w: 300, h: 380, head: '1889', title: 'PENSION', titleSize: 34, lines: 5, sign: 1, stamp: 1, stampText: '1889', stampCol: GOLD.base, rot: -.04, glow: .4 });
        K.sheet89(ctx, 1280, 470, t, { w: 300, h: 380, head: '1918', title: '8-HOUR DAY', titleSize: 34, lines: 5, sign: 1, rot: .04, glow: .4 });
        for (const [x, d] of [[640, 0], [1280, .25]]) { K.chip(ctx, 'GIFT', x, 260, span(t, tGifts - .2 + d, tGifts + .3 + d), { size: 30, cross: span(t, tGiven - .2 + d, tGiven + .3 + d) }); }
      });
      const k = span(t, tGiven + .1, tGiven + .6); if (k > 0) { backing(ctx, 960, 760, 600, 160, k); word(ctx, 'won', 960, 790, k, { size: 110, warm: 1 }); }
    } };

  // ================================================================ S210 THE TOP NEEDED THE MANY · LAW OUTLIVES PRESSURE
  const t10 = r('2.10'), t11 = r('2.11');
  const S210 = { id: '2.10', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, fadeFrom: .1, fadeTo: .5, radius: 10, win: [1140, 600, 200, 112] },
    draw(ctx, t, s) {
      const tMany = s.w('many', 0, t10 + 2.8), tLaw = s.w('law', 0, t11 + 1), tOut = s.w('outlived', 0, t11 + 1.3);
      const fade = span(t, tOut - .3, tOut + 1.2);
      const o = towerStage(ctx, t, { cam: camAt(t, { z: 1.0 }, [[t11, 3, { z: 1.08, y: 40, fy: 700 }, sineIO]]), dim: fade * .9, holders: 1 - fade * .8, crowd: 1 - fade * .7,
        ropes: { WORK: { tag: 1, lit: span(t, tMany - .3, tMany + .3) * (1 - fade) }, TAXES: { tag: 1, lit: span(t, tMany - .3, tMany + .3) * (1 - fade) }, VOTE: { tag: 1, lit: span(t, tMany - .3, tMany + .3) * (1 - fade) } } });
      // the signed sheets at the tower's foot stay lit
      const ku = span(t, tLaw - .4, tLaw + .4);
      if (ku > 0) { const cam = camAt(t, { z: 1.0 }, [[t11, 3, { z: 1.08, y: 40, fy: 700 }, sineIO]]);
        view(ctx, cam, 1, () => { K.sheet89(ctx, 760, 690, t, { w: 150, h: 190, title: 'PENSION', titleSize: 18, lines: 3, sign: 1, glow: .5 + .5 * fade, a: ku, rot: -.06 });
          K.sheet89(ctx, 1170, 690, t, { w: 150, h: 190, title: '8-HOUR DAY', titleSize: 18, lines: 3, sign: 1, glow: .5 + .5 * fade, a: ku, rot: .06 }); }); }
      { const k = span(t, tMany - .05, tMany + .45) * (1 - span(t, t11 - .2, t11 + .2)); if (k > 0) { backing(ctx, 960, 170, 900, 150, k); lab(ctx, 'THE TOP NEEDED THE MANY', 960, 186, k, { size: 40 }); } }
      { const k = span(t, tOut - .05, tOut + .45); if (k > 0) { backing(ctx, 960, 170, 1000, 150, k); lab(ctx, 'LAW OUTLIVES PRESSURE', 960, 186, k, { size: 42 }); } }
    } };

  // ================================================================ S212 SOCIAL SECURITY · SINCE 1935 · STILL PAYING
  const t12 = r('2.12');
  const S212 = { id: '2.12', out: { k: 'pull', lead: .45, dur: 1.2, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 12, win: [860, 320, 200, 112] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 460, 1000, .4], seed: 32 });
      const tSS = s.w('Social Security', 0, t12 + .6), tStill = s.w('still here', 0, t12 + 2.4);
      K.sheet89(ctx, 960, 470, t, { w: 420, h: 520, head: 'UNITED STATES · 1935', title: 'SOCIAL SECURITY', titleSize: 40, lines: 5, sign: 1, stamp: span(t, tStill - .1, tStill + .4), stampText: 'STILL PAYING', stampCol: GOLD.base, glow: .5, a: span(t, t12 - .5, t12 + .3), rot: .02 });
      lab(ctx, 'SINCE 1935', 960, 790, span(t, tSS, tSS + .5), { size: 30 });
    } };
  return [S201, S204, S209, S210, S212];
}
