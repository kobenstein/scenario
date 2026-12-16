// Film 82 · c11 ACT 8 + 9 "What you can do" · "A morning a few years from now" · THE WOW · subscribe 2 · course · END (8.01–END).
// S58 '8.01' WHAT CAN YOU DO NOW? you on the rooftop at night, the phone lights in your hand     carrier: PORTAL into the phone →
// S59 '8.02' SETTINGS: the phone close; 8.03 LINKEDIN, the switch AI TRAINING flips OFF; 8.04 a NOW line: tiles before it are already inside
//    the machine, tiles after it stay with you: FROM NOW ON              carrier: PULL into your card (S60) →
// S60 '8.05' UNDER YOUR OWN NAME: your card rises into the globe; 8.06 bar NEW ARTICLES: ~50 % MACHINE-WRITTEN; 8.07 bar WHAT PEOPLE FIND:
//    86 % HUMAN                                                          carrier: IRIS out of the gold end of the bar →
// S61 '8.08' THE HUMAN SIGNAL: a gold line runs through grey noise; 8.09 it ends in your slice of a ring, the slice lights
//                                                                     carrier: PULL into the phone of S62 →
// S62 '8.10' ONE QUESTION: a plan arrives on your phone; 8.11 SAME SHARE FOR EVERY PERSON?; 8.12 a shiny plan whose drops reach only a few:
//    GENEROUS? · ONLY A FEW                                             carrier: PAN right →
// S63 '8.13' ASK THEM: a town hall, rows of backs, you raise your hand    carrier: IRIS out of your raised hand into the dawn →
// S64 '9.01' A MORNING (dawn: the palette warms): you on the rooftop with a cup; 9.02 the machine on the horizon, calm, your tile still glows
//    in its port; 9.03 the phone in your hand: a gold drop arrives: DIVIDEND; 9.04 NOT CHARITY; 9.05 YOUR DIVIDEND   → seamless (same stage)
// S65 '9.06' THE WOW: the stream reverses, the bite of the globe heals; 9.07 the globe opens into a flat ring of equal slices, ONE lights and
//    its thread runs down to you; threads from the others to the windows of the city  → seamless (same stage)
// S66 '9.08' SUBSCRIBE 2: the ring over the city at dawn; 9.09 windows light gold one after another; 9.10 you look up: THE GOOD TAKEOFF;
//    9.11 a quiet card: PINNED COMMENT; 9.12 it holds               → seamless (same stage)
// S67 'END' 15 s: the ring in the dawn sky drifts to the left third, you look up at it; the right two thirds stay free for the end cards.
import * as K from '../lib/f82_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL, PAPER } = K;
const { lab, env, push, zoomAt, zr, head } = K;
const WG = K.WORLD.g, YH = [K.WORLD.you.x, K.WORLD.roof.y - 14 - K.WORLD.you.h * .92];

// the phone's screen (400 × 820 design px) as a settings page
function settings(ctx, w, h, t, o) {
  ctx.fillStyle = '#0f1740'; ctx.fillRect(0, 0, w, h);
  K.T(ctx, 'SETTINGS', 32, 80, { size: 30, weight: 600, col: P.cream, spacing: .12 });
  ctx.fillStyle = rgba('#8a9ad8', .25); ctx.fillRect(32, 104, w - 64, 2);
  K.T(ctx, 'LINKEDIN', 32, 170, { size: 22, weight: 600, col: INK.sub, spacing: .16 });
  ctx.fillStyle = rgba('#1b2760', 1); ctx.beginPath(); ctx.roundRect(24, 200, w - 48, 120, 16); ctx.fill();
  K.T(ctx, 'AI TRAINING', 44, 270, { size: 24, weight: 600, col: P.cream, spacing: .12 });
  K.toggle(ctx, w - 150, 260, 100, o.on, {});
  for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba('#1b2760', .8); ctx.beginPath(); ctx.roundRect(24, 350 + i * 100, w - 48, 80, 14); ctx.fill(); ctx.fillStyle = rgba(INK.sub, .4); ctx.fillRect(44, 384 + i * 100, 160 - i * 20, 10); }
}

export default async function c11(Tm, R) {
  // ================================================================ S58 WHAT CAN YOU DO NOW?
  const PH = [YH[0] + 14, YH[1] + 46];
  const z58 = (t) => lerp(1.9, 2.3, sineIO(span(t, R['8.01'], R['8.02'] + .3)));
  const S58 = { id: '8.01', out: { k: 'portal', lead: .5, dur: 1.3, win: (t) => zr([PH[0] - 16, PH[1] - 9, 32, 18], z58(t), YH[0], YH[1] + 60) },
    draw(ctx, t, s) {
      const z = z58(t);
      ctx.save(); zoomAt(ctx, z, YH[0], YH[1] + 60);
      K.world(ctx, t, { globe: { mine: 0 }, you: { pose: 'hold', look: -.1, armR: [.6, 2.0] } });
      const g = span(t, s.a + .2, s.a + .8); ctx.fillStyle = rgba('#b9ccff', .9 * g); ctx.fillRect(PH[0] - 7, PH[1] - 11, 14, 22); K.halo(ctx, PH[0], PH[1], 50, .5 * g, '#9db8ff', '#d8e4ff');
      ctx.restore();
      lab(ctx, 'WHAT CAN YOU DO?', 960, 220, env(t, s.a + .2, s.b + 1, .4), { size: 34, col: P.cream });
    } };

  // ================================================================ S59 SETTINGS · OFF · FROM NOW ON
  const S59 = { id: '8.02', out: { k: 'pull', lead: .5, dur: 1.4, win: [300, 420, 200, 113] },
    draw(ctx, t, s) {
      const t3 = s.r('8.03'), t4 = s.r('8.04'), off = span(t, s.w('switch off', 0, t3 + 1.1) + .1, s.w('switch off', 0, t3 + 1.1) + .6), mv = sineIO(span(t, t4 - .4, t4 + .6));
      K.ground(ctx, t, { glow: [700, 470, 900, .3], stars: 30 });
      K.phone(ctx, t, { x: lerp(960, 520, mv), y: 500, h: 800 }, (c, w, h, tt) => settings(c, w, h, tt, { on: 1 - off }));
      // the NOW line (8.04)
      if (mv > 0) { const x0 = 900, x1 = 1820, nx = 1300, y = 560;
        ctx.save(); ctx.globalAlpha *= mv; ctx.strokeStyle = rgba(P.cream, .4); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
        ctx.fillStyle = P.coat; ctx.fillRect(nx - 2, y - 90, 4, 180); K.caps(ctx, 'NOW', nx, y - 110, 1, { size: 22, col: P.coat, align: 'center' });
        for (let i = 0; i < 9; i++) { const x = x0 + 40 + i * 100, before = x < nx, k = before ? span(t, t4 + .4 + i * .15, t4 + 1.6 + i * .15) : 0, xx = lerp(x, 1100, K.expoIn(k)), yy = lerp(y - 30, 200, K.expoIn(k));
          if (k < 1) { ctx.fillStyle = before ? rgba(GOLD.base, .8 * (1 - k)) : GOLD.lit; ctx.fillRect(xx - 14, yy - 14, 28, 28); if (!before) { ctx.strokeStyle = P.coat; ctx.lineWidth = 3; ctx.strokeRect(xx - 18, yy - 18, 36, 36); } } }
        K.hull(ctx, t, { x: 1080, y: 190, r: 70, glow: .6, feed: .6, a: mv });
        ctx.restore(); }
      lab(ctx, 'SWITCH IT OFF', 960, 120, env(t, s.w('switch off', 0, t3 + 1.1) - .2, t4 - .3, .4), { size: 28, col: P.cream });
      lab(ctx, 'FROM NOW ON', 1560, 700, env(t, s.w('from now on', 0, t4 + .9) - .1, s.b + 1, .4), { size: 28, col: GOLD.lit });
      lab(ctx, 'ALREADY TAKEN', 1100, 700, env(t, s.w('already', 0, t4 + 2.9) - .1, s.b + 1, .4), { size: 24, col: INK.sub });
    } };

  // ================================================================ S60 UNDER YOUR OWN NAME · ~50 % · 86 %
  const S60 = { id: '8.05', out: { k: 'iris', lead: .45, dur: 1.2, c: [1700, 640, 24] },
    draw(ctx, t, s) {
      const t6 = s.r('8.06'), t7 = s.r('8.07'), z = push(t, s, .04);
      K.ground(ctx, t, { glow: [500, 450, 900, .3], stars: 40 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      K.globe(ctx, t, { x: 420, y: 250, r: 150, bite: 0, mine: span(t, s.a + 2.2, s.a + 2.8) });
      const k = span(t, s.a + .6, s.a + 2.4), x = lerp(420, 420, k), y = lerp(720, 280, K.expoIn(k)), w = lerp(330, 14, K.expoIn(k));
      if (k < 1) K.card(ctx, t, { x, y, w, kind: 'post', u: span(t, s.a - .2, s.a + .4), mine: 1, seed: 13, label: k < .2 ? 'YOUR NAME' : '' });
      K.pctBar(ctx, t, { x: 860, y: 380, w: 900, h: 64, p: .5, u: span(t, t6 + .2, t6 + 1.4), colA: CYAN.deep, colB: '#3a4778', labA: '~50 % MACHINE-WRITTEN', title: 'NEW ARTICLES ONLINE' });
      K.pctBar(ctx, t, { x: 860, y: 610, w: 900, h: 64, p: .14, u: span(t, t7 + .3, t7 + 1.6), colA: CYAN.deep, colB: GOLD.base, labB: '86 % HUMAN', title: 'WHAT PEOPLE FIND' });
      ctx.restore();
      lab(ctx, 'UNDER YOUR OWN NAME', 420, 520, env(t, s.w('own name', 0, s.a + 1.6) - .2, t6 + .5, .4), { size: 26, col: P.coat });
    } };

  // ================================================================ S61 THE HUMAN SIGNAL · YOUR SLICE
  const RS = { x: 1500, y: 470, R: 220, r0: 92 };
  const S61 = { id: '8.08', out: { k: 'pull', lead: .5, dur: 1.4, win: [440, 330, 200, 113] },
    draw(ctx, t, s) {
      const t9 = s.r('8.09'), z = push(t, s, .04), su = lerp(.62, 1, span(t, s.a - .5, s.a + 2.6));   // the signal already crosses the centre when the iris opens
      K.ground(ctx, t, { glow: [960, 470, 1000, .28], stars: 20 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      const r = K.prng(3); for (let i = 0; i < 380; i++) { const x = r() * 1500 + 60, y = 470 + (r() - .5) * 420, ph = (t * .6 + r()) % 1; ctx.fillStyle = rgba('#8a95b8', .32 + .3 * Math.sin(Math.PI * ph)); ctx.fillRect(x, y + Math.sin(t + i) * 6, 5 + r() * 8, 2.5); }
      const cen = K.ring(ctx, t, { ...RS, n: 12, u: span(t, t9 - .6, t9 + .4), lit: 6, litU: span(t, t9 + .9, t9 + 1.5), dim: .35 });
      const end = cen[6] || [RS.x - RS.R * .7, RS.y];
      ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .95); ctx.lineWidth = 4; ctx.shadowColor = rgba(GOLD.lit, .9); ctx.shadowBlur = 14; ctx.beginPath();
      const N = 120, x0 = 80, x1 = end[0]; for (let i = 0; i <= N * su; i++) { const q = i / N, x = lerp(x0, x1, q), y = lerp(470, end[1], span(q, .8, 1)) + Math.sin(q * 26 - t * 3) * 34 * (1 - span(q, .8, 1)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
      if (su < 1) { const q = su, hx = lerp(x0, x1, q), hy = lerp(470, end[1], span(q, .8, 1)) + Math.sin(q * 26 - t * 3) * 34 * (1 - span(q, .8, 1)); K.halo(ctx, hx, hy, 70, .7, GOLD.lit, GOLD.core); }
      ctx.restore();
      lab(ctx, 'THE HUMAN SIGNAL', 640, 230, env(t, s.w('signal', 0, s.a + 1.5) - .2, s.b + 1, .4), { size: 30, col: GOLD.lit });
      lab(ctx, 'YOUR SHARE IS FAIR', 1500, 790, env(t, s.w('fair', 0, t9 + 1.8) - .2, s.b + 1, .4), { size: 26, col: P.coat });
    } };

  // ================================================================ S62 ONE QUESTION · SAME SHARE? · ONLY A FEW
  const S62 = { id: '8.10', out: { k: 'fn', lead: .5, dur: 1.3, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const t11 = s.r('8.11'), t12 = s.r('8.12'), z = push(t, s, .06);
      K.ground(ctx, t, { glow: [600, 470, 900, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      K.dust(ctx, 810, 110, 520, 420, 260, 300, t, .35, GOLD.lit);   // faint gold dust around the plan in your hand
      K.phone(ctx, t, { x: 520, y: 500, h: 780 }, (c, w, h, tt) => { c.fillStyle = '#0f1740'; c.fillRect(0, 0, w, h); const u = span(tt, s.a + .3, s.a + 1.1); K.planCard(c, tt, { x: w / 2, y: h * .42, w: 260, u, plate: 'A PLAN', title: 'SHARE A.I. WEALTH', seed: 61, shine: .55 + .3 * Math.sin(tt * 1.4) }); });
      const pu = span(t, t12 - .2, t12 + .7);
      if (pu > 0) { K.planCard(ctx, t, { x: 1340, y: 380, w: 300, u: pu, plate: 'GENEROUS', title: '', seed: 62, shine: .8 + .2 * Math.sin(t * 3) });
        for (let i = 0; i < 12; i++) { const x = 1000 + i * 62, few = i === 2 || i === 7 || i === 9; K.mini(ctx, x, 800, 80, NIGHT.d, few ? span(t, t12 + 1, t12 + 1.6) : 0);
          if (few) for (let j = 0; j < 2; j++) { const ph = (t * .4 + j / 2 + i * .1) % 1; K.drop(ctx, lerp(1340, x, ph), lerp(560, 700, ph) - 60 * Math.sin(Math.PI * ph), 6, pu * Math.sin(Math.PI * ph)); } } }
      ctx.restore();
      lab(ctx, 'ONE QUESTION', 1340, 300, env(t, s.w('one question', 0, s.a + 3.5) - .2, t11, .4), { size: 30, col: P.cream });
      head(ctx, 'SAME SHARE FOR', 1340, 400, 70, env(t, t11 + .1, t12 - .2, .4)); head(ctx, [['EVERY PERSON?', .8]], 1340, 480, 70, env(t, t11 + .3, t12 - .2, .4));
      lab(ctx, 'GENEROUS?', 1340, 160, env(t, s.w('generous', 0, t12 + 2) - .1, s.b + 1, .4), { size: 30, col: GOLD.lit });
      lab(ctx, 'ONLY A FEW', 1340, 700, env(t, s.w('only a few', 0, t12 + 3) - .1, s.b + 1, .4), { size: 30, col: AMBER.lit });
    } };

  // ================================================================ S63 ASK THEM
  const S63 = { id: '8.13', out: { k: 'iris', lead: .4, dur: 1.2, c: [1010, 520, 30] },
    draw(ctx, t, s) {
      const z = push(t, s, .05);
      ctx.save(); zoomAt(ctx, z, 960, 560);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#0d1436'], [1, '#080c26']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      K.halo(ctx, 960, 330, 600, .3, STEEL.base, STEEL.lit);
      ctx.fillStyle = K.mixHex(NIGHT.c, STEEL.shade, .2); ctx.fillRect(900, 330, 120, 120); K.person(ctx, 960, 340, 120, { pose: 'stand', light: 1, look: .05 });
      K.crowd(ctx, t, { x0: 80, x1: 1840, yN: 1000, yF: 520, rows: 6, per: 18, h: 130, seed: 9, skip: (i, px, py) => Math.abs(px - 960) < 70 && py > 900 });
      K.du(ctx, 960, 1000, 210, { view: 'back', hood: false, armR: [lerp(.2, 2.9, expoOut(span(t, s.a + .1, s.a + .8))), lerp(.1, 3.0, expoOut(span(t, s.a + .1, s.a + .8)))], light: 1, back: .6 });
      ctx.restore();
      lab(ctx, 'ASK THEM', 960, 200, env(t, s.a + .2, s.b + 1, .4), { size: 34, col: P.cream });
    } };

  // ================================================================ THE DAWN STAGE (S64 → S65 → S66 → END are one continuous picture)
  // the globe turns at .05 rad/s; from the bloom on it slows to .012 rad/s (the open ring keeps turning, calmly)
  const t06 = R['9.06'], t07 = R['9.07'], tO = t07 + .15, DS = 2.2;
  const spin = (t) => { const q = t - tO; return t < tO ? t * .05 : tO * .05 + (q < DS ? .05 * q - .038 * q * q / (2 * DS) : .031 * DS + .012 * (q - DS)); };
  const RING = { x: 1110, y: 380, R: 330, r0: 130, squash: .52 }, DA = Math.PI * 2 / 12;
  // YOUR slice: the one of the open ring that points at you (front left) when it lights
  const LIT = (() => { const aim = Math.atan2(K.WORLD.you.x - RING.x, ((K.WORLD.roof.y - 120) - RING.y) / RING.squash); return ((Math.round((aim - spin(t07 + 1.6)) / DA - .5) % 12) + 12) % 12; })();
  const ringAt = (t) => { const d = sineIO(span(t, R['END'] - .5, R['END'] + 4)); return { ...RING, x: lerp(RING.x, 620, d), y: lerp(RING.y, 330, d), R: lerp(RING.R, 260, d), r0: lerp(RING.r0, 104, d) }; };
  function dawn(ctx, t, s, o = {}) {
    const dn = clamp(o.dawn ?? 1), open = clamp(o.open ?? 0), rev = clamp(o.rev ?? 0), gold = o.gold ?? 0, walk = o.walk ?? 0;
    const youX = K.WORLD.you.x + walk * 150;
    const res = K.world(ctx, t, { dawn: dn, cityLit: .55, cityGold: gold, stars: 110 * (1 - dn),
      hull: { glow: .5, feed: .3 + .4 * (1 - rev), x: K.WORLD.h.x + 30 * open, a: 1 - .35 * open },
      globe: open > 0 ? false : { mine: o.mine ?? 0, spin: spin(t), bite: .85 * (1 - rev), stream: 1, rev: rev > 0 ? 1 : 0, seg: o.seg ?? 0, n: 12 },
      you: { x: youX, pose: walk > 0 ? 'walk' : (o.pose || 'look'), walk: walk > 0 ? t * 4 : undefined, look: o.look ?? .8, armR: o.armR } });
    let cen = null;
    if (open > 0) {
      const rg = ringAt(t);
      cen = K.bloomGlobe(ctx, t, { g: { ...WG, spin: spin(t), tilt: .32 }, ring: { ...rg, gap: .03 }, n: 12, u: open, lit: LIT, litU: o.litU ?? 0 });
      const ga = 1 - span(open, 0, .12); if (ga > 0) K.globe(ctx, t, { ...WG, spin: spin(t), bite: 0, seg: 1, n: 12, a: ga });
      const th = clamp(o.threads ?? 0);
      if (th > 0 && cen) { const me = cen[LIT]; if (me) K.thread(ctx, me, [youX, K.WORLD.roof.y - 14 - K.WORLD.you.h * .95], th, { sag: 60, w: 3 });
        (res.win || []).filter((_, i) => i % 6 === 0).slice(0, 48).forEach((w, i) => { const c = cen[(i * 5) % 12]; if (c && (i * 5) % 12 !== LIT) K.thread(ctx, c, [w[0], w[1]], span(th, .2 + (i % 12) * .04, .6 + (i % 12) * .04), { sag: 40, w: 1.2, a: .55 }); }); }
    }
    return { res, cen, youX };
  }

  // ================================================================ S64 A MORNING · STILL IN THE MACHINE · YOUR DIVIDEND
  const S64 = { id: '9.01', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t2 = s.r('9.02'), t3 = s.r('9.03'), t4 = s.r('9.04'), t5 = s.r('9.05'), dn = sineIO(span(t, s.a - .6, s.a + 3.2));
      const zin = sineIO(span(t, t3 - .4, t3 + 1.0)) * (1 - sineIO(span(t, t06 - 1.5, t06 - .1))), z = 1 + .9 * zin, f = [K.WORLD.you.x, 900];   // the phone stays above the subtitle band
      ctx.save(); zoomAt(ctx, z, ...f);
      dawn(ctx, t, s, { dawn: dn, pose: 'hold', look: lerp(.1, .5, span(t, t2, t2 + 1)) * (1 - zin) - .1 * zin, armR: [lerp(.75, .6, zin), lerp(2.35, 2.0, zin)] });
      // 9.02 your tile still glows inside the machine's port
      const mg = env(t, t2 + .3, t3 + .2, .6); if (mg > 0) { const p = [K.WORLD.h.x + 20, K.WORLD.h.y + 30]; K.halo(ctx, p[0], p[1], 60, .7 * mg, GOLD.lit, GOLD.core); ctx.strokeStyle = rgba(P.coat, mg); ctx.lineWidth = 3; ctx.strokeRect(p[0] - 10, p[1] - 10, 20, 20); }
      // 9.03 the phone in your hand, a gold drop arrives
      const ph = [YH[0] + 14, YH[1] + 46], pu = span(t, t3 - .2, t3 + .4) * (1 - span(t, t06 - 1.2, t06 - .4));
      if (pu > 0) { ctx.fillStyle = rgba('#d8e4ff', .9 * pu); ctx.fillRect(ph[0] - 7, ph[1] - 11, 14, 22); K.halo(ctx, ph[0], ph[1], 40, .5 * pu, '#9db8ff', '#d8e4ff');
        const d = span(t, t3 + .5, t3 + 1.6); if (d > 0) K.drop(ctx, ph[0], lerp(ph[1] - 120, ph[1] - 2, K.expoIn(d)), 4.5, pu); if (d >= 1) K.halo(ctx, ph[0], ph[1], 50, .6 * pu, GOLD.lit, GOLD.core); }
      ctx.restore();
      lab(ctx, 'A FEW YEARS FROM NOW', 430, 250, env(t, s.a + .4, t2 + .2, .5), { size: 30, col: P.cream });
      lab(ctx, 'STILL IN THE MACHINE', 1640, 180, env(t, s.w('still in the machine', 0, t2 + 3.2) - .3, t3, .4), { size: 28, col: GOLD.lit });
      lab(ctx, 'A SMALL PAYMENT', 640, 250, env(t, s.w('payment', 0, t3 + 1.5) - .3, t4, .4), { size: 30, col: GOLD.lit });
      head(ctx, 'NOT CHARITY', 640, 340, 100, env(t, t4 - .05, t5 - .05, .35));
      head(ctx, [['YOUR DIVIDEND', .8]], 640, 340, 100, env(t, t5 - .05, t06 - .3, .35));
    } };

  // ================================================================ S65 THE WOW
  const S65 = { id: '9.06', out: { k: 'cut' },
    draw(ctx, t, s) {
      const rev = sineIO(span(t, s.a + .1, t07 - .2)), open = span(t, tO, tO + 2.0), bl = s.w('belong', 0, t07 + 1.55), lu = span(t, bl - .1, bl + .6), th = span(t, bl + .35, bl + 1.9);
      const z = 1 - .04 * sineIO(span(t, s.a, s.b + 2)); ctx.save(); zoomAt(ctx, z, 960, 520);
      dawn(ctx, t, s, { dawn: 1, rev, open, litU: lu, threads: th, seg: span(t, t07 - .6, t07 + .1), pose: 'hold', look: lerp(.5, .85, sineIO(span(t, s.a, s.a + 1.4))) });
      ctx.restore();
    } };

  // ================================================================ S66 SUBSCRIBE 2 · PINNED COMMENT
  const S66 = { id: '9.08', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t9 = s.r('9.09'), t10 = s.r('9.10'), t11 = s.r('9.11'), t12 = s.r('9.12'), z = .96 + .02 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, 960, 520);
      dawn(ctx, t, s, { dawn: 1, rev: 1, open: 1, litU: 1, threads: 1, gold: .55 * span(t, t9 - .2, t9 + 2.8), pose: 'hold', look: lerp(.85, .95, sineIO(span(t, t10, t10 + 1.2))) });
      ctx.restore();
      // the sky upper left stays free of threads: the short words live there
      lab(ctx, 'FOR EVERYBODY', 430, 220, env(t, s.w('everybody', 0, s.a + 4.9) - .3, t9 + .1, .5), { size: 30, col: P.cream });
      lab(ctx, 'WHO BUILT IT', 430, 220, env(t, s.w('built it', 0, t9 + 1.1) - .2, t10, .5), { size: 30, col: GOLD.lit });
      head(ctx, [['THE GOOD TAKEOFF', .5]], 470, 250, 76, env(t, t10 + .2, t11 - .1, .5));
      const cu = env(t, t11 + .1, s.b - .1, .6, .6);   // gone before END: the end cards need the right two thirds
      if (cu > 0) { K.panel(ctx, 1290, 610, 520, 170, cu, { fill: NIGHT.a, fa: .8 }); K.caps(ctx, 'HOW FILMS LIKE THIS ARE MADE', 1550, 670, cu, { size: 20, col: P.cream, align: 'center' }); K.caps(ctx, 'WAITLIST · PINNED COMMENT', 1550, 730, span(t, s.w('pinned', 0, t12 + .9) - .3, s.w('pinned', 0, t12 + .9) + .4) * cu, { size: 24, col: GOLD.lit, align: 'center' }); }
    } };

  // ================================================================ S67 END (15 s, the thirds right stay free)
  const S67 = { id: 'END', out: { k: 'cut' },
    draw(ctx, t, s) {
      const z = .98 + .02 * sineIO(span(t, s.a, s.b));   // continues S66 (which ends at .98): no step at the same-stage cut
      ctx.save(); zoomAt(ctx, z, 960, 520);
      dawn(ctx, t, s, { dawn: 1, rev: 1, open: 1, litU: 1, threads: 1 - sineIO(span(t, s.a, s.a + 3)) * .6, gold: .55, pose: 'hold', look: lerp(.95, .8, sineIO(span(t, s.a, s.a + 4))) });
      ctx.restore();
    } };

  return [S58, S59, S60, S61, S62, S63, S64, S65, S66, S67];
}
