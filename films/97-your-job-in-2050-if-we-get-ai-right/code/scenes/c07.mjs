// Film 97 · c07 CHAPTER 4 · NO TO A JOB YOU'D RATHER LEAVE (4.01–4.12, builder B2). Five shots, four carriers, ends on mid-roll 3.
// S1 '4.01' THE TIMESHEET (c06's last picture goes on): 4.01 a light runs down the three filled lines · 4.02 each line names itself:
//    SHORTER WEEKS · SOFTER FALLS · A SAY OVER A.I. · 4.03 a bracket: BETTER WORK · 4.04 the HOURS box stays empty: NOT A CHOICE YET
//                                                                        carrier: the job opens out of the empty HOURS box (revealFn) →
// S2 '4.05' TODAY: a job you'd rather leave (a cold screen, a cold lamp); the RENT receipt stands on the edge, held by ONE string from the
//    WAGE slip (WAGE ALONE) · you step back from the desk, the screen dies, the slip goes dark, the string goes slack · 4.06 the receipt tips
//    over the edge and falls, never you: IT'S A FALL                    carrier: the chapter card grows out of the clock's line 4 (lineOutFn) →
// S3 '4.07' CHAPTER CARD NO 4 OF 4 (cream; sign: a figure on a plank)    carrier: the band slides off you, drops and flattens into the floor (liftFn) →
// S4 '4.07' THE FLOOR lands at the edge: AN INCOME NOT TIED TO YOUR WAGE ALONE · 4.08 ENOUGH TO LIVE ON · FOR EVERYONE; the A.I. GAINS disc
//    arrives, its stream runs into the floor; HOW TO PAY FOR IT → NEXT FILM (a principle, no amounts) · 4.09 you walk out onto the floor, it
//    gives and holds; you raise a hand: No                carrier: the night opens out of your No's light; it flies into line 4 (flyFn) →
// S5 '4.10' line 4 fills cream · 4.11 LEITBILD 3: the camera pulls back, the sheet is the sun over the night town again, all four lines lit,
//    the halls and your window light up: HOURS: YOUR CHOICE (pale: a scenario) · 4.12 the push into the box: CHOICE gets its ?, the night
//    closes round it: WHAT GIVES A LIFE ITS WORTH? · last frame: the box exactly on K.SEAM.mr3     HARD CUT (MR 3, form rhyme) → c08
import * as K from '../lib/f97_kit.mjs';
import * as B from '../lib/f97_b2.mjs';
const { W, H, P, rgba, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, drift, big, caps, T, halo, rad, SHEET, CH, WORLD, INK } = K;
const C4 = CH[4];

// ---------------------------------------------------------------- S1 4.01–4.04: the timesheet (the same picture as c06's last shot)
const TAGX = (g) => g.x0 + g.w + 34;
function overS1(ctx, t, s, g) {   // drawn inside the sheet's camera (sheet space)
  const t3 = s.w('Three lines'), tS = [s.w('Shorter weeks'), s.w('softer falls'), s.w('a say over')], tM = s.r('4.03'), tB = s.w('better'), t4 = s.r('4.04'), tC = s.w('choice');
  const dim = 1 - .6 * smooth(span(t, t4 - .1, t4 + .5)), tx0 = TAGX(g);
  // 4.01 a light runs down the three won lines
  for (let i = 0; i < 3; i++) { const k = B.pulse(t, t3 - .05 + i * .16, .6); if (k <= 0) continue; const r = g.lines[i];
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(SHEET.halo, .3 * k); ctx.beginPath(); ctx.roundRect(r[0], r[1] + r[3] * .1, r[2], r[3] * .8, 8); ctx.fill(); ctx.restore(); }
  // 4.02 each line names itself: a leader out of its band, the short name in the line's colour
  for (let i = 0; i < 3; i++) {
    const u = span(t, tS[i] - .12, tS[i] + .45); if (u <= 0) continue; const [tx, ly, tw, lh] = g.texts[i], y = ly + lh / 2, x0 = tx + tw + g.w * .025 + 6, e = expoOut(u);
    ctx.save(); ctx.globalAlpha *= dim; ctx.strokeStyle = rgba(CH[i + 1].col, .85); ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, tx0 - 14, e), y); ctx.stroke(); ctx.restore();
    caps(ctx, CH[i + 1].short, tx0, y + 10, span(u, .25, 1), { size: 28, col: CH[i + 1].col, spacing: .2, a: dim });
  }
  // 4.03 BETTER WORK: a bracket grows round the three lines from their middle
  const ub = span(t, tM - .05, tM + .6);
  if (ub > 0) {
    const x = g.x0 - 26, y0 = g.lines[0][1] + 8, y1 = g.lines[2][1] + g.lines[2][3] - 8, ym = (y0 + y1) / 2, e = quartIO(ub), ya = lerp(ym, y0, e), yb = lerp(ym, y1, e);
    ctx.save(); ctx.globalAlpha *= .4 + .6 * dim; ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x + 14, ya); ctx.lineTo(x, ya); ctx.lineTo(x, yb); ctx.lineTo(x + 14, yb); ctx.stroke(); ctx.restore();
    caps(ctx, 'BETTER WORK', x - 22, ym + 12, span(t, tB - .2, tB + .3), { size: 34, col: P.cream, align: 'right', spacing: .22, a: .4 + .6 * dim });
  }
  // 4.04 the HOURS box stays empty: it pulses, NOT A CHOICE YET beside it
  const [bx, by, bw, bh] = g.box, u4 = span(t, t4 - .1, t4 + .45);
  if (u4 > 0) {
    const k = .5 + .5 * Math.sin((t - t4) * 4.2);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(SHEET.halo, .14 * u4 * k); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, g.w * .02); ctx.fill(); ctx.restore();
    const y = by + bh / 2, x0 = bx + bw + 6, e = expoOut(span(t, tC - .2, tC + .25));
    if (e > 0) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, tx0 - 14, e), y); ctx.stroke(); ctx.restore(); }
    caps(ctx, 'NOT A CHOICE YET', tx0, y + 11, span(t, tC - .12, tC + .35), { size: 30, col: P.cream, spacing: .2 });
  }
}
function drawS1(ctx, t, s) { B.sheet34(ctx, t, s.T, s.R, { after: (c, g) => overS1(c, t, s, g) }); }

// ---------------------------------------------------------------- S2 4.05–4.06: the rent hangs on one string; it falls (never you)
const J = B.JOB;
function tm2(s) {
  const tI = s.w("isn't");
  return { tR: s.w('rent'), tH: s.w('hangs'), tWg: s.w('wage'), tA: s.w('alone'), tLv: s.w('rather leave'), tI, step0: tI + .05, step1: tI + .85,
    off: tI + .42, slip: tI + .56, rel: tI + .7, tip: s.r('4.06') - .06, tFall: s.w('fall') };
}
function pose2(t, k) {   // the receipt: it leans on its corner, held; it tips round the corner (u1) and falls (u2)
  const [px, py] = B.RCPT.piv, u1 = span(t, k.tip, k.tip + .5), u2 = span(t, k.tip + .4, k.tip + 1.15);
  const th = B.RCPT.lean + (.014 * Math.sin(t * 1.9) + .008 * Math.sin(t * 3.3)) * (1 - u1) + .05 * smooth(span(t, k.rel, k.tip)) + 1.25 * u1 * u1 + (t > k.tip + .5 ? 5 * (t - k.tip - .5) : 0);
  return { x: px + 90 * u2, y: py + 1500 * u2 * u2, th };
}
function string2(t, k, p) {   // tied to the slip; released when the wage stops (its end drops onto the desk); dragged over the edge by the fall
  const K0 = B.JOB_KNOT, rel = span(t, k.rel, k.rel + .5), top = B.rcptTop(p);
  let from = K0, sag = 5 + 2 * Math.sin(t * 2.3);
  if (rel > 0) { from = [lerp(K0[0], 712, rel), Math.min(K0[1] + 330 * rel * rel, J.desk[1] - 3)]; sag = lerp(sag, 150, smooth(rel)); }
  const dr = K.expoIn(span(t, k.tip + .45, k.tip + 1.0)); if (dr > 0) from = [lerp(from[0], top[0] - 60, dr), lerp(from[1], top[1] - 220, dr)];
  return { from, sag, a: 1 - span(t, k.tip + 1.0, k.tip + 1.2), run: span(t, k.tH - .05, k.tH + .75) };
}
function you2(ctx, t, k) {   // at the desk, head down; looks up on "you'd rather leave"; steps back from the desk (walking backwards); looks at the string
  const st = sineIO(span(t, k.step0, k.step1)), x = lerp(822, 948, st), walking = st > 0 && st < 1;
  const look = lerp(-.22, .06, smooth(span(t, k.tLv - .25, k.tLv + .45))) + .3 * smooth(span(t, k.rel, k.rel + .6)) + .02 * Math.sin(t * .9);
  const at = 1 - smooth(span(t, k.step0 - .1, k.step0 + .5));
  K.you(ctx, x, J.gy, 300, { view: 'side', dir: -1, walk: walking ? K.walkPhase(-(x - 822), 300) : undefined, look, lean: .05 * at, back: .25,
    armR: [lerp(.12, .95 + .03 * Math.sin(t * 1.1), at), lerp(.08, 1.45, at)], armL: [lerp(-.1, .8, at), lerp(-.05, 1.3, at)] });
}
const cam2 = (t, s, k) => ({ z: 1 + .04 * sineIO(span(t, s.a - .3, k.tip + .4)), ty: -40 * sineIO(span(t, k.tip + .2, k.tip + 1.2)) });
function drawS2(ctx, t, s) {
  const k = tm2(s), c = cam2(t, s, k), p = pose2(t, k), str = string2(t, k, p);
  ctx.save(); ctx.translate(0, c.ty); B.zoomAt(ctx, c.z, 900, 520);
  B.jobGround(ctx, t, {});
  B.jobDesk(ctx, t, { scr: 1 - span(t, k.off, k.off + .05), flick: span(t, k.off - .32, k.off), lamp: 1 - span(t, k.off + .1, k.off + .2), slip: 1 - smooth(span(t, k.slip, k.slip + .35)), hot: B.pulse(t, k.tWg - .1, .9) });
  you2(ctx, t, k);
  if (t < k.tip + 1.25) B.rentOnString(ctx, t, { pose: p, glow: B.pulse(t, k.tR - .1, 1.1) + .5 * smooth(span(t, k.tH, k.tA + .6)) * (1 - span(t, k.rel, k.tip)), str });
  // WAGE ALONE: along the string, above it
  const wa = span(t, k.tA - .12, k.tA + .38) * (1 - span(t, k.slip - .1, k.slip + .2));
  if (wa > 0) { const [ax, ay] = B.JOB_KNOT, [bx, by] = B.rcptTop(p), ang = Math.atan2(by - ay, bx - ax), mx = (ax + bx) / 2 + Math.sin(ang) * 30, my = (ay + by) / 2 + str.sag / 2 - Math.cos(ang) * 30;
    ctx.save(); ctx.translate(mx, my); ctx.rotate(ang); caps(ctx, 'WAGE ALONE', 0, 0, wa, { size: 28, col: P.cream, align: 'center', spacing: .24 }); ctx.restore(); }
  ctx.restore();
  caps(ctx, "IT'S A FALL", 1560, 300, span(t, k.tFall - .14, k.tFall + .3), { size: 44, col: P.cream, align: 'center', spacing: .22 });
}

// ---------------------------------------------------------------- S3 4.07: CHAPTER CARD NO 4 OF 4; its band drops and becomes the floor
const tLand = (Tm) => Tm.G('under it', 0, Tm.MR(2)) + .55;   // the floor lands as "a floor under it" ends
const DROP = 1.0;                                            // the band's drop (the carrier's duration)
function drawS3(ctx, t, s) {
  const tF = s.w('fourth'), d0 = tLand(s.T) - DROP, out = 1 - smooth(span(t, d0 + .42, d0 + .7));   // the title rides the band and goes as it flattens
  K.chapterCard(ctx, t, 4, { u: 1, text: span(t, tF - .15, tF + .6) * out, sign: span(t, tF + .1, tF + .95) * out, strip: out });
}

// ---------------------------------------------------------------- S4 4.07–4.09: the floor under the edge, the A.I. gains, your No
function tm4(s) {
  return { tL: tLand(s.T), tInc: s.w('an income'), tEn: s.w('Enough to live'), tEv: s.w('for everyone'), tPaid: s.w('paid'), tG: s.w('gains'), tBr: s.w('A.I. brings'),
    tW: s.r('4.09'), tNo: s.w('no becomes'), tAf: s.w('afford') };
}
function cam4(t, k) {
  const p = sineIO(span(t, k.tL - .3, k.tW + 1.8)), tau = t - k.tL, shake = tau > 0 ? Math.exp(-7 * tau) * Math.sin(34 * tau) : 0;
  return { z: 1 + .055 * p + .006 * shake, fx: lerp(1000, 1260, p), fy: 560, ty: 3 * shake };
}
const NOP = { x: 1412, y: 336, size: 150 };   // your No (screen)
const walk4 = (t, k) => { const wk = span(t, k.tW + .05, k.tW + 1.45), dist = 404 * (sineIO(wk) * .35 + wk * .65); return { dist, x: 1000 + dist, walking: wk > 0 && wk < 1 }; };
function you4(ctx, t, k, w, top) {   // you: stand at the edge (looking at the floor, up at the disc), walk out onto the floor, raise a hand
  const { x, dist, walking } = w;
  const look = -.12 + .4 * smooth(span(t, k.tPaid, k.tPaid + .6)) * (1 - smooth(span(t, k.tBr + .3, k.tBr + 1))) + .14 * smooth(span(t, k.tNo - .3, k.tNo + .2)) + .02 * Math.sin(t * .8);
  const raise = expoOut(span(t, k.tNo - .14, k.tNo + .32));
  K.you(ctx, x, top && x > B.PLANK[0] ? top(x) : J.gy, 300, { view: 'side', dir: 1, walk: walking ? K.walkPhase(dist, 300) : undefined, look, back: .3,
    armR: walking ? undefined : [lerp(.12, 2.62, raise), lerp(.08, 2.86, raise)], armL: walking ? undefined : [-.1, -.05] });
}
let HIDE_NO = false;   // true only while the No carrier draws this shot for its fade (the flying No stands in for it)
function drawS4(ctx, t, s) {
  const k = tm4(s), c = cam4(t, k), tau = t - k.tL, CX = 1650, CY = 320, wl = walk4(t, k), { x } = wl;
  const onP = smooth(span(x, B.PLANK[0] + 10, B.PLANK[0] + 150)), give = onP * (7 + 3 * Math.exp(-3 * Math.max(0, t - k.tW - 1.0)) * Math.sin(9 * Math.max(0, t - k.tW - 1.0)));
  const sq = tau > 0 ? (1 - Math.exp(-40 * tau)) * Math.exp(-6 * tau) * Math.cos(13 * tau) * .9 : 0;
  ctx.save(); ctx.translate(0, c.ty); B.zoomAt(ctx, c.z, c.fx, c.fy);
  B.jobGround(ctx, t, { warm: smooth(span(t, k.tL, k.tL + 1.2)) });
  B.jobDesk(ctx, t, { scr: 0, lamp: 0, slip: 0 });
  const top = t >= k.tL ? B.floorPlank(ctx, t, { m: smooth(span(t, k.tL, k.tL + 1.4)), sq, dip: give, dipX: x, glow: smooth(span(t, k.tL - .05, k.tL + .6)), feed: smooth(span(t, k.tBr + .2, k.tBr + .7)) * (.8 + .2 * Math.sin(t * 5)), feedX: CX }) : null;
  // the A.I. gains: the disc slides in on "paid", its stream runs down into the floor on "A.I. brings"
  const dIn = expoOut(span(t, k.tPaid - .1, k.tPaid + .85));
  if (dIn > 0) B.gainsFeed(ctx, t, { x: lerp(2090, CX, dIn), y: CY + drift(t, 4, 3), r: 40, lab: span(t, k.tG - .1, k.tG + .35), flow: span(t, k.tBr - .05, k.tBr + .6) });
  you4(ctx, t, k, wl, top);
  ctx.restore();
  // AN INCOME NOT TIED / TO YOUR WAGE ALONE → ENOUGH TO LIVE ON / FOR EVERYONE (above you)
  const oA = 1 - smooth(span(t, k.tEn - .3, k.tEn)), oB = 1 - smooth(span(t, k.tW - .35, k.tW - .05));
  caps(ctx, 'AN INCOME NOT TIED', 1060, 330, span(t, k.tInc - .1, k.tInc + .35), { size: 36, col: P.cream, align: 'center', spacing: .2, a: oA });
  caps(ctx, 'TO YOUR WAGE ALONE', 1060, 380, span(t, k.tInc + .25, k.tInc + .7), { size: 36, col: P.cream, align: 'center', spacing: .2, a: oA });
  caps(ctx, 'ENOUGH TO LIVE ON', 1060, 330, span(t, k.tEn - .05, k.tEn + .4), { size: 36, col: C4.col, align: 'center', spacing: .2, a: oB });
  caps(ctx, 'FOR EVERYONE', 1060, 380, span(t, k.tEv - .1, k.tEv + .35), { size: 36, col: C4.col, align: 'center', spacing: .2, a: oB });
  caps(ctx, 'HOW TO PAY FOR IT → NEXT FILM', 1650, 856, span(t, k.tBr + .5, k.tBr + 1.0), { size: 18, col: INK.sub, align: 'center', spacing: .16 });
  // your No
  const nu = span(t, k.tNo - .05, k.tNo + .55);
  if (nu > 0 && !HIDE_NO) { const gl = B.pulse(t, k.tNo + .2, 1.4); if (gl > 0) halo(ctx, NOP.x, NOP.y - NOP.size * .35, 260, .3 * gl, P.halo0, P.core0);
    big(ctx, [['No', .9]], NOP.x, NOP.y, NOP.size, nu, { align: 'center' }); }
}
const NO0 = () => [NOP.x - K.measure('No', NOP.size) / 2, NOP.y, NOP.size];   // your No: its left end on the baseline (screen)
const noGlyph = (ctx, x, y, size, e, t) => {   // the flying No: warm and glowing as it leaves; over the sheet it takes the sheet's ink; small, it
  const g = 1 - smooth(span(e, .3, .56)), sw = smooth(span(e, .52, .68));   // turns into line 4's own NO (same type, same place: no overprint)
  if (g > 0) halo(ctx, x + size * .45, y - size * .35, size * 1.7, .3 * g, P.halo0, P.core0);
  if (sw < 1) { ctx.save(); ctx.globalAlpha *= 1 - sw; big(ctx, [['No', .9 * g]], x, y, size, 1, { col: K.mixHex(P.cream, SHEET.ink2, smooth(span(e, .44, .6))), glow: g > .3 }); ctx.restore(); }
  if (sw > 0) T(ctx, 'NO', x, y, { size, weight: 600, col: SHEET.ink2, a: .8 * sw, spacing: .14 });
};
const plankS = (t, h) => { const k = tm4(h), c = cam4(t, k), r = B.zr(B.PLANK, c.z, c.fx, c.fy); return [r[0], r[1] + c.ty, r[2], r[3]]; };

// ---------------------------------------------------------------- S5 4.10–4.12: line 4 · LEITBILD 3 · the push into the box (MR 3)
const FS7 = { x: 960, y: 470, w: 440 }, FY = 2400;   // the sheet in the world (plane .4); FY: the zoom centre far below the frame, so the town and you sink away as the camera pushes in
const G7 = K.sheetGeom(FS7.x, FS7.y, FS7.w);
const MR3 = K.SEAM.mr3, FW = MR3[2] / .86, FIN = [MR3[0] + .43 * FW, MR3[1] - .34 * FW, FW];   // the framing whose HOURS box is exactly SEAM.mr3
const lw = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.exp(lerp(Math.log(a[2]), Math.log(b[2]), u))];
function frame5(t, h) {   // where the sheet sits on screen [x, y, w]: close (= the big sheet of 4.01) → wide (the sun) → into the box
  const r11 = h.r('4.11'), r12 = h.r('4.12'), mr = h.T.MR(3);
  let f = lw([960, 500, 560], [960, 506, 572], sineIO(span(t, h.a - .4, r11)));
  f = lw(f, [FS7.x, FS7.y, FS7.w], K.trapEase(.3)(span(t, r11 - .15, r11 + 2.3)));
  f = lw(f, [960, 476, 452], sineIO(span(t, r11 + 2.3, r12 + 1.2)));
  return lw(f, FIN, K.trapEase(.35)(span(t, r12 + .1, mr)));
}
const cam5 = (t, h) => { const f = frame5(t, h); return B.camFor(.4, FS7.x, FS7.y, FS7.w, f[0], f[1], f[2], W / 2, FY); };
const fitSize = (s, size, maxW) => { const m = K.measure(s, size, true, 600); return m > maxW ? size * maxW / m : size; };
function drawS5(ctx, t, s) {
  const r11 = s.r('4.11'), r12 = s.r('4.12'), mr = s.T.MR(3), tN = s.w('no to a job'), tBox = s.w('box'), tFin = s.w('finally'), tCh = s.w('your choice'), tWo = s.w('worry'), tWhat = s.w('what if');
  const c = cam5(t, s), f4 = span(t, tN - .1, tN + .95), up = smooth(span(t, r11 - .1, r11 + 1.8)), doc = smooth(span(t, r12 + .4, mr - .8));
  const sun = .72 * up * (1 - .55 * doc), ink = lerp(1, .5, up) + .45 * doc;
  const lines = [{ fill: 1, a: .8 }, { fill: 1, a: .8 }, { fill: 1, a: .8 }, { fill: f4, a: .8 }];
  const wrote = t > tCh - .15, glow = .42 * span(t, tBox - .05, tBox + .35) * (1 - .4 * span(t, tCh + .8, tCh + 1.6)) + .2 * B.pulse(t, tCh - .05, .7) + .35 * doc;
  K.sheetWorld(ctx, t, { cam: c, lit: .2 + .8 * up, dawn: 0, home: smooth(span(t, r11 + .5, r11 + 2.2)), halls: .25 + .75 * smooth(span(t, r11 + .3, r11 + 2.0)), stars: 1,
    sheet: { ...FS7, lit: sun, ink, glow: true, header: 1, lines, hi: t < tN - .1 ? 4 : 0, box: { text: wrote ? 'YOUR CHOICE' : '___', u: wrote ? span(t, tCh - .1, tCh + .75) : 1, pale: true, a: .95, glow } }, you: null });
  K.view(ctx, c, 1, () => K.you(ctx, 958, WORLD.gy, 118, { view: 'back', back: .95, look: .3 + .03 * Math.sin(t * .7) }));
  K.view(ctx, c, .4, () => {
    const g = G7, [tx, ty, tw, th] = g.texts[3], w = g.w;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    if (f4 > 0 && f4 < 1) { const xe = tx - w * .02 + (tw + w * .045) * quartIO(f4), kk = Math.sin(Math.PI * f4);
      ctx.fillStyle = rad(ctx, xe, ty + th / 2, th * 1.4, [[0, rgba(C4.col, .75 * kk)], [.4, rgba(C4.col, .25 * kk)], [1, rgba(C4.col, 0)]]); ctx.fillRect(xe - th * 1.5, ty - th, th * 3, th * 3); }
    const bl = B.pulse(t, tN + .7, 1.2); if (bl > 0) { ctx.fillStyle = rad(ctx, tx + tw * .4, ty + th / 2, tw * .9, [[0, rgba(C4.col, .42 * bl)], [.5, rgba(C4.col, .14 * bl)], [1, rgba(C4.col, 0)]]); ctx.fillRect(tx - tw * .6, ty - tw * .6, tw * 2.2, tw * 1.4); }
    const tNL = s.a - NO.lead + .62 * NO.dur, ln = B.pulse(t, tNL - .1, .75);   // your No lands: line 4 flashes (and covers the hand-over to its own NO)
    if (ln > 0) { const r = g.lines[3]; ctx.fillStyle = rgba(SHEET.halo, .4 * ln); ctx.beginPath(); ctx.roundRect(r[0], r[1] + r[3] * .1, r[2], r[3] * .8, 6); ctx.fill();
      ctx.fillStyle = rad(ctx, tx + w * .03, ty + th * .55, th * 1.1, [[0, rgba(SHEET.core, .9 * ln)], [.55, rgba(SHEET.core, .35 * ln)], [1, rgba(SHEET.core, 0)]]); ctx.fillRect(tx - th, ty - th * .6, th * 2.4, th * 2.2); }
    for (let i = 0; i < 4; i++) { const k = B.pulse(t, tFin - .1 + i * .18, .6); if (k <= 0) continue; const r = g.lines[i]; ctx.fillStyle = rgba(SHEET.halo, .3 * k); ctx.beginPath(); ctx.roundRect(r[0], r[1] + r[3] * .1, r[2], r[3] * .8, 6); ctx.fill(); }
    ctx.restore();
    // 4.12 CHOICE gets its question mark (full ink: the question, not the scenario)
    const qu = span(t, tWo - .05, tWo + .4);
    if (qu > 0) { const [bx, by, bw, bh] = g.box, vs = fitSize('YOUR CHOICE', w * .072, bw * .64), qx = bx + w * .26 + K.measure('YOUR CHOICE', vs, true, 600) + vs * .05, sz = vs * (1 + .7 * (1 - expoOut(qu)));
      T(ctx, '?', qx, by + bh * .7, { size: sz, serif: true, col: SHEET.ink, a: clamp(qu * 3) * .95 }); }
  });
  // 4.12 the night closes round the box; the question under it
  const v = .84 * smooth(span(t, r12 + 1.9, mr - .3));
  if (v > 0) { const br = K.viewRect(c, .4, ...G7.box); ctx.save(); ctx.fillStyle = rgba(P.night0, v); ctx.beginPath(); ctx.rect(-W, -H, W * 3, H * 3); ctx.roundRect(br[0], br[1], br[2], br[3], br[2] / .86 * .02); ctx.fill('evenodd'); ctx.restore(); }
  K.question(ctx, 'What gives a life its worth?', 960, 742, 60, span(t, tWhat - .05, tWhat + .9), { warm: 'worth' });
}
// where line 4's NO sits on screen (your No lands there): [left x, baseline y, size], as the sheet draws it (K.timesheet)
const noAt5 = (t, h) => { const c = cam5(t, h), [tx, ly, , lh] = G7.texts[3], [X, Y, z] = K.viewPt(c, .4, tx, ly + lh * .64); return [X, Y, G7.w * .036 * z]; };
// the flight bends round the sheet's right side and comes into line 4 from the right (it never crosses the written lines)
const noCtrl = (t, h) => { const c = cam5(t, h), [xr] = K.viewPt(c, .4, G7.x0 + G7.w, 0), [, y] = noAt5(t, h); return [xr + 190, y + 40]; };

const NO = { lead: .35, dur: 1.3, land: .85 };   // the No carrier (4.09 → 4.10)
export default async function c07(Tm, R) {
  const S1 = { id: '4.01', out: { k: 'fn', lead: .5, dur: 1.4, fn: K.revealFn((t) => B.sheetBoxRect(t, R), { pushA: 1.04, radius: 14, edge: SHEET.halo }) }, draw: drawS1 };
  const S2 = { id: '4.05', pre: .1, out: { k: 'fn', lead: .5, dur: 1.3, fn: K.lineOutFn(4) }, draw: drawS2 };
  const S3 = { id: '4.07', pre: .2, out: { k: 'fn', lead: .45, dur: DROP, fn: B.liftFn(K.CARD.band, (t) => plankS(t, S4.h), { ease: (u) => u * u, aspect: true, yPow: 2.5, radius: 18, bg: .45, push: 1, shadow: .25, fadeFrom: .985, fadeTo: 1, xEase: (u) => 1 - (1 - u) ** 3 }) }, draw: drawS3 };
  const S4 = { id: '4.07', pre: R['4.07'] - (tLand(Tm) - DROP + .45), out: { k: 'fn', lead: NO.lead, dur: NO.dur, fn: B.flyFn(NO0(), (t) => noAt5(t, S5.h), { draw: noGlyph, origin: [NOP.x, NOP.y - NOP.size * .35], ctrl: (t) => noCtrl(t, S5.h), hide: (on) => { HIDE_NO = on; }, land: NO.land, bg: .66, ring: P.halo0, fadeFrom: .86, fadeTo: 1 }) }, draw: drawS4 };
  const S5 = { id: '4.10', pre: .35, out: { k: 'cut' }, draw: drawS5 };
  return [S1, S2, S3, S4, S5];
}
