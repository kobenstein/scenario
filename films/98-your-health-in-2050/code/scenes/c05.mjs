// Film 98 · c05 · B2 (rows 3.31 – 3.46): half right · the reward stays · England's fixed fee · A.I. shrinks the decade · step 1 · subscribe 1 ·
// the shelf, the press release, the door.
// S1 '3.31' THE BENCH LINE (hard cut at MR 2: B1's empty bench edge, a full-width gold line at y 700, is the first frame here). The objection
//    rebuilds above it: LOWER PRICES → FEWER NEW MEDICINES; on "half" the arrow lights half gold: Half right. · 3.32 the arrow drops onto the
//    line and runs out into the 10-year strip (DEMIS HASSABIS · 10 years); its head slides on and becomes the first coin: Billions of dollars /
//    FOR A SINGLE DRUG · 3.33 a plinth lifts the stack: THE REWARD STAYS · 3.34 a steel PRICE gate rises; a coin arcs AROUND it onto the stack:
//    PAID ANOTHER WAY                                                                     carrier: IRIS out of the landed coin →
// S2 '3.35' ENGLAND: the coin hovers, England's outline draws, the subscription card (NHS ENGLAND · Antibiotics · A FIXED YEARLY FEE · SINCE
//    JULY 2022); the coin drops into its slot on "fee" · 3.36 the camera trucks right: two meters, PAID FOR BEING READY (fills gold) and PAID PER
//    BOX SOLD (0) · 3.37 boxes pile onto the sold meter, it stays at 0: NO PROFIT FROM OVERUSE   carrier: PAN (the sold meter's line runs on) →
// S3 '3.38' SCHEMATIC: the same line is now a decade strip; a cyan disc (A.I.) sends a pulse, the decade shrinks; the sky-high PRICE tag on its
//    pole rides along and shrinks with it                                                carrier: PORTAL into the tag →
// S4 '3.39' STEP 1 OF 3 · THE PRICE, a gold tick · 3.40 the card rises; three parts land (NEGOTIATED PRICE · FIXED FEE · AGREED QUOTA) in a
//    dashed frame UNTESTED AS ONE RULE, then slide together into one gold-rimmed card: EVERY PART EXISTS; it glows like a window
//                                                                                        carrier: PULL (the frame shrinks into a lit window) →
// S5 '3.41' SUBSCRIBE 1: we pull out of that window: a terraced night town, window after window lights outward across every quarter
//    (For everybody, / NOT ONLY THOSE WHO CAN PAY) · 3.42 push in to one window: yours (a tiny yellow figure): Want that too? · 3.43 the lamp on
//    the town's bridge glows, its sign reads SUBSCRIBE (no logo)                          carrier: IRIS out of the lamp →
// S6 '3.44' THE SHELF: an empty clinic room at night; a medicine box slides onto the shelf, its tag PRICE ✓; the chair is empty
//                                                                                        carrier: IRIS out of the capsule mark on the box →
// S7 '3.45' THE PRESS RELEASE (rebuilt, no logo) with the capsule on it; beside it a dashed outline where a person should be: JUST A PRESS
//    RELEASE (steel stamp)                                                               carrier: PULL (the sheet becomes the clinic's lit window) →
// S8 '3.46' THE DOOR: wide night hills, the clinic's lit window, a long path over the hills to one far lit door; Who carries it to the door?
//                                                                                        carrier: PORTAL into the far door (c06 4.01 opens inside its light)
// Every time comes from the words of audio/timing.json (s.w / s.r / Tm.MR); no seconds are written here.
import * as K from '../lib/f98_kit.mjs';
import { ease, zoomAt, sayLine, coin, coinStack, meter, flatCard, sketchOf } from '../lib/f98_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, halo, lin, T, GOLD, CYAN, INK, STEEL, CAPS, AMBER, NIGHT, PAPER } = K;

// the bench as B1 leaves it at MR 2 (same as c01's lab bench): dark floor from y 700, its edge a full-width gold line
function bench(ctx) {
  ctx.fillStyle = lin(ctx, 0, 700, 0, H, [[0, mixHex(P.night1, P.ind1, .4)], [1, P.night0]]); ctx.fillRect(-W, 700, W * 3, H);
  ctx.fillStyle = rgba(GOLD.lit, .7); ctx.fillRect(-W, 698, W * 3, 3);
}
const bez = (p, a, c, b) => [(1 - p) ** 2 * a[0] + 2 * (1 - p) * p * c[0] + p * p * b[0], (1 - p) ** 2 * a[1] + 2 * (1 - p) * p * c[1] + p * p * b[1]];
function arrow(ctx, xa, xb, y, g, head, a = 1) {   // the objection's arrow: shaft xa→xb at y, the first g of it gold, head 0..1
  if (a <= 0 || xb <= xa) return; ctx.save(); ctx.globalAlpha *= a; const xg = lerp(xa, xb, g);
  ctx.fillStyle = rgba(STEEL.lit, .85); ctx.fillRect(xg, y - 4, xb - xg, 8);
  if (g > 0) { ctx.fillStyle = GOLD.lit; ctx.fillRect(xa, y - 4, xg - xa, 8); halo(ctx, (xa + xg) / 2, y, Math.max(20, (xg - xa) * .7), .25 * g, rgba(GOLD.lit, 1), GOLD.core); }
  if (head > 0) { const s = 30 * head; ctx.fillStyle = g >= 1 ? GOLD.lit : rgba(STEEL.lit, .9); ctx.beginPath(); ctx.moveTo(xb + s * 1.1, y); ctx.lineTo(xb - s * .3, y - s * .75); ctx.lineTo(xb - s * .3, y + s * .75); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}

export default async function c05(Tm, R) {
  // ================================================================ S1 half right · the reward stays · paid another way
  const STK = { x: 1560, n: 16, r: 80 }, PL = 64, START = [230, 640], GATE = 980;
  const cam1 = (t, s) => { const zin = ease(t, s.r('3.33') - .3, s.r('3.33') + 1.6), zout = ease(t, s.r('3.34') - .25, s.r('3.34') + 1.2);
    return { z: 1 + .025 * span(t, s.a, s.b) + .03 * sineIO(span(t, s.a, s.a + 3)) + .13 * zin - .15 * zout, fx: lerp(1500, 1150, zout), fy: 600 }; };
  const scr = (c, x, y) => [c.fx + (x - c.fx) * c.z, c.fy + (y - c.fy) * c.z];
  const stackTop = (t, s) => 700 - PL * quartIO(span(t, s.r('3.33') - .25, s.r('3.33') + .7)) - (STK.n - 1) * STK.r * .2;
  const coinP = (t, s) => sineIO(span(t, s.r('3.34') + .25, s.b - .5));
  const coinAt = (t, s) => bez(coinP(t, s), START, [GATE, 30], [STK.x, stackTop(t, s) - 18]);
  const S1 = { id: '3.31', pre: R['3.31'] - Tm.MR(2),
    out: { k: 'iris', lead: .45, dur: 1.05, pushA: .45, c: (t, s) => { const c = cam1(t, s), [x, y] = coinAt(t, s), p = scr(c, x, y); return [p[0], p[1], 34 * c.z]; } },
    draw(ctx, t, s) {
      const tHa = s.w('half right'), r32 = s.r('3.32'), tHs = s.w('Hassabis'), tTen = s.w('ten years'), tBil = s.w('billions'), tSi = s.w('single drug'),
        r33 = s.r('3.33'), tSt = s.w('stay.'), r34 = s.r('3.34'), tAn = s.w('another way'), c = cam1(t, s);
      K.ground(ctx, t, { glow: [800, 420, 1000, .4], col: mixHex(P.blue0, CYAN.deep, .3), stars: 30, seed: 31 });
      ctx.save(); ctx.translate(c.fx, c.fy); ctx.scale(c.z, c.z); ctx.translate(-c.fx, -c.fy);
      bench(ctx);
      // from the first frame after the mid-roll a glint leaves the spot where c04's question sank into the bench line (the centre) and runs
      // left: LOWER PRICES rises where it slows; then the arrow takes the eye to the right
      const gl = span(t, s.a, s.a + .8); if (gl > 0 && gl < 1) { const gx = lerp(960, 440, 1 - Math.pow(1 - gl, 3)), ga = Math.min(1, 7 * gl) * (1 - sineIO(span(t, s.a + .45, s.a + .8)));
        halo(ctx, gx, 700, 150, .4 * ga, GOLD.lit, GOLD.core); ctx.fillStyle = lin(ctx, gx - 220, 0, gx + 220, 0, [[0, rgba(GOLD.lit, 0)], [.5, rgba(GOLD.core, .9 * ga)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(gx - 220, 697, 440, 6); }
      // 3.31 the objection rebuilds out of the line, then half of its arrow lights gold
      const fall = quartIO(span(t, r32 - .2, r32 + .45)), ext = sineIO(span(t, r32 + .25, tTen + .55)), lab = span(t, s.a + .3, s.a + .9) * (1 - fall);
      caps(ctx, 'LOWER PRICES', 440, 534 + 50 * fall, lab, { size: 32, col: P.cream, align: 'center', spacing: .2 });
      caps(ctx, 'FEWER NEW MEDICINES', 1490, 534 + 50 * fall, lab * span(t, s.a + .8, s.a + 1.35), { size: 32, col: P.cream, align: 'center', spacing: .2 });
      const draw0 = expoOut(span(t, s.a + .5, s.a + 1.4)), g = .5 * sineIO(span(t, tHa - .05, tHa + .45)) + .5 * span(t, tTen - .2, tTen + .6);
      const ya = lerp(522, 700, fall), xa = lerp(680, 240, ext), xb = lerp(lerp(680, 1160, draw0), 1240, ext);
      arrow(ctx, xa, xb, ya, g, draw0 * (1 - fall));
      // the arrow's head slides on along the line and becomes the first coin
      const hk = span(t, r32 + .15, tBil - .05); if (hk > 0 && hk < 1) { const hx = lerp(1240, STK.x, sineIO(hk)); halo(ctx, hx, 700, 50, .5, rgba(GOLD.lit, 1), GOLD.core); coin(ctx, hx, 694, lerp(22, STK.r, expoIn(hk)), t, { tilt: .3 }); }
      sayLine(ctx, t, [['Half', tHa], ['right.', s.w('right.'), .95]], 960, 360, 96, { align: 'center', out: 1 - span(t, r32 - .3, r32 + .1) });
      // 3.32 the decade (ticks appear as the bar passes them) and the stack of billions
      const out3 = span(t, r33 - .3, r33 + .5);
      ctx.save(); ctx.globalAlpha *= 1 - out3; ctx.translate(-120 * sineIO(out3), 0);
      for (let i = 0; i <= 10; i++) { const x = lerp(240, 1240, i / 10), k = ext > 0 && xb >= x - 2 ? span(t, r32 + .3 + i * .06, r32 + .7 + i * .06) : 0; if (k <= 0) continue;
        ctx.fillStyle = rgba(P.cream, .75 * k); ctx.fillRect(x - 1.5, 684, 3, 32); if (i === 0 || i === 5) T(ctx, String(i), x, 752, { size: 26, weight: 600, col: INK.sub, align: 'center', a: k }); }
      caps(ctx, '10 YEARS', 1240, 754, span(t, tTen, tTen + .4), { size: 26, col: GOLD.lit, align: 'center', spacing: .16 });
      caps(ctx, 'DEMIS HASSABIS:', 740, 512, span(t, tHs + .12, tHs + .5), { size: 24, col: GOLD.lit, align: 'center', spacing: .24 });   // lands once the falling arrow has cleared its line
      big(ctx, [['10 years', .9]], 740, 620, 92, span(t, tTen - .1, tTen + .35) * (1 - out3), { align: 'center' });   // fade big type through its mask, never globalAlpha (the glow would stay)
      ctx.restore();
      const plinth = quartIO(span(t, r33 - .25, r33 + .7)), base = 700 - PL * plinth;
      if (plinth > 0) { ctx.fillStyle = lin(ctx, 0, base, 0, 700, [[0, NIGHT.d], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(STK.x - 140, base, 280, 700 - base + 2, [8, 8, 0, 0]); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, .8 * plinth); ctx.fillRect(STK.x - 140, base, 280, 3); }
      coinStack(ctx, STK.x, base, STK.n, STK.r, t, { u: span(t, tBil - .12, tBil + 1.3), seed: 5 });
      const bo = 1 - span(t, r33 - .4, r33);
      big(ctx, [['Billions', .9], [' of dollars', 0]], 1530, 292, 66, span(t, tBil - .1, tBil + .35) * bo, { align: 'center' });
      caps(ctx, 'FOR A SINGLE DRUG', 1530, 350, span(t, tSi - .1, tSi + .4) * bo, { size: 28, col: P.cream, align: 'center', spacing: .22 });
      caps(ctx, 'THE REWARD STAYS', STK.x, 776, span(t, tSt - .35, tSt + .15), { size: 30, col: GOLD.lit, align: 'center', spacing: .26 });
      // 3.34 the PRICE gate rises; the usual way runs through it (steel, dashed); the coin takes the arc around it
      const gu = expoOut(span(t, r34 - .1, r34 + .6)); if (gu > 0) {
        const gt = 700 - 290 * gu; ctx.fillStyle = lin(ctx, GATE - 110, 0, GATE + 110, 0, [[0, STEEL.shade], [.5, STEEL.base], [1, STEEL.shade]]);
        ctx.fillRect(GATE - 96, gt, 22, 700 - gt); ctx.fillRect(GATE + 74, gt, 22, 700 - gt); ctx.beginPath(); ctx.roundRect(GATE - 120, gt - 46, 240, 54, 8); ctx.fill();
        T(ctx, 'PRICE', GATE, gt - 8, { size: 28, weight: 700, col: NIGHT.a, align: 'center', spacing: .2, a: gu });
        ctx.save(); ctx.setLineDash([14, 12]); ctx.strokeStyle = rgba(STEEL.lit, .45 * gu); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(START[0], START[1]); ctx.lineTo(STK.x - 150, START[1]); ctx.stroke(); ctx.restore();
      }
      const cp = coinP(t, s); if (t > r34 - .05) {
        const end = [STK.x, stackTop(t, s) - 18]; ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 4; ctx.setLineDash([16, 10]); ctx.beginPath();
        for (let i = 0; i <= 40; i++) { const [x, y] = bez(cp * i / 40, START, [GATE, 30], end); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
        const [x, y] = bez(cp, START, [GATE, 30], end); coin(ctx, x, y, 34, t, { tilt: lerp(1, .3, cp), glow: 1, a: span(t, r34 - .05, r34 + .25) });
      }
      caps(ctx, 'PAID ANOTHER WAY', GATE, 214, span(t, tAn - .1, tAn + .4), { size: 32, col: GOLD.lit, align: 'center', spacing: .26 });
      ctx.restore();
    } };

  // ================================================================ S2 England: the antibiotic subscription → two meters
  const CD = { x: 820, y: 230, w: 660, h: 420 }, SLOT = [CD.x + CD.w - 110, CD.y + CD.h - 64], PAN = 760;
  const S2 = { id: '3.35', out: { k: 'fn', lead: .45, dur: 1.0, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tAn = s.w('antibiotics'), tFx = s.w('fixed yearly'), tFe = s.w('fee.'), r36 = s.r('3.36'), tRe = s.w('ready'), tHo = s.w('how much'), r37 = s.r('3.37'), tOv = s.w('overuse');
      K.ground(ctx, t, { glow: [900, 470, 1100, .36], stars: 40, seed: 43 });
      const pan = PAN * quartIO(span(t, r36 - .35, r36 + .9)) + 24 * span(t, s.a, s.b);
      ctx.save(); ctx.translate(-pan, 0);
      // England (outline draws in), the card rises beside it
      const eu = span(t, s.a - .1, s.a + 1.3); K.outline(ctx, 'england', 430, 470, 640, t, { u: eu, fill: .45 });
      caps(ctx, 'ENGLAND', 452, 560, span(eu, .5, 1), { size: 30, col: P.cream, align: 'center', spacing: .3 });
      const cu = span(t, s.a + .15, s.a + .95), e = expoOut(cu); if (cu > 0) {
        const { x, y, w, h } = CD; ctx.save(); ctx.globalAlpha *= clamp(cu * 3); ctx.translate(0, (1 - e) * 70);
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 12, y + 18, w, h, 12); ctx.fill();
        ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
        ctx.fillStyle = CAPS.base; ctx.fillRect(x, y + 12, 12, h - 24);
        T(ctx, 'NHS ENGLAND · SUBSCRIPTION', x + 50, y + 62, { size: 22, weight: 700, col: PAPER.ink2, spacing: .16 }); ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(x + 50, y + 84, w - 100, 2);
        const ka = span(t, tAn - .1, tAn + .35); if (ka > 0) K.maskLine(ctx, [['Antibiotics', 0]], x + 50, y + 172, 72, K.rise(ka), { col: PAPER.ink });
        const kf = span(t, tFx - .1, tFx + .6); if (kf > 0) { ctx.fillStyle = rgba(GOLD.base, .9); ctx.beginPath(); ctx.roundRect(x + 44, y + 210, (w - 88) * expoOut(kf), 66, 8); ctx.fill();
          T(ctx, 'A FIXED YEARLY FEE', x + 70, y + 256, { size: 32, weight: 700, col: PAPER.ink, spacing: .12, a: span(kf, .3, .8) }); }
        T(ctx, 'SINCE JULY 2022', x + 50, y + 336, { size: 24, weight: 700, col: PAPER.ink2, spacing: .16, a: span(t, tFe - .3, tFe + .3) });
        ctx.fillStyle = mixHex(PAPER.ink, P.night0, .3); ctx.beginPath(); ctx.roundRect(SLOT[0] - 46, SLOT[1] - 7, 92, 14, 7); ctx.fill();
        ctx.restore();
      }
      // the coin that opened this shot: it hovers, then drops into the card's slot on "fee"
      const dk = span(t, tFe - .55, tFe + .05); if (dk < 1) {
        const hv = sineIO(span(t, s.a, s.a + 1.1)), hx = lerp(960, 1600, hv), hy = lerp(540, 470, hv) + 10 * Math.sin(t * 2.1);
        const p = quartIO(dk), x = lerp(hx, SLOT[0], p), y = lerp(hy, SLOT[1] - 34, p) - 40 * Math.sin(Math.PI * p);
        coin(ctx, x, y, lerp(46, 34, p), t, { tilt: lerp(.55 + .45 * Math.cos(t * 2.4), .12, p), glow: 1 - p });
      } else { const k = span(t, tFe + .05, tFe + .6); if (k < 1) halo(ctx, SLOT[0], SLOT[1], 90, .5 * (1 - k), rgba(GOLD.lit, 1), GOLD.core); }
      // 3.36 the two meters: paid for being ready (fills gold), paid per box sold (stays 0)
      const MX = 1660, MW = 860;
      meter(ctx, MX, 430, MW, t, { u: span(t, r36 - .1, r36 + .7), v: expoOut(span(t, tRe - .25, tRe + .9)), label: 'PAID FOR BEING READY', size: 28, h: 34 });
      meter(ctx, MX, 620, MW, t, { u: span(t, r36 + .25, r36 + 1.0), v: 0, label: 'PAID PER BOX SOLD', size: 28, h: 34, val: span(t, tHo - .2, tHo + .2) > 0 ? '0' : '' });
      // 3.37 boxes pile onto the sold meter; its fill stays at zero
      [[500, 0], [600, 0], [700, 0], [550, 1], [650, 1], [600, 2]].forEach(([bx, ly], i) => { const k = span(t, r37 - .15 + i * .2, r37 + .3 + i * .2); if (k <= 0) return; const yb = 620 - ly * 56, y = lerp(yb - 360, yb, k * k), sq = k >= 1 ? 1 - .12 * Math.exp(-(t - (r37 + .3 + i * .2)) * 9) : 1;
        ctx.save(); ctx.translate(MX + bx, y); ctx.scale(1 / sq, sq); K.medicineBox(ctx, 0, 0, 84, t, { rot: (i % 2 ? .04 : -.05) }); ctx.restore(); });
      caps(ctx, 'NO PROFIT FROM OVERUSE', MX + MW / 2, 760, span(t, tOv - .15, tOv + .3), { size: 32, col: GOLD.lit, align: 'center', spacing: .24 });
      ctx.restore();
    } };

  // ================================================================ S3 schematic: A.I. shrinks the decade, the sky-high tag shrinks with it
  const SY = 637, SX0 = 240, SX1 = 1400;
  const shrink3 = (t, s) => quartIO(span(t, s.w('shrinks that') - .05, s.w('shrinks that') + 1.0));
  const pole3 = (t, s) => { const k1 = shrink3(t, s), k2 = quartIO(span(t, s.w('shrinks with') - .1, s.w('shrinks with') + .9)), x1 = lerp(SX1, 800, k1);
    const top = lerp(210, 440, k2), w = lerp(300, 196, k2), str = 30 * w / 300 + 10, h = (110 + 64) * w / 300; return { x1, top, w, str, h, tx: x1 + w / 2 + 16 }; };
  const S3 = { id: '3.38', out: { k: 'portal', lead: .45, dur: 1.05, ease: sineIO, fadeTo: .3, win: (t, s) => { const p = pole3(t, s), z = 1 + .035 * span(t, s.a, s.b), f = (x, y) => [800 + (x - 800) * z, 560 + (y - 560) * z], a = f(p.tx - p.w / 2, p.top + p.str); return [a[0], a[1], p.w * z, p.h * z]; } },
    draw(ctx, t, s) {
      const tAI = s.w('A.I. shrinks'), tSh = s.w('shrinks that'), k1 = shrink3(t, s), p = pole3(t, s);
      K.ground(ctx, t, { glow: [900, 520, 1100, .34], col: mixHex(P.blue0, CYAN.deep, .2), stars: 30, seed: 45 });
      ctx.save(); zoomAt(ctx, 1 + .035 * span(t, s.a, s.b), 800, 560);
      // the strip (the sold meter's line, run on): a decade, ticks compress as A.I. shrinks it
      const col = mixHex(GOLD.lit, CYAN.body, .7 * k1);
      ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(-100, SY - 1, W + 200, 2);
      ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(SX0, SY - 7, p.x1 - SX0, 14, 7); ctx.fill();
      for (let i = 0; i <= 10; i++) { const x = lerp(SX0, p.x1, i / 10), k = span(t, s.a + i * .04, s.a + .4 + i * .04); ctx.fillStyle = rgba(P.cream, .7 * k); ctx.fillRect(x - 1.5, SY - 20, 3, 40); }
      caps(ctx, 'A DECADE TO DEVELOP A DRUG', (SX0 + p.x1) / 2, SY + 64, span(t, s.a, s.a + .5) * (1 - span(t, tSh - .1, tSh + .3)), { size: 26, col: P.cream, align: 'center', spacing: .2 });
      caps(ctx, 'SHORTER WITH A.I.', (SX0 + p.x1) / 2, SY + 64, span(t, tSh + .5, tSh + 1.0), { size: 26, col: CYAN.body, align: 'center', spacing: .22 });
      // the cyan disc sends a pulse along the strip
      const du = span(t, tAI - .6, tAI); if (du > 0) K.machine(ctx, 130, SY, 52 * expoOut(du), t);
      const pu = span(t, tSh - .35, tSh + .25); if (pu > 0 && pu < 1) halo(ctx, lerp(180, SX1, sineIO(pu)), SY, 70, .7 * Math.sin(Math.PI * pu), rgba(CYAN.body, 1), CYAN.core);
      // the pole on the strip's end and its sky-high tag
      ctx.fillStyle = STEEL.base; ctx.fillRect(p.x1 - 4, p.top, 8, SY - p.top); ctx.fillRect(p.x1 - 4, p.top - 4, p.tx - p.x1 + 4, 8);
      K.priceTag(ctx, p.tx, p.top, p.w, t, { u: span(t, s.a - .3, s.a + .5), head: 'PRICE', title: 'Sky-high' });
      ctx.restore();
      caps(ctx, 'SCHEMATIC', 1780, 820, 1, { size: 16, col: INK.faint, align: 'right', spacing: .2 });
    } };

  // ================================================================ S4 step 1 · every part exists
  const WIN5 = [936, 690, 48, 27];   // the lit window in S5 this frame shrinks into
  const PARTS = ['NEGOTIATED PRICE', 'FIXED FEE', 'AGREED QUOTA'];
  const S4 = { id: '3.39', out: { k: 'pull', lead: .4, dur: 1.15, win: WIN5, fadeFrom: .6, fadeTo: .97 },
    draw(ctx, t, s) {
      const tF = s.w('first step'), r40 = s.r('3.40'), tEv = s.w('every part'), tEx = s.w('exists.'), up = quartIO(span(t, r40 - .3, r40 + .8)), m = quartIO(span(t, tEv - .1, tEv + .9));
      K.ground(ctx, t, { glow: [960, 450, 1000, .4], stars: 30, seed: 47 });
      ctx.save(); zoomAt(ctx, 1 + .03 * span(t, s.a, s.b), 960, 560);
      ctx.save(); ctx.translate(960, lerp(450, 215, up)); ctx.scale(lerp(1, .62, up), lerp(1, .62, up)); ctx.translate(-960, -450);
      K.stepCard(ctx, t, { n: 1, x: 510, y: 300, w: 900, u: span(t, s.a - .25, s.a + .6), tick: span(t, tF + .15, tF + .55) });
      ctx.restore();
      // the parts, each on its own, in a dashed frame (untested as one rule), then together in one card
      const fu = span(t, r40 - .05, r40 + .5), glow = span(t, s.b - 1.1, s.b - .35);
      if (fu > 0) { ctx.save(); ctx.globalAlpha *= fu * (1 - m); ctx.setLineDash([14, 10]); ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(200, 500, 1520, 230, 18); ctx.stroke(); ctx.restore(); }
      caps(ctx, 'UNTESTED AS ONE RULE', 960, 476 - 20 * m, fu, { size: 28, col: STEEL.lit, align: 'center', spacing: .26 });
      if (m > 0) { const e = expoOut(m); ctx.save(); ctx.globalAlpha *= clamp(m * 2); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(612, 510, 708, 300, 14); ctx.fill();
        ctx.fillStyle = mixHex(NIGHT.c, GOLD.shade, .25 + .5 * glow); ctx.beginPath(); ctx.roundRect(600, 498, 720, 300, 14); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .9 * e); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
      PARTS.forEach((txt, i) => { const u = span(t, r40 - .05 + i * .16, r40 + .55 + i * .16), x = lerp(220 + i * 530, 650, m), y = lerp(560, 518 + i * 88, m), w = lerp(420, 620, m), h = lerp(118, 74, m);
        flatCard(ctx, x, y, w, h, u, { text: txt, rot: lerp([-.04, .025, -.03][i], 0, m), gold: m, size: 28 }); });
      if (glow > 0) halo(ctx, 960, 648, 520, .45 * glow, rgba(CAPS.lit, 1), CAPS.core);
      caps(ctx, 'EVERY PART EXISTS', 960, 848, span(t, tEx - .25, tEx + .2), { size: 32, col: GOLD.lit, align: 'center', spacing: .26 });
      ctx.restore();
    } };

  // ================================================================ S5 subscribe 1: the town lights up, your window, the bridge lamp
  const YOURS = [1296, 700, 40, 24], LAMP = [1352, 506];
  const ROWS5 = [{ base: 380, s: .56, seed: 31 }, { base: 520, s: .74, seed: 33 }, { base: 760, s: 1.0, seed: 34 }];
  // two slow glides (smooth.py: the dense lit windows strobe if the push is faster): out to YOURS from the pause after "pay.", on to the lamp on "subscribe"
  const cam5 = (t, s) => { const k2 = ease(t, s.r('3.42') - 1.5, s.r('3.42') + 1.2), k3 = ease(t, s.r('3.43') - .3, s.r('3.43') + 1.5);
    return { z: 1 + .05 * span(t, s.a, s.b) + .16 * k2 - .02 * k3, cx: lerp(lerp(960, 1060, k2), 1110, k3), cy: lerp(lerp(540, 600, k2), 580, k3) }; };   // subscribe 1 stays calm: a short, slow lean towards YOURS (the dense window grid strobes and calm.py climbs if the frame travels further)
  const scr5 = (c, x, y) => [W / 2 + (x - c.cx) * c.z, H / 2 + (y - c.cy) * c.z];
  function band(ctx, y0, y1) { ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, mixHex(P.night1, P.ind0, .45)], [1, P.night0]]); ctx.fillRect(-W, y0, W * 3, y1 - y0); ctx.fillStyle = rgba(CAPS.lit, .08); ctx.fillRect(-W, y0, W * 3, 2); }
  function houseWin(ctx, x, base, w, h, win, col) {   // one house front whose window we use (a lit pane, warm)
    ctx.fillStyle = mixHex(P.ind0, P.night0, .3); ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - h); ctx.lineTo(x + w / 2, base - h - w * .38); ctx.lineTo(x + w, base - h); ctx.lineTo(x + w, base); ctx.closePath(); ctx.fill();
    halo(ctx, win[0] + win[2] / 2, win[1] + win[3] / 2, win[2] * 1.6, .35, rgba(col, 1), CAPS.core); ctx.fillStyle = col; ctx.fillRect(...win);
    ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(win[0] + win[2] / 2 - 1, win[1], 2, win[3]);
  }
  const S5 = { id: '3.41', out: { k: 'iris', lead: .45, dur: 1.15, pushA: .2, c: (t, s) => { const c = cam5(t, s), p = scr5(c, LAMP[0], LAMP[1]); return [p[0], p[1], 16 * c.z]; } },
    draw(ctx, t, s) {
      const tEv = s.w('everybody'), tNo = s.w('not only'), r42 = s.r('3.42'), tWa = s.w('Want that'), r43 = s.r('3.43'), tSu = s.w('subscribe'), c = cam5(t, s);
      const Rr = 30 + 1500 * sineIO(span(t, s.a + .5, tEv + 1.4)), lf = [WIN5[0] + 24, WIN5[1] + 14, Rr];
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy);
      ctx.fillStyle = lin(ctx, 0, -200, 0, 400, [[0, P.night0], [1, mixHex(P.ind0, P.blue0, .4)]]); ctx.fillRect(-W, -H, W * 3, H + 400);
      K.stars(ctx, 51, 110, t, [-200, -150, W + 200, 300], .6);
      ROWS5.forEach((rw, i) => {
        if (i === 1) { ctx.fillStyle = lin(ctx, 0, 520, 0, 620, [[0, mixHex(P.blue0, P.ind0, .5)], [1, P.night0]]); ctx.fillRect(-W, 520, W * 3, 110); }
        K.town(ctx, t, { seed: rw.seed, base: rw.base, scale: rw.s, x0: -300, x1: W + 300, lit: .72, litFrom: lf });
        if (i === 1) {   // the river under row 3 and the bridge with its lamp
          ctx.fillStyle = mixHex(P.night1, P.ind0, .35); ctx.fillRect(1120, 548, 470, 14); for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc(1180 + j * 118, 570, 40, Math.PI, 0); ctx.lineTo(1220 + j * 118, 556); ctx.lineTo(1140 + j * 118, 556); ctx.fill(); }
          ctx.fillStyle = rgba(CAPS.lit, .25); ctx.fillRect(1120, 546, 470, 2);
          const su = span(t, tSu - .25, tSu + .35), pulse = su > 0 ? 1 + .12 * Math.sin((t - tSu) * 5) * Math.exp(-Math.max(0, t - tSu) * 1.2) : 1;
          ctx.fillStyle = NIGHT.edge; ctx.fillRect(LAMP[0] - 2, LAMP[1], 4, 548 - LAMP[1]);
          halo(ctx, LAMP[0], LAMP[1], (24 + 70 * su) * pulse, .5 + .4 * su, rgba(AMBER.lit, 1), AMBER.core); ctx.fillStyle = mixHex(AMBER.lit, '#ffffff', .3 * su); ctx.beginPath(); ctx.arc(LAMP[0], LAMP[1], 5, 0, 7); ctx.fill();
          ctx.fillStyle = rgba(NIGHT.a, .92); ctx.beginPath(); ctx.roundRect(LAMP[0] - 62, 522, 124, 22, 4); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .3 + .6 * su); ctx.lineWidth = 1.2; ctx.stroke();
          T(ctx, 'SUBSCRIBE', LAMP[0], 538, { size: 14, weight: 700, col: mixHex(INK.sub, GOLD.core, su), align: 'center', spacing: .2 });
          band(ctx, 612, 760);
        } else band(ctx, rw.base, (ROWS5[i + 1] || { base: H + 60 }).base);
        if (i === 2) { houseWin(ctx, 900, 760, 120, 100, WIN5, CAPS.hot); const yw = span(t, s.w('Want that') - .3, s.w('Want that') + .5) * (1 - .5 * span(t, s.r('3.43'), s.r('3.43') + .8));
          houseWin(ctx, 1270, 760, 92, 90, YOURS, AMBER.lit);
          if (yw > 0) halo(ctx, YOURS[0] + YOURS[2] / 2, YOURS[1] + YOURS[3] / 2, 120, .4 * yw, AMBER.lit, AMBER.core);   // hex colour: a real soft glow (rgba() strings as col only keep the core)   // yours lights up: "Want that too?"
          K.you(ctx, YOURS[0] + 20, YOURS[1] + YOURS[3] + 1, 20, { look: .3 * Math.sin(t * .7) }); }
      });
      ctx.restore();
      ctx.fillStyle = lin(ctx, 0, 0, 0, 330, [[0, rgba(P.night0, .5 * span(t, r42 - .6, r42))], [1, rgba(P.night0, 0)]]); ctx.fillRect(0, 0, W, 330);   // a soft shade under the question once we are close
      const o1 = 1 - span(t, r42 - 1.0, r42 - .6);   // gone before the town rises into it
      sayLine(ctx, t, [['For', tEv - .3], ['everybody,', tEv, .95]], 960, 170, 84, { align: 'center', out: o1 });
      caps(ctx, 'NOT ONLY THOSE WHO CAN PAY', 960, 232, span(t, tNo - .1, tNo + .35) * o1, { size: 28, col: P.cream, align: 'center', spacing: .26 });
      sayLine(ctx, t, [['Want', tWa], ['that', s.w('that too')], ['too?', s.w('too?'), .95]], 960, 170, 84, { align: 'center', out: 1 - span(t, r43 - .3, r43 + .02) });
    } };

  // ================================================================ S6 the shelf: the box arrives, nobody to hand it on
  const SH = { x0: 620, x1: 1320, y: 452 }, BX = 1010, BW = 120;
  const boxX = (t, s) => lerp(1700, BX, quartIO(span(t, s.w('shelf.') - .9, s.w('shelf.') + .05)));
  const z6 = (t, s) => 1 + .09 * ease(t, s.a - .2, s.b + .5);
  const S6 = { id: '3.44', out: { k: 'iris', lead: .45, dur: 1.05, pushA: .5, c: (t, s) => { const z = z6(t, s), mx = boxX(t, s) - BW * .22, my = SH.y - BW * .62 * .68; return [BX + (mx - BX) * z, SH.y + (my - SH.y) * z, 18 * z]; } },
    draw(ctx, t, s) {
      const tSh = s.w('shelf.'), tPr = s.w('fair price');
      ctx.save(); zoomAt(ctx, z6(t, s), BX, SH.y);
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, NIGHT.b], [.75, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      // the window: night hills outside
      const wx = 200, wy = 210, ww = 300, wh = 250; ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, P.night0], [1, mixHex(P.ind1, P.blue0, .5)]]); ctx.fillRect(wx, wy, ww, wh);
      K.stars(ctx, 61, 14, t, [wx, wy, wx + ww, wy + wh * .5], .7); ctx.fillStyle = P.night0; ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.quadraticCurveTo(wx + 120, wy + 150, wx + ww, wy + 190); ctx.lineTo(wx + ww, wy + wh); ctx.fill();
      ctx.strokeStyle = NIGHT.edge; ctx.lineWidth = 10; ctx.strokeRect(wx, wy, ww, wh); ctx.fillStyle = NIGHT.edge; ctx.fillRect(wx + ww / 2 - 4, wy, 8, wh);
      // floor, the empty desk and chair, the lamp's warm pool
      ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.fillRect(-W, 770, W * 3, H);
      K.desk(ctx, 1500, 770, 420, t, { empty: true, lamp: .8, screen: 0 });
      caps(ctx, 'NOBODY TO HAND IT ON', 1520, 830, span(t, tSh + .3, tSh + .8), { size: 24, col: INK.sub, align: 'center', spacing: .24 });
      // the shelf: a plank on two brackets, two old jars
      ctx.fillStyle = mixHex(AMBER.shade, NIGHT.a, .45); ctx.fillRect(SH.x0, SH.y, SH.x1 - SH.x0, 16); ctx.fillRect(SH.x0 + 60, SH.y + 16, 14, 50); ctx.fillRect(SH.x1 - 74, SH.y + 16, 14, 50);
      ctx.fillStyle = rgba(AMBER.lit, .3); ctx.fillRect(SH.x0, SH.y, SH.x1 - SH.x0, 2);
      for (const [jx, jh] of [[680, 70], [740, 54]]) { ctx.fillStyle = mixHex(STEEL.shade, NIGHT.a, .4); ctx.beginPath(); ctx.roundRect(jx, SH.y - jh, 44, jh, 6); ctx.fill(); }
      // the box slides in along the shelf (it leans as it brakes), its tag PRICE ✓
      const bx = boxX(t, s), brake = span(t, tSh - .25, tSh + .3), lean = -.06 * Math.sin(Math.PI * brake);
      ctx.save(); ctx.beginPath(); ctx.rect(SH.x0 - 20, 0, SH.x1 - SH.x0 + 40 + 400, H); ctx.clip();
      const res = K.medicineBox(ctx, bx, SH.y, BW, t, { rot: lean, glow: .5 * span(t, tSh, tSh + .6) }); ctx.restore();
      if (res) { const tu = span(t, tSh + .1, tSh + .6); K.priceTag(ctx, res.tag[0] + 6, res.tag[1], 240, t, { u: tu, head: 'PRICE', title: ' ' }); if (tu > 0) K.uiCheck(ctx, res.tag[0] + 6, res.tag[1] + 123, 46, GOLD.shade, span(t, tSh + .35, tSh + .8)); }
      ctx.restore();
      caps(ctx, 'A FAIR PRICE GETS IT TO THE SHELF', 960, 200, span(t, tPr - .1, tPr + .4), { size: 30, col: P.cream, align: 'center', spacing: .24 });
    } };

  // ================================================================ S7 just a press release
  const CLW = [300, 588, 64, 36];   // the clinic window in S8 this sheet shrinks into
  const S7 = { id: '3.45', out: { k: 'pull', lead: .4, dur: 1.15, win: CLW, fadeFrom: .6, fadeTo: .97 },
    draw(ctx, t, s) {
      const tPe = s.w('people'), tDe = s.w('deliver'), tPr = s.w('press release'), u = span(t, s.a - .3, s.a + .5);
      K.ground(ctx, t, { glow: [900, 460, 1000, .42], stars: 20, seed: 53 });
      ctx.save(); zoomAt(ctx, 1 + .04 * span(t, s.a, s.b), 900, 480);
      K.doc(ctx, t, { x: 470, y: 150, w: 760, h: 620, u, rot: -.012, seed: 7, head: 'PRESS RELEASE · FOR IMMEDIATE RELEASE', title: 'A new cure is here', lines: ['', '', '', '', ''], size: 26 });
      if (u > 0) K.capsule(ctx, 1080, 330, 150, -.5, t, { flat: true, a: clamp(u * 3) });
      // where a person should stand: only a dashed outline (nobody carries it)
      const pk = span(t, tPe - .2, tPe + .4); if (pk > 0) {
        ctx.save(); ctx.globalAlpha *= pk; sketchOf(ctx, 1, (c) => K.person(c, 1520, 760, 360, { pose: 'stand', dir: -1, light: 1, back: .5, look: -.2 + .05 * Math.sin(t * .8) }), { box: [1360, 360, 330, 420], col: STEEL.lit });
        ctx.setLineDash([10, 9]); ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(1520, 770, 110, 14, 0, 0, 7); ctx.stroke(); ctx.restore();
        caps(ctx, 'NOBODY TO DELIVER IT', 1520, 822, span(t, tDe - .2, tDe + .3), { size: 22, col: STEEL.lit, align: 'center', spacing: .24 });
      }
      ctx.restore();
      K.stamp(ctx, 'JUST A PRESS RELEASE', 850, 600, span(t, tPr - .05, tPr + .35), { col: STEEL.shade, size: 44, rot: -.08 });
    } };

  // ================================================================ S8 who carries it to the door?
  const DOOR = [1412, 444, 18, 32], DF = [DOOR[0] + 9, DOOR[1] + 16];
  const z8 = (t, s) => 1 + .05 * span(t, s.a, s.b) + .22 * ease(t, s.w('carries') - .2, s.b + .6);
  const S8 = { id: '3.46', out: { k: 'portal', lead: .5, dur: 1.2, ease: sineIO, fadeTo: .3, win: (t, s) => { const z = z8(t, s); return [DF[0] + (DOOR[0] - DF[0]) * z, DF[1] + (DOOR[1] - DF[1]) * z, DOOR[2] * z, DOOR[3] * z]; } },
    draw(ctx, t, s) {
      const tDo = s.w('door?'), z = z8(t, s);
      ctx.save(); zoomAt(ctx, z, DF[0], DF[1]);
      ctx.fillStyle = lin(ctx, 0, -300, 0, 640, [[0, P.night0], [.6, P.ind0], [1, mixHex(P.ind1, P.blue0, .5)]]); ctx.fillRect(-W, -H, W * 3, H * 2);
      K.stars(ctx, 71, 120, t, [-200, -200, W + 200, 420], .7);
      const hill = (y0, amp, f, ph, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-W, H * 2); for (let x = -400; x <= W + 400; x += 40) ctx.lineTo(x, y0 - amp * Math.sin(x * f + ph)); ctx.lineTo(W * 2, H * 2); ctx.closePath(); ctx.fill(); };
      hill(470, 40, .004, 1.2, mixHex(P.blue1, P.ind1, .5)); hill(520, 50, .003, 2.6, mixHex(P.ind1, P.night1, .4));
      // the far house and its lit door (the door c06 opens in)
      const glow = .7 + .2 * Math.sin(t * 1.7) ** 2; ctx.fillStyle = mixHex(P.night1, P.ind0, .2); ctx.fillRect(1384, 424, 76, 52); ctx.beginPath(); ctx.moveTo(1376, 426); ctx.lineTo(1422, 398); ctx.lineTo(1468, 426); ctx.fill();
      halo(ctx, DF[0], DF[1], 80, .45 * glow, rgba(AMBER.lit, 1), AMBER.core); ctx.fillStyle = mixHex(AMBER.lit, AMBER.core, .4); ctx.fillRect(...DOOR);
      hill(640, 70, .0026, .4, mixHex(P.ind0, P.night0, .45)); hill(780, 60, .002, 3.1, mixHex(P.night1, P.night0, .4));
      // the long path from the clinic over the hills to that door
      const pu = span(t, s.a - .2, s.w('carries') + .6); ctx.save(); ctx.strokeStyle = rgba(P.cream, .22); ctx.lineCap = 'round'; ctx.setLineDash([2, 18]); ctx.lineDashOffset = -t * 14; ctx.lineWidth = 7; ctx.globalAlpha *= sineIO(pu) * (1 - span(t, s.b - .75, s.b - .3));
      ctx.beginPath(); ctx.moveTo(420, 668); ctx.bezierCurveTo(700, 760, 820, 560, 1020, 600); ctx.bezierCurveTo(1220, 640, 1250, 500, DF[0], DOOR[1] + DOOR[3] + 4); ctx.stroke(); ctx.restore();
      // the clinic (its window is the sheet we came from), a small gold cross
      ctx.fillStyle = mixHex(P.night1, P.ind0, .3); ctx.fillRect(250, 560, 200, 110); ctx.fillRect(240, 548, 220, 16);
      halo(ctx, CLW[0] + 32, CLW[1] + 18, 90, .45, rgba(CAPS.lit, 1), CAPS.core); ctx.fillStyle = mixHex(PAPER.lit, CAPS.hot, .5); ctx.fillRect(...CLW);
      ctx.fillStyle = rgba(GOLD.lit, .8); ctx.fillRect(399, 590, 8, 26); ctx.fillRect(390, 599, 26, 8);
      ctx.restore();
      sayLine(ctx, t, [['Who', s.w('Who carries')], ['carries', s.w('carries')], ['it', s.w('it to')], ['to', s.w('to the')], ['the', s.w('the door')], ['door?', tDo, .95]], 960, 236, 72, { align: 'center', out: 1 - span(t, s.b - .5, s.b - .2) });
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8];
}
