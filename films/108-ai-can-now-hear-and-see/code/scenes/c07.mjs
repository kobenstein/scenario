// Film 108 · c07 IT DOESN'T STOP (5.01–5.14).
// S1 '5.01' chapter IT DOESN'T STOP: a steamship sinks into the night sea: LOST TWICE?   carrier: PULL back into the chart marker →
// S2 '5.02' THE CHART off south-west Ireland, Rohan Philip's real post: SS VEDAMORE · SUNK 7 FEB 1917 · 5.03 copper rises: SALVAGED ·
//    5.04 the marker turns into a question: 1985 · A SEARCH TEAM FAILED TO RELOCATE THE WRECK · 5.05 cyan field lines of 1917 sweep the
//    chart, the position slides to an unidentified wreck: 18.44 KM → 1.26 KM · 5.06 ~2.5 HOURS (marked)   carrier: SLIDE →
// S3 '5.07' HIS README (cream paper, verbatim): "leading surveyed candidate" · 5.08 "requires an identifying feature or a salvage record"
//    · 5.09 stamp MAYBE THE VEDAMORE                                          carrier: SLIDE →
// S4 '5.10' HANDS: two steel arms hold a cube, a cyan memory stack, Vlad Marian's real post · 5.11 FIRST TURN 83 MIN · 5.12 the cube
//    solves itself: ~25 HOURS (his reply) · 5.13 a person who knows how: MINUTES · 5.14 HE SAYS: NO ROBOT TRAINING   carrier: IRIS from
//    the cube → c08
import * as K from '../lib/f108_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, GOLD, CYAN, AMBER, NIGHT, INK, STEEL, PAPER, prng } = K;
const { lab, env, drift, halo } = K;

// a steamship silhouette (side view), bow to the right; tilt and sink handled by the caller
function ship(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt ?? 0); ctx.scale(s, s);
  ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .5);
  ctx.beginPath(); ctx.moveTo(-300, -40); ctx.lineTo(300, -40); ctx.lineTo(270, 30); ctx.lineTo(-270, 30); ctx.closePath(); ctx.fill();
  ctx.fillRect(-160, -90, 240, 52); ctx.fillRect(-120, -130, 120, 42);
  ctx.fillStyle = mixHex(NIGHT.d, STEEL.base, .4); ctx.fillRect(10, -190, 34, 100);   // funnel
  ctx.fillStyle = rgba(STEEL.shade, .9); ctx.fillRect(-250, -170, 6, 130); ctx.fillRect(220, -160, 6, 120);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = rgba(AMBER.lit, (o.lights ?? 1) * (.6 + .3 * Math.sin(t * 2 + i))); ctx.fillRect(-140 + i * 36, -76, 14, 12); }
  ctx.restore();
}
function sea(ctx, t, y0) {
  ctx.fillStyle = K.lin(ctx, 0, y0, 0, H, [[0, mixHex(NIGHT.c, P.blue0, .3)], [1, P.night0]]); ctx.fillRect(-W, y0, W * 3, H);
  ctx.strokeStyle = rgba(P.cream, .12); ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) { const yy = y0 + 16 + i * i * 6; ctx.beginPath(); for (let x = -40; x <= W + 40; x += 30) { const v = yy + 4 * Math.sin(x * .02 + t * 1.2 + i); if (x === -40) ctx.moveTo(x, v); else ctx.lineTo(x, v); } ctx.stroke(); }
}

// the chart: sea, the south-west coast of Ireland (simplified), Fastnet, the reported position, the unidentified wreck
const CH = [80, 140, 940, 690];
const COAST = [[0, .12], [.1, .1], [.2, .16], [.3, .12], [.42, .2], [.52, .16], [.63, .24], [.74, .2], [.86, .28], [1, .25], [1, 0], [0, 0]];
const REP = [.3, .7], WRECK = [.56, .55], FAST = [.64, .36];
function chart(ctx, t, u, o = {}) {
  if (u <= 0) return; const [x, y, w, h] = CH; const X = (f) => x + f * w, Y = (f) => y + f * h;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  ctx.fillStyle = mixHex(NIGHT.b, P.blue0, .22); ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = rgba(P.cream, .07); ctx.lineWidth = 1; for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(X(i / 8), y); ctx.lineTo(X(i / 8), y + h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, Y(i / 8)); ctx.lineTo(x + w, Y(i / 8)); ctx.stroke(); }
  // depth contours
  ctx.strokeStyle = rgba(P.cream, .08); ctx.lineWidth = 1.5; for (let k = 1; k < 4; k++) { ctx.beginPath(); COAST.slice(0, 10).forEach(([a, b], i) => { const yy = Y(b + k * .14 + .02 * Math.sin(i * 2 + k)); if (i === 0) ctx.moveTo(X(a), yy); else ctx.lineTo(X(a), yy); }); ctx.stroke(); }
  // the land
  ctx.fillStyle = mixHex(NIGHT.d, GOLD.shade, .25); ctx.beginPath(); COAST.forEach(([a, b], i) => (i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b)))); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .45); ctx.lineWidth = 2; ctx.beginPath(); COAST.slice(0, 10).forEach(([a, b], i) => (i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b)))); ctx.stroke();
  caps(ctx, 'IRELAND', X(.5), Y(.08), 1, { size: 18, col: GOLD.lit, align: 'center', spacing: .4 });
  ctx.fillStyle = rgba(P.cream, .8); ctx.beginPath(); ctx.arc(X(FAST[0]), Y(FAST[1]), 5, 0, 7); ctx.fill(); caps(ctx, 'FASTNET', X(FAST[0]) + 14, Y(FAST[1]) + 6, 1, { size: 15, col: INK.sub });
  ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h);
  ctx.restore();
}
const cx = (f) => CH[0] + f * CH[2], cy = (f) => CH[1] + f * CH[3];

// an isometric cube with 3×3 stickers on three faces; solved 0..1 (stickers turn to their face colour)
const FACE = [GOLD.lit, CYAN.body, AMBER.base], MIX = [GOLD.lit, CYAN.body, AMBER.base, P.cream, STEEL.lit, '#7f6fd0'];
const SCR = (() => { const r = prng(51); return Array.from({ length: 27 }, () => MIX[Math.floor(r() * 6)]); })();
function cube(ctx, x, y, s, t, solved, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(.05 * Math.sin(t * .7) + (o.rot ?? 0));
  const c30 = Math.cos(Math.PI / 6), s30 = .5, v = (a, b, c) => [(a - b) * c30 * s, (a + b) * s30 * s - c * s];
  const faces = [ (i, j) => [v(i, 0, 3 - j), v(i + 1, 0, 3 - j), v(i + 1, 0, 2 - j), v(i, 0, 2 - j)],
                  (i, j) => [v(0, i, 3 - j), v(0, i + 1, 3 - j), v(0, i + 1, 2 - j), v(0, i, 2 - j)],
                  (i, j) => [v(i, j, 3), v(i + 1, j, 3), v(i + 1, j + 1, 3), v(i, j + 1, 3)] ];
  ctx.fillStyle = '#0a0b16'; ctx.beginPath(); for (const p of [v(0, 0, 3), v(3, 0, 3), v(3, 0, 0), v(3, 3, 0), v(0, 3, 0), v(0, 3, 3)]) ctx.lineTo(...p); ctx.closePath(); ctx.fill();
  faces.forEach((fq, f) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const q = fq(i, j), k = f * 9 + i * 3 + j, sv = clamp(solved * 1.4 - (k % 7) * .06);
    const col = sv >= 1 ? FACE[f] : SCR[k]; ctx.fillStyle = mixHex(sv >= .5 ? FACE[f] : SCR[k], '#0a0b16', [.0, .25, .4][f]);
    const cxq = (q[0][0] + q[2][0]) / 2, cyq = (q[0][1] + q[2][1]) / 2; ctx.beginPath(); q.forEach((p, n) => { const px = cxq + (p[0] - cxq) * .84, py = cyq + (p[1] - cyq) * .84; if (n) ctx.lineTo(px, py); else ctx.moveTo(px, py); }); ctx.closePath(); ctx.fill(); void col; } });
  ctx.restore();
}
// a steel arm: base → elbow → gripper at (gx, gy)
function steelArm(ctx, bx, by, gx, gy, side, t) {
  const mx = (bx + gx) / 2 + side * 90, my = Math.min(by, gy) - 120 + 10 * Math.sin(t * .8);
  ctx.lineCap = 'round';
  for (const [a, b, w] of [[[bx, by], [mx, my], 44], [[mx, my], [gx, gy], 34]]) { ctx.strokeStyle = K.lin(ctx, a[0], a[1] - 20, a[0], a[1] + 20, [[0, STEEL.lit], [1, STEEL.shade]]); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); }
  for (const [px, py, r] of [[bx, by, 34], [mx, my, 26]]) { ctx.fillStyle = mixHex(STEEL.base, NIGHT.d, .3); ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill(); ctx.fillStyle = rgba(CYAN.body, .8); ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fill(); }
  ctx.fillStyle = STEEL.base; ctx.fillRect(bx - 60, by + 20, 120, 30);
  ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(gx, gy - 26); ctx.lineTo(gx - side * 30, gy - 26); ctx.moveTo(gx, gy + 26); ctx.lineTo(gx - side * 30, gy + 26); ctx.stroke();
}

export default async function c07(Tm, R) {
  // ================================================================ S1 THE SHIP SINKS
  const S1 = { id: '5.01', out: { k: 'pull', lead: .5, dur: 1.2, win: [cx(REP[0]) - 60, cy(REP[1]) - 34, 120, 68], ease: sineIO },
    draw(ctx, t, s) {
      const tT = s.w('lost twice');
      K.stage(ctx, t, { glow: [960, 380, 1100, .35], stars: 90 });
      sea(ctx, t, 600);
      const k = sineIO(span(t, s.a - .5, s.b + .3));
      ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, 604 + H); ctx.clip();
      ship(ctx, 960 + 40 * k, 590 + 230 * k, 1.0, t, { tilt: .35 * k, lights: 1 - k }); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const f = ((t * .5 + i / 3) % 1); ctx.strokeStyle = rgba(P.cream, .25 * (1 - f) * k); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(1000, 604, 80 + 300 * f, 10 + 30 * f, 0, 0, 7); ctx.stroke(); } ctx.restore();
      K.chapter(ctx, t, "IT DOESN'T STOP", 'WHAT PEOPLE DID WITH IT', 960, 220, env(t, s.a - .1, s.b + .3, .6, .4));
      lab(ctx, 'LOST TWICE?', 960, 330, span(t, tT - .2, tT + .4), { size: 30, col: GOLD.lit });
    } };

  // ================================================================ S2 THE CHART
  const S2 = { id: '5.02', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tV = s.w('Vedamore'), tI = s.w('off Ireland'), t3 = s.r('5.03'), tCo = s.w('copper'), t4 = s.r('5.04'), tAg = s.w('lost again'), t5 = s.r('5.05'), tMf = s.w('magnetic field'),
        tCr = s.w('corrected'), tUw = s.w('unidentified wreck'), t6 = s.r('5.06'), tAf = s.w('an afternoon');
      K.stage(ctx, t, { glow: [540, 480, 900, .32], stars: 20 });
      chart(ctx, t, span(t, s.a - .4, s.a + .2));
      // Ampelseite M16: the ship was sunk, so the middle of his post (with 'vanished') is left out: '… ~2.5 hours of usage' (marker F18)
      K.postCard(ctx, t, 'F18', { x: 1080, y: 200, w: 740, elide: ['pinpoint a lost WW1 ship.', '~2.5 hours of usage'], u: span(t, s.a, s.a + .8), marks: [['pinpoint a lost WW1 ship.', tV - .6, 1.0], ['~2.5 hours of usage', tAf - .3, .8]], tilt: .01 });
      // the reported position (gold ×), its label; salvage copper; lost again
      const [rx, ry] = [cx(REP[0]), cy(REP[1])], lost = span(t, tAg - .3, tAg + .4), slide = sineIO(span(t, tCr - .2, tUw + .3));
      const pu = span(t, s.a + .2, s.a + .9) * (1 - .6 * lost);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(rx - 16, ry - 16); ctx.lineTo(rx + 16, ry + 16); ctx.moveTo(rx + 16, ry - 16); ctx.lineTo(rx - 16, ry + 16); ctx.stroke(); ctx.restore(); }
      lab(ctx, 'SS VEDAMORE · SUNK 7 FEB 1917', rx, ry + 54, span(t, tV - .2, tV + .4) * (1 - span(t, t3 - .3, t3)), { size: 20, col: GOLD.lit });
      lab(ctx, 'REPORTED POSITION', rx, ry + 54, span(t, t5 - .2, t5 + .3), { size: 18, col: GOLD.lit });
      const cu = span(t, tCo - .6, tCo + .2) * (1 - span(t, t4 - .2, t4 + .3));
      if (cu > 0) { for (let i = 0; i < 4; i++) { const f = ((t * .35 + i / 4) % 1); ctx.fillStyle = rgba('#d0843f', cu * (1 - f)); ctx.fillRect(rx - 40 + i * 22, ry - 30 - 120 * f, 16, 8); }
        lab(ctx, 'COPPER · SALVAGED DECADES LATER', rx, ry - 190, cu, { size: 18, col: AMBER.lit }); }
      if (lost > 0) { big(ctx, [['?', .95]], rx + 36, ry - 20, 70, lost * (1 - slide), { align: 'center' });
        const qa = lost * (1 - span(t, t5 + .5, t5 + 1));   // his README, verbatim (Ampelseite M16)
        if (qa > 0) { ctx.save(); ctx.globalAlpha *= rise(qa); T(ctx, '“In 1985, a search team failed to relocate the wreck.”', 1450, 630 + 14 * (1 - rise(qa)), { size: 27, weight: 500, col: P.cream, align: 'center' }); ctx.restore(); }
        caps(ctx, 'HIS README ON GITHUB', 1450, 672, qa, { size: 15, col: INK.sub, align: 'center' }); }
      // 5.05: the magnetic field of 1917 sweeps the chart, the position slides to an unidentified wreck
      const mu = span(t, tMf - .6, tMf + .8);
      if (mu > 0) { ctx.save(); ctx.beginPath(); ctx.rect(...CH); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 9; i++) { ctx.strokeStyle = rgba(CYAN.body, .3 * mu); ctx.lineWidth = 2; ctx.beginPath(); for (let f = 0; f <= 1.001; f += .04) { const xx = CH[0] + f * CH[2] * mu, yy = CH[1] + (i + .5) / 9 * CH[3] + 40 * Math.sin(f * 3 + i * .4 + t * .3) - 70 * f; if (f === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke(); }
        ctx.restore(); lab(ctx, "EARTH'S MAGNETIC FIELD · 1917", cx(.5), CH[1] + CH[3] - 26, mu * (1 - span(t, tUw, tUw + .5)), { size: 18, col: CYAN.core }); }
      const [wx, wy] = [cx(WRECK[0]), cy(WRECK[1])], wu = span(t, tCr - .4, tCr + .2);
      if (wu > 0) { ctx.fillStyle = rgba(P.cream, .75 * wu); ctx.beginPath(); ctx.ellipse(wx, wy, 26, 8, -.3, 0, 7); ctx.fill(); lab(ctx, 'UNIDENTIFIED WRECK', wx + 20, wy - 30, wu, { size: 16, col: P.cream });
        const mx = lerp(rx, wx - 30, slide), my = lerp(ry, wy + 12, slide); halo(ctx, mx, my, 70, .5 * wu, CYAN.deep, CYAN.body); ctx.strokeStyle = rgba(CYAN.core, wu); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(mx, my, 16 + 3 * Math.sin(t * 4), 0, 7); ctx.stroke();
        ctx.strokeStyle = rgba(CYAN.body, .5 * wu); ctx.setLineDash([6, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(mx, my); ctx.stroke(); ctx.setLineDash([]); }
      const du = span(t, tUw, tUw + .6);
      if (du > 0) { big(ctx, [['18.44 km', .2]], 1290, 690, 64, du, { align: 'center' }); big(ctx, [['1.26 km', .95]], 1620, 690, 64, span(t, tUw + .4, tUw + 1), { align: 'center' });
        K.pointer(ctx, 1430, 670, 1500, 670, span(t, tUw + .2, tUw + .7), CYAN.core); caps(ctx, 'GAP TO THE WRECK · HIS README', 1455, 740, du, { size: 16, col: INK.sub, align: 'center' }); }
      void tI; void t6;
    } };

  // ================================================================ S3 HIS README
  const S3 = { id: '5.07', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tL = s.w('leading candidate'), t8 = s.r('5.08'), tC = s.w('close look'), t9 = s.r('5.09'), tM = s.w('may have found');
      K.stage(ctx, t, { glow: [960, 460, 1000, .35], col: GOLD.shade, stars: 24 });
      const k = sineIO(span(t, s.a - .4, s.b)); ctx.save(); K.zoomAt(ctx, 1 + .04 * k, 960, 470);
      K.paper(ctx, t, 300, 200, { w: 1320, size: 46, head: 'README · GITHUB.COM/BYROHAN · EXCERPTS', u: span(t, s.a - .3, s.a + .5),
        lines: ['“… the leading surveyed candidate …”', '“… requires an identifying feature', 'or a salvage record.”'], marks: [[0, tL - .2], [1, tC - .4], [2, tC + .1]], src: 'VERBATIM · READ 15 DEC 2026' });
      ctx.restore();
      K.gstamp(ctx, 'MAYBE THE VEDAMORE', 1340, 650, span(t, tM - .1, tM + .25), { size: 54, rot: -.06 });   // marker F18: never 'found'
      lab(ctx, 'NOT CONFIRMED', 1340, 740, span(t, tM + .4, tM + .9), { size: 22, col: AMBER.lit });
      void t8; void t9;
    } };

  // ================================================================ S4 HANDS: TWO ARMS, A CUBE, A MEMORY
  const CB = [560, 470, 62];
  const S4 = { id: '5.10', out: { k: 'iris', lead: .45, dur: 1.1, c: [CB[0], CB[1], 60] },
    draw(ctx, t, s) {
      const tA = s.w('robot arms'), tMe = s.w('a memory'), t11 = s.r('5.11'), tH = s.w('well over an hour'), t12 = s.r('5.12'), tRm = s.w('remembered'), tD = s.w('about a day'),
        t13 = s.r('5.13'), tMi = s.w('needs minutes'), t14 = s.r('5.14'), tN = s.w('no robot training');
      K.stage(ctx, t, { glow: [560, 460, 900, .4], col: STEEL.shade, stars: 24 });
      const xo = sineIO(span(t, tD + .5, tD + 1.1));   // the first card rises away, his reply comes in (M17: role not provable, omitted)
      if (xo < 1) { ctx.save(); ctx.globalAlpha *= 1 - xo; ctx.translate(0, -70 * xo);
        K.postCard(ctx, t, 'F19', { x: 1090, y: 170, w: 720, u: span(t, s.a - .1, s.a + .7), marks: [["its first rubik's cube turn took 83 minutes.", tH - .6, 1.2], ['solved the whole thing', tD - .6, .9]], tilt: .01 }); ctx.restore(); }
      K.postCard(ctx, t, 'F19b', { x: 1090, y: 170, w: 720, u: span(t, tD + .6, tD + 1.3), marks: [['$597 in api calls.', tD + 1.2, .7], ['of the 25 hours, 13 was the model thinking and 7 was motors cooling.', tD + 1.8, 1.3]], tilt: -.008 });
      const au = span(t, tA - .6, tA + .4), e = expoOut(au);
      ctx.save(); ctx.globalAlpha *= clamp(au * 2);
      steelArm(ctx, lerp(-100, 180, e), 760, CB[0] - 150, CB[1] + 30, -1, t); steelArm(ctx, lerp(1220, 940, e), 760, CB[0] + 150, CB[1] + 30, 1, t + 1);
      ctx.restore();
      const turn = t > t11 ? .2 * Math.sin(Math.min(t - t11, 3) * .6) : 0;
      cube(ctx, CB[0], CB[1] + 130, CB[2], t, span(t, tRm, tD + .5), { rot: turn });
      // the memory: a cyan stack of cards that fills
      const mu = span(t, tMe - .4, tMe + .3);
      if (mu > 0) { const n = 2 + Math.floor(6 * span(t, tRm - .5, tD + .5)); for (let i = 0; i < n; i++) { ctx.fillStyle = rgba(i === n - 1 ? CYAN.core : CYAN.body, mu * (.35 + .08 * i)); ctx.beginPath(); ctx.roundRect(470, 190 - i * 10, 180, 22, 6); ctx.fill(); }
        lab(ctx, 'A MEMORY', 560, 250, mu, { size: 20, col: CYAN.core }); }
      // 83 MIN · ~25 HOURS · MINUTES
      const X = 1450;
      lab(ctx, 'THE FIRST TURN', X, 560, span(t, t11 - .2, t11 + .3) * (1 - span(t, t12 - .3, t12)), { size: 20, col: P.cream });
      big(ctx, [['83 min', .95]], X, 650, 90, span(t, tH - .4, tH + .3) * (1 - span(t, t12 - .3, t12)), { align: 'center' });
      const bu = span(t, t12 - .2, t12 + .5);
      if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu;
        caps(ctx, 'THE WHOLE CUBE', 1110, 570, 1, { size: 18, col: P.cream });
        ctx.fillStyle = rgba(CYAN.body, .9); ctx.fillRect(1110, 590, 680 * sineIO(span(t, t12, tD + .4)), 30);
        T(ctx, '25 HOURS · HIS REPLY ON X', 1110, 650, { size: 20, weight: 600, col: CYAN.core, spacing: .12, a: span(t, tD - .2, tD + .4) });
        const hu = span(t, tMi - .5, tMi + .2);
        caps(ctx, 'A PERSON WHO KNOWS HOW', 1110, 712, hu, { size: 18, col: P.cream });
        ctx.fillStyle = rgba(AMBER.lit, .95 * hu); ctx.fillRect(1110, 730, 22 * sineIO(hu), 30);
        T(ctx, 'MINUTES', 1146, 754, { size: 20, weight: 600, col: AMBER.lit, spacing: .12, a: hu });
        ctx.restore(); }
      K.chip(ctx, 'HE SAYS: NO ROBOT TRAINING', 1450, 820, span(t, tN - .4, tN + .2), { col: AMBER, size: 20 });
      void t13; void t14;
    } };

  return [S1, S2, S3, S4];
}
