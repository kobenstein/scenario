// Film 82 · c09 ACT 6 "The plans on the table" (6.01–6.22). Ends on a HARD CUT into mid-roll 3.
// S43 '6.01' A DREAM: the share ring hangs in the clouds like a moon            carrier: PULL: the sky shrinks onto the first plan card →
// S44 '6.02' ON THE TABLE: plan cards land on a dark plane one after another; 6.03 they carry plates of A.I. companies
//                                                                     carrier: PORTAL into the OPENAI card →
// S45 '6.04' OPENAI "PUBLIC WEALTH FUND"; 6.05 a fund with a growth line, drops to people: RETURNS TO PEOPLE; 6.06 HOW? · WHO? STILL OPEN
//                                                                     carrier: IRIS out of the fund's drop →
// S46 '6.07' ANTHROPIC: a ring of shares, 5 % gold: PUBLIC BENEFIT FUND; 6.08 the value line climbs, the slice grows: MORE IF SHARES CLIMB;
//    6.09 stamp PENDING                                                carrier: PULL into the promise card of S47 →
// S47 '6.10' WHY NOW?; 6.11 a stock line runs toward a gate: STOCK MARKET DEBUT; 6.12 the promise card shines just before the gate
//                                                                     carrier: IRIS out of the shine →
// S48 '6.13' NOT ONE SIDE: the ring idea between LEFT and RIGHT; 6.14 a street of houses at night, plate PRESIDENT TRUMP · USA: a stake line
//    from the companies to every house: DIVIDEND TO HOUSEHOLDS · DETAILS OPEN   carrier: PAN right →
// S49 '6.15' SEN. BERNIE SANDERS · USA: half a ring, 50 %; 6.16 a small film frame: EARLIER FILM; 6.17 SOUTH KOREA · GOVERNMENT
//    "AI NATIONAL DIVIDEND"; 6.18 four arrows LEFT · RIGHT · EAST · WEST converge on the ring       carrier: PULL into the plan card →
// S50 '6.19' PROMISE vs CONTRACT: 6.20 the empty signature line; 6.21 a small amber hook on every card: A CATCH
//                                                                     carrier: PORTAL into the hook →
// S51 '6.22' A CENT: you on the rooftop, one gold drop hangs above you and does not fall.  → HARD CUT (mid-roll 3)
import * as K from '../lib/f82_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL, PAPER } = K;
const { lab, env, push, zoomAt, zr, head } = K;
const PL = { y0: 560, y1: 1080, w0: 1500, w1: 3000 };

function clouds(ctx, t, a = 1) {
  const r = K.prng(23); ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 9; i++) { const x = ((r() * 2400 + t * (6 + r() * 8)) % 2600) - 340, y = 180 + r() * 520, w = 300 + r() * 420, h = 40 + r() * 50;
    ctx.fillStyle = rgba(K.mixHex('#3a4778', '#8a86b8', r()), .35 + .3 * r()); ctx.beginPath(); ctx.ellipse(x, y, w / 2, h / 2, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x - w * .18, y - h * .4, w * .22, h * .55, 0, 0, 7); ctx.fill(); }
  ctx.restore();
}

export default async function c09(Tm, R) {
  // ================================================================ S43 A DREAM
  const S43 = { id: '6.01', out: { k: 'pull', lead: .5, dur: 1.4, win: [380, 560, 220, 124] },
    draw(ctx, t, s) {
      const z = push(t, s, .06);
      ctx.save(); zoomAt(ctx, z, 960, 420);
      K.sky(ctx, t, { hor: 900, stars: 110 });
      K.ring(ctx, t, { x: 960, y: 400, R: 190, r0: 80, n: 12, u: 1, a: .95 });
      clouds(ctx, t, 1);
      ctx.restore();
      lab(ctx, 'A DREAM?', 960, 700, env(t, s.a + .3, s.b + 1, .5), { size: 34, col: P.cream });
    } };

  // ================================================================ S44 ON THE TABLE
  const CARDS = [[.22, .45, 'OPENAI', -.05], [.42, .3, 'ANTHROPIC', .03], [.62, .5, 'USA', -.02], [.8, .35, 'SOUTH KOREA', .05]];
  const cardAt = (i) => { const [u, v] = CARDS[i]; return K.planeAt(PL, u, v); };
  const S44 = { id: '6.02', out: { k: 'portal', lead: .5, dur: 1.3, win: (() => { const [x, y, k] = cardAt(0); const w = 300 * k * 1.15; return [x - w * .42, y - w * .3, w * .84, w * .84 * 9 / 16]; })() },
    draw(ctx, t, s) {
      const t3 = s.r('6.03'), z = push(t, s, .05);
      K.ground(ctx, t, { glow: [960, 420, 1000, .28], stars: 50 });
      ctx.save(); zoomAt(ctx, z, 960, 600);
      K.plane(ctx, t, PL);
      CARDS.forEach(([u, v, plate, rot], i) => { const [x, y, k] = K.planeAt(PL, u, v), ta = s.a + .2 + i * .7; K.planCard(ctx, t, { x, y: y - 40 * k, w: 300 * k * 1.15, u: span(t, ta, ta + .8), plate: span(t, t3 + i * .25, t3 + .4 + i * .25) > .5 ? plate : '', title: '', rot, seed: 30 + i, lines: 5 }); });
      ctx.restore();
      lab(ctx, 'ON THE TABLE', 960, 230, env(t, s.w('landed', 0, s.a + 2) - .1, t3, .4), { size: 32, col: GOLD.lit });
      lab(ctx, 'FROM THE BUILDERS', 960, 230, env(t, t3 + .3, s.b + 1, .4), { size: 32, col: P.cream });
    } };

  // ================================================================ S45 OPENAI · PUBLIC WEALTH FUND · STILL OPEN
  const S45 = { id: '6.04', out: { k: 'iris', lead: .45, dur: 1.2, c: [1240, 420, 24] },
    draw(ctx, t, s) {
      const t5 = s.r('6.05'), t6 = s.r('6.06'), z = push(t, s, .04), mv = sineIO(span(t, t5 - .3, t5 + .7));
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      K.planCard(ctx, t, { x: lerp(960, 520, mv), y: 470, w: lerp(520, 400, mv), u: 1, plate: 'OPENAI', title: '“PUBLIC WEALTH FUND”', seed: 30, lines: 4, rot: -.02 });
      const fu = span(t, t5 - .1, t5 + .8);
      if (fu > 0) { const fr = K.fund(ctx, t, { x: 1240, y: 640, w: 200, h: 230, level: lerp(.2, .65, span(t, t5, t5 + 4)), a: fu });
        ctx.strokeStyle = rgba(GOLD.lit, .9 * fu); ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 40 * span(t, t5 + .3, t5 + 2.4); i++) { const q = i / 40, x = 1040 + q * 400, y = 360 - q * q * 150 + 6 * Math.sin(q * 14); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
        const du = span(t, s.w('returns', 0, t5 + 3.2), s.w('returns', 0, t5 + 3.2) + 1); if (du > 0) for (let i = 0; i < 5; i++) { const ph = (t * .4 + i / 5) % 1; K.drop(ctx, lerp(fr.tap[0], 1420 + i * 70, ph), lerp(fr.tap[1], 760, ph) - 70 * Math.sin(Math.PI * ph), 7, du * Math.sin(Math.PI * ph)); K.mini(ctx, 1420 + i * 70, 820, 70, NIGHT.d, .5 * du); } }
      ctx.restore();
      lab(ctx, 'A STAKE IN A.I.', 1240, 260, env(t, s.w('stake', 0, t5 + 1.1) - .1, t6, .4), { size: 26, col: GOLD.lit });
      lab(ctx, 'RETURNS TO PEOPLE', 1500, 880 - 70, env(t, s.w('returns', 0, t5 + 3.2), t6 + .1, .4), { size: 24, col: P.cream });
      head(ctx, 'HOW?', 1150, 230, 80, env(t, t6 - .05, s.b + 1, .4)); head(ctx, 'WHO?', 1420, 230, 80, env(t, s.w('who', 0, t6 + 1.3) - .05, s.b + 1, .4));
      lab(ctx, 'STILL OPEN', 1290, 300, env(t, s.w('still open', 0, t6 + 2.5) - .1, s.b + 1, .4), { size: 28, col: AMBER.lit });
    } };

  // ================================================================ S46 ANTHROPIC · 5 % · IN THE FUND
  const RG = { x: 1080, y: 480, R: 230, r0: 96 };
  const S46 = { id: '6.07', out: { k: 'pull', lead: .5, dur: 1.4, win: [856, 540, 208, 117] },
    draw(ctx, t, s) {
      const t8 = s.r('6.08'), t9 = s.r('6.09'), z = push(t, s, .05), grow = sineIO(span(t, t8 + .6, t8 + 2.6));
      K.ground(ctx, t, { glow: [RG.x, RG.y, 900, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      K.nameplate(ctx, 'ANTHROPIC', 440, 260, span(t, s.a, s.a + .6), { size: 32 });
      const n = 20, ru = span(t, s.a + .2, s.a + 1.2); K.ring(ctx, t, { ...RG, n, u: ru, col: STEEL.base, dim: .3, rot: -Math.PI / 2 - Math.PI / n, swell: { i: 0, k: .1 * grow }, lit: 0, litU: span(t, s.w('five percent', 0, s.a + 1.2) - .1, s.w('five percent', 0, s.a + 1.2) + .5) });
      head(ctx, [['5 %', .7]], 440, 470, 140, span(t, s.w('five percent', 0, s.a + 1.2) - .1, s.w('five percent', 0, s.a + 1.2) + .5));
      // the value line climbs (6.08)
      const vl = span(t, t8 + .2, t8 + 2.4); if (vl > 0) { ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 40 * vl; i++) { const q = i / 40, x = 1440 + q * 360, y = 700 - q * q * 380 + 8 * Math.sin(q * 11); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
      ctx.restore();
      lab(ctx, 'PUBLIC BENEFIT FUND', 440, 590, env(t, s.w('public benefit', 0, s.a + 3.2) - .1, s.b + 1, .4), { size: 26, col: GOLD.lit });
      lab(ctx, 'MORE IF SHARES CLIMB', 1600, 780, env(t, t8 + .5, s.b + 1, .4), { size: 24, col: P.cream });
      K.gstamp(ctx, 'IN THE FUND', 1080, 480, span(t, s.w('already', 0, t9 + .8) - .1, s.w('already', 0, t9 + .8) + .4), { size: 46 });
    } };

  // ================================================================ S47 WHY NOW? · STOCK MARKET DEBUT · THE SHINE
  // The promise card is there from the first frame: S46 (the 5 % ring) shrinks onto it (pull). WHY NOW? rises above it; 6.11 a stock line
  // runs toward a gate and the card rides it; 6.12 the card shines just before the gate (carrier: IRIS out of the shine).
  const CW = 240, promAt = (t, s) => { const t11 = s.r('6.11'), m = sineIO(span(t, t11 + .9, t11 + 3.0)); return { x: lerp(960, 1290, m), y: lerp(600, 430, m), w: lerp(CW, 200, m), m }; };
  const S47 = { id: '6.10', out: { k: 'iris', lead: .45, dur: 1.2, c: (t, h) => { const c = promAt(t, h); return [c.x, c.y, 40]; } },
    draw(ctx, t, s) {
      const t11 = s.r('6.11'), t12 = s.r('6.12'), z = push(t, s, .05), mv = sineIO(span(t, t11 - .4, t11 + .6)), wn = s.w('why now', 0, s.a + 1.4);
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      head(ctx, 'WHY NOW?', lerp(960, 420, mv), lerp(250, 200, mv), lerp(120, 80, mv), span(t, wn - .2, wn + .4));
      const lu = span(t, t11 + .1, t11 + 2.6);
      if (lu > 0) { ctx.strokeStyle = rgba(STEEL.lit, .85); ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 60 * lu; i++) { const q = i / 60, x = 200 + q * 1250, y = 720 - q * 260 - 30 * Math.sin(q * 9) * (1 - q); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
        K.gate(ctx, t, 1560, 640, 200, 0, { a: span(t, t11 + .3, t11 + 1) }); }
      const c = promAt(t, s), gw = s.w('generous', 0, t12 + .3);
      K.planCard(ctx, t, { x: c.x, y: c.y, w: c.w, u: 1, plate: 'PROMISE', title: '', seed: 33, lines: 5, shine: span(t, gw - .1, gw + .8), rot: lerp(-.02, .04, c.m) });
      ctx.restore();
      lab(ctx, 'STOCK MARKET DEBUT', 1560, 760, env(t, s.w('stock market', 0, t11 + 2) - .2, s.b + 1, .4), { size: 26, col: STEEL.lit });
      lab(ctx, 'ONE MONTH BEFORE', 1560, 810, env(t, s.w('stock market', 0, t11 + 2) + .1, s.b + 1, .4), { size: 22, col: P.cream });
    } };

  // ================================================================ S48 NOT ONE SIDE · THE STREET OF HOUSES
  const S48 = { id: '6.13', out: { k: 'fn', lead: .5, dur: 1.3, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const t14 = s.r('6.14'), z = push(t, s, .04), st = sineIO(span(t, t14 - .3, t14 + 1.0));
      ctx.save(); zoomAt(ctx, z, 960, 520);
      K.sky(ctx, t, { hor: 820, stars: 90 });
      const hs = K.houses(ctx, t, { y: lerp(1300, 820, st), n: 9, gold: (i) => span(t, s.w('households', 0, t14 + 5.8) - .3 + i * .1, s.w('households', 0, t14 + 5.8) + .3 + i * .1) });
      const ry = lerp(470, 260, st), rr = lerp(170, 110, st);
      K.ring(ctx, t, { x: 960 + 40 * Math.sin(t * .8) * (1 - st), y: ry, R: rr, r0: rr * .42, n: 12, u: 1 });
      const tl = span(t, s.w('public stake', 0, t14 + 2.6) - .2, s.w('public stake', 0, t14 + 2.6) + 1.6); if (tl > 0) hs.forEach((h, i) => K.thread(ctx, [960, ry + rr * .9], [h[0], h[1] + lerp(1300, 820, st) - 820], span(tl, i * .06, i * .06 + .5), { sag: 30, w: 1.6 }));
      ctx.restore();
      head(ctx, 'LEFT', 360, 470, 96, env(t, s.a + .3, t14 - .1, .4) * (1 - st)); head(ctx, 'RIGHT', 1560, 470, 96, env(t, s.a + .5, t14 - .1, .4) * (1 - st));
      K.nameplate(ctx, 'PRESIDENT TRUMP · USA', 960, 120, env(t, s.w('President', 0, t14 + 1.2) - .2, s.b + 1, .5), { size: 24 });
      lab(ctx, 'DIVIDEND TO HOUSEHOLDS', 960, 440, env(t, s.w('households', 0, t14 + 5.8) - .1, s.b + 1, .4), { size: 28, col: GOLD.lit });
      lab(ctx, 'DETAILS OPEN', 960, 490, env(t, s.w('details', 0, t14 + 7.7) - .1, s.b + 1, .4), { size: 22, col: AMBER.lit });
    } };

  // ================================================================ S49 SANDERS · EARLIER FILM · SOUTH KOREA · FOUR ARROWS
  const S49 = { id: '6.15', out: { k: 'pull', lead: .5, dur: 1.4, win: [860, 330, 200, 113] },
    draw(ctx, t, s) {
      const t16 = s.r('6.16'), t17 = s.r('6.17'), t18 = s.r('6.18'), z = push(t, s, .04), conv = sineIO(span(t, t18 - .2, t18 + 1.6));
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      // Sanders: half a ring
      const su = env(t, s.a, t18 + .2, .5) * (1 - conv);
      if (su > 0) { K.nameplate(ctx, 'SEN. BERNIE SANDERS · USA', 480, 220, su, { size: 22 }); K.ring(ctx, t, { x: 480, y: 470, R: 170, r0: 70, n: 12, u: 1, a: su, lit: -1, rot: -Math.PI / 2 - Math.PI / 12, col: STEEL.base, dim: .3 });
        const hu = span(t, s.w('half', 0, s.a + 2.7) - .2, s.w('half', 0, s.a + 2.7) + .8); for (let k = 0; k < 6; k++) { const pts = K.wedge(k, 12, { x: 480, y: 470, R: 170, r0: 70, rot: -Math.PI / 2 - Math.PI / 12 + t * .015 }); ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = rgba(GOLD.lit, .8 * clamp(hu * 6 - k) * su); ctx.fill(); }
        head(ctx, [['50 %', .7]], 480, 760, 90, hu * su); }
      // the earlier film (a small frame)
      const fu = env(t, t16 + .1, t18 + .2, .5) * (1 - conv); if (fu > 0) { ctx.save(); ctx.globalAlpha *= fu; ctx.fillStyle = NIGHT.a; ctx.fillRect(820, 560, 280, 158); ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2; ctx.strokeRect(820, 560, 280, 158); ctx.fillStyle = rgba(P.cream, .8); ctx.beginPath(); ctx.moveTo(945, 610); ctx.lineTo(985, 639); ctx.lineTo(945, 668); ctx.closePath(); ctx.fill(); ctx.restore(); K.caps(ctx, 'EARLIER FILM', 960, 760, fu, { size: 22, col: P.cream, align: 'center' }); }
      // South Korea
      const ku = env(t, t17, t18 + .2, .5) * (1 - conv); if (ku > 0) { K.nameplate(ctx, 'SOUTH KOREA · POLICY CHIEF', 1440, 220, ku, { size: 22 }); K.planCard(ctx, t, { x: 1440, y: 500, w: 260, u: span(t, t17 + .2, t17 + .9) * ku, plate: '', title: '“AI NATIONAL DIVIDEND”', seed: 41, rot: .03 }); }
      // the four arrows converge on one ring
      if (conv > 0) { K.ring(ctx, t, { x: 960, y: 470, R: 160, r0: 68, n: 12, u: conv });
        [[[300, 470], 'LEFT'], [[1620, 470], 'RIGHT'], [[960, 140], 'EAST'], [[960, 800], 'WEST']].forEach(([p, w], i) => { const a2 = [lerp(p[0], 960, .62), lerp(p[1], 470, .62)]; K.arrow(ctx, p, a2, span(t, t18 + i * .3, t18 + .6 + i * .3), { col: GOLD.lit, w: 3 }); K.caps(ctx, w, p[0], p[1] + (i === 3 ? 40 : -24), span(t, t18 + i * .3, t18 + .5 + i * .3), { size: 26, col: P.cream, align: 'center' }); }); }
      ctx.restore();
      lab(ctx, 'THE SAME ANSWER', 960, 860 - 30, env(t, s.w('same answer', 0, t18 + 3.4) - .2, s.b + 1, .4), { size: 26, col: GOLD.lit });
    } };

  // ================================================================ S50 PROMISE vs CONTRACT · A CATCH
  const S50 = { id: '6.19', out: { k: 'portal', lead: .5, dur: 1.3, win: [1290, 400, 120, 68] },
    draw(ctx, t, s) {
      const t20 = s.r('6.20'), t21 = s.r('6.21'), z = push(t, s, .05);
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      K.planCard(ctx, t, { x: 620, y: 470, w: 330, u: span(t, s.a - .1, s.a + .6), plate: 'PROMISE', title: '', seed: 50, rot: -.03, hook: span(t, t21 + .3, t21 + 1.0) });
      K.planCard(ctx, t, { x: 1300, y: 470, w: 330, u: span(t, s.w('contracts', 0, s.a + 1.7) - .3, s.w('contracts', 0, s.a + 1.7) + .4), plate: 'CONTRACT', title: '', seed: 51, rot: .03, hook: span(t, t21 + .6, t21 + 1.3) });
      const su = span(t, t20, t20 + .8); if (su > 0) { K.emptyLine(ctx, t, 1300, 640, 220, su, PAPER.ink); }
      ctx.restore();
      lab(ctx, 'NOBODY HAS SIGNED', 960, 820 - 30, env(t, t20 + .3, t21, .4), { size: 28, col: P.cream });
      lab(ctx, 'A CATCH', 960, 820 - 30, env(t, t21 + .5, s.b + 1, .4), { size: 30, col: AMBER.lit });
    } };

  // ================================================================ S51 A CENT
  const S51 = { id: '6.22', out: { k: 'cut' },
    draw(ctx, t, s) {
      const z = lerp(1.5, 1.42, sineIO(span(t, s.a, s.b)));
      ctx.save(); zoomAt(ctx, z, 470, 720);
      K.world(ctx, t, { globe: { mine: 0 }, you: { look: .9 } });
      const y = 560 + 6 * Math.sin(t * 2.2); K.drop(ctx, 470, y, 16, 1); K.halo(ctx, 470, y, 120, .3, GOLD.lit, GOLD.core);
      ctx.restore();
      lab(ctx, 'A CENT?', 470, 260, env(t, s.w('cent', 0, s.a + 1.8) - .2, s.b + 1, .4), { size: 34, col: P.cream });
    } };

  return [S43, S44, S45, S46, S47, S48, S49, S50, S51];
}
