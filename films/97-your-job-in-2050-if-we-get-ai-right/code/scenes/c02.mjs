// Film 97 · c02 (B1) · M.01–S.07: Musk's promise, unnecessary ≠ optional, the kernsatz, LEITBILD 2, the sheet becomes the clock.
// Six shots, five carriers, no cut:
// A 'M.01' (opens inside c01's NO field) THE NAME CARD Elon Musk on night blue · M.02 it rises, his two products slide out beside it (a chip:
//    A.I. · SPACEX / xAI (GROK), a robot-arm silhouette: ROBOTS · TESLA (OPTIMUS)), a bracket IN 10–20 YEARS, the quote "work will be optional"
//    writes itself word by word (ORIGINAL wording, source line) · M.03 a maker's tag drops from the quote on its string, the two symbols slide
//    onto it: HE BUILDS THE ROBOTS (faktencheck 15.12 #7) · M.04 everything leaves but OPTIONAL; a card grows around the word and splits in two
//    · M.05 the left card's window wakes up: a hall where three discs run the line, the benches empty; its word swaps to UNNECESSARY · M.06
//    the middle disc flies to the right card (OPTIONAL) and cannot fill its empty field                carrier: the right field OPENS (reveal) →
// C 'M.07' THE 2050 STREET at dusk: you on firm paving outside the workshop raise a hand: NO · "and not fall": the paving under you lights,
//    AND NOT FALL                                   carrier: IRIS out of the cyan disc on the workbench (B.irisFn: no frame edge) →
// D 'M.08' the machine disc and the hook's RENT receipt (no stamp, the PAID field empty, dashed): the disc tries the field, it stays empty:
//    DOESN'T PAY YOUR RENT                                          carrier: PORTAL into the empty PAID field (trapEase, 2.1 s, dimA) →
// E 'M.09' THE KERNSATZ (wow of c02): "Work becomes a choice the day you can / afford to say no." ("say no." gold), .5 s+ of quiet · S.01 the
//    four words of the second line flatten into four tiles in a row; they light 1 · 2 · 3 · 4 on "steps" · S.02 the tiles move into a column
//    and become the four empty lines of THE TIMESHEET; the paper unfolds around them     carrier: the world opens around the sheet (reveal) →
// F 'S.02' LEITBILD 2: the camera pulls back, the sheet becomes the golden sun over the night town (YOUR WEEK · 2050 on "twenty fifty") ·
//    S.03 close on the sheet: four empty lines NO ___ (a light runs down them on "each one a no") · S.04 the HOURS box glows · S.05 a pale
//    YOUR CHOICE flickers in the box and fades                  carrier: the world shrinks into the paper sheet beside the map (shrinkFn) →
// G 'S.06' TODAY: lines 1–3 lift off the sheet and fly to the map as pins: MEXICO (1) · SINGAPORE (2) · GERMANY + U.S. EAST COAST (3) · S.07
//    line 4 stays grey with a ?, the map caption turns to THE FOURTH: STILL BEING FOUGHT OVER; the sheet shrinks into the corner and lands
//    on the HUD clock as it appears
//                                                              carrier: line 1 of the clock grows into chapter card 1 (lineOutFn(1), c03)
import * as K from '../lib/f97_kit.mjs';
import * as B from '../lib/f97_b1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, drift, big, caps, capsW, measure, maskLine, rise, T,
  halo, GOLD, STEEL, SHEET, KG, CH, CYAN, NIGHT, INK, PAPER, WORLD, STREET, WIN } = K;
const { zoomAt, zr, zp, pulse, rowWords, camFor, swapWord, card97, CARDF, hallInside, chipIcon, armIcon, makerTag, irisFn } = B;

// ================================================================ A  M.01–M.06: the name card → the promise → OPTIONAL splits in two
const GW = mixHex(KG, GOLD.lit, .3);                             // the gold of the ONE key word per sentence (type gold, not your coat)
const Q = { y: 612, size: 118, words: ['“work ', 'will ', 'be ', 'optional”'] };
const QW = Q.words.map((w) => measure(w, Q.size)), QX0 = 960 - QW.reduce((a, b) => a + b, 0) / 2;
const QX = QW.map((_, i) => QX0 + QW.slice(0, i).reduce((a, b) => a + b, 0));
const OPTW = measure('optional', Q.size);
const CW = 720, CHh = 500, CY = 290, CARD0 = [600, CY, CW, CHh], CARDL = [150, CY, CW, CHh], CARDR = [1050, CY, CW, CHh];
const CAPY = CY + CHh - 44, CAPS = 82;                           // the caption baseline and size inside a card
function camA(t, s) {
  const tM7 = s.r('M.07'), p0 = .03 * sineIO(span(t, s.a + 1.3, s.r('M.04') + .3)), p1 = sineIO(span(t, tM7 - 1.55, tM7 + .75));
  const f = CARDF(CARDR);
  return { z: (1 + p0) * Math.exp(Math.log(1.15) * p1), fx: lerp(960, f[0] + f[2] / 2, p1), fy: lerp(540, f[1] + f[3] / 2, p1) };
}
const fieldR = (t, s) => { const c = camA(t, s); return zr(CARDF(CARDR), c.z, c.fx, c.fy); };
// the middle disc of the hall in M.06: lifts off its post, flies to the right card, presses against the empty field, backs off
function flyDisc(t, s, post) {
  const t0 = s.w("can't make") + .05, tHit = t0 + .75, tBack = tHit + .55, tEnd = tBack + .75;
  const fR = CARDF(CARDR), hit = [fR[0] + 92, fR[1] + fR[3] * .5], rest = [960, 470];
  if (t < t0) return null;
  if (t < tHit) { const u = quartIO(span(t, t0, tHit)); return { x: lerp(post[0], hit[0], u), y: lerp(post[1], hit[1], u) - 150 * Math.sin(Math.PI * u), r: post[2] * lerp(1, 1.5, u), press: 0 }; }
  if (t < tBack) { const k = span(t, tHit, tBack); return { x: hit[0] + 10 * Math.sin(Math.PI * k), y: hit[1], r: post[2] * 1.5, press: Math.sin(Math.PI * k) }; }
  const u = sineIO(span(t, tBack, tEnd)); return { x: lerp(hit[0], rest[0], u), y: lerp(hit[1], rest[1], u) - 40 * Math.sin(Math.PI * u), r: post[2] * 1.5, press: 0 };
}
// the name card and its two symbols: centred on M.01; on "His companies" the name makes room, the chip comes out on "A.I.", the arm on
// "robots"; on "promises" the group rises to the top to make room for the span and the quote
function group(t, s) {
  const k1 = sineIO(span(t, s.w('His companies') - .1, s.w('His companies') + .7)), k2 = sineIO(span(t, s.w('promises') - .1, s.w('promises') + .85));
  return { ny: lerp(lerp(528, 474, k1), 222, k2), ns: lerp(lerp(1, .84, k1), .62, k2), sy: lerp(446, 206, k2), sx: [lerp(470, 560, k2), lerp(1450, 1360, k2)], ss: lerp(150, 116, k2) };
}
function drawA(ctx, t, s) {
  const c = camA(t, s), G = group(t, s);
  K.ground(ctx, t, { glow: [960, 470, 1050, .4], stars: 50, seed: 21 });
  ctx.save(); zoomAt(ctx, c.z, c.fx, c.fy);
  const tAI = s.w('A.I. and'), tRob = s.w('robots, and'), tTen = s.w('ten to'), tEv = s.w('every reason');
  const tAnd = s.r('M.04'), tTwo = s.w('two things'), tMa = s.r('M.05'), tUn = s.w('unnecessary'), tOpt2 = s.w('optional', 1);
  const qt = rowWords(s, 'M.02', 19).slice(-4);                   // work · will · be · optional (the last four of M.02's 19 words)
  const out = smooth(span(t, tAnd - .05, tAnd + .5));              // M.04: everything but OPTIONAL leaves
  // --- the name card (M.01): centred and calm during the portal, then it makes room and rises (see group)
  const ny = G.ny - 70 * expoIn(out) + drift(t, 2, 1);
  if (out < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - out; ctx.translate(960, ny); ctx.scale(G.ns, G.ns);
    T(ctx, 'Elon Musk', 0, 0, { size: 150, serif: true, col: P.cream, align: 'center', glow: true });
    ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(-60, 30, 120, 4);
    caps(ctx, 'US-SAUDI INVESTMENT FORUM · NOV 2025', 0, 82, 1, { size: 26, col: INK.sub, align: 'center', spacing: .2 });
    ctx.restore();
  }
  // --- M.03: the maker's tag drops from the quote on its string (drawn under the symbols that slide onto it); M.04 it falls away
  const tag = { ax: 960, ay: Q.y + 30, len: 56, w: 760, h: 106, drop: span(t, tEv - .05, tEv + .5), swing: .045 * Math.sin((t - tEv) * 2.4) * Math.exp(-Math.max(0, t - tEv) * .9) * (t > tEv ? 1 : 0) + drift(t, .006, 3) };
  const tagS = makerTag(null, t, { ...tag, a: 0 });   // only the slots (a = 0 draws nothing)
  if (out < 1) { ctx.save(); ctx.translate(0, 420 * expoIn(out)); ctx.globalAlpha *= 1 - out; makerTag(ctx, t, tag); ctx.restore(); }
  // --- M.02: the two products slide out from behind the name; M.03: they slide down onto the tag
  const drop = (y) => y + 420 * expoIn(out);
  for (const [k, tIn, label, sub] of [[0, tAI, 'A.I.', 'SPACEX / xAI (GROK)'], [1, tRob, 'ROBOTS', 'TESLA (OPTIMUS)']]) {
    const u = expoOut(span(t, tIn - .2, tIn + .55)); if (u <= 0) continue;
    const m = quartIO(span(t, tEv + .3 + k * .14, tEv + 1.05 + k * .14)), home = [lerp(960, G.sx[k], u), lerp(G.ny - 40 * G.ns, G.sy, u)], slot = tagS[k ? 'R' : 'L'];
    const x = lerp(home[0], slot[0], m), y = drop(lerp(home[1], slot[1], m) - 110 * Math.sin(Math.PI * m)) + drift(t, 2, 4 + k), sz = G.ss * lerp(lerp(.4, 1, u), .5 * 116 / G.ss, m);
    ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (1 - out);
    if (k === 0) chipIcon(ctx, x, y, sz, t); else armIcon(ctx, x, y, sz, t);
    const la = (1 - smooth(span(m, 0, .35))), ly = home[1] + G.ss * .9;
    caps(ctx, label, home[0], ly, span(u, .4, 1) * la, { size: 26, col: P.cream, align: 'center', spacing: .2 });
    caps(ctx, sub, home[0], ly + 32, span(u, .55, 1) * la, { size: 18, col: INK.sub, align: 'center', spacing: .16 });
    ctx.restore();
  }
  // --- the span IN 10–20 YEARS over the place where the quote will stand
  const bu = span(t, tTen - .1, tTen + .6) * (1 - out); if (bu > 0) K.bracket(ctx, QX0 - 10, QX0 + QW.reduce((a, b) => a + b, 0) + 10, Q.y - 150, bu, 'IN 10–20 YEARS', { col: GOLD.lit, size: 28 });
  // --- the quote, word by word (ORIGINAL wording); OPTIONAL is the gold word. M.04: the others sink fast, OPTIONAL travels into the card
  const opt = sineIO(span(t, tAnd + .15, tAnd + .8)), grow = span(t, tAnd + .5, tAnd + 1.0);
  if (opt < 1 && grow > 0) card97(ctx, t, CARD0, { grow });       // the frame grows around the word while it is still arriving (word on top)
  for (let i = 0; i < 4; i++) {
    const u = span(t, qt[i] - .08, qt[i] + .32); if (u <= 0) continue;
    if (i < 3) { const k = u * (1 - smooth(span(t, tAnd - .08 + i * .04, tAnd + .25 + i * .04))); if (k > 0) maskLine(ctx, [[Q.words[i], 0]], QX[i], Q.y, Q.size, rise(k), { glow: true }); continue; }
    const warm = span(t, qt[3], qt[3] + .4), oc = mixHex(P.cream, GW, warm);
    if (opt <= 0) { maskLine(ctx, [['optional', 0]], QX[3], Q.y, Q.size, rise(u), { glow: true, col: oc }); maskLine(ctx, [['”', 0]], QX[3] + OPTW, Q.y, Q.size, rise(u), { glow: true }); continue; }
    const cm = 1 - smooth(span(t, tAnd - .05, tAnd + .25)); if (cm > 0) maskLine(ctx, [['”', 0]], QX[3] + OPTW, Q.y, Q.size, rise(cm), { glow: true });
    if (opt < 1) { const x = lerp(QX[3] + OPTW / 2, 960, opt), y = lerp(Q.y, CAPY, opt), sz = lerp(Q.size, CAPS, opt);
      T(ctx, 'optional', x, y, { size: sz, serif: true, col: mixHex(oc, P.cream, opt), align: 'center', glow: true }); }
  }
  // --- the source of the quote
  K.source(ctx, 'ORIGINAL WORDING · ELON MUSK AT THE US-SAUDI INVESTMENT FORUM, KENNEDY CENTER, WASHINGTON · 19 NOV 2025', span(t, qt[0], qt[0] + .5) * (1 - out));
  // --- M.04–M.06: the card grows around OPTIONAL and splits; the left one wakes into the hall (UNNECESSARY), the right one stays empty
  if (opt >= 1) {
    const sp = quartIO(span(t, tTwo - .02, tTwo + .8)), lk = smooth(span(t, tMa - .05, tMa + .6));
    const flick = lk * (1 - .35 * pulse(t, tMa + .1, .18) - .25 * pulse(t, tMa + .32, .12));
    const rL = K.lerpRect(CARD0, CARDL, sp), rR = K.lerpRect(CARD0, CARDR, sp);
    const fly = flyDisc(t, s, hallPost());
    if (sp > 0) card97(ctx, t, rL, { grow, label: 'optional', label2: 'unnecessary', swap: span(t, tUn - .12, tUn + .32), size: CAPS,
      inside: (cx, f) => { hallInside(cx, t, f, flick * sp, { skip: fly ? 1 : -1 }); } });
    const press = fly ? fly.press : 0;
    card97(ctx, t, rR, { grow, label: 'optional', size: CAPS, warm: span(t, tOpt2 - .05, tOpt2 + .3) * (1 - .4 * span(t, tOpt2 + .9, tOpt2 + 1.6)), empty: span(t, tTwo + .4, tTwo + 1),
      emptyCol: CYAN.body, edge: span(t, s.r('M.07') - 1, s.r('M.07') - .3),
      inside: (cx, f) => { if (press > 0) { cx.save(); cx.globalCompositeOperation = 'lighter'; cx.fillStyle = K.lin(cx, f[0], 0, f[0] + 140, 0, [[0, rgba(CYAN.body, .28 * press)], [1, rgba(CYAN.body, 0)]]); cx.fillRect(f[0], f[1], 140, f[3]); cx.restore(); } } });
    if (fly) {   // the disc: outside the cards, on top; at the field it presses, the dashed edge flashes, the field stays dark
      K.machine(ctx, fly.x, fly.y, fly.r, t, { a: 1, think: .6 + .4 * fly.press });
      if (fly.press > 0) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .7 * fly.press); ctx.lineWidth = 3; const f = CARDF(CARDR); ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.roundRect(f[0] + 14, f[1] + 14, f[2] - 28, f[3] - 28, 8); ctx.stroke(); ctx.restore(); }
    }
  }
  ctx.restore();
}
const hallPost = () => { const f = CARDF(CARDL); return [f[0] + f[2] * .5, f[1] + f[3] * .4, f[3] * .062]; };

// ================================================================ C  M.07: the 2050 street at dusk, you say NO and stay standing
const YOUX = 1392, YOUH = 236;
function camC(t, s) { const u = span(t, s.a, s.r('M.08')); return { x: 540 + 30 * sineIO(u) + drift(t, 3, 1), y: 0, z: 1.38 + .05 * sineIO(u), fx: 960, fy: 740 }; }
function drawC(ctx, t, s) {
  const c = camC(t, s), tSay = s.w('say no'), tNot = s.w('not fall');
  K.street2050(ctx, t, { cam: c, dawn: .72, shopLamp: .2, terminal: { u: 0 } });
  const raise = sineIO(span(t, tSay - .2, tSay + .22)), firm = span(t, tNot - .12, tNot + .5);
  K.view(ctx, c, 1, () => {
    // the paving holds: a gold seam runs out from under your feet both ways, a warm pool where you stand
    if (firm > 0) {
      const e = expoOut(firm), L = 520 * e, gy = STREET.gy;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = K.rad(ctx, YOUX, gy + 4, 220, [[0, rgba(GOLD.lit, .45 * smooth(firm))], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(YOUX - 240, gy - 30, 480, 90);
      ctx.fillStyle = K.lin(ctx, YOUX - L, 0, YOUX + L, 0, [[0, rgba(GOLD.lit, 0)], [.5, rgba(GOLD.core, .9)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(YOUX - L, gy - 1, L * 2, 4);
      ctx.restore();
    }
    K.you(ctx, YOUX, STREET.gy, YOUH, { dir: -1, look: .12 + .05 * raise, armR: [lerp(.18, 1.38, raise), lerp(.12, 2.92, raise)], lean: -.02 * raise, back: .55 });
    const tx = YOUX - 112, ty = STREET.gy - YOUH * .9;
    if (raise > 0) big(ctx, [['No', 0]], tx, ty, 132, span(t, tSay - .05, tSay + .4), { align: 'right', col: GW });
    caps(ctx, 'AND NOT FALL', tx - 4, ty + 52, span(t, tNot - .05, tNot + .45), { size: 26, col: P.cream, align: 'right', spacing: .22 });
  });
}
const irisC = (t, s) => { const c = camC(t, s), p = K.viewPt(c, 1, STREET.shop + 420, STREET.gy - 170); return [p[0], p[1], 13 * c.z * 1.6]; };

// ================================================================ D  M.08: the disc and the rent receipt with its empty PAID field
const RC = { x: 1170, y: 452, w: 380 };
// the receipt slides in from the right once the iris has opened; it starts far out (x 3600) so that it stays outside the growing circle
// and off the frame while the iris zooms B up (from 2250 the zoom carried it right first; from 3000 its edge still showed in the circle)
const rcState = (t, s) => { const u = sineIO(span(t, s.a + .5, s.a + 1.8)); return { x: lerp(3600, RC.x, u), rot: lerp(.16, 0, u) }; };
const slotOf = (x) => { const h = RC.w * 1.36; return [x - RC.w * .36, RC.y + h * .06, RC.w * .72, h * .22]; };
function camD(t, s) { const p = sineIO(span(t, s.w("doesn't pay") + .75, s.r('M.09') + .2)), sl = slotOf(RC.x); return { z: Math.exp(Math.log(1.16) * p) * (1 + .012 * span(t, s.a, s.a + 3)), fx: lerp(960, sl[0] + sl[2] / 2, p), fy: lerp(540, sl[1] + sl[3] / 2, p) }; }
function discD(t, s) {
  const tPay = s.w("doesn't pay"), sl = slotOf(RC.x), at = [sl[0] - 34, sl[1] + sl[3] / 2];
  const a1 = sineIO(span(t, s.a + .2, s.a + 1.4)), a2 = quartIO(span(t, tPay - .3, tPay + .3)), a3 = sineIO(span(t, tPay + .75, tPay + 1.6));
  let x = lerp(960, 600, a1), y = lerp(540, 470, a1); x = lerp(x, at[0], a2); y = lerp(y, at[1], a2) - 40 * Math.sin(Math.PI * a2); x = lerp(x, 660, a3); y = lerp(y, 500, a3);
  return { x: x + drift(t, 3, 2), y: y + drift(t, 3, 5), r: 56, press: Math.sin(Math.PI * span(t, tPay + .25, tPay + .8)) };
}
// the empty PAID field is a dark hole in the paper (drawn in the receipt's own frame: same translate / rotate as K.receipt)
function emptyHole(ctx, t, rc) {
  const h = RC.w * 1.36, sl = slotOf(rc.x), sx = sl[0] - rc.x, sy = sl[1] - RC.y;
  ctx.save(); ctx.translate(rc.x, RC.y); ctx.rotate(rc.rot + drift(t, .006, 2));
  ctx.fillStyle = K.lin(ctx, 0, sy, 0, sy + sl[3], [[0, NIGHT.a], [1, NIGHT.c]]); ctx.beginPath(); ctx.roundRect(sx + 5, sy + 5, sl[2] - 10, sl[3] - 10, 4); ctx.fill();
  T(ctx, 'PAID', sx + 2, sy - 12, { size: RC.w * .045, weight: 600, col: PAPER.ink2, spacing: .14 });   // the form's own label: this is where the hook's stamp sat
  ctx.restore();
}
const slotD = (t, s) => { const c = camD(t, s), r = slotOf(rcState(t, s).x); return zr([r[0] + 7, r[1] + 7, r[2] - 14, r[3] - 14], c.z, c.fx, c.fy); };
function drawD(ctx, t, s) {
  const c = camD(t, s), rc = rcState(t, s), d = discD(t, s), tPay = s.w("doesn't pay");
  K.ground(ctx, t, { glow: [960, 500, 950, .38], stars: 40, seed: 23 });
  ctx.save(); zoomAt(ctx, c.z, c.fx, c.fy);
  K.receipt(ctx, t, { x: rc.x, y: RC.y, w: RC.w, rot: rc.rot, u: 1, empty: 1 });
  emptyHole(ctx, t, rc);
  if (d.press > 0) {   // the disc's light hits the empty field: the dashed edge flashes cyan, nothing fills it
    const sl = slotOf(rc.x); ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(CYAN.body, .85 * d.press); ctx.lineWidth = 3; ctx.strokeRect(sl[0], sl[1], sl[2], sl[3]); ctx.restore();
  }
  K.machine(ctx, d.x, d.y, d.r, t, { think: .3 + .5 * d.press });
  const dim = .6 * sineIO(span(t, s.w("doesn't pay") + .9, s.r('M.09') - .3));   // the room sinks, the empty field stays (the portal's way in)
  if (dim > 0) { const sl = slotOf(rc.x); ctx.save(); ctx.fillStyle = rgba(NIGHT.a, dim); ctx.beginPath(); ctx.rect(-W, -H, W * 3, H * 3); ctx.rect(sl[0] + 5, sl[1] + 5, sl[2] - 10, sl[3] - 10); ctx.fill('evenodd'); ctx.restore(); }
  // the line belongs to the machine: it stands where the disc came from, and the disc comes back to it (gone before the portal's push)
  const tP = s.r('M.09') - .85 - .5;
  caps(ctx, "DOESN'T PAY YOUR RENT", 720, 700, span(t, tPay - .08, tPay + .4) * (1 - span(t, tP + .05, tP + .4)), { size: 34, col: P.cream, align: 'center', spacing: .2 });
  ctx.restore();
}

// ================================================================ E  M.09 → S.02: the kernsatz → four tiles → the four lines of the sheet
const L1 = { y: 452, size: 90, words: ['Work ', 'becomes ', 'a ', 'choice ', 'the ', 'day ', 'you ', 'can'] };
const L2 = { y: 668, size: 172, words: ['afford ', 'to ', 'say ', 'no.'] };
const lay = (L) => { const ws = L.words.map((w) => measure(w, L.size)), x0 = 960 - ws.reduce((a, b) => a + b, 0) / 2; return ws.map((w, i) => [x0 + ws.slice(0, i).reduce((a, b) => a + b, 0), w]); };
const L1X = lay(L1), L2X = lay(L2);
const TILE = { w: 300, h: 72, gap: 40, y: 504 }, TX0 = 960 - (4 * TILE.w + 3 * TILE.gap) / 2;
const tileRow = (i) => [TX0 + i * (TILE.w + TILE.gap), TILE.y, TILE.w, TILE.h];
const ES = { x: 960, y: 520, w: 560 }, EG = K.sheetGeom(ES.x, ES.y, ES.w), ESR = [EG.x0, EG.y0, EG.w, EG.h];
function camE(t, s) {   // a slow push over the kernsatz, back to 1 for the tiles; exactly 1 from S.02 on (F's sheet must land on E's sheet)
  const z = 1 + .035 * sineIO(span(t, s.r('M.09'), s.r('S.01') - .3)) - .035 * sineIO(span(t, s.r('S.01') - .4, s.r('S.01') + .5));
  return { z: z + .008 * Math.sin(t * .4) * (1 - span(t, s.r('S.01') + .5, s.r('S.02') - .3)), fx: 960, fy: 560 };
}
function drawE(ctx, t, s) {
  const c = camE(t, s), w9 = rowWords(s, 'M.09', 12), tS1 = s.r('S.01'), tSteps = s.w('steps'), tS2 = s.r('S.02');
  K.ground(ctx, t, { glow: [960, 520, 1000, .42], stars: 40, seed: 27 });
  ctx.save(); zoomAt(ctx, c.z, c.fx, c.fy);
  // line 1, word by word; it sinks when the day "comes in steps"
  const sink1 = span(t, tS1 - .35, tS1 + .2);
  L1.words.forEach((wd, i) => { const u = span(t, w9[i] - .08, w9[i] + .3) * (1 - sink1); if (u > 0) maskLine(ctx, [[wd, 0]], L1X[i][0], L1.y, L1.size, rise(u), { glow: true }); });
  // line 2: afford · to · say · no. ("say no." gold); the gold rule under SAY NO; then the four words flatten into four tiles
  const ru = span(t, w9[11] + .3, w9[11] + .9) * (1 - span(t, tS1 - .3, tS1)), sx0 = L2X[2][0], sx1 = L2X[3][0] + L2X[3][1];
  if (ru > 0) { ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(sx0, L2.y + 26, (sx1 - sx0) * expoOut(ru), 5); }
  // S.02: the paper of THE TIMESHEET unfolds around the four lines (a clip that grows from the lines' block to the whole card); it lies
  // UNDER the tiles (they land on its lines and drain into them) and fades in over its first third (it used to appear at once: smooth.py)
  const pu = quartIO(span(t, tS2 + .05, tS2 + .58));
  if (pu > 0) {
    const L0 = EG.lines[0], L3 = EG.lines[3], blk = [L0[0] - 6, L0[1] - 6, L0[2] + 12, L3[1] + L3[3] - L0[1] + 12], r = K.lerpRect(blk, [EG.x0 - 4, EG.y0 - EG.notch[2] - 4, EG.w + 8, EG.h + EG.notch[2] + 30], pu);
    ctx.save(); ctx.globalAlpha *= smooth(span(pu, 0, .35)); ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], 14); ctx.clip(); K.timesheet(ctx, t, { ...ES, lit: 0, ink: 1, header: 0 }); ctx.restore();
  }
  for (let i = 0; i < 4; i++) {
    const u = span(t, w9[8 + i] - .08, w9[8 + i] + .3), m = quartIO(span(t, tS1 - .1 + i * .07, tS1 + .55 + i * .07));
    const lit = smooth(span(t, tSteps - .1 + i * .16, tSteps + .25 + i * .16)), cm = quartIO(span(t, tS2 - .25 + i * .05, tS2 + .45 + i * .05));
    const wr = [L2X[i][0], L2.y - L2.size * .7, measure(L2.words[i].trim(), L2.size), L2.size * .86];
    const r = cm > 0 ? K.lerpRect(tileRow(i), EG.lines[i], cm) : K.lerpRect(wr, tileRow(i), m);
    if (m > 0) {   // the tile: flat, dim, then lit gold with its number; on S.02 it becomes a line of the sheet (its gold drains into the paper)
      const pa = (1 - smooth(span(t, tS2 + .15 + i * .05, tS2 + .55 + i * .05)));
      ctx.save(); ctx.globalAlpha *= smooth(span(m, 0, .3)) * pa;
      ctx.fillStyle = mixHex(NIGHT.d, SHEET.lit, lit * (1 - cm * .5)); ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], 10); ctx.fill();
      ctx.strokeStyle = rgba(mixHex(STEEL.base, GOLD.core, lit), .7); ctx.lineWidth = 2; ctx.stroke();
      if (lit > 0) { halo(ctx, r[0] + r[2] / 2, r[1] + r[3] / 2, r[2] * .5, .3 * lit * (1 - cm), GOLD.base, GOLD.core); T(ctx, String(i + 1), r[0] + r[2] / 2, r[1] + r[3] * .72, { size: r[3] * .62, serif: true, col: SHEET.ink, align: 'center', a: lit * (1 - cm) }); }
      ctx.restore();
    }
    if (m < 1) { const k = 1 - smooth(span(m, 0, .4)); if (u > 0 && k > 0) { ctx.save(); ctx.globalAlpha *= k; maskLine(ctx, [[L2.words[i], 0]], L2X[i][0], L2.y, L2.size, rise(u), { glow: true, col: i >= 2 ? GW : P.cream }); ctx.restore(); } }
  }
  caps(ctx, 'IN STEPS', 960, TILE.y + TILE.h + 74, span(t, tSteps + .3, tSteps + .8) * (1 - span(t, tS2 - .3, tS2 + .1)), { size: 28, col: P.cream, align: 'center', spacing: .3 });
  ctx.restore();
}
const sheetE = (t, s) => { const c = camE(t, s); return zr(ESR, c.z, c.fx, c.fy); };

// ================================================================ F  S.02–S.05: LEITBILD 2 (the sheet as the sun over the night town)
const FS = { x: 960, y: 500, w: 440 };   // the sheet in world (plane .4): higher than the hook's sun, so the HOURS box clears the town
function fTarget(t, s) {   // where the sheet sits on screen [x, y, w]: E's sheet → the wide leitbild → close for S.03–S.05 → a slow push
  const a0 = [ES.x, ES.y, ES.w], wide = [FS.x, FS.y, FS.w], close = [960, 482, 586], end = [960, 474, 606];
  const tF = s.w('Four empty'), p1 = K.trapEase(.35)(span(t, s.a + .05, s.a + 1.6)), p2 = sineIO(span(t, tF + .2, tF + 1.9)), p3 = sineIO(span(t, tF + 1.9, s.r('S.06')));
  let v = K.lerpRect(a0, wide, p1); v = K.lerpRect(v, close, p2); v = K.lerpRect(v, end, p3); return v;
}
function camF(t, s) { const [x, y, w] = fTarget(t, s), k = span(t, s.a + 1, s.a + 2); return camFor(.4, FS.x, FS.y, FS.w, x + drift(t, 2, 7) * k, y + drift(t, 2, 9) * k, w); }
function drawF(ctx, t, s) {
  const c = camF(t, s), tFour = s.w('Four empty'), tTw = s.w('twenty fifty'), tBox = s.w('a box'), tHours = s.w('hours.'), tCh = s.w('your choice');
  const sun = sineIO(span(t, s.a + .3, s.a + 1.5)) * (1 - .72 * sineIO(span(t, tFour + .2, tFour + 1.6)));
  const each = s.w('each one');
  K.sheetWorld(ctx, t, { cam: c, lit: .2 + .8 * sineIO(span(t, s.a + .2, s.a + 1.5)), dawn: 0, home: 0, stars: .9,
    sheet: { ...FS, lit: sun, ink: 1 - .85 * sun, glow: true, header: span(t, tTw - .1, tTw + .35), lines: [],
      box: { glow: .42 * span(t, tBox - .05, tBox + .35) * (1 - .4 * span(t, tHours + .8, tHours + 1.6)) + .2 * pulse(t, tHours - .05, .6) },
      ghost: smooth(span(t, tCh - .1, tCh + .3)) * (1 - smooth(span(t, tCh + .7, tCh + 1.15))) },
    you: null });
  const ya = 1 - smooth(span(t, tFour + .4, tFour + 1.2));   // you, small on the walkway; you sink out of the frame as the camera closes in
  if (ya > 0) K.view(ctx, c, 1, () => { ctx.save(); ctx.globalAlpha *= ya; K.you(ctx, 958 - 6 * (t - s.a), WORLD.gy, 118, { view: 'back', walk: K.walkPhase(40 * (t - s.a), 118), back: .95, look: .25 }); ctx.restore(); });
  // "each one a no": a light runs down the four lines, one after another
  K.view(ctx, c, .4, () => {
    const g = K.sheetGeom(FS.x, FS.y, FS.w);
    for (let i = 0; i < 4; i++) { const k = pulse(t, each - .1 + i * .2, .55); if (k <= 0) continue; const r = g.lines[i];
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(SHEET.halo, .32 * k); ctx.beginPath(); ctx.roundRect(r[0], r[1] + r[3] * .12, r[2], r[3] * .76, 6); ctx.fill(); ctx.restore(); }
  });
}
const sheetF = (t, s) => { const c = camF(t, s), g = K.sheetGeom(FS.x, FS.y, FS.w); return K.viewRect(c, .4, g.x0, g.y0, g.w, g.h); };

// ================================================================ G  S.06–S.07: TODAY · lines 1–3 become pins on the map; the sheet → the clock
const MAP = { x: 700, y: 440, w: 1560, lon0: 0 };
const GS = { x: 1600, y: 470, w: 300 }, GG = K.sheetGeom(GS.x, GS.y, GS.w), GSR = [GG.x0, GG.y0, GG.w, GG.h];
const PINS = [
  { n: 1, lon: -102.5, lat: 23.6, label: 'MEXICO', align: 'right' },
  { n: 2, lon: 103.8, lat: 1.35, label: 'SINGAPORE' },
  { n: 3, lon: 10.4, lat: 51.2, label: 'GERMANY' },
  { n: 3, lon: -74, lat: 40.7, label: 'U.S. EAST COAST', align: 'right' },
];
function flight(t, t0, from, to, dur = .95) {   // a tab that lifts off a sheet line and flies on an arc to a pin; returns null before / after
  const u = span(t, t0, t0 + dur); if (u <= 0) return { u: 0, r: from }; const e = quartIO(u);
  const cx = lerp(from[0] + from[2] / 2, to[0], e), cy = lerp(from[1] + from[3] / 2, to[1], e) - 170 * Math.sin(Math.PI * e), w = lerp(from[2], 20, e), h = lerp(from[3], 20, e);
  return { u, e, r: [cx - w / 2, cy - h / 2, w, h] };
}
function drawG(ctx, t, s) {
  const tEx = s.w('already exist'), tFo = s.w('fourth'), tS7 = s.r('S.07');
  const push = 1 + .03 * sineIO(span(t, s.a, s.a + 6)) + .015 * sineIO(span(t, s.a + 4, s.a + 9));
  K.ground(ctx, t, { glow: [760, 470, 1100, .34], stars: 30, seed: 29 });
  ctx.save(); zoomAt(ctx, push, 700, 470);
  const dep = [s.a + .9, s.a + 1.15, s.a + 1.4], land = dep.map((d) => d + .95);
  const pinU = (i) => span(t, land[Math.min(i, 2)] - .05, land[Math.min(i, 2)] + .35);
  const m = K.worldMap97(ctx, t, { ...MAP, u: 1, dim: .1,
    pins: PINS.map((p, i) => ({ lon: p.lon, lat: p.lat, label: p.label, col: CH[p.n].col, u: pinU(i), align: p.align, size: 22 })) });
  caps(ctx, 'THREE ALREADY EXIST', 560, 806, span(t, tEx - .05, tEx + .4) * (1 - span(t, tFo - .3, tFo)), { size: 28, col: P.cream, align: 'center', spacing: .24 });
  caps(ctx, 'THE FOURTH: STILL BEING FOUGHT OVER', 560, 806, span(t, tFo + .05, tFo + .5), { size: 28, col: P.cream, align: 'center', spacing: .24 });
  ctx.restore();
  // the sheet at the side; it shrinks into the clock corner at S.07 (lands on K.hudGeom() when the clock rises: hud SHOW = S.07 + 1.6 s)
  const tLand = tS7 + 1.6, sk = quartIO(span(t, tLand - .85, tLand)), fade = 1 - smooth(span(t, tLand - .15, tLand + .15));
  const sx = lerp(GS.x, K.HUD.x, sk), sy = lerp(GS.y, K.HUD.y, sk), sw = lerp(GS.w, K.HUD.w, sk);
  if (fade > 0) K.timesheet(ctx, t, { x: sx, y: sy + drift(t, 2, 3) * (1 - sk), w: sw, lit: .12 * (1 - span(t, s.a, s.a + .8)), ink: 1, a: fade, q4: span(t, tFo - .05, tFo + .4) });
  // the tabs: lines 1–3 lift off and fly to their pins (line 3 splits in two on the way)
  for (let i = 0; i < 3; i++) {
    const ln = GG.lines[i], col = CH[i + 1].col, targets = i < 2 ? [m.pt(PINS[i].lon, PINS[i].lat)] : [m.pt(PINS[2].lon, PINS[2].lat), m.pt(PINS[3].lon, PINS[3].lat)];
    targets.forEach((p0, k) => {
      const p = zp(p0, push, 700, 470), f = flight(t, dep[i] + k * .06, ln, p); if (f.u <= 0 || f.u >= 1) return;
      ctx.save(); ctx.globalAlpha *= clamp(f.u * 6) * (1 - smooth(span(f.u, .85, 1)));
      ctx.fillStyle = rgba(col, .9); ctx.beginPath(); ctx.roundRect(f.r[0], f.r[1], f.r[2], f.r[3], Math.min(f.r[3] / 2, 10)); ctx.fill();
      halo(ctx, f.r[0] + f.r[2] / 2, f.r[1] + f.r[3] / 2, 40 + f.r[2] * .2, .4, col, GOLD.core);
      if (f.e < .5) T(ctx, String(i + 1), f.r[0] + f.r[2] * .1, f.r[1] + f.r[3] * .7, { size: f.r[3] * .6, serif: true, col: SHEET.ink, a: 1 - f.e * 2 });
      ctx.restore();
    });
  }
}

export default async function c02(Tm, R) {
  const A = { id: 'M.01', out: { k: 'fn', lead: .3, dur: 1.25, fn: K.revealFn((t) => fieldR(t, A.h), { pushA: 1.04, radius: 12, edge: GOLD.core }) }, draw: drawA };
  const C = { id: 'M.07', pre: .25, out: { k: 'fn', lead: .35, dur: 1.5, fn: irisFn((t) => irisC(t, C.h), { pushA: .45, ease: sineIO }) }, draw: drawC };
  const D = { id: 'M.08', pre: .35, out: { k: 'portal', lead: .5, dur: 2.1, ease: K.trapEase(.3), zlin: .45, dimA: .85, dimFrom: .08, dimCol: NIGHT.a, fadeTo: .2, radius: 6, win: (t, s) => slotD(t, s) }, draw: drawD };
  const E = { id: 'M.09', pre: .85, out: { k: 'fn', lead: .1, dur: 1.25, fn: B.revealFn1((t) => sheetE(t, E.h), { pushA: 1.03, radius: 18, edge: SHEET.halo, fade: .3 }) }, draw: drawE };
  const F = { id: 'S.02', pre: -.72, out: { k: 'fn', lead: .45, dur: 1.45, fn: K.shrinkFn((t) => sheetF(t, F.h), GSR, { ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 12 }) }, draw: drawF };
  const G = { id: 'S.06', pre: .1, out: { k: 'fn', lead: .5, dur: 1.3, fn: K.lineOutFn(1) }, draw: drawG };
  return [A, C, D, E, F, G];
}
