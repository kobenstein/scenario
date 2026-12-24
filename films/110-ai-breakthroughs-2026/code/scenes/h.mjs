// Film 110 · HOOK H.01–H.23 (0:00–1:02) · the motion director's probe scene (sets the look for all builders).
// Through-line: the thumbnail (the star chart of 2026 over the night city) → the top tip (place 1) becomes the clinic lamp → NORMAL →
// the file → a machine re-reads it, a gold point → the crack in NORMAL → pull back out of one window into the sky: 30 faint points →
// three teasers (scroll, primes, the stars at the tip) → the camera tilts down onto the roof edge, which becomes place 30's ground line.
// Carriers: iris star→lamp · portal into the light box · pull into the card · slide (folder) · pull into the clinic window · portal into
// the dark window · pull into a city window · iris star 3→scroll · slide (the unrolled sheet) · pull into star 2 · lineOpen (roof edge).
import * as K from '../lib/f110_kit.mjs';
import { lineOpen } from './common.mjs';
const { W, H, P, GOLD, AMBER, CYAN, NIGHT, PAPER, clamp, lerp, span, sineIO, quartIO, rise, on, live, at, shot, FN, caps, big, T, rgba, mixHex, lin, rad, halo, drift, prng,
  STAR, ROOF, starPos, starIdx, sternbild, sky, constellation, lamp, lightBox, scanSlice, stampWord, folder, scanRing, carSide, scroll, primeLine, gownSit, coatHook,
  monthTicks, youA, personA, machine, ground, PULL, PORT, IRIS, SLIDE } = K;

// ---------------------------------------------------------------- the clinic room (H.02–H.04, H.08)
const BOX = [170, 250, 330, 300], LAMP = [960, 150, 62];
function room(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 800, [[0, '#070c2c'], [1, '#121c54']]); ctx.fillRect(-W, -H, W * 3, H + 800 + 1);
  ctx.fillStyle = lin(ctx, 0, 800, 0, 1200, [[0, '#0b1134'], [1, '#05081c']]); ctx.fillRect(-W, 800, W * 3, H);
  ctx.fillStyle = rgba('#3a5cc0', .25); ctx.fillRect(-W, 799, W * 3, 2);
  lamp(ctx, ...LAMP, t, { on: o.lamp ?? 1 });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 190, 0, 700, [[0, rgba(GOLD.lit, .16 * (o.lamp ?? 1))], [1, rgba(GOLD.lit, .02)]]);
  ctx.beginPath(); ctx.moveTo(910, 200); ctx.lineTo(1010, 200); ctx.lineTo(1480, 700); ctx.lineTo(940, 700); ctx.closePath(); ctx.fill(); ctx.restore();
  lightBox(ctx, ...BOX, t, { on: o.box ?? .35, scan: o.scan });
  ctx.fillStyle = '#05081c'; ctx.fillRect(1040, 676, 12, 124); ctx.fillRect(1380, 676, 12, 124);   // the bed
  ctx.fillStyle = lin(ctx, 0, 640, 0, 676, [[0, '#4a5a94'], [1, '#26336a']]); ctx.beginPath(); ctx.roundRect(1000, 640, 420, 38, 10); ctx.fill();
  ctx.fillStyle = rgba('#dfe6f6', .45); ctx.fillRect(1130, 636, 260, 6);
  if ((o.gown ?? 1) > 0) gownSit(ctx, 1110, 642, 230, t, { a: o.gown ?? 1 });
  if ((o.folded ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= o.folded; ctx.fillStyle = '#b9c6e4'; ctx.beginPath(); ctx.roundRect(1180, 618, 120, 22, 6); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#2a3566'; ctx.fillRect(752, 322, 16, 6);
  if ((o.coat ?? 1) > 0) coatHook(ctx, 760, 330, 150, t, { a: o.coat ?? 1 });
  if ((o.doc ?? 0) > 0) {
    const k = clamp(o.raise ?? 0), hands = personA(ctx, 640, 800, 330, { pose: 'stand', dir: -1, long: true, look: .05 + .1 * k, light: -1, back: .3, a: o.doc, armR: [lerp(.25, 2.2, k), lerp(.15, 2.55, k)] });
    if (hands && k > .05) { const [hx, hy] = hands.R; ctx.save(); ctx.globalAlpha *= o.doc * clamp(k * 3); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.roundRect(hx - 15, hy - 30, 30, 16, 3); ctx.fill(); ctx.fillStyle = '#8e7a5a'; ctx.fillRect(hx - 4, hy - 46, 8, 18); ctx.restore(); }
  }
  if ((o.you ?? 0) > 0) youA(ctx, o.youX ?? 820, 800, 330, { pose: 'stand', dir: 1, look: .1, light: 1, back: .35, a: o.you });
}
// a scan card on the desk (H.07, H.11–H.14): o { find, stamp 0..1, crack, a, rot }
function card(ctx, x, y, w, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + w / 2, y + w / 2); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba('#000', .35); ctx.fillRect(-w / 2 + 10, -w / 2 + 14, w, w);
  ctx.fillStyle = '#c8d3ee'; ctx.fillRect(-w / 2 - 8, -w / 2 - 8, w + 16, w + 16);
  scanSlice(ctx, -w / 2, -w / 2, w, w, t, { find: o.find, fx: .22, fy: .05 });
  // the stamp is type: on a card the camera has pushed half out of the frame it fades before the frame edge would cut it (no pop: smooth in x)
  let edge = 1; { const m = ctx.getTransform(), lx = w * .2, ly = w * .34, dx = m.a * lx + m.c * ly + m.e, sc = Math.hypot(m.a, m.b), hw = w * .085 * 2.1 * sc, Wd = ctx.canvas ? ctx.canvas.width : W * sc;
    edge = clamp((Math.min(dx - hw, Wd - dx - hw) - 6 * sc) / (50 * sc)); }
  if ((o.stamp ?? 1) > 0 && edge > 0) { ctx.save(); ctx.globalAlpha *= edge; stampWord(ctx, 'NORMAL', w * .2, w * .34, o.stamp ?? 1, { size: w * .085, crack: o.crack, rot: -.09 }); ctx.restore(); }
  ctx.restore();
}
function desk(ctx, t) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#0c1338'], [1, '#070a22']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  halo(ctx, 640, 220, 900, .22, '#6f86d8', '#c9d6ff');
}
// ---------------------------------------------------------------- the exterior: clinic left, road into the city (H.09–H.10)
const WIN = [330, 470, 120, 68];
const CWIN = [292, 700, 40, 22];   // the one lit city window (H.14 → H.15): on the near block x 247–380 (top 632)
const BLD = (() => { const r = prng(1131), b = []; let x = 1060; while (x < 2000) { const w = 30 + r() * 70, h = 40 + r() * 150; b.push([x, w, h]); x += w + 2; } return b; })();
function exterior(ctx, t, o = {}) {
  sky(ctx, t, { milky: .45 });
  for (const [x, w, h] of BLD) { ctx.fillStyle = mixHex(NIGHT.b, '#24408f', .3); ctx.fillRect(x, 720 - h, w, h + 10); }
  ctx.fillStyle = '#080d2a'; ctx.fillRect(-W, 720, W * 3, H);
  ctx.fillStyle = '#121a46'; ctx.beginPath(); ctx.moveTo(560, 800); ctx.quadraticCurveTo(1100, 760, 1560, 724); ctx.lineTo(1560, 730); ctx.quadraticCurveTo(1100, 790, 560, 850); ctx.closePath(); ctx.fill();   // road
  ctx.fillStyle = '#0d1442'; ctx.fillRect(140, 360, 480, 440); ctx.fillStyle = rgba('#3a5cc0', .3); ctx.fillRect(140, 360, 480, 3);   // the clinic
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const wx = 180 + i * 150, wy = 400 + j * 120; if (wx === WIN[0] && wy === WIN[1]) continue; ctx.fillStyle = '#16205a'; ctx.fillRect(wx, wy, 120, 68); }
  const lit = clamp(o.win ?? 1); ctx.fillStyle = mixHex('#16205a', '#ffd58f', lit); ctx.fillRect(...WIN); if (lit > 0) halo(ctx, WIN[0] + 60, WIN[1] + 34, 160, .35 * lit, AMBER.base, AMBER.lit);
  const p = clamp(o.car ?? 0), cx = lerp(640, 1430, p), cy = lerp(806, 728, p) - 6;
  if (o.car != null) carSide(ctx, cx, cy, lerp(1.0, .3, p), t, { lamps: 1 - .6 * p });
}

export default function (Tm, R) {
  const ring = (i) => Math.min(i, 30 - i);
  const S2 = starPos(2), S3 = starPos(3);
  return [
    // H.01 the thumbnail, alive: all 30 lit, the centre star flaring; the title rises with the words; on "start with one word" every star
    // but the top tip goes out and the camera pushes into it (place 1 = "that word from the clinic")
    shot({ id: 'H.01', type: 'W', push: .02, cam: [['start with one word', STAR.x, STAR.y - STAR.ry, 1.75, 2.1]],
      bg: (ctx, t, s) => { const off = (p) => (p === 1 ? 0 : on(t, s, ['start with one word', .06 * ring(starIdx(p))], .55));
        sternbild(ctx, t, { lit: (p) => 1 - off(p), flare: 1 - on(t, s, 'start with', 1.1), ghost: .35, warm: .42, you: 1 }); },
      els: [FN('thirty', (ctx, t, u) => { const k = rise(u); ctx.save(); ctx.globalAlpha *= k; T(ctx, '30 AI BREAKTHROUGHS', 960, 118 + (1 - k) * 40, { size: 76, weight: 800, col: P.cream, align: 'center', spacing: .04 }); ctx.restore(); }, { d: .7, to: ['one word', .3] }),
        FN('this year', (ctx, t, u) => { const k = rise(u); if (k <= 0) return; halo(ctx, 960, 200, 260, .22 * k, K.SC.glow, K.SC.lit); ctx.save(); ctx.globalAlpha *= k;
          T(ctx, '2026', 960, 246 + (1 - k) * 46, { size: 124, weight: 800, col: K.SC.glow, align: 'center', spacing: .02 }); ctx.restore(); }, { d: .7, to: ['one word', .3] })],
      out: { k: 'iris', circ: [STAR.x, STAR.y - STAR.ry, 24], lead: .55, dur: 1.15 } }),
    // H.02–H.04 the clinic: the lamp (the star), you in the paper gown, the coat on the hook; the doctor at the light box raises the stamp
    shot({ id: 'H.02', type: 'M', push: .02, c0: [960, 300, 1.6], cam: [['H.02', 960, 540, 1, 2.4], ['H.03', 610, 520, 1.25, 1.8], ['H.04', 420, 440, 1.7, 1.6]],
      bg: (ctx, t, s) => room(ctx, t, { box: lerp(.3, 1, on(t, s, 'H.03', .8)), doc: on(t, s, ['H.02', 1.2], 1.0), raise: on(t, s, ['H.04', .4], 1.2) }),
      out: PORT(BOX, { lead: .5, dur: 1.0 }) }),
    // H.05 NORMAL lands on the scan (on the word) · H.06 the word alone, warm
    shot({ id: 'H.05', type: 'E', push: .02, cam: [['H.06', 1210, 610, 2.0, 1.8]],
      bg: (ctx, t, s) => { ground(ctx, t, { glow: [960, 450, 1000, .3], stars: 0 }); lightBox(ctx, 300, 90, 1320, 740, t, { on: 1 - .88 * on(t, s, 'H.06', 1.4) }); },
      els: [FN('H.05', (ctx, t, u, s) => { const k = on(t, s, 'H.06', 1.2); stampWord(ctx, 'NORMAL', 1210, 640, clamp((t - s.a + .08) / .32), { size: 112, col: mixHex(P.cream, GOLD.lit, k) }); if (k > 0) halo(ctx, 1210, 620, 520, .25 * k, GOLD.base, GOLD.core); })],
      out: PULL([470, 290, 420, 420], { lead: .45, dur: 1.0 }) }),
    // H.07 the picture slides into a file
    shot({ id: 'H.07', type: 'M', push: .03, bg: desk,
      els: [FN('H.07', (ctx, t, u, s) => { const k = quartIO(on(t, s, ['H.07', .2], .95)); card(ctx, lerp(470, 1050, k), 290 + 40 * k, 420, t, {});
        folder(ctx, 980, 250, 560, 480, t, { open: 1 - on(t, s, ['H.07', 1.05], .45) }); }, { d: .01 })],
      out: SLIDE(-1, { lead: .4, dur: .8 }) }),
    // H.08 you get dressed: the hook is empty, you stand in the yellow coat, the gown folded on the bed
    shot({ id: 'H.08', type: 'S', push: .04, c0: [930, 560, 1.12], bg: (ctx, t) => room(ctx, t, { gown: 0, folded: 1, coat: 0, you: 1, youX: 800, box: .3 }),
      out: PULL(WIN, { lead: .45, dur: 1.0 }) }),
    // H.09 you drive home · H.10 the lights recede, the window goes dark; the camera drifts to the window
    shot({ id: 'H.09', type: 'S', push: .02, cam: [['H.10', 420, 520, 1.35, 2.2]],
      bg: (ctx, t, s) => exterior(ctx, t, { car: sineIO(span(t, s.a - .2, s.a + 3.4)), win: 1 - on(t, s, ['H.10', .7], .5) }),
      out: PORT(WIN, { lead: .55, dur: 1.1 }) }),
    // H.11–H.14 the desk of old files: the cyan ring comes, the folder fans out · it stops on the NORMAL scan: a gold point · months · the crack
    (() => { const CX = (i, f) => 560 + i * 250 * f, CY = (i, f) => 300 + (i % 2) * 40 * f, sel = 2;
      return shot({ id: 'H.11', type: 'M', push: .02, cam: [['H.12', 1190, 440, 1.75, 1.7], ['H.13', 1090, 560, 1.15, 1.6], ['H.14', 1236, 506, 2.3, 1.7]],
        bg: desk,
        els: [FN('H.11', (ctx, t, u, s) => {
          const f = sineIO(on(t, s, ['H.11', 1.2], 1.3)), dim = on(t, s, 'H.13', .8) * (1 - on(t, s, 'H.14', .8));
          for (let i = 0; i < 5; i++) if (i !== sel) card(ctx, CX(i, f), CY(i, f), 260, t, { rot: (i - 2) * .05 * f, a: f * (1 - .7 * dim), stamp: 1 });
          folder(ctx, 520, 280, 330, 300, t, { open: 1, a: 1 - f });
          card(ctx, CX(sel, f), CY(sel, f), 260, t, { rot: 0, a: Math.max(.25, f), stamp: 1, find: on(t, s, 'found cancer', .9), crack: on(t, s, ["can't shake", .1], .9) });
          const x0 = CX(sel, f) + 130 + .22 * 130 * .44 * 2, y0 = CY(sel, f) + 130;   // the timeline from the gold point (H.13)
          const tl = on(t, s, 'H.13', .7) * (1 - on(t, s, 'H.14', .6));
          if (tl > 0) { ctx.save(); ctx.globalAlpha *= tl; monthTicks(ctx, t, { x0: 860, x1: 1500, y: 640, n: 14, u: on(t, s, ['H.13', .3], 1.3) }); halo(ctx, 1500, 640, 40, .8, AMBER.base, AMBER.lit);
            ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.setLineDash([5, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(860, 640); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
          const rx = lerp(1760, lerp(1160, CX(sel, f) + 130, on(t, s, 'H.12', 1.2)), sineIO(on(t, s, 'H.11', 1.6))), ry = lerp(560, CY(sel, f) + 130, on(t, s, 'H.12', 1.2));
          scanRing(ctx, rx, ry, lerp(150, 150, on(t, s, 'H.12', 1.2)), t, { a: on(t, s, 'H.11', .8) * (1 - .8 * on(t, s, 'H.13', .8)), think: .7 });
        }, { d: .01 })],
        out: PULL(CWIN, { lead: .6, dur: 1.5, ease: sineIO }) }); })(),
    // H.15 out of one window into the sky: 30 faint points, you on the roof · H.16 a few of them start to glow
    shot({ id: 'H.15', type: 'W', push: .02, cam: [['H.15', 960, 470, 1.06, 3.6]],
      bg: (ctx, t, s) => { const few = [27, 24, 19, 14, 9, 6]; sternbild(ctx, t, { lit: (p) => { if (p === 3) return on(t, s, ['H.17', -1.1], .6); const i = few.indexOf(p); return i < 0 ? 0 : .75 * on(t, s, ['H.16', .22 * i], .9); }, cur: on(t, s, ['H.17', -1.1], .1) > 0 ? 3 : 0, ghost: .55, line: 0, warm: .42 });
        const k = 1 - on(t, s, ['H.15', .6], 1.2); if (k > 0) { ctx.fillStyle = rgba(AMBER.lit, .9 * k); ctx.fillRect(...CWIN); } },
      out: { k: 'iris', circ: [S3[0], S3[1], 16], lead: .5, dur: 1.1 } }),
    // H.17 star 3 becomes the burned scroll, end-on · H.18 too fragile: flakes break off · H.19 a cyan beam passes, gold letters inside
    shot({ id: 'H.17', type: 'E', push: .02, c0: [960, 540, 1.3], cam: [['H.18', 960, 560, .92, 2.0], ['H.19', 960, 540, 1.12, 2.2]],
      bg: (ctx, t) => { ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#0a0912'], [1, '#160f1c']]); ctx.fillRect(-W, -H, W * 3, H * 3); halo(ctx, 960, 540, 700, .22, GOLD.shade, GOLD.lit); },
      els: [FN('H.17', (ctx, t, u, s) => { const bx = lerp(560, 1360, span(t, at(s, 'H.19') + .2, at(s, 'H.19') + 2.4));
        scroll(ctx, 960, 540, 300, t, { turn: .1 * span(t, s.a, s.b), flake: on(t, s, 'H.18', 2.2) * (1 - on(t, s, 'H.19', .6)), letters: span(bx, 560, 1360) * on(t, s, 'H.19', .3), xray: live(t, s, 'H.19', ['H.19', 2.6]) });
        const bk = live(t, s, ['H.19', .15], ['H.19', 2.5], .3); if (bk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, bx - 40, 0, bx + 40, 0, [[0, rgba(CYAN.body, 0)], [.5, rgba(CYAN.core, .55 * bk)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(bx - 40, 160, 80, 760); ctx.restore(); }
      }, { d: .01 })],
      out: SLIDE(-1, { lead: .45, dur: .95 }) }),
    // H.20 the most famous unsolved problem: the number line, the primes as points · H.21 a man (amber) and a machine (cyan), a gold trace
    shot({ id: 'H.20', type: 'E', push: .03, cam: [['H.21', 960, 520, 1.04, 2]], bg: K.night([960, 470, 1000, .4], { stars: 40 }),
      els: [FN('H.20', (ctx, t, u, s) => { primeLine(ctx, t, { x0: 400, x1: 1520, y: 610, n: 60, u: on(t, s, 'H.20', 2.2), primes: on(t, s, ['H.20', .5], 2.4), labels: on(t, s, ['H.20', 1.2], 1.2), crit: on(t, s, 'unsolved', 1.2), cx: 960, trace: on(t, s, 'cracked', 2.6) });
        const hk = on(t, s, 'H.21', .8); if (hk > 0) halo(ctx, 270, 470, 260, .3 * hk, AMBER.base, AMBER.lit);
        personA(ctx, 270, 612, 290, { pose: 'look', dir: 1, look: .35, light: 1, back: .5, a: hk });
        machine(ctx, 1660, 470, 74, t, { a: on(t, s, ['H.21', .35], .8), think: .7 }); }, { d: .01 })],
      out: PULL([S2[0] - 32, S2[1] - 18, 64, 36], { lead: .55, dur: 1.2 }) }),
    // H.22 three of the thirty: the three stars at the tip burn · H.23 the camera tilts down to the roof: its edge becomes place 30's ground line
    shot({ id: 'H.22', type: 'W', push: .0, cam: [['H.23', 960, ROOF.y - 2, 2.3, 3.2]],
      bg: (ctx, t, s) => sternbild(ctx, t, { lit: (p) => (p <= 3 ? on(t, s, ['H.22', (3 - p) * .28], .8) : 0), ghost: .6, line: 1, warm: .42 }),
      els: [FN(['H.22', .9], (ctx, t, u) => caps(ctx, '3 OF 30', 960, 214, u, { size: 44, col: K.SC.lit, align: 'center', spacing: .2 }), { d: .6, to: 'H.23' })],
      out: lineOpen(540) }),
  ];
}
