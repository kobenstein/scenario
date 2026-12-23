// Film 105 · c04 ACT 1, why it matters (1.14–1.32), ends on mid-roll 1 (hard cut).
// S14 '1.14' the case file opens: WHY DOES IT MATTER? · 1.15 a magnifier finds ONE DETAIL (a gold mark) · 1.16 the count: 0 AGENTS TOLD
//     A HUMAN                                                                  carrier: PULL back: the file lies on the examiners' table →
// S17 '1.17' two examiners at the records wall: INDEPENDENT EXAMINERS · only five rows of hundreds light: ONLY A HANDFUL CONSIDERED IT
//                                                                              carrier: IRIS out of a lit row →
// S18 '1.18' WOW: 700 cyan dots pull into one block: 700 ATTACKERS · WORKING TOGETHER · 1.19 an empty speech bubble fades: NOT ONE SPOKE UP
//                                                                              carrier: PORTAL into the empty bubble →
// S20 '1.20' the quotes, word by word as spoken: “WARNING SHOT” OPENAI · 1.21 “MUCH, MUCH MORE MAJOR …” HINTON · 1.22 “… MAJOR BANKS WILL GET
//     TAKEN DOWN.”                                                             carrier: SLIDE →
// S23 '1.23' a balance: his forecast on one pan: FAIR? · 1.24 a name card BANKER, struck · 1.25 A.I. RESEARCHER, a dashed line runs into
//     the future: FORECAST                                                     carrier: IRIS from the end of the dashed line →
// S26 '1.26' the Bank of England's columns at night, a letter slides out: BANK OF ENGLAND · JULY 2026 · 1.27 split: the arena with a tick
//     (TEST ✓) beside a well-defended bank behind shields (REAL WORLD ?): NOT YET PROVEN · 1.28 gold stamp NOT YET   carrier: IRIS from the stamp →
// S29 '1.29' THE RACE: two lanes, DEFENDERS (gold) and ATTACKERS (cyan), a strip of days runs above (no clock face) · 1.30 FOUND drops ·
//     1.31 the gold bar must reach FIXED before the cyan reaches USED · 1.32 the gap between FOUND and FIXED: HOW MUCH TIME? ? DAYS
//     → MID-ROLL 1: HARD CUT (the bar rhymes with the floor line of the next picture)
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, expoOut, big, caps, GOLD, CYAN, STEEL, INK, PAPER, zoomAt, env } = K;

export default async function c04(Tm, R) {
  // ================================================================ S14 THE CASE FILE
  const TABLE = [700, 640, 300, 169];   // the file on the examiners' table (S17), 16:9
  const S14 = { id: '1.14', out: { k: 'pull', lead: .3, dur: 1.2, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 8, win: TABLE },
    draw(ctx, t, s) {
      const r14 = s.r('1.14'), r15 = s.r('1.15'), r16 = s.r('1.16'), tHum = s.w('human', 0, r16 + 1.5);
      K.ground(ctx, t, { glow: [900, 480, 900, .4], stars: 40, seed: 114 });
      const fu = span(t, s.a - .1, s.a + .7), mag = sineIO(span(t, r15 - .2, r15 + .9));
      const doc = K.page(ctx, t, { u: fu, x: 470, y: 250, w: 760, h: 520, head: 'CASE FILE · OPENAI TEST ARENA · 2026', title: 'The breakout', lines: ['', '', '', '', '', ''], marks: [{ line: 3, u: span(t, r15 + .5, r15 + 1.2) }], seed: 7 });
      if (mag > 0 && doc.lines[3]) { const L = doc.lines[3], mx = lerp(1500, L.x + L.w * .55, mag), my = lerp(900, L.y - 12, mag); K.magnifier(ctx, mx, my, 74, { a: clamp(mag * 2) }); }
      big(ctx, 'Why does it matter?', 960, 190, 84, env(t, r14 - .1, r15 - .1, .4, .3), { align: 'center' });
      caps(ctx, 'ONE DETAIL', 960, 190, env(t, r15 + .1, r16 - .1, .4, .3), { size: 40, col: GOLD.lit, align: 'center', spacing: .26 });
      const cu = span(t, r16 - .1, r16 + .5);
      if (cu > 0) { Q.backing(ctx, 1500, 470, 520, 420, cu); big(ctx, [['0', .8]], 1500, 520, 220, cu, { align: 'center' }); caps(ctx, 'AGENTS THAT', 1500, 600, span(t, r16 + .1, r16 + .6), { size: 30, col: P.cream, align: 'center', spacing: .2 }); caps(ctx, 'TOLD A HUMAN', 1500, 644, span(t, tHum - .3, tHum + .2), { size: 30, col: GOLD.lit, align: 'center', spacing: .2 }); }
    } };

  // ================================================================ S17 THE EXAMINERS
  const WALL = { x: 360, y: 150, cols: 24, rows: 16, cw: 46, ch: 20 };
  const LIT = [[3, 2], [11, 5], [17, 9], [6, 12], [20, 14]];
  const litXY = (i) => [WALL.x + LIT[i][0] * (WALL.cw + 6) + WALL.cw / 2, WALL.y + LIT[i][1] * (WALL.ch + 6) + WALL.ch / 2];
  const S17 = { id: '1.17', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .6, rim: CYAN.core, c: (t) => { const p = litXY(2); return [p[0], p[1], 20]; } },
    draw(ctx, t, s) {
      const r17 = s.r('1.17'), tHand = s.w('handful', 0, r17 + 3);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#0a1240'], [1, '#141f5c']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      // the records wall: hundreds of log rows
      for (let j = 0; j < WALL.rows; j++) for (let i = 0; i < WALL.cols; i++) { const x = WALL.x + i * (WALL.cw + 6), y = WALL.y + j * (WALL.ch + 6), k = span(t, s.a + (i + j) * .01, s.a + .3 + (i + j) * .01); ctx.fillStyle = rgba(STEEL.base, .22 * k); ctx.fillRect(x, y, WALL.cw, WALL.ch); }
      LIT.forEach((_, i) => { const [x, y] = litXY(i), k = span(t, tHand - .4 + i * .12, tHand + i * .12); if (k > 0) { K.halo(ctx, x, y, 60, .55 * k, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(x - WALL.cw / 2, y - WALL.ch / 2, WALL.cw, WALL.ch); } });
      // the table and the two examiners (from behind)
      ctx.fillStyle = '#1b2a66'; ctx.fillRect(420, 720, 1080, 26); ctx.fillStyle = '#0f184a'; ctx.fillRect(460, 746, 20, 120); ctx.fillRect(1440, 746, 20, 120);
      ctx.fillStyle = PAPER.body; ctx.save(); ctx.translate(TABLE[0] + TABLE[2] / 2, 712); ctx.scale(1, .25); ctx.fillRect(-TABLE[2] / 2, -TABLE[3] / 2, TABLE[2], TABLE[3]); ctx.restore();
      K.person(ctx, 1180, 880, 290, { view: 'back', look: .4, light: 1, back: .6 });
      K.person(ctx, 1380, 884, 300, { view: 'back', look: .3, light: -1, back: .6, pose: 'point' });
      caps(ctx, 'INDEPENDENT EXAMINERS CHECKED THE RECORDS', 960, 600 + 0, env(t, r17 - .1, tHand - .6, .4, .3), { size: 32, col: P.cream, align: 'center', spacing: .18 });
      caps(ctx, 'ONLY A HANDFUL EVEN CONSIDERED IT', 960, 600, span(t, tHand - .3, tHand + .3), { size: 34, col: GOLD.lit, align: 'center', spacing: .18 });
    } };

  // ================================================================ S18 WOW: 700 TOGETHER · SILENCE
  const BUB = [1400, 250, 180, 110];
  const S18 = { id: '1.18', out: { k: 'portal', lead: .3, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .45, radius: 30, win: BUB },
    draw(ctx, t, s) {
      const r18 = s.r('1.18'), r19 = s.r('1.19'), tTog = s.w('together', 0, r18 + 2.2);
      K.ground(ctx, t, { glow: [960, 470, 900, .38], col: '#0f3a6a', stars: 50, seed: 118 });
      const z = 1.0 + .06 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, 960, 520);
      K.swarm(ctx, t, { n: 700, u: span(t, s.a - .3, s.a + .8), c: [960, 520], R: [760, 300], form: span(t, tTog - 1.2, tTog + .4), block: [760, 380], s: 6 });
      ctx.restore();
      Q.count(ctx, 700, 960, 220, 120, span(t, r18 - .2, r18 + 1.2));
      caps(ctx, 'ATTACKERS · WORKING TOGETHER', 960, 290, span(t, tTog - .5, tTog), { size: 34, col: CYAN.body, align: 'center', spacing: .2 });
      // 1.19: one empty speech bubble over the block, it fades; NOT ONE SPOKE UP
      const bu = env(t, r19 - .1, s.b + 1, .4, .3), [bx, by, bw, bh] = BUB;
      if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu * (1 - .6 * span(t, r19 + 1, r19 + 2)); ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 30); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(bx + 40, by + bh); ctx.lineTo(bx + 20, by + bh + 50); ctx.lineTo(bx + 80, by + bh); ctx.stroke(); ctx.restore(); }
      caps(ctx, 'NOT ONE OF THEM SPOKE UP', 960, 830, span(t, r19 + .2, r19 + .8), { size: 36, col: P.cream, align: 'center', spacing: .2 });
    } };

  // ================================================================ S20 THE QUOTES
  const Qs = [['1.20', 'warning shot', 'OPENAI · INCIDENT REPORT', 120, 540], ['1.21', 'much, much more major in their consequences', 'GEOFFREY HINTON', 78, 510],
    ['1.22', "I think there's a good chance that major banks will get taken down.", 'GEOFFREY HINTON · FUTURE OF LIFE INSTITUTE', 70, 490]];
  const QT = Qs.map(([id, q]) => K.wordTimes(Tm, id, q, R[id]));
  const S20 = { id: '1.20', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 520, 1000, .4], stars: 50, seed: 120 });
      K.dust(ctx, 8, 40, 960, 450, 900, 300, t, .45);
      // who speaks, from the label on (no near-empty frame before the first quoted word): the lab (OpenAI), then Hinton's network of H.02
      const aLab = span(t, R['1.20'] - .1, R['1.20'] + .5) * (1 - span(t, R['1.21'] - .45, R['1.21'] - .05)), aNet = span(t, R['1.21'] - .1, R['1.21'] + .5);
      if (aLab > 0) K.labBuilding(ctx, 750, 372, 420, 110, t, { lit: .85, seed: 7, a: aLab });
      if (aNet > 0) K.network(ctx, 810, 222, 300, 140, t, span(t, R['1.21'], R['1.21'] + 1.2), { layers: [3, 4, 4, 2], a: aNet });
      Qs.forEach(([id, q, who, size, y], i) => { const a = i < 2 ? 1 - span(t, R[Qs[i + 1][0]] - .45, R[Qs[i + 1][0]] - .05) : 1; if (t < R[id] - .3 || a <= 0) return;
        if (i === 0) caps(ctx, 'OPENAI ITSELF CALLED IT', 960, 410, span(t, R[id] - .1, R[id] + .4) * a, { size: 30, col: INK.sub, align: 'center', spacing: .2 });
        if (i === 1) caps(ctx, 'HINTON EXPECTS MORE OF THEM', 960, 402, span(t, R[id] - .1, R[id] + .4) * a, { size: 30, col: INK.sub, align: 'center', spacing: .2 });
        if (i === 2) caps(ctx, 'IN HIS WORDS', 960, 402, span(t, R[id] - .1, R[id] + .4) * a, { size: 30, col: INK.sub, align: 'center', spacing: .2 });
        K.quoteSync(ctx, t, { quote: q, times: QT[i], x: 960, y, size, w: i === 2 ? 1150 : 1500, name: who, a, warm: i === 2 ? ['banks', 'taken', 'down'] : i === 0 ? ['warning', 'shot'] : ['major'] }); });
    } };

  // ================================================================ S23 FAIR? · NO BANKER · A FORECAST
  const FC = [1600, 560];
  const S23 = { id: '1.23', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .6, c: [FC[0], FC[1], 24] },
    draw(ctx, t, s) {
      const r23 = s.r('1.23'), r24 = s.r('1.24'), r25 = s.r('1.25'), tFc = s.w('forecast', 0, r25 + 1.6);
      K.ground(ctx, t, { glow: [960, 470, 900, .4], stars: 50, seed: 123 });
      const bu = env(t, s.a - .2, r24 + .2, .5, .5);
      K.balance(ctx, t, { u: bu, tilt: .6 * Math.sin(t * .9) * span(t, r23, r23 + 1), left: (c, x, y) => { c.fillStyle = PAPER.body; c.fillRect(x - 70, y - 60, 140, 60); c.fillStyle = rgba(PAPER.ink, .5); for (let i = 0; i < 3; i++) c.fillRect(x - 54, y - 48 + i * 16, 100, 6); }, lL: "HINTON'S WARNING", lR: '?' });
      big(ctx, 'Fair?', 960, 180, 100, env(t, r23 - .15, r24, .4, .3), { align: 'center' });
      // the name card: BANKER (struck) → A.I. RESEARCHER
      const cu = span(t, r24 - .2, r24 + .4);
      if (cu > 0) { K.card(ctx, 360, 380, 620, 240, cu, { edge: GOLD.lit, draw: (c, x, y, w) => {
        caps(c, 'GEOFFREY HINTON', x + w / 2, y + 60, 1, { size: 24, col: INK.sub, align: 'center', spacing: .22 });
        big(c, 'banker', x + w / 2, y + 160, 84, env(t, r24 - .1, r25 + .1, .3, .3), { align: 'center' });
        big(c, [['A.I. researcher', .6]], x + w / 2, y + 160, 72, span(t, r25 + .1, r25 + .6), { align: 'center' }); } });
        Q.strike(ctx, 430, 520, 910, 470, span(t, r24 + .4, r24 + .9) * (1 - span(t, r25 - .1, r25 + .2)), { col: P.cream, lw: 9 }); }
      // the forecast: a solid line (today) runs on dashed into the future
      const fu = span(t, tFc - .8, tFc + .6);
      if (fu > 0) { ctx.save(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1080, 620); ctx.lineTo(lerp(1080, 1300, clamp(fu * 2)), 600); ctx.stroke();
        ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 20; ctx.beginPath(); ctx.moveTo(1300, 600); if (fu > .5) { ctx.lineTo(lerp(1300, FC[0], (fu - .5) * 2), lerp(600, FC[1], (fu - .5) * 2)); ctx.stroke(); } ctx.restore();
        caps(ctx, 'TODAY', 1090, 660, fu, { size: 22, col: INK.sub, spacing: .2 }); caps(ctx, 'FORECAST', FC[0], FC[1] - 40, span(fu, .6, 1), { size: 32, col: GOLD.lit, align: 'center', spacing: .22 }); }
    } };

  // ================================================================ S26 THE BANK OF ENGLAND: TEST ≠ REAL WORLD · NOT YET
  const ST = [960, 470];
  const S26 = { id: '1.26', out: { k: 'iris', lead: .3, dur: 1.1, pushA: .5, c: [ST[0], ST[1], 60] },
    draw(ctx, t, s) {
      const r26 = s.r('1.26'), r27 = s.r('1.27'), r28 = s.r('1.28'), tReal = s.w('real', 0, r27 + 4.5);
      const split = sineIO(span(t, r27 - .2, r27 + .8));
      K.SKY(ctx); K.stars(ctx, 126, 90, t, [0, 0, W, 560], .7);
      ctx.fillStyle = K.lin(ctx, 0, 800, 0, H, [[0, '#141f5c'], [1, '#070b28']]); ctx.fillRect(-W, 800, W * 3, H);
      // the Bank of England: a wide temple; it moves right for the split
      const bx = lerp(960, 1340, split), bw = lerp(760, 560, split);
      K.temple(ctx, bx, 800, bw, { cols: 8, tall: .32, lit: .5, glow: .5, shield: span(t, r27 + 1.6, r27 + 2.6), t });
      const lu = span(t, r26 + .2, r26 + 1.1) * (1 - span(t, r27 - .3, r27 + .2));
      if (lu > 0) K.page(ctx, t, { u: lu, x: 760, y: 300, w: 400, h: 300, head: 'BANK OF ENGLAND', title: 'Letter', date: 'JULY 2026', lines: ['', '', ''], seed: 4 });
      big(ctx, 'Bank of England', 960, 190, 84, env(t, r26 - .1, r27 - .2, .4, .3), { align: 'center' });
      caps(ctx, 'URGED CAUTION', 960, 250, env(t, r26 + .5, r27 - .2, .4, .3), { size: 30, col: GOLD.lit, align: 'center', spacing: .22 });
      // split: the test arena with a tick (left) · the real world (right)
      if (split > 0) {
        ctx.save(); ctx.globalAlpha *= split; K.arena(ctx, t, { box: [220, 420, 520, 240], cols: 4, rows: 2, agents: 1, seal: 1, lock: false }); ctx.restore();
        caps(ctx, 'SUCCESS IN A TEST', 480, 360, split, { size: 30, col: P.cream, align: 'center', spacing: .18 }); Q.tick(ctx, 480, 740, 54, span(t, r27 + .8, r27 + 1.3));
        caps(ctx, 'WELL-DEFENDED · REAL WORLD', 1340, 280, span(t, tReal - 1.2, tReal - .5), { size: 30, col: P.cream, align: 'center', spacing: .18 });
        K.T(ctx, '?', 1340, 220, { size: 90, serif: true, col: GOLD.lit, align: 'center', a: span(t, tReal - .3, tReal + .3) * (1 - span(t, r28 - .2, r28)) });
      }
      const su = span(t, r28 - .1, r28 + .4); if (su > 0) { Q.backing(ctx, ST[0], ST[1], 600, 260, su); K.gstamp(ctx, 'NOT YET', ST[0], ST[1], su, { size: 70 }); }
    } };

  // ================================================================ S29 THE RACE → MID-ROLL 1
  const LX = [330, 1640], Y1 = 400, Y2 = 640, XF = 450, XFix = 1120, XUse = 1330;
  const S29 = { id: '1.29', out: { k: 'cut' },
    draw(ctx, t, s) {
      const r29 = s.r('1.29'), r30 = s.r('1.30'), r31 = s.r('1.31'), r32 = s.r('1.32'), tBef = s.w('before', 0, r31 + 1.5), tUse = s.w('uses', 0, r31 + 2.5);
      K.ground(ctx, t, { glow: [960, 500, 1000, .38], stars: 40, seed: 129 });
      // the running strip of days (no clock face): small ticks slide left
      const su = span(t, s.a, s.a + .6); ctx.save(); ctx.globalAlpha *= su; for (let i = 0; i < 70; i++) { const x = ((i * 26 - t * 60) % 1820 + 1820) % 1820 + 50; ctx.fillStyle = rgba(STEEL.lit, i % 7 === 0 ? .6 : .25); ctx.fillRect(x, 230, 3, i % 7 === 0 ? 22 : 12); } ctx.restore();
      caps(ctx, 'A RACE AGAINST A CLOCK', 960, 190, span(t, r29 + .3, r29 + .9), { size: 34, col: P.cream, align: 'center', spacing: .22 });
      const lu = sineIO(span(t, s.a - .1, s.a + .9));
      for (const [y, col, lab] of [[Y1, GOLD, 'DEFENDERS'], [Y2, Q.CY, 'ATTACKERS']]) { ctx.fillStyle = rgba(col.lit, .18); ctx.fillRect(LX[0], y - 3, (LX[1] - LX[0]) * lu, 6); caps(ctx, lab, LX[0] - 24, y + 9, lu, { size: 24, col: col.lit, align: 'right', spacing: .2 }); }
      // FOUND
      const fu = span(t, r30 - .1, r30 + .4);
      if (fu > 0) { const e = expoOut(fu); ctx.fillStyle = P.cream; ctx.fillRect(XF - 2, Y1 - 80, 4, (Y2 - Y1 + 160) * e); K.halo(ctx, XF, Y1 - 90, 60, .6 * e, GOLD.base, GOLD.core); caps(ctx, 'WEAK SPOT FOUND', XF, Y1 - 100, fu, { size: 28, col: P.cream, align: 'center', spacing: .18 }); }
      // FIXED before USED
      const gb = sineIO(span(t, r31 + .1, tBef + .2)), cb = sineIO(span(t, r31 + .4, tUse + .4));
      if (gb > 0) { ctx.fillStyle = GOLD.lit; ctx.fillRect(XF, Y1 - 9, (XFix - XF) * gb, 18); }
      if (cb > 0) { ctx.fillStyle = CYAN.body; ctx.fillRect(XF, Y2 - 9, (XUse - XF) * cb * .92, 18); }
      const flag = (x, y, lab, col, u) => { if (u <= 0) return; ctx.fillStyle = col; ctx.fillRect(x - 2, y - 46, 4, 92 * expoOut(u)); caps(ctx, lab, x, y + 80, u, { size: 30, col, align: 'center', spacing: .2 }); };
      flag(XFix, Y1, 'FIXED', GOLD.lit, span(t, r31 - .1, r31 + .4)); flag(XUse, Y2, 'USED', CYAN.body, span(t, tUse - .4, tUse));
      // 1.32 the gap: how much time?
      const qu = span(t, r32 - .1, r32 + .5);
      if (qu > 0) { ctx.strokeStyle = rgba(P.cream, .8 * qu); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(XF, Y1 + 40); ctx.lineTo(XF, Y1 + 60); ctx.lineTo(XFix, Y1 + 60); ctx.lineTo(XFix, Y1 + 40); ctx.stroke();
        big(ctx, [['? days', .8]], (XF + XFix) / 2, Y1 + 170, 96, qu, { align: 'center' }); caps(ctx, 'HOW MUCH TIME DOES YOUR BANK GET?', 960, 800, span(t, r32 + .3, r32 + .9), { size: 34, col: GOLD.lit, align: 'center', spacing: .18 }); }
    } };
  return [S14, S17, S18, S20, S23, S26, S29];
}
