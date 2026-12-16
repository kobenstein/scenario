// Film 82 · c08 ACT 5b "Hold that next to A.I." (5.13–5.25) · THE PLAN · subscribe 1.
// S38 '5.13' THE SPLIT: left Alaska (oil under the snow, the fund), right the night city with the machine; 5.14 left the oil, right an empty
//    slot in the machine's port: NOT OIL; 5.15 a writing card fills it: HUMAN WRITING; 5.16 an answer card: HUMAN ANSWERS; 5.17 a photo
//    card: HUMAN PICTURES                                                carrier: PORTAL into the photo card →
// S39 '5.18' WE MADE IT: you on the rooftop set a tile into the globe with your own hands     carrier: IRIS out of the tile you set →
// S40 '5.19' THE PLAN: the companies' shares as a ring; 5.20 ONE slice moves out of it: PUBLIC SHARE       carrier: PULL into the square →
// S41 '5.21' HELD FOR THE PEOPLE: the night square, the slice drops into a glass fund in the middle; 5.22 equal drops to every figure:
//    SAME DIVIDEND · EVERY PERSON; 5.23 a loop: tiles in, dividends out: AS LONG AS IT LEARNS     carrier: PULL into the rooftop scene →
// S42 '5.24' SUBSCRIBE 1: you on the rooftop at night, the globe on the horizon; 5.25 the city lights warm a little: THE GOOD TAKEOFF
// Hand-over to c09 (6.01): IRIS out of the globe on the horizon into the dream ring in the clouds.
import * as K from '../lib/f82_kit.mjs';
import { DUSK } from './c07.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL, PAPER } = K;
const { lab, env, push, zoomAt, zr, head } = K;

export default async function c08(Tm, R) {
  // ================================================================ S38 THE SPLIT · NOT OIL · HUMAN WRITING / ANSWERS / PICTURES
  const SLOT = [1440, 470];
  const S38 = { id: '5.13', out: { k: 'portal', lead: .5, dur: 1.3, win: [SLOT[0] - 110, SLOT[1] - 62, 220, 124] },
    draw(ctx, t, s) {
      const t14 = s.r('5.14'), t15 = s.r('5.15'), t16 = s.r('5.16'), t17 = s.r('5.17'), sp = sineIO(span(t, s.a - .2, s.a + 1.2));
      // left half: Alaska with its oil (the cut below the ground)
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 960 - 2, H); ctx.clip(); ctx.translate(-480 * (1 - sp), 0);
      ctx.save(); ctx.translate(-480, -300); DUSK(ctx, t, 940); K.alaska(ctx, t, { gy: 960, under: 1, oil: 1, houses: 7, lines: 1, dx: 0 }); ctx.restore();
      ctx.restore();
      // right half: the night city and the machine with an empty slot
      ctx.save(); ctx.beginPath(); ctx.rect(962, 0, W, H); ctx.clip(); ctx.translate(480 * (1 - sp), 0);
      K.sky(ctx, t, { hor: 820, stars: 70 }); K.city(ctx, t, { y: 1100, lit: .5, seed: 21, depth: .8 });
      K.hull(ctx, t, { x: 1250, y: 470, r: 210, glow: .5 + .4 * span(t, t15, t15 + .6), feed: .7 });
      const sl = span(t, t14 - .2, t14 + .6); ctx.strokeStyle = rgba(P.cream, .7 * sl); ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.strokeRect(SLOT[0] - 120, SLOT[1] - 80, 240, 160); ctx.setLineDash([]);
      const cards = [['gen', t15, 'HUMAN WRITING'], ['answer', t16, 'HUMAN ANSWERS'], ['photo', t17, 'HUMAN PICTURES']];
      cards.forEach(([kind, tc], i) => { const u = span(t, tc - .3, tc + .4), out = span(t, (cards[i + 1] ? cards[i + 1][1] : s.b + 9) - .3, (cards[i + 1] ? cards[i + 1][1] : s.b + 9) + .1); if (u > 0 && out < 1) K.card(ctx, t, { x: SLOT[0], y: SLOT[1] + (1 - expoOut(u)) * -160, w: 220, kind: kind === 'gen' ? 'post' : kind, u, seed: 90 + i, a: 1 - out, mine: .5 }); });
      ctx.restore();
      ctx.fillStyle = rgba(GOLD.lit, .4); ctx.fillRect(959, 0, 2, H);
      lab(ctx, 'OIL', 480, 300, env(t, t14 - .1, s.b + 1, .4), { size: 30, col: GOLD.lit });
      lab(ctx, 'NOT OIL', 1440, 300, env(t, s.w("isn't oil", 0, t14 + 1.9) - .1, t15 - .1, .4), { size: 30, col: P.cream });
      [['HUMAN WRITING', t15, t16], ['HUMAN ANSWERS', t16, t17], ['HUMAN PICTURES', t17, s.b + 1]].forEach(([w, a, b]) => lab(ctx, w, 1440, 300, env(t, a + .05, b, .3), { size: 30, col: GOLD.lit }));
      lab(ctx, 'ALASKA', 480, 160, env(t, s.a + .5, s.b + 1, .4), { size: 24, col: P.cream }); lab(ctx, 'A.I.', 1440, 160, env(t, s.w('A.I.', 0, s.a + 1.3), s.b + 1, .4), { size: 24, col: CYAN.body });
    } };

  // ================================================================ S39 WE MADE IT
  const S39 = { id: '5.18', out: { k: 'iris', lead: .45, dur: 1.2, c: [900, 400, 26] },
    draw(ctx, t, s) {
      const z = lerp(1.5, 1.3, sineIO(span(t, s.a, s.b))), f = [700, 600];
      ctx.save(); zoomAt(ctx, z, ...f);
      const res = K.world(ctx, t, { globe: { mine: 1, bite: .85 }, you: { pose: 'reach', look: .9, x: 560 } });
      // the tile travels from your raised hand up into the globe
      const p = span(t, s.a + .3, s.a + 2.4), a = [560 + 30, 900 - 14 - 110 * 1.05], b = res.g.mine || [1026, 346];
      if (p > 0 && p < 1) { const x = lerp(a[0], b[0], sineIO(p)), y = lerp(a[1], b[1], sineIO(p)) - 120 * Math.sin(Math.PI * p); K.halo(ctx, x, y, 50, .6, GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.core; ctx.fillRect(x - 9, y - 9, 18, 18); ctx.strokeStyle = P.coat; ctx.lineWidth = 3; ctx.strokeRect(x - 13, y - 13, 26, 26); }
      ctx.restore();
      head(ctx, [['WE MADE IT', .7]], 520, 300, 104, env(t, s.w('we made it', 0, s.a + 1.5) - .1, s.b + 1, .5));
    } };

  // ================================================================ S40 THE PLAN · PUBLIC SHARE
  const RG = { x: 960, y: 470, R: 250, r0: 105 };
  const S40 = { id: '5.19', out: { k: 'pull', lead: .5, dur: 1.4, win: [860, 140, 200, 113] },
    draw(ctx, t, s) {
      const t20 = s.r('5.20'), z = push(t, s, .05), ou = sineIO(span(t, t20 + .3, t20 + 1.6));
      K.ground(ctx, t, { glow: [960, 470, 1000, .32], stars: 40 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      head(ctx, 'THE PLAN', 960, lerp(500, 150, sineIO(span(t, t20 - .4, t20 + .4))), lerp(140, 70, sineIO(span(t, t20 - .4, t20 + .4))), span(t, s.a + .2, s.a + .9));
      const ru = span(t, t20 - .3, t20 + .8);
      if (ru > 0) { const n = 10, rot = -Math.PI / 2 - Math.PI / n + t * .015; K.ring(ctx, t, { ...RG, n, u: ru, rot, col: STEEL.base, dim: .25 });
        // ONE slice moves out (outward from the ring's top)
        const pts = K.wedge(0, n, { ...RG, rot, gap: .03 }); ctx.save(); ctx.translate(0, -150 * ou); ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = K.rad(ctx, RG.x, RG.y - 200, 220, [[0, GOLD.core], [1, GOLD.base]]); ctx.globalAlpha *= ru; ctx.fill(); ctx.strokeStyle = GOLD.core; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); K.halo(ctx, RG.x, RG.y - 180 - 150 * ou, 200, .4 * ou, GOLD.lit, GOLD.core); }
      ctx.restore();
      lab(ctx, "THE A.I. COMPANIES' SHARES", 960, 800, env(t, s.w('companies', 0, t20 + 3) - .2, s.b + 1, .4), { size: 24, col: STEEL.lit });
      lab(ctx, 'PUBLIC SHARE', 960, 210, env(t, t20 + .9, s.b + 1, .4), { size: 30, col: GOLD.lit });
    } };

  // ================================================================ S41 HELD FOR THE PEOPLE · SAME DIVIDEND · AS LONG AS IT LEARNS
  const FD = { x: 960, y: 650, w: 200, h: 230 };
  const S41 = { id: '5.21', out: { k: 'pull', lead: .5, dur: 1.4, win: [1060, 200, 240, 135] },
    draw(ctx, t, s) {
      const t22 = s.r('5.22'), t23 = s.r('5.23'), z = push(t, s, .04, 1.0), lit = span(t, t22 + .4, t22 + 1.6);
      ctx.save(); zoomAt(ctx, z, 960, 560);
      const pe = K.square(ctx, t, { hor: 520, rows: 8, per: 26, h: 96, lit: (i) => .55 * lit * (.6 + .4 * ((i * 7) % 5) / 4), skip: (i, px, py) => Math.abs(px - FD.x) < 170 && py < FD.y + 40 && py > FD.y - 120 });
      const fr = K.fund(ctx, t, { ...FD, level: lerp(.1, .62, sineIO(span(t, s.a + .6, s.a + 2.2))), glass: 1 });
      // the slice drops into the fund from above
      const d = span(t, s.a - .3, s.a + .9); if (d < 1) { const y = lerp(-80, FD.y - FD.h * .5, K.expoIn(d)); ctx.save(); ctx.translate(FD.x, y); const pts = K.wedge(0, 10, { x: 0, y: 120, R: 150, r0: 60, rot: -Math.PI / 2 - Math.PI / 10, gap: 0 }); ctx.beginPath(); pts.forEach(([x, y2], i) => (i ? ctx.lineTo(x, y2) : ctx.moveTo(x, y2))); ctx.closePath(); ctx.fillStyle = GOLD.lit; ctx.fill(); ctx.restore(); }
      // equal drops to every figure (a sample of them)
      const du = span(t, t22 + .2, t22 + 1.4); if (du > 0) pe.forEach((p, i) => { if (!p || i % 6) return; const ph = ((t - t22) * .35 + (i % 23) / 23) % 1, q = 1 - ph, c = [(fr.tap[0] + p[0]) / 2, Math.min(fr.tap[1], p[1]) - 160];
        K.drop(ctx, q * q * fr.tap[0] + 2 * q * ph * c[0] + ph * ph * p[0], q * q * fr.tap[1] + 2 * q * ph * c[1] + ph * ph * (p[1] - p[2]), 5 + 3 * (p[2] / 96), du * Math.sin(Math.PI * ph)); });
      // the loop: tiles in from the people up to the machine, dividends back (as long as it learns)
      const lu = span(t, t23 + .2, t23 + 1.2); if (lu > 0) { K.hull(ctx, t, { x: 1700, y: 200, r: 100, glow: .7, feed: .7, a: lu }); K.streamTo(ctx, t, [1200, 560], [1690, 210], lu, { n: 60, size: 8, speed: .2 }); K.thread(ctx, [1720, 300], [fr.tap[0] + 20, fr.tap[1] - 60], lu, { sag: 80, w: 2 }); }
      ctx.restore();
      lab(ctx, 'HELD FOR THE PEOPLE', 960, 250, env(t, s.w('held', 0, s.a + 3.3) - .1, t22, .4), { size: 32, col: GOLD.lit });
      lab(ctx, 'SAME DIVIDEND', 960, 230, env(t, t22 + .6, t23 + .2, .4), { size: 32, col: GOLD.lit });
      lab(ctx, 'EVERY PERSON', 960, 280, env(t, s.w('every person', 0, t22 + 2) - .1, t23 + .2, .4), { size: 24, col: P.cream });
      lab(ctx, 'AS LONG AS IT LEARNS', 760, 250, env(t, t23 + .6, s.b + 1, .4), { size: 32, col: GOLD.lit });
    } };

  // ================================================================ S42 SUBSCRIBE 1 · THE GOOD TAKEOFF
  const GH = { x: 1380, y: 520, r: 110 };
  const S42 = { id: '5.24', out: { k: 'iris', lead: .5, dur: 1.4, c: [GH.x, GH.y, GH.r * .9] },
    draw(ctx, t, s) {
      const t25 = s.r('5.25'), wm = span(t, t25 - .3, t25 + 1.8), z = 1.02 + .05 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, 700, 700);
      K.world(ctx, t, { globe: { ...GH, bite: .85, mine: 0, stream: 1 }, hull: { x: 1640, y: 500, r: 80, glow: .7 }, cityLit: .5 + .2 * wm, cityGold: .25 * wm, you: { x: 470, look: .55 } });
      ctx.restore();
      if (wm > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, 700, 0, H, [[0, rgba(AMBER.base, 0)], [1, rgba(AMBER.base, .12 * wm)]]); ctx.fillRect(0, 700, W, 400); ctx.restore(); }
      lab(ctx, 'SO IT GOES WELL', 560, 300, env(t, s.w('goes well', 0, s.a + 4.6) - .2, t25, .4), { size: 30, col: P.cream });
      lab(ctx, 'FOR EVERYBODY', 560, 350, env(t, s.w('everybody', 0, s.a + 5.6) - .1, t25, .4), { size: 30, col: GOLD.lit });
      head(ctx, [['THE GOOD TAKEOFF', .5]], 560, 330, 84, env(t, t25 + .3, s.b + 1, .5));
    } };

  return [S38, S39, S40, S41, S42];
}
