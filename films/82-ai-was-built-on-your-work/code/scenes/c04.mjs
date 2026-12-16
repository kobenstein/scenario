// Film 82 · c04 ACT 2 "Money moves — to those who can prove it" (2.01–2.17 + clip K1, both variants).
// S17 '2.01' THE STRIP OF DEALS: the camera trucks right along one gold money line: 2.01 drops leave the machine: MONEY MOVES · 2.02 the
//    SETTLEMENT paper, plate ANTHROPIC · BOOK AUTHORS, stamp APPROVED · 2.03 a book $3,000 · PER BOOK · 2.04 plate REDDIT, contract lines to
//    GOOGLE · OPENAI, gold flows back: LICENSING · 2.05 web pages behind a gate (CLOUDFLARE), cyan crawlers stop: BLOCKED BY DEFAULT · 2.06 one
//    crawler passes and every page it takes drops gold: PAY PER CRAWL · TEST       carrier: PULL into the middle receiver of S18 →
// S18 '2.07' WHO GETS PAID: three receivers step forward: 2.08 the author by her shelf (a gold thread to her book) · 2.09 the platform with a
//    signed contract · 2.10 the website, a door with a bolt · 2.11 each gets a gold tag PROOF · 2.12 each bolt closes: NO
//                                                                       carrier: IRIS out of the door's bolt →
// S19 '2.13' PRINCE: name card MATTHEW PRINCE · CEO, CLOUDFLARE: BUSINESS INTEREST; 2.14 it moves up, a quote mark opens
//    → K1 clip (openFn) or the ERSATZ quote card K1e (same drawing, a seamless 'cut'): the exact words rise as spoken
//                                                                       carrier: PULL into the night square (S21) →
// S21 '2.15' THE BILLIONS: the square of people, nobody holds a tag: CAN'T PROVE A THING; 2.16 plate ONE COMPANY, thin threads run from the
//    heads to the company (their words): PAID FOR THEIR WORDS; 2.17 you in the crowd, the line stops short of you.  → HARD CUT (mid-roll 1)
import * as K from '../lib/f82_kit.mjs';
import { clipShot, openFn } from './clips82.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL, PAPER } = K;
const { lab, env, push, zoomAt, zr, head } = K;

export default async function c04(Tm, R) {
  // ================================================================ S17 THE STRIP OF DEALS
  const ST = ['2.01', '2.02', '2.03', '2.04', '2.05'], SX = [0, 1500, 2350, 3300, 4400], LY = 600;
  const camX = (t) => { let x = 0; for (let i = 1; i < ST.length; i++) x = lerp(x, SX[i], sineIO(span(t, R[ST[i]] - .7, R[ST[i]] + 1.3))); return x; };   // a calm truck (sineIO 2 s, no lurch)
  const S17 = { id: '2.01', out: { k: 'pull', lead: .5, dur: 1.4, win: [870, 330, 180, 101] },
    draw(ctx, t, s) {
      const t2 = s.r('2.02'), t3 = s.r('2.03'), t4 = s.r('2.04'), t5 = s.r('2.05'), t6 = s.r('2.06'), tA = s.w('approved', 0, t2 + .7), cx = camX(t);
      K.ground(ctx, t, { glow: [960, 480, 1000, .3], stars: 50 });
      ctx.save(); ctx.translate(-cx, 0);
      // the money line: from the machine's port along the whole strip; drops travel on it
      K.hull(ctx, t, { x: 230, y: 360, r: 150, glow: .7, feed: .5, cy: 1 });
      const lu = span(t, s.a + .2, s.a + 2.5);
      ctx.strokeStyle = rgba(GOLD.lit, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(230, 520); ctx.quadraticCurveTo(300, LY, 420, LY); ctx.lineTo(420 + 4800 * lu, LY); ctx.stroke();
      for (let i = 0; i < 40; i++) { const ph = (t * .025 + i / 40) % 1, x = 420 + ph * 4800; if (x > 420 + 4800 * lu) continue; K.drop(ctx, x, LY - 2, 7, .9); }
      // 2.02 the settlement · 2.03 the book
      const u2 = span(t, t2 - .2, t2 + .7);
      K.doc(ctx, t, { x: SX[1] + 700, y: 200, w: 380, h: 470, u: u2, rot: -.02, head: 'COURT · SETTLEMENT', title: 'Settlement', lines: [null, null, null, null, null] });
      K.nameplate(ctx, 'ANTHROPIC · BOOK AUTHORS', SX[1] + 890, 760, env(t, t2 + .5, s.b + 1, .4), { size: 22 });
      K.gstamp(ctx, 'APPROVED', SX[1] + 890, 520, span(t, tA - .1, tA + .4), { size: 44 });
      const u3 = span(t, t3, t3 + .6); K.bookC(ctx, t, SX[2] + 860, 500, 200 * expoOut(u3) + 1e-3, { a: u3 });
      head(ctx, [['$3,000', .6]], SX[2] + 1120, 380, 96, span(t, t3 + .2, t3 + .8), { align: 'left' });
      lab(ctx, 'PER BOOK', SX[2] + 1126, 440, span(t, t3 + .5, t3 + 1), { size: 26, align: 'left' });
      // 2.04 Reddit and its contracts
      const u4 = span(t, t4 - .1, t4 + .5), rx = SX[3] + 960, ry = 300;
      K.nameplate(ctx, 'REDDIT', rx, ry, u4, { size: 34 });
      const gp = [[rx - 260, 520], [rx + 260, 520]];
      [['GOOGLE', s.w('Google', 0, t4 + 2)], ['OPENAI', s.w('OpenAI', 0, t4 + 2.8)]].forEach(([nm, tw], i) => { const u = span(t, tw - .3, tw + .4); K.nameplate(ctx, nm, gp[i][0], gp[i][1], u, { size: 26 }); K.thread(ctx, [rx, ry + 34], [gp[i][0], gp[i][1] - 34], span(t, tw - .2, tw + .5), { sag: 10, w: 2, col: P.cream });
        for (let k = 0; k < 3; k++) { const ph = (t * .4 + k / 3) % 1; if (u > .9) K.drop(ctx, lerp(gp[i][0], rx, ph), lerp(gp[i][1] - 34, ry + 34, ph), 6, Math.sin(Math.PI * ph)); } });
      lab(ctx, 'LICENSING', rx, 640, env(t, s.w('licensing', 0, t4 + 1) - .1, s.b + 1, .4), { size: 28, col: GOLD.lit });
      // 2.05 the gate · 2.06 pay per crawl
      const gx = SX[4] + 900, gu = span(t, t5, t5 + .7);
      for (let i = 0; i < 4; i++) K.card(ctx, t, { x: gx + 330 + (i % 2) * 170, y: 300 + Math.floor(i / 2) * 200, w: 150, kind: 'post', u: gu, seed: 60 + i });
      K.gate(ctx, t, gx, 600, 180, span(t, s.w('blocks', 0, t5 + 2.2) - .3, s.w('blocks', 0, t5 + 2.2) + .4), { a: gu });
      K.nameplate(ctx, 'CLOUDFLARE', gx + 410, 190, span(t, t5 + .4, t5 + 1), { size: 26 });
      for (let i = 0; i < 3; i++) { const ph = clamp((t - t5 - .6 - i * .5) / 2.4), pass = i === 1 ? span(t, t6 + .2, t6 + 2.6) : 0, x = lerp(gx - 560 + i * 60, gx - 60, sineIO(ph)) + pass * 520, y = 470 + i * 34;
        if (ph > 0) K.machine(ctx, x, y, 16, t); if (pass > 0 && pass < 1) for (let k = 0; k < 4; k++) { const q = clamp(pass * 4 - k); if (q > 0) K.drop(ctx, gx + 60 + k * 120, 470 + 34 + 40 * q, 7, 1 - q * .4); } }
      ctx.restore();
      lab(ctx, 'MONEY MOVES', 960, 760 - 0, env(t, s.w('money', 0, s.a + 2) - .1, t2 - .2, .4), { size: 32, col: GOLD.lit });
      lab(ctx, 'BLOCKED BY DEFAULT', 960, 780, env(t, s.w('default', 0, t5 + 3.8) - .2, t6, .4), { size: 30, col: CYAN.body });
      lab(ctx, 'PAY PER CRAWL · TEST', 960, 780, env(t, t6 + .4, s.b + 1, .4), { size: 30, col: GOLD.lit });
    } };

  // ================================================================ S18 WHO GETS PAID · PROOF · NO
  const RX = [480, 960, 1440];
  const S18 = { id: '2.07', out: { k: 'iris', lead: .45, dur: 1.2, c: [RX[2] + 58, 470, 26] },
    draw(ctx, t, s) {
      const tr = [s.r('2.08'), s.r('2.09'), s.r('2.10')], t11 = s.r('2.11'), t12 = s.r('2.12'), z = push(t, s, .05);
      K.ground(ctx, t, { glow: [960, 470, 1000, .3], stars: 40 });
      ctx.save(); zoomAt(ctx, z, 960, 520);
      RX.forEach((x, i) => { const u = span(t, s.a + .2 + i * .25, s.a + 1 + i * .25), hi = env(t, tr[i] - .2, tr[i] + 1.6, .4); K.halo(ctx, x, 470, 260, .12 + .22 * hi, GOLD.base, GOLD.lit);
        ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, (1 - expoOut(u)) * 40);
        if (i === 0) { const sp = K.shelf(ctx, t, x, 560, 300, { gold: 6, n: 12 }); K.person(ctx, x - 190, 720, 210, { pose: 'reach', dir: 1, light: 1, look: .3 }); if (sp) K.thread(ctx, [x - 150, 540], sp, span(t, tr[0] + .4, tr[0] + 1.2), { sag: -30 }); }
        if (i === 1) { ctx.fillStyle = K.mixHex(NIGHT.c, NIGHT.d, .5); ctx.fillRect(x - 110, 280, 220, 440); for (let j = 0; j < 7; j++) { ctx.fillStyle = rgba('#e9cf98', .45); ctx.fillRect(x - 86, 306 + j * 58, 70, 34); ctx.fillRect(x + 16, 306 + j * 58, 70, 34); }
          K.planCard(ctx, t, { x: x + 120, y: 560, w: 150, u: span(t, tr[1] + .2, tr[1] + .9), title: 'CONTRACT', sign: span(t, tr[1] + .6, tr[1] + 1.4), rot: .06 }); }
        if (i === 2) { K.door(ctx, t, x, 720, 200, 380, span(t, t12 + .1, t12 + .7)); }
        ctx.restore();
        K.caps(ctx, ['AUTHOR', 'PLATFORM', 'WEBSITE'][i], x, 800, u, { size: 24, col: P.cream, align: 'center', spacing: .2 });
        const pr = span(t, t11 + .1 + i * .2, t11 + .6 + i * .2); if (pr > 0) { K.panel(ctx, x - 70, 190, 140, 50, pr, { fill: GOLD.deep, edge: GOLD.lit, ea: .8 }); K.caps(ctx, 'PROOF', x, 224, pr, { size: 22, col: GOLD.lit, align: 'center', spacing: .2 }); }
        const no = span(t, t12 + .2 + i * .15, t12 + .6 + i * .15); if (no > 0) head(ctx, 'NO', x, 160, 72, no);
        if (i < 2 && no > 0) K.gate(ctx, t, x + 150, 720, 120, no);
      });
      ctx.restore();
    } };

  // ================================================================ S19 / S20 PRINCE → quote (K1e) or clip K1
  const Q = 'The web has never been free. Someone has always paid for it.';
  const G = (ph, fb) => { try { return Tm.G(ph, 0, R['2.13'] - 1.5); } catch { return fb; } };
  const TP = G('Matthew Prince', R['2.13'] + 1.4), TBI = G('business', R['2.13'] + 2.6);
  const princeDraw = (ctx, t, s) => {
    const tP = TP, t14 = s.r('2.14'), up = sineIO(span(t, t14 - .2, t14 + .8)), z = 1.02 + .06 * sineIO(span(t, s.r('2.13'), s.r('2.13') + 14));
    K.ground(ctx, t, { glow: [960, 450, 1000, .32], stars: 30 });
    ctx.save(); zoomAt(ctx, z, 960, 480);
    K.nameC(ctx, 'Matthew Prince', 'CEO, CLOUDFLARE', 960, lerp(500, 170, up), span(t, tP - .3, tP + .5), { size: lerp(96, 60, up) });
    lab(ctx, 'BUSINESS INTEREST', 960, 650, env(t, TBI - .1, t14 + .1, .4), { size: 28, col: AMBER.lit });
    if (s.has('K1e')) { const tq = K.quoteTimes(Tm, 'The web', 'for it', R['K1e'] - .3); K.qcard(ctx, t, { x: 960, y: 420, w: 1300, size: 76, u: span(t, t14 + .2, t14 + .9), quote: Q, times: tq, name: '', src: '' }); }
    else { const qm = span(t, t14 + .2, t14 + .9); K.T(ctx, '“', 960, 520, { size: 260 * K.rise(qm), serif: true, col: GOLD.lit, a: .7 * qm, align: 'center' }); }
    ctx.restore();
  };
  const S19 = { id: '2.13', out: (next) => (next && next.clip ? { k: 'fn', lead: .1, dur: .9, fn: openFn([720, 400, 480]) } : { k: 'cut' }), draw: princeDraw };
  const SK1 = clipShot(Tm, R, 'K1', '2.15', { into: [860, 90, 200] });
  const S20 = { id: 'K1e', out: { k: 'pull', lead: .45, dur: 1.3, win: [860, 90, 200, 113] }, draw: princeDraw };

  // ================================================================ S21 THE BILLIONS · ONE COMPANY · WOULD IT REACH YOU?
  const YOU = [1180, 930], skipYou = (i, px, py) => Math.abs(px - YOU[0]) < 70 && py > 880;
  const S21 = { id: '2.15', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t16 = s.r('2.16'), t17 = s.r('2.17'), z = lerp(1.0, 1.12, sineIO(span(t, t17 - .5, s.b + .5)));
      ctx.save(); zoomAt(ctx, z, YOU[0], YOU[1] - 200);
      const pe = K.square(ctx, t, { hor: 540, rows: 8, per: 26, skip: skipYou, lit: () => 0 });
      const few = pe.filter((p, i) => p && i % 53 === 7 && p[1] < 800);
      K.du(ctx, YOU[0], YOU[1], 150, { pose: 'look', look: lerp(.2, .7, span(t, t17, t17 + 1)), hood: false, light: 1, back: .6, view: 'back' });
      // thin threads from the heads to ONE COMPANY (it wants to be paid for their words); then a line from the company stops short of you
      const src = [300, 330], lu = span(t, t16 + .5, t16 + 2.4);
      few.forEach((p, i) => K.thread(ctx, [p[0], p[1] - p[2]], src, span(lu, i * .12, i * .12 + .6), { sag: 40, w: 1.6 }));
      const ly = span(t, t17 + .4, t17 + 1.8); if (ly > 0) { K.thread(ctx, src, [lerp(src[0], YOU[0] - 140, ly), lerp(src[1], YOU[1] - 250, ly)], 1, { sag: 60, w: 2.2 }); }
      ctx.restore();
      lab(ctx, "CAN'T PROVE A THING", 960, 230, env(t, s.w('prove', 0, s.a + 2.3) - .2, t16, .4), { size: 32, col: P.cream });
      K.nameplate(ctx, 'ONE COMPANY', 300, 270, env(t, t16 + .1, s.b + 1, .5), { size: 24 });
      lab(ctx, 'PAID FOR THEIR WORDS', 300, 205, env(t, s.w('paid', 0, t16 + .8) - .1, s.b + 1, .4), { size: 22, col: GOLD.lit });
      lab(ctx, 'WOULD IT REACH YOU?', 1180, 560, env(t, t17 + .3, s.b + 1, .4), { size: 30, col: P.coat });
    } };

  return [S17, S18, S19, SK1, S20, S21];
}
