// Film 82 · c10 ACT 7 "The one condition" (7.01–7.18). Starts on a HARD CUT after mid-roll 3.
// S52 '7.01' THE GAP: the night square, the fund on one side, you on the other, the pipe between them has a GAP; 7.02 a bigger block closes
//    around the fund: ANTHROPIC OWNS IT; 7.03 the years tick 2030 · 2040 · 2050, the gap stays dry     carrier: PULL into the globe (S53) →
// S53 '7.04' ONE COUNTRY · EVERYWHERE (W): the globe, one country's patch lights, while the tiles stream in from everywhere
//                                                                     carrier: IRIS out of the patch →
// S54 '7.05' ONE CONDITION: one gold tile grows and shows a 1         carrier: IRIS out of the 1 into the ring over the square →
// S55 '7.06' THE SAME SHARE: the square, a ring of equal slices over it; 7.07 one slice swells toward a briefcase, snaps back: NOT MORE FOR
//    LAWYERS; 7.08 one swells toward a platform block, snaps back: NOT MORE FOR PLATFORMS; 7.09 EQUAL · LIKE ALASKA; 7.10 drops leave the
//    ring: PAID OUT; 7.11 the ring turns to glass: IN THE OPEN              carrier: PULL into the stream over the city →
// S56 '7.12' OBJECTION; 7.13 the stream runs free from the globe into the machine; 7.14 a toll bar drops on it, it slows: A PRICE; 7.15
//    SHARE ≠ PRICE: the bar lifts; 7.16 the pages flow free: LEARNING STAYS FREE   carrier: PORTAL into the machine's port →
// S57 '7.17' GROWTH: the machine's growth line runs on, dashed, into the future, and is cut into slices; 7.18 the slices close into a ring
//    around the machine's earnings: WHO OWNS A PIECE?
// Hand-over to c11 (8.01): PULL: the ring shrinks onto the globe on the horizon of the rooftop.
import * as K from '../lib/f82_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL, PAPER } = K;
const { lab, env, push, zoomAt, zr, head } = K;

export default async function c10(Tm, R) {
  // ================================================================ S52 THE GAP · ANTHROPIC OWNS IT · THE YEARS
  const FD = { x: 560, y: 700, w: 210, h: 250 }, YOU = [1400, 790];
  const S52 = { id: '7.01', pre: (R, T) => R['7.01'] - T.MR(3), out: { k: 'pull', lead: .5, dur: 1.4, win: [900, 300, 240, 135] },
    draw(ctx, t, s) {
      const t2 = s.r('7.02'), t3 = s.r('7.03'), z = push(t, s, .04, 1.0);
      ctx.save(); zoomAt(ctx, z, 960, 600);
      K.square(ctx, t, { hor: 540, rows: 6, per: 26, h: 80, yN: 880, dim: .4, skip: (i, px, py) => (Math.abs(px - FD.x) < 200 || Math.abs(px - YOU[0]) < 90) && py > 600 });
      const fr = K.fund(ctx, t, { ...FD, level: lerp(.4, .85, span(t, t3, s.b)), owner: span(t, s.w('owns', 0, t2 + 3.5) - .6, s.w('owns', 0, t2 + 3.5) + .2), glass: 0 });
      K.pipe(ctx, t, fr.tap, [YOU[0] - 90, YOU[1] - 110], { gap: span(t, s.a + .5, s.a + 1.4), flow: 1 });
      K.du(ctx, YOU[0], YOU[1], 150, { pose: 'look', look: .2, hood: false, light: -1, back: .5, dir: -1 });
      ctx.restore();
      lab(ctx, 'GAP', 980, 520, env(t, s.w('gap', 0, s.a + 1) - .1, t2, .4), { size: 34, col: AMBER.lit });
      lab(ctx, 'FUND', FD.x, 380, env(t, s.w('fund', 0, s.a + 1.8) - .1, t2, .4), { size: 26, col: GOLD.lit });
      lab(ctx, 'PAYOUT', YOU[0], 560, env(t, s.w('payout', 0, s.a + 2.6) - .1, t2, .4), { size: 26, col: P.cream });
      lab(ctx, 'ANTHROPIC OWNS IT', FD.x, 260, env(t, s.w('owns', 0, t2 + 3.5) - .2, t3 + .2, .4), { size: 30, col: STEEL.lit });
      const yr = Math.min(2, Math.floor(span(t, t3 + .3, t3 + 3) * 2.999)); head(ctx, [[['2030', '2040', '2050'][yr], .5]], 980, 300, 96, env(t, t3 + .2, s.b + 1, .4));
    } };

  // ================================================================ S53 ONE COUNTRY · EVERYWHERE
  const G = { x: 820, y: 470, r: 330 };
  const S53 = { id: '7.04', out: { k: 'iris', lead: .45, dur: 1.2, c: [G.x - 60, G.y - 120, 30] },
    draw(ctx, t, s) {
      const z = push(t, s, .05), pu = span(t, s.w('one country', 0, s.a + 2.2) - .3, s.w('one country', 0, s.a + 2.2) + .6), ev = span(t, s.w('everywhere', 0, s.a + 5) - 1.2, s.w('everywhere', 0, s.a + 5) + .3);
      ctx.save(); zoomAt(ctx, z, 960, 480);
      K.sky(ctx, t, { hor: 1000, stars: 120 });
      K.hull(ctx, t, { x: 1620, y: 470, r: 170, glow: .8, feed: .8 });
      const sp = -.25 + t * .03; K.globe(ctx, t, { ...G, spin: sp, bite: .4, patch: pu, patchAt: [.3 + .03 * Math.sin(t * .1) - sp * 0, .55], stream: 1, to: [1630, 470], speed: .2 });
      // streams from tiles everywhere (several thin streams from around the globe)
      if (ev > 0) for (let k = 0; k < 7; k++) { const an = -1.2 + k * .5, p0 = [G.x + Math.cos(an) * G.r * .9, G.y + Math.sin(an) * G.r * .9]; K.streamTo(ctx, t + k * 1.7, p0, [1630, 470], ev, { n: 26, size: 7, speed: .16, spread: 30 }); }
      ctx.restore();
      lab(ctx, 'ONE COUNTRY', 520, 170, env(t, s.w('one country', 0, s.a + 2.2) - .1, s.b + 1, .4), { size: 30, col: GOLD.lit });
      lab(ctx, 'EVERYWHERE', 1380, 790, env(t, s.w('everywhere', 0, s.a + 5) - .2, s.b + 1, .4), { size: 30, col: P.cream });
    } };

  // ================================================================ S54 ONE CONDITION
  // The lit patch of S53 opens (iris) onto ONE gold tile of the globe in the middle of the frame; on "one condition" it grows and shows a 1.
  const S54 = { id: '7.05', out: { k: 'iris', lead: .45, dur: 1.2, c: [960, 470, 60] },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 470, 1000, .32], stars: 40 });
      const z = push(t, s, .06), oc = s.w('one condition', 0, s.a + 1.5), k = sineIO(span(t, oc - .35, oc + .45));
      ctx.save(); zoomAt(ctx, z, 960, 470);
      K.halo(ctx, 960, 470, 260 + 80 * k + 22 * Math.sin(t * 1.1), .35 + .15 * k + .04 * Math.sin(t * .8), GOLD.lit, GOLD.core);   // the light breathes
      K.dust(ctx, 705, 150, 960, 470, 250, 200, t, .5 + .3 * k, GOLD.lit);   // gold dust around the tile: the hold stays alive
      ctx.save(); ctx.translate(960, 470); ctx.rotate(lerp(.18, 0, k) + .035 * Math.sin(t * .7)); const sz = lerp(120, 210, k), r = lerp(10, sz * .1, k);
      ctx.fillStyle = K.lin(ctx, -sz / 2, -sz / 2, sz / 2, sz / 2, [[0, GOLD.core], [.45, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(-sz / 2, -sz / 2, sz, sz, r); ctx.fill();
      ctx.restore();
      head(ctx, [['1', .2]], 960, 470 + 62, 170, k, { col: GOLD.deep, glow: false });
      ctx.restore();
      lab(ctx, 'ONE CONDITION', 960, 720, env(t, s.w('condition', 0, s.a + 1.9) - .1, s.b + 1, .4), { size: 34, col: GOLD.lit });
    } };

  // ================================================================ S55 THE SAME SHARE · NOT MORE FOR … · PAID OUT · IN THE OPEN
  const RG = { x: 960, y: 250, R: 280, r0: 118, squash: .42 };
  const S55 = { id: '7.06', out: { k: 'pull', lead: .5, dur: 1.4, win: [1060, 300, 220, 124] },
    draw(ctx, t, s) {
      const t7 = s.r('7.07'), t8 = s.r('7.08'), t9 = s.r('7.09'), t10 = s.r('7.10'), t11 = s.r('7.11'), z = push(t, s, .04, 1.0);
      const sw1 = Math.sin(Math.PI * span(t, t7 + .2, t7 + 1.5)), sw2 = Math.sin(Math.PI * span(t, t8 + .2, t8 + 1.5));
      ctx.save(); zoomAt(ctx, z, 960, 520);
      const pe = K.square(ctx, t, { hor: 560, rows: 7, per: 24, h: 100, lit: (i) => .5 * span(t, t10 + .3 + (i % 9) * .1, t10 + 1.3 + (i % 9) * .1) });
      const cen = K.ring(ctx, t, { ...RG, n: 12, u: span(t, s.a - .4, s.a + .8), swell: sw1 > 0 ? { i: 9, k: .35 * sw1 } : { i: 3, k: .35 * sw2 }, glass: span(t, t11 + .2, t11 + 1.2) });
      // the briefcase (lawyers) and the platform block, each pulls at one slice
      const bu = env(t, t7, t8 + .1, .4); if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu; ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.roundRect(300, 360, 120, 86, 8); ctx.fill(); ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(335, 336, 50, 30, 8); ctx.stroke(); ctx.restore(); }
      const pu = env(t, t8, t9 + .1, .4); if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; ctx.fillStyle = K.mixHex(NIGHT.c, NIGHT.d, .5); ctx.fillRect(1500, 250, 140, 230); for (let j = 0; j < 4; j++) { ctx.fillStyle = rgba('#e9cf98', .5); ctx.fillRect(1520, 270 + j * 52, 40, 30); ctx.fillRect(1580, 270 + j * 52, 40, 30); } ctx.restore(); }
      // paid out: drops leave the slices down to the people
      const du = span(t, t10 + .1, t10 + 1.0) * (1 - span(t, s.b - .8, s.b)); if (du > 0) cen.forEach((c, k) => { if (!c) return; for (let j = 0; j < 2; j++) { const ph = (t * .35 + k / 12 + j / 2) % 1, p = pe[(k * 31 + j * 17) % pe.length]; if (!p) continue; K.drop(ctx, lerp(c[0], p[0], ph), lerp(c[1], p[1] - p[2], ph), 6, du * Math.sin(Math.PI * ph)); } });
      // in the open: watchers around the glass ring; company plates stay outside
      ctx.restore();
      lab(ctx, 'THE SAME SHARE', 960, 470, env(t, s.a + .3, t7, .4), { size: 32, col: GOLD.lit });
      lab(ctx, 'NOT MORE FOR LAWYERS', 960, 470, env(t, t7 + .1, t8, .4), { size: 30, col: P.cream });
      lab(ctx, 'NOT MORE FOR PLATFORMS', 960, 470, env(t, t8 + .1, t9, .4), { size: 30, col: P.cream });
      lab(ctx, 'EQUAL · LIKE ALASKA', 960, 470, env(t, t9 + .1, t10, .4), { size: 32, col: GOLD.lit });
      lab(ctx, 'PAID OUT', 960, 470, env(t, t10 + .1, t11, .4), { size: 32, col: GOLD.lit });
      lab(ctx, 'IN THE OPEN', 960, 470, env(t, t11 + .3, s.b + 1, .4), { size: 32, col: P.cream });
      K.nameplate(ctx, 'COMPANIES', 1640, 160, env(t, s.w('companies', 0, t11 + 2.8) - .3, s.b + 1, .4), { size: 20, a: .8 });
      K.caps(ctx, 'OUTSIDE', 1640, 220, env(t, s.w('companies', 0, t11 + 2.8), s.b + 1, .4), { size: 18, col: INK.sub, align: 'center' });
    } };

  // ================================================================ S56 OBJECTION · A PRICE · SHARE ≠ PRICE · LEARNING STAYS FREE
  const S56 = { id: '7.12', out: { k: 'portal', lead: 1.05, dur: 2.4, win: [1600, 395, 110, 62] },   // the deepest push of the film (18x): 2.4 s, same middle
    draw(ctx, t, s) {
      const t13 = s.r('7.13'), t14 = s.r('7.14'), t15 = s.r('7.15'), t16 = s.r('7.16'), z = push(t, s, .04);
      const bar = span(t, t14 - .1, t14 + .6) * (1 - span(t, t15 + .5, t15 + 1.3)), sp = lerp(.16, .035, bar);
      ctx.save(); zoomAt(ctx, z, 1200, 500);
      K.world(ctx, t, { globe: { mine: 0, speed: sp, stream: span(t, s.a, s.a + 1) }, you: false, roof: false, hull: { glow: .8, feed: lerp(.7, .2, bar) } });
      K.gate(ctx, t, 1500, 620, 240, bar, { a: span(t, t14 - .4, t14) });
      ctx.restore();
      if (t < t13 + .3) { ctx.fillStyle = rgba(P.night0, .55 * (1 - span(t, t13 - .3, t13 + .3))); ctx.fillRect(0, 0, W, H); }
      head(ctx, 'OBJECTION', 430, 300, 120, env(t, s.w('objection', 0, s.a + .6) - .1, t13 + .2, .5));
      lab(ctx, 'FREE LEARNING', 600, 820 - 40, env(t, s.w('free learning', 0, t13) - .1, t14, .4), { size: 30, col: GOLD.lit });
      lab(ctx, 'A PRICE', 1500, 330, env(t, s.w('price', 0, t14 + .1) - .1, t15, .4), { size: 32, col: AMBER.lit });
      head(ctx, [['SHARE ≠ PRICE', .5]], 600, 230, 88, env(t, t15 + .1, t16 + 1.4, .4));
      lab(ctx, 'LEARNING STAYS FREE', 600, 820 - 40, env(t, s.w('stays free', 0, t16 + 2) - .3, s.b + 1, .4), { size: 30, col: GOLD.lit });
    } };

  // ================================================================ S57 GROWTH THAT DOESN'T EXIST YET · WHO OWNS A PIECE?
  const S57 = { id: '7.17', out: { k: 'pull', lead: .5, dur: 1.4, win: [1290, 450, 180, 101] },
    draw(ctx, t, s) {
      const t18 = s.r('7.18'), z = push(t, s, .05), rr = sineIO(span(t, t18 + .1, t18 + 1.6));
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      K.hull(ctx, t, { x: 300, y: 470, r: 140, glow: .7, feed: .6, a: 1 - rr * .4 });
      // the growth line: solid up to NOW, dashed into the future, cut into slices
      const gu = span(t, s.a + .1, s.a + 2.2), N = 50;
      ctx.save(); ctx.globalAlpha *= 1 - rr; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 4; ctx.beginPath();
      for (let i = 0; i <= N * gu; i++) { const q = i / N, x = 420 + q * 1300, y = 700 - q * q * 420; if (q > .35) ctx.setLineDash([16, 12]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
      const cu = span(t, s.w('split', 0, s.a + .4) + .2, s.w('split', 0, s.a + .4) + 1.6); for (let k = 0; k < 6; k++) { const q = .4 + k * .1, x = 420 + q * 1300, y = 700 - q * q * 420; ctx.strokeStyle = rgba(P.cream, .6 * clamp(cu * 6 - k)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 40); ctx.lineTo(x, y + 40); ctx.stroke(); }
      ctx.restore();
      K.caps(ctx, 'NOW', 420 + .35 * 1300, 700 - .1225 * 420 + 60, (1 - rr) * span(t, s.a + 1, s.a + 1.6), { size: 20, col: INK.sub, align: 'center' });
      if (rr > 0) K.ring(ctx, t, { x: 1380, y: 480, R: 230, r0: 96, n: 12, u: rr });
      if (rr > 0) { K.drop(ctx, 1380, 480, 22, rr); }
      ctx.restore();
      lab(ctx, "GROWTH THAT DOESN'T EXIST YET", 1060, 230, env(t, s.w('growth', 0, s.a + 1.1) - .1, t18, .4), { size: 26, col: P.cream });
      head(ctx, 'WHO OWNS A PIECE?', 1100, 200, 84, env(t, s.w('who owns', 0, t18 + 1.3) - .2, s.b + 1, .5));
    } };

  return [S52, S53, S54, S55, S56, S57];
}
