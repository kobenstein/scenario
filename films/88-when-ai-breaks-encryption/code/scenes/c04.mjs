// Film 88 · c04 THE SHORTCUT (3.01–3.11 + clip C2, B1).
// S1 '3.01' = drawScale of c03 (the same picture goes on: seam c03 → c04 is a pixel match): the ram FORCE bounces off the wall and sinks ·
//    a thin side path beside the wall: THE BET: NO SHORTCUT · A SHORTCUT IS AN IDEA · the machine disc lights at the foot of the path
//    carrier: IRIS out of the machine disc →
// S2 '3.05' the disc (now CLAUDE, 28 JULY 2026, occasional human guidance) sends a thin line to ONE lock of another build: HAWK ·
//    the picture pans: the step counter falls 2^64 → 2^38, ~$100,000 OF COMPUTE · the pan goes on: the rumor wave sweeps in (RUMOR) ·
//    one card becomes ELON MUSK's post, the exact quote word by word · two empty fields LAB — · PROOF — ·
//    the fields become the name plate SCOTT AARONSON, which opens into the clip plate C2 and folds away upward (where c05's lamp comes on)
// seam c04 → c05 (3.12 − .3): only K.ground(ctx, t, { glow: [960, 470, 900, .5] }) is left; out 'cut'.
import * as K from '../lib/f88_kit.mjs';
import * as B from '../lib/f88_b1.mjs';
import { clipPlate } from './clips.mjs';
import { drawScale, PATH } from './c03.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, caps, big, OLD, NEW, CRIM, CYAN, INK } = K;
const { G, on, off, big2, caps2, lerpRect } = B;
const NP2 = [600, 566, 900, 120], LAMP = [930, -70, 60, 30];

export default async function c04(Tm, R) {
  const S1 = { id: '3.01', out: { k: 'iris', lead: .5, dur: 1.05, c: [PATH[0][0], PATH[0][1], 30], rim: CYAN.core }, draw: drawScale };
  const S2 = { id: '3.05', out: { k: 'cut' },
    draw(ctx, t, s) {
      const r = s.r, g = (ph, row, n) => G(s, ph, row, n), c2 = s.T.clip('C2'), a = s.a;
      const t306 = r('3.06'), t307 = r('3.07'), t308 = r('3.08'), t311 = r('3.11');
      K.ground(ctx, t, { glow: [960, 470, 900, .5] });
      // ============================================================ 3.05–3.06 Claude and HAWK (the picture pans left twice)
      const pan1 = quartIO(span(t, t306 - .35, t306 + .6)), pan2 = quartIO(span(t, t307 - .55, t307 + .75));
      if (pan2 < 1) {
        const tJuly = g('July', '3.05'), tRep = g('reported', '3.05'), tClaude = g('Claude', '3.05'), tOcc = g('occasional', '3.05'), tFound = g('found', '3.05'), tBrand = g('brand-new', '3.05'), tBuilt = g('built', '3.05'), tQ = g('quantum', '3.05');
        const tSmall = g('smallest', '3.06'), tMany = g('many millions', '3.06'), tEasier = g('easier', '3.06'), tBreak = g('break', '3.06');
        const px = -930 * pan1 - 1500 * pan2;
        ctx.save(); ctx.translate(px, 0);
        const mvd = quartIO(span(t, tFound - .55, tFound + .35)), dx = lerp(960, 560, mvd), dy = lerp(540, 500, mvd);
        B.calLeaf(ctx, t, 236, 330, 170, { head: 'JULY 2026', body: '28', sub: 'ANTHROPIC', size: .5, a: rise(on(t, tJuly, .5)) });
        caps(ctx, 'ANTHROPIC REPORTED', 150, 474, on(t, tRep), { size: 20 });
        // occasional human guidance: a person far behind, now and then one dash travels to the disc
        const ha = on(t, tOcc - .3, .6); if (ha > 0) { ctx.save(); ctx.globalAlpha = ha; K.halo(ctx, 300, 690, 170, .35, P.blue0, '#9db8ff'); K.person(ctx, 300, 780, 190, { pose: 'point', dir: 1, light: 1 }); ctx.restore(); const q = ((t - tOcc) * .55) % 1, on1 = q > 0 && q < .45 ? q / .45 : -1; ctx.strokeStyle = rgba(P.halo0, .28 * ha); ctx.lineWidth = 2; ctx.setLineDash([2, 12]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(350, 640); ctx.lineTo(dx - 70, dy + 30); ctx.stroke(); ctx.setLineDash([]); if (on1 >= 0) K.halo(ctx, lerp(350, dx - 70, on1), lerp(640, dy + 30, on1), 30, .9 * Math.sin(Math.PI * on1) * ha); caps(ctx, 'ONLY OCCASIONAL HUMAN GUIDANCE', 150, 812, ha, { size: 19 }); }
        // the attack: a thin cyan line from the disc to the lock
        const LX = 1400, LY = 470, bu = sineIO(span(t, tFound + .25, tBrand + .25)), lk = back(span(t, tBrand - .3, tBrand + .2)), crack = .8 * sineIO(span(t, tSmall, tEasier + .3));
        if (bu > 0) { ctx.save(); ctx.strokeStyle = CYAN.body; ctx.lineWidth = 3; ctx.shadowColor = CYAN.body; ctx.shadowBlur = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(dx + 74, dy - 4); ctx.lineTo(lerp(dx + 74, LX - 158, bu), lerp(dy - 4, LY, bu)); ctx.stroke(); ctx.restore(); K.halo(ctx, lerp(dx + 74, LX - 158, bu), lerp(dy - 4, LY, bu), 40, .8 * (1 - span(t, t306, t306 + .5)), CYAN.body, CYAN.core); }
        // the shield ring (built to withstand quantum computers), then the lock of another build
        const qa = sineIO(span(t, tQ - .5, tQ + .5)); if (qa > 0) { ctx.save(); ctx.strokeStyle = rgba(NEW.lit, .5 * (1 - .6 * crack)); ctx.lineWidth = 3; ctx.setLineDash([26, 14]); ctx.lineDashOffset = -t * 9; ctx.beginPath(); ctx.arc(LX, LY - 20, 232, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * qa); ctx.stroke(); ctx.restore(); }
        if (lk > 0) { ctx.save(); ctx.translate(LX, LY); ctx.scale(.6 + .4 * lk, .6 + .4 * lk); ctx.translate(-LX, -LY); B.lockRound(ctx, LX, LY + K.drift(t, 2, 3), 290, t, { kind: 'new', mark: 'HAWK', markSize: .13, markDy: -14, glow: .8, a: clamp(lk * 2), crack }); ctx.restore(); }
        caps(ctx, 'HAWK · NEW POST-QUANTUM SIGNATURE DESIGN', LX, 706, on(t, tBrand + .25), { size: 21, align: 'center', col: P.cream });
        caps(ctx, 'BUILT TO WITHSTAND EVEN QUANTUM COMPUTERS', LX, 740, on(t, tBuilt), { size: 18, align: 'center' });
        K.machine(ctx, dx, dy, 68, t, { think: span(t, tClaude, tClaude + .5) });
        caps(ctx, 'CLAUDE', dx, dy + 148, on(t, tClaude), { size: 26, align: 'center', col: CYAN.body });
        // 3.06 the step counter (to the right of the lock; the pan brings it in)
        const CX = 1830, eu = sineIO(span(t, tMany - .35, tEasier + .35)), ex = Math.round(lerp(64, 38, eu));
        caps(ctx, 'STEPS TO BREAK ITS SMALLEST VERSION', CX + 6, 300, on(t, tSmall), { size: 22 });
        const cu = on(t, tSmall + .1, .5); if (cu > 0) { const m = big(ctx, '2', CX, 540, 250, cu); const fr = lerp(64, 38, eu), sub = Math.abs(fr - Math.round(fr)); ctx.save(); ctx.globalAlpha = rise(cu) * (1 - .5 * sub); T(ctx, String(ex), CX + m.w + 10, 430 + 26 * (fr - Math.round(fr)), { size: 140, serif: true, col: mixHex(P.cream, P.halo0, eu), glow: true }); ctx.restore(); }
        caps(ctx, 'BEFORE: 2 TO THE 64TH · AFTER: 2 TO THE 38TH', CX + 6, 596, on(t, tEasier + .4), { size: 18 });
        big2(ctx, [['Many millions', .9]], CX + 330, 470, 84, t, tMany); big2(ctx, 'of times easier', CX + 330, 546, 64, t, tEasier - .4);
        const pt = on(t, tBreak + .1, .5); if (pt > 0) { const k = rise(pt); ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 26); ctx.fillStyle = '#131d52'; ctx.beginPath(); ctx.roundRect(CX, 640, 470, 92, 12); ctx.fill(); ctx.strokeStyle = rgba(P.halo0, .8); ctx.lineWidth = 2; ctx.stroke(); T(ctx, '~$100,000', CX + 28, 705, { size: 60, serif: true, col: P.cream }); T(ctx, 'OF COMPUTE', CX + 290, 698, { size: 20, weight: 600, col: INK.sub, spacing: .16 }); ctx.restore(); }
        ctx.restore();
        K.source(ctx, 'SOURCE: ANTHROPIC, 28 JULY 2026 · HAWK-256 (THE SMALLEST VERSION)', on(t, tSmall + .4) * off(t, t307 - .2));
      }
      // ============================================================ 3.07–3.10 the rumor wave · Musk's post · no lab · no proof
      if (t > t307 - .6) {
        const tRumor = g('rumor', '3.07'), tOld = g('old lock', '3.07'), tSound = g('did not sound', '3.07'), tWrote = g('wrote', '3.08'), tNoLab = g('No lab', '3.09'), tNoPr = g('No proof', '3.10'), tLead = g('leading', '3.11');
        const away = quartIO(span(t, t308 - .4, t308 + .5)), m = span(t, c2.start - .6, c2.start) * (1 - span(t, c2.end, c2.end + .32)), gone = quartIO(span(t, c2.start - .7, c2.start - .1));
        const fold = quartIO(span(t, c2.end, c2.end + .36));
        if (gone < 1) {
          ctx.save(); ctx.translate(0, -900 * gone);
          K.padlock(ctx, 300, 520 + K.drift(t, 2, 4) + 60 * (1 - expoOut(on(t, tOld - .2, .7))), 300, t, { lit: .32, a: on(t, tOld - .2, .6) });
          const cards = [[1010, 250, 512, 'Has an AI lab just broken RSA?', 0, 28], [560, 170, 400, 'is this real??', -.04, 24], [700, 540, 420, 'BREAKING: sources say the old encryption is cracked', .03, 22], [180, 250, 360, null, .05, 22], [1380, 590, 400, 'If true, nothing online is safe', -.03, 22], [1300, 70, 380, null, .04, 22]];
          cards.forEach(([x, y, w, txt, rot, size], i) => { const tin = t307 - .35 + i * .15, u = span(t, tin, tin + .7), e = expoOut(u), ph = t * .5 + i, aw = i === 0 ? 0 : away;
            K.postCard(ctx, t, { x: x + (1 - e) * (W + 200 - x) - aw * (x + 700) + 6 * Math.sin(ph), y: y + 5 * Math.cos(ph * .8), w, text: txt, bars: txt ? 0 : 3, rot: rot + (1 - e) * .2, size, u, a: i === 0 ? 1 - span(away, .2, .7) : 1 - aw, hot: i === 0 ? 1 : 0 }); });
          K.stamp(ctx, 'RUMOR', 900, 470, span(t, tRumor + .05, tRumor + .5), { size: 120, rot: -.12, off: span(t, t308 - .45, t308 + .2) });
          caps2(ctx, 'AFTER HAWK, IT DID NOT SOUND IMPOSSIBLE', 150, 812, t, tSound, t308 - .3, { size: 20 });
          // Musk's post: the exact wording, word by word
          const w = (x) => g(x, '3.08');
          B.bigPost(ctx, t, { x: 600, y: 250, w: 900, h: 270, u: span(t, t308 - .3, t308 + .5), rot: -.008, name: 'Elon Musk', sub: 'RUNS A RIVAL AI COMPANY · 29 NOV 2026', size: 56,
            words: [['“I’ve', w('I’ve heard') ], ['heard', w('heard')], ['this', w('this')], ['from', w('from a few')], ['a', w('a few')], ['few', w('few')], ['people.”', w('people')]] });
          const fo = 1 - span(t, t311 - .25, t311 + .2);
          B.field(ctx, 600, 566, 430, 'LAB', on(t, tNoLab), { a: fo }); B.field(ctx, 1070, 566, 430, 'PROOF', on(t, tNoPr), { a: fo });
          ctx.restore();
        }
        // 3.11 the name plate (out of the two fields) → the clip plate C2 → folds away upward
        const na = on(t, t311 + .05, .5);
        if (na > 0 && fold < 1) { const k = rise(na); ctx.save(); ctx.globalAlpha = k; clipPlate(ctx, t, s.T, 'C2', lerpRect(NP2, LAMP, fold), m); const ta = (1 - span(m, 0, .25)) * (t < c2.start ? 1 : 0); if (ta > 0) { ctx.globalAlpha = k * ta; big(ctx, 'Scott Aaronson', NP2[0] + 36, NP2[1] + 64, 56, on(t, tLead - .5)); caps(ctx, 'COMPUTER SCIENTIST · UNIVERSITY OF TEXAS AT AUSTIN · 26 NOV 2026', NP2[0] + 38, NP2[1] + 98, on(t, tLead), { size: 16, col: P.halo2, spacing: .14 }); } ctx.restore(); }
      }
    } };
  return [S1, S2];
}
