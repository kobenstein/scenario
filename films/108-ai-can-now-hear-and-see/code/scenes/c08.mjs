// Film 108 · c08 BETTER THAN US? (6.01–6.15 + K4 / K4e–K4g).
// S1 '6.01' a balance: the eye on one pan, you on the other: BETTER THAN US? · 6.02 it tips toward the eye: A FEW NARROW TRICKS · IN
//    PEOPLE'S TESTS · 6.03 HIDDEN HANDWRITING ✓ · HIDDEN KEYBOARD ✓ · 6.04 on your side ✗ ✗ · 6.05 SO FAR: SHORT WORDS ONLY   carrier: SLIDE →
// S2 '6.06' OPENAI'S OWN HELP PAGE (cream paper, verbatim), the limits marked                        carrier: SLIDE →
// S3 '6.07' WRONG IN A WAY THAT LOOKS RIGHT: a pitch diagram with arrows (no footage) · 6.08 the real post (his bio names OpenAI) ·
//    6.09 the real reply, marked · 6.10 two arrows turn amber and dashed: NEVER HAPPENED · PER THE REPLY   carrier: SLIDE →
// S4 '6.11' EVERY TESTS MODELS ON REAL WORK: their article title (verbatim) · K4e "is good." ✓ · K4f "still not enough." · K4g a person
//    beside the eye points: NEXT → (their quote)                            carrier: SLIDE (or the clip K4 opens)
// S5 '6.13' TWO CIRCLES: IT (cyan) · US (amber) overlap · 6.14 STILL NEEDS US · 6.15 CATCHES WHAT WE MISS · MISSES WHAT WE'D CATCH
//    carrier: IRIS out of the overlap → c09
import * as K from '../lib/f108_kit.mjs';
import { clipShot, openFn } from './clips108.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, GOLD, CYAN, AMBER, NIGHT, INK, STEEL, PAPER } = K;
const { lab, env, drift, halo } = K;

// a football pitch seen from above with players and arrows; bad = 0..1 (two arrows turn amber dashed)
function pitch(ctx, x, y, w, h, t, u, bad) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  ctx.fillStyle = mixHex(NIGHT.b, '#1d3a2c', .45); ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, h * .15, 0, 7); ctx.stroke(); ctx.strokeRect(x + w - w * .16, y + h * .25, w * .16, h * .5); ctx.strokeRect(x + w - w * .06, y + h * .38, w * .06, h * .24);
  const pl = [[.55, .3, 0], [.62, .62, 0], [.7, .45, 0], [.78, .28, 0], [.84, .55, 1], [.66, .2, 1], [.74, .7, 1], [.9, .4, 1], [.95, .5, 1]];
  for (const [a, b, team] of pl) { const px = x + a * w + 4 * Math.sin(t + a * 9), py = y + b * h + 3 * Math.cos(t * .8 + b * 7); ctx.fillStyle = team ? rgba(P.cream, .85) : rgba(CYAN.body, .95); ctx.beginPath(); ctx.arc(px, py, 10, 0, 7); ctx.fill(); }
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(x + .8 * w, y + .42 * h, 5, 0, 7); ctx.fill();
  const arrows = [[[.55, .3], [.72, .38], 0], [[.62, .62], [.8, .5], 1], [[.7, .45], [.86, .44], 0], [[.78, .28], [.9, .36], 1]];
  arrows.forEach(([p, q, isBad], i) => { const k = span(u, .3 + i * .12, .6 + i * .12); if (k <= 0) return; const b = isBad ? bad : 0;
    const x0 = x + p[0] * w, y0 = y + p[1] * h, x1 = lerp(x0, x + q[0] * w, k), y1 = lerp(y0, y + q[1] * h, k);
    ctx.strokeStyle = b > .5 ? rgba(AMBER.lit, .95) : rgba(CYAN.core, .9); ctx.lineWidth = 4; if (b > .5) ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - 30, x1, y1); ctx.stroke(); ctx.setLineDash([]);
    const an = Math.atan2(y1 - (Math.min(y0, y1) - 30), x1 - (x0 + x1) / 2); ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.moveTo(x1 + Math.cos(an) * 10, y1 + Math.sin(an) * 10); ctx.lineTo(x1 + Math.cos(an + 2.5) * 14, y1 + Math.sin(an + 2.5) * 14); ctx.lineTo(x1 + Math.cos(an - 2.5) * 14, y1 + Math.sin(an - 2.5) * 14); ctx.fill();
    if (b > .5) { ctx.strokeStyle = rgba(AMBER.lit, b); ctx.lineWidth = 4; const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 12; ctx.beginPath(); ctx.moveTo(mx - 12, my - 12); ctx.lineTo(mx + 12, my + 12); ctx.moveTo(mx + 12, my - 12); ctx.lineTo(mx - 12, my + 12); ctx.stroke(); } });
  ctx.restore();
}

export default async function c08(Tm, R) {
  // ================================================================ S1 THE BALANCE
  const S1 = { id: '6.01', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const t2 = s.r('6.02'), tTr = s.w('narrow tricks'), tTe = s.w("people's tests"), t3 = s.r('6.03'), tHw = s.w('handwriting it never saw'), tKb = s.w('keyboard it never saw'),
        t4 = s.r('6.04'), tC = s.w("can't do that"), t5 = s.r('6.05'), tSw = s.w('short words');
      K.stage(ctx, t, { glow: [960, 420, 1100, .4], stars: 50 });
      const tilt = -.9 * sineIO(span(t, tTr - .6, tTr + .8)) + .25 * sineIO(span(t, tSw - .6, tSw + .6));
      const res = K.balance(ctx, t, { u: span(t, s.a - .3, s.a + .6), tilt,
        left: (c, x, y) => K.eye(c, x, y - 70, 56, t, { listen: .3, look: [.4, .3] }), right: (c, x, y) => K.you(c, x, y - 4, 150, { look: .3 }) });
      K.chapter(ctx, t, 'BETTER THAN US?', 'THE HONEST ANSWER', 960, 170, env(t, s.a - .1, t2 + .3, .6, .4));
      lab(ctx, "A FEW NARROW TRICKS · IN PEOPLE'S TESTS", 960, 150, env(t, tTr - .3, t3 + .2, .5, .4) * span(t, tTe - 1.2, tTe - .4), { size: 24, col: CYAN.core });
      if (res) { const [lx, ly] = res.L, [rx, ry] = res.R, lp = ly + 230, rp = ry + 230;
        K.chip(ctx, 'HIDDEN HANDWRITING', lx, lp + 74, span(t, tHw - .5, tHw + .1), { col: CYAN, size: 20, mark: 'v' });
        K.chip(ctx, 'HIDDEN KEYBOARD', lx, lp + 136, span(t, tKb - .5, tKb + .1), { col: CYAN, size: 20, mark: 'v' });
        K.chip(ctx, 'HIDDEN HANDWRITING', rx, rp + 74, span(t, tC - .6, tC), { col: AMBER, size: 20, mark: 'x' });
        K.chip(ctx, 'HIDDEN KEYBOARD', rx, rp + 136, span(t, tC - .4, tC + .2), { col: AMBER, size: 20, mark: 'x' });
        lab(ctx, 'SO FAR: SHORT WORDS ONLY', lx, Math.min(830, lp + 196), span(t, tSw - .3, tSw + .3), { size: 22, col: AMBER.lit }); }
      void t4; void t5;
    } };

  // ================================================================ S2 THE HELP PAGE
  const S2 = { id: '6.06', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tO = s.w("OpenAI's own help page"), tB = s.w('brief events'), tF = s.w('fast motion'), tS = s.w('small text');
      K.stage(ctx, t, { glow: [960, 460, 1000, .35], col: CYAN.deep, stars: 24 });
      const k = sineIO(span(t, s.a - .4, s.b)); ctx.save(); K.zoomAt(ctx, 1 + .05 * k, 960, 460);
      K.paper(ctx, t, 280, 190, { w: 1360, size: 48, head: 'OPENAI HELP CENTER · VIDEO UPLOADS · EXCERPT', u: span(t, s.a - .3, s.a + .5),
        lines: ['“… can miss brief events,', 'fast motion, or small text.', 'Timestamps, transcriptions, and speaker', 'labels may be inaccurate.”'], marks: [[0, tB - .2], [1, tF - .2]], src: 'VERBATIM · READ 15 DEC 2026' });
      ctx.restore();
      K.eye(ctx, 1760, 150, 46, t, { a: span(t, tO - .3, tO + .3), listen: .2, look: [-.8, .3] });
      void tS;
    } };

  // ================================================================ S3 WRONG IN A WAY THAT LOOKS RIGHT
  const PT = [100, 230, 900, 520];
  const S3 = { id: '6.07', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tL = s.w('looks right'), t8 = s.r('6.08'), tMe = s.w('Messi goal'), t9 = s.r('6.09'), tCv = s.w('incredibly convincing'), t10 = s.r('6.10'), tNh = s.w('never happened');
      K.stage(ctx, t, { glow: [550, 480, 900, .35], stars: 24 });
      pitch(ctx, ...PT, t, span(t, s.a - .2, s.a + 2), span(t, tNh - .6, tNh));
      lab(ctx, 'A BREAKDOWN WITH ARROWS · NO FOOTAGE SHOWN', PT[0] + PT[2] / 2, PT[1] + PT[3] + 44, span(t, s.a + .3, s.a + 1), { size: 18, col: INK.sub });
      lab(ctx, 'LOOKS RIGHT', PT[0] + PT[2] / 2, PT[1] - 50, env(t, tL - .3, t8 + .3, .4, .4), { size: 28, col: CYAN.core });
      K.postCard(ctx, t, 'F11', { x: 1100, y: 150, w: 700, u: span(t, t8 - .2, t8 + .6), marks: [['it made this video 30 mins later!', tMe - .4, 1.0]], role: 'LISTED AT OPENAI (THEORG.COM)', tilt: .01 }); // M19
      K.postCard(ctx, t, 'G01', { x: 1100, y: 548, w: 700, u: span(t, t9 - .2, t9 + .6), marks: [["This is incredibly convincing, so much so that you assume it's correct.", tCv - .4, 1.6], ['not even what happens in the play.', tNh - .6, 1.0]], tilt: -.01 });
      lab(ctx, 'NEVER HAPPENED · PER THE REPLY', PT[0] + PT[2] / 2, PT[1] - 50, span(t, tNh - .2, tNh + .3), { size: 26, col: AMBER.lit });
      void t10;
    } };

  // ================================================================ S4 EVERY: THE VERDICT
  const ART = [360, 200, 1200];
  const S4 = { id: '6.11', out: (n) => (n && n.id === 'K4' ? { k: 'fn', lead: .5, dur: 1.1, fn: openFn([ART[0], ART[1], ART[2]]) } : { k: 'slide', lead: .5, dur: 1.1, dir: -1 }),
    draw(ctx, t, s) {
      const tR = s.w('real work'), t12 = s.r('6.12'), hasE = s.has('K4e'), tG = hasE ? s.r('K4e') : 1e9, tN = s.has('K4f') ? s.r('K4f') : 1e9, tS = s.has('K4g') ? s.r('K4g') : 1e9, tNx = s.has('K4g') ? s.w('what to try next') : 1e9;
      K.stage(ctx, t, { glow: [960, 420, 1000, .38], col: STEEL.shade, stars: 24 });
      const [x, y, w] = ART, au = span(t, s.a - .2, s.a + .6), e = expoOut(au);
      ctx.save(); ctx.globalAlpha *= clamp(au * 2); ctx.translate(0, (1 - e) * 60);
      ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(x + 14, y + 18, w, 300); ctx.fillStyle = K.lin(ctx, 0, y, 0, y + 300, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(x, y, w, 300);
      ctx.fillStyle = mixHex(PAPER.edge, PAPER.ink, .1); ctx.fillRect(x, y, w, 64); T(ctx, 'EVERY · VIBE CHECK · 11 DEC 2026', x + 36, y + 42, { size: 20, weight: 600, col: PAPER.ink, spacing: .16 });
      T(ctx, 'GPT-6.3 Astra is good.', x + 40, y + 150, { size: 62, serif: true, col: PAPER.ink });
      T(ctx, 'That’s still not enough', x + 40, y + 232, { size: 62, serif: true, col: PAPER.ink });
      const m1 = span(t, tG - .1, tG + .5), m2 = span(t, tN - .1, tN + .6);
      if (m1 > 0) { ctx.fillStyle = rgba(PAPER.mark, .55); ctx.fillRect(x + 36, y + 102, 560 * m1, 62); T(ctx, 'GPT-6.3 Astra is good.', x + 40, y + 150, { size: 62, serif: true, col: PAPER.ink }); }
      if (m2 > 0) { ctx.fillStyle = rgba(PAPER.mark, .55); ctx.fillRect(x + 36, y + 184, 610 * m2, 62); T(ctx, 'That’s still not enough', x + 40, y + 232, { size: 62, serif: true, col: PAPER.ink }); }
      ctx.restore();
      if (m1 > 0) K.mark2(ctx, x + w - 120, y + 132, 34, 'v', { core: CYAN.deep }, m1);
      // one label at a time in the same place: REAL WORK hands over to THEIR VERDICT on 6.12 (no overlap)
      lab(ctx, 'THEY TEST NEW MODELS ON REAL WORK', 960, 600, env(t, tR - .4, t12 - .1, .5, .35), { size: 24, col: P.cream });
      lab(ctx, 'THEIR VERDICT', 960, 600, env(t, t12 - .05, tG < 1e8 ? tG + .2 : s.b, .4, .3), { size: 24, col: GOLD.lit });
      // K4g: a person beside the eye, telling it what to try next
      const pu = span(t, tS - .4, tS + .4);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; K.eye(ctx, 1160, 700, 58, t, { listen: .4, look: [-.8, 0] }); K.person(ctx, 800, 820, 230, { pose: 'point', rim: AMBER.lit, look: .3 }); ctx.restore();
        K.chip(ctx, 'NEXT →', 980, 640, span(t, tNx - .5, tNx + .1), { col: AMBER, size: 22 });
        caps(ctx, '“WITH ASTRA, WE GENERALLY HAD TO STICK AROUND TO TELL IT WHAT TO TRY NEXT.” · EVERY', 960, 560, span(t, tS + .2, tS + .9), { size: 16, col: INK.sub, align: 'center' }); }
    } };
  const SK4 = clipShot(Tm, R, 'K4', '6.13', { into: [560, 300, 800] });

  // ================================================================ S5 TWO CIRCLES
  const C1 = [800, 470], C2 = [1120, 470], CR = 260;
  const S5 = { id: '6.13', out: { k: 'iris', lead: .45, dur: 1.1, c: [960, 470, 60] },
    draw(ctx, t, s) {
      const tB = s.w('better than us'), t14 = s.r('6.14'), tNu = s.w('still needs us'), t15 = s.r('6.15'), tMi = s.w('what we miss'), tWc = s.w("we'd catch");
      K.stage(ctx, t, { glow: [960, 470, 1000, .4], stars: 40 });
      const u = span(t, s.a - .3, s.a + .8), sep = lerp(160, 0, sineIO(span(t, s.a, s.a + 1.4)));
      for (const [[cx, cy], C, nm, d] of [[C1, CYAN, 'IT', -1], [C2, AMBER, 'US', 1]]) { const x = cx + d * sep, br = .2 + .1 * Math.sin(t * 1.1 + d);
        ctx.save(); ctx.globalAlpha *= u; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(C.base ?? C.body, br); ctx.beginPath(); ctx.arc(x, cy, CR, 0, 7); ctx.fill(); ctx.restore();
        ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = rgba(C.core ?? C.lit, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, cy, CR, 0, 7); ctx.stroke(); ctx.restore();
        big(ctx, [[nm, d > 0 ? .95 : 0]], x + d * 120, cy + 20, 70, u, { align: 'center' }); }
      lab(ctx, 'IN SOME PLACES: BETTER', 640, 820 - 60, span(t, tB - .3, tB + .3), { size: 20, col: CYAN.core });
      lab(ctx, 'IN OTHERS: IT STILL NEEDS US', 1280, 820 - 60, span(t, tNu - .3, tNu + .3), { size: 20, col: AMBER.lit });
      lab(ctx, 'CATCHES WHAT WE MISS', 960, 140, span(t, tMi - .3, tMi + .3), { size: 22, col: CYAN.core });
      lab(ctx, "MISSES WHAT WE'D CATCH", 960, 180, span(t, tWc - .3, tWc + .3), { size: 22, col: AMBER.lit });
      void t14; void t15;
    } };

  return [S1, S2, S3, S4, SK4, S5];
}
