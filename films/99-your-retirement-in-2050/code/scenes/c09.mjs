// Film 99 · c09 HOW SOON (5.01–5.15, B3). Nine shots + the C4 clip, each one continuous scene:
// S9a '5.01' THE PATH (5.01–5.04): c08's gold line is the path: HOW SOON COULD THIS START? · SOONER THAN YOU'D THINK; a light runs it once
//    and lights TODAY · 2030 · 2035 · 2040 · 2050 (every year a SCENARIO card): ONE POSSIBLE PATH · A SCENARIO. The camera glides to 2030: the
//    U.S. trust fund (a tank) drains toward EMPTY (projected 2032, Trustees 2026); the first countries write A FIXED A.I. SHARE into pension
//    law; its gold pipe runs down.                      carrier: TILT down the pipe →
// S9b '5.05' MACHINES PAY IN (5.05–5.06): the H.14 floor again (each pay slip drops a coin into the PENSION box, the helper works beside them):
//    the empty coin slot beside the helper fills (WOW) and its coin drops into the box; the camera pans right to 2035: a coin rises out of the
//    box onto a home care aide's pay slip: PAID LIKE A SKILLED PROFESSIONAL.   carrier: PORTAL into her pay slip →
// S9d '5.07' JAPAN 2040 (5.07–5.08): a care home at dusk: residents in armchairs, young carers sitting with them, helpers carrying the linen
//    in the back (machines lift things, never a person: REGELN §1.9); +570,000 CARE WORKERS NEEDED BY 2040 (MHLW 2024, a projection); 5.08 the
//    room shrinks into a 16:9 frame beside the name card ANDREW J. SCOTT.   carrier: openFn (the clip opens out of the frame) →
// C4  the clip (original footage)                       carrier: PULL into the TODAY card of S9e →
// S9e '5.09' TODAY: "None of this has to wait."; the card THE NEXT 12 MONTHS (12 cells fill on "within twelve months").   carrier: PORTAL →
// S9f '5.10' THE MEETING (from above, starts 1.3 s into 5.10): the pension fund's seat at the table; it owns a slice of the A.I. disc; its
//    voting card rises gold: VOTES FOR THE PEOPLE IT PAYS (gold lines to the people it pays).   carrier: the gold card becomes your letter →
// S9g '5.11' YOUR LETTER: you (yellow coat, today) beside a big page: TO: YOUR PENSION FUND · How do you vote?   carrier: PORTAL past it →
// S9h '5.12' THE TEMPLATE: Bolivia's law of 2007 (30 % of the gas tax → a pension for all over 60) beside a draft A FIXED SHARE FOR PENSIONS
//    (the number left blank); the A.I. economy below, still being divided up.   carrier: PULL into a notice on a town board →
// S9i '5.13' THE TIME BANK (5.13–5.14): a new notice TIME BANK · GIVE AN HOUR, GET AN HOUR is pinned; it becomes the hours account of
//    ZEITVORSORGE ST. GALLEN (VOLUNTEERS 50+, +1 HOUR, the city's guarantee) beside Switzerland.   carrier: IRIS out of the hour ring →
// S9k '5.15' THE COURTYARD (today, night): you call the neighbour in the round lit window across the court; your sibling comes; the two of
//    you each draw half of an hour ring.   Hand-over to c10 (6.01): circleMatch — the round lit window → the round sunlit stairwell window of
//    2050 (HS.win in houseCam10, the camera c10's S10a uses).
import * as K from '../lib/f99_kit.mjs';
import { sayLine, lab, shade, camApply, camPt, camKeys, pathLine, PATH_Y, armchair, seated, tank, houseCam10, irisSoft } from '../lib/f99_b3.mjs';
import { openFn, clipShot } from './clips99.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, bump, caps, capsW, big, T, measure, drift, prng, halo, rad, lin,
  GOLD, CYAN, STEEL, INK, NIGHT, PAPER, SUN, VIOLET, ROOM, HS } = K;

// ---------------------------------------------------------------- local drawing helpers
// a gold pipe along a polyline, drawn up to fraction u of its length; gold drops flow along it (s0 = where this piece starts in the pipe's
// whole length, so the flow continues across the tilt from S9a into S9b)
function pipe(ctx, pts, u, t, s0 = 0) {
  const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  const at = (s) => { let i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const f = clamp(s / seg[i]); return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; };
  const Lu = L * clamp(u); if (Lu <= 0) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let s = 0; for (let i = 1; i < pts.length; i++) { if (s + seg[i - 1] <= Lu) { ctx.lineTo(pts[i][0], pts[i][1]); s += seg[i - 1]; } else { const p = at(Lu); ctx.lineTo(p[0], p[1]); break; } } };
  ctx.strokeStyle = rgba(GOLD.shade, .9); ctx.lineWidth = 10; path(); ctx.stroke();
  ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 4; path(); ctx.stroke();
  if (u < 1) { const p = at(Lu); halo(ctx, p[0], p[1], 46, .7, GOLD.lit, GOLD.core); }
  // the flow: drops every 70 px moving at 260 px/s (global phase)
  const ph = (t * 260) % 70;
  for (let g = Math.ceil((s0 - ph) / 70) * 70 + ph; g < s0 + Lu; g += 70) { const s = g - s0; if (s < 0) continue; const p = at(s); ctx.fillStyle = rgba(GOLD.core, .85); ctx.beginPath(); ctx.arc(p[0], p[1], 3.4, 0, 7); ctx.fill(); }
  ctx.restore();
}
// a paper notice pinned to a board (centre-rotated); o { rot, a, bars (grey lines), title (serif), sub (caps), pin 0..1, col, ink }
function notice(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + w / 2, y + h / 2); ctx.rotate((o.rot ?? 0) + drift(t, .003, x * .01)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(8, 12, w, h);
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, o.col || PAPER.lit], [.7, o.col || PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 4); ctx.fill();
  const r = prng(Math.round(x + y)); let yy = o.title ? 70 : 34;
  if (o.title) T(ctx, o.title, w / 2, 58, { size: o.ts ?? 34, serif: true, col: o.ink || PAPER.ink, align: 'center' });
  if (o.sub) { T(ctx, o.sub, w / 2, 96, { size: 16, weight: 600, col: PAPER.ink2, align: 'center', spacing: .16 }); yy = 124; }
  ctx.fillStyle = rgba(PAPER.ink2, .28); for (let i = 0; i < (o.bars ?? 3); i++) { if (yy > h - 18) break; ctx.fillRect(22, yy, (w - 44) * (.55 + .4 * r()), 7); yy += 20; }
  const pn = clamp(o.pin ?? 1); if (pn > 0) { const s = back(pn); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.arc(w / 2 + 3, 12, 8 * s, 0, 7); ctx.fill(); ctx.fillStyle = o.pinCol || mixHex(GOLD.base, P.cream, .2); ctx.beginPath(); ctx.arc(w / 2, 9, 7 * s, 0, 7); ctx.fill(); }
  ctx.restore();
}
// a person seen from above at a table (round head, shoulders), facing angle ang (rad) toward the table; o { col, hair, gold 0..1 (a gold rim) }
function seatTop(ctx, x, y, ang, t, o = {}) {
  const g = clamp(o.gold ?? 0), coat = mixHex(o.col || mixHex(P.ind2, P.blue0, .3), GOLD.base, .55 * g);
  if (g > 0) halo(ctx, x, y, 90, .45 * g, GOLD.lit, GOLD.core);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang + drift(t, .03, x * .02));   // local +x = toward the table
  ctx.fillStyle = rgba(P.night0, .4); ctx.beginPath(); ctx.roundRect(-40, -30, 76, 70, 14); ctx.fill();
  ctx.fillStyle = mixHex(NIGHT.d, STEEL.deep, .3); ctx.beginPath(); ctx.roundRect(-46, -34, 40, 68, 10); ctx.fill();   // the chair
  ctx.fillStyle = mixHex(coat, P.night0, .2); for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(-2, s * 24 - 7, 34, 14, 7); ctx.fill(); }   // forearms on the table
  ctx.fillStyle = coat; ctx.beginPath(); ctx.roundRect(-22, -32, 30, 64, 14); ctx.fill();                                  // shoulders
  ctx.fillStyle = o.hair || '#0d1236'; ctx.beginPath(); ctx.arc(-6, 0, 14, 0, 7); ctx.fill();                               // the head (from above)
  ctx.fillStyle = rgba(P.cream, .12); ctx.beginPath(); ctx.arc(-9, -4, 6, 0, 7); ctx.fill();
  ctx.restore();
}

export default async function c09(Tm, R) {
  const w = (ph, after = 0) => Tm.G(ph, 0, after);
  const r = (id) => R[id];

  // ================================================================ S9a THE PATH → 2030 (5.01–5.04)
  const tHow = r('5.01'), tSoon = w('soon', tHow), tCould = w('could', tHow), tThis = w('this start', tHow), tStart = w('start', tHow);
  const tSooner = r('5.02'), tHere = r('5.03'), tPoss = w('possible', tHere), tPath = w('path', tHere);
  const tAround = r('5.04'), tAm = w("America's trust", tAround), tTrust = w('trust fund', tAround), tDry = w('dry', tAround);
  const tFirst = w('first countries', tAround), tWrite = w('write', tFirst), tPenLaw = w('pension law', tFirst), tLaw = w('law', tPenLaw);
  const STOPS = [['TODAY', 200], [2030, 453], [2035, 770], [2040, 1087], [2050, 1720]];
  const headX = (t) => lerp(200, 1720, sineIO(span(t, tHere - .1, tPath + .45)));   // a light runs the path once; each stop lights as it passes
  const zoomA = (t) => sineIO(span(t, tAround - .4, tAround + 1.5));
  const camA = (t) => { const e = zoomA(t), dk = span(t, tHow + .4, tHow + 2.4);   // starts exactly on c08's last frame (no drift at the seam)
    return { z: Math.exp(lerp(0, Math.log(1.6), e)) * (1 + .004 * dk * Math.sin(t * .4)), cx: lerp(960, 615, e) + drift(t, 5, 1) * dk, cy: lerp(540, 522, e) + drift(t, 3, 3) * dk }; };
  const LAWD = { x: 1000, y: 272, w: 440, h: 330 };
  const S9a = { id: '5.01', out: { k: 'fn', lead: .5, dur: 1.3, fn: K.tilt({ dir: 1 }) },
    draw(ctx, t, s) {
      K.ground(ctx, t);
      const c = camA(t), zE = zoomA(t), seg = span(t, tHere - .2, tHere + .6), hx = headX(t), run = span(t, tHere - .1, tPath + .45);
      ctx.save(); camApply(ctx, c);
      pathLine(ctx, 1, { a: 1 - .6 * seg });
      if (seg > 0) { ctx.fillStyle = rgba(GOLD.lit, .6 * seg); ctx.fillRect(200, PATH_Y, 1520, 3); }
      if (t > tHere - .1) { ctx.fillStyle = rgba(GOLD.core, .8); ctx.fillRect(200, PATH_Y, hx - 200, 3); }
      if (run > 0 && run < 1) halo(ctx, hx, PATH_Y + 1, 110, .85 * Math.sin(Math.PI * run), GOLD.lit, GOLD.core);
      STOPS.forEach(([yr, x], i) => {
        const p = i === 0 ? span(t, tHere - .15, tHere + .3) : clamp((hx - x + 30) / 90); if (p <= 0) return; const e = expoOut(p);
        ctx.fillStyle = P.night0; ctx.beginPath(); ctx.arc(x, PATH_Y + 1.5, 12 * e, 0, 7); ctx.fill();
        ctx.fillStyle = i === 0 ? P.cream : GOLD.lit; ctx.beginPath(); ctx.arc(x, PATH_Y + 1.5, 8 * e, 0, 7); ctx.fill();
        if (p < 1) halo(ctx, x, PATH_Y + 1, 70, .7 * Math.sin(Math.PI * p), GOLD.lit, GOLD.core);
        const al = i === 1 ? 1 : 1 - zE;   // zoomed to 2030: the other years sink away (by their mask: canvas shadows ignore globalAlpha)
        if (i === 0) caps(ctx, 'TODAY', x, PATH_Y + 46, p * al, { size: 24, col: P.cream, align: 'center', spacing: .3 });
        else K.scenCard(ctx, yr, x, PATH_Y - 72, p * al, { size: 52 });
      });
      ctx.restore();
      // ---- type: the question, the answer, the card (screen space)
      const qo = 1 - span(t, tHere - .7, tHere - .2);
      sayLine(ctx, t, [['How', tHow], ['soon', tSoon], ['could', tCould], ['this', tThis], ['start?', tStart]], 960, 330, 84, { align: 'center', out: qo });
      caps(ctx, "SOONER THAN YOU'D THINK", 960, 424, span(t, tSooner - .1, tSooner + .4) * qo, { size: 34, col: GOLD.lit, align: 'center', spacing: .3 });
      const cu = span(t, tPoss - .15, tPoss + .4) * (1 - span(t, tAround - .35, tAround + .15));
      if (cu > 0) { const wC = capsW('ONE POSSIBLE PATH', 30, .3) + 90; ctx.save(); ctx.globalAlpha *= cu; ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(GOLD.lit, .75); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(960 - wC / 2, 296, wC, 124, 26); ctx.stroke(); ctx.restore();
        caps(ctx, 'ONE POSSIBLE PATH', 960, 350, cu, { size: 30, col: P.cream, align: 'center', spacing: .3 });
        caps(ctx, 'A SCENARIO', 960, 394, span(t, tPoss + .05, tPoss + .5) * (1 - span(t, tAround - .35, tAround + .15)), { size: 24, col: GOLD.lit, align: 'center', spacing: .34 }); }
      // ---- 2030: the trust fund drains toward EMPTY (still above it), the first countries write the A.I. share into pension law
      const s0 = camPt(c, 453, PATH_Y), tk = span(t, tAm - .25, tAm + .5);
      if (tk > 0) { const tx = s0[0] - 400, ty = s0[1] - 430, lv = lerp(.36, .12, sineIO(span(t, tTrust, tDry + .6)));
        tank(ctx, tx, ty, 120, 250, t, { u: tk, level: lv });
        caps(ctx, "AMERICA'S TRUST FUND", tx + 60, ty - 30, tk, { size: 24, col: P.cream, align: 'center', spacing: .26 });
        caps(ctx, 'SOCIAL SECURITY (OASI)', tx + 60, ty + 286, tk, { size: 18, col: INK.sub, align: 'center', spacing: .2 });
        caps(ctx, 'EMPTY IN 2032 · PROJECTED', tx + 60, ty + 318, span(t, tDry - .25, tDry + .3), { size: 20, col: STEEL.lit, align: 'center', spacing: .22 });
        K.source(ctx, 'SOCIAL SECURITY TRUSTEES REPORT · 9 JUN 2026 · OASI TRUST FUND', tk); }
      for (let k = 2; k >= 1; k--) K.doc(ctx, t, { x: LAWD.x + k * 34, y: LAWD.y - k * 26, w: LAWD.w, h: LAWD.h, u: span(t, tFirst - .3 + (2 - k) * .14, tFirst + .45 + (2 - k) * .14), rot: .035 * k, head: 'PENSION LAW', lines: [null, null, null, null], seed: 3 + k, a: .92 });
      K.doc(ctx, t, { ...LAWD, u: span(t, tWrite - .3, tWrite + .45), rot: -.015, head: 'PENSION LAW · 2030', title: 'A fixed A.I. share', titleSize: 40, lines: ['→ into pensions', null], size: 30, marks: [{ line: 0, u: span(t, tPenLaw - .1, tPenLaw + .45) }], seed: 7 });
      K.stamp(ctx, 'LAW', LAWD.x + 345, LAWD.y + 268, span(t, tLaw - .08, tLaw + .3), { size: 38, col: mixHex(GOLD.shade, PAPER.ink, .25), rot: -.14 });
      // the pipe: from the law down, along, and down out of the frame (the tilt follows it to the PENSION box)
      const pu = span(t, tPenLaw - .15, tLaw + .45); if (pu > 0) pipe(ctx, [[LAWD.x + 300, LAWD.y + LAWD.h - 4], [LAWD.x + 300, 712], [1640, 712], [1640, 1120]], pu, t, 0);
    } };

  // ================================================================ S9b MACHINES PAY IN → 2035 (5.05–5.06)
  const tFor5 = r('5.05'), tFirstT = w('first time', tFor5), tMach = w('machines pay', tFor5), tPayIn = w('pay in', tFor5);
  const tBy35 = r('5.06'), t2035 = w('2035', tBy35), tMoney = w('money lets', tBy35), tHome = w('home care', tBy35), tAides = w('aides', tBy35), tEarn = w('earn like', tAides), tSkilled = w('skilled', tBy35);
  const FL = 820, WK = [360, 560, 760, 960, 1160], MX = 1370, BX = 1640, AIDE = 2230, SLIP = [AIDE - 112, FL - 178];
  const land = tPayIn + .5;
  const panX = (t) => -860 * sineIO(span(t, tBy35 - .3, t2035 + .75));
  const slipW = (t) => lerp(78, 112, sineIO(span(t, tAides - .05, tAides + .6)));
  const slipAt = (t) => [SLIP[0] + panX(t), SLIP[1] + drift(t, 2, 7)];
  const S9b = { id: '5.05', out: { k: 'portal', lead: .55, dur: 1.55, ease: sineIO, win: (t) => { const p = slipAt(t); return [p[0] - 160, p[1] - 90, 320, 180]; }, fadeTo: .3 },
    draw(ctx, t, s) {
      K.ground(ctx, t);
      const px = panX(t), pz = 1 + .05 * sineIO(span(t, tFirstT - .3, tMach + .6)) * (1 - sineIO(span(t, tBy35 - .3, t2035 + .75)));
      ctx.save(); K.zoomAt(ctx, pz, MX + 120, FL - 200); ctx.translate(px, 0);
      ctx.fillStyle = rgba(INK.sub, .4); ctx.fillRect(200, FL, 2700, 2);
      pipe(ctx, [[BX, -40], [BX, FL - 158]], 1, t, 870);
      const fill = .3 + .16 * span(t, tFor5 - .5, tFor5 + 6) + .12 * span(t, land - .05, land + .4) - .08 * span(t, tMoney - .1, tMoney + .4);
      K.pensionBox(ctx, BX, FL, 220, t, { fill });
      const bg = bump(t, land - .05, 1.3); if (bg > 0) halo(ctx, BX, FL - 90, 280, .6 * bg, GOLD.lit, GOLD.core);
      // the workers (as in H.14): each pay slip drops a coin into the box, again and again
      WK.forEach((x, i) => { K.person(ctx, x, FL, 220, { pose: 'stand', dir: 1, look: .1 + drift(t, .04, i), light: 1, back: .35, long: i % 2 === 1, armR: [.9 + .1 * Math.sin(t * 1.3 + i), 1.6] });
        K.paySlip(ctx, x, FL - 300 + drift(t, 3, i), 86, t, { text: 'PAY', rot: -.06 + i * .03 });
        const per = 1.8, p = ((t - tFor5 - i * .33) % per + per) % per / per; if (p < .75) { const e = p / .75, cx = lerp(x, BX - 20, e), cy = lerp(FL - 280, FL - 160, e) - Math.sin(Math.PI * e) * 160; K.coin(ctx, cx, cy, 13, { a: clamp(e * 6) * (1 - span(e, .9, 1)), tilt: .4 * Math.sin(t * 5 + i) ** 2 }); } });
      // the helper works beside them: FOR THE FIRST TIME its empty coin slot fills (WOW) and the coin drops into the box
      K.helper(ctx, MX, FL, 200, t, { carry: 'crate', step: t * 2.2 });
      const mc = [MX + 120, FL - 200], fu = span(t, tMach - .12, tMach + .32), fl = span(t, tPayIn - .08, land);
      if (fu < 1) { ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = rgba(CYAN.body, .6 * (1 - fu)); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mc[0], mc[1], 13, 0, 7); ctx.stroke(); ctx.restore(); }
      if (fu > 0 && fl < 1) { const e = sineIO(fl), x = lerp(mc[0], BX - 10, e), y = lerp(mc[1], FL - 160, e) - Math.sin(Math.PI * e) * 150;
        halo(ctx, x, y, 130, .9 * bump(t, tMach - .12, 1.4), GOLD.lit, GOLD.core);
        const rp = span(t, tMach - .05, tMach + .75); if (rp > 0 && rp < 1) { ctx.strokeStyle = rgba(GOLD.lit, .8 * (1 - rp)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(mc[0], mc[1], 16 + 90 * expoOut(rp), 0, 7); ctx.stroke(); }
        K.coin(ctx, x, y, 13 * back(fu) * (1 + .45 * bump(t, tMach - .1, .8)), { tilt: fl > 0 ? .35 * Math.sin(t * 6) ** 2 : 0 }); }
      if (t > land + .3) { const per = 1.8, p = ((t - land - .3) % per) / per; if (p < .75) { const e = p / .75, x = lerp(mc[0], BX - 10, e), y = lerp(mc[1], FL - 160, e) - Math.sin(Math.PI * e) * 150; K.coin(ctx, x, y, 13, { a: clamp(e * 6) * (1 - span(e, .9, 1)), tilt: .4 * Math.sin(t * 5) ** 2 }); } }
      // 2035: a home care aide; a coin rises out of the box onto her pay slip (the money reaches the care work)
      halo(ctx, AIDE - 40, FL - 200, 420, .32, GOLD.lit, GOLD.shade);
      K.carer(ctx, AIDE, FL, 300, t, { dir: -1, look: .06 + drift(t, .03, 4), armR: [1.05, 1.3], back: .3 });
      const [sx, sy] = [SLIP[0], SLIP[1] + drift(t, 2, 7)], sw = slipW(t);
      const k2 = span(t, tMoney - .15, tAides + .05), hit = bump(t, tAides, 1.2);
      if (hit > 0) halo(ctx, sx, sy, 150, .7 * hit, GOLD.lit, GOLD.core);
      K.paySlip(ctx, sx, sy, sw, t, { text: 'PAY', rot: .06 });
      if (k2 > 0 && k2 < 1) { const e = sineIO(k2), x = lerp(BX, sx, e), y = lerp(FL - 170, sy - 8, e) - Math.sin(Math.PI * e) * 230; K.coin(ctx, x, y, 15, { a: clamp(k2 * 8) * (1 - span(k2, .92, 1)), tilt: .4 * Math.sin(t * 5) ** 2 }); }
      ctx.restore();
      // ---- type
      lab(ctx, t, 'FOR THE FIRST TIME', MX + px, 300, tFirstT - .05, tBy35 - .4, { size: 28, align: 'center', spacing: .3 });
      lab(ctx, t, 'MACHINES PAY IN', MX + px, 350, tMach - .1, tBy35 - .4, { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
      K.scenCard(ctx, 2035, 1960 + px, 300, span(t, t2035 + .15, t2035 + .9) * (1 - span(t, t507 - .75, t507 - .35)), { size: 96 });
      lab(ctx, t, 'HOME CARE AIDE', AIDE + px, 436, tHome - .1, t507 - .75, { size: 26, align: 'center', spacing: .3 });
      lab(ctx, t, 'PAID LIKE A SKILLED PROFESSIONAL', AIDE + px, 482, tEarn - .1, t507 - .75, { size: 26, col: GOLD.lit, align: 'center', spacing: .26 });
    } };

  // ================================================================ S9d JAPAN 2040 → the name card (5.07–5.08)
  const t507 = r('5.07'), t2040 = w('2040', t507), tJapan = w('Japan finds', t507), tHalf = w('half a million', t507), tCareW = w('care workers', tHalf), tMachL = w('machines doing', tHalf);
  const tEcon = r('5.08'), tAndrew = w('Andrew', tEcon), C4 = Tm.clip('C4');
  const FR = [940, 250, 860];   // the 16:9 frame the clip opens out of
  const GROUPS = [[400, 1], [960, -1], [1520, -1]];
  const helpersJP = (t) => [   // two helpers carry the linen along the back (they never come near a person)
    { x: lerp(1560, 520, sineIO(span(t, t507 - .5, tEcon + 1.5))), y: 655, h: 118, dir: -1 },
    { x: lerp(330, 1180, sineIO(span(t, t2040 - 1, tEcon + 3))), y: 668, h: 128, dir: 1 } ];
  function roomJP(ctx, t) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, 650, [[0, mixHex(ROOM.wall, NIGHT.a, .35)], [1, ROOM.wallLit]]); ctx.fillRect(-W, -H, W * 3, 650 + H);
    const [wx, wy, ww, wh] = [520, 120, 880, 380];
    ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
    ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex(NIGHT.b, VIOLET.a, .4)], [.65, mixHex(VIOLET.b, SUN.deep, .35)], [1, mixHex(SUN.deep, SUN.gold, .4)]]); ctx.fillRect(wx, wy, ww, wh);
    K.stars(ctx, 40, 26, t, [wx, wy, ww, wh * .35], .35);
    const rr = prng(240); for (let x = wx - 20; x < wx + ww + 20; x += 36 + rr() * 26) { const hh = 50 + rr() * 140, bw = 28 + rr() * 30; ctx.fillStyle = mixHex(VIOLET.a, NIGHT.c, .35); ctx.fillRect(x, wy + wh - hh, bw, hh); for (let k = 0; k < 4; k++) if (rr() < .55) { ctx.fillStyle = rgba(SUN.hot, .45 + .25 * rr()); ctx.fillRect(x + 4 + rr() * (bw - 10), wy + wh - hh + 8 + rr() * (hh - 16), 5, 7); } }
    ctx.restore();
    ctx.fillStyle = mixHex(NIGHT.a, ROOM.wood, .3); ctx.fillRect(wx - 14, wy - 14, ww + 28, 14); ctx.fillRect(wx - 14, wy + wh, ww + 28, 18); ctx.fillRect(wx - 14, wy, 14, wh); ctx.fillRect(wx + ww, wy, 14, wh);
    for (const k of [1, 2, 3]) ctx.fillRect(wx + ww * k / 4 - 4, wy, 8, wh);
    // sideboards with folded linen along the back wall
    for (const [x0, x1] of [[120, 470], [1450, 1800]]) { ctx.fillStyle = lin(ctx, 0, 560, 0, 650, [[0, ROOM.woodLit], [1, ROOM.wood]]); ctx.fillRect(x0, 566, x1 - x0, 84); ctx.fillStyle = rgba(GOLD.lit, .22); ctx.fillRect(x0, 566, x1 - x0, 2);
      for (let i = 0; i < 4; i++) { ctx.fillStyle = mixHex(PAPER.body, VIOLET.b, .35 + .1 * (i % 2)); ctx.fillRect(x0 + 30 + i * 80, 540 - (i % 2) * 10, 60, 26 + (i % 2) * 10); } }
    // the floor, two lamps
    ctx.fillStyle = lin(ctx, 0, 650, 0, H, [[0, mixHex(ROOM.floor, ROOM.wood, .4)], [1, ROOM.floor]]); ctx.fillRect(-W, 650, W * 3, H);
    ctx.fillStyle = rgba(GOLD.lit, .16); ctx.fillRect(-W, 650, W * 3, 2);
    for (const lx of [210, 1720]) { ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .35); ctx.fillRect(lx - 3, 420, 6, 420); ctx.beginPath(); ctx.moveTo(lx - 50, 430); ctx.lineTo(lx + 50, 430); ctx.lineTo(lx + 32, 370); ctx.lineTo(lx - 32, 370); ctx.closePath(); ctx.fillStyle = mixHex(PAPER.body, GOLD.base, .45); ctx.fill();
      halo(ctx, lx, 420, 420, .4 + .03 * Math.sin(t * 1.7 + lx), GOLD.lit, GOLD.core); }
    // the helpers in the back (the lifting is theirs)
    for (const hp of helpersJP(t)) K.helper(ctx, hp.x, hp.y, hp.h, t, { carry: 'crate', step: t * 5.5 + hp.x * .01, dir: hp.dir });
    // the residents in armchairs, a young carer sitting with each (people give the time)
    GROUPS.forEach(([gx, sd], i) => {
      armchair(ctx, gx, 840, 190, t);
      seated(ctx, gx, 834, 270, t, { kind: 'resident', dir: sd, lean: .04, cup: i === 1, light: 1 });
      const cx = gx + sd * 182, sY = 840 - 256 * .36, wc = mixHex(ROOM.woodLit, NIGHT.a, .2), wd = mixHex(ROOM.wood, NIGHT.a, .3);
      ctx.fillStyle = wd; for (const q of [-1, 1]) ctx.fillRect(cx + q * 50 - 4, sY - 112, 8, 120);   // the back posts
      ctx.fillStyle = wc; ctx.fillRect(cx - 50, sY - 112, 100, 12); ctx.fillRect(cx - 58, sY - 2, 116, 12);   // the top rail, the seat
      ctx.fillStyle = wd; for (const q of [-1, 1]) ctx.fillRect(cx + q * 50 - 4, sY + 10, 8, 840 - sY - 10);
      seated(ctx, cx, 840, 256, t, { kind: 'carer', dir: -sd, lean: .14 + .03 * Math.sin(t * .7 + i), light: -sd });
    });
    halo(ctx, 960, 760, 900, .14, GOLD.lit, GOLD.shade);
  }
  const shrink = (t) => quartIO(span(t, tEcon - .35, tEcon + .95));
  const S9d = { id: '5.07', out: { k: 'fn', lead: .55, dur: .8, fn: openFn(FR) },
    draw(ctx, t, s) {
      const e = shrink(t), k = lerp(1, FR[2] / W, e), ox = lerp(0, FR[0], e), oy = lerp(0, FR[1], e);
      if (e > 0) K.ground(ctx, t);
      ctx.save(); ctx.beginPath(); ctx.roundRect(ox, oy, W * k, H * k, 10 * e); ctx.clip(); ctx.translate(ox, oy); ctx.scale(k, k);
      ctx.save(); K.zoomAt(ctx, 1 + .03 * sineIO(span(t, s.a, tEcon)), 960, 560); roomJP(ctx, t); ctx.restore();
      ctx.restore();
      if (e > 0) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .85 * e); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(ox, oy, W * k, H * k, 10 * e); ctx.stroke(); ctx.restore(); }
      // ---- type (fades before the frame shrinks)
      const to = 1 - span(t, tEcon - .6, tEcon - .15);
      if (to > 0) { ctx.save(); ctx.globalAlpha *= to;
        caps(ctx, 'JAPAN', 330, 372, span(t, tJapan - .1, tJapan + .35), { size: 30, col: P.cream, align: 'center', spacing: .34 });
        const nu = span(t, tHalf - .1, tHalf + .6); shade(ctx, 960, 290, 420, nu * .9);
        caps(ctx, 'CARE WORKERS NEEDED BY 2040', 960, 380, span(t, tCareW - .15, tCareW + .3), { size: 26, col: P.cream, align: 'center', spacing: .26 });
        K.source(ctx, 'NEED: MHLW (JAPAN), 12 JUL 2024 · A PROJECTION', nu);
        const hp = helpersJP(t)[0]; lab(ctx, t, 'MACHINES DO THE LIFTING', hp.x, hp.y - hp.h - 34, tMachL - .1, null, { size: 24, col: CYAN.body, align: 'center', spacing: .28 });
        ctx.restore(); }
      K.scenCard(ctx, 2040, 330, 236, span(t, t2040 - .1, t2040 + .6) * to, { size: 96 });
      K.bigNum(ctx, '+570,000', 960, 318, 120, span(t, tHalf - .1, tHalf + .6) * to, { align: 'center' });
      K.nameCard(ctx, 'Andrew J. Scott', 'ECONOMIST · CO-AUTHOR, “THE 100-YEAR LIFE”', 130, 540, span(t, tAndrew - .3, tAndrew + .7), { size: 64 });
    } };

  // ================================================================ C4 THE CLIP (original footage) → pulls back into the TODAY card
  const CARD = [560, 300, 800, 450];
  const SC4 = clipShot(Tm, R, 'C4', '5.09', { into: [CARD[0], CARD[1], CARD[2]] });

  // ================================================================ S9e TODAY: THE NEXT 12 MONTHS (5.09–5.10)
  const tNone = r('5.09'), tOf = w('of this has', tNone), tHas = w('has to wait', tNone), tTo = w('to wait', tNone), tWait = w('wait', tHas);
  const tWithin = r('5.10'), tTwelve = w('twelve months', tWithin);
  const S9e = { id: '5.09', out: { k: 'portal', lead: .5, dur: 1.5, ease: sineIO, win: [578, 318, 764, 430], radius: 8, fadeTo: .3 },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 520, 900, .5] });
      const z = 1 + .03 * sineIO(span(t, s.a - 1, s.a + 4)); ctx.save(); K.zoomAt(ctx, z, 960, 525);
      const [x, y, cw, ch] = CARD;
      ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 14, cw, ch, 10); ctx.fill();
      ctx.fillStyle = lin(ctx, x, y, x, y + ch, [[0, mixHex(NIGHT.b, P.blue0, .25)], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 10); ctx.fill();
      ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.stroke();
      caps(ctx, 'TODAY', x + 44, y + 60, 1, { size: 18, col: INK.sub, spacing: .3 });
      big(ctx, 'The next 12 months', 960, y + 170, 62, 1, { align: 'center' });
      // twelve cells: NOW lights on "none of this has to wait", the rest fill on "within twelve months"
      const n = 12, cs = 46, gap = 10, x0 = 960 - (n * (cs + gap) - gap) / 2, cy = y + 240;
      for (let i = 0; i < n; i++) { const f = i === 0 ? span(t, tWait - .2, tWait + .3) : span(t, tWithin - .1 + i * .06, tWithin + .25 + i * .06), cx = x0 + i * (cs + gap);
        ctx.fillStyle = rgba(STEEL.lit, .14); ctx.beginPath(); ctx.roundRect(cx, cy, cs, cs, 6); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.lineWidth = 1.5; ctx.stroke();
        if (f > 0) { const e = expoOut(f); ctx.fillStyle = rgba(GOLD.lit, .9 * f); ctx.beginPath(); ctx.roundRect(cx + cs / 2 - cs / 2 * e, cy + cs / 2 - cs / 2 * e, cs * e, cs * e, 6); ctx.fill(); if (f < 1) halo(ctx, cx + cs / 2, cy + cs / 2, 50, .5 * (1 - f), GOLD.lit, GOLD.core); } }
      caps(ctx, 'NOW', x0 + cs / 2, cy + cs + 38, span(t, tWait - .2, tWait + .3), { size: 18, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, '12 MONTHS', x0 + 11 * (cs + gap) + cs / 2, cy + cs + 38, span(t, tTwelve, tTwelve + .4), { size: 18, col: P.cream, align: 'center', spacing: .3 });
      ctx.restore();
      sayLine(ctx, t, [['None', tNone], ['of', tOf], ['this', tOf + .13], ['has', tHas], ['to', tTo], ['wait.', tWait, .95]], 960, 232, 72, { align: 'center', out: 1 - span(t, tTwelve + .3, tTwelve + .8) });
    } };

  // ================================================================ S9f THE MEETING, FROM ABOVE (5.10, from 1.3 s in)
  const tPF = w('pension fund', tWithin), tOwns = w('owns A.I.', tWithin), tVote = w('voting', tWithin), tInt = w('interest', tWithin), tPpl = w('people it', tWithin), tAsk = r('5.11');
  const TB = { x: 960, y: 420, w: 880, h: 300, r: 64 };   // a long boardroom table (from above)
  const camF = (t) => 1 + .045 * sineIO(span(t, tWithin, tAsk + .5));
  const fScr = (t, x, y) => { const z = camF(t); return [960 + (x - 960) * z + drift(t, 4, 1), 450 + (y - 450) * z + drift(t, 3, 2)]; };
  const fundCard = (t) => { const v = sineIO(span(t, tVote - .15, tVote + .55)), cw = lerp(40, 100, v), ch = cw * .7, [x, y] = [960, lerp(TB.y + TB.h / 2 - 34, 556, v)]; return { x, y, w: cw, h: ch, v }; };
  const LET = [820, 190, 600, 520];
  const S9f = { id: '5.10', pre: -1.3, out: { k: 'fn', lead: .6, dur: 1.25, fn: (ctx, u, dA, dB, t) => {
      dA(ctx); ctx.save(); ctx.globalAlpha *= sineIO(span(u, .55, .92)); dB(ctx); ctx.restore();
      const fc = fundCard(t), z = camF(t), [cx, cy] = fScr(t, fc.x, fc.y), e = quartIO(u), a0 = [cx - fc.w * z / 2, cy - fc.h * z / 2, fc.w * z, fc.h * z];
      const rx = lerp(a0[0], LET[0], e), ry = lerp(a0[1], LET[1], e), rw = lerp(a0[2], LET[2], e), rh = lerp(a0[3], LET[3], e), fade = 1 - K.smooth(span(u, .74, 1));   // the card dissolves into the letter over ~10 frames (a 4-frame fade popped)
      if (fade > 0) { ctx.save(); ctx.globalAlpha *= fade; ctx.fillStyle = rgba(P.night0, .4); ctx.fillRect(rx + 10, ry + 14, rw, rh);
        ctx.fillStyle = lin(ctx, rx, ry, rx + rw, ry + rh, [[0, mixHex(GOLD.lit, PAPER.lit, e)], [1, mixHex(GOLD.base, PAPER.body, e)]]); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 6); ctx.fill(); ctx.restore(); } } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 420, 900, .45] });
      const z = camF(t);
      ctx.save(); ctx.translate(drift(t, 4, 1), drift(t, 3, 2)); K.zoomAt(ctx, z, 960, 450);
      // the table (from above), the A.I. economy in the middle: the fund owns a slice of it
      const [tx0, ty0] = [TB.x - TB.w / 2, TB.y - TB.h / 2];
      ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(tx0 + 10, ty0 + 16, TB.w, TB.h, TB.r); ctx.fill();
      ctx.fillStyle = lin(ctx, tx0, ty0, tx0 + TB.w, ty0 + TB.h, [[0, mixHex(NIGHT.d, ROOM.woodLit, .45)], [1, mixHex(NIGHT.a, ROOM.wood, .4)]]); ctx.beginPath(); ctx.roundRect(tx0, ty0, TB.w, TB.h, TB.r); ctx.fill();
      ctx.strokeStyle = rgba(GOLD.lit, .22); ctx.lineWidth = 2; ctx.stroke();
      const own = span(t, tOwns - .1, tOwns + .5);
      K.econDisc(ctx, TB.x, TB.y, 86, t, { slices: [{ a0: Math.PI / 2 - .38, a1: Math.PI / 2 + .38, u: own, lift: 5 * sineIO(own) }] });
      // twelve seats (five along each side, one at each end); the fund sits in the middle of the near side (gold);
      // every other seat has a voting card in front of it
      const SEATS = [];
      for (let i = 0; i < 5; i++) { const x = TB.x + (i - 2) * 176; SEATS.push([x, ty0 + TB.h + 50, -Math.PI / 2, x, ty0 + TB.h - 34, 0, i === 2]); SEATS.push([x, ty0 - 50, Math.PI / 2, x, ty0 + 34, 0, false]); }
      SEATS.push([tx0 - 58, TB.y, 0, tx0 + 40, TB.y, Math.PI / 2, false], [tx0 + TB.w + 58, TB.y, Math.PI, tx0 + TB.w - 40, TB.y, Math.PI / 2, false]);
      SEATS.forEach(([sx, sy, ang, cx0, cy0, crot, fund], k) => {
        seatTop(ctx, sx, sy, ang, t, { gold: fund ? span(t, tPF - .1, tPF + .4) : 0, col: fund ? mixHex(P.ind2, GOLD.shade, .3) : undefined, hair: k % 3 === 1 ? '#c9c5d8' : '#0d1236' });
        if (fund) return;
        const v = span(t, tVote - .05 + k * .03, tVote + .45 + k * .03), cw = 40 * (1 + .25 * sineIO(v)), lift = 8 * sineIO(v);
        ctx.save(); ctx.translate(cx0, cy0 - lift); ctx.rotate(crot); ctx.fillStyle = rgba(P.night0, .4); ctx.fillRect(-cw / 2 + 3, -cw * .35 + 5 + lift, cw, cw * .7); ctx.fillStyle = mixHex(PAPER.body, STEEL.lit, .35 + .3 * v); ctx.fillRect(-cw / 2, -cw * .35, cw, cw * .7); ctx.restore(); });
      // the fund's card rises gold; lines run to the people it pays
      const fc = fundCard(t), gl = span(t, tVote - .1, tVote + .5);
      const pl = span(t, tInt - .2, tPpl + .5);
      const PPL = 9; for (let i = 0; i < PPL; i++) { const gx = 700 + i * 65, k = span(t, tInt - .25 + i * .05, tInt + .2 + i * .05); if (k <= 0) continue;
        const lk = span(t, tPpl - .3 + i * .04, tPpl + .2 + i * .04); if (lk > 0) { ctx.strokeStyle = rgba(GOLD.lit, .45 * lk); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(fc.x, fc.y + fc.h / 2); ctx.lineTo(lerp(fc.x, gx, sineIO(lk)), lerp(fc.y + fc.h / 2, 770, sineIO(lk))); ctx.stroke(); }
        K.figGlyph(ctx, gx, 828 + (1 - expoOut(k)) * 14, 60, GOLD.lit, { a: clamp(k * 2) * (.75 + .25 * pl) }); }
      if (gl > 0) halo(ctx, fc.x, fc.y, 130, .6 * gl, GOLD.lit, GOLD.core);
      ctx.save(); ctx.translate(fc.x, fc.y); ctx.rotate(drift(t, .02, 9)); ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(-fc.w / 2 + 5, -fc.h / 2 + 8, fc.w, fc.h);
      ctx.fillStyle = lin(ctx, -fc.w / 2, 0, fc.w / 2, 0, [[0, mixHex(PAPER.lit, GOLD.lit, gl)], [1, mixHex(PAPER.body, GOLD.base, gl)]]); ctx.beginPath(); ctx.roundRect(-fc.w / 2, -fc.h / 2, fc.w, fc.h, 4); ctx.fill(); ctx.restore();
      ctx.restore();
      lab(ctx, t, 'YOUR PENSION FUND', fScr(t, 960, 712)[0], fScr(t, 960, 712)[1], tPF - .05, null, { size: 24, col: GOLD.lit, align: 'center', spacing: .3 });
      lab(ctx, t, 'OWNS A.I. SHARES', 960, 156, tOwns - .1, tVote - .3, { size: 30, col: CYAN.body, align: 'center', spacing: .3 });
      lab(ctx, t, 'VOTES FOR THE PEOPLE IT PAYS', 960, 156, tInt - .15, null, { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  // ================================================================ S9g YOUR LETTER (5.11)
  const tYours = w('yours how', tAsk), tHowV = w('how it votes', tAsk), tVotes = w('votes', tHowV), tSo = w('so your own', tAsk), tFut = w('future', tSo), tOut = w('out', w('leaves you', tSo)), tGov = r('5.12');
  const TITLE = [['How', tHowV], ['do', tHowV + .1], ['you', tHowV + .2], ['vote?', tVotes, .9]];
  const BARS = [.92, .86, .9, .74, .5];
  function letter(ctx, t) {
    const [x, y, lw, lh] = LET; ctx.save(); ctx.translate(x + lw / 2, y + lh / 2); ctx.rotate(-.012 + drift(t, .003, 4)); ctx.translate(-lw / 2, -lh / 2);
    ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(12, 16, lw, lh, 6); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, 0, lw, lh, [[0, PAPER.lit], [.65, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, lw, lh, 6); ctx.fill();
    T(ctx, 'TO: YOUR PENSION FUND', 52, 70, { size: 19, weight: 600, col: PAPER.ink2, spacing: .16, a: span(t, tAsk - .1, tAsk + .4) });
    ctx.fillStyle = rgba(PAPER.ink, .45 * span(t, tAsk, tAsk + .5)); ctx.fillRect(52, 92, (lw - 104) * sineIO(span(t, tAsk, tAsk + .6)), 2);
    let xx = 52; for (const [wd, tw] of TITLE) { const u = span(t, tw - .08, tw + .3); if (u > 0) T(ctx, wd, xx, 182 + (1 - expoOut(u)) * 12, { size: 62, serif: true, col: PAPER.ink, a: clamp(u * 2) }); xx += measure(wd + ' ', 62, true); }
    // the lines being written: each grows left → right while the sentence goes on; the pen writes at the end of the growing line
    let pen = null;
    BARS.forEach((f, i) => { const u = span(t, tSo - .1 + i * .55, tSo + .5 + i * .55); if (u <= 0) return; const bw = (lw - 104) * f * sineIO(u), by = 252 + i * 44;
      ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(52, by, bw, 8); if (u < 1) pen = [52 + bw, by]; });
    const sg = span(t, tOut - .1, tOut + .7); if (sg > 0) { ctx.strokeStyle = rgba(GOLD.shade, .9); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); for (let k = 0; k <= 40 * sg; k++) { const q = k / 40, px = lw - 260 + q * 190, py = lh - 70 + Math.sin(q * 14) * 12 * (1 - q * .5) - q * 10; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); if (sg < 1) pen = [lw - 260 + sg * 190, lh - 76]; }
    if (pen) { ctx.save(); ctx.translate(pen[0], pen[1] - 4); ctx.rotate(-.75); ctx.fillStyle = mixHex(NIGHT.a, GOLD.shade, .4); ctx.fillRect(0, -4, 64, 8); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(-12, 0); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  const S9g = { id: '5.11', out: { k: 'portal', lead: .6, dur: 2.1, ease: sineIO, win: [1400, 300, 500, 281], fadeTo: .35 },   // the camera pushes past the signed letter into the dark beside it, where the draft lies
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [980, 470, 900, .5] });
      const z = 1 + .035 * sineIO(span(t, s.a - .5, tGov)); ctx.save(); K.zoomAt(ctx, z, 1000, 520);
      halo(ctx, 1080, 450, 700, .35, GOLD.lit, GOLD.shade);
      letter(ctx, t);
      ctx.fillStyle = rgba(INK.sub, .3); ctx.fillRect(300, 800, 1320, 2);
      K.youNow(ctx, 690, 800, 330, { dir: 1, look: .06 + drift(t, .03, 2), light: 1, back: .35, armR: [1.15 + .06 * Math.sin(t * 3.1), 1.05], armL: [.12, .1] });
      ctx.restore();
      caps(ctx, 'TODAY · YOU', 690, 380, span(t, s.a + .2, s.a + .7) * (1 - span(t, tSo, tSo + .5)), { size: 22, col: P.cream, align: 'center', spacing: .3 });
    } };

  // ================================================================ S9h THE TEMPLATE: BOLIVIA 2007 → A DRAFT (5.12)
  const tAnyG = w('government', tGov), tBol = w('Bolivia wrote', tGov), tGas = w('gas', tBol), tFix = w('fixed share', tGas), tPens = w('pensions', tFix);
  const tWhile = w('while the A.I.', tPens), tAIe = w('A.I. economy', tWhile), tDiv = w('divided up', tWhile), tAnyT = r('5.13');
  const BOL = { x: 200, y: 180, w: 640, h: 410 }, DRF = { x: 1080, y: 180, w: 640, h: 410 };
  const NOTE_LAW = [1190, 236, 360, 202];   // the notice on S9i's board the laws are pulled back into
  const S9h = { id: '5.12', out: { k: 'pull', lead: .7, dur: 1.7, ease: sineIO, fadeFrom: .5, fadeTo: .9, radius: 4, win: NOTE_LAW },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 430, 1000, .45] });
      const z = 1 + .03 * sineIO(span(t, s.a, tAnyT)); ctx.save(); K.zoomAt(ctx, z, 960, 430);
      K.doc(ctx, t, { ...DRF, u: span(t, tAnyG - .2, tAnyG + .5), head: 'DRAFT · ANY COUNTRY', title: 'A fixed share for pensions', titleSize: 40, lines: ['__ % of the A.I. economy', '→ pensions', null], size: 30, seed: 11,
        marks: [{ line: 0, from: 0, to: .2, u: span(t, tPens + .5, tPens + .9) }] });
      K.doc(ctx, t, { ...BOL, u: span(t, tBol - .25, tBol + .45), head: 'LAW 3791 · BOLIVIA · 28 NOV 2007', title: 'Renta Dignidad', titleSize: 44, lines: ['30 % of the gas tax (IDH)', '→ a pension for all over 60', null], size: 30, seed: 12,
        marks: [{ line: 0, u: span(t, tFix - .1, tFix + .4) }, { line: 1, u: span(t, tPens - .1, tPens + .4) }] });
      const ar = span(t, tPens + .2, tPens + .8); if (ar > 0) { const y = 410, x0 = BOL.x + BOL.w + 18, x1 = lerp(x0, DRF.x - 18, sineIO(ar)); ctx.save(); ctx.setLineDash([9, 7]); ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]);
        if (ar > .6) { ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(x1 + 4, y); ctx.lineTo(x1 - 14, y - 10); ctx.lineTo(x1 - 14, y + 10); ctx.closePath(); ctx.fill(); } ctx.restore(); }
      // the A.I. economy below: still being divided up (cyan cut lines run out from its centre)
      const du = span(t, tAIe - .3, tAIe + .5), dv = span(t, tDiv - .2, tDiv + .7);
      const DC = [960, 712, 92]; K.econDisc(ctx, DC[0], DC[1] + (1 - expoOut(du)) * 60, DC[2], t, { a: clamp(du * 2), u: du });
      if (dv > 0) for (let i = 0; i < 7; i++) { const q = -Math.PI / 2 + i * Math.PI * 2 / 7 + .2, k = span(dv, i * .07, .5 + i * .07); if (k <= 0) continue; ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = rgba(CYAN.lit || CYAN.body, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(DC[0], DC[1]); ctx.lineTo(DC[0] + Math.cos(q) * (DC[2] + 14) * sineIO(k), DC[1] + Math.sin(q) * (DC[2] + 14) * sineIO(k)); ctx.stroke(); ctx.restore(); }
      ctx.restore();
      lab(ctx, t, 'THE TEMPLATE', 960, 384, tPens + .25, null, { size: 22, col: GOLD.lit, align: 'center', spacing: .3 });
      lab(ctx, t, 'STILL BEING DIVIDED UP', 1090, 722, tDiv - .25, null, { size: 26, col: P.cream, align: 'left', spacing: .3 });
      K.source(ctx, 'LAW 3791 (BOLIVIA, 2007): 30 % OF THE HYDROCARBON TAX (IDH) → RENTA DIGNIDAD, A PENSION FOR EVERYONE OVER 60', span(t, tBol, tBol + .5));
    } };

  // ================================================================ S9i THE TIME BANK → ST. GALLEN (5.13–5.14)
  const tTown = w('town can', tAnyT), tStartT = w('start a time', tAnyT), tTB = w('time bank', tAnyT), tBank = w('bank', tTB);
  const tIn = r('5.14'), tStG = w('Gallen', tIn), tVol = w('volunteers', tIn), tBankH = w('bank hours', tIn), tHelp = w('help', tBankH), tCity = w('city guarantees', tIn), tGuar = w('guarantees', tCity), tAnd15 = r('5.15');
  const TBN = [560, 230, 520, 380], CARDI = [170, 250, 700, 430];
  const OTHER = [[NOTE_LAW, .02, 'LAW', 4], [[230, 196, 270, 186], -.04, null, 4], [[250, 440, 240, 290], .03, null, 7], [[1240, 486, 300, 250], -.025, null, 5], [[1590, 220, 150, 210], .05, null, 5], [[1590, 470, 160, 200], -.03, null, 4], [[1110, 220, 60, 50], 0, null, 0]];
  const morphI = (t) => sineIO(span(t, tIn - .35, tIn + 1.05));
  const ringI = (t) => { const m = morphI(t), [x, y, cw] = CARDI; return [x + cw - 140, y + 262, 70 + 0 * m]; };
  const S9i = { id: '5.13', out: { k: 'fn', lead: .6, dur: 1.5, fn: irisSoft((t) => ringI(t)) },   // IRIS from the hour ring (soft start, no kit rim: the ring is the rim)
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 460, 1000, .45] });
      const m = morphI(t), bo = 1 - m;
      // the board (fades and drifts aside as the time bank notice comes forward)
      if (bo > 0) { ctx.save(); ctx.globalAlpha *= bo; ctx.translate(80 * m, 0);
        ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(150 + 12, 150 + 16, 1620, 640);
        ctx.fillStyle = lin(ctx, 150, 150, 1770, 790, [[0, mixHex(ROOM.woodLit, NIGHT.c, .45)], [1, mixHex(ROOM.wood, NIGHT.a, .5)]]); ctx.fillRect(150, 150, 1620, 640);
        ctx.strokeStyle = mixHex(NIGHT.a, ROOM.wood, .4); ctx.lineWidth = 14; ctx.strokeRect(150, 150, 1620, 640);
        const rg = prng(88); ctx.fillStyle = rgba(P.night0, .16); for (let i = 0; i < 260; i++) ctx.fillRect(160 + rg() * 1600, 160 + rg() * 620, 3, 3);
        for (const [[nx, ny, nw, nh], rot, title, bars] of OTHER) notice(ctx, nx, ny, nw, nh, t, { rot, title, ts: 30, bars, a: 1 });
        ctx.restore(); }
      // the new notice: TIME BANK (pinned on "start"), then it becomes the hours account
      const pinU = span(t, tStartT - .25, tStartT + .45);
      if (pinU > 0) { const e = expoOut(pinU), nx = lerp(TBN[0], CARDI[0], m), ny = lerp(TBN[1] - 60 * (1 - e), CARDI[1], m), nw = lerp(TBN[2], CARDI[2], m), nh = lerp(TBN[3], CARDI[3], m), rot = lerp(-.02 + .06 * (1 - e), 0, m);
        const tb = 1 - span(m, 0, .45), ac = span(m, .5, 1);
        notice(ctx, nx, ny, nw, nh, t, { rot, bars: 0, a: clamp(pinU * 3), pin: span(t, tStartT + .05, tStartT + .5) * (1 - m) });
        ctx.save(); ctx.translate(nx + nw / 2, ny + nh / 2); ctx.rotate(rot); ctx.translate(-nw / 2, -nh / 2);
        if (tb > 0) { ctx.save(); ctx.globalAlpha *= tb;
          T(ctx, 'Time Bank', nw / 2, 120, { size: 64, serif: true, col: PAPER.ink, align: 'center', a: span(t, tTB - .1, tTB + .35) });
          T(ctx, 'GIVE AN HOUR · GET AN HOUR', nw / 2, 176, { size: 20, weight: 600, col: PAPER.ink2, align: 'center', spacing: .16, a: span(t, tBank + .1, tBank + .5) });
          K.hourRing(ctx, nw / 2, 280, 58, t, { u: span(t, tBank + .2, tBank + 1.3), col: mixHex(GOLD.base, GOLD.shade, .4), w: 4 });
          ctx.restore(); }
        if (ac > 0) { ctx.save(); ctx.globalAlpha *= ac;
          T(ctx, 'ZEITVORSORGE · ST. GALLEN', 48, 62, { size: 19, weight: 600, col: PAPER.ink2, spacing: .16 }); ctx.fillStyle = rgba(PAPER.ink, .45); ctx.fillRect(48, 82, nw - 96, 2);
          T(ctx, 'Hours account', 48, 150, { size: 48, serif: true, col: PAPER.ink });
          const hu = span(t, tBankH - .1, tBankH + .4); if (hu > 0) T(ctx, '+1 hour', 48, 284 + (1 - expoOut(hu)) * 14, { size: 84, serif: true, col: mixHex(GOLD.shade, PAPER.ink, .15), a: clamp(hu * 2) });
          ctx.fillStyle = rgba(PAPER.ink2, .28); ctx.fillRect(48, 330, 300, 7); ctx.fillRect(48, 352, 220, 7);
          ctx.restore(); }
        ctx.restore();
        if (ac > 0) { const [rx, ry, rr] = ringI(t); K.hourRing(ctx, rx, ry, rr, t, { u: span(t, tBankH - .05, tHelp + .4), col: mixHex(GOLD.base, GOLD.shade, .35), w: 5, a: ac }); }
        K.stamp(ctx, 'GUARANTEED BY THE CITY', CARDI[0] + CARDI[2] * .55, CARDI[1] + CARDI[3] - 58, span(t, tGuar - .08, tGuar + .3), { size: 34, col: mixHex(STEEL.shade, PAPER.ink, .35), rot: -.06 });
      }
      // Switzerland, St. Gallen marked
      K.outline(ctx, 'SWITZERLAND', 1040, 270, 700, 400, t, { u: span(t, tStG - .3, tStG + .6), mark: [9.37, 47.42], label: 'ST. GALLEN' });
      lab(ctx, t, 'VOLUNTEERS 50+', CARDI[0] + CARDI[2] / 2, CARDI[1] - 34, tVol - .1, null, { size: 28, col: GOLD.lit, align: 'center', spacing: .3 });
      K.source(ctx, 'ZEITVORSORGE ST. GALLEN · KEY FIGURES 2025', span(t, tVol, tVol + .5));
    } };

  // ================================================================ S9k THE COURTYARD, TODAY (5.15) → the round window of 2050
  const tGiving = w('giving time', tAnd15), tCall = w('call the neighbor', tAnd15), tNb = w('neighbor', tCall), tShareC = w('share the care', tAnd15), tSib = w('siblings', tShareC), tBack = r('6.01');
  const WIN = [1480, 330, 80];
  const sibX = (t) => lerp(-120, 470, sineIO(span(t, tCall + .1, tShareC + .45)));
  const camK = camKeys([{ t: 0, z: 1, cx: 960, cy: 540 }, { t: tSib + .75, z: 1.28, cx: 1290, cy: 420, d: 2.2 }]);
  const cam10 = houseCam10(Tm, R);
  function court(ctx, t) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, 300, [[0, P.night0], [1, mixHex(NIGHT.b, VIOLET.a, .3)]]); ctx.fillRect(-W, -H, W * 3, H + 300);
    K.stars(ctx, 61, 40, t, [0, 0, W, 110], .5);
    ctx.fillStyle = lin(ctx, 0, 110, 0, 800, [[0, mixHex(NIGHT.a, VIOLET.a, .3)], [1, mixHex(NIGHT.a, P.night0, .3)]]); ctx.fillRect(-300, 110, W + 600, 700);
    ctx.fillStyle = rgba(SUN.hot, .1); ctx.fillRect(-300, 110, W + 600, 3);
    const rg = prng(515);
    for (let row = 0; row < 4; row++) for (let col = 0; col < 12; col++) { const x = -40 + col * 170, y = 170 + row * 150; if (Math.hypot(x + 35 - WIN[0], y + 45 - WIN[1]) < 170) continue; const lit = rg() < .4, fl = .5 + .3 * rg();
      ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(x - 6, y - 6, 82, 102); ctx.fillStyle = lit ? rgba(mixHex(SUN.gold, SUN.hot, .55), fl * (.9 + .1 * Math.sin(t * .6 + col))) : mixHex(NIGHT.a, P.night0, .5); ctx.fillRect(x, y, 70, 90);
      if (lit) { ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(x + 33, y, 4, 90); } }
    // the neighbour's round window: the brightest light in the picture
    const [wx, wy, wr] = WIN, call = span(t, tNb + .1, tNb + .7);
    ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.beginPath(); ctx.arc(wx, wy, wr + 12, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, wr, 0, 7); ctx.clip();
    ctx.fillStyle = rad(ctx, wx - 20, wy - 10, wr * 1.4, [[0, mixHex(SUN.core, PAPER.lit, .3)], [.6, SUN.hot], [1, mixHex(SUN.gold, SUN.deep, .4)]]); ctx.fillRect(wx - wr, wy - wr, wr * 2, wr * 2);
    K.person(ctx, wx + 10, wy + 128, 190, { dir: -1, hair: '#d9d5e8', bun: true, look: .05 + .1 * call + drift(t, .03, 8), light: -1, back: .4, armR: call > 0 ? [lerp(.1, 2.5, sineIO(call)), lerp(.1, .4, call)] : undefined });
    ctx.restore();
    halo(ctx, wx, wy, wr * 3, .5 + .25 * call, SUN.haze, SUN.hot);
    ctx.strokeStyle = mixHex(NIGHT.a, GOLD.shade, .3); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(wx, wy, wr, 0, 7); ctx.stroke();
    // the court floor, a lamp post
    ctx.fillStyle = lin(ctx, 0, 790, 0, H, [[0, mixHex(NIGHT.c, VIOLET.a, .25)], [1, NIGHT.a]]); ctx.fillRect(-W, 790, W * 3, H);
    ctx.fillStyle = rgba(SUN.hot, .12); ctx.fillRect(-W, 790, W * 3, 2);
    ctx.fillStyle = mixHex(NIGHT.d, STEEL.deep, .45); ctx.fillRect(1085, 436, 10, 356); ctx.fillRect(1074, 786, 32, 8); ctx.fillRect(1072, 404, 36, 6); ctx.fillRect(1078, 444, 24, 5);
    ctx.fillStyle = rgba(SUN.hot, .85); ctx.beginPath(); ctx.roundRect(1078, 410, 24, 34, 5); ctx.fill(); halo(ctx, 1090, 428, 260, .35, SUN.haze, SUN.hot);
  }
  const S9k = { id: '5.15', out: { k: 'fn', lead: .75, dur: 2.0, fn: K.circleMatch((t) => { const c = camK(t), p = camPt(c, WIN[0], WIN[1]); return [p[0], p[1], WIN[2] * c.z]; }, (t) => { const c = cam10(t), p = camPt(c, HS.win[0], HS.win[1]); return [p[0], p[1], HS.win[2] * c.z]; }, { pushA: 1.35, open: .85 }) },
    draw(ctx, t, s) {
      const c = camK(t);
      ctx.save(); camApply(ctx, c);
      court(ctx, t);
      // you (today, yellow coat) with the phone; the call runs as a gold line to the round window
      const hands = K.youNow(ctx, 720, 800, 290, { dir: 1, pose: 'hold', look: .1 + .12 * span(t, tCall - .2, tCall + .4) + drift(t, .03, 1), light: 1, back: .35 });
      const ph = hands && hands.R ? hands.R : [760, 650];
      ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.beginPath(); ctx.roundRect(ph[0] - 9, ph[1] - 26, 18, 30, 4); ctx.fill(); ctx.fillStyle = rgba(SUN.hot, .75 + .2 * Math.sin(t * 2)); ctx.fillRect(ph[0] - 6, ph[1] - 23, 12, 22); halo(ctx, ph[0], ph[1] - 12, 60, .45, SUN.haze, SUN.hot);
      const cl = span(t, tCall - .1, tNb + .3); if (cl > 0) { const p0 = [ph[0], ph[1] - 20], p1 = [WIN[0] - 40, WIN[1] + 40], cpt = [lerp(p0[0], p1[0], .45), Math.min(p0[1], p1[1]) - 220], at = (q) => [(1 - q) ** 2 * p0[0] + 2 * (1 - q) * q * cpt[0] + q * q * p1[0], (1 - q) ** 2 * p0[1] + 2 * (1 - q) * q * cpt[1] + q * q * p1[1]];
        const e = sineIO(cl), fade = 1 - span(t, tShareC - .3, tShareC + .3); ctx.save(); ctx.globalAlpha *= fade; ctx.setLineDash([7, 8]); ctx.strokeStyle = rgba(GOLD.lit, .75); ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 30; k++) { const q = k / 30 * e, p = at(q); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); ctx.setLineDash([]);
        if (e < 1) { const p = at(e); halo(ctx, p[0], p[1], 50, .8, GOLD.lit, GOLD.core); } ctx.restore(); }
      // your sibling comes; each of you draws half of the hour ring
      const sx = sibX(t), walking = t > tCall + .1 && t < tShareC + .45;
      K.person(ctx, sx, 800, 296, { dir: 1, walk: walking ? t * 3.6 : undefined, long: true, look: .06 + drift(t, .03, 3), light: 1, back: .35 });
      const hl = span(t, tShareC - .05, tSib + .25), hr = span(t, tShareC + .2, tSib + .45), RC = [598, 640, 196];
      if (hl > 0 || hr > 0) { ctx.save(); ctx.lineCap = 'round';
        for (const [u, sgn] of [[hl, -1], [hr, 1]]) { if (u <= 0) continue; const q0 = -Math.PI / 2, q1 = q0 + sgn * Math.PI * Math.min(u, .999);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .22); ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(RC[0], RC[1], RC[2], Math.min(q0, q1), Math.max(q0, q1)); ctx.stroke(); ctx.restore();
          ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(RC[0], RC[1], RC[2], Math.min(q0, q1), Math.max(q0, q1)); ctx.stroke();
          if (u < 1) { halo(ctx, RC[0] + Math.cos(q1) * RC[2], RC[1] + Math.sin(q1) * RC[2], 36, .7, GOLD.lit, GOLD.core); } }
        const full = Math.min(hl, hr); if (full >= 1) halo(ctx, RC[0], RC[1] - RC[2], 30, .35 + .1 * Math.sin(t * 1.7), GOLD.lit, GOLD.core);
        ctx.restore(); }
      ctx.restore();
    } };

  return [S9a, S9b, S9d, SC4, S9e, S9f, S9g, S9h, S9i, S9k];
}
