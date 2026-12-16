// Film 82 · c05 ACT 3 "Why a check can't do it" (3.01–3.11). Starts on a HARD CUT after mid-roll 1.
// S22 '3.01' REDDIT'S IDEA: plate REDDIT; 3.02 an A.I. answer card (cyan) quotes two posts, gold drops fly to REDDIT: QUOTED IN A.I.
//    ANSWERS; 3.03 stamp TO REDDIT                                    carrier: PULL into the square (the quoted few are there) →
// S23 '3.04' THE MILLIONS: the same night square, the millions stay dark,
//    their words rise into the machine: THE MILLIONS                  carrier: IRIS out of one dark figure's head →
// S24 '3.06' TRY TO WRITE THEIR CHECK: the empty check, a pen line: PAY TO; 3.07 your answer card: NO CONTRACT; 3.08 your review card:
//    NO REGISTRATION                                                   carrier: PULL into the 2 of S25 →
// S25 '3.09' A SECOND PROBLEM: 2; 3.10 one payment drop falls into the machine's port: FINISHED WITH YOU?; 3.11 the stream keeps pulling new
//    tiles: STILL LEARNING
// Hand-over to c06 (4.01): PORTAL into the paper that comes out of the port (the Microsoft files again).
import * as K from '../lib/f82_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, GOLD, CYAN, AMBER, INK, NIGHT, STEEL, PAPER } = K;
const { lab, env, push, zoomAt, zr, head } = K;

export default async function c05(Tm, R) {
  // ================================================================ S22 REDDIT'S IDEA
  const S22 = { id: '3.01', pre: (R, T) => R['3.01'] - T.MR(1), out: { k: 'pull', lead: .45, dur: 1.3, win: [860, 250, 200, 113] },
    draw(ctx, t, s) {
      const t2 = s.r('3.02'), t3 = s.r('3.03'), tQ = s.w('quoted', 0, t2 + 2.9), z = push(t, s, .05);
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 40 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      // the forum behind the plate: two dim feeds of posts scroll up slowly (alive from the cut on); they leave when the A.I. answer comes
      const fa = .55 * span(t, s.a - .4, s.a + .5) * (1 - span(t, t2 - .3, t2 + .9));
      if (fa > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-200, -200, W + 400, 1040); ctx.clip();
        for (let c = 0; c < 2; c++) for (let i = 0; i < 5; i++) { const y = 900 - (((t - s.a + 6) * 24 + i * 215 + c * 107) % 1075), ay = clamp((880 - y) / 170) * clamp((y + 80) / 200);
          if (ay > 0) K.card(ctx, t, { x: c ? 1330 : 590, y, w: 270, kind: 'post', u: 1, seed: 90 + c * 5 + i, a: fa * ay }); }
        ctx.restore(); }
      K.nameplate(ctx, 'REDDIT', 960, lerp(470, 150, sineIO(span(t, t2 - .3, t2 + .6))), span(t, s.a - .4, s.a + .25), { size: lerp(44, 30, sineIO(span(t, t2 - .3, t2 + .6))) });
      const au = span(t, t2 + .2, t2 + 1.0);
      K.card(ctx, t, { x: 960, y: 450, w: 460, kind: 'ai', u: au, seed: 71, lab: 'A.I. ANSWER' });
      [[420, 470], [1500, 470]].forEach(([x, y], i) => { const u = span(t, tQ - .4 + i * .2, tQ + .3 + i * .2); K.card(ctx, t, { x, y, w: 300, kind: 'post', u, seed: 72 + i });
        K.thread(ctx, [x + (i ? -150 : 150), y], [960 + (i ? 120 : -120), 520], span(t, tQ, tQ + .8), { sag: 40, w: 1.8 });
        const d = span(t, tQ + .8 + i * .2, tQ + 1.8 + i * .2); if (d > 0 && d < 1) { const e = expoOut(d); K.drop(ctx, lerp(x, 960, e), lerp(y - 120, 190, e), 11, 1 - span(d, .85, 1)); } });
      ctx.restore();
      lab(ctx, 'QUOTED IN A.I. ANSWERS', 960, 740, env(t, tQ + .2, t3 + .1, .4), { size: 28, col: CYAN.body });
      K.gstamp(ctx, 'TO REDDIT', 960, 760, span(t, t3 + .3, t3 + .75), { size: 48 });
    } };

  // ================================================================ S23 THE FEW · THE MILLIONS
  const HULL = { x: 1700, y: 190, r: 110 };
  const S23 = { id: '3.04', out: { k: 'iris', lead: .45, dur: 1.2, c: [700, 660, 22] },
    draw(ctx, t, s) {
      const t5 = s.a + .2, z = push(t, s, .05, 1.0);
      ctx.save(); zoomAt(ctx, z, 960, 600);
      const few = () => false;
      const pe = K.square(ctx, t, { hor: 520, rows: 9, per: 28, h: 96, lit: (i) => (few(i) ? span(t, s.a + .6 + (i % 5) * .15, s.a + 1.3 + (i % 5) * .15) : 0), dim: .2 * span(t, t5, t5 + 1) });
      K.hull(ctx, t, { ...HULL, glow: .8, feed: .8 });
      // the millions' words rise into the machine (crumbs from the dark heads)
      const ru = span(t, t5 + .4, t5 + 1.6), r = K.prng(5);
      if (ru > 0) for (let i = 0; i < 90; i++) { const p = pe[(i * 37) % pe.length]; if (!p || few((i * 37) % pe.length)) continue; const ph = ((t * .18 + r()) % 1) * ru, x = lerp(p[0], HULL.x, ph * ph), y = lerp(p[1] - p[2], HULL.y, ph), sz = lerp(7, 3, ph);
        ctx.fillStyle = rgba(GOLD.lit, .8 * Math.sin(Math.PI * ph)); ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz); }
      ctx.restore();
      head(ctx, 'THE MILLIONS', 760, 300, 96, env(t, s.w('millions', 0, t5 + .3) - .1, s.b + 1, .5));
    } };

  // ================================================================ S24 TRY TO WRITE THEIR CHECK
  const S24 = { id: '3.06', out: { k: 'pull', lead: .45, dur: 1.3, win: [840, 230, 240, 135] },
    draw(ctx, t, s) {
      const t7 = s.r('3.07'), t8 = s.r('3.08'), z = push(t, s, .04);
      K.ground(ctx, t, { glow: [960, 400, 1000, .3], stars: 30 });
      ctx.save(); zoomAt(ctx, z, 960, 450);
      const sh = sineIO(span(t, t7 - .3, t7 + .5));
      K.check(ctx, t, { x: lerp(960, 1220, sh), y: lerp(430, 300, sh), w: lerp(760, 600, sh), u: span(t, s.a - .2, s.a + .5), payee: '', rot: -.02 });
      // the pen line under PAY TO
      const pl = span(t, s.a + .6, s.a + 1.4); if (pl > 0 && sh < 1) { ctx.strokeStyle = rgba(PAPER.ink, .6 * (1 - sh)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(810, 410); ctx.lineTo(810 + 160 * sineIO(pl), 404 + 6 * Math.sin(pl * 9)); ctx.stroke(); }
      K.card(ctx, t, { x: 560, y: 360, w: 380, kind: 'answer', u: span(t, t7, t7 + .7), mine: 1, seed: 11, label: 'YOUR ANSWER' });
      K.card(ctx, t, { x: 560, y: 650, w: 380, kind: 'review', u: span(t, t8, t8 + .7), mine: 1, seed: 12, label: 'YOUR REVIEW' });
      ctx.restore();
      lab(ctx, 'PAY TO ?', 1220, 520, env(t, s.a + .8, s.b + 1, .4), { size: 28, col: P.cream });
      lab(ctx, 'NO CONTRACT', 1220, 640, env(t, s.w('contract', 0, t7 + 1.5) - .1, s.b + 1, .4), { size: 30, col: AMBER.lit });
      lab(ctx, 'NO REGISTRATION', 1220, 720, env(t, s.w('registration', 0, t8 + 1.3) - .1, s.b + 1, .4), { size: 30, col: AMBER.lit });
    } };

  // ================================================================ S25 A SECOND PROBLEM · FINISHED WITH YOU? · STILL LEARNING
  const S25 = { id: '3.09', out: { k: 'portal', lead: .5, dur: 1.3, win: [1020, 300, 300, 169] },
    draw(ctx, t, s) {
      const t10 = s.r('3.10'), t11 = s.r('3.11'), z = push(t, s, .05), mv = sineIO(span(t, t10 - .4, t10 + .8));
      K.ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 40 });
      ctx.save(); zoomAt(ctx, z, 960, 480);
      head(ctx, [['2', .6]], lerp(960, 300, mv), lerp(560, 250, mv), lerp(300, 120, mv), span(t, s.a - .1, s.a + .6));
      lab(ctx, 'A SECOND PROBLEM', lerp(960, 300, mv), lerp(680, 330, mv), env(t, s.a + .4, t10 + .6, .4), { size: 28, col: P.cream });
      const hu = span(t, t10 - .3, t10 + .6), hx = 1350, hy = 450;
      if (hu > 0) { K.globe(ctx, t, { x: 520, y: 600, r: 160, bite: .6, stream: span(t, t11 - .2, t11 + .8), to: [hx - 130, hy], a: hu, speed: .22 }); K.hull(ctx, t, { x: hx - 150, y: hy, r: 160, glow: .7, feed: .6, a: hu }); }
      const d = span(t, t10 + .5, t10 + 1.9); if (d > 0 && d < 1) K.drop(ctx, lerp(760, hx - 150, sineIO(d)), lerp(300, hy, sineIO(d)) - 60 * Math.sin(Math.PI * d), 14, 1);
      ctx.restore();
      lab(ctx, 'ONE PAYMENT', 760, 230, env(t, s.w('one-time', 0, t10 + .1) - .1, t11, .4), { size: 26, col: GOLD.lit });
      lab(ctx, 'FINISHED WITH YOU?', 1200, 760, env(t, s.w('finished', 0, t10 + 2.4) - .1, t11 + .1, .4), { size: 30, col: P.cream });
      lab(ctx, 'STILL LEARNING', 1200, 760, env(t, t11 + .3, s.b + 1, .4), { size: 32, col: GOLD.lit });
    } };

  return [S22, S23, S24, S25];
}
