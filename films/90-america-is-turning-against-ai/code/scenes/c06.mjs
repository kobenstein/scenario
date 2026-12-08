// Film 90 · c06 THE THREE BRAKES (rows 4.01–4.19 + C4, B2). Starts on c05's last frame: the gold bar as one line (B.SEAM_LINE).
// S7  '4.01' THE SPEECH PAGE grows round the line; every other line falls away; the one left lights and opens into CLIP C4; the plate folds
//     back into the Sanders line of 4.02                                 carrier: cut (pixel-matched: the same line card) →
// S8  '4.02' the Sanders line + Altman's rebuilt post (NOV 30) · 4.03 they slide into one: THE GOAL ✓ · 4.04 THE BRAKE ? · 4.05 three levers
//     on a table, each in its chapter colour and sign · 4.06 the counting bar appears: WHICH ONE WOULD HOLD?
//     carrier: PORTAL into the bar's 1st segment →
// S9  '4.07' CHAPTER CARD BRAKE 1 OF 3 · FULL STOP (amber ●) · 4.08 the dot rolls out PAUSE · BAN · PRISON (S.5493) · 4.09 it grows crisp ·
//     4.10 its edge breaks into grain (HARD TO DEFINE), a grip slips (HARD TO ENFORCE) · 4.11 COUNTRIES WITH SUCH A BAN 0
//     carrier: PORTAL into the 2nd segment →
// S10 '4.12' CHAPTER CARD BRAKE 2 OF 3 · A RISING LIMIT (cyan step line) · the ceiling steps up as SAFETY PROVEN ticks · 4.13 bends up ·
//     4.14 NO NUMBERS (empty boxes), the empty seat (NOBODY TO ENFORCE IT), VOLUNTARY       carrier: PORTAL into the 3rd segment →
// S11 '4.15' CHAPTER CARD BRAKE 3 OF 3 · TESTS AND A WAITING PERIOD (steel ☑) · 4.16 the model on a test bench, an examiner outside the fence
//     ticks a list · 4.17 the waiting band MODEL → NEXT MODEL (60–90 DAYS) · 4.18 a gate closes on the release arrow (the camera trucks along
//     one line: tests → wait → gate)                                     carrier: PULL (the line becomes a page of the rulebook) →
// S12 '4.19' THE RULEBOOK: a cyan hand writes the three rules into its own book; DAVE KARPF line      carrier into c07: PULL into the ☑ sign →
// The counting bar (§13.12) stays top right from 4.06 to 4.21 (B.bar; carriers draw it once on top: B.barFn).
import * as K from '../lib/f90_kit.mjs';
import * as B from '../lib/f90_b2.mjs';
import { clipPlate } from './clips.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, bump, big, caps, capsW, measure, T, GOLD, STEEL, CYAN, NIGHT, INK, PAPER, AMBER, BRAKES, drift, prng, halo } = K;
const { say, gnd, bar, barFn } = B;
const SEG = (i) => [1390 + i * 154, 50, 140, 32];
const C2 = BRAKES[1].C;
export const QS = [140, 420, 760, 150];   // the Sanders line card (S7 end = S8 start)
function sandersLine(ctx, t, x, y, w, h, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 14, w, h, 14); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, y, 0, y + h, [[0, '#1d2a62'], [1, '#111a45']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.base, .45); ctx.lineWidth = 1.5; ctx.stroke();
  const k = w / QS[2];
  if (o.mark > 0) { ctx.fillStyle = rgba(P.halo0, .26 * o.mark); ctx.fillRect(x + 34 * k + measure('“…AI could escape ', 44 * k, true) - 4, y + 66 * k - 44 * k * .82, measure('human control', 44 * k, true) + 8, 44 * k * 1.08); }
  T(ctx, '“…AI could escape human control…”', x + 34 * k, y + 66 * k, { size: 44 * k, serif: true, col: P.cream });
  T(ctx, 'BERNIE SANDERS · SENATE FLOOR · DEC 2, 2026', x + 36 * k, y + 112 * k, { size: 17 * k, weight: 600, col: INK.sub, spacing: .14 });
  ctx.restore();
}

export default async function c06(Tm, R) {
  B.setR(R);
  // ================================================================ S7 the speech page → C4
  const SL = B.SEAM_LINE, LY0 = SL[1] + SL[3] / 2 - 7 * 38, NLINES = 13, PG = [620, LY0 - 110, 680, NLINES * 38 + 170];
  const S7 = { id: '4.01', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, c = s.T.clip('C4'), tPo = s.w('politics'), tSp = s.w('speech'), tOne = s.w('one sentence'), tLe = s.w('left');
      gnd(ctx, t);
      const grow = expoOut(span(t, a, a + .9)), toInk = span(t, a + .05, a + .6), relit = span(t, tOne - .2, tLe + .2);
      const m = span(t, c.start - .7, c.start) * (1 - span(t, c.end, c.end + .65)), dim = 1 - .75 * span(t, c.start - .7, c.start);
      // the page grows outward from the line
      if (grow > 0 && t < c.end + .7) {
        const cy = SL[1] + SL[3] / 2, hh = PG[3] * grow, y0 = lerp(cy, PG[1], grow);
        ctx.save(); ctx.globalAlpha *= dim * (1 - span(t, c.end, c.end + .5)); ctx.beginPath(); ctx.rect(PG[0] - 30, y0 - 10, PG[2] + 60, hh + 40); ctx.clip();
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(PG[0] + 12, PG[1] + 16, PG[2], PG[3], 6); ctx.fill();
        K.paper(ctx, PG[0], PG[1], PG[2], PG[3], .9);
        T(ctx, 'SEN. BERNIE SANDERS · SENATE FLOOR REMARKS', PG[0] + 44, PG[1] + 50, { size: 16, weight: 600, col: PAPER.ink2, spacing: .14 });
        T(ctx, 'DEC 2, 2026', PG[0] + 44, PG[1] + 76, { size: 15, weight: 600, col: PAPER.ink2, spacing: .14 });
        const r = prng(31);
        for (let i = 0; i < NLINES; i++) { const w = SL[2] * (.62 + r() * .38), y = LY0 + i * 38; if (i === 7) continue;
          const f0 = lerp(tPo - .2, tSp + .3, ((i * 5) % NLINES) / NLINES), f = span(t, f0, f0 + 1.0); if (f >= 1) continue;
          ctx.save(); ctx.translate(SL[0] + w / 2, y + 6 + 620 * f * f); ctx.rotate((i % 2 ? 1 : -1) * .5 * f); ctx.globalAlpha *= 1 - span(f, .5, 1);
          ctx.fillStyle = rgba(PAPER.ink2, .45); ctx.beginPath(); ctx.roundRect(-w / 2, -6, w, 12, 6); ctx.fill(); ctx.restore(); }
        ctx.restore();
      }
      // the one line: gold → ink → gold again (it is the sentence left), then the plate opens out of it
      if (t < c.start + .1) {
        const col = mixHex(mixHex(GOLD.base, PAPER.ink2, toInk), GOLD.base, relit);
        if (relit > 0) halo(ctx, SL[0] + SL[2] / 2, SL[1] + 6, 420 * relit, .3 * relit, P.halo0, GOLD.core);
        ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(SL[0], SL[1], SL[2], SL[3], SL[3] / 2); ctx.fill();
        if (toInk < 1) { ctx.save(); ctx.globalAlpha *= 1 - toInk; B.goldBar(ctx, ...SL); ctx.restore(); }
      }
      caps(ctx, 'ONE SENTENCE IS LEFT', 960, PG[1] + PG[3] + 46, span(t, tOne - .1, tOne + .4) * (1 - span(t, c.start - .8, c.start - .4)), { size: 22, align: 'center', col: GOLD.lit });
      // C4: out of the line, back into the Sanders line card
      if (m > 0) clipPlate(ctx, t, s.T, 'C4', t < c.end ? [SL[0], SL[1] - 30, SL[2], SL[3] + 60] : QS, m);
      const qa = span(t, c.end + .45, c.end + .7);
      if (qa > 0 && t >= c.end) sandersLine(ctx, t, ...QS, { a: qa });
    } };

  // ================================================================ S8 the two lines → THE GOAL → THE BRAKE ? → three levers
  const LEV = [[560, AMBER], [960, C2], [1360, STEEL]], TABLE = 760;
  const S8 = { id: '4.02', out: { k: 'fn', lead: .6, dur: 1.05, fn: barFn('portal', SEG(0), { radius: 6 }) },
    draw(ctx, t, s) {
      const a = s.a, tSa = s.w('same thing'), r3 = s.r('4.03'), tGo = s.w('goal'), r4 = s.r('4.04'), tBr = s.w('brake is'), r5 = s.r('4.05'), tTa = s.w('table'), r6 = s.r('4.06'), tHo = s.w('hold');
      gnd(ctx, t);
      const mg = quartIO(span(t, r3 - .2, r3 + .8)), mark = span(t, tSa - .4, tSa + .2);
      // the Sanders line and the post slide into one
      const sx = lerp(QS[0], 960 - QS[2] / 2, mg), sy = lerp(QS[1], 330, mg), fadeS = 1 - span(mg, .55, 1);
      if (fadeS > 0) sandersLine(ctx, t, sx, sy, QS[2], QS[3], { a: fadeS, mark });
      const pu = span(t, a - .1, a + .6), ps = lerp(1, .55, mg), px = lerp(1000, 960 - 780 * ps / 2, mg), py = lerp(330, 300, mg);
      if (fadeS > 0) { ctx.save(); ctx.translate(px, py); ctx.scale(ps, ps); ctx.globalAlpha *= fadeS;
        K.post(ctx, t, { x: 0, y: 0, w: 780, u: pu, name: 'Sam Altman', handle: '@sama', date: 'NOV 30, 2026', text: '… we must ensure that people remain in control of the future.', size: 38, mark: [6, 8], markU: mark }); ctx.restore(); }
      caps(ctx, 'ALMOST THE SAME THING', 960, 740, span(t, tSa - .3, tSa + .2) * (1 - span(t, r3 - .3, r3)), { size: 22, align: 'center', col: GOLD.lit });
      // THE GOAL ✓
      const gu = span(t, tGo - .3, tGo + .3) * (1 - span(t, r5 - .3, r5 + .1));
      if (gu > 0) { big(ctx, 'The goal', 960 - measure('The goal', 96, true) / 2 - 40, 360, 96, gu); ctx.save(); ctx.globalAlpha *= gu; K.uiCheck(ctx, 960 + measure('The goal', 96, true) / 2 + 30, 330, 70, GOLD.core, span(t, tGo + .1, tGo + .6)); ctx.restore();
        caps(ctx, 'PEOPLE STAY IN CONTROL', 960, 412, gu, { size: 22, align: 'center', col: INK.sub }); }
      // THE BRAKE ?  (moves up when the levers come)
      const bu = span(t, tBr - .35, tBr + .2), up = quartIO(span(t, r5 - .2, r5 + .6)), bOut = span(t, r6 - .3, r6 + .1);
      if (bu > 0 && bOut < 1) { const y = lerp(560, 200, up); big(ctx, [['The brake ', 0], ['?', .9]], 960 - measure('The brake ?', 96, true) / 2, y, 96, bu * (1 - bOut)); }
      say(ctx, t, [['Which', s.w('Which')], ['one', s.w('one would')], ['would', s.w('would')], ['hold?', tHo, .9]], 960, 200, 88, { align: 'center' });
      // the table and the three levers, each with its chapter sign
      const tu = span(t, tTa - .7, tTa + .2);
      if (tu > 0) {
        ctx.save(); ctx.globalAlpha *= clamp(tu * 2);
        const ty = TABLE + (1 - expoOut(tu)) * 80;
        ctx.fillStyle = K.lin(ctx, 0, ty, 0, ty + 60, [[0, mixHex(NIGHT.edge, STEEL.shade, .4)], [1, NIGHT.a]]); ctx.beginPath(); ctx.moveTo(300, ty); ctx.lineTo(1620, ty); ctx.lineTo(1680, ty + 50); ctx.lineTo(240, ty + 50); ctx.closePath(); ctx.fill();
        ctx.fillStyle = rgba(GOLD.lit, .25); ctx.fillRect(300, ty - 1, 1320, 2);
        LEV.forEach(([x, C], i) => { const k = span(t, tTa - .45 + i * .14, tTa + .35 + i * .14); if (k <= 0) return;
          K.lever(ctx, x, ty - 22, 140 * expoOut(k), t, { col: C, pull: .1 + .04 * Math.sin(t * .9 + i), a: 1 });
          K.brakeSign(ctx, i, x, ty - 250, 90, k); caps(ctx, `BRAKE ${i + 1}`, x, ty + 100, k, { size: 18, align: 'center', col: C.lit }); });
        ctx.restore();
      }
      bar(ctx, t);
    } };

  // ================================================================ S9 BRAKE 1 OF 3 · FULL STOP
  const S9 = { id: '4.07', out: { k: 'fn', lead: .6, dur: 1.05, fn: barFn('portal', SEG(1), { radius: 6 }) },
    draw(ctx, t, s) {
      const a = s.a, r8 = s.r('4.08'), tPa = s.w('Pause'), tBa = s.w('ban superintelligence'), tPr = s.w('prison'), r9 = s.r('4.09'), r10 = s.r('4.10'), tDe = s.w('define'), tEn = s.w('enforce'), r11 = s.r('4.11'), tCo = s.w('country');
      gnd(ctx, t, { col: AMBER.shade, glow: [960, 440, 1000, .32] });
      const cu = span(t, a - .35, a + .9), co = span(t, r8 - .5, r8 + .3);
      K.chapterCard(ctx, t, 0, cu, { out: co });
      // the dot (the card's sign) stays: it rolls out the three icons, grows, breaks into grain, slips
      const k = rise(clamp(cu)) * (1 - expoOut(co));
      const grow = sineIO(span(t, r9 - .2, r9 + .9)), slip = quartIO(span(t, tEn - .1, tEn + .8)), gone = span(t, r11 - .3, r11 + .2);
      const dx = 960, dy = lerp(lerp(260, 300, span(co, 0, 1)), 450, grow) + 260 * slip, dr = lerp(63, 150, grow) * (1 - .4 * slip);
      if (co > 0 && gone < 1) {
        ctx.save(); ctx.globalAlpha *= (1 - k) * (1 - gone);
        const grain = span(t, tDe - .5, tDe + .6);
        if (grain > 0) { const r = prng(77); for (let i = 0; i < 260; i++) { const q = r() * 7, d = dr * (1 + r() * .7 * grain), sz = 2 + r() * 3; ctx.fillStyle = rgba(AMBER.base, (.6 - .4 * (d / dr - 1)) * grain); ctx.fillRect(dx + Math.cos(q) * d, dy + Math.sin(q) * d, sz, sz); } }
        K.halo(ctx, dx, dy, dr * 2.2, .3, AMBER.base, AMBER.core);
        ctx.fillStyle = K.rad(ctx, dx - dr * .3, dy - dr * .3, dr * 1.4, [[0, AMBER.core], [.6, AMBER.base], [1, AMBER.shade]]); ctx.beginPath(); ctx.arc(dx, dy, dr * (1 - .12 * grain), 0, 7); ctx.fill();
        // the grip that tries to hold it (two steel brackets close, then the dot slips out downwards)
        const gu = span(t, tEn - .9, tEn - .2) * (1 - span(t, r11 - .6, r11 - .1));
        if (gu > 0) { const gx = 960, gy = 450, gap = lerp(260, 165, sineIO(gu)); ctx.strokeStyle = rgba(STEEL.lit, .85 * gu); ctx.lineWidth = 16; ctx.lineCap = 'round';
          for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(gx + sd * (gap - 150), gy, 150, sd > 0 ? -.9 : Math.PI - .9, sd > 0 ? .9 : Math.PI + .9); ctx.stroke(); } }
        ctx.restore();
      }
      caps(ctx, 'HARD TO DEFINE', 380, 460, span(t, tDe - .2, tDe + .3) * (1 - gone), { size: 26, align: 'center', col: AMBER.lit });
      caps(ctx, 'HARD TO ENFORCE', 1540, 460, span(t, tEn - .2, tEn + .3) * (1 - gone), { size: 26, align: 'center', col: AMBER.lit });
      // 4.08: PAUSE · BAN · PRISON rolled out of the dot
      const icons = [['PAUSE', 'THE MOST POWERFUL SYSTEMS', tPa, 520], ['BAN', 'SUPERINTELLIGENCE', tBa, 960], ['PRISON', 'RECKLESS VIOLATIONS', tPr, 1400]];
      const back9 = sineIO(span(t, r9 - .4, r9 + .4));
      icons.forEach(([w, sub, tw, x], i) => {
        const u = span(t, tw - .35, tw + .45) * (1 - back9); if (u <= 0) return; const e = expoOut(u), px = lerp(dx, x, e), py = lerp(dy, 600, e) - Math.sin(Math.PI * e) * 80;
        ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(px, py); ctx.rotate((1 - e) * (x < 960 ? -2 : 2));
        ctx.fillStyle = AMBER.base; ctx.strokeStyle = AMBER.base; ctx.lineWidth = 9; ctx.lineCap = 'round';
        if (i === 0) { ctx.beginPath(); ctx.roundRect(-30, -40, 22, 80, 6); ctx.roundRect(8, -40, 22, 80, 6); ctx.fill(); }
        else if (i === 1) { ctx.beginPath(); ctx.arc(0, 0, 42, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-29, 29); ctx.lineTo(29, -29); ctx.stroke(); }
        else { ctx.beginPath(); ctx.roundRect(-44, -44, 88, 88, 10); ctx.stroke(); for (let b = 0; b < 3; b++) { ctx.beginPath(); ctx.moveTo(-22 + b * 22, -40); ctx.lineTo(-22 + b * 22, 40); ctx.stroke(); } }
        ctx.restore();
        caps(ctx, w, x, 700, u, { size: 34, align: 'center', col: AMBER.lit, spacing: .2 }); caps(ctx, sub, x, 736, span(u, .3, 1), { size: 18, align: 'center', col: P.cream });
      });
      K.source(ctx, 'SENATE BILL S.5493 · SOURCE: BILL SUMMARY, SANDERS OFFICE', span(t, tPa - .2, tPa + .4) * (1 - span(t, r10 - .3, r10)));
      // 4.11: no country has one
      const zu = span(t, r11 - .2, r11 + .4);
      if (zu > 0) {
        big(ctx, [['0', .9]], 960 - measure('0', 200, true) / 2, 430, 200, zu); caps(ctx, 'COUNTRIES WITH SUCH A BAN', 960, 490, span(t, tCo - .1, tCo + .4), { size: 26, align: 'center', col: P.cream });
        for (let i = 0; i < 10; i++) { const u = span(t, r11 + i * .05, r11 + .5 + i * .05); if (u <= 0) continue; const x = 960 + (i - 4.5) * 92;
          ctx.save(); ctx.globalAlpha *= expoOut(u); ctx.strokeStyle = rgba(AMBER.lit, .55); ctx.lineWidth = 2.5; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.roundRect(x - 34, 590 + (1 - expoOut(u)) * 30, 68, 68, 10); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
        K.source(ctx, 'SOURCE: WIKIPEDIA, "SUPERINTELLIGENCE BAN", AS OF DEC 1, 2026', span(t, r11 + .2, r11 + .8));
      }
      bar(ctx, t);
    } };

  // ================================================================ S10 BRAKE 2 OF 3 · A RISING LIMIT
  const GX = { x0: 470, x1: 1450, y0: 740, y1: 250 };
  const S10 = { id: '4.12', out: { k: 'fn', lead: .6, dur: 1.05, fn: barFn('portal', SEG(2), { radius: 6 }) },
    draw(ctx, t, s) {
      const a = s.a, tLi = s.w('a limit'), tRi = s.w('rises'), tSa = s.w('safety'), tPv = s.w('proven'), r13 = s.r('4.13'), r14 = s.r('4.14'), tPr = s.w('promise'), tNu = s.w('no numbers'), tNo = s.w('nobody');
      gnd(ctx, t, { col: CYAN.deep, glow: [960, 440, 1000, .32] });
      const cu = span(t, a - .35, a + .9), co = span(t, tLi - .55, tLi + .25);
      K.chapterCard(ctx, t, 1, cu, { out: co });
      const gu = span(t, tLi - .4, tLi + .5); if (gu > 0) {
        ctx.save(); ctx.globalAlpha *= clamp(gu * 2);
        // axes
        ctx.strokeStyle = rgba(STEEL.base, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(GX.x0, GX.y1 - 20); ctx.lineTo(GX.x0, GX.y0); ctx.lineTo(lerp(GX.x0, GX.x1 + 40, sineIO(gu)), GX.y0); ctx.stroke();
        caps(ctx, 'CAPABILITY', GX.x0 - 12, GX.y1 - 40, gu, { size: 16, col: INK.sub }); caps(ctx, 'TIME', GX.x1 + 40, GX.y0 + 34, gu, { size: 16, align: 'right', col: INK.sub });
        // the ceiling: steps up each time safety is proven (+ one more on "Flexible")
        const steps = [tRi, tSa, tPv, r13 + .05].map((tt, i) => (i === 3 ? K.back(span(t, tt - .1, tt + .5)) : expoOut(span(t, tt - .1, tt + .35))));
        const lv = (j) => GX.y0 - 150 - 95 * steps.slice(0, j).reduce((p, q) => p + q, 0);
        const xs = [GX.x0, GX.x0 + 240, GX.x0 + 480, GX.x0 + 720, GX.x0 + 900, GX.x1];
        ctx.strokeStyle = C2.base; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(xs[0], lv(0));
        for (let j = 1; j <= 4; j++) { ctx.lineTo(xs[j], lv(j - 1)); ctx.lineTo(xs[j], lv(j)); } ctx.lineTo(xs[5], lv(4)); ctx.stroke();
        K.halo(ctx, xs[4], lv(4), 220, .2, CYAN.deep, CYAN.body);
        caps(ctx, 'THE LIMIT', xs[5] - 4, lv(4) - 18, gu, { size: 16, align: 'right', col: C2.lit });
        // ticks: SAFETY PROVEN
        [tRi, tSa, tPv].forEach((tt, j) => { const u = span(t, tt - .1, tt + .4); if (u > 0) B.tickBox(ctx, xs[j + 1] - 34, lv(j) - 34, 30, u, { base: C2.base, core: CYAN.core }); });
        caps(ctx, 'SAFETY PROVEN', xs[1] - 52, lv(0) - 62, span(t, tSa - .2, tSa + .3), { size: 18, col: CYAN.core });
        // the capability line climbs under the ceiling
        const prog = clamp((t - tLi + .3) / (r14 - tLi + .3));
        ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 4; ctx.beginPath();
        for (let x = GX.x0; x <= lerp(GX.x0, GX.x1, prog); x += 6) { let j = 0; while (j < 4 && x > xs[j + 1]) j++; const cap = lv(j) + 26, base = GX.y0 - 40 - (x - GX.x0) * .35;
          const y = Math.max(cap, base + 10 * Math.sin(x * .03 + t)); x === GX.x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
        // 4.14: empty number boxes on the axis, the empty enforcer seat
        const nb = span(t, tNu - .3, tNu + .4);
        for (let j = 0; j < 5; j++) { const y = lv(j); ctx.save(); ctx.globalAlpha *= nb; ctx.strokeStyle = rgba(C2.lit, .8); ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.roundRect(GX.x0 - 84, y - 16, 62, 32, 5); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
        caps(ctx, 'NO NUMBERS', GX.x0 - 54, GX.y0 + 46, nb, { size: 20, align: 'center', col: CYAN.core });
        const se = span(t, tNo - .4, tNo + .3);
        if (se > 0) { const cx = 1640, cy = 740; ctx.save(); ctx.globalAlpha *= se; K.halo(ctx, cx, cy - 120, 160, .15, P.halo0, GOLD.core);
          ctx.fillStyle = mixHex(NIGHT.edge, STEEL.shade, .35); ctx.beginPath(); ctx.roundRect(cx - 50, cy - 220, 100, 130, 14); ctx.fill(); ctx.fillRect(cx - 60, cy - 96, 120, 18); ctx.fillRect(cx - 52, cy - 78, 10, 78); ctx.fillRect(cx + 42, cy - 78, 10, 78); ctx.restore();
          caps(ctx, 'NOBODY TO ENFORCE IT', cx, cy + 40, se, { size: 18, align: 'center', col: P.cream }); }
        ctx.restore();
      }
      caps(ctx, 'A LIMIT THAT RISES AS SAFETY IS PROVEN', 960, 170, span(t, tLi - .1, tLi + .4) * (1 - span(t, r14 - .3, r14)), { size: 24, align: 'center', col: C2.lit });
      const pu = span(t, tPr - .2, tPr + .3);
      if (pu > 0) { caps(ctx, 'A PROMISE TO ITSELF · VOLUNTARY', 960, 170, pu, { size: 24, align: 'center', col: P.cream }); K.source(ctx, 'SOURCE: TECHCRUNCH, NOV 30, 2026', pu); }
      bar(ctx, t);
    } };

  // ================================================================ S11 BRAKE 3 OF 3 · tests → wait → gate (one line, the camera trucks along)
  const ST = { bench: 960, band0: 1980, band1: 2980, gate: 3560 };
  const S11 = { id: '4.15', out: { k: 'fn', lead: .4, dur: 1.15, fn: barFn('pull', () => BOOK.fig) },
    draw(ctx, t, s) {
      const a = s.a, r16 = s.r('4.16'), tMa = s.w('Mandatory'), tOu = s.w('outside examiners'), r17 = s.r('4.17'), tTw = s.w('two or three'), tNe = s.w('the next'), r18 = s.r('4.18'), tBl = s.w('block'), tRe = s.w('release');
      gnd(ctx, t, { col: STEEL.shade, glow: [960, 440, 1000, .3] });
      const cu = span(t, a - .35, a + .9), co = span(t, r16 - .55, r16 + .2);
      K.chapterCard(ctx, t, 2, cu, { out: co });
      const wu = span(t, r16 - .5, r16 + .4); if (wu > 0) {
        // camera: bench → band → gate
        const camX = lerp(lerp(0, (ST.band0 + ST.band1) / 2 - 960 - 80, quartIO(span(t, r17 - .3, r17 + 1.2))), ST.gate - 960 + 160, quartIO(span(t, r18 - .3, r18 + 1.0))) + drift(t, 6, 2);
        ctx.save(); ctx.globalAlpha *= clamp(wu * 2); ctx.translate(-camX, 0);
        const fl = 700;   // the floor line
        ctx.fillStyle = rgba(STEEL.base, .25); ctx.fillRect(300, fl, 4000, 2);
        // the model: rides along the line (bench → start of the band → in front of the gate)
        const mvx = lerp(lerp(ST.bench, ST.band0, quartIO(span(t, r17 - .2, r17 + 1.0))), ST.gate - 300, quartIO(span(t, r18 - .2, r18 + .9)));
        // 4.16 bench + fence + examiner
        ctx.fillStyle = K.lin(ctx, 0, fl - 90, 0, fl, [[0, STEEL.shade], [1, NIGHT.b]]); ctx.fillRect(ST.bench - 170, fl - 90, 340, 24); ctx.fillRect(ST.bench - 150, fl - 66, 18, 66); ctx.fillRect(ST.bench + 132, fl - 66, 18, 66);
        caps(ctx, 'TEST BENCH', ST.bench, fl + 40, wu, { size: 16, align: 'center', col: INK.sub });
        B.fence(ctx, 1190, 1310, fl, 230, t, span(t, r16 - .1, r16 + .6));
        caps(ctx, 'THE LAB', 1100, 440, span(t, r16, r16 + .5), { size: 16, align: 'right', col: CYAN.body }); caps(ctx, 'OUTSIDE', 1400, 440, span(t, r16, r16 + .5), { size: 16, col: STEEL.lit });
        const ex = span(t, tOu - .7, tOu + .1);
        if (ex > 0) { ctx.save(); ctx.globalAlpha *= ex; K.person(ctx, 1520, fl, 250, { pose: 'stand', dir: -1, look: .1, light: -1 }); ctx.restore(); K.clipboard(ctx, 1460, 560, 92, span(t, tOu, tOu + 1.4), t); }
        caps(ctx, 'OUTSIDE EXAMINERS', 1520, fl + 40, span(t, tOu - .1, tOu + .4), { size: 20, align: 'center', col: STEEL.lit });
        const mu = span(t, tMa - .2, tMa + .3); if (mu > 0) { ctx.save(); ctx.globalAlpha *= mu; ctx.strokeStyle = rgba(STEEL.lit, .9); ctx.lineWidth = 3; const w = capsW('MANDATORY', 26, .24) + 40; ctx.beginPath(); ctx.roundRect(ST.bench - w / 2, 300, w, 54, 8); ctx.stroke(); ctx.restore(); caps(ctx, 'MANDATORY', ST.bench, 337, mu, { size: 26, align: 'center', col: STEEL.core, spacing: .24 }); }
        // 4.17 the waiting band MODEL → NEXT MODEL
        const bu = span(t, r17 + .2, r17 + 1.0);
        if (bu > 0) { const n = 13, x0 = ST.band0 + 110, x1 = ST.band1 - 110, cw = (x1 - x0) / n, fill = span(t, tTw - .4, tNe + .2);
          for (let i = 0; i < n; i++) { const k = span(bu, i / n * .5, i / n * .5 + .5); if (k <= 0) continue; const x = x0 + i * cw, on = span(fill, i / n, (i + 1) / n);
            ctx.fillStyle = on > 0 ? mixHex(NIGHT.d, STEEL.base, .25 + .6 * on) : rgba(STEEL.shade, .35); ctx.globalAlpha = clamp(wu * 2) * k; ctx.beginPath(); ctx.roundRect(x + 3, 520, cw - 6, 60, 6); ctx.fill(); }
          ctx.globalAlpha = clamp(wu * 2);
          big(ctx, [['60–90 ', .9], ['days', 0]], (ST.band0 + ST.band1) / 2 - measure('60–90 days', 84, true) / 2, 470, 84, span(t, tTw - .3, tTw + .3));
          caps(ctx, 'WAITING PERIOD', (ST.band0 + ST.band1) / 2, 360, bu, { size: 20, align: 'center', col: STEEL.lit });
          T(ctx, '“perhaps 60 to 90 days” · DARIO AMODEI, ESSAY, NOV 30, 2026', (ST.band0 + ST.band1) / 2, 650, { size: 22, serif: true, col: INK.sub, align: 'center', a: span(t, tTw + .2, tTw + .8) });
          ctx.save(); ctx.globalAlpha *= bu * (.45 + .3 * fill); ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.arc(ST.band1, 550, 70, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
          caps(ctx, 'NEXT MODEL', ST.band1, 660 - 20, bu, { size: 16, align: 'center', col: CYAN.body }); caps(ctx, 'MODEL', ST.band0, 660 - 20, bu * (1 - span(t, r18 - .2, r18 + .3)), { size: 16, align: 'center', col: CYAN.body }); }
        // 4.18 the release arrow and the gate
        const ru = span(t, r18 + .1, r18 + .9);
        if (ru > 0) { const ax0 = ST.gate - 230, ax1 = lerp(ax0, ST.gate + 300, sineIO(ru)) - 260 * span(t, tBl, tBl + .4) * 0; ctx.strokeStyle = rgba(CYAN.body, .85); ctx.lineWidth = 8; ctx.lineCap = 'round';
          const stop = ST.gate - 70, end = Math.min(ax1, stop); ctx.beginPath(); ctx.moveTo(ax0, 550); ctx.lineTo(end, 550); ctx.stroke();
          ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.moveTo(end + 26, 550); ctx.lineTo(end - 6, 528); ctx.lineTo(end - 6, 572); ctx.closePath(); ctx.fill();
          caps(ctx, 'RELEASE', ax0 + 60, 520, ru, { size: 16, col: CYAN.body }); }
        const gt = K.back(span(t, tBl - .35, tBl + .3));
        if (gt > 0) { const gy = lerp(220, 430, gt); ctx.save(); ctx.globalAlpha *= clamp(gt * 3); K.halo(ctx, ST.gate + 20, 560, 200, .25 * bump(t, tBl, .9), STEEL.base, STEEL.core);
          ctx.fillStyle = STEEL.shade; ctx.fillRect(ST.gate - 60, 380, 14, fl - 380); ctx.fillRect(ST.gate + 100, 380, 14, fl - 380);
          for (let b = 0; b < 5; b++) { ctx.fillStyle = K.lin(ctx, 0, gy, 0, gy + 260, [[0, STEEL.lit], [1, STEEL.shade]]); ctx.fillRect(ST.gate - 40 + b * 30, gy, 12, 260); }
          ctx.fillStyle = STEEL.base; ctx.fillRect(ST.gate - 50, gy, 156, 14); ctx.fillRect(ST.gate - 50, gy + 246, 156, 14); ctx.restore();
          caps(ctx, 'GOVERNMENT CAN BLOCK RELEASE', ST.gate + 30, 330, span(t, tBl - .1, tBl + .4), { size: 22, align: 'center', col: STEEL.core }); }
        // the model disc
        K.machine(ctx, mvx, 550 - 0 * span(t, r17, r17 + 1), 56, t, { think: .35 });
        ctx.restore();
      }
      K.source(ctx, 'SOURCES: ANTHROPIC POLICY PAPER, 2026 · DARIO AMODEI, ESSAY, NOV 30, 2026', span(t, r16, r16 + .5) * (1 - span(t, s.b - .7, s.b - .3)));
      void tRe;
      bar(ctx, t);
    } };

  // ================================================================ S12 the rulebook
  const BOOK = { x: 960, y: 470, w: 1040, h: 560, fig: [460, 250, 448, 252] };
  const S12 = { id: '4.19', out: { k: 'fn', lead: .4, dur: 1.15, fn: barFn('pull', [1250, 408, 220, 124]) },
    draw(ctx, t, s) {
      const a = s.a, tCo = s.w('company'), tWr = s.w('write'), tRb = s.w('rulebook');
      gnd(ctx, t, { col: STEEL.shade, glow: [960, 440, 1000, .3] });
      const L = BOOK.x - BOOK.w / 2, Tp = BOOK.y - BOOK.h / 2;
      // the open book: two pages, a spine
      ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(L + 14, Tp + 20, BOOK.w, BOOK.h, 10); ctx.fill();
      ctx.fillStyle = STEEL.deep; ctx.beginPath(); ctx.roundRect(L - 14, Tp - 10, BOOK.w + 28, BOOK.h + 22, 12); ctx.fill();
      K.paper(ctx, L, Tp, BOOK.w / 2 - 4, BOOK.h, .85); K.paper(ctx, BOOK.x + 4, Tp, BOOK.w / 2 - 4, BOOK.h, 1);
      ctx.fillStyle = rgba(PAPER.ink, .25); ctx.fillRect(BOOK.x - 2, Tp, 4, BOOK.h);
      // left page: the line just seen, small (tests → wait → gate)
      const f = BOOK.fig; ctx.fillStyle = NIGHT.a; ctx.fillRect(...f);
      ctx.save(); ctx.beginPath(); ctx.rect(...f); ctx.clip(); K.machine(ctx, f[0] + 90, f[1] + 140, 26, t, { think: .3 });
      ctx.strokeStyle = CYAN.body; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(f[0] + 130, f[1] + 140); ctx.lineTo(f[0] + 300, f[1] + 140); ctx.stroke();
      for (let b = 0; b < 5; b++) { ctx.fillStyle = STEEL.lit; ctx.fillRect(f[0] + 320 + b * 14, f[1] + 70, 6, 140); } ctx.restore();
      T(ctx, 'RULES FOR FRONTIER AI', L + 44, Tp + 56, { size: 16, weight: 600, col: PAPER.ink2, spacing: .16 });
      // right page: three rules, written by the company's hand
      const rules = ['1  Outside tests', '2  A waiting period', '3  A gate on release'], w0 = tCo - .2, w1 = tRb + .3;
      let tip = [BOOK.x + 60, Tp + 150];
      rules.forEach((r, i) => { const k = span(t, lerp(w0, w1, i / 3), lerp(w0, w1, (i + 1) / 3)), y = Tp + 160 + i * 110; if (k <= 0) return;
        const w = measure(r, 46, true); ctx.save(); ctx.beginPath(); ctx.rect(BOOK.x + 50, y - 50, w * k + 4, 70); ctx.clip(); T(ctx, r, BOOK.x + 54, y, { size: 46, serif: true, col: PAPER.ink }); ctx.restore();
        if (k < 1) tip = [BOOK.x + 54 + w * k, y - 6 + Math.sin(t * 30) * 3]; else tip = [BOOK.x + 54 + w, y - 6]; });
      const hu = span(t, a - .3, a + .5) * (1 - span(t, s.b - .9, s.b - .4));
      B.cyanHand(ctx, [tip[0] + 520, tip[1] + 520], tip, t, hu);
      caps(ctx, 'WRITING ITS OWN RULEBOOK', 960, 132, span(t, tWr - .2, tWr + .3), { size: 26, align: 'center', col: CYAN.body });
      caps(ctx, 'DAVE KARPF, TECHPOLICY.PRESS, SEPT 17: THE PACE SHOULD NOT BE SET BY THE INDUSTRY ITSELF', 110, 838, span(t, tRb - .2, tRb + .4), { size: 16, col: INK.sub, spacing: .12 });
      bar(ctx, t);
    } };
  return [S7, S8, S9, S10, S11, S12];
}
const rise = K.rise;
