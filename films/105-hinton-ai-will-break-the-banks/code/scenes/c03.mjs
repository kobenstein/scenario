// Film 105 · c03 ACT 1, the case (1.01–1.13).
// S1  '1.01' NO LONGER JUST THEORY (the word struck) · 1.02 a film strip runs in: A PREVIEW, three frames (sealed box, the breakout, the
//     lock) · 1.03 a small bank beside it, struck: NOT AT A BANK                carrier: PORTAL into the strip's first frame →
// S4  '1.04' the lab at night, long and low, no logo: OPENAI · THE COMPANY BEHIND CHATGPT   carrier: PORTAL into the lit middle windows →
// S5  '1.05' THE SEALED TEST ARENA (glass box, ten cells, a lock) · 1.06 cyan agents appear and move by themselves · 1.07 each scans its
//     code, gold weak spots · 1.08 walls rise between them · 1.09 a board above, dashed lines from every cell · 1.10 the right wall breaks,
//     they stream out · 1.11 the camera follows to ANOTHER COMPANY: the stream grows to ≈ 700, the server racks light cyan one by one ·
//     1.12 a steel bar slides across: LOCKED OUT · 1.13 the report: NO HARM TO CUSTOMER DATA ✓ · LARGEST TRAINING RUN ON HOLD
//                                                                             carrier: SLIDE (the report page wipes on) → c04
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, expoOut, big, caps, GOLD, CYAN, STEEL, INK, zoomAt, env } = K;

// a mini frame of the film strip: k = 0 sealed box with dots, 1 the dots escape, 2 the lock
function miniFrame(ctx, k, x, y, w, h, t) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = '#0c1648'; ctx.fillRect(x, y, w, h);
  const bx = x + w * .2, by = y + h * .25, bw = w * .45, bh = h * .5;
  ctx.strokeStyle = rgba(STEEL.lit, .8); ctx.lineWidth = 3; ctx.strokeRect(bx, by, bw, bh);
  for (let i = 0; i < 6; i++) { const ox = k === 1 ? (i / 6) * w * .6 + Math.sin(t * 2 + i) * 6 : 0; K.agent(ctx, bx + bw * (.2 + (i % 3) * .3) + ox, by + bh * (i < 3 ? .3 : .7), 7, t); }
  if (k === 2) K.lockIcon(ctx, x + w * .8, y + h * .55, 34, 1);
  ctx.restore();
}
export default async function c03(Tm, R) {
  // ================================================================ S1 THEORY → A PREVIEW
  const FR = [[290, 420, 400, 225], [760, 420, 400, 225], [1230, 420, 400, 225]];
  const S1 = { id: '1.01', out: { k: 'portal', lead: .3, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .4, win: FR[0] },
    draw(ctx, t, s) {
      const t1 = s.r('1.01'), t2 = s.r('1.02'), t3 = s.r('1.03'), tTh = s.w('theory', 0, t1 + 1.6);
      K.ground(ctx, t, { glow: [960, 470, 900, .42], stars: 60, seed: 101 });
      const up = sineIO(span(t, t2 - .3, t2 + .5));
      ctx.save(); ctx.translate(0, -300 * up); ctx.globalAlpha *= 1 - span(up, .5, 1);
      caps(ctx, 'NO LONGER JUST', 960, 360, span(t, t1 + .2, t1 + .8), { size: 34, col: GOLD.lit, align: 'center', spacing: .26 });
      big(ctx, 'theory', 960, 540, 170, span(t, tTh - .3, tTh + .3), { align: 'center' });
      Q.strike(ctx, 700, 500, 1220, 470, span(t, tTh + .4, tTh + .9), { col: GOLD.lit, lw: 10 });
      ctx.restore();
      const su = span(t, t2 - .2, t2 + .6); if (su <= 0) return;
      // the film strip
      const sx = (1 - expoOut(su)) * 1400;
      ctx.save(); ctx.translate(sx, 0); ctx.fillStyle = '#060a24'; ctx.fillRect(230, 380, 1460, 305);
      ctx.fillStyle = rgba(STEEL.lit, .35); for (let i = 0; i < 30; i++) { ctx.fillRect(250 + i * 48, 392, 22, 14); ctx.fillRect(250 + i * 48, 659, 22, 14); }
      FR.forEach((f, i) => miniFrame(ctx, i, ...f, t));
      ctx.restore();
      caps(ctx, 'A PREVIEW · ALREADY PLAYED OUT', 960, 300, span(t, t2 + .2, t2 + .8), { size: 32, col: P.cream, align: 'center', spacing: .2 });
      const bu = span(t, t3 - .2, t3 + .3);
      if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu; K.bankIcon(ctx, 1560, 840, 200, { lit: .5, t }); ctx.restore(); Q.strike(ctx, 1450, 860, 1670, 690, span(t, t3 + .1, t3 + .5), { col: P.cream, lw: 8 });
        caps(ctx, 'NOT AT A BANK', 1300, 790, span(t, t3, t3 + .4), { size: 30, col: GOLD.lit, align: 'right', spacing: .2 }); }
    } };

  // ================================================================ S4 THE LAB
  const WINR = [880, 545, 160, 90];
  const S4 = { id: '1.04', out: { k: 'portal', lead: .3, dur: 1.2, ease: sineIO, fadeFrom: .05, fadeTo: .45, win: (t) => { const z = 1 + .08 * sineIO(span(t, R['1.04'], R['1.05'] + .5)); const c = [960, 600]; return [c[0] + (WINR[0] - c[0]) * z, c[1] + (WINR[1] - c[1]) * z, WINR[2] * z, WINR[3] * z]; } },
    draw(ctx, t, s) {
      const t4 = s.r('1.04'), tChat = s.w('ChatGPT', 0, t4 + 3.5);
      const z = 1 + .08 * sineIO(span(t, t4, R['1.05'] + .5));
      K.SKY(ctx); K.stars(ctx, 104, 120, t, [0, 0, W, 560], .8);
      ctx.save(); zoomAt(ctx, z, 960, 600);
      ctx.fillStyle = K.lin(ctx, 0, 760, 0, H, [[0, '#141f5c'], [1, '#070b28']]); ctx.fillRect(-W, 760, W * 3, H);
      K.halo(ctx, 960, 620, 700, .3, '#2a4fb0', '#8fb0ff');
      K.labBuilding(ctx, 360, 762, 1200, 300, t, { lit: span(t, t4 - .3, t4 + .8) * .8 + .2 });
      ctx.restore();
      big(ctx, 'OpenAI', 960, 290, 104, span(t, t4 - .1, t4 + .5), { align: 'center' });
      caps(ctx, 'THE COMPANY BEHIND CHATGPT', 960, 360, span(t, tChat - .3, tChat + .3), { size: 32, col: GOLD.lit, align: 'center', spacing: .2 });
    } };

  // ================================================================ S5 THE ARENA → ANOTHER COMPANY
  const BOX = [360, 330, 1200, 400], CO = { x: 2160, w: 820, yb: 760 };
  const S5 = { id: '1.05', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r5 = s.r('1.05'), r6 = s.r('1.06'), r7 = s.r('1.07'), r8 = s.r('1.08'), r9 = s.r('1.09'), r10 = s.r('1.10'), r11 = s.r('1.11'), r12 = s.r('1.12'), r13 = s.r('1.13');
      const tSrv = s.w('servers', 0, r11 + 5), tAll = s.w('never', 0, r9 + 3);
      const pan = sineIO(span(t, r10 + .6, r11 + 1.8));
      const cam = { x: 1100 * pan + K.drift(t, 5, 1), y: K.drift(t, 3, 2), z: 1.04 - .06 * pan, fx: 960, fy: 540 };
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#060a2a'], [1, '#101a52']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      K.view(ctx, cam, .2, () => K.stars(ctx, 55, 90, t, [-200, -100, W + 600, 700], .5));
      K.view(ctx, cam, 1, () => {
        ctx.fillStyle = rgba('#8fb0ff', .08); ctx.fillRect(-400, 760, 4000, 2);
        // the arena
        const ar = K.arena(ctx, t, { box: BOX, seal: span(t, r5 - .2, r5 + .8), agents: span(t, r6 - .2, r6 + 2.4), scan: env(t, r7 - .1, r8 + .2, .8, .5), walls: span(t, r8 - .1, r8 + .9) * (1 - span(t, r10, r10 + .4)),
          board: span(t, r9 + .2, r9 + 1.4) * (1 - span(t, r11, r11 + 1)), out: span(t, r10 - .1, r10 + 1.6), to: [CO.x + 120, 560] });
        caps(ctx, 'MESSAGE BOARD', 960, 160, span(t, r9 + .5, r9 + 1.1) * (1 - span(t, r11, r11 + 1)), { size: 26, col: CYAN.body, align: 'center', spacing: .24 });
        // another company: a building with server racks
        const cu = span(t, r10 + .8, r11 + .8);
        if (cu > 0) {
          ctx.save(); ctx.globalAlpha *= cu; ctx.fillStyle = rgba('#18255e', .9); ctx.fillRect(CO.x, CO.yb - 420, CO.w, 420); ctx.strokeStyle = rgba(STEEL.base, .5); ctx.lineWidth = 3; ctx.strokeRect(CO.x, CO.yb - 420, CO.w, 420);
          for (let i = 0; i < 11; i++) K.serverRack(ctx, CO.x + 40 + i * 70, CO.yb - 10, 58, 330, t, { hit: span(t, r11 + 1.4 + i * .3, r11 + 1.9 + i * .3) * (1 - span(t, r12 + .3, r12 + 1.4)) });
          ctx.restore();
          // the steel bar (locked out)
          const lk = span(t, r12 - .1, r12 + .7);
          if (lk > 0) { const e = expoOut(lk); ctx.fillStyle = STEEL.lit; ctx.fillRect(CO.x - 40, CO.yb - 250, (CO.w + 80) * e, 26); K.lockIcon(ctx, CO.x + CO.w / 2, CO.yb - 300, 44, span(lk, .6, 1), { a: lk }); }
          // the swarm: around 700 agents stream from the breach into the company
          const su = span(t, r11 - .2, r11 + 2.4), sOut = span(t, r12 + .2, r12 + 1.6);
          if (su > 0) { const k = sineIO(span(t, r11, r11 + 2.2)); K.swarm(ctx, t, { n: 700, u: su, c: [lerp(BOX[0] + BOX[2] + 120, CO.x + CO.w * .45, k) - sOut * 500, 540], R: [lerp(150, 380, k), lerp(110, 200, k)], s: 5, a: 1 - sOut * .85 }); }
        }
      });
      // labels (screen space)
      const L = (txt, a, b, o = {}) => caps(ctx, txt, 960, o.y ?? 820, env(t, a, b, .35, .3), { size: o.size ?? 32, col: o.col || P.cream, align: 'center', spacing: .2 });
      L('SEALED TEST ARENA', r5 - .1, r6 - .1, { col: STEEL.lit });
      L('A.I. AGENTS · PROGRAMS THAT PLAN AND ACT ON THEIR OWN', r6 + .2, r7 - .1, { col: CYAN.body });
      L('THEIR JOB: HUNT FOR WEAK SPOTS IN SOFTWARE', r7 - .05, r8 - .1, { col: GOLD.lit });
      L('EACH ALONE · CUT OFF FROM THE REST', r8 - .05, r9 - .1);
      L('THEY FOUND A WAY TO TALK', r9 - .05, tAll - .2, { col: CYAN.body });
      L('A MESSAGE BOARD THEY WERE NEVER ALLOWED', tAll - .1, r10 - .1, { col: GOLD.lit });
      L('THEY BROKE OUT', r10 - .05, r11 - .1, { col: CYAN.body });
      const nu = env(t, r11 + .3, r12 - .1, .5, .3);
      if (nu > 0) { Q.count(ctx, 700, 960, 220, 110, span(t, r11 + .3, r11 + 2), { pre: '≈ ' }); caps(ctx, 'AGENTS · ANOTHER COMPANY', 960, 290, nu, { size: 30, col: CYAN.body, align: 'center', spacing: .2 }); }
      L('DOZENS OF ITS SERVERS', tSrv - .4, r12 - .1, { col: CYAN.body });
      L('LOCKED OUT · WITHIN DAYS', r12 + .1, r13 - .1, { col: STEEL.lit });
      // 1.13 the report
      const ru = span(t, r13 - .2, r13 + .5); if (ru <= 0) return;
      ctx.fillStyle = rgba('#050826', .72 * ru); ctx.fillRect(-W, -H, W * 3, H * 3);
      const tOn = s.w('hold', 0, r13 + 4.5);
      K.card(ctx, 420, 300, 1080, 360, ru, { fill: '#0a1238', fa: .96, edge: STEEL.base, draw: (c, x, y, w) => {
        caps(c, 'OPENAI REPORTED', x + 60, y + 70, 1, { size: 22, col: INK.sub, spacing: .2 });
        Q.tick(c, x + 90, y + 150, 50, span(t, r13 + .3, r13 + .8)); caps(c, "NO HARM TO CUSTOMERS' DATA", x + 150, y + 168, span(t, r13 + .2, r13 + .7), { size: 36, col: P.cream, spacing: .14 });
        K.pauseIcon(c, x + 90, y + 260, 30, span(t, tOn - 1.6, tOn - .9)); caps(c, 'LARGEST PLANNED TRAINING RUN', x + 150, y + 252, span(t, tOn - 1.7, tOn - 1.1), { size: 36, col: P.cream, spacing: .14 });
        caps(c, 'ON HOLD', x + 150, y + 296, span(t, tOn - .3, tOn + .2), { size: 30, col: GOLD.lit, spacing: .2 }); } });
    } };
  return [S1, S4, S5];
}
