// Film 110 · CLOSE S.01–S.11, OUTRO E.01–E.07, END CARD (20:08–21:19) · builder C.
// Carriers: (01.17) the same street, you stop, NORMAL cracks → the camera tilts up into the sky (pan) · the whole constellation, the last
// line closes at the top tip, a faint cyan ring passes every star, FILM WOW S.04: the centre star flares, all 30 gold, "2026", the biggest
// pull-back until you are tiny on the roof · lineOpen on the horizon → the ring turns back to the old scans, then ahead to the morning ·
// lineOpen → the doctor and the disc side by side at the light box · portal into the light box: NORMAL lifts off, EARLY forms in gold,
// morning floods · lineOpen → dawn over the city, the constellation fades into the morning blue · END: the constellation small at the top,
// you on the roof, no type, the end-screen areas calm.
import * as K from '../lib/f110_kit.mjs';
import { lineOpen } from './common.mjs';
import { dawnWash, nightC, disc, checkG } from './p08_05.mjs';
import { clinic, card, BOX1, street1, walker, walkX } from './p01.mjs';
const { W, H, P, GOLD, AMBER, CYAN, clamp, lerp, span, sineIO, quartIO, expoOut, on, live, at, shot, FN, caps, big, T, rgba, mixHex, lin, halo, hash01,
  personA, ground, lightBox, stampWord, scanRing, sternbild, constellation, starPos, STAR, ROOF, STARPTS, PORT, CUT } = K;

// the camera tilts up: A slides down out of the frame, B (the sky) comes in from above, one continuous move
const panUp = (o = {}) => ({ k: 'fn', lead: o.lead ?? .5, dur: o.dur ?? 1.2, fn: (ctx, u, dA, dB) => {
  const e = sineIO(clamp(u)); ctx.save(); ctx.translate(0, e * H); dA(ctx); ctx.restore(); ctx.save(); ctx.translate(0, e * H - H); dB(ctx); ctx.restore(); } });
const STAR_PATH = (p) => { const n = 30, f = (p % 1) * n, i = Math.floor(f), k = f - i, [x0, y0] = STARPTS[i], [x1, y1] = STARPTS[(i + 1) % n]; return [STAR.x + lerp(x0, x1, k) * STAR.rx, STAR.y + lerp(y0, y1, k) * STAR.ry]; };
// a small bell (subscribe hint) and a pinned comment card, no type
function bell(ctx, x, y, s, a, t) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(.12 * Math.sin(t * 6) * Math.exp(-((t * 1) % 4)));
  halo(ctx, 0, 0, 60 * s, .3, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(-18 * s, 12 * s); ctx.quadraticCurveTo(-16 * s, -20 * s, 0, -22 * s); ctx.quadraticCurveTo(16 * s, -20 * s, 18 * s, 12 * s); ctx.closePath(); ctx.fill();
  ctx.fillRect(-22 * s, 12 * s, 44 * s, 5 * s); ctx.beginPath(); ctx.arc(0, 21 * s, 5 * s, 0, 7); ctx.fill(); ctx.restore(); }
function pinCard(ctx, x, y, a, t) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y - 14 * (1 - expoOut(a)));
  ctx.fillStyle = rgba('#000', .3); ctx.beginPath(); ctx.roundRect(-150 + 8, -50 + 10, 300, 100, 14); ctx.fill();
  ctx.fillStyle = '#eef0f8'; ctx.beginPath(); ctx.roundRect(-150, -50, 300, 100, 14); ctx.fill(); ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.arc(-108, -8, 20, 0, 7); ctx.fill();
  ctx.fillStyle = '#b7bdd6'; ctx.fillRect(-72, -22, 180, 10); ctx.fillRect(-72, -2, 140, 10); ctx.fillRect(-72, 18, 160, 10);
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(130, -50, 11, 0, 7); ctx.fill(); ctx.fillStyle = '#8e6a20'; ctx.fillRect(128, -42, 4, 18); ctx.restore(); }

export default function (Tm, R) {
  const BOXC = [BOX1[0] + BOX1[2] / 2, BOX1[1] + BOX1[3] / 2], TIPC = [STAR.x, STAR.y - STAR.ry];
  return [
    // S.01 you stop; the word NORMAL above you cracks ("If normal can be wrong") and drifts; the camera tilts up to the sky
    shot({ id: 'S.01', type: 'M', push: 0, c0: [860, 560, 1.12], cam: [[['what else did we miss', -.4], 860, 430, 1.0, 1.8]],
      bg: (ctx, t) => street1(ctx, t, { sun: 1 }),
      els: [FN(['S.01', -1.6], (ctx, t, u, s) => walker(ctx, t, walkX(t, s.R), { stop: on(t, s, ['S.01', .2], .9), look: on(t, s, ['what else did we miss', -.3], 1.0), crack: on(t, s, ['S.01', .25], 1.1) }), { d: .01 })],
      out: panUp() }),
    // S.02 the whole constellation over the city, you on the roof: the last line closes at the top tip · S.03 a faint cyan ring passes over
    // the sky and touches every star · S.04 FILM WOW: the centre star flares with long cross glints, all 30 burn gold, 2026 in gold; the
    // biggest pull-back of the film, until you are tiny
    shot({ id: 'S.02', type: 'W', push: 0, c0: [TIPC[0], TIPC[1] + 40, 1.7], cam: [[['S.03', -.2], 960, 470, 1.32, 2.6], [['This was the year', -.1], 960, 600, .96, 3.6]],
      bg: (ctx, t, s) => { const wow = on(t, s, ['started discovering', -.25], .9);
        sternbild(ctx, t, { lit: (p) => (p === 1 ? on(t, s, ['S.02', .15], 1.1) : 1), flare: on(t, s, ['S.04', .1], 1.0) * (.75 + .25 * wow), ghost: .3, line: 1, warm: .5 + .2 * wow, dawn: .6 + .1 * wow, you: 1 });
        const p = span(t, at(s, 'S.03') + .2, at(s, 'S.03') + 3.3);
        if (p > 0 && p < 1) { const [rx, ry] = STAR_PATH(p); scanRing(ctx, rx, ry, 46, t, { a: .55 * Math.sin(Math.PI * p), think: .8 }); }
        for (let i = 0; i < 30; i++) { const d = p * 30 - i; if (d > 0 && d < 1.2 && p < 1) { const [x, y] = STAR_PATH(i / 30); halo(ctx, x, y, 40, .7 * (1 - d / 1.2), CYAN.body, CYAN.core); } }
        if (wow > 0) halo(ctx, STAR.x, STAR.y, 520 * wow, .35 * wow, K.SC.glow, K.SC.core);
        if (wow > 0) for (let i = 0; i < 30; i++) { const [x, y] = STAR_PATH(i / 30), k = clamp(wow * 2 - Math.hypot(x - STAR.x, y - STAR.y) / 400); if (k > 0) halo(ctx, x, y, 46, .45 * k, K.SC.glow, K.SC.core); } },
      els: [FN(['stopped talking', -.2], (ctx, t, u) => { const k = K.rise(u); if (k <= 0) return; halo(ctx, 960, 190, 300, .25 * k, K.SC.glow, K.SC.lit);
        ctx.save(); ctx.globalAlpha *= k; T(ctx, '2026', 960, 230 + (1 - k) * 40, { size: 130, weight: 800, col: K.SC.glow, align: 'center', spacing: .02 }); ctx.restore(); }, { d: .8, to: ['S.05', -.6] })],
      out: lineOpen(780, { lead: .45, dur: 1.1 }) }),
    // S.05 the ring turns back to a stack of old scans ("only looked back") · S.06 it turns forward to the horizon: the morning begins there
    shot({ id: 'S.05', type: 'M', push: .02, c0: [960, 540, 1], bg: (ctx, t, s) => { nightC([960, 520, 1100, .26], { dawn: .7, stars: 40 })(ctx, t);
        const m = on(t, s, ['look ahead', -.2], 1.6); halo(ctx, 1700, 780, 1100 * (.4 + .6 * m), .8 * m, AMBER.base, '#ffe2a8'); dawnWash(ctx, .8 * m);
        ctx.fillStyle = '#080d2c'; ctx.fillRect(-W, 780, W * 3, H); ctx.fillStyle = rgba('#ffd890', .25 + .4 * m); ctx.fillRect(-W, 780, W * 3, 2); },
      els: [FN(['S.05', -1.6], (ctx, t, u, s) => {
        const back = on(t, s, ['looked back', -.2], 1.1), ahead = on(t, s, ['look ahead', -.2], 1.4);
        for (let i = 0; i < 7; i++) card(ctx, 360 + 8 * Math.sin(i * 2.1), 700 - i * 34, 150, t, { a: on(t, s, ['old scans', -.4 + i * .06], .6) * (1 - .5 * ahead), rot: (hash01(i) - .5) * .12, stamp: 1 });
        const rx = lerp(lerp(960, 620, back), 1380, ahead); scanRing(ctx, rx, 520, 130, t, { a: 1, think: .7 });
        disc(ctx, rx, 520, 34, t, {});
      }, { d: .01 })],
      out: lineOpen(560, { lead: .4, dur: 1.0 }) }),
    // S.07 the doctor (indigo) and the disc side by side: not instead · S.08 both at the light box ("Alongside") · S.09 the doctor and the
    // cyan ring read the same scan, her amber check, its cyan check
    shot({ id: 'S.07', type: 'M', push: 0, c0: [900, 520, 1.05], cam: [[['S.08', -.2], 560, 470, 1.25, 1.4], [['S.09', .3], BOXC[0] + 140, BOXC[1] + 40, 1.6, 2.0]],
      bg: (ctx, t) => { clinic(ctx, t, { box: 1, lamp: .7, dawn: .35 }); dawnWash(ctx, .4); },
      els: [FN(['S.07', -1.6], (ctx, t, u, s) => {
        const al = on(t, s, ['S.08', -.3], 1.2), x = lerp(820, 600, al), dx = lerp(1080, 760, al), dy = lerp(560, 460, al);
        personA(ctx, x, 800, 330, { pose: 'look', dir: -1, long: true, look: .1 + .1 * al, light: -1, back: .3, rim: AMBER.base });
        disc(ctx, dx, dy + 6 * Math.sin(t * 1.4), 44, t, {});
        const rd = on(t, s, ['doctor reads', -.2], .9); if (rd > 0) scanRing(ctx, BOXC[0], BOXC[1], 120, t, { a: on(t, s, ['machine may read it too', -.3], .9), think: .8 });
        checkG(ctx, BOXC[0] - 110, BOXC[1] - 120, 30, on(t, s, ['doctor reads', .4], .5), AMBER.lit, AMBER.base);
        checkG(ctx, BOXC[0] + 110, BOXC[1] - 120, 30, on(t, s, ['machine may read it too', .6], .5));
      }, { d: .01 })],
      out: PORT(BOX1, { lead: .45, dur: 1.05 }) }),
    // S.10 the stamp NORMAL on the scan lifts off the picture ("won't be normal") · S.11 in its place EARLY forms in gold, morning light
    // floods in from the horizon
    shot({ id: 'S.10', type: 'E', push: .02, c0: [960, 540, 1], bg: (ctx, t, s) => { const m = on(t, s, ['early', -.1], 1.4);
        ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 0 }); lightBox(ctx, 300, 90, 1320, 740, t, { on: 1 - .6 * m });
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 1080, 0, 1080 - 1100 * m, [[0, rgba('#ffcf8a', .55 * m)], [1, rgba('#ffcf8a', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore(); },
      els: [FN(['S.10', -1.6], (ctx, t, u, s) => {
        stampWord(ctx, 'NORMAL', 1210, 640, 1, { size: 112, lift: on(t, s, ["won't be normal", -.1], 1.3) });
        const e = on(t, s, ['early', -.05], .5); if (e > 0) { halo(ctx, 1210, 620, 560 * e, .32 * e, GOLD.base, GOLD.core); stampWord(ctx, 'EARLY', 1210, 640, e, { size: 120, col: GOLD.lit, rot: -.03 }); }
      }, { d: .01 })],
      out: lineOpen(700, { lead: .4, dur: 1.1 }) }),
    // E.01 dawn over the city: the light reaches every window, not only the towers · E.02 the constellation fades into the morning blue, you
    // on the roof · E.03 you turn a little toward the light · E.04 a small bell at the roof edge · E.05–E.06 construction lines trace the
    // constellation, the grid completes · E.07 a pin and a comment card
    shot({ id: 'E.01', type: 'W', push: 0, c0: [960, 600, 1.08], cam: [[['E.01', .2], 960, 560, 1.0, 4.0]],
      bg: (ctx, t, s) => sternbild(ctx, t, { lit: 30, ghost: 0, line: 1, dawn: 1, warm: lerp(.45, 1, on(t, s, ['reach everyone', -.4], 2.4)), starA: 1 - .5 * on(t, s, ['E.02', 0], 2.5), look: .8 - .5 * on(t, s, ['E.03', 0], 1.0), you: 1 }),
      els: [FN(['E.04', -.1], (ctx, t, u, s) => bell(ctx, 1290, 820, .9, u, t), { d: .6, to: ['E.05', .4] }),
        FN(['E.05', 0], (ctx, t, u, s) => { const g = on(t, s, ['E.05', 0], 2.6), done = on(t, s, ['E.06', .2], 1.0); ctx.save(); ctx.globalAlpha *= u * .8;
          ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 1.5; ctx.setLineDash([6, 8]);
          for (let i = 0; i < 5; i++) { const q = -Math.PI / 2 + i * 2 * Math.PI / 5, k = clamp(g * 5 - i); if (k <= 0) continue; ctx.beginPath(); ctx.moveTo(STAR.x, STAR.y); ctx.lineTo(STAR.x + Math.cos(q) * STAR.rx * k, STAR.y + Math.sin(q) * STAR.ry * k); ctx.stroke(); }
          ctx.beginPath(); ctx.ellipse(STAR.x, STAR.y, STAR.rx, STAR.ry, 0, -Math.PI / 2, -Math.PI / 2 + 6.283 * g); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(STAR.x, STAR.y, STAR.rx * .5, STAR.ry * .5, 0, -Math.PI / 2, -Math.PI / 2 + 6.283 * done); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }, { d: .8, to: ['E.07', .6] }),
        FN(['E.07', .1], (ctx, t, u) => pinCard(ctx, 660, 760, u, t), { d: .6, to: ['END', -.4] })],
      out: CUT }),   // END continues the same picture (matched frame)
    // END (15 s, no VO, no type): the constellation small at the top centre in first light, you small on the roof, a slow breathing push;
    // the end-screen areas left and right of the centre stay calm
    shot({ id: 'END', type: 'W', push: .025, c0: [960, 560, 1.0],
      bg: (ctx, t, s) => { const k = sineIO(span(t, s.a, s.a + 3.5)); sternbild(ctx, t, { lit: 30, ghost: 0, line: 1, dawn: 1, warm: 1, starA: .5 + .2 * k, starS: lerp(1, .6, k), starY: lerp(STAR.y, 330, k), look: .3, you: 1 }); } }),
  ];
}
