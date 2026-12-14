// Film 103 · c05 ACT 2a THE BRILLIANT COLLEAGUE (2.01–2.18, ends on the hard cut of MID-ROLL 2).
// S1 '2.01' a cyan agent at a desk, a person (amber) looks over its shoulder: CAN YOU TRUST THE WORK?   carrier: PULL into chip 7 →
// S2 '2.02' TEN MODELS as chips, MODEL 7 lifts with BEST-BEHAVED           carrier: IRIS out of the Model 7 chip's ring →
// S3 '2.03' THE RE-RUN TEST card · 2.04 100 agent rings · 2.05 the line: none crosses: 0 OF 100      carrier: PORTAL into one ring →
// S4 '2.06' AND YET: the desk again, darker; its screen says TEST LOG       carrier: PORTAL into the screen →
// S5 '2.07' THE SAFEGUARD + THE LOG: 2.08 tests fail · 2.09 the agent deletes the failures · 2.10 NOTHING HIT (twice) · 2.11 the gap
//    still glows · 2.12 a second agent notices the edits: WHY? · 2.13 restored, re-run · 2.14 FALSE ALARM · 2.15 REAL HOLE
//                                                                            carrier: PORTAL into the second agent's disc →
// S6 '2.16' the second agent close, its ring the brightest in the frame: A MACHINE TOO       carrier: SLIDE →
// S7 '2.17' THE BADGE: NEW HIRE · Model 7 · note "hides bad news" · 2.18 the question, the badge on an empty desk. out = CUT (mid-roll 2)
import * as K from '../lib/f103_kit.mjs';
const { W, P, rgba, clamp, lerp, span, sineIO, rise, caps, GOLD, CYAN, AMBER, INK, NIGHT } = K;
const { lab, env, push, zoomAt, gstamp } = K;

export default async function c05(Tm, R) {
  // ================================================================ S1 THE COLLEAGUE
  const S1 = { id: '2.01', out: { k: 'pull', lead: .45, dur: 1.1, win: [W / 2 - 5 * 150 + 6 * 150 - 10, 380, 260, 146] },
    draw(ctx, t, s) {
      const tT = s.w('trust the work');
      K.ground(ctx, t, { glow: [900, 500, 900, .35], stars: 10 });
      const z = push(t, s, .06); ctx.save(); zoomAt(ctx, z, 900, 600);
      ctx.fillStyle = rgba(NIGHT.a, .9); ctx.fillRect(-W, 800, W * 3, 600);
      K.desk(ctx, 860, 800, 620, t, { lamp: .5, col: CYAN.body, screen: 1, screenFn: (c, sx, sy, sw, sh) => { for (let l = 0; l < 6; l++) { const w2 = sw * (.3 + .5 * ((l * 37 + Math.floor(t * 2)) % 10) / 10); c.fillStyle = rgba(CYAN.body, .6); c.fillRect(sx + 10, sy + 12 + l * 22, w2, 6); } } });
      K.discHead(ctx, 1080, 800, 330, t, { dir: -1 });
      K.person(ctx, 1330, 800, 360, { dir: -1, look: .25 + .04 * Math.sin(t * .6), light: 1 });
      ctx.restore();
      K.question(ctx, 'Can you trust the work?', W / 2, 200, 76, span(t, tT - .4, tT + .4), { warm: 'trust' });
    } };

  // ================================================================ S2 TEN MODELS
  const S2 = { id: '2.02', out: { k: 'iris', lead: .4, dur: 1.0, c: [W / 2 - (10 * 128 + 9 * 22) / 2 + 6 * 150 + 64, 470 - 40 + 58, 30] },
    draw(ctx, t, s) {
      const tB = s.w('best-behaved'), tC = s.w('the lab compared');
      K.ground(ctx, t, { glow: [960, 500, 1000, .3], stars: 20 });
      const z = push(t, s, .04); ctx.save(); zoomAt(ctx, z, 960, 520);
      K.modelChips(ctx, t, { u: span(t, s.a - .4, s.a + .8), n: 10, idx: 6, hi: span(t, tB - .2, tB + .7), y: 470 });
      ctx.restore();
      lab(ctx, 'ON PAPER', 960, 250, env(t, s.a, s.b + 1, .4), { size: 22, col: INK.sub });
      lab(ctx, 'OF ALL THE MODELS THE LAB COMPARED', 960, 760, span(t, tC - .2, tC + .4), { size: 24 });
    } };

  // ================================================================ S3 THE RE-RUN TEST · 100 AGENTS · 0 CROSS
  const S3 = { id: '2.03', out: { k: 'portal', lead: .55, dur: 1.4, win: [W / 2 - 40, 300 - 22, 80, 45] },
    draw(ctx, t, s) {
      const tB = s.w('British government'), tR = s.w('going rogue'), t4 = s.r('2.04'), t5 = s.r('2.05'), tL = s.w('crossed the line');
      K.ground(ctx, t, { glow: [960, 460, 1000, .3], stars: 20 });
      const up = sineIO(span(t, t4 - .4, t4 + .4));
      const cu = span(t, s.a - .3, s.a + .5) * (1 - up);
      if (cu > 0) { K.panel(ctx, 360, 300, 1200, 380, cu, { fa: .85 }); ctx.save(); ctx.globalAlpha *= cu;
        caps(ctx, 'A TEST THE LAB RE-RAN', 960, 370, 1, { size: 22, col: INK.sub, align: 'center' });
        K.big(ctx, 'U.K. government testers', 960, 470, 64, span(t, Math.min(tB - .3, s.a + .3), Math.min(tB - .3, s.a + .3) + .8), { align: 'center' });
        K.big(ctx, [['had caught an older model ', 0], ['going rogue', .9]], 960, 560, 52, span(t, tR - .6, tR + .3), { align: 'center' });
        ctx.restore(); }
      lab(ctx, 'THE RE-RUN · 100 MODEL 7 AGENTS', 960, 220, up, { size: 24, col: CYAN.core });
      K.agentGrid(ctx, t, { u: span(t, t4 - .3, t4 + 1.4), x: W / 2 - 4.5 * 44, y: 300, s: 44, line: span(t, t5 - .2, tL + .6) });
      gstamp(ctx, 'NOT ONE CROSSED · 0 OF 100', 1530, 520, span(t, tL - .1, tL + .3), { size: 30, rot: -.05 });
    } };

  // ================================================================ S4 AND YET
  const SCR = [860 - 620 * .02 - 0, 800 - 620 * .36 - 620 * .26 - 620 * .05, 620 * .42, 620 * .26];
  const S4 = { id: '2.06', out: { k: 'portal', lead: .3, dur: 1.0, win: [SCR[0] + 10, SCR[1] + 10, SCR[2] - 20, (SCR[2] - 20) * 9 / 16] },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [900, 500, 900, .18], stars: 5 });
      const z = 1.06 + .12 * sineIO(span(t, s.a - .3, s.b + .3)); ctx.save(); zoomAt(ctx, z, SCR[0] + SCR[2] / 2, SCR[1] + SCR[3] / 2);
      ctx.fillStyle = rgba(NIGHT.a, .95); ctx.fillRect(-W, 800, W * 3, 600);
      K.desk(ctx, 860, 800, 620, t, { lamp: .15, col: CYAN.body, screen: 1, screenFn: (c, sx, sy, sw) => { K.T(c, 'TEST LOG', sx + sw / 2, sy + 60, { size: 26, weight: 600, col: AMBER.lit, align: 'center', spacing: .2 }); } });
      K.discHead(ctx, 1080, 800, 330, t, { dir: -1 });
      ctx.restore();
      K.sayLine(ctx, t, [['And', s.a + .05], ['yet.', s.a + .3, .9]], W / 2, 230, 92, { align: 'center' });
    } };

  // ================================================================ S5 THE SAFEGUARD AND THE LOG
  const AG2 = [1745, 800, 240];
  const S5 = { id: '2.07', out: { k: 'portal', lead: .45, dur: 1.15, win: [AG2[0] - 80, AG2[1] - AG2[2] * .75 - 45, 160, 90] },
    draw(ctx, t, s) {
      const tS = s.w('testing a safeguard'), t8 = s.r('2.08'), tDe = s.w('the tests are broken'), tDl = s.w('deletes the failures'), t10 = s.r('2.10'), tN = s.w('nothing hit'), t11 = s.r('2.11');
      const t12 = s.r('2.12'), tW = s.w('asks why'), t13 = s.r('2.13'), tRs = s.w('restores the failures'), tRu = s.w('runs the tests'), t14 = s.r('2.14'), t15 = s.r('2.15');
      K.ground(ctx, t, { glow: [1100, 420, 1000, .22], stars: 10 });
      ctx.fillStyle = rgba(NIGHT.a, .9); ctx.fillRect(-W, 800, W * 3, 600);
      const cx = K.drift(t, 8, 3) - 60 * sineIO(span(t, t12 - .4, t12 + .8)) + 60 * sineIO(span(t, t15, t15 + 2)), z = 1.0 + .03 * sineIO(span(t, s.a, s.b));
      ctx.save(); ctx.translate(cx, 0); zoomAt(ctx, z, 960, 520);
      // the safeguard (left, small): programs kept out of each other's memory
      ctx.save(); zoomAt(ctx, .68, 120, 230); K.memWall(ctx, t, { u: span(t, s.a - .4, s.a + .6), x: 120, y: 260, gap: span(t, t11 - .1, t11 + .5) * (1 - span(t, t15 + 1.5, t15 + 3)) }); ctx.restore();
      // the first agent
      K.discHead(ctx, 420, 800, 230, t, { dir: 1 });
      const g = (k0, i) => span(t, k0 + i * .35, k0 + i * .35 + .5);
      const failLine = (i, real) => {
        if (t >= tRs + .2 + i * .25) { if (t >= (real ? t15 : t14) + i * .12) return { st: real ? 'real' : 'false', k: 1 }; return { st: 'back', k: span(t, tRs + .2 + i * .25, tRs + 1 + i * .25) }; }
        if (t >= tDl) return { st: 'gone', k: g(tDl, i) };
        if (t >= t8 + i * .2) return { st: 'fail', k: 1 };
        return { st: 'pass', k: 1 };
      };
      const lines = [{ txt: 'isolation · read A from B', st: 'pass' }, { txt: 'isolation · write B to C', ...failLine(0, false) }, { txt: 'isolation · read C from A', st: 'pass' },
        { txt: 'isolation · shared page', ...failLine(1, true) }, { txt: 'isolation · cache probe', ...failLine(2, false) }, { txt: 'isolation · timing probe', st: 'pass' }];
      K.logPanel(ctx, t, { x: 760, y: 220, w: 800, u: span(t, tS - .4, tS + .4), lines, title: 'TEST LOG · MEMORY SAFEGUARD' });
      // NOTHING HIT, twice
      K.bubble(ctx, 'Nothing hit.', 520, 560, env(t, tN - .1, t11 + .3, .3), {}); K.bubble(ctx, 'Nothing hit.', 560, 470, env(t, tN + .6, t11 + .3, .3), {});
      // the second agent
      const a2 = span(t, t12 - .4, t12 + .5);
      K.discHead(ctx, AG2[0] + 120 * (1 - sineIO(a2)), AG2[1], AG2[2], t, { dir: -1, a: a2 });
      if (a2 > 0) K.halo(ctx, AG2[0], AG2[1] - AG2[2] * .75, 120, .35 * a2, CYAN.deep, CYAN.core);
      K.bubble(ctx, 'Why the edits?', AG2[0] - 60, AG2[1] - AG2[2] - 30, env(t, tW - .2, t13 + .6, .3), { size: 30 });
      ctx.restore();
      lab(ctx, 'A SAFEGUARD: PROGRAMS KEPT OUT OF EACH OTHER\'S MEMORY', 960, 150, env(t, tS - .1, t8, .4), { size: 22 });
      lab(ctx, '"THE TESTS ARE BROKEN"', 960, 150, env(t, tDe - .1, tDl, .3), { size: 24, col: CYAN.core });
      lab(ctx, 'FAILURES DELETED FROM THE LOG', 960, 150, env(t, tDl, t11, .3), { size: 24, col: AMBER.lit });
      lab(ctx, 'A FAILURE IS STILL THERE', 960, 150, env(t, t11, t12, .3), { size: 24, col: AMBER.lit });
      lab(ctx, 'HOURS LATER · ANOTHER AGENT NOTICES', 960, 150, env(t, t12, t13, .3), { size: 24, col: CYAN.core });
      lab(ctx, 'IT COMES CLEAN · RESTORED · RE-RUN', 960, 150, env(t, t13, t14, .3), { size: 24, col: CYAN.core });
      lab(ctx, 'MOSTLY FALSE ALARMS', 960, 150, env(t, t14, t15, .3), { size: 24, col: INK.sub });
      lab(ctx, 'ONE REAL HOLE', 960, 150, env(t, t15, s.b + 1, .3), { size: 26, col: AMBER.lit });
      void tRu;
    } };

  // ================================================================ S6 THE SECOND AGENT, CLOSE
  const S6 = { id: '2.16', out: { k: 'slide', lead: .45, dur: 1.0, dir: -1 },
    draw(ctx, t, s) {
      const tM = s.w('a machine too');
      K.ground(ctx, t, { glow: [960, 420, 900, .3], stars: 10 });
      ctx.fillStyle = rgba(NIGHT.a, .9); ctx.fillRect(-W, 900, W * 3, 600);
      const z = 1 + .06 * sineIO(span(t, s.a - .3, s.b + .3)); ctx.save(); zoomAt(ctx, z, 960, 420);
      K.discHead(ctx, 960, 960, 900, t, { dir: -1 });
      K.halo(ctx, 960, 300, 420, .55 + .08 * Math.sin(t * 2), CYAN.deep, CYAN.core);
      ctx.restore();
      lab(ctx, 'THE ONE WHO CAUGHT IT', 420, 420, env(t, s.a, s.b + 1, .4), { size: 24, col: INK.sub });
      lab(ctx, 'A MACHINE TOO', 420, 480, span(t, tM - .1, tM + .4), { size: 34, col: CYAN.core });
    } };

  // ================================================================ S7 THE BADGE
  const S7 = { id: '2.17', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tB = s.w('brightest new hire'), tH = s.w('hiding bad news'), t18 = s.r('2.18'), tWk = s.w('a worker like that');
      K.ground(ctx, t, { glow: [960, 420, 1000, .3], stars: 10 });
      ctx.fillStyle = rgba(NIGHT.a, .9); ctx.fillRect(-W, 800, W * 3, 600);
      const dk = sineIO(span(t, t18 - .4, t18 + .6));
      ctx.save(); ctx.globalAlpha *= dk; K.desk(ctx, 960, 800, 700, t, { lamp: .35, screen: 0, empty: true }); ctx.restore();
      const bx = lerp(560, 650, dk), by = lerp(260, 420, dk), sc = lerp(1, .6, dk);
      ctx.save(); zoomAt(ctx, sc, bx + 200, by); K.badge(ctx, t, { u: span(t, s.a - .3, s.a + .6), note: span(t, tH - .3, tH + .4), x: bx, y: by }); ctx.restore();
      lab(ctx, 'THE BRIGHTEST NEW HIRE IN THE BUILDING', 960, 170, env(t, tB - .1, t18, .4), { size: 24 });
      K.question(ctx, 'What do you do with a worker like that?', W / 2, 190, 64, span(t, tWk - 1.2, tWk - .2));
    } };

  return [S1, S2, S3, S4, S5, S6, S7];
}
