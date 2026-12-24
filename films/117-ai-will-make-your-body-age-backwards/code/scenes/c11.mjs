// Film 117 · c11 · Builder B2 · CH 4 (end) · every patient, the channel's question, the CTA, the honest limit, not at a pharmacy yet, one system at a
// time, back to the mirror (MR4)
// rows 4.24–4.39 · ~9:28–10:12 (anchors are row ids / s.w(phrase) only; the chunk ends on the mid-roll studio time T.MR(4))
// STATUS: built by B2 (23.12.). Critique log in docs/motion-kritik.md.
//   S24 4.24–4.26  (the camera tilts down out of the hall, the loop's trace runs on) the light of the trace runs along rows of small figures and
//                  lights them one after another: EVERY PATIENT · NOT A LUCKY FEW · 4.25 dawn rises behind them, you in the yellow coat in the
//                  middle (no words: the channel's thought) · 4.26 you look up, the dawn gets brighter
//        carrier: IRIS out of the rising sun
//   S27 4.27–4.30  the CTA: a gold SUBSCRIBE button, a fingertip presses it · 4.28 a sketchbook with drawings of this film opens and turns a
//                  page · 4.29 SOON · 4.30 a pinned comment: WAITLIST IN THE PINNED COMMENT
//        carrier: PORTAL into the pinned comment card
//   S31 4.31–4.34  the card is rentosertib's result card again: THE HONEST LIMIT · ≈ 10 PER GROUP (two rows of ten figures) · four weeks as a
//                  sliver on a life bar: A BLINK · YOUNGER CLOCK = YOUNGER BODY ? (the question mark sits on the equals sign)
//        carrier: PAN right along the same wall
//   S35 4.35–4.37  an empty pharmacy shelf, one gold price tag reads NOT YET · 4.36 the loop (READS → DESIGNS) beside it, its pulse speeds
//                  up · 4.37 body systems join one block at a time: ONE SYSTEM AT A TIME
//        carrier: PULL into the bathroom mirror (the loop lived in the glass)
//   S38 4.38–4.39  the bathroom, the oval mirror, the three notes glow one after another: WHICH PART FIRST? · the shot ends on the mirror oval
//                  (MR4 hard cut: the oval rhymes with the body outline of 5.01)
import * as K from '../lib/f117_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, smooth, big, caps, GOLD, AMBER, ASH, CY, prng, halo, back, bump, Path2D, BATH } = K;

const GROUND = 760, SUN = [1240, GROUND - 10, 70];
// rows of small figures (patients) right of the text column; ROWSF[i] = [x, y, h, order 0..1]
const ROWSF = (() => { const r = prng(424), out = []; for (let row = 0; row < 2; row++) for (let i = 0; i < 10; i++) { const x = 850 + i * 104 + (row % 2) * 52 + (r() - .5) * 18, y = GROUND + 50 + row * 84, h = 150 + row * 26; if (row === 1 && Math.abs(x - 1240) < 70) continue; out.push([x, y, h, (i + row * 1.7) / 12]); } return out.sort((a, b) => a[1] - b[1]); })();
const YOU = [1240, GROUND + 150, 230];
// small ink sketches of this film's motifs (the sketchbook): u 0..1 drawn on
function sketch(ctx, kind, x, y, s, u) {
  if (u <= 0) return; ctx.save(); ctx.translate(x, y); ctx.strokeStyle = rgba(K.PAPER.ink, .85); ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.rect(-s * .55, -s * .45, s * 1.1 * clamp(u * 1.5), s * .9); ctx.clip();
  if (kind === 'rewind') { for (const dx of [-s * .2, s * .18]) { ctx.beginPath(); ctx.moveTo(dx - s * .2, 0); ctx.lineTo(dx + s * .16, -s * .3); ctx.lineTo(dx + s * .16, s * .3); ctx.closePath(); ctx.stroke(); } ctx.fillStyle = rgba(K.PAPER.mark, .5); ctx.fillRect(-s * .4, s * .34, s * .8, 4); }
  else if (kind === 'book') { for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .32; ctx.beginPath(); ctx.moveTo(0, s * .3); ctx.lineTo(Math.cos(a) * s * .38, s * .3 + Math.sin(a) * s * .5); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-s * .45, s * .32); ctx.lineTo(s * .45, s * .32); ctx.stroke(); }
  else if (kind === 'mouse') { ctx.beginPath(); ctx.ellipse(-s * .05, 0, s * .28, s * .16, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(s * .26, -s * .04, s * .11, s * .08, .3, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-s * .32, s * .03); ctx.bezierCurveTo(-s * .45, s * .1, -s * .5, -s * .05, -s * .52, s * .08); ctx.stroke(); }
  else if (kind === 'tablet') { ctx.beginPath(); ctx.ellipse(0, 0, s * .3, s * .3, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-s * .24, 0); ctx.lineTo(s * .24, 0); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, s * .4, s * .3, s * .05, 0, 0, 7); ctx.stroke(); }
  ctx.restore();
}
function page(ctx, x, y, w, h, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = K.lin(ctx, x, y, x + w, y + h, [[0, K.PAPER.lit], [1, K.PAPER.body]]); ctx.fillRect(x, y, w, h); ctx.strokeStyle = rgba(K.PAPER.edge, .9); ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); ctx.restore(); }
// the loop of chapter 4 in small (two discs and the rectangular trace), o.speed of the pulse
function miniLoop(ctx, t, x, y, s, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const A = [x - s, y], B = [x + s, y];
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  K.ai(ctx, A[0], A[1], s * .22, t, { think: o.think ?? 0 }); K.ai(ctx, B[0], B[1], s * .22, t, { think: o.think ?? 0 });
  K.pcbTrace(ctx, [[A[0], A[1] - s * .3], [A[0], y - s * .62], [B[0], y - s * .62], [B[0], B[1] - s * .3]], expoOut(u), t, { col: CY.lit, w: 3, pulse: 1, speed: o.speed ?? .4, nodes: false });
  K.pcbTrace(ctx, [[B[0], B[1] + s * .3], [B[0], y + s * .62], [A[0], y + s * .62], [A[0], A[1] + s * .3]], expoOut(u), t, { col: CY.lit, w: 3, pulse: 1, speed: o.speed ?? .4, phase: .5, nodes: false });
  caps(ctx, 'READS', A[0], A[1] + s * .62 + 36, u, { size: 15, col: CY.lit, align: 'center', spacing: .2 }); caps(ctx, 'DESIGNS', B[0], B[1] + s * .62 + 36, u, { size: 15, col: CY.lit, align: 'center', spacing: .2 });
  ctx.restore();
}

export default async function c11(Tm, R) {
  const G = (ph, after, fb) => { try { return Tm.G(ph, 0, after); } catch { return fb; } };
  const r = (id) => R[id];
  const r24 = r('4.24'), r25 = r('4.25'), r26 = r('4.26'), r27 = r('4.27'), r28 = r('4.28'), r29 = r('4.29'), r30 = r('4.30'), r31 = r('4.31'), r32 = r('4.32'), r33 = r('4.33'), r34 = r('4.34'), r35 = r('4.35'), r36 = r('4.36'), r37 = r('4.37'), r38 = r('4.38'), r39 = r('4.39');
  // ================================================================ S24 EVERY PATIENT · DAWN · YOU LOOK UP
  const tEvery = G('every patient', r24 + .5, r24 + 2), tRight = G('gone right', r24 + 4.5, r24 + 6.2);
  const TR = [[1580, -40], [1580, GROUND - 40], [800, GROUND - 40]];   // the loop's trace comes down from the hall above (B's x) and runs along the rows
  const S24 = { id: '4.24', pre: 0, out: { k: 'iris', lead: .5, dur: 1.2, c: [SUN[0], SUN[1] - 30, SUN[2]] },
    draw(ctx, t, s) {
      const dawn = .25 + .55 * sineIO(span(t, r25 - .3, r26 + 1.6)), sun = sineIO(span(t, r25 - .2, r26 + 1.8));
      K.night(ctx, t, { dawn, horizon: GROUND, glow: [SUN[0], GROUND, 900, .3 + .3 * dawn], col: '#3b3f86', stars: 40, seed: 424 });
      // the sun comes up behind the hills
      ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, GROUND + H); ctx.clip(); const sy = lerp(GROUND + 80, SUN[1] - 30, sun); halo(ctx, SUN[0], sy, 420 * (.4 + sun), .5 * sun + .1, K.DAWN.low, K.DAWN.sun);
      ctx.fillStyle = K.rad(ctx, SUN[0], sy, SUN[2], [[0, '#fff3dc'], [1, K.DAWN.sun]]); ctx.beginPath(); ctx.arc(SUN[0], sy, SUN[2], 0, 7); ctx.fill(); ctx.restore();
      ctx.fillStyle = mixHex('#0c1346', '#2a2a5e', dawn * .5); ctx.beginPath(); ctx.moveTo(-W, GROUND); for (let x = -200; x <= 2200; x += 100) ctx.lineTo(x, GROUND - 30 - 26 * Math.sin(x * .004 + 1)); ctx.lineTo(2200, H + 100); ctx.lineTo(-W, H + 100); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.lin(ctx, 0, GROUND, 0, H, [[0, mixHex('#101a50', '#3a3266', dawn * .5)], [1, '#060a24']]); ctx.fillRect(-W, GROUND, W * 3, H);
      // the trace from the hall runs down and along the rows; the figures light up as it passes
      const tu = lerp(.48, 1, span(t, s.a - .2, tEvery + 1.2)); K.pcbTrace(ctx, TR, tu, t, { col: GOLD.lit, w: 3, nodes: false, a: 1 - .6 * span(t, r25, r25 + 1.5) });
      for (const [x, y, h, ord] of ROWSF) { const lit = span(t, lerp(tEvery - .6, tEvery + 2.4, ord), lerp(tEvery - .2, tEvery + 2.8, ord));
        K.person(ctx, x, y, h, { pose: 'stand', dir: x < YOU[0] ? 1 : -1, light: -1, back: .75, view: 'back', rim: mixHex(ASH.lit, GOLD.lit, lit), look: .3 }); if (lit > 0) halo(ctx, x, y - h * .55, 46, .22 * lit + .45 * Math.sin(Math.PI * lit), GOLD.base, GOLD.core); }
      // you in the middle (4.25), you look up (4.26)
      const yu = span(t, r25 - .4, r25 + .6), up = sineIO(span(t, r26 - .1, r26 + 1));
      if (yu > 0) { ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, YOU[0], YOU[1], YOU[2], { view: 'back', light: -1, back: .9, look: lerp(.3, 1, up), rim: K.DAWN.sun }); ctx.restore(); }
      K.echo(ctx, t, r24 + .2, tRight - .25, 'Every patient', 'NOT A LUCKY FEW', { y: 330 });
      K.echo(ctx, t, tRight - .2, r25 + .4, ['Superintelligence', 'gone right'], '', { y: 330, size: 80, warm: .7 });
    } };

  // ================================================================ S27 SUBSCRIBE · THE SKETCHBOOK · SOON · THE PINNED COMMENT
  const BTN = [1040, 470, 440, 104], SB = [1010, 330], CARD = [1100, 600, 520, 160];
  const tSub = G('subscribe', r27 - .2, r27 + .3);
  const S27 = { id: '4.27', pre: 0, out: { k: 'portal', lead: .6, dur: 1.25, ease: sineIO, fadeFrom: .1, fadeTo: .55, win: CARD },
    draw(ctx, t, s) {
      K.night(ctx, t, { dawn: .35, glow: [1300, 520, 950, .4], col: '#3b3f86', stars: 16, seed: 427 });
      // the button: rises, a fingertip presses it (it sinks, flashes, says SUBSCRIBED), then it moves up and small for the sketchbook
      const bu = span(t, s.a - .3, s.a + .3), press = bump(t, tSub + .05, .45), done = span(t, tSub + .25, tSub + .4), away = sineIO(span(t, r28 - .5, r28 + .3));
      // motion critic 24.12.: the pressed button stays (small, up) through 4.28–4.29, so the CTA reads longer than its 1.4 s beat
      if (bu > 0) { const [bx, by, bw, bh] = BTN, k = 1 - press * .05; ctx.save(); ctx.globalAlpha *= bu * (1 - .3 * away) * (1 - span(t, r30 - .3, r30 + .3)); ctx.translate(bx + bw / 2, by + bh / 2 - 260 * away); ctx.scale(k * (1 - .5 * away), k * (1 - .5 * away));
        halo(ctx, 0, 0, 420, .4 + .5 * bump(t, tSub + .2, .9), GOLD.base, GOLD.core);
        ctx.fillStyle = rgba('#03061a', .45); ctx.beginPath(); ctx.roundRect(-bw / 2 + 8, -bh / 2 + 14, bw, bh, bh / 2); ctx.fill();
        ctx.fillStyle = K.lin(ctx, 0, -bh / 2, 0, bh / 2, [[0, mixHex(GOLD.core, '#c9b48a', done * .5)], [1, mixHex(GOLD.lit, '#8a7a5c', done * .5)]]); ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); ctx.fill();
        caps(ctx, done > .5 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 13, 1, { size: 36, col: '#1b1f4a', align: 'center', spacing: .2 }); ctx.restore();
        const fk = sineIO(span(t, tSub - .7, tSub)) * (1 - expoIn(span(t, tSub + .35, tSub + .9))); if (fk > 0) K.reachHand(ctx, BTN[0] + BTN[2] * .7, BTN[1] + BTN[3] * .55 + press * 6 + 400 * (1 - fk), 120, -Math.PI + .25, { a: clamp(fk * 3) }); }
      // the sketchbook: two pages open, one page turns (4.28); SOON stamp (4.29)
      const ku = span(t, r28 - .2, r28 + .6), turn = quartIO(span(t, r28 + 1.2, r28 + 2.3)), cu = span(t, r30 - .3, r30 + .4), kfade = 1 - .55 * cu;
      if (ku > 0) { const pw = 300, ph = 380, [sx, sy] = SB, e = expoOut(ku); ctx.save(); ctx.globalAlpha *= clamp(ku * 2) * kfade; ctx.translate(sx + pw, sy + ph / 2); ctx.scale(lerp(.9, 1, e), lerp(.9, 1, e)); ctx.translate(-(sx + pw), -(sy + ph / 2));
        ctx.fillStyle = rgba('#03061a', .45); ctx.fillRect(sx + 10, sy + 16, pw * 2, ph); ctx.fillStyle = '#1d2560'; ctx.fillRect(sx - 10, sy - 10, pw * 2 + 20, ph + 20);
        page(ctx, sx, sy, pw, ph); page(ctx, sx + pw, sy, pw, ph);
        sketch(ctx, 'rewind', sx + pw / 2, sy + ph * .32, 200, span(t, r28, r28 + .8)); sketch(ctx, 'book', sx + pw / 2, sy + ph * .72, 160, span(t, r28 + .2, r28 + 1));
        sketch(ctx, turn > .5 ? 'tablet' : 'mouse', sx + pw * 1.5, sy + ph * .45, 200, turn > .5 ? span(turn, .6, 1) : span(t, r28 + .3, r28 + 1));
        if (turn > 0 && turn < 1) { const fx = Math.cos(Math.PI * turn); ctx.save(); ctx.translate(sx + pw, 0); ctx.scale(fx, 1); ctx.fillStyle = K.lin(ctx, 0, 0, pw, 0, [[0, K.PAPER.edge], [1, fx > 0 ? K.PAPER.lit : K.PAPER.body]]); ctx.fillRect(0, sy, pw, ph); ctx.restore(); }
        ctx.fillStyle = rgba('#05081e', .3); ctx.fillRect(sx + pw - 2, sy, 4, ph);
        ctx.restore();
        K.stamp(ctx, 'SOON', sx + pw * 1.55, sy + ph * .86, span(t, r29 - .05, r29 + .35) * kfade, { size: 64, rot: -.12 }); }
      // the pinned comment (4.30)
      if (cu > 0) { const [cx, cy, cw, ch] = CARD, e = expoOut(cu); ctx.save(); ctx.globalAlpha *= clamp(cu * 2); ctx.translate(0, (1 - e) * 40);
        ctx.fillStyle = rgba('#03061a', .5); ctx.fillRect(cx + 10, cy + 14, cw, ch); ctx.fillStyle = K.lin(ctx, 0, cy, 0, cy + ch, [[0, '#26307a'], [1, '#18205e']]); ctx.beginPath(); ctx.roundRect(cx, cy, cw, ch, 14); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2.5; ctx.stroke();
        // the pin
        ctx.save(); ctx.translate(cx + 46, cy + 50); ctx.rotate(.5); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(-9, -18, 18, 22, 4); ctx.fill(); ctx.fillRect(-15, 2, 30, 5); ctx.fillRect(-1.5, 7, 3, 18); ctx.restore();
        caps(ctx, 'PINNED COMMENT', cx + 84, cy + 58, 1, { size: 18, col: GOLD.lit, spacing: .24 });
        K.T(ctx, 'Waitlist: how films like this are made', cx + 84, cy + 104, { size: 26, serif: true, col: P.cream });
        ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(cx + 84, cy + 124, cw - 130, 3); ctx.restore(); }
      K.echo(ctx, t, r27 + .05, r28 + .05, 'Subscribe', '', { y: 330, warm: .7 });
      K.echo(ctx, t, r28 + .15, r29 + .05, ['How films like', 'this are made'], '', { y: 330, size: 80 });
      K.echo(ctx, t, r29 + .15, r30 + .05, 'Soon', 'I WILL SHARE WHAT I KNOW', { y: 330, warm: .7 });
      K.echo(ctx, t, r30 + .15, s.b + .4, 'The waitlist', 'IN THE PINNED COMMENT', { y: 330 });
    } };

  // ================================================================ S31 THE HONEST LIMIT · ≈ 10 PER GROUP · A BLINK · YOUNGER CLOCK = YOUNGER BODY ?
  const RC = [880, 160, 900, 520];   // the result card
  const tBlink = G('blink', r33 + .5, r33 + 1.2);
  const S31 = { id: '4.31', pre: 0, out: { k: 'fn', lead: .55, dur: 1.2, fn: (ctx, u, dA, dB) => { const e = quartIO(u), x = W * (1 - e); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, x, H); ctx.clip(); ctx.translate(-W * e, 0); dA(ctx); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip(); ctx.translate(x, 0); dB(ctx); ctx.restore(); } },
    draw(ctx, t, s) {
      K.night(ctx, t, { dawn: .3, glow: [1330, 420, 950, .34], col: '#2e3d96', stars: 14, seed: 431 });
      const cu = span(t, s.a - .4, s.a + .3), g = span(t, r32 - .2, r32 + .8), bl = span(t, r33 - .2, r33 + .6), q = span(t, r34 - .2, r34 + .6), dimCard = 1 - .93 * q;
      // the card: rentosertib's result in small (two markers, the gap), the header
      if (cu > 0) { const [x, y, w, h] = RC; ctx.save(); ctx.globalAlpha *= clamp(cu * 2) * dimCard; ctx.fillStyle = rgba('#03061a', .45); ctx.fillRect(x + 10, y + 14, w, h); ctx.fillStyle = K.lin(ctx, 0, y, 0, y + h, [[0, '#222c74'], [1, '#161d58']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = rgba('#8fa3e0', .45); ctx.lineWidth = 2; ctx.stroke();
        K.tablet(ctx, t, x + 60, y + 58, 22, {}); caps(ctx, 'RENTOSERTIB · RESULT', x + 100, y + 66, 1, { size: 20, col: GOLD.lit, spacing: .24 });
        K.ageRuler(ctx, t, x + 60, y + 150, w - 120, { min: -5, max: 1, ticks: 1, nums: false, v: -3.1, ghost: 0, col: GOLD.lit, label: '≈ −3 YEARS' }); ctx.restore(); }
      // 4.32 two groups of about ten
      if (g > 0) { const [x, y] = RC; ['HIGHEST DOSE', 'DUMMY PILL'].forEach((lab, k) => { caps(ctx, lab, x + 60, y + 260 + k * 120, g * dimCard, { size: 17, col: k ? ASH.lit : GOLD.lit, spacing: .22 });
          for (let i = 0; i < 10; i++) { const fu = span(g, i * .05, .5 + i * .05); if (fu > 0) { ctx.save(); ctx.globalAlpha *= dimCard; K.person(ctx, x + 330 + i * 52, y + 320 + k * 120, 70 * back(fu), { pose: 'stand', light: -1, back: .6, view: 'front', rim: k ? ASH.lit : GOLD.lit }); ctx.restore(); } } });
        caps(ctx, '≈ 10 PER GROUP', RC[0] + RC[2] - 40, RC[1] + 66, g * dimCard, { size: 20, col: P.cream, align: 'right', spacing: .22 }); }
      // 4.33 a life bar, four weeks a sliver
      if (bl > 0) { const x0 = RC[0], y0 = RC[1] + RC[3] + 90, w = RC[2], yrs = 80, wk = 4 / 52 / yrs * w; ctx.save(); ctx.globalAlpha *= (1 - .6 * q); ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(x0, y0 - 8, w * expoOut(bl), 16);
          caps(ctx, 'A LIFE · ~80 YEARS', x0, y0 + 42, bl, { size: 16, col: '#a9b2d8', spacing: .22 });
          const xs = x0 + w * .82, sl = span(t, tBlink - .3, tBlink + .2); ctx.fillStyle = GOLD.lit; ctx.fillRect(xs, y0 - 14, Math.max(2, wk), 28); halo(ctx, xs, y0, 60, .7 * sl, GOLD.base, GOLD.core);
          caps(ctx, '4 WEEKS', xs, y0 - 26, sl, { size: 16, col: GOLD.lit, align: 'center', spacing: .22 }); ctx.restore(); }
      // 4.34 the open question, big over the dimmed card
      if (q > 0) { const y = 500; big(ctx, 'Younger clock', 900, y, 70, q, { glow: false, col: P.cream });
        const eq = span(q, .3, 1), xq = 1380; ctx.save(); ctx.globalAlpha *= eq; ctx.fillStyle = P.cream; ctx.fillRect(xq, y - 40, 60, 7); ctx.fillRect(xq, y - 18, 60, 7); ctx.restore();
        K.T(ctx, '?', xq + 30, y - 62, { size: 64, serif: true, col: GOLD.lit, align: 'center', a: span(t, r34 + 1.4, r34 + 2) });
        big(ctx, 'younger body', 1470, y, 70, span(q, .5, 1), { glow: false, col: P.cream }); }
      K.echo(ctx, t, r31 + .1, r32 + .05, 'The honest limit', 'RIGHT THERE IN THE NUMBERS', { y: 330 });
      K.echo(ctx, t, r32 + .15, r33 + .05, 'About ten', 'IN EACH GROUP', { y: 330 });
      K.echo(ctx, t, r33 + .15, r34 + .05, 'Four weeks', 'A BLINK', { y: 330 });
      K.echo(ctx, t, r34 + .15, s.b + .4, ['Still needs', 'a real answer'], '', { y: 330, size: 80 });
    } };

  // ================================================================ S35 NOT AT A PHARMACY YET · THE LOOP SPEEDS UP · ONE SYSTEM AT A TIME
  const SH = [900, 200, 820, 520], LP = [1310, 380, 230];
  const SYS = ['HEART', 'LIVER', 'KIDNEYS', 'BRAIN', 'IMMUNE', 'MUSCLE'];
  const tMir = G('mirror', r38 + .5, r38 + 1.3);
  const MW = (() => { const [mx, my, rx, ry] = BATH.mirror; return [mx - rx, my - ry, rx * 2, ry * 2]; })();
  const S35 = { id: '4.35', pre: 0, out: { k: 'pull', lead: .5, dur: 1.3, ease: sineIO, win: MW, radius: 200 },
    draw(ctx, t, s) {
      K.night(ctx, t, { dawn: .3, glow: [1310, 420, 950, .34], col: '#2e3d96', stars: 14, seed: 435 });
      const shelf = 1 - sineIO(span(t, r36 - .4, r36 + .5)), lu = span(t, r36 - .2, r36 + .7), speed = lerp(.35, 1.6, quartIO(span(t, r36 + .3, r37 + 1)));
      // the empty shelf (three boards, nothing on them) and one tag: NOT YET
      if (shelf > 0) { const [x, y, w, h] = SH; ctx.save(); ctx.globalAlpha *= shelf * span(t, s.a - .4, s.a + .3); ctx.fillStyle = '#121a54'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = rgba('#8fa3e0', .4); ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
        for (let i = 1; i <= 3; i++) { const yy = y + i * h / 3.4; ctx.fillStyle = K.lin(ctx, 0, yy, 0, yy + 18, [[0, '#2c378a'], [1, '#141b56']]); ctx.fillRect(x + 10, yy, w - 20, 18); ctx.fillStyle = rgba('#03061a', .4); ctx.fillRect(x + 10, yy + 18, w - 20, 10); }
        caps(ctx, 'PHARMACY', x + w / 2, y - 18, 1, { size: 20, col: '#a9b2d8', align: 'center', spacing: .3 });
        const tg = span(t, s.a + .6, s.a + 1.2), tx = x + w * .6, ty = y + h / 3.4 + 18; ctx.save(); ctx.translate(tx, ty); ctx.rotate(.06 * Math.sin(t * 1.3)); ctx.globalAlpha *= tg; ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(-70, 8, 140, 46, 6); ctx.fill(); ctx.strokeStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 8); ctx.stroke(); caps(ctx, 'NOT YET', 0, 40, 1, { size: 20, col: '#1b1f4a', align: 'center', spacing: .24 }); ctx.restore();
        ctx.restore(); }
      // the loop (4.36) speeds up; 4.37 systems join it one by one under it
      miniLoop(ctx, t, LP[0], LP[1], LP[2], { u: lu, speed, think: span(t, r36, r37 + 1) });
      SYS.forEach((nm, i) => { const t0 = lerp(r37 + .1, Math.min(s.b - .9, r37 + 2.8), i / (SYS.length - 1)), u = span(t, t0, t0 + .45); if (u <= 0) return; const x = 960 + i * 136, y = 690;
        ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y - 40 * (1 - back(u))); ctx.fillStyle = K.lin(ctx, 0, -30, 0, 30, [[0, '#2c378a'], [1, '#18205e']]); ctx.beginPath(); ctx.roundRect(-58, -30, 116, 60, 10); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.stroke(); caps(ctx, nm, 0, 7, 1, { size: 15, col: GOLD.lit, align: 'center', spacing: .18 }); ctx.restore(); });
      K.echo(ctx, t, r35 + .1, r36 + .05, ['Not at a', 'pharmacy yet'], '', { y: 330, size: 84 });
      K.echo(ctx, t, r36 + .15, r37 + .05, ['Suppose the loop', 'keeps speeding up'], '', { y: 330, size: 76 });
      K.echo(ctx, t, r37 + .15, s.b + .4, ['One system', 'at a time'], 'NOT A MIRACLE', { y: 330, size: 84, warm: .6 });
    } };

  // ================================================================ S38 BACK TO THE MIRROR · WHICH PART FIRST? (MR4: the oval)
  const S38 = { id: '4.38', pre: 0, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tWhich = G('which part', r39 - .2, r39 + .1), z = 1 + .05 * sineIO(span(t, r39, s.b)), [mx, my] = BATH.mirror;
      const lit = (k) => sineIO(span(t, tWhich + .3 + k * .45, tWhich + .9 + k * .45)) * (1 - .4 * span(t, s.b - .8, s.b));
      ctx.save(); K.zoomAt(ctx, z, mx, my);
      K.bathroom(ctx, t, { dawn: .3, lamp: 1, you: 0, notes: { cut: { u: 1, ink: 1, lit: lit(0) }, cold: { u: 1, ink: 1, lit: lit(1) }, case: { u: 1, ink: 1, lit: lit(2) } } });
      // the question mark sits in the glass, then the frame holds on the oval for the cut
      const qu = span(t, tWhich + 1.6, tWhich + 2.2); if (qu > 0) K.T(ctx, '?', mx, my + 50, { size: 220, serif: true, col: rgba(GOLD.lit, .85), align: 'center', a: qu * (1 - span(t, s.b - .7, s.b - .15)) });
      ctx.restore();
      K.echo(ctx, t, r38 + .1, r39 + .05, ['Back to', 'the mirror'], '', { y: 470, size: 84 });
      K.echo(ctx, t, r39 + .15, s.b - .1, ['Which part', 'first?'], 'WOULD YOU FEEL IT', { y: 470, size: 92, warm: .7 });
    } };
  return [S24, S27, S31, S35, S38];
}
