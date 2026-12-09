// Film 81 · c02 DOOR 1 · THE WAY IN (1.01–1.13 + C1, B1). Quality bar: scenes/c01.mjs. Helpers: lib/f81_b1.mjs.
// A '1.01' the chapter card DOOR 1 OF 3 on the gold glass field (c01 pushes into door 1's glass) · 1.02 the card's frame folds into the
//    outline of a staffing pyramid, the figures fill in, the base row lights gold, a cyan line sweeps the base: WHY BEGINNERS FIRST?
//                                                                         carrier: PORTAL into one beginner of the base →
// B '1.03' that beginner's first desk: FIRST DAY badge, a small screen, the lamp comes on         carrier: PORTAL into the screen →
// C '1.04' the screen, close: simple code writes itself · 1.05 it scrolls to a support chat (three standard questions answered) ·
//    1.06 a page drafts itself and folds into three short lines                carrier: PULL, the screen shrinks into the textbook's page →
// D '1.07' the textbook opens, its lines stream into the beginner · 1.08 (wow) the stream turns away into the cyan disc, which swallows
//    the whole shelf of books: AI HAS READ IT                     carrier: the disc's ring flattens into the paper's title rule (fn) →
// E '1.09' the paper title plate "Canaries in the Coal Mine?" · 1.10 the plate steps aside, a company box: OUT (let go) stays thin ·
//    1.11 IN (young people hired) narrows to a trickle + the paper's line · 1.12 a tag on the plate: NOT CAUSAL PROOF · 1.13 the tag
//    becomes the name card BHARAT CHANDAR · C1 the clip plate opens out of the name card (c03 folds it back into the pyramid)
import * as K from '../lib/f81_kit.mjs';
import { clipPlate } from './clips.mjs';
import { sayLine, pyramid, pyrPts, PYR, ringToLineFn, arrowBand, glyph } from '../lib/f81_b1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, measure, GOLD, STEEL, CYAN, NIGHT, INK, PAPER } = K;
const src = (ctx, s, u) => K.source(ctx, s, u);

// the beginner the camera enters (base row, 7th figure)
export const BEG = pyrPts[22];
const BEG_WIN = [BEG.x - 120, BEG.y - 118, 240, 136];
// the Canaries paper plate (E) and its title rule (the seam from D)
const PL = { x: 560, y: 190, w: 800, h: 430 }, RULE = [PL.x + 44, PL.x + PL.w - 44, PL.y + 70];

export default async function c02(Tm, R) {
  // ================================================================ A the chapter card → the staffing pyramid
  const RECT = [[700, 170], [1220, 170], [1220, 770], [700, 770]], TRI = [PYR.tri[0], PYR.tri[0], PYR.tri[1], PYR.tri[2]];
  const A = { id: '1.01', out: { k: 'portal', lead: .6, dur: 1.5, win: BEG_WIN, radius: 6 },
    draw(ctx, t, s) {
      const t2 = s.r('1.02'), tBeg = s.w('beginners'), tHit = s.w('hit'), tWhy = s.w('Why'), tHard = s.w('hardest');
      const gold = 1 - sineIO(span(t, s.a - .1, s.a + 1.4)), foc = span(t, s.b - 1.3, s.b - .55);
      K.ground(ctx, t, { glow: [960, 480, 1000, .42], stars: 40 });
      // the first frames sit inside the lit gold glass of door 1: a warm field that settles into the night
      if (gold > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, 960, 470, 1150, [[0, rgba(GOLD.lit, .7 * gold)], [.6, rgba(GOLD.base, .45 * gold)], [1, rgba(GOLD.shade, .3 * gold)]]); ctx.fillRect(-60, -60, W + 120, H + 120); ctx.restore(); }
      K.halo(ctx, 960, 450, 980, .18 + .55 * gold, rgba(GOLD.lit, 1), GOLD.core);
      const out = span(t, t2 - .3, t2 + .35);
      ctx.save(); ctx.globalAlpha *= 1 - .85 * foc;
      K.chapterCard(ctx, t, 0, span(t, s.a - .45, s.a + .55), { out, y: 470 });
      // the card's frame folds into the outline of the pyramid
      const m = quartIO(span(t, t2 - .3, t2 + .7)), fa = span(t, t2 - .35, t2 - .1);
      if (fa > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .55 * fa * (1 - .4 * span(t, t2 + 1.4, t2 + 2.4))); ctx.lineWidth = 3; ctx.beginPath();
        RECT.forEach((p, i) => { const x = lerp(p[0], TRI[i][0], m), y = lerp(p[1] - 60 * sineIO(out) * (1 - m), TRI[i][1], m); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.stroke(); ctx.restore(); }
      const lb = span(t, tBeg - .15, tBeg + .4), hl = span(t, s.b - 1.2, s.b - .5);
      pyramid(ctx, t, { build: span(t, t2 + .1, t2 + 1.5), style: (p, i) => i === 22 ? { a: 0 } : p.r === 4 ? { col: mixHex(mixHex(INK.sub, P.cream, .35), GOLD.lit, lb) } : p.r === 0 ? { col: mixHex(INK.sub, P.cream, .7) } : {} });
      caps(ctx, 'SENIORS', 1010, 330, span(t, t2 + .5, t2 + 1), { size: 20, col: P.cream });
      caps(ctx, 'BEGINNERS', 512, 800, lb, { size: 20, col: GOLD.lit, align: 'right' });
      // a thin cyan line sweeps in along the base
      const sw = expoOut(span(t, tHit - .15, tHit + 1.0));
      if (sw > 0) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 3; ctx.shadowColor = rgba(CYAN.body, .9); ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(470, 812); ctx.lineTo(lerp(470, 1450, sw), 812 + Math.sin(t * 2) * .8); ctx.stroke(); ctx.restore(); }
      sayLine(ctx, t, [['Why', tWhy], ['beginners', tBeg, .9]], 110, 430, 84);
      sayLine(ctx, t, [['first?', tHard]], 110, 530, 84);
      ctx.restore();
      // the beginner the camera enters stays lit
      const bk = expoOut(clamp(span(t, t2 + .1, t2 + 1.5) * 6 - 4 * 1.1 - 6 * .06));
      if (hl > 0) K.halo(ctx, BEG.x, BEG.y - BEG.s * .5, BEG.s * 1.6, .3 * hl, rgba(GOLD.lit, 1), GOLD.core);
      glyph(ctx, BEG.x + K.drift(t, 1.2, 22), BEG.y - (1 - bk) * 14 - 4 * hl, BEG.s, mixHex(mixHex(mixHex(INK.sub, P.cream, .35), GOLD.lit, lb), GOLD.core, .4 * hl), bk);
    } };

  // ================================================================ B the first desk
  const DK = { x: 960, y: 800, w: 640 };
  const camB = (t, s) => ({ z: 1.0 + .06 * sineIO(span(t, s.a - .5, s.b + .6)), fx: 1080, fy: 470, x: K.drift(t, 4, 2) });
  const B = { id: '1.03', pre: .15, out: { k: 'portal', lead: .7, dur: 1.6, ease: K.sineIO, win: (t) => B.scr || [947, 372, 269, 166], radius: 3 },
    draw(ctx, t, s) {
      const tFirst = s.w('first job'), cam = camB(t, s);
      K.ground(ctx, t, { glow: [900, 520, 900, .35], stars: 30 });
      K.view(ctx, cam, .4, () => { ctx.fillStyle = mixHex(P.night1, P.ind0, .5); ctx.fillRect(-200, 140, W + 400, 700); ctx.fillStyle = rgba(P.blue0, .25); ctx.fillRect(-200, 140, W + 400, 3);
        ctx.fillStyle = K.rad(ctx, 1000, 430, 520, [[0, rgba(mixHex(P.blue0, GOLD.shade, .4), .75)], [1, rgba(P.blue0, 0)]]); ctx.fillRect(400, -100, 1300, 1000); });
      let d;
      K.view(ctx, cam, 1, () => {
        ctx.fillStyle = K.lin(ctx, 0, DK.y, 0, H + 120, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-300, DK.y, W + 600, 400);
        d = K.desk(ctx, DK.x, DK.y, DK.w, t, { who: 'person', whoH: 520, dir: -1, lamp: .25 + .75 * span(t, s.a + .2, s.a + .8), look: -.1 + .04 * Math.sin(t * .9),
          screenFn: (c, x, y, w, h) => { c.fillStyle = rgba(CYAN.deep, .35 + .2 * Math.sin(t * 1.3)); c.fillRect(x, y, w, h); const k = span(t, s.a + .3, s.b); for (let l = 0; l < 5; l++) { c.fillStyle = rgba(P.cream, .5); c.fillRect(x + 12, y + 16 + l * 26, (w - 40) * (.3 + .5 * ((l * 3) % 4) / 3) * span(k, l * .12, l * .12 + .3), 4); } } });
        // the FIRST DAY badge on the desk
        const bu = expoOut(span(t, tFirst - .3, tFirst + .4)), bx = DK.x + DK.w * .3, by = d.top - 22;
        if (bu > 0) { ctx.save(); ctx.globalAlpha *= clamp(bu * 2); ctx.translate(bx, by - 30 * (1 - bu)); ctx.rotate(-.06); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(-64, -20, 128, 40, 5); ctx.fill(); ctx.fillStyle = GOLD.base; ctx.fillRect(-64, -20, 8, 40);
          K.T(ctx, 'FIRST DAY', 4, 7, { size: 17, weight: 700, col: PAPER.ink, align: 'center', spacing: .14 }); ctx.restore(); }
      });
      B.scr = K.viewRect(cam, 1, ...d.screen);
      big(ctx, [['A first ', 0], ['job', .6]], 110, 300, 76, span(t, tFirst - .5, tFirst + .1));
    } };

  // ================================================================ C the screen: code → support chat → draft → three lines
  const MON = [290, 120, 1340, 720], IN = [MON[0] + 44, MON[1] + 86, MON[2] - 88, MON[3] - 130];
  const CODE = ['function total(cart) {', '  let sum = 0;', '  for (const item of cart) {', '    sum += item.price;', '  }', '  return sum;', '}'];
  const QS = ['WHERE IS MY ORDER?', 'HOW DO I RESET MY PASSWORD?', 'CAN I CHANGE MY PLAN?'];
  // the three summary lines sit where the book's left page will be (D pulls the whole screen into that page)
  const C = { id: '1.04', pre: .1, out: { k: 'pull', lead: .9, dur: 2.2, win: [440, 440, 230, 129], radius: 4, fadeFrom: .6 },
    draw(ctx, t, s) {
      const t5 = s.r('1.05'), t6 = s.r('1.06'), tSum = s.w('summarize'), z = 1.0 + .035 * sineIO(span(t, s.a - .4, s.b + .5));
      K.ground(ctx, t, { glow: [960, 480, 1100, .4], stars: 0, col: mixHex(P.blue0, CYAN.deep, .3) });
      K.view(ctx, { z, fx: 960, fy: 480, x: K.drift(t, 3, 4) }, 1, () => {
        // the monitor
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(MON[0] + 12, MON[1] + 18, MON[2], MON[3], 22); ctx.fill();
        ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.beginPath(); ctx.roundRect(...MON, 22); ctx.fill();
        ctx.fillStyle = K.lin(ctx, 0, MON[1], 0, MON[1] + MON[3], [[0, mixHex(NIGHT.b, CYAN.deep, .32)], [1, mixHex(NIGHT.a, CYAN.deep, .15)]]); ctx.beginPath(); ctx.roundRect(MON[0] + 18, MON[1] + 18, MON[2] - 36, MON[3] - 36, 10); ctx.fill();
        ctx.fillStyle = rgba(P.cream, .08); ctx.fillRect(MON[0] + 18, MON[1] + 18, MON[2] - 36, 46);
        for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(P.cream, .25); ctx.beginPath(); ctx.arc(MON[0] + 46 + i * 22, MON[1] + 41, 6, 0, 7); ctx.fill(); }
        // the task in the window's title bar
        const ph = t < t5 - .2 ? 0 : t < t6 - .2 ? 1 : 2, lab = ['TASK · WRITE THE SIMPLE CODE', 'TASK · ANSWER THE STANDARD QUESTIONS', 'TASK · DRAFT, SUMMARIZE'][ph], tl = [s.a, t5, t6][ph];
        caps(ctx, lab, MON[0] + 130, MON[1] + 50, span(t, tl - .15, tl + .3), { size: 19, col: GOLD.lit });
        // the content scrolls up one page per task
        const sc = 640 * (quartIO(span(t, t5 - .35, t5 + .25)) + quartIO(span(t, t6 - .35, t6 + .25)));
        ctx.save(); ctx.beginPath(); ctx.rect(...IN); ctx.clip(); ctx.translate(0, -sc);
        // page 0: simple code types itself
        const nC = CODE.join('').length, typed = Math.floor(nC * span(t, s.a - .05, s.a + 1.6)); let used = 0;
        CODE.forEach((ln, i) => { const k = Math.max(0, Math.min(ln.length, typed - used)); used += ln.length; if (k > 0) K.T(ctx, ln.slice(0, k), IN[0] + 40, IN[1] + 60 + i * 64, { size: 38, weight: 500, col: i % 3 === 0 ? CYAN.body : P.cream }); });
        if (typed < nC && t < t5) { ctx.fillStyle = GOLD.lit; ctx.fillRect(IN[0] + 44 + 9 * 38 * .55, IN[1] + 66 + Math.min(6, Math.floor(typed / 14)) * 64 - 34, 14, 40 * (Math.sin(t * 9) > 0)); }
        // page 1: the support chat, three standard questions, each answered
        const y1 = IN[1] + 640;
        QS.forEach((q, i) => { const tq = t5 + .15 + i * .72, qu = expoOut(span(t, tq - .1, tq + .35)), au = expoOut(span(t, tq + .3, tq + .7)), yy = y1 + 40 + i * 168;
          if (qu > 0) { ctx.save(); ctx.globalAlpha *= clamp(qu * 2); const w = K.capsW(q, 24, .12) + 56; ctx.fillStyle = rgba(STEEL.shade, .55); ctx.beginPath(); ctx.roundRect(IN[0] + 40, yy + 20 * (1 - qu), w, 58, 16); ctx.fill(); K.T(ctx, q, IN[0] + 68, yy + 38 + 20 * (1 - qu), { size: 24, weight: 600, col: P.cream, spacing: .12 }); ctx.restore(); }
          if (au > 0) { ctx.save(); ctx.globalAlpha *= clamp(au * 2); const x1 = IN[0] + IN[2] - 40; ctx.fillStyle = rgba(GOLD.base, .3); ctx.beginPath(); ctx.roundRect(x1 - 520, yy + 74, 520, 62, 16); ctx.fill(); ctx.fillStyle = rgba(P.cream, .7); ctx.fillRect(x1 - 494, yy + 96, 440 * au, 6); ctx.fillRect(x1 - 494, yy + 114, 300 * au, 6); ctx.restore(); } });
        // page 2: a long page drafts itself, then folds into three short lines
        const y2 = IN[1] + 1280, dr = span(t, t6 - .1, t6 + .9), fold = quartIO(span(t, tSum - .1, tSum + .7));
        for (let i = 0; i < 9; i++) { const k = span(dr, i * .08, i * .08 + .3), w = (IN[2] - 120) * (.62 + .36 * ((i * 5) % 7) / 6) * k;
          const tgt = Math.min(2, Math.floor(i / 3)), yy = lerp(y2 + 40 + i * 52, y2 + 210 + tgt * 70, fold), ww = lerp(w, [520, 440, 300][tgt], fold);
          if (k > 0) { ctx.fillStyle = rgba(P.cream, (.55 + .35 * fold) * (i % 3 === 0 || fold < .9 ? 1 : 0)); ctx.fillRect(IN[0] + 60 + lerp(0, 330, fold), yy, ww, lerp(10, 16, fold)); } }
        ctx.restore();
      });
    } };

  // ================================================================ D the textbook → the beginner · the disc swallows the shelf
  const BK = { x: 700, y: 390, pw: 270, ph: 360 }, DISC = [1190, 320], YOU = [1520, 820];
  const SPINES = Array.from({ length: 18 }, (_, i) => ({ x: 170 + i * 38 + (i * 7 % 5), w: 26 + (i * 5 % 3) * 4, h: 96 + (i * 13 % 5) * 9 }));
  const bez = (p0, p1, p2, u) => [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1]];
  const discR = (t, s) => lerp(34, 92, expoOut(span(t, s.w('exactly') - .3, s.we('has read') + .6)));
  const D = { id: '1.07', pre: .1, out: { k: 'fn', lead: .5, dur: 1.2, fn: ringToLineFn((t) => [DISC[0], DISC[1], D.r || 90], RULE) },
    draw(ctx, t, s) {
      const t8 = s.r('1.08'), tBook = s.w('textbook'), tEx = s.w('exactly'), tRead = s.we('has read');
      const z = 1.02 + .04 * sineIO(span(t, s.a - .5, s.b + .5));
      K.ground(ctx, t, { glow: [lerp(900, 1150, span(t, t8, t8 + 2)), 480, 1000, .38], stars: 30 });
      const disc = span(t, t8 - .2, t8 + .5), r = discR(t, s); D.r = r;
      K.view(ctx, { z, fx: 960, fy: 520, x: K.drift(t, 4, 7) }, 1, () => {
        // the shelf (top left): books whose spines later fly into the disc
        ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.fillRect(150, 228, 720, 9);
        SPINES.forEach((b, i) => { const tk = lerp(tEx - .1, tRead + .2, i / 17), k = quartIO(span(t, tk, tk + 1.0)); if (k >= 1) return;
          const p = bez([b.x + b.w / 2, 228 - b.h / 2], [lerp(b.x, DISC[0], .5), 80], DISC, k), sc = 1 - .85 * k;
          ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(k * (2 + i * .3)); ctx.scale(sc, sc); ctx.globalAlpha *= 1 - span(k, .8, 1);
          ctx.fillStyle = mixHex(['#3c4f8f', '#2f3f78', '#56669e', '#6b5a3f'][i % 4], P.cream, .12); ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(-b.w / 2 + 4, -b.h * .3, b.w - 8, 3); ctx.fillRect(-b.w / 2 + 4, b.h * .25, b.w - 8, 3); ctx.restore(); });
        // the open textbook: the left page is there from the start (C lands on it), the right page swings open
        const op = sineIO(span(t, s.a + .5, s.a + 1.7));
        ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(BK.x - BK.pw - 30 + 10, BK.y + 14, BK.pw * (1 + op) + 40, BK.ph + 10);
        ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.fillRect(BK.x - BK.pw - 16, BK.y - 8, BK.pw + 16 + (BK.pw + 16) * op, BK.ph + 18);
        const page = (x0, w, flip) => { ctx.fillStyle = K.lin(ctx, x0, 0, x0 + w, 0, flip ? [[0, PAPER.edge], [.12, PAPER.body], [1, PAPER.lit]] : [[0, PAPER.lit], [.88, PAPER.body], [1, PAPER.edge]]); ctx.fillRect(x0, BK.y, w, BK.ph); };
        page(BK.x - BK.pw, BK.pw, false);
        // the three summary lines from C now print on the left page
        [[190, 0], [160, 1], [110, 2]].forEach(([w, i]) => { ctx.fillStyle = rgba(PAPER.ink, .6); ctx.fillRect(BK.x - BK.pw + 40, BK.y + 70 + i * 34, w, 8); });
        for (let i = 0; i < 6; i++) { ctx.fillStyle = rgba(PAPER.ink2, .35); ctx.fillRect(BK.x - BK.pw + 40, BK.y + 190 + i * 26, 180 - (i * 23) % 60, 6); }
        if (op > 0) { page(BK.x, BK.pw * op, true); for (let i = 0; i < 10; i++) { ctx.fillStyle = rgba(PAPER.ink2, .35); ctx.fillRect(BK.x + 30 * op, BK.y + 60 + i * 28, (190 - (i * 31) % 70) * op, 6); } }
        K.T(ctx, 'TEXTBOOK', BK.x - BK.pw + 40, BK.y + 40, { size: 15, weight: 700, col: PAPER.ink2, spacing: .2 });
        // the page starts in shadow and comes up as the pull settles (no navy→cream jump while it fills the frame)
        const lit = sineIO(span(t, s.a - .3, s.a + 1.2)); if (lit < 1) { ctx.fillStyle = rgba(mixHex(NIGHT.a, CYAN.deep, .3), .72 * (1 - lit)); ctx.fillRect(BK.x - BK.pw - 16, BK.y - 8, (BK.pw + 16) * (1 + op), BK.ph + 18); }
        // the beginner (indigo, never yellow): stays small and quiet
        const dim = span(t, t8 + .3, t8 + 1.4);
        ctx.save(); ctx.globalAlpha *= 1 - .45 * dim; K.person(ctx, YOU[0], YOU[1], 360, { pose: 'stand', dir: -1, look: .15 - .3 * dim + .04 * Math.sin(t * .8), light: 1 }); ctx.restore();
        caps(ctx, 'A BEGINNER', YOU[0], YOU[1] + 34, span(t, s.w('beginner') - .1, s.w('beginner') + .4), { size: 18, align: 'center', col: INK.sub });
        // the stream of lines: from the page into the beginner, then turning away into the disc
        const turn = quartIO(span(t, t8 - .1, t8 + 1.0)), st = span(t, s.a + .5, s.a + 1.3);
        const tgt = [lerp(YOU[0] - 20, DISC[0], turn), lerp(YOU[1] - 250, DISC[1], turn)], ctl = [lerp(1150, 980, turn), lerp(380, 200, turn)];
        if (st > 0) for (let i = 0; i < 34; i++) { const ph = (t * .42 + i / 34 + (i * 7 % 5) * .013) % 1, p = bez([BK.x + BK.pw * .5, BK.y + 120 + (i % 6) * 30], ctl, tgt, ph), q = bez([BK.x + BK.pw * .5, BK.y + 120 + (i % 6) * 30], ctl, tgt, Math.min(1, ph + .03));
          ctx.strokeStyle = rgba(mixHex(PAPER.lit, CYAN.body, turn), .75 * st * Math.sin(Math.PI * ph)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); ctx.stroke(); }
        if (disc > 0) K.machine(ctx, DISC[0], DISC[1], r * expoOut(disc), t, { a: clamp(disc * 2), think: span(t, tEx, tRead) });
      });
      caps(ctx, 'WHAT A BEGINNER BRINGS = THE TEXTBOOK', 960, 836, span(t, tBook - .2, tBook + .4) * (1 - span(t, t8 - .1, t8 + .3)), { size: 22, align: 'center', col: P.cream });
      caps(ctx, 'AI HAS READ IT', DISC[0], DISC[1] + r + 70, span(t, tRead - .2, tRead + .4), { size: 26, align: 'center', col: CYAN.body });
    } };

  // ================================================================ E the paper → let go vs let in → early signal → Chandar → C1
  const BOX = [1090, 300, 470, 300], QUOTE = '“primarily through reduced hiring of young workers rather than increased separations”';
  const NAME = { x: 600, y: 520 };
  const E = { id: '1.09',
    draw(ctx, t, s) {
      const t10 = s.r('1.10'), t11 = s.r('1.11'), t12 = s.r('1.12'), t13 = s.r('1.13'), c = s.T.clip('C1');
      const tGo = s.w('let go'), tFew = s.w('fewer young'), tIn = s.we('let in'), tProof = s.w('not proof'), tEarly = s.w('early signal');
      K.ground(ctx, t, { glow: [960, 450, 1000, .4], stars: 40 });
      const side = quartIO(span(t, t10 - .3, t10 + .7)), gone = quartIO(span(t, t13 - .2, t13 + .7));
      // the paper plate: centre, then it steps aside (smaller, left)
      const cx = lerp(960, 430, side), cy = lerp(PL.y + PL.h / 2, 330, side) + 500 * expoIn(gone), sc = lerp(1, .62, side);
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-(PL.x + PL.w / 2), -(PL.y + PL.h / 2)); ctx.globalAlpha *= 1 - gone;
      K.plate(ctx, PL.x, PL.y, PL.w, PL.h, t, span(t, s.a - 1.6, s.a - .6), { head: 'STANFORD DIGITAL ECONOMY LAB · AUG 2026', title: 'Canaries in the Coal Mine?', titleSize: 64, lines: ['BRYNJOLFSSON · CHANDAR · CHEN', 'VERSION OF AUGUST 12, 2026'] });
      ctx.restore();
      // the company box with its two flows
      const bu = expoOut(span(t, t10 - .1, t10 + .6)) * (1 - gone);
      if (bu > 0) { ctx.save(); ctx.globalAlpha *= clamp(bu * 2); ctx.translate(0, 30 * (1 - bu));
        ctx.fillStyle = rgba(NIGHT.b, .9); ctx.beginPath(); ctx.roundRect(...BOX, 14); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .5); ctx.lineWidth = 2; ctx.stroke();
        caps(ctx, 'A COMPANY', BOX[0] + BOX[2] / 2, BOX[1] + BOX[3] + 40, 1, { size: 18, col: STEEL.lit, align: 'center' });
        for (let i = 0; i < 6; i++) K.person(ctx, BOX[0] + 80 + i * 64, BOX[1] + BOX[3] - 24, 110 + (i * 17) % 22, { pose: 'stand', dir: i % 2 ? -1 : 1, look: .1 + .05 * Math.sin(t * .6 + i), light: 1, long: i % 3 === 1 });
        // OUT: people let go, a thin arrow that stays thin
        const ou = span(t, tGo - .5, tGo + .3);
        arrowBand(ctx, t, BOX[0] + BOX[2], 1830, BOX[1] + 200, 6, STEEL.lit, { u: ou, rate: .3 });
        caps(ctx, 'OUT · PEOPLE LET GO', BOX[0] + BOX[2] + 20, BOX[1] + 170, ou, { size: 17, col: STEEL.lit });
        caps(ctx, 'STAYS SMALL', BOX[0] + BOX[2] + 20, BOX[1] + 240, span(t, tGo, tGo + .5), { size: 15, col: INK.sub });
        // IN: young people hired, a thick arrow that narrows to a trickle
        const nar = quartIO(span(t, tFew - .2, tIn + .3)), th = lerp(48, 5, nar);
        arrowBand(ctx, t, 820, BOX[0], BOX[1] + 90, th, GOLD.lit, { u: span(t, t10 - .1, t10 + .6), rate: lerp(.45, .25, nar) });
        caps(ctx, 'IN · YOUNG PEOPLE HIRED', 820, BOX[1] + 40, span(t, t10, t10 + .5), { size: 17, col: GOLD.lit });
        caps(ctx, 'FEWER', 820, BOX[1] + 150, span(t, tFew, tFew + .5), { size: 17, col: GOLD.lit });
        ctx.restore(); }
      // the paper's own line (exact)
      const qu = span(t, t11 + .3, t11 + .9) * (1 - gone);
      if (qu > 0) { const sz = 34; big(ctx, QUOTE, 960 - measure(QUOTE, sz, true) / 2, 720, sz, qu); caps(ctx, 'CANARIES IN THE COAL MINE?, AUG 2026', 960, 768, span(qu, .4, 1), { size: 16, align: 'center', col: INK.sub }); }
      src(ctx, 'SOURCE: BRYNJOLFSSON, CHANDAR, CHEN · STANFORD DIGITAL ECONOMY LAB · AUG 12, 2026', span(t, s.a + .3, s.a + 1) * (1 - gone));
      // the tag hangs from the plate's corner and swings out; on 1.13 it becomes the name card's gold rule
      const tg = span(t, t12 - .1, t12 + .5);
      if (tg > 0) {
        const hx = lerp(430 + 400 * .62, 0, 0), hy = 330 + 215 * .62, sw = .5 * Math.exp(-3 * Math.max(0, t - t12)) * Math.sin((t - t12) * 6) + .02 * Math.sin(t * 1.3);
        const m = quartIO(span(t, t13 - .3, t13 + .6)), TW = 400, TH = 124;
        // tag rect (hanging) → the name card's rule
        ctx.save(); ctx.globalAlpha *= clamp(tg * 2);
        if (m < 1) { ctx.save(); ctx.translate(lerp(hx, NAME.x - 24, m), lerp(hy, NAME.y - 60, m)); ctx.rotate(sw * (1 - m)); ctx.globalAlpha *= 1 - span(m, .6, 1);
          ctx.strokeStyle = rgba(P.cream, .6 * (1 - m)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 54 * (1 - m)); ctx.stroke();
          const w = lerp(TW, 6, m), h = lerp(TH, 110, m); ctx.translate(0, 54 * (1 - m));
          ctx.fillStyle = mixHex(PAPER.lit, GOLD.base, m); ctx.beginPath(); ctx.roundRect(-w / 2 * (1 - m), 0, w, h, 8 * (1 - m)); ctx.fill();
          if (m < .3) { ctx.globalAlpha *= 1 - m / .3; K.T(ctx, '“early, descriptive indicators”', -TW / 2 + 26, 50, { size: 28, serif: true, col: PAPER.ink }); K.T(ctx, 'NOT CAUSAL PROOF', -TW / 2 + 26, 94, { size: 19, weight: 700, col: GOLD.shade, spacing: .18 }); }
          ctx.restore(); }
        ctx.restore();
      }
      caps(ctx, 'AN EARLY SIGNAL', 430, 120 + 40, span(t, tEarly - .1, tEarly + .4) * (1 - gone), { size: 20, align: 'center', col: GOLD.lit });
      // 1.13 the name card (the person explains in the clip)
      const nu = span(t, t13 + .2, t13 + .9);
      K.nameCard(ctx, 'Bharat Chandar', 'ECONOMIST, STANFORD DIGITAL ECONOMY LAB', NAME.x, NAME.y, nu, { size: 76 });
      caps(ctx, 'CO-AUTHOR OF THE PAPER', NAME.x + 2, NAME.y + 90, span(nu, .5, 1), { size: 18, col: INK.sub });
      // C1: the plate opens out of the name card; nothing else moves
      const m = span(t, c.start - .6, c.start);
      if (m > 0 && t < c.end + .05) clipPlate(ctx, t, s.T, 'C1', [NAME.x - 30, NAME.y - 80, 760, 200], m);
    } };

  return [A, B, C, D, E];
}
