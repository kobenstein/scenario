// Film 108 · c01 HOOK (H.01–H.21).
// S1 'H.01' THE LEITBILD: the gold pen writes behind the wall, rings rise, Astra's eye opens on "see"      carrier: PORTAL into the wall
//    where the pen goes down (behind the wall lies the desk) →
// S2 'H.02' THE DESK: an amber hand writes · H.03 the viewfinder frames only the hand, the page goes dark (NOT IN THE PICTURE) · H.04
//    THE HAND / TOP OF THE PEN · H.05 the scratch becomes a cyan waveform · H.06 cyan tracking dots · H.07 the camera view shrinks to
//    the top left, the answer types "Hello World" (cyan), Kai's real post slides in · H.08/H.09 rings on H and W · H.10/H.11 YOU ? · A.I.
//                                                                      carrier: PULL back into the eye of the leitbild →
// S3 'H.12' the leitbild, wider, the question                         carrier: the wall's lit top line IS the time line (cut on the line) →
// S4 'H.13' THE TIME LINE: LAUNCH → 9 H → FIRST KNOWN POST @techguyver → REPEATED BY @hqmank · @_wangbooth ✓ ✓
//                                                                      carrier: SLIDE (the paper scroll sweeps in) →
// S5 'H.17' THE LIST: the eye came first over an empty scroll WHAT IT CAN DO; people write; three real posts flash in (H.19–H.21)
// Hand-over to c02 (1.01): PORTAL into the eye above the scroll.
import * as K from '../lib/f108_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, GOLD, CYAN, AMBER, NIGHT, INK, PAPER, LT } = K;
const { lab, env, drift, halo, stars, maskLine } = K;

// the desk scene of S2 (camera view space): pen tip, hand, page
const TIP = [830, 700], HS = 380, VF = [560, 200, 900, 470];
function deskScene(ctx, t, o) {
  // night room with a warm lamp from the top left (the person's light)
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, P.night0], [.6, mixHex(NIGHT.a, P.night1, .5)], [1, NIGHT.b]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  halo(ctx, 520, 260, 900, .3, AMBER.shade, AMBER.lit);
  // the desk top: a plane from y 660 down
  ctx.fillStyle = K.lin(ctx, 0, 660, 0, H, [[0, mixHex(NIGHT.c, AMBER.shade, .12)], [1, NIGHT.a]]); ctx.fillRect(-W, 660, W * 3, H);
  ctx.fillStyle = rgba(AMBER.lit, .25); ctx.fillRect(-W, 660, W * 3, 2);
  // the page: cream sheet on the desk, the line of writing grows
  const wm = K.writeMotion(t, 1, o.write ?? 1), tip = [TIP[0] + wm[0], TIP[1] + wm[1] * .5];
  ctx.save(); ctx.fillStyle = K.lin(ctx, 0, 690, 0, 860, [[0, PAPER.lit], [1, PAPER.body]]);
  ctx.beginPath(); ctx.moveTo(470, 690); ctx.lineTo(1290, 690); ctx.lineTo(1380, 868); ctx.lineTo(390, 868); ctx.closePath(); ctx.fill();
  // ink: the handwriting so far (a seeded scribble left of the tip)
  ctx.strokeStyle = rgba(PAPER.ink, .85); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath();
  const n = Math.floor(clamp(o.ink ?? 1) * 120);
  for (let i = 0; i <= n; i++) { const f = i / 120, x = 560 + f * (tip[0] - 560), y = 712 + 9 * Math.sin(f * 61) + 5 * Math.sin(f * 23 + 1) - 4 * Math.cos(f * 140); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
  K.writingHand(ctx, tip[0], tip[1], HS, t, { rot: wm[2] * .5 });
  return tip;
}

export default async function c01(Tm, R) {
  // ================================================================ S1 THE LEITBILD
  const S1 = { id: 'H.01', out: { k: 'portal', lead: .5, dur: 1.25, win: [LT.penX - 200, LT.wall - 112, 400, 225], ease: sineIO },
    draw(ctx, t, s) {
      const tHe = s.w('hear'), tSe = s.w('see'), tUs = s.w('better than us');
      const k = sineIO(span(t, 0, s.b + .8));
      const cam = { x: drift(t, 8, 1) + 30 * (1 - k), y: drift(t, 5, 4) - 40 * (1 - k), z: 1.0 + .09 * k, fx: LT.penX, fy: LT.wall };
      K.leit(ctx, t, { cam, eye: span(t, .2, 1.4), eyeOpen: span(t, tSe - .3, tSe + .7), listen: span(t, tSe, tSe + 1.4) * .8, rings: .2 + .8 * span(t, tHe - .25, tHe + .6), you: 1 });
      void tUs;
    } };

  // ================================================================ S2 THE DESK → THE ANSWER
  const S2 = { id: 'H.02', out: { k: 'pull', lead: .45, dur: 1.2, ease: sineIO, win: [LT.eye[0] - 70, LT.eye[1] - 40, 140, 79] },
    draw(ctx, t, s) {
      const t3 = s.r('H.03'), t4 = s.r('H.04'), tTop = s.w('top of the pen'), t5 = s.r('H.05'), tSc = s.w('scratch'), t6 = s.r('H.06'), t7 = s.r('H.07'), tHW = s.w('Hello World'), t8 = s.r('H.08'), t9 = s.r('H.09'), t10 = s.r('H.10'), t11 = s.r('H.11');
      const m = sineIO(span(t, t7 - .3, t7 + .9));            // the camera view shrinks into the top left (the answer comes)
      const z = lerp(1.0 + .04 * sineIO(span(t, s.a, t7)), .5, m), cx = lerp(960, 470, m), cy = lerp(540, 300, m);
      ctx.save(); ctx.fillStyle = P.night0; ctx.fillRect(-W, -H, W * 3, H * 3);
      K.stage(ctx, t, { glow: [960, 420, 1100, .35], stars: 30 });
      ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-1010, -435);
      // the camera view: the whole desk before H.03, then only the viewfinder window (the rest under a dark veil)
      ctx.save(); if (m > 0) { ctx.beginPath(); ctx.roundRect(VF[0] - 60, VF[1] - 60, VF[2] + 120, VF[3] + 220, 26); ctx.clip(); }
      const tip = deskScene(ctx, t, { ink: span(t, s.a - .3, t7) });
      const veil = sineIO(span(t, t3 - .1, t3 + .7));
      if (veil > 0) { ctx.fillStyle = rgba(P.night0, .86 * veil); ctx.fillRect(-W, VF[1] + VF[3], W * 3, H); ctx.fillRect(-W, -H, W * 3, H + VF[1]); ctx.fillRect(-W, VF[1], W + VF[0], VF[3]); ctx.fillRect(VF[0] + VF[2], VF[1], W * 2, VF[3]);
        lab(ctx, 'THE PAGE · NOT IN THE PICTURE', 900, 714, span(t, t3 + .2, t3 + .8) * (1 - m), { size: 24, col: AMBER.lit }); }   // screen y ≈ 835: above the subtitle band
      // H.05: the scratch → rings from the tip into the frame, a cyan waveform; H.06: tracking dots on the knuckles
      const sc = span(t, t5 - .1, t5 + .6);
      if (sc > 0) { K.soundRings(ctx, tip[0], tip[1], t, { a: sc, n: 4, per: 1.4, r0: 10, r1: 300, flat: .7, w: 2.5 }); K.wave(ctx, 620, 1000, 260, t, { u: span(t, tSc - .2, tSc + .8), amp: 46, n: 44, a: 1 }); lab(ctx, 'SCRATCH', 810, 320, span(t, tSc, tSc + .5) * (1 - m), { size: 22, col: CYAN.core }); }
      const tr = span(t, t6 - .1, t6 + .5);
      if (tr > 0) { for (const [dx, dy] of [[.6, -.46], [1.0, -.12], [.36, .02]]) { const pts = []; for (let i = 0; i < 12; i++) { const tt = t - i * .06, w2 = K.writeMotion(tt); pts.unshift([TIP[0] + w2[0] + dx * HS, TIP[1] + w2[1] * .5 + dy * HS]); } K.trail(ctx, pts, tr); }
        lab(ctx, 'MOTION', 1290, 380, span(t, t6 + .1, t6 + .6) * (1 - m), { size: 22, col: CYAN.core }); }
      ctx.restore();
      K.viewfinder(ctx, VF[0], VF[1], VF[2], VF[3], t, span(t, t3 - .2, t3 + .5), { label: 'PHONE CAMERA' });
      const l4 = span(t, t4, t4 + .5) * (1 - span(t, t5 - .2, t5 + .2));
      if (l4 > 0) { K.pointer(ctx, 1090, 585, 1250, 560, l4, AMBER.lit); lab(ctx, 'THE HAND', 1262, 568, l4, { size: 22, col: AMBER.lit, align: 'left' });
        const l5 = span(t, tTop, tTop + .5) * (1 - span(t, t5 - .2, t5 + .2)); K.pointer(ctx, 1040, 300, 1110, 262, l5, P.cream); lab(ctx, 'TOP OF THE PEN', 1122, 270, l5, { size: 22, col: P.cream, align: 'left' }); }
      ctx.restore();
      // H.07 the answer (cyan serif, typed), H.08/H.09 rings on H and W
      const m2 = sineIO(span(t, t10 - .3, t10 + .6)), ax = lerp(470, 1330, m2), ay = lerp(640, 540, m2), au = span(t, tHW - .3, tHW + .2);
      if (au > 0) {
        lab(ctx, 'A.I. WRITES BACK', ax, ay - 118, au * (1 - m2), { size: 22, col: CYAN.body }); lab(ctx, 'A.I.', ax, ay - 140, m2, { size: 30, col: CYAN.core });
        const word = 'Hello World', n = Math.floor(word.length * span(t, tHW - .15, tHW + .9) + .001), sz = 112, ws = word.slice(0, n), tw = K.measure(word, sz, true), x0 = ax - tw / 2;
        T(ctx, ws, x0, ay, { size: sz, serif: true, col: CYAN.core, glow: true });
        const ring = (ch, tt) => { const u = span(t, tt - .1, tt + .45); if (u <= 0) return; const i = word.indexOf(ch), xL = x0 + K.measure(word.slice(0, i), sz, true), wC = K.measure(ch, sz, true);
          ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .95 * u); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(xL + wC / 2, ay - sz * .33, wC * .85 * (1.3 - .3 * expoOut(u)), sz * .52 * (1.3 - .3 * expoOut(u)), 0, 0, 7); ctx.stroke(); ctx.restore();
          caps(ctx, 'CAPITAL ' + ch, xL + wC / 2, ay + 58, u, { size: 20, col: GOLD.lit, align: 'center' }); };
        ring('H', t8); ring('W', t9);
      }
      // Kai's real post (13 DEC 2026)
      K.postCard(ctx, t, 'F01', { x: 1000, y: 200, w: 760, u: span(t, t7 + .1, t7 + .8), out: span(t, t10 - .5, t10 + .4), marks: [['The camera only shows my hand and the top half of the pen.', t7 + .7, 1.2], ['It still got "Hello World" right.', t8 - .2, .9]] });
      // H.10 YOU ? (amber, over the camera view) · H.11 A.I. ✓ (cyan, at the answer)
      const yu = span(t, t10 - .1, t10 + .5);
      if (yu > 0) { big(ctx, [['?', .95]], 470, 380, 190, yu, { align: 'center' }); lab(ctx, 'YOU', 470, 150, yu, { size: 30, col: AMBER.lit }); }
      const iu = span(t, t11 - .1, t11 + .4);
      if (iu > 0) { K.mark2(ctx, 1330, 660, 34, 'v', CYAN, iu); halo(ctx, 1330, 500, 420, .3 * iu, CYAN.deep, CYAN.body); }
    } };

  // ================================================================ S3 the leitbild, the question
  const camH12 = (t, a, b) => { const k = sineIO(span(t, a - .5, b + .3)); return { x: drift(t, 8, 2) - 60 * k, y: drift(t, 5, 3) - 70, z: .96 - .06 * k, fx: 960, fy: 700 }; };
  const S3 = { id: 'H.12', out: { k: 'cut' },   // a cut ON THE LINE: H.13 starts its time line exactly on the wall's lit line (camH12)
    draw(ctx, t, s) {
      const tE = s.w('else'), tH2 = s.w('hear'), tS2 = s.w('see'), tC = s.w("can't");
      const cam = camH12(t, s.a, s.b);
      K.leit(ctx, t, { cam, eye: 1, eyeOpen: 1, listen: .6 + .4 * Math.sin(t * .8), rings: 1 });
      K.say(ctx, t, [['So', s.a + .05], ['what', s.a + .2], ['else', tE, .95], ['can', tE + .25], ['it', tE + .35], ['hear,', tH2, .9]], 126, 66, { x: 1180 });
      K.say(ctx, t, [['and', tS2 - .15], ['see,', tS2, .9], ['that', tC - .3], ['we', tC - .15], ["can't?", tC, .95]], 206, 66, { x: 1180 });
    } };

  // ================================================================ S4 THE TIME LINE (the wall's lit line runs on)
  const S4 = { id: 'H.13', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1, plate: (ctx, u) => { const x = lerp(W + 40, -40, quartIO(u)); ctx.fillStyle = K.lin(ctx, x, 0, x + 140, 0, [[0, PAPER.lit], [1, rgba(PAPER.body, 0)]]); ctx.fillRect(x - 6, 0, 150, H); } },
    draw(ctx, t, s) {
      const tM = s.w('makers'), t14 = s.r('H.14'), tHo = s.w('hours after launch'), t15 = s.r('H.15'), t16 = s.r('H.16');
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, P.night0], [.6, mixHex(NIGHT.a, P.night1, .5)], [1, NIGHT.a]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      stars(ctx, 13, 60, t, [0, 0, W, 560], .4);
      const Y = LT.wall, x0 = 300, x1 = 1500, kx = sineIO(span(t, tHo - .3, tHo + 1.0)), xd = lerp(x0, x1, kx), pan = 60 * sineIO(span(t, s.a, s.b));
      // the cut is carried by the line: at s.a it sits where H.12's wall line left it, then glides to its own height
      const yCut = K.viewPt(camH12(s.a, s.r('H.12'), s.a), .8, 0, LT.wall)[1] - LT.wall - drift(s.a, 4, 2), gy = yCut * (1 - sineIO(span(t, s.a, s.a + 1.4)));
      ctx.save(); ctx.translate(-pan + drift(t, 6, 1), drift(t, 4, 2) + gy);
      ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(-W, Y, W * 3, 2.5);                 // the wall line, now the time line
      ctx.fillStyle = rgba(GOLD.core, .95); ctx.fillRect(x0, Y - 1.5, xd - x0, 5);
      // LAUNCH (the makers): a cyan disc with its own list of demos, no handwriting in it
      K.eye(ctx, x0, Y - 120, 44, t, { open: span(t, s.a - .3, s.a + .6) });
      lab(ctx, 'LAUNCH', x0, Y + 52, span(t, s.a, s.a + .5), { size: 24, col: CYAN.core }); lab(ctx, '11 DEC 2026 · 18:59 UTC', x0, Y + 86, span(t, s.a + .1, s.a + .6), { size: 18, col: INK.sub });
      lab(ctx, "THE MAKERS' DEMOS · NO HANDWRITING", x0 + 90, Y - 330, env(t, tM - .1, t14 + .6, .4), { size: 20, col: INK.sub, align: 'left' });
      // hour ticks
      for (let h = 1; h <= 9; h++) { const xx = lerp(x0, x1, h / 9), u = span(xd, xx - 20, xx); if (u <= 0) continue; ctx.fillStyle = rgba(GOLD.lit, .8 * u); ctx.fillRect(xx - 1, Y - 12, 2, 24); if (h % 3 === 0) caps(ctx, `+${h} H`, xx, Y + 46, u, { size: 18, col: GOLD.lit, align: 'center' }); }
      // the first known post: only the handle and the hour (E1)
      const fu = span(t, tHo + .6, tHo + 1.2);
      if (fu > 0) { halo(ctx, x1, Y, 120, .6 * fu, AMBER.base, AMBER.lit); ctx.fillStyle = rgba(AMBER.core, fu); ctx.beginPath(); ctx.arc(x1, Y, 12, 0, 7); ctx.fill();
        lab(ctx, 'FIRST KNOWN POST', x1, Y - 150, fu, { size: 22, col: GOLD.lit }); T(ctx, '@techguyver', x1, Y - 96, { size: 44, weight: 600, col: P.cream, align: 'center', a: rise(fu) }); lab(ctx, '9 H AFTER LAUNCH · 12 DEC 2026', x1, Y - 58, span(fu, .3, 1), { size: 18, col: INK.sub }); }
      // others repeated it (two branches) ✓ ✓
      const ru = span(t, t15 - .1, t15 + .7);
      for (const [i, hnd, tt] of [[0, '@hqmank', 34.3], [1, '@_wangbooth', 19.0]]) { const u = span(ru, i * .25, .75 + i * .25); if (u <= 0) continue;
        const bx = x1 - 260 + i * 380, by = Y + 92, e = sineIO(u); ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x1, Y); ctx.quadraticCurveTo(lerp(x1, bx, .6), Y + 10, lerp(x1, bx, e), lerp(Y, by, e)); ctx.stroke();
        if (u > .6) { T(ctx, hnd, bx, by + 40, { size: 32, weight: 600, col: P.cream, align: 'center', a: span(u, .6, 1) }); caps(ctx, `${tt.toFixed(0)} H AFTER LAUNCH`, bx, by + 72, span(u, .7, 1), { size: 16, col: INK.sub, align: 'center' }); K.mark2(ctx, bx + K.measure(hnd, 32, false, 600) / 2 + 30, by + 30, 18, 'v', CYAN, span(t, t16 - .1 + i * .2, t16 + .4 + i * .2)); } }
      lab(ctx, 'REPEATED BY', x1 - 70, Y + 60, span(t, t15, t15 + .5), { size: 18, col: GOLD.lit, align: 'right' });
      // the makers' demos: three cyan cards above LAUNCH, none of them handwriting
      const du2 = env(t, s.a + .2, t14 + .6, .5);
      if (du2 > 0) { for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha *= du2; ctx.strokeStyle = rgba(CYAN.body, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x0 + 90 + i * 150, Y - 300 + i * 10, 130, 80, 8); ctx.stroke();
        ctx.fillStyle = rgba(CYAN.body, .25); ctx.fillRect(x0 + 106 + i * 150, Y - 278 + i * 10, 80, 6); ctx.fillRect(x0 + 106 + i * 150, Y - 260 + i * 10, 56, 6); ctx.restore(); } }
      ctx.restore();
    } };

  // ================================================================ S5 THE LIST (and the three previews)
  const SX = 230, SY = 130, SW = 680, EYE = [570, 130, 46];
  const LINES = [['reads hidden handwriting', 'H.18', 1.2], ['hears words typed out of view', 'H.19', 1.6], ['labels a guitar, note by note', 'H.20', .4], ['glasses with no camera see hands', 'H.21', .4]];
  const S5 = { id: 'H.17', out: { k: 'portal', lead: .5, dur: 1.2, win: [EYE[0] - 82, EYE[1] - 46, 164, 92], ease: sineIO },
    draw(ctx, t, s) {
      const tF = s.w('first'), t18 = s.r('H.18'), tP = s.w('people like you'), t19 = s.r('H.19'), t20 = s.r('H.20'), t21 = s.r('H.21');
      K.stage(ctx, t, { glow: [600, 420, 900, .4], stars: 40 });
      const k = sineIO(span(t, s.a - .3, s.b)); ctx.save(); K.zoomAt(ctx, 1.0 + .04 * k, 580, 520);
      // the scroll unrolls down
      const un = sineIO(span(t, s.a - .4, s.a + 1.2)), SH = 590 * un;
      ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(SX + 14, SY + 18, SW, SH);
      ctx.fillStyle = K.lin(ctx, 0, SY, 0, SY + 590, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(SX, SY, SW, SH);
      ctx.fillStyle = mixHex(PAPER.edge, PAPER.ink, .15); ctx.beginPath(); ctx.roundRect(SX - 14, SY + SH - 12, SW + 28, 26, 13); ctx.fill();
      if (un > .5) caps(ctx, 'WHAT IT CAN DO', SX + SW / 2, SY + 70, span(un, .5, 1), { size: 24, col: PAPER.ink, align: 'center', spacing: .24 });
      // the eye came first: it sits on the scroll's top edge
      K.eye(ctx, EYE[0], EYE[1] - 10 + 30 * (1 - sineIO(span(t, s.a - .6, tF + .4))), EYE[2], t, { open: span(t, s.a - .5, tF + .2), listen: .4 });
      // lines written in, one by one (by people): a hand-drawn underline grows, the words follow
      LINES.forEach(([txt, row, d], i) => { const t0 = s.r(row) + d, u = span(t, t0 - .2, t0 + .9); if (u <= 0) return; const y = SY + 150 + i * 92;
        ctx.save(); ctx.beginPath(); ctx.rect(SX + 40, y - 60, (SW - 60) * sineIO(u), 90); ctx.clip(); T(ctx, txt, SX + 50, y, { size: 44, serif: true, col: PAPER.ink }); ctx.restore();
        ctx.fillStyle = rgba(PAPER.edge, .9); ctx.fillRect(SX + 50, y + 16, SW - 100, 1.5); });
      for (let i = LINES.length; i < 5; i++) { const y = SY + 150 + i * 92, u = span(t, t18 + .5 + i * .3, t18 + 1.2 + i * .3); if (u > 0) { ctx.fillStyle = rgba(PAPER.edge, .9 * u); ctx.fillRect(SX + 50, y + 16, (SW - 100) * u, 1.5); } }
      // people like you, writing: small figures at the foot of the scroll (amber people, you in the yellow coat)
      const pu = span(t, tP - .6, tP + .4);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; K.others(ctx, t, SX + SW / 2 - 40, SY + 700, 5, 100, { seed: 9, gap: 120, armR: K.armUp(.75) }); K.you(ctx, SX + SW / 2 + 250, SY + 702, 104, { look: .5, armR: K.armUp(.8) }); ctx.restore(); }
      lab(ctx, 'BY PEOPLE LIKE YOU', SX + SW + 70, SY + 650, span(t, tP, tP + .5) * (1 - span(t, t19 - .3, t19 + .2)), { size: 22, col: AMBER.lit, align: 'left' });
      ctx.restore();
      // the three previews: real posts flash in at the right
      const flash = (id, t0, t1, o) => K.postCard(ctx, t, id, { x: 1010, y: o.y ?? 250, w: 760, u: span(t, t0 - .35, t0 + .25), out: t1 ? span(t, t1 - .45, t1 + .1) : 0, tilt: o.tilt, marks: o.marks, crop: o.crop });
      flash('F06', t19 + .1, t20, { marks: [['the keyboard is out of the recording frame', t19 + 1.6, .9]], tilt: -.015 });
      flash('F04', t20 + .05, t21, { marks: [['annotated by GPT 6.3 Astra', t20 + 1.2, .7]], tilt: .012 });
      flash('F07', t21 + .05, 0, { crop: "They don't even have a camera!", marks: [["They don't even have a camera!", t21 + 1.7, .8]], tilt: -.01, y: 300 });
    } };

  return [S1, S2, S3, S4, S5];
}
