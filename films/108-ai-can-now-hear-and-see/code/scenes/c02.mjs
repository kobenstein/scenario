// Film 108 · c02 THE MODEL (1.01–1.04 + K1 / K1e).
// S1 '1.01' THE NAME: the eye (we flew into it) settles left: GPT-6.3 Astra · OPENAI; OpenAI's real launch post, "can perceive motion and
//    sound directly" marked                                             carrier: IRIS out of the eye →
// S2 '1.02' BEFORE: a recording is cut into a TRANSCRIPT and SINGLE FRAMES (gaps) before it reaches the machine · 1.03 NOW: sound and
//    motion flow in unbroken: DIRECTLY · THE WAY WE DO                  carrier: PORTAL into the eye →
// S3 '1.04' OPENAI, ON LAUNCH DAY: a 16:9 frame · K1e (ersatz) three tracks SPEECH · SOUND · MOTION lock together: TOGETHER, OVER TIME
//    (with a real clip K1: the frame opens into the full-frame clip shot)
// Hand-over to c03 (2.01): IRIS out of the frame's play disc.
import * as K from '../lib/f108_kit.mjs';
import { clipShot, openFn } from './clips108.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, GOLD, CYAN, AMBER, NIGHT, INK, PAPER } = K;
const { lab, env, drift, halo } = K;

export default async function c02(Tm, R) {
  // ================================================================ S1 THE NAME
  const S1 = { id: '1.01', out: { k: 'iris', lead: .45, dur: 1.05, c: [500, 360, 110] },
    draw(ctx, t, s) {
      const tA = s.w('Astra'), tO = s.w('from OpenAI'), tC = s.w('ChatGPT');
      K.stage(ctx, t, { glow: [620, 420, 1000, .45], stars: 50 });
      const m = sineIO(span(t, s.a + .1, s.a + 1.4)), ex = lerp(960, 500, m), ey = lerp(540, 360, m), er = lerp(300, 118, m);
      K.eye(ctx, ex, ey, er, t, { listen: .5, look: [.8, .1] });
      big(ctx, [['GPT-6.3 ', 0], ['Astra', .95]], 500, 640, 104, span(t, tA - .5, tA + .3), { align: 'center' });
      caps(ctx, 'OPENAI · THE COMPANY BEHIND CHATGPT', 500, 704, span(t, tO - .1, tO + .5), { size: 22, col: GOLD.lit, align: 'center' });
      K.postCard(ctx, t, 'W11', { x: 1000, y: 210, w: 780, u: span(t, tO - .2, tO + .5), marks: [['can perceive motion and sound directly.', tC + .2, 1.0]], tilt: .012 });
    } };

  // ================================================================ S2 BEFORE → NOW
  const EYE = [1520, 450, 120];
  const S2 = { id: '1.02', out: { k: 'portal', lead: .5, dur: 1.2, win: [EYE[0] - 120, EYE[1] - 68, 240, 135], ease: sineIO },
    draw(ctx, t, s) {
      const tR = s.w('recording'), tTr = s.w('transcript'), tFr = s.w('single frames'), t3 = s.r('1.03'), tD = s.w('directly'), tW = s.w('the way we do');
      K.stage(ctx, t, { glow: [1000, 450, 1100, .4], stars: 40 });
      const now = sineIO(span(t, t3 - .3, t3 + .9)), k = sineIO(span(t, s.a, s.b));
      ctx.save(); K.zoomAt(ctx, 1.02 + .03 * k, 960, 500);
      K.eye(ctx, EYE[0], EYE[1], EYE[2], t, { listen: .3 + .7 * now, look: [-.8, 0] });
      // the recording: a film strip with a sound line under it (left)
      const rx = 170, ry = 330, ru = span(t, s.a - .2, tR + .3);
      if (ru > 0) { ctx.save(); ctx.globalAlpha *= ru;
        ctx.fillStyle = rgba(NIGHT.d, .9); ctx.beginPath(); ctx.roundRect(rx, ry, 420, 190, 10); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.stroke();
        for (let i = 0; i < 12; i++) { ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(rx + 14 + i * 34, ry + 8, 18, 10); ctx.fillRect(rx + 14 + i * 34, ry + 172, 18, 10); }
        // a moving figure inside (motion) and the sound line
        const fx = rx + 120 + 160 * (.5 + .5 * Math.sin(t * 1.4)); K.person(ctx, fx, ry + 160, 120, { walk: t * 5, light: 1 });
        K.wave(ctx, rx, rx + 420, ry + 240, t, { amp: 40, n: 50, col: GOLD });
        lab(ctx, 'A RECORDING', rx + 210, ry - 30, 1, { size: 20, col: INK.sub }); ctx.restore(); }
      // BEFORE: cut into a transcript (paper lines) and single frames (with gaps) → into the eye
      const bu = span(t, tTr - .4, tTr + .4) * (1 - now), fu = span(t, tFr - .4, tFr + .4) * (1 - now);
      if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu; const px = 760, py = 560 - 40 * (1 - bu);
        ctx.fillStyle = K.lin(ctx, 0, py, 0, py + 170, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(px, py, 360, 170);
        for (let i = 0; i < 5; i++) { ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(px + 26, py + 30 + i * 26, 300 - (i * 47 % 90), 8); }
        caps(ctx, 'TRANSCRIPT', px + 180, py + 210, 1, { size: 22, col: P.cream, align: 'center' });
        ctx.strokeStyle = rgba(P.cream, .4); ctx.setLineDash([8, 10]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + 360, py + 85); ctx.lineTo(EYE[0] - 140, EYE[1] + 40); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
      if (fu > 0) { ctx.save(); ctx.globalAlpha *= fu; const fx = 760, fy = 250 - 40 * (1 - fu);
        for (let i = 0; i < 3; i++) { const x = fx + i * 135; ctx.fillStyle = rgba(NIGHT.d, .95); ctx.fillRect(x, fy, 100, 120); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.strokeRect(x, fy, 100, 120); K.person(ctx, x + 30 + i * 22, fy + 104, 72, { walk: i * 1.7, light: 1 }); }
        caps(ctx, 'SINGLE FRAMES', fx + 185, fy - 22, 1, { size: 22, col: P.cream, align: 'center' });
        ctx.strokeStyle = rgba(P.cream, .4); ctx.setLineDash([8, 10]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(fx + 370, fy + 60); ctx.lineTo(EYE[0] - 140, EYE[1] - 50); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
      lab(ctx, 'UNTIL NOW', 960, 170, env(t, s.a + .2, t3, .4), { size: 26, col: INK.sub });
      // NOW: one unbroken stream (sound + motion) runs straight into the eye
      if (now > 0) { const x0 = rx + 420, x1 = EYE[0] - EYE[2] - 20, xe = lerp(x0, x1, now);
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        for (let j = 0; j < 2; j++) { ctx.strokeStyle = rgba(j ? CYAN.body : GOLD.lit, .8); ctx.lineWidth = 4; ctx.beginPath();
          for (let x = x0; x <= xe; x += 6) { const f = (x - x0) / (x1 - x0), y = EYE[1] - 30 + j * 60 + (24 - 14 * f) * Math.sin(x * .045 - t * 6 + j * 1.6); if (x === x0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke(); }
        ctx.restore();
        lab(ctx, 'NOW', 960, 170, span(t, t3, t3 + .5), { size: 26, col: CYAN.core });
        lab(ctx, 'SOUND + MOTION', 1000, EYE[1] - 90, span(t, t3 + .3, t3 + .9), { size: 24, col: P.cream });
        lab(ctx, 'DIRECTLY', 1000, EYE[1] + 130, span(t, tD - .1, tD + .5), { size: 30, col: CYAN.core }); }
      const wu = span(t, tW - .2, tW + .5);
      if (wu > 0) { K.you(ctx, 380, 760, 110, { a: wu, look: .2 }); K.soundRings(ctx, 380, 690, t, { a: wu * .7, n: 3, per: 1.8, r0: 10, r1: 120, col: AMBER, w: 2 }); lab(ctx, 'THE WAY WE DO', 380, 820, wu, { size: 20, col: AMBER.lit }); }
      ctx.restore();
    } };

  // ================================================================ S3 OPENAI, ON LAUNCH DAY → (ersatz) three tracks
  const FR = [480, 250, 960];   // the 16:9 frame: x, y, w (h = w · 9/16 = 540)
  const S3 = { id: '1.04', out: Tm.clip('K1') ? { k: 'fn', lead: .1, dur: .9, fn: openFn(FR) } : { k: 'iris', lead: .45, dur: 1.05, c: [960, 520, 60] },
    draw(ctx, t, s) {
      const tL = s.w('launch day'), hasE = s.has('K1e'), te = hasE ? s.r('K1e') : s.b, tSp = s.w('speech', 0, te + .8), tSo = s.w('sound and motion', 0, te + 1.4), tTo = s.w('together', 0, te + 2.6), tOv = s.w('over time', 0, te + 3.4);
      K.stage(ctx, t, { glow: [960, 500, 1000, .45], stars: 40 });
      const [fx, fy, fw] = FR, fh = fw * 9 / 16, fu = span(t, s.a - .2, s.a + .6);
      ctx.save(); ctx.globalAlpha *= fu; ctx.fillStyle = rgba(NIGHT.a, .95); ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 12); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
      caps(ctx, 'OPENAI · LAUNCH VIDEO · 11 DEC 2026', 960, fy - 30, span(t, tL - .3, tL + .4), { size: 22, col: CYAN.body, align: 'center' });
      // the play disc (before the ersatz line), then the three tracks inside the frame
      const tr = hasE ? span(t, tSp - .6, tSp + .1) : 0, pd = fu * (1 - tr);
      if (pd > 0) { ctx.save(); ctx.globalAlpha *= pd; halo(ctx, 960, fy + fh / 2, 160, .5, CYAN.deep, CYAN.body); ctx.fillStyle = rgba(CYAN.core, .9); ctx.beginPath(); ctx.arc(960, fy + fh / 2, 56 + 3 * Math.sin(t * 2), 0, 7); ctx.fill();
        ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.moveTo(945, fy + fh / 2 - 22); ctx.lineTo(975, fy + fh / 2); ctx.lineTo(945, fy + fh / 2 + 22); ctx.closePath(); ctx.fill(); ctx.restore(); }
      if (tr > 0) {
        const lock = sineIO(span(t, tTo - .2, tTo + .8)), x0 = fx + 190, x1 = fx + fw - 50;
        const rows = [['SPEECH', tSp, GOLD, 0], ['SOUND', tSo, AMBER, 1.7], ['MOTION', tSo + .5, CYAN, 3.1]];
        rows.forEach(([nm, tt, C, ph], i) => { const y = fy + 140 + i * 130, u = span(t, tt - .2, tt + .5); if (u <= 0) return;
          caps(ctx, nm, fx + 40, y + 8, u, { size: 22, col: C.lit ?? C.core });
          const off = (1 - lock) * 60 * Math.sin(ph + 1);   // out of step, then locked
          if (nm === 'MOTION') { ctx.save(); ctx.globalAlpha *= u; for (let k = 0; k < 44; k++) { const f = k / 43; if (f > u) break; const x = x0 + off + f * (x1 - x0), yy = y + 30 * Math.sin(k * .42 - t * 2.2) * Math.sin(k * .13 + 1); ctx.fillStyle = rgba(CYAN.body, .9); ctx.beginPath(); ctx.arc(x, yy, 5, 0, 7); ctx.fill(); } ctx.restore(); }
          else K.wave(ctx, x0 + off, x1 + off, y, t, { u, amp: 70, n: 56, col: C, seed: i + 1, speed: .6 });
        });
        if (lock > 0) { ctx.save(); ctx.globalAlpha *= lock; for (let k = 0; k <= 6; k++) { const x = x0 + k * (x1 - x0) / 6; ctx.strokeStyle = rgba(CYAN.core, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, fy + 100); ctx.lineTo(x, fy + 450); ctx.stroke(); } ctx.restore(); }
        lab(ctx, 'TOGETHER', 960, fy + fh + 60, span(t, tTo - .1, tTo + .4), { size: 30, col: CYAN.core });
        // over time: a playhead runs across
        const ou = span(t, tOv - .2, tOv + .3); if (ou > 0) { const ph = x0 + ((t - tOv) * 160 % (x1 - x0) + (x1 - x0)) % (x1 - x0); ctx.fillStyle = rgba(CYAN.core, .8 * ou); ctx.fillRect(ph, fy + 90, 3, 380); caps(ctx, 'OVER TIME', ph, fy + 80, ou, { size: 18, col: CYAN.core, align: 'center' }); }
      }
    } };
  const SK1 = clipShot(Tm, R, 'K1', '2.01', { into: [760, 300, 400] });
  return [S1, S2, S3, SK1];
}
