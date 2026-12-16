// c01 · THE HOOK (LEAD, the quality bar) · rows H.01-H.27 · 0:00-1:02 · two continuous takes, no cut inside:
// S1 H.01-H.05 the hill under the stars = thumbnail A (frame 0 IS the thumbnail: PURPOSE IN 2050 → SPIRITUALITY IN 2050); the camera flies
//    over the hill into the town of 2050 at first light (the big calm disc, the helpers at work, the sun, TIME) → portal through one warm window
// S3 H.06-H.27 the room: THE SUNDAY TABLE (the spoon, "Why are we here?", you stop, the urgent things, the family A.I. listens, from you or
//    from the machine) → the push into the disc: the room goes dark, it reads everything, one second, gently, confidently → the pull back: she
//    turns away, the rewind, the library fan, no answer of its own, its attention turns to you, the golden question floats into your open
//    hands → portal into that bubble (c02 / 2.01 starts INSIDE it).
import * as K from '../lib/f101_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, dust, caps, big, T, maskLine, view, viewPt,
  GOLD, CYAN, STEEL, INK, PAPER, QG, MORN, bubble, familyAI, sundayTable, town, sky, hill, seatedBack, machine, discHead } = K;

import { bez, kf, scr, caption, fadeOut, CREAM, PAPERB, INKB, STEELC, STEELD, icon, openBook, answerBubble } from '../lib/f101_lead.mjs';

// ----------------------------------------------------------------------------------------------- S1 · ONE TAKE: the hill (thumbnail A) → the town at first light → the terrace, TIME → the warm window
function titleType(ctx, t, s) {
  const tS = s.w('spirituality'), tIf = s.w('if we get'), out = fadeOut(t, s.r('H.03') - .9, .45); if (out <= 0) return;
  ctx.save(); ctx.globalAlpha *= out;
  const X = 104, size = 168, sz2 = 126, Y1 = 248, Y2 = Y1 + 172;
  const uP = 1 - span(t, tS - .06, tS + .32), uS = span(t, tS, tS + .55);
  if (uP > 0) maskLine(ctx, [['PURPOSE', 0]], X, Y1, size, uP, { serif: false, weight: 600, col: '#fff3dc' });
  if (uS > 0) maskLine(ctx, [['SPIRITUALITY', 0]], X, Y1, sz2, uS, { serif: false, weight: 600, col: '#fff3dc' });
  maskLine(ctx, [['IN 2050', 0]], X, Y2, size, 1, { serif: false, weight: 600, col: '#f6c552' });
  const uI = span(t, tIf - .1, tIf + .55);
  if (uI > 0) big(ctx, [['If we get A.I. ', 0], ['right.', .95]], X + 4, Y2 + 112, 82, uI);
  ctx.restore();
}
const WIN2 = [1276, 594, 208, 117];   // the one warm window (16:9) we push through into the Sunday table (screen space)
function farHills(ctx, y, col, amp, seed) { const r = prng(seed); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-200, H); ctx.lineTo(-200, y); let x = -200; while (x < W + 200) { const w = 220 + r() * 260, hh = amp * (.4 + r() * .6); ctx.quadraticCurveTo(x + w / 2, y - hh * 2, x + w, y); x += w; } ctx.lineTo(W + 200, H); ctx.closePath(); ctx.fill(); }
function s1state(t, s) {
  const r = (id) => s.r(id), t2 = r('H.02'), t3 = r('H.03'), t4 = r('H.04'), t5 = r('H.05'), t6 = r('H.06');
  const push = sineIO(span(t, t2 + .15, t3 + 1.9)), tilt = sineIO(span(t, t4 - .45, t4 + 1.2));
  const cam = { z: 1 + .018 * sineIO(span(t, 0, 3.4)) + .82 * push + .05 * span(t, t5, t6 + .5), fx: 1150, fy: 720, x: 0, y: 170 * tilt };
  const dawn = .8 * sineIO(span(t, t3 - .3, t5 + 1.5)), oy = (1 - expoOut(span(t, t4 - .35, t4 + 1.05))) * 500, nk = 1 + .07 * sineIO(span(t, t5 - .5, t6 + .5));
  return { cam, dawn, oy, nk };
}
const NC = [1180, 700];   // the near plane's zoom centre
function s1win(t, s) { const { oy, nk } = s1state(t, s), f = (x, y) => [NC[0] + (x - NC[0]) * nk, NC[1] + (y + oy - NC[1]) * nk], p = f(WIN2[0], WIN2[1]), q = f(WIN2[0] + WIN2[2], WIN2[1] + WIN2[3]); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; }
function nearPlane(ctx, t, s, dawn, oy, nk) {
  const r = (id) => s.r(id), tW = r('H.04'), t5 = r('H.05');
  ctx.save(); ctx.translate(NC[0], NC[1]); ctx.scale(nk, nk); ctx.translate(-NC[0], -NC[1] + oy);
  ctx.fillStyle = K.lin(ctx, 0, 770, 0, H, [[0, mixHex('#1a2766', '#3a4a8e', dawn * .5)], [1, '#0a1236']]); ctx.fillRect(-W, 770, W * 3, H);
  ctx.fillStyle = rgba('#ffd98a', .25 * dawn); ctx.fillRect(-W, 770, W * 3, 2);
  // the house with the warm window (somebody is having breakfast in there)
  ctx.fillStyle = mixHex('#1b2864', '#34448c', dawn * .5); ctx.fillRect(1170, 520, 430, 270); ctx.fillStyle = '#121c4e'; ctx.beginPath(); ctx.moveTo(1144, 524); ctx.lineTo(1385, 392); ctx.lineTo(1626, 524); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#ffd98a', .35 * dawn); ctx.beginPath(); ctx.moveTo(1385, 392); ctx.lineTo(1626, 524); ctx.lineTo(1610, 524); ctx.lineTo(1385, 402); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#121c4e'; ctx.fillRect(1510, 410, 30, 70);
  const [wx, wy, ww, wh] = WIN2; halo(ctx, wx + ww / 2, wy + wh / 2, 260, .5 + .08 * Math.sin(t * 1.3), '#ffc46a', '#fff1c8');
  ctx.fillStyle = K.lin(ctx, 0, wy, 0, wy + wh, [[0, '#fff1c4'], [1, '#f6c46e']]); ctx.fillRect(wx, wy, ww, wh);
  ctx.fillStyle = rgba('#b0741e', .35); ctx.fillRect(wx + 18, wy + wh - 34, ww - 36, 8);
  ctx.strokeStyle = '#121c4e'; ctx.lineWidth = 7; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
  ctx.fillStyle = '#0e1640'; ctx.fillRect(1218, 660, 46, 130); ctx.fillStyle = rgba('#ffc46a', .5); ctx.fillRect(1260, 666, 3, 118);
  // the helpers at work: a field, a crate, a broom (they finish and fade on H.05)
  const ha = fadeOut(t, t5 + .5, .8); if (ha > 0) { ctx.save(); ctx.globalAlpha *= ha;
    ctx.fillStyle = '#141a46'; ctx.beginPath(); ctx.ellipse(250, 812, 230, 36, 0, 0, 7); ctx.fill();
    const grow = .55 + .45 * span(t, tW, tW + 2.5);
    for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) { const sx = 82 + i * 40 + row * 10, sy = 794 + row * 17, hh = (15 + (i % 3) * 3) * grow; ctx.strokeStyle = mixHex('#5fae9a', '#9fd8b4', dawn * .5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx - 5, sy - hh * .6, sx - 8, sy - hh); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 5, sy - hh * .6, sx + 8, sy - hh); ctx.stroke(); }
    discHead(ctx, 470, 846, 150, t, { dir: -1, beam: { to: [330, 786], u: span(t, tW + .3, tW + 1.1) } });
    const cx = lerp(600, 830, span(t, tW, t5 + .7)); discHead(ctx, cx, 848 - Math.abs(Math.sin(t * 6)) * 3, 154, t, { dir: 1, carry: 1 });
    const sw = Math.sin(t * 4.2) * .22, bx = 1040; discHead(ctx, bx, 848, 146, t, { dir: -1 });
    const bt = [bx - 18 - Math.sin(.5 + sw) * 88, 848 - 82 + Math.cos(.5 + sw) * 82];
    ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx - 18, 848 - 82); ctx.lineTo(bt[0], bt[1]); ctx.stroke();
    ctx.fillStyle = '#c9a45a'; ctx.save(); ctx.translate(bt[0], bt[1]); ctx.rotate(-.5 - sw); ctx.fillRect(-18, -2, 36, 11); ctx.restore();
    ctx.restore(); }
  ctx.restore();
}
const S1 = {
  id: 'H.01',
  out: { k: 'portal', lead: .42, dur: 1.1, ease: sineIO, win: (t, s) => s1win(t, s) },
  draw(ctx, t, s) {
    const { cam, dawn, oy, nk } = s1state(t, s), r = (id) => s.r(id), t2 = r('H.02'), t3 = r('H.03'), t5 = r('H.05'), RY = 760;
    view(ctx, cam, .12, () => sky(ctx, t, { stars: .6, dawn, hor: RY, glow: .35 * (1 - dawn) + .1 }));
    if (dawn > 0) {
      const sunY = lerp(800, 652, sineIO(span(t, t5 - .4, t5 + 1.9)));
      view(ctx, cam, .2, () => { halo(ctx, 760, sunY, 440, .55 * dawn, '#ffd27a', '#fff6d8'); ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.arc(760, sunY, 40, 0, 7); ctx.fill(); });
      view(ctx, cam, .28, () => { ctx.save(); ctx.globalAlpha *= clamp(dawn * 1.6); farHills(ctx, RY - 40, mixHex('#22337a', '#7d86c0', dawn * .7), 30, 7); farHills(ctx, RY - 12, mixHex('#1a2a6a', '#5d6aa8', dawn * .7), 22, 12); ctx.restore(); });
    }
    const ma = span(t, t3 + .1, t3 + 1.5);   // THE MACHINE like a second moon: calm, high, rings breathing
    if (ma > 0) view(ctx, cam, .22, () => { halo(ctx, 1470, 330, 260, .3 * ma, CYAN.body, CYAN.core); machine(ctx, 1470, 330, 58, t, { think: .2, a: ma }); });
    view(ctx, cam, .45, () => {
      town(ctx, t, { y: RY, lit: 1 - .4 * dawn, dawn: dawn * .85, seed: 11, valley: 1150 });
      const pa = span(t, t3 + .5, t3 + 1.6) * fadeOut(t, t5 + .6, .9), rr = prng(9);   // small cyan points glide through the streets
      if (pa > 0) for (let i = 0; i < 18; i++) {
        const lane = i % 3, y = [RY - 8, RY + 54, RY + 150][lane], v = (50 + rr() * 90) * (i % 2 ? 1 : -1), x0 = rr() * (W + 200), x = ((x0 + v * t) % (W + 200) + (W + 200)) % (W + 200) - 100;
        ctx.save(); ctx.globalAlpha *= pa; ctx.strokeStyle = rgba(CYAN.body, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.sign(v) * 26, y); ctx.stroke();
        halo(ctx, x, y, 14, .55, CYAN.body, CYAN.core); ctx.fillStyle = CYAN.core; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); ctx.restore();
      }
    });
    view(ctx, cam, .3, () => bubble(ctx, 1190, 430 - 620 * expoIn(span(t, t2 + .3, t3 + .4)), 190, t, { u: 1 }));
    view(ctx, { ...cam, y: 0 }, 1.3, () => {   // the hill passes under the camera (the tilt of H.04 must not bring it back)
      hill(ctx, t, { rim: 1 });
      seatedBack(ctx, K.HILL.you[0], K.HILL.you[1], K.HILL.you[2], t, { hair: 'short', look: .45, turn: .15, rim: 1 });
      seatedBack(ctx, K.HILL.girl[0], K.HILL.girl[1], K.HILL.girl[2], t, { hair: 'long', look: .45, turn: -.1, rim: 1 });
    });
    if (oy < 500) nearPlane(ctx, t, s, dawn, oy, nk);
    const tT = s.w('time'), uT = span(t, tT - .3, tT + .45);   // TIME settles over the town
    if (uT > 0) { ctx.save(); ctx.globalAlpha *= fadeOut(t, s.r('H.06') - .5, .3); big(ctx, [['time.', .75]], 740, 470, 230, uT, { align: 'center' }); ctx.restore(); }
    titleType(ctx, t, s);
  },
};

// ----------------------------------------------------------------------------------------------- S3 · ONE TAKE IN THE ROOM (H.06-H.27)
// A the Sunday table, the spoon, the question, you stop, the urgent things, the A.I. listens · B from you or from the machine · C the push
// into the disc: the room goes dark, it reads everything, one second, gently, confidently · D the pull back: she turns away, the rewind,
// the library fan, no answer of its own, its attention turns to you, the golden question floats into your hands → portal into it (2.01).
const DISC = [K.ST.ai[0], K.ST.ai[1]];   // the family A.I. on the shelf (wall plane, depth .7)
const HANDS = [652, 524];                // your open hands (youArms 'open'), people plane .95
const AB = [560, 330];                   // the machine's answer, left of the big disc (screen space, phase C)
function s3cam(t, s) {
  const r = (id) => s.r(id), tm = s.w('machine');
  return kf(t, [[s.a - .5, { x: -30, y: 0, z: 1.07, fx: 960, fy: 540 }], [r('H.07'), { x: -40, z: 1.0 }], [r('H.08') - .1, { x: 50, z: 1.02 }],
    [r('H.08') + 1.9, { x: 0, z: 1.55, fx: 800, fy: 600 }], [r('H.10') - .2, { x: -20, y: -10, z: 1.12, fx: 760, fy: 520 }], [r('H.11') - .3, { x: -60, z: 1.18, fx: 620, fy: 500 }],
    [r('H.12') - .2, { x: -40, z: 1.12, fx: 640 }], [r('H.13') - .2, { x: 40, y: 0, z: 1.0, fx: 960, fy: 520 }], [tm, { x: 40, z: 1.0 }],
    [r('H.16') + .25, { x: 511, y: -112, z: 1.8, fx: 1500, fy: 362 }], [r('H.22') - .1, { x: 522, y: -116, z: 1.84 }],
    [r('H.22') + 1.7, { x: 110, y: 0, z: 1.04, fx: 960, fy: 520 }], [r('H.23') + .8, { x: 40, z: 1.0 }], [r('H.24') + .2, { x: 0, z: 1.0 }],
    [r('H.26'), { x: -10, z: 1.02 }], [r('H.27'), { x: -30, z: 1.0, fx: 760, fy: 500 }], [r('H.27') + 2.4, { x: -40, z: 1.3, fx: 640, fy: 470 }], [r('H.27') + 4, { x: -44, z: 1.4 }]]);
}
function s3ai(t, s) {
  const r = (id) => s.r(id), tm = s.w('machine'), t22 = r('H.22'), t26 = r('H.26');
  const wake = span(t, r('H.12') + .1, r('H.12') + .9), listen = span(t, s.w('listening') - .2, s.w('listening') + .4) * fadeOut(t, r('H.13') + .6, .6);
  const grow = sineIO(span(t, tm, r('H.16') + .25)) * (1 - sineIO(span(t, t22 - .1, t22 + 1.5)));
  const fill = span(t, r('H.18'), r('H.18') + 2.2) * (1 - span(t, t22, t22 + 1));
  const turn = (1 - grow) * lerp(wake, .6 + .3 * span(t, t26, t26 + .8), span(t, t22, t22 + 1.5));
  return { r: lerp(34, 100, grow), grow, fill, look: -3.04, turn, listen, think: .25 + .35 * wake + .4 * fill };
}
function s6bubble(t, s) {   // H.27: the golden question out of the disc into your open hands; [x, y, r] in shot screen space or null
  const p = sineIO(span(t, s.w('hands') - .35, s.w('hands') + 1.15)); if (t < s.w('hands') - .45) return null;
  const cam = s3cam(t, s), d0 = scr(cam, .7, DISC[0], DISC[1]), d1 = scr(cam, .95, HANDS[0], HANDS[1] - 70);
  const q = bez([d0[0], d0[1]], [lerp(d0[0], d1[0], .5), Math.min(d0[1], d1[1]) - 260 * cam.z], [d1[0], d1[1]], p);
  return [q[0], q[1] + Math.sin(t * 1.6) * 4 * span(p, .9, 1), lerp(14, 66, p) * lerp(d0[2], d1[2], p)];
}
function s6win(t, s) { const b = s6bubble(t, s) || [W / 2, H / 2, 60]; const w = b[2] * 2.05, h = w * 9 / 16; return [b[0] - w / 2, b[1] - h / 2 + b[2] * .05, w, h]; }
export const C01_BUBBLE = s6win;   // documented seam: H.27 → 2.01 pushes into this rect (the gold bubble in your hands)
const STREAMS = [
  { row: 'H.16', kinds: ['scroll', 'codex', 'palm', 'fold'], n: 18, size: [96, 128] },
  { row: 'H.17', kinds: ['bust', 'page', 'bust', 'page'], n: 16, size: [84, 112] },
  { row: 'H.18', kinds: ['line', 'slip', 'line', 'line'], n: 70, size: [30, 52] },
];
const FAN = ['CHRISTIAN', 'JEWISH', 'MUSLIM', 'HINDU', 'BUDDHIST', 'UBUNTU', 'SECULAR'];
function fanPos(i) { const th = -Math.PI + (i + .5) * Math.PI / 7; return [960 + 390 * Math.cos(th), 610 + 390 * .78 * Math.sin(th)]; }
const S3 = {
  id: 'H.06',
  out: { k: 'portal', lead: .5, dur: 1.15, ease: sineIO, win: (t, s) => s6win(t, s), radius: 40 },
  draw(ctx, t, s) {
    const r = (id) => s.r(id), cam = s3cam(t, s), ai = s3ai(t, s);
    const tSp = 18.14 + (s.w('spoon') - 17.61), tWhy = s.w('why are'), t13 = r('H.13'), t14 = r('H.14'), t15 = r('H.15'), t16 = r('H.16');
    const t19 = r('H.19'), tSec = s.w('second'), t20 = r('H.20'), t21 = r('H.21'), t22 = r('H.22'), t23 = r('H.23'), t24 = r('H.24'), t25 = r('H.25'), t26 = r('H.26'), t27 = r('H.27');
    // phase D state
    const rw = span(t, t23 + .05, t23 + .75), turnAway = sineIO(span(t, t22 + .9, t22 + 2.0)) * (1 - sineIO(rw)), watch = sineIO(span(t, t27 + .2, t27 + 1.1));
    const fanIn = span(t, t24 + .1, t24 + 1.6), fold = span(t, t26 + .05, t26 + 1.0), beamT = sineIO(span(t, s.w('turns to') - .1, s.w('turns to') + .8));
    const dimA = .45 * span(t, tWhy - .1, tWhy + .9) + .27 * span(t, t13, t13 + 1.0), dimD = .22 + .33 * span(t, t24, t24 + .8) * (1 - .5 * fold) - .15 * span(t, t27, t27 + 1.2);
    const dim = lerp(dimA, dimD, span(t, t22 - .2, t22 + 1.2)), dk = span(t, t16 - .7, t16 + .3) * (1 - span(t, t22 - .1, t22 + 1.1));
    const youTurn = .85 * span(t, s.w('open your') - .05, s.w('open your') + .55), ha = span(t, t27, t27 + .9);
    const res = sundayTable(ctx, t, { cam, light: 1, spoon: sineIO(span(t, tSp - .55, tSp)), girlTurn: lerp(lerp(-.8, .92, turnAway), -1, watch), girlLook: .12 + .2 * span(t, tWhy - .3, tWhy + .3) * (1 - span(t, t22, t22 + 1)),
      youTurn, youDim: .8 * turnAway, breath: span(t, s.w('mouth') - .1, s.w('stop') + .3),
      youArms: t > t27 ? { armR: [lerp(.6, 1.25, ha), lerp(1.4, 2.05, ha)], armL: [lerp(-.1, 1.05, ha), lerp(.5, 1.95, ha)] } : 'rest',
      ai: { r: ai.r, look: t < t26 ? ai.look : lerp(-3.0, -3.1, beamT), turn: ai.turn, listen: ai.listen, think: ai.think }, dim });
    const dsc = scr(cam, .7, DISC[0], DISC[1]), Rs = ai.r * dsc[2];
    // ---- A: the clink ring on the spoon's touch (SFX ±2 frames)
    const ck = span(t, tSp, tSp + .7); if (ck > 0 && ck < 1) view(ctx, cam, 1, () => { const [bx, by] = res.bowl; ctx.strokeStyle = rgba('#fff1c8', .8 * (1 - ck)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(bx + 40, by + 6, 20 + 110 * expoOut(ck), 6 + 30 * expoOut(ck), 0, 0, 7); ctx.stroke(); });
    caption(ctx, 'The whole day is yours.', 960, 808, span(t, s.w('whole day') - .1, s.w('whole day') + .5) * fadeOut(t, r('H.08') + .6), { size: 48 });
    // the urgent things of a life rise around you and drift away behind you
    const t11 = r('H.11'), kinds = ['briefcase', 'bell', 'phone', 'calendar', 'bill'];
    view(ctx, cam, .95, () => kinds.forEach((kd, i) => {
      const t0 = t11 + .05 + i * .34, p = span(t, t0, t0 + 2.7); if (p <= 0 || p >= 1) return;
      const e = sineIO(p), sx = 470 + (i - 2) * 60, x = lerp(sx, sx - 250 - i * 34, e), y = lerp(500 + (i % 2) * 36, 150 + i * 30, e);
      icon(ctx, kd, x, y, lerp(84, 112, e), { a: span(p, 0, .1) * (1 - span(p, .64, 1)), rot: drift(t, .12, i * 2) + (i - 2) * .08 });
    }));
    caption(ctx, 'Always more urgent.', 560, 808, span(t, s.w('urgent') - .15, s.w('urgent') + .4) * fadeOut(t, r('H.12') + .1), { size: 48, col: STEEL.lit });
    // THE QUESTION: the gold bubble rises out of her and opens (gone once the machine has answered her)
    const ub = span(t, tWhy - .12, tWhy + .55) * fadeOut(t, t16 + .6, .6); let bpos = null;
    if (ub > 0) {
      const lift = sineIO(span(t, tWhy - .12, tWhy + .75)), mid = sineIO(span(t, t13, t13 + 1.3));
      const p = bez([800, 470], [812, 330], [900, 300], lift), sp = scr(cam, .95, lerp(p[0], 1000, mid), lerp(p[1], 262, mid)), rr = lerp(40, 122, lift) * sp[2];
      bpos = [sp[0], sp[1], rr];
      bubble(ctx, sp[0], sp[1], rr, t, { u: span(t, tWhy - .12, tWhy + .55), a: fadeOut(t, t16 + .6, .6), lines: ['Why are', 'we here?'], glow: 1.05 + .2 * span(t, t13, t13 + 1), seed: 2, tail: 2.1 });
    }
    // ---- B: the bubble between two sides; an answer line grows from you (warm) and from the machine (cyan)
    const two = span(t, t13 - .1, t13 + .8) * fadeOut(t, t16 + .1, .5);
    if (two > 0 && bpos) {
      const you = scr(cam, .95, 512, 455), warm = .45 + .55 * span(t, t14 - .1, t14 + .35), cold = .45 + .55 * span(t, t15 - .1, t15 + .35);
      const gW = span(t, t13 + .2, t13 + 1.6) * .42 + .3 * span(t, t14, t14 + .6), gC = span(t, t13 + .2, t13 + 1.6) * .42 + .3 * span(t, t15, t15 + .6);
      halo(ctx, you[0], you[1] + 60, 330 * you[2], two * .32 * warm, '#ffcf7a', '#fff1c8');
      halo(ctx, dsc[0], dsc[1], 300 * dsc[2], two * .32 * cold, CYAN.body, CYAN.core);
      const line = (p0, col, g, k) => { if (g <= 0) return; const q = [lerp(p0[0], bpos[0], g), lerp(p0[1], bpos[1] + bpos[2] * .4, g)]; ctx.save(); ctx.globalAlpha *= two; ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .25 * k); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.strokeStyle = rgba(col, .85 * k); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.fillStyle = rgba(col, k); ctx.beginPath(); ctx.arc(q[0], q[1], 4, 0, 7); ctx.fill(); ctx.restore(); };
      line([you[0] + 40 * you[2], you[1] - 10], '#ffd98a', gW, warm); line([dsc[0] - 30 * dsc[2], dsc[1]], CYAN.body, gC, cold);
      view(ctx, cam, .7, () => familyAI(ctx, DISC[0], DISC[1], ai.r, t, { stand: true, look: ai.look, turn: ai.turn, think: ai.think, a: two * (.5 + .5 * cold) * (1 - dk) }));
      caption(ctx, 'From you.', you[0], 808, span(t, t14 - .05, t14 + .45) * fadeOut(t, s.w('machine') + .3), { size: 52, warm: .7 });
      caption(ctx, 'Or from the machine.', Math.min(1500, dsc[0]), 808, span(t, t15 - .05, t15 + .5) * fadeOut(t, t16 - .15, .3), { size: 52, col: '#c8f3ff' });
    }
    // ---- C: the room goes dark around the machine; it reads everything; it could answer in a second
    if (dk > 0) {
      ctx.fillStyle = rgba(P.night0, .88 * dk); ctx.fillRect(-W, -H, W * 3, H * 3);
      halo(ctx, dsc[0], dsc[1], Rs * 2.7, (.2 + .3 * ai.fill) * dk, CYAN.body, CYAN.core);
      ctx.save(); ctx.globalAlpha *= dk;
      STREAMS.forEach((st, si) => {   // the streams fly in from the right and vanish into the disc
        const t0 = r(st.row) - .25, t1 = (si < 2 ? r(STREAMS[si + 1].row) : t19) - 1.1, rr = prng(40 + si);
        for (let i = 0; i < st.n; i++) {
          const ts = lerp(t0 - .6, t1, i / st.n) + rr() * .15, p = span(t, ts, ts + 1.9), y0 = 110 + rr() * 660, kd = st.kinds[i % st.kinds.length], sz = lerp(st.size[0], st.size[1], rr()), rot0 = (rr() - .5) * .8, cx = rr();
          if (p <= 0 || p >= 1) continue;
          const e = .45 * p + .55 * expoIn(p), q = bez([W + 70, y0], [1500 - cx * 160, y0 * .6 + 190], [dsc[0] + 30, dsc[1]], e);
          icon(ctx, kd, q[0], q[1], sz * lerp(1, .18, expoIn(p)), { a: span(p, 0, .06) * (1 - span(p, .82, 1)), rot: rot0 * (1 - e) + drift(t, .1, i), seed: i });
        }
      });
      ctx.restore();
      view(ctx, cam, .7, () => familyAI(ctx, DISC[0], DISC[1], ai.r, t, { stand: false, look: ai.look, turn: 0, think: ai.think, a: dk }));
      if (ai.fill > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, dsc[0], dsc[1], Rs, [[0, rgba('#ffffff', .35 * ai.fill * dk)], [.7, rgba(CYAN.body, .18 * ai.fill * dk)], [1, rgba(CYAN.body, 0)]]); ctx.beginPath(); ctx.arc(dsc[0], dsc[1], Rs, 0, 7); ctx.fill(); ctx.restore(); }
      const lineL = (segs, x, y, size, u, out) => { if (u > 0 && out > 0) { ctx.save(); ctx.globalAlpha *= out * dk; big(ctx, segs, x, y, size, u); ctx.restore(); } };
      const X = 150;
      lineL([['Every ', 0], ['scripture.', .6]], X, 500, 76, span(t, s.w('every') - .1, s.w('every') + .45), fadeOut(t, r('H.17') - .2, .3));
      lineL([['Every ', 0], ['philosopher.', .6]], X, 500, 76, span(t, r('H.17') - .05, r('H.17') + .5), fadeOut(t, r('H.18') - .2, .3));
      lineL([['Every ', 0], ['prayer', .6]], X, 462, 76, span(t, r('H.18') - .05, r('H.18') + .5), fadeOut(t, t19 - .1, .35));
      lineL([['ever written down.', 0]], X, 546, 76, span(t, s.w('written down') - .15, s.w('written down') + .45), fadeOut(t, t19 - .1, .35));
      const pa = span(t, tSec - .05, tSec + .95), arcA = fadeOut(t, t20 + .2, .5) * dk, AR = Rs * 1.5;
      if (pa > 0 && arcA > 0) { ctx.save(); ctx.globalAlpha *= arcA; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = rgba(GOLD.base, .8 * ctx.globalAlpha); ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.arc(dsc[0], dsc[1], AR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(.9999, sineIO(pa))); ctx.stroke(); ctx.restore();   // B3: a sweep of exactly 2π from -π/2 draws nothing in @napi-rs/canvas
        caps(ctx, '1 SECOND', dsc[0], dsc[1] - AR - 26, span(t, tSec - .1, tSec + .3) * arcA, { align: 'center', size: 28, col: GOLD.lit }); }
      lineL([['Gently.', .35]], AB[0], 600, 66, span(t, t20 - .05, t20 + .45), fadeOut(t, t21 - .15, .25));
      lineL([['Confidently.', 0]], AB[0] - 70, 600, 66, span(t, t21 - .05, t21 + .45), fadeOut(t, t22 - .3, .3));
    }
    // the machine's answer: forms left of the disc (C), flies to her (D: H.22), rewinds into the disc (H.23)
    const uA = span(t, tSec + .25, tSec + 1.05), fly = sineIO(span(t, t22 + .1, t22 + 1.6)), rwP = quartIO(rw);
    if (uA > 0 && rwP < 1) {
      const g = scr(cam, .95, 900, 372), p1 = [lerp(AB[0], g[0], fly), lerp(AB[1], g[1], fly) - Math.sin(Math.PI * fly) * 60], rad1 = lerp(104, 72 * g[2], fly);
      const pos = [lerp(p1[0], dsc[0], rwP), lerp(p1[1], dsc[1], rwP)], rad = lerp(rad1, 12, rwP);
      if (uA > 0 && dk > .02 && fly === 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .35 * uA * dk); ctx.lineWidth = 2; ctx.setLineDash([4, 10]); ctx.beginPath(); ctx.moveTo(dsc[0] - Rs - 10, dsc[1] - 20); ctx.quadraticCurveTo(760, 300, AB[0] + 120, AB[1] + 30); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
      answerBubble(ctx, pos[0], pos[1], rad, t, { u: uA, soft: span(t, t20 - .05, t20 + .5) * (1 - .4 * span(t, t21, t21 + .3)) * (1 - fly), firm: span(t, t21 - .05, t21 + .5), stop: span(t, s.w('confidently') + .05, s.w('confidently') + .6), tail: .75 });
    }
    if (rw > 0 && rw < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const rr = prng(3); for (let i = 0; i < 7; i++) { const y = 120 + rr() * 640, x = ((1 - rw) * 2600 + rr() * 900) - 500; ctx.fillStyle = K.lin(ctx, x, 0, x + 520, 0, [[0, rgba('#c8f3ff', 0)], [.6, rgba('#c8f3ff', .18 * Math.sin(Math.PI * rw))], [1, rgba('#c8f3ff', 0)]]); ctx.fillRect(x, y, 520, 3); } ctx.restore(); }
    // ---- D: the future that went right: a library, no answer of its own; its attention turns to you
    const ft = span(t, s.w('future') - .25, s.w('future') + .35) * fadeOut(t, t24 + .3, .4);
    if (ft > 0) big(ctx, [['The future that went ', .55], ['right.', 1]], 960, 214, 72, ft, { align: 'center' });
    if (fanIn > 0 && fold < 1) {
      FAN.forEach((name, i) => {
        const pin = expoOut(span(t, t24 + .15 + i * .13, t24 + 1.15 + i * .13)), pout = sineIO(span(t, t26 + .05 + (6 - i) * .06, t26 + .75 + (6 - i) * .06)), p = pin * (1 - pout); if (p <= .001) return;
        const [fx, fy] = fanPos(i), sp = scr(cam, .95, fx, fy), q = bez([dsc[0], dsc[1]], [lerp(dsc[0], sp[0], .4), sp[1] - 120], [sp[0], sp[1]], p);
        openBook(ctx, q[0], q[1], 120 * lerp(.25, 1, p) * sp[2], 80 * lerp(.25, 1, p) * sp[2], t, { a: span(p, 0, .15), rot: drift(t, .03, i * 3) });
        caps(ctx, name, q[0], q[1] + 64 * sp[2], span(p, .75, 1) * (1 - span(t, t26, t26 + .3)), { align: 'center', size: 18, col: P.cream, spacing: .14 });
      });
      const bl = span(t, t25 - .05, t25 + .5) * (1 - span(t, t26, t26 + .5)), c = scr(cam, .95, 960, 478);
      if (bl > 0) openBook(ctx, c[0], c[1], 176 * c[2], 122 * c[2], t, { blank: true, a: bl });
      caption(ctx, 'In every tradition on Earth.', 960, 808, span(t, s.w('tradition') - .2, s.w('tradition') + .3) * fadeOut(t, t25 - .15, .3), { size: 50 });
      caption(ctx, 'No answer of its own.', 960, 808, span(t, s.w('no answer') - .1, s.w('no answer') + .4) * fadeOut(t, t26 + .2, .4), { size: 50, segs: [['No answer of its ', 0], ['own.', .6]] });
    }
    const cone = span(t, t26 - .1, t26 + .4) * fadeOut(t, t27 + 1.4, .8);
    if (cone > 0) {
      const tgt = scr(cam, .95, lerp(800, 520, beamT), lerp(470, 430, beamT)), ang = Math.atan2(tgt[1] - dsc[1], tgt[0] - dsc[0]), len = Math.hypot(tgt[0] - dsc[0], tgt[1] - dsc[1]);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(dsc[0], dsc[1]); ctx.rotate(ang);
      ctx.fillStyle = K.lin(ctx, 0, 0, len, 0, [[0, rgba(CYAN.body, .22 * cone)], [.85, rgba(CYAN.body, .1 * cone)], [1, rgba(CYAN.body, 0)]]);
      ctx.beginPath(); ctx.moveTo(20, -10); ctx.lineTo(len, -90); ctx.lineTo(len, 90); ctx.lineTo(20, 10); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    // H.27 THE KEY IMAGE: the golden question floats out of the disc into your open yellow hands; she watches you
    const b = s6bubble(t, s);
    if (b) {
      if (t > t27) { const hy = scr(cam, .95, HANDS[0], HANDS[1]); halo(ctx, hy[0], hy[1] - 40, 300 * hy[2], .3 * span(t, s.w('hands') + .6, s.w('hands') + 1.4), '#ffcf7a', '#fff6d6'); }
      bubble(ctx, b[0], b[1], b[2], t, { u: span(t, s.w('hands') - .45, s.w('hands') + .2), glow: 1.15, seed: 6, tail: 2.25, streak: false });
    }
  },
};
export default async function c01(Tm, R) { return [S1, S3]; }
