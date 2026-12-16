// Film 100 · c10 (10.01–10.17, builder B2) · what has to happen: the big answer (the ring's five arcs) · what it asks of us · the next 12 months
// S1 '10.01' leitbild visit 3: c09's paid dots rise into the ring over the village street, you look up, the hook's question returns
//                                                                   carrier: the ring's rim splits into five arcs →
// S2 '10.02' THE BIG ANSWER: the ring glides to the centre, five arcs light one by one (FIND · PAY · FLOOR ½¢ PER $ · LADDER · PEACE);
//    10.06 WOW: the arcs close into the golden ring · 10.07 FIND and PAY dim: the easy part · 10.08 FLOOR, LADDER, PEACE glow: the hard part: us
//                                                                   carrier: the word "us" becomes the first of the four →
// S3 '10.09' VOTERS: an upright voter at a budget sheet holds the aid line up while the other lines are squeezed (budgets are tight)
//                                                                   carrier: the aid line travels with the camera pan and becomes →
// S4 '10.10' RICH COUNTRIES: the fair-rate line; the amber line of what poor countries pay slides down onto it (the gap of 8.06 shrinks)
//                                                                   carrier: the gold line becomes the display's light →
// S5 '10.11' POOR COUNTRIES: programmers in Lomé at the big display, the map of Togo, every dot lit (the room of 11.14)
//                                                                   carrier: the lit dots fly down onto the heads of a row of people →
// S6 '10.12' ALL OF US: the label COST over the row flips to THE ONES BUILDING THE WAY OUT; the plank of the floor is laid under their feet
//                                                                   carrier: the plank breaks into twelve tiles →
// S7 '10.13' THE NEXT 12 MONTHS: twelve month tiles (no clock), the first one lit · 10.14 it grows into NEXT YEAR'S BUDGETS: the aid bar
//    (2025 −23 %, the dashed −7 % ghost of 2026)                       carrier: the bar becomes the phone in your hand →
// S8 '10.15' you (yellow) send a short message IT'S A CHOICE; a ghost of the counter ticks up (outside the HUD zone)
//                                                                   carrier: you and the phone stay →
// S9 '10.16' you send money home: two coins, fees cut out (OTHER SERVICES 7.3 % · FULLY DIGITAL ≈ 4.6 %), the digital one reaches your family
//                                                                   carrier: the coins join the interest stream →
// S10 '10.17' the interest stream (8.05) thins: BACK FAIR RATES; its coins fall into floor planks · 3.7 BN PEOPLE (UNCTAD); the plank glows into dawn
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f100_kit.mjs';
import * as B from '../lib/f100_b2.mjs';
import { RIV_DOTS } from './c09.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, halo, lin, prng, GOLD, STEEL, AMBER, INK, CYAN, SUN, VIL, PAPER } = K;

// the screen position of a design point under B.push at the end of a shot (the shot's push holds its last zoom after s.b)
const pushedPt = ([x, y], t, amt, fx, fy) => { const z = 1 + amt, cx = fx + K.drift(t, 4, 1), cy = fy + K.drift(t, 3, 3); return [cx + (x - cx) * z, cy + (y - cy) * z]; };

export default async function c10(Tm, R) {
  // ---------------------------------------------------------------- the leitbild camera (S1 and S2 share it, so the hand-over is seamless)
  const vcam = (t) => ({ x: K.drift(t, 6, 1), y: K.drift(t, 3, 4), z: 1 + .045 * sineIO(span(t, R['10.01'] - .4, R['10.02'] + .3)), fx: VIL.rx, fy: VIL.ry });
  const vil = (ctx, t, o = {}) => K.village(ctx, t, { cam: vcam(t), dawn: .32, ring: 1, crowd: 1, lift: .45, ...o });

  // ================================================================ S1 leitbild visit 3 · the question returns
  const S1 = { id: '10.01', out: B.handOver({ lead: .3, dur: .6 }),
    draw(ctx, t, s) {
      const rg = .35 + .65 * sineIO(span(t, s.a + .1, s.a + 1.8)), lu = sineIO(span(t, s.w('for you') - .5, s.w('for you') + 1));
      const g = vil(ctx, t, { ring: rg, you: { look: lerp(.35, .95, lu) } });
      // c09's paid dots (where 9.14 left them, its push included) rise into the ring and feed its light
      const [rx, ry, RR, rr] = g.ring, dots = RIV_DOTS(), n = dots.length, mR = (RR + rr) / 2;
      dots.forEach((p, i) => { const st = s.a - .25 + (i % 14) * .035 + Math.floor(i / 14) * .1, k = span(t, st, st + 1.4); if (k >= 1) return;
        const e = sineIO(k), p0 = pushedPt(p, t, .02, W / 2, 480), th = -Math.PI * .5 + (i / n) * Math.PI * 2, p1 = [rx + Math.cos(th) * mR, ry + Math.sin(th) * mR];
        const [x, y] = B.qPt(p0, [(p0[0] + p1[0]) / 2 - 140, Math.min(p0[1], p1[1]) - 170], p1, e), a = 1 - span(k, .82, 1);
        halo(ctx, x, y, 26, .5 * a, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = rgba(GOLD.core, .95 * a); ctx.beginPath(); ctx.arc(x, y, 7.5 - 2 * e, 0, 7); ctx.fill(); });
      // the hook's question, as it was asked in minute one (left of the ring, over the dark sky)
      const q = (ph) => s.w(ph);
      B.sayLine(ctx, t, [['So', s.a], ['what', q('what has')], ['has', q('has to')], ['to', q('to happen')], ['happen', q('happen')]], 470, 250, 68, { align: 'center' });
      B.sayLine(ctx, t, [['for', q('for you')], ['you', q('you to'), 1], ['to', q('to see')], ['see', q('see this')], ['this', q('this day')], ['day?', q('day')]], 470, 336, 68, { align: 'center' });
    } };

  // ================================================================ S2 THE BIG ANSWER: five arcs · the ring closes · the easy part · the hard part: us
  const RC = { x: 960, y: 428, R: 250, r: 168 }, NOUN = ['machine', 'phone', 'floor', 'ladder', 'peace'], ANG = (k) => (-54 + 72 * k) * Math.PI / 180;
  const arcSeg = (ctx, x, y, R, r, a0, a1, fill) => { ctx.beginPath(); ctx.arc(x, y, R, a0, a1); ctx.arc(x, y, r, a1, a0, true); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
  const US = { x: 578, y: 392, size: 60 }, VT = { x: 600, y: 352, size: 76 };
  const S2 = { id: '10.02',
    out: { k: 'fn', lead: .35, dur: 1.0, fn: (ctx, u, dA, dB) => {   // the word "us" travels to the voter and becomes VOTERS
      dB(ctx); const a = 1 - sineIO(span(u, 0, .55)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; dA(ctx); ctx.restore(); }
      const e = sineIO(span(u, .02, .8)), wu = K.measure('us', US.size, true), x = lerp(US.x + wu / 2, VT.x, e), y = lerp(US.y, VT.y, e) - 50 * Math.sin(Math.PI * e), a2 = 1 - span(u, .62, .95);
      if (a2 > 0) big(ctx, [['us', .95]], x, y, lerp(US.size, VT.size, e), a2, { align: 'center' }); } },
    draw(ctx, t, s) {
      const m = sineIO(span(t, s.a + .05, s.a + 1.5));                 // the ring glides to the centre, the village dims away
      const g = vil(ctx, t, { ring: 1, ringA: 1 - span(t, s.a - .1, s.a + .4), you: { look: .95 } });
      if (m > 0) { ctx.save(); ctx.globalAlpha *= m; K.ground(ctx, t, { glow: [960, 440, 1000, .42] }); ctx.restore(); }
      const [gx, gy, gR, gr] = g.ring, x = lerp(gx, RC.x, m) + K.drift(t, 3, 5) * m, y = lerp(gy, RC.y, m) + K.drift(t, 2, 6) * m, R = lerp(gR, RC.R, m), r = lerp(gr, RC.r, m);
      const split = sineIO(span(t, s.a - .2, s.a + .45)), close = sineIO(span(t, s.w('war') - .1, s.w('war') + .7)), gap = .055 * split * (1 - close);
      const easy = span(t, s.r('10.07') + .3, s.r('10.07') + 1), hard = span(t, s.r('10.08') + .1, s.r('10.08') + .8), wow = K.bump(t, s.w('war') + .5, 2.6);
      // 10.06 WOW: closed, the golden ring of the leitbild burns behind the arcs (rays, bloom)
      if (close > 0) { K.ring(ctx, x, y, R, r, t, { a: close * (1 - .35 * easy), rays: close }); halo(ctx, x, y, R * 2.2, .35 * wow, rgba(SUN.hot, 1), SUN.core); }
      NOUN.forEach((ph, k) => {
        const C = K.CHAPTERS[k], c = ANG(k), a0 = c - Math.PI / 5 + gap, a1 = c + Math.PI / 5 - gap, w = s.w(ph), lit = span(t, w - .15, w + .45);
        const dim = k < 2 ? 1 - .7 * easy : 1, gl = k >= 2 ? hard : 0;
        // the empty slot (pale steel, translucent: an arc still to be built); it lights in the chapter's colour on its noun
        arcSeg(ctx, x, y, R, r, a0, a1, rgba(STEEL.base, (.16 - .1 * close * lit) * split)); ctx.save(); ctx.strokeStyle = rgba(STEEL.lit, .5 * split * (1 - lit)); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        if (lit > 0) { ctx.save(); ctx.globalAlpha *= lit * dim * (1 - .25 * close * (1 - gl)); arcSeg(ctx, x, y, R, r, a0, a1, mixHex(C.col, GOLD.lit, .15)); ctx.restore();
          const mx = x + Math.cos(c) * (R + r) / 2, my = y + Math.sin(c) * (R + r) / 2; halo(ctx, mx, my, (R - r) * 1.7, (.3 + .45 * gl * (.85 + .15 * Math.sin(t * 2.4 + k))) * lit * dim, rgba(C.col, 1), C.col); }
        // the chapter sign and its name, outside the ring
        const su = span(t, w - .25, w + .5) * span(m, .5, 1), so = R + 74, sx = x + Math.cos(c) * so, sy = y + Math.sin(c) * so, cs = Math.cos(c);
        K.chapterSign(ctx, k + 1, sx, sy, 68, su * dim, t);
        const al = cs > .3 ? 'left' : cs < -.3 ? 'right' : 'center', lx = al === 'center' ? sx : sx + cs * 60, ly = al === 'center' ? sy + 76 : sy + Math.sin(c) * 46 + 9;
        caps(ctx, k === 2 ? 'FLOOR · ½¢ PER $' : C.name, lx, ly, su * dim, { size: 28, col: C.col, align: al, spacing: .2 });
      });
      // 10.07 / 10.08: the easy part (right, by FIND and PAY) · the hard part: us (left, by FLOOR, LADDER, PEACE)
      big(ctx, [['The easy part', 0]], 1318, 392, 60, easy, { align: 'left' });
      big(ctx, [['The hard part:', 0]], 560, US.y, US.size, hard, { align: 'right' });
      big(ctx, [['us', .95]], US.x, US.y, US.size, span(t, s.w('us') - .15, s.w('us') + .35) * (1 - span(t, s.b - .36, s.b - .3)), { align: 'left' });
    } };

  // ================================================================ S3 VOTERS: the aid line held up on a tight budget sheet
  const SH = { x: 1150, y: 470, w: 500, h: 580, rot: -.035 }, ROWS = 9, AIDI = 5, rowY = (i) => -SH.h / 2 + 120 + i * 47, rowF = (i) => [.82, .64, .9, .55, .74, .7, .6, .86, .5][i];
  const shPt = (lx, ly) => { const c = Math.cos(SH.rot), sn = Math.sin(SH.rot); return [SH.x + lx * c - ly * sn, SH.y + lx * sn + ly * c]; };
  const AID0 = shPt(-SH.w / 2 + 130, rowY(AIDI)), AID1 = shPt(-SH.w / 2 + 130 + (SH.w - 180) * rowF(AIDI), rowY(AIDI));
  const VOT = [600, 900, 450];
  const RG = { x: 360, y: 760, w: 1200, lo: 150, hi: 380 }, FAIRY = RG.y - 190;
  const S3 = { id: '10.09',
    out: { k: 'fn', lead: .6, dur: 1.6, fn: B.panS({ dir: -1, carrier: (ctx, u, t) => {   // the aid line travels with the pan and lies down as the fair-rate line
      const e = sineIO(u), x0 = lerp(AID0[0], RG.x, e), x1 = lerp(AID1[0], RG.x + RG.w, e), y0 = lerp(AID0[1], FAIRY, e), y1 = lerp(AID1[1], FAIRY, e), a = 1 - span(u, .9, 1);
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = lerp(14, 4, e); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
      halo(ctx, (x0 + x1) / 2, (y0 + y1) / 2, 160, .25 * a, rgba(GOLD.lit, 1), GOLD.core); } }) },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [980, 480, 1000, .42] });
      B.push(ctx, t, s, { amt: .025, fx: 900, fy: 520 });
      const hu = sineIO(span(t, s.a - .2, s.a + 1)), sq = sineIO(span(t, s.w('tight') - .5, s.w('tight') + .5)), pay = span(t, s.w('keep paying') - .2, s.w('keep paying') + .6);
      const gone = 1 - span(t, s.b - .6, s.b - .5);                    // the aid line leaves with the pan carrier (its lead .6)
      // the budget sheet (paper), its lines squeezed when budgets are tight; the aid line kept at full length
      ctx.save(); ctx.translate(SH.x, SH.y); ctx.rotate(SH.rot); const sx = 1 - .06 * sq;
      ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(-SH.w / 2 * sx + 14, -SH.h / 2 + 18, SH.w * sx, SH.h);
      ctx.fillStyle = lin(ctx, -SH.w / 2, 0, SH.w / 2, 0, [[0, PAPER.edge], [.08, PAPER.body], [1, PAPER.lit]]); ctx.fillRect(-SH.w / 2 * sx, -SH.h / 2, SH.w * sx, SH.h);
      K.T(ctx, 'BUDGET', -SH.w / 2 * sx + 34, -SH.h / 2 + 62, { size: 22, weight: 700, col: PAPER.ink, spacing: .2 }); ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(-SH.w / 2 * sx + 34, -SH.h / 2 + 78, SH.w * sx - 68, 2);
      for (let i = 0; i < ROWS; i++) { const y = rowY(i), x0 = -SH.w / 2 + 130, full = (SH.w - 180) * rowF(i);
        ctx.fillStyle = rgba(PAPER.ink2, .45); ctx.fillRect(-SH.w / 2 * sx + 34, y - 8, 64, 9);
        if (i === AIDI) { if (gone <= 0) continue; ctx.save(); ctx.globalAlpha *= gone; K.T(ctx, 'AID', -SH.w / 2 * sx + 34, y + 1, { size: 17, weight: 700, col: GOLD.shade, spacing: .16 });
          ctx.fillStyle = lin(ctx, 0, y - 10, 0, y + 10, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.base]]); ctx.fillRect(x0, y - 9, full, 16); ctx.restore(); continue; }
        const L = full * (1 - sq * (.18 + .14 * ((i * 7) % 5) / 4)); ctx.fillStyle = rgba(PAPER.ink, .55); ctx.fillRect(x0 * sx, y - 7, L * sx, 12);
        if (sq > 0) { ctx.fillStyle = rgba(AMBER.base, .9 * sq); ctx.fillRect(x0 * sx + L * sx + 4, y - 9, 4, 16); } }
      ctx.restore();
      if (gone > 0) halo(ctx, (AID0[0] + AID1[0]) / 2, AID0[1], 260, (.2 + .3 * pay) * gone, rgba(GOLD.lit, 1), GOLD.core);
      // the voter: upright, holding the aid line up (a gold thread from the hand to the line)
      const hands = K.person(ctx, VOT[0], VOT[1], VOT[2], { pose: 'stand', dir: 1, long: true, look: .12 + .04 * Math.sin(t * .7), light: 1, rim: GOLD.lit, armR: [lerp(.25, 1.18, hu), lerp(.12, 1.5, hu)] });
      const hp = hands.R || [VOT[0] + 120, VOT[1] - VOT[2] * .62];
      if (hu > 0 && gone > 0) { ctx.save(); ctx.globalAlpha *= hu * gone; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hp[0], hp[1]); ctx.quadraticCurveTo((hp[0] + AID0[0]) / 2, Math.max(hp[1], AID0[1]) + 18 * (1 - pay), AID0[0], AID0[1]); ctx.stroke(); ctx.restore();
        halo(ctx, hp[0], hp[1], 40, .5 * hu * gone, rgba(GOLD.lit, 1), GOLD.core); }
      big(ctx, [['Voters', .3]], VT.x, VT.y, VT.size, span(t, s.a + .25, s.a + .65), { align: 'center' });
    } };

  // ================================================================ S4 RICH COUNTRIES: fair rates
  const S4 = { id: '10.10',
    out: { k: 'fn', lead: .35, dur: .95, fn: (ctx, u, dA, dB) => {   // the fair-rate line shrinks into the display's light in Lomé
      dB(ctx); const a = 1 - sineIO(span(u, 0, .5)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; dA(ctx); ctx.restore(); }
      const [dx, dy, dw, dh] = B.LOME.disp, e = sineIO(u), x0 = lerp(RG.x, dx, e), x1 = lerp(RG.x + RG.w, dx + dw, e), y = lerp(FAIRY, dy + dh + 10, e), a2 = 1 - span(u, .7, 1);
      ctx.save(); ctx.globalAlpha = a2; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.restore(); } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 520, 1000, .42] });
      B.push(ctx, t, s, { amt: .02, fy: 560 });
      const fair = sineIO(span(t, s.w('fair rates') - .35, s.w('rates') + .7)), hi = lerp(RG.hi, 190, fair), tg = span(t, s.a + .6, s.a + .75);
      B.rateLines(ctx, t, { x: RG.x, y: RG.y, w: RG.w, lo: RG.lo, hi, uLo: 1, uHi: 1, uGap: 1, labels: ['RICH-COUNTRY RATES', fair < .5 ? 'WHAT POOR COUNTRIES PAY' : ''] });
      // the fair-rate line (carried in from the voter's sheet): dashed gold; the amber line lands on it and turns gold
      ctx.save(); ctx.globalAlpha *= tg; ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 3; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 12; ctx.beginPath(); ctx.moveTo(RG.x, FAIRY); ctx.lineTo(RG.x + RG.w, FAIRY); ctx.stroke(); ctx.restore();
      if (fair > .6) { const k = span(fair, .6, 1); ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = GOLD.lit; ctx.fillRect(RG.x, RG.y - hi - 2.5, RG.w, 5); ctx.restore(); halo(ctx, 960, RG.y - hi, 420, .25 * k, rgba(GOLD.lit, 1), GOLD.core); }
      caps(ctx, 'FAIR RATES', RG.x + RG.w - 20, FAIRY - 18, tg, { size: 22, col: GOLD.lit, align: 'right', spacing: .22 });
      big(ctx, [['Rich countries', .3]], W / 2, 222, 76, span(t, s.a - .05, s.a + .4), { align: 'center' });
    } };

  // ================================================================ S5 POOR COUNTRIES: Lomé, the display, the map of Togo, every dot lit
  const [DX, DY, DW, DH] = B.LOME.disp, TGB = [DX + DW * .5 - 120, DY + 22, 240, DH - 44], PjT = B.fitGeo('togo', TGB);
  const TOGO_DOTS = (() => { const shp = K.GEO.togo, rings = Array.isArray(shp[0][0]) ? shp : [shp], inside = (lo, la) => { let c = false; for (const rg of rings) for (let i = 0, j = rg.length - 1; i < rg.length; j = i++) { const [xi, yi] = rg[i], [xj, yj] = rg[j]; if ((yi > la) !== (yj > la) && lo < (xj - xi) * (la - yi) / (yj - yi) + xi) c = !c; } return c; };
    let lo0 = 1e9, lo1 = -1e9, la0 = 1e9, la1 = -1e9; for (const rg of rings) for (const [lo, la] of rg) { lo0 = Math.min(lo0, lo); lo1 = Math.max(lo1, lo); la0 = Math.min(la0, la); la1 = Math.max(la1, la); }
    const r = prng(1010), out = []; let guard = 0; while (out.length < 64 && guard++ < 5000) { const lo = lerp(lo0, lo1, r()), la = lerp(la0, la1, r()); if (inside(lo, la)) out.push([lo, la]); }
    out.sort((a, b) => a[1] - b[1]); return out.map(([lo, la], i) => ({ p: PjT(lo, la), rank: i / out.length })); })();   // lit from the coast (Lomé) to the north
  const PRG = [[640, 950, 330, 1], [930, 965, 350, -1], [1190, 950, 322, -1]];
  const togoScreen = (t, s, c) => (ctx, [x, y, w, h]) => {
    // left: the register's rows scrolling (the system that knows who to reach); centre: Togo; right: TOGO · EVERYONE
    for (let i = 0; i < 9; i++) { const yy = y + 40 + ((i * 44 + t * 18) % (h - 60)), wv = 120 + 90 * Math.abs(Math.sin(i * 2.3)); ctx.fillStyle = rgba(P.cream, .22); ctx.fillRect(x + 36, yy, wv, 6); ctx.fillStyle = rgba(CYAN.core, .35); ctx.fillRect(x + 36, yy - 12, 40, 5); }
    B.outlineSmooth(ctx, 'togo', PjT, { a: 1, fill: rgba(STEEL.shade, .35), stroke: rgba(STEEL.lit, .7), lw: 2 });
    TOGO_DOTS.forEach(({ p: [px, py], rank }) => { const k = span(t, c.t0 + rank * (c.t1 - c.t0), c.t0 + rank * (c.t1 - c.t0) + .3);
      if (k > 0) halo(ctx, px, py, 16, .45 * k, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = k > 0 ? mixHex(STEEL.shade, GOLD.core, k) : rgba(STEEL.base, .6); ctx.beginPath(); ctx.arc(px, py, 4.2, 0, 7); ctx.fill(); });
    caps(ctx, 'TOGO', x + w - 210, y + 70, 1, { size: 24, col: STEEL.lit, spacing: .3 });
    caps(ctx, 'EVERYONE', x + w - 210, y + 110, span(t, c.t1 - .1, c.t1 + .4), { size: 24, col: GOLD.lit, spacing: .3 });
  };
  const togoTimes = (s) => ({ t0: s.w('build systems') - .2, t1: s.w('everyone') + .1 });
  const S5 = { id: '10.11', out: B.handOver({ lead: .3, dur: .8 }),
    draw(ctx, t, s) {
      const c = togoTimes(s), all = span(t, c.t1, c.t1 + .6);
      B.lomeRoom(ctx, t, { dawn: 0, on: 1, screen: togoScreen(t, s, c), glowCol: mixHex(CYAN.body, GOLD.lit, .5 * all) });
      caps(ctx, 'LOMÉ', B.LOME.win[0] + 24, B.LOME.win[1] + B.LOME.win[3] - 22, span(t, s.a - .2, s.a + .5), { size: 20, col: P.cream, spacing: .3 });
      PRG.forEach(([x, y, h, dir], i) => { const pt = i === 1 ? sineIO(span(t, s.w('reach everyone') - .5, s.w('reach everyone') + .4)) : 0;
        K.person(ctx, x + K.drift(t, 4, i), y, h, { pose: 'stand', view: 'back', dir, long: i === 2, look: .4 + .06 * Math.sin(t * .6 + i), light: 1, rim: mixHex(CYAN.body, GOLD.lit, all), armR: [lerp(.2, 1.95, pt), lerp(.1, 2.05, pt)] }); });
      big(ctx, [['Poor countries', .3]], W / 2, 150, 64, span(t, s.a - .05, s.a + .4), { align: 'center' });
    } };

  // ================================================================ S6 ALL OF US: COST → THE ONES BUILDING THE WAY OUT · the plank laid
  const ROW = (() => { const r = prng(612), out = []; for (let i = 0; i < 9; i++) out.push([lerp(330, 1590, i / 8) + (r() - .5) * 30, 230 * (.9 + .16 * r()), r() < .5 ? 1 : -1, r() < .45]); return out; })();
  const YOU = 3, ROWY = 820, PLK = { x0: 280, x1: 1640, y: 822 };
  const S6 = { id: '10.12', out: B.handOver({ lead: .2, dur: .6 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 560, 1100, .45] });
      B.push(ctx, t, s, { amt: .025, fy: 560 });
      const bu = sineIO(span(t, s.w('building') - .3, s.w('way out') + .9));
      // the plank of the floor, laid from the centre out under their feet
      K.plank(ctx, PLK.x0, PLK.x1, PLK.y, t, { u: bu, glow: 1.2 });
      // the row (you among them); the Togo dots of 10.11 land on their heads and they come out of the dark
      ROW.forEach(([x, h, dir, long], i) => { const on = span(t, s.a - .1 + i * .05, s.a + .7 + i * .05), lit = clamp(bu * 1.6 - Math.abs(x - 960) / 700);
        ctx.save(); ctx.globalAlpha *= on; const arm = .15 + .5 * bu * (.6 + .4 * Math.sin(t * 1.1 + i));
        if (i === YOU) K.du(ctx, x, ROWY, h * .96, { pose: 'stand', look: .1, light: 1, armR: [arm, arm * .7] });
        else K.person(ctx, x, ROWY, h, { pose: 'stand', dir, long, look: .1 + .04 * Math.sin(t * .7 + i), light: 1, rim: lit > 0 ? mixHex(STEEL.lit, GOLD.lit, lit) : undefined, armR: [arm, arm * .7] });
        ctx.restore(); });
      ROW.forEach(([x, h], i) => { const d = TOGO_DOTS[(i * 7) % TOGO_DOTS.length].p, k = span(t, s.a - .3 + i * .04, s.a + .75 + i * .04); if (k >= 1 || k <= 0) return;
        const e = sineIO(k), p1 = [x, ROWY - h - 14], [px, py] = B.qPt(d, [(d[0] + p1[0]) / 2, Math.min(d[1], p1[1]) - 80], p1, e), a = 1 - span(k, .8, 1);
        halo(ctx, px, py, 24, .5 * a, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = rgba(GOLD.core, a); ctx.beginPath(); ctx.arc(px, py, 5, 0, 7); ctx.fill(); });
      // the label over the row: COST (steel) flips over to THE ONES BUILDING THE WAY OUT (gold)
      const lu = span(t, s.w('people in poverty') - .2, s.w('people in poverty') + .5), fl = sineIO(span(t, s.w('but as') - .25, s.w('the ones') + .25)), ang = Math.PI * fl, back = ang > Math.PI / 2;
      if (lu > 0) { const sy = Math.max(.02, Math.abs(Math.cos(ang))), pw = back ? 860 : 300, col = back ? GOLD.lit : STEEL.lit;
        ctx.save(); ctx.globalAlpha *= lu; ctx.translate(960, 380); ctx.scale(1, sy);
        ctx.fillStyle = rgba(P.night0, .82); ctx.beginPath(); ctx.roundRect(-pw / 2, -46, pw, 92, 12); ctx.fill(); ctx.strokeStyle = rgba(col, .9); ctx.lineWidth = 2.5; ctx.stroke();
        caps(ctx, back ? 'THE ONES BUILDING THE WAY OUT' : 'COST', 0, 12, 1, { size: back ? 32 : 38, col, align: 'center', spacing: .24 }); ctx.restore();
        if (back) halo(ctx, 960, 380, 520, .22 * span(fl, .5, 1), rgba(GOLD.lit, 1), GOLD.core); }
      big(ctx, [['All of us', .5]], W / 2, 222, 76, span(t, s.w('all of us') - .1, s.w('all of us') + .4) * (1 - span(t, s.w('people in poverty') - .3, s.w('people in poverty') + .2)), { align: 'center' });
    } };

  // ================================================================ S7 THE NEXT 12 MONTHS · 10.14 NEXT YEAR'S BUDGETS: the aid bar
  const TL = { y: 420, s: 112, g: 14 }, tx = (i) => W / 2 - (12 * (TL.s + TL.g) - TL.g) / 2 + i * (TL.s + TL.g);
  const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const PNL = [600, 175, 720, 600], BAR = { x: 820, y: 720, w: 190, h: 420 };
  const S7 = { id: '10.13',
    out: { k: 'fn', lead: .35, dur: 1.1, fn: (ctx, u, dA, dB, t) => {   // the aid bar shrinks into the phone in your hand (the panel leaves first, then you come out of the dark)
      B.seq(ctx, u, dA, dB, (c) => K.ground(c, t, G8), { aOut: [0, .42], bIn: [.38, .95] });
      const e = quartIO(u), hh = BAR.h * (1 - .23), bx = lerp(BAR.x, PHONE[0] - PHONE[2] * .25, e), by = lerp(BAR.y - hh, PHONE[1] - PHONE[2] / 2, e), bw = lerp(BAR.w, PHONE[2] * .5, e), bh = lerp(hh, PHONE[2], e), a2 = 1 - sineIO(span(u, .6, .88));
      const c0 = mixHex(STEEL.shade, CYAN.deep, e), c1 = mixHex(STEEL.base, CYAN.body, e);   // the bar's steel turns into the phone's lit screen as it lands
      ctx.save(); ctx.globalAlpha = a2; ctx.fillStyle = lin(ctx, bx, 0, bx + bw, 0, [[0, c0], [.5, c1], [1, c0]]); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, lerp(0, PHONE[2] * .08, e)); ctx.fill(); ctx.restore(); } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 480, 1000, .42] });
      B.push(ctx, t, s, { amt: .02, fy: 480 });
      const r14 = s.r('10.14'), grow = sineIO(span(t, r14 - .1, r14 + .9)), first = span(t, s.w('first steps') - .2, s.w('first steps') + .5);
      // the plank of 10.12 breaks into twelve tiles that rise into the strip (the first one stays gold)
      let p0r = PNL;
      for (let i = 0; i < 12; i++) { const e = sineIO(span(t, s.a - .25 + i * .035, s.a + .85 + i * .035)), x0 = lerp(PLK.x0, PLK.x1, i / 12) + 3, w0 = (PLK.x1 - PLK.x0) / 12 - 6;
        let x = lerp(x0, tx(i), e), y = lerp(PLK.y, TL.y, e), w = lerp(w0, TL.s, e), h = lerp(18, TL.s, e), a = 1;
        if (i === 0) { x = lerp(x, PNL[0], grow); y = lerp(y, PNL[1], grow); w = lerp(w, PNL[2], grow); h = lerp(h, PNL[3], grow); p0r = [x, y, w, h]; } else { a = 1 - span(grow, 0, .5); y += 60 * span(grow, 0, .6); }
        if (a <= 0) continue; const gold = i === 0 ? Math.max(1 - e, first) * (1 - span(grow, 0, .3)) : 1 - e, body = i === 0 ? mixHex(mixHex(NIGHTC, STEEL.shade, .35), P.night0, .3 * span(grow, 0, .4)) : mixHex(NIGHTC, STEEL.shade, .35);
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = mixHex(body, GOLD.lit, gold * .9); ctx.beginPath(); ctx.roundRect(x, y, w, h, lerp(4, 10, e)); ctx.fill();
        if (i === 0) { ctx.strokeStyle = rgba(GOLD.lit, .9 * Math.max(first, grow)); ctx.lineWidth = 2.5; ctx.stroke(); if (first > 0 && grow < 1) halo(ctx, x + w / 2, y + h / 2, 140, .4 * first * (1 - grow), rgba(GOLD.lit, 1), GOLD.core); }
        caps(ctx, MON[i], tx(i) + TL.s / 2, TL.y + TL.s + 34, span(e, .7, 1) * (1 - span(grow, 0, .3)), { size: 17, col: i === 0 ? GOLD.lit : INK.sub, align: 'center', spacing: .2 });
        ctx.restore(); }
      big(ctx, [['The next 12 months', .3]], W / 2, 290, 72, span(t, s.w('next twelve') - .1, s.w('next twelve') + .4) * (1 - span(t, r14 - .2, r14 + .2)), { align: 'center' });
      // 10.14: the panel: NEXT YEAR'S BUDGETS · the aid bar (2025: −23 %), the dashed −7 % ghost of 2026
      const pu = span(grow, .55, 1); if (pu > 0) { ctx.save(); ctx.beginPath(); ctx.roundRect(p0r[0], p0r[1], p0r[2], p0r[3], 10); ctx.clip(); ctx.globalAlpha *= pu;
        caps(ctx, "NEXT YEAR'S BUDGETS", PNL[0] + PNL[2] / 2, PNL[1] + 58, 1, { size: 28, col: GOLD.lit, align: 'center', spacing: .24 });
        const gu = span(t, s.w('falls again') - .3, s.w('again') + .5);
        K.dropBar(ctx, t, { x: BAR.x, y: BAR.y, w: BAR.w, h: BAR.h, drop: .23, du: 1, ghost: .07, gu, label: 'AID' });
        const top = BAR.y - BAR.h * (1 - .23);
        caps(ctx, '2025: −23%', BAR.x + BAR.w + 34, BAR.y - BAR.h + 70, 1, { size: 21, col: AMBER.lit, spacing: .16 });
        caps(ctx, '2026: ANOTHER −7%', BAR.x + BAR.w + 34, top + 30, gu, { size: 21, col: AMBER.lit, spacing: .16 });
        caps(ctx, 'EXPECTED', BAR.x + BAR.w + 34, top + 58, gu, { size: 21, col: AMBER.lit, spacing: .16 });
        caps(ctx, 'OECD, APR + JUNE 2026', BAR.x + BAR.w + 34, top + 92, gu, { size: 15, col: INK.sub, spacing: .16 });
        ctx.restore(); }
    } };
  const NIGHTC = K.NIGHT.c;

  // ================================================================ S8 IT'S A CHOICE: you send a short message; the ghost of the counter ticks up
  const YOUP = [760, 980, 560], YARM = [.95, 2.05];
  const PHONE = (() => { const h = K.du(createCanvas(8, 8).getContext('2d'), YOUP[0], YOUP[1], YOUP[2], { pose: 'stand', look: .3, light: 1, armR: YARM }); const p = (h && h.R) || [YOUP[0] + 150, YOUP[1] - 380]; return [p[0] + 10, p[1] - 40, 150]; })();
  const you = (ctx, t, lit = 1, txt) => { K.du(ctx, YOUP[0], YOUP[1], YOUP[2], { pose: 'stand', look: .3 + .03 * Math.sin(t * .8), light: 1, armR: [YARM[0] + .02 * Math.sin(t * 1.1), YARM[1]] });
    K.miniPhone(ctx, PHONE[0], PHONE[1], PHONE[2], t, { lit, rot: .06, text: txt }); };
  const G8 = { glow: [900, 520, 1000, .45], low: mixHex(P.ind0, '#3a2a40', .25) };
  const S8 = { id: '10.15', out: B.handOver({ lead: .3, dur: .8 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, G8);
      B.push(ctx, t, s, { amt: .045, fx: 900, fy: 560 });
      you(ctx, t, .9 + .1 * Math.sin(t * 1.9));
      // you are typing (three dots on the screen) until the message rises out of the phone
      const ty = (1 - span(t, s.a + .4, s.a + .65)) * span(t, s.a - .1, s.a + .3);
      if (ty > 0) { ctx.save(); ctx.translate(PHONE[0], PHONE[1]); ctx.rotate(.06); for (let i = 0; i < 3; i++) { const p = .5 + .5 * Math.sin(t * 6.5 - i * 1.2);
        ctx.fillStyle = rgba(CYAN.core, (.35 + .65 * p) * ty); ctx.beginPath(); ctx.arc((i - 1) * 17, 8 - 5 * p, 5.5, 0, 6.28); ctx.fill(); } ctx.restore(); }
      // the message (to your representatives): a bubble rises out of the phone while you type (dots), on "it's a choice" the words fill it
      // and it flies on
      const tc = s.w("it's a choice"), mu = span(t, s.a + .45, tc + .05), say = span(t, tc - .1, tc + .25), fly = sineIO(span(t, s.w('choice') + .3, s.w('choice') + 1.9));
      if (mu > 0 && fly < 1) { const rise = sineIO(mu), bx = lerp(PHONE[0] + 40, 1500, fly), by = lerp(lerp(PHONE[1] - 40, PHONE[1] - 150, rise), -60, fly * fly) - 30 * Math.sin(Math.PI * fly), sc = lerp(1, .6, fly) * expoOut(mu), bw = lerp(150, 340, sineIO(say));
        ctx.save(); ctx.globalAlpha *= clamp(mu * 2); ctx.translate(bx, by); ctx.scale(sc, sc);
        ctx.fillStyle = mixHex(P.cream, GOLD.core, .3); ctx.beginPath(); ctx.roundRect(-bw / 2, -42, bw, 84, 40); ctx.fill(); ctx.beginPath(); ctx.moveTo(-bw / 2 + 60, 38); ctx.lineTo(-bw / 2 + 30, 74); ctx.lineTo(-bw / 2 + 100, 40); ctx.fill();
        if (say < 1) for (let i = 0; i < 3; i++) { const p = .5 + .5 * Math.sin(t * 6.5 - i * 1.2); ctx.fillStyle = rgba(P.night0, (.3 + .6 * p) * (1 - say)); ctx.beginPath(); ctx.arc((i - 1) * 26, 4 - 5 * p, 8, 0, 6.28); ctx.fill(); }
        if (say > .5) caps(ctx, "IT'S A CHOICE", 0, 11, span(say, .5, 1), { size: 30, col: P.night0, align: 'center', spacing: .2 }); ctx.restore();
        halo(ctx, bx, by, 220, .3 * clamp(mu * 2), rgba(GOLD.lit, 1), GOLD.core); }
      // because cuts put people back on that counter: a ghost of the counter (dashed, amber), its last digits ticking up
      const gu = span(t, s.w('cuts') - .2, s.w('cuts') + .5), t0 = s.w('cuts');
      if (gu > 0) { const v = 811e6 + Math.max(0, t - t0) * 2650, x = 1360, y = 600;
        ctx.save(); ctx.globalAlpha *= gu; ctx.strokeStyle = rgba(AMBER.lit, .7); ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 10; ctx.beginPath(); ctx.roundRect(x - 290, y - 96, 580, 150, 14); ctx.stroke(); ctx.setLineDash([]);
        ctx.globalAlpha *= .75; K.digits(ctx, v, x, y + 10, 84, { align: 'center', col: AMBER.lit, glow: .3 }); ctx.restore();
        caps(ctx, 'IF THE CUTS COME', x, y + 100, gu, { size: 21, col: AMBER.lit, align: 'center', spacing: .24 }); }
    } };

  // ================================================================ S9 SEND MONEY HOME: two coins, the fees cut out; the digital one reaches your family
  const CN = [[1170, 330, 'OTHER SERVICES', '7.3% FEES', .073], [1470, 330, 'FULLY DIGITAL', '≈ 4.6% FEES', .046]], HOME = [1640, 930];
  const S9 = { id: '10.16',
    out: { k: 'fn', lead: .35, dur: 1.1, fn: (ctx, u, dA, dB, t) => {   // the coins fly into the stream of 10.17 (you leave first, then the blocks come up)
      B.seq(ctx, u, dA, dB, (c) => K.ground(c, t, G10), { aOut: [0, .42], bIn: [.38, .95] });
      const e = sineIO(u); CN.forEach(([x, y], i) => { const [px, py] = B.qPt([x, y], [(x + ARC.p0[0]) / 2, 160], ARC.p0, clamp(e + i * .05)); B.smallCoin(ctx, px, py, lerp(30, 14, e), { col: 'gold', a: 1 - span(u, .8, 1) }); }); } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [1100, 520, 1100, .45], low: mixHex(P.ind0, '#3a2a40', .25) });
      B.push(ctx, t, s, { amt: .02, fx: 1000, fy: 560 });
      you(ctx, t, 1);
      // your family: a house with a window that lights when the money arrives, three people at its door
      const arrive = span(t, s.w('reaches your') - .1, s.w('family') + .5);
      K.house(ctx, HOME[0], HOME[1] - 40, 300, 170, t, { face: -1, win: [[.2, .16]], lit: .3 + .7 * arrive, door: .6 });
      [[1470, 940, 250, 1], [1560, 955, 200, -1], [1790, 940, 262, -1]].forEach(([x, y, h, dir], i) => K.person(ctx, x, y, h, { pose: 'stand', dir, long: i !== 1, look: .1, light: -1, rim: arrive > 0 ? mixHex(STEEL.lit, GOLD.lit, arrive) : undefined }));
      if (arrive > 0) B.pool(ctx, HOME[0] - 80, 930, 420, .8 * arrive, SUN.hot, .2);
      // the two coins rise out of the phone; on "costs less" their fees are cut out (the slice falls away, amber)
      const send = s.w('send money'), cut = span(t, s.w('costs less') - .3, s.w('costs less') + .6), go = sineIO(span(t, s.w('reaches your') - .4, s.w('family') + .2));
      CN.forEach(([x, y, l1, l2, f], i) => { const k = sineIO(span(t, send - .1 + i * .25, send + 1.0 + i * .25)); if (k <= 0) return;
        let [cx, cy] = B.qPt([PHONE[0], PHONE[1] - 40], [(PHONE[0] + x) / 2, y - 160], [x, y], k);
        if (i === 1 && go > 0) [cx, cy] = B.qPt([x, y], [(x + HOME[0]) / 2 + 40, y - 120], [HOME[0] - 120, HOME[1] - 120], go);
        const r = lerp(24, 74, k) * (i === 1 ? lerp(1, .55, go) : 1), dig = i === 1 ? span(t, s.w('fully digital') - .2, s.w('fully digital') + .5) : 0;
        K.coin(ctx, cx, cy, r, t, { label: '', sliver: cut > 0 ? { frac: f * cut, ang: -Math.PI / 2 + .9, shape: 'wedge' } : undefined, a: (i === 0 ? 1 - .35 * go : 1) * (i === 1 ? 1 - span(go, .85, 1) : 1) });
        if (dig > 0 && go < 1) halo(ctx, cx, cy, r * 2.4, .4 * dig, rgba(GOLD.lit, 1), GOLD.core);
        if (cut > 0) { const fa = -Math.PI / 2 + .9, fx = cx + Math.cos(fa) * r * .7 + cut * 30, fy = cy + Math.sin(fa) * r * .7 + cut * cut * 140;
          ctx.save(); ctx.globalAlpha *= (1 - span(cut, .7, 1)) * .9; ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.arc(fx, fy, r * .55, fa - f * Math.PI, fa + f * Math.PI); ctx.closePath(); ctx.fill(); ctx.restore(); }
        const la = span(k, .7, 1) * (i === 1 ? 1 - span(go, 0, .3) : 1 - .4 * go);
        caps(ctx, l1, x, y + 118, la, { size: 21, col: i ? GOLD.lit : P.cream, align: 'center', spacing: .18 });
        caps(ctx, l2, x, y + 148, la * span(cut, .2, 1), { size: 21, col: i ? GOLD.lit : AMBER.lit, align: 'center', spacing: .18 }); });
      caps(ctx, 'IFAD 2026', 1320, 522, span(cut, .4, 1) * (1 - span(go, 0, .3)), { size: 15, col: INK.sub, align: 'center', spacing: .18 });
    } };

  // ================================================================ S10 BACK FAIR RATES: the interest stream becomes floor planks · the plank glows into dawn
  const BASE = 700, ARC = { p0: [520, 452], c: [960, 120], p1: [1400, 424] }, FL = { x0: 660, x1: 1260, y: 650 };
  const G10 = { glow: [960, 520, 1100, .42] };
  const S10 = { id: '10.17',
    out: { k: 'fn', lead: .6, dur: 1.6, fn: (ctx, u, dA, dB) => {   // the plank's glow fills the picture and opens on the village at dawn
      dB(ctx); const bl = Math.sin(Math.PI * clamp(u * 1.1)), a = 1 - sineIO(span(u, .25, .7));
      if (a > 0) { ctx.save(); ctx.globalAlpha = a; dA(ctx); ctx.restore(); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, (FL.x0 + FL.x1) / 2, FL.y, 1500 * (0.3 + u), [[0, rgba(SUN.hot, .7 * bl)], [.4, rgba(SUN.gold, .35 * bl)], [1, rgba(SUN.deep, 0)]]); ctx.fillRect(0, 0, W, H); ctx.restore(); } },
    draw(ctx, t, s) {
      K.ground(ctx, t, G10);
      B.push(ctx, t, s, { amt: .025, fy: 560 });
      const debt = span(t, s.w('debt') - .2, s.w('debt') + .6), fair = sineIO(span(t, s.w('back fair') - .2, s.w('rates for') + .4)), build = sineIO(span(t, s.w('builds floors') - .4, s.w('floors') + 1.2));
      const stop = sineIO(span(t, s.w('instead of') - .1, s.w('interest') + .6)), dawn = span(t, s.w('interest') + .4, s.b + .5);
      // the base, the two blocks (poor countries, lenders)
      ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(300, BASE, 1320, 2);
      B.steelBlock(ctx, 400, BASE, 240, 248, { u: 1 }); caps(ctx, 'POOR COUNTRIES', 520, BASE + 40, 1, { size: 19, col: P.cream, align: 'center', spacing: .16 });
      B.steelBlock(ctx, 1280, BASE, 240, 276, { u: 1, a: 1 - .5 * stop }); caps(ctx, 'LENDERS', 1400, BASE + 40, 1 - .5 * stop, { size: 19, col: P.cream, align: 'center', spacing: .16 });
      // the interest stream (amber, as in 8.05): it thins with fair rates and stops; its coins turn gold and drop into the floor planks
      B.stream(ctx, t, { p0: ARC.p0, c: ARC.c, p1: ARC.p1, n: 22, speed: .32, u: 1, r: 12, col: 'amber', a: (1 - .75 * fair) * (1 - stop), thin: fair * .6 });
      for (let i = 0; i < 16; i++) { const st = s.w('builds floors') - .6 + i * .11, k = span(t, st, st + 1.1); if (k <= 0 || k >= 1) continue;
        const p = .32 + .03 * (i % 5), [sx, sy] = B.qPt(ARC.p0, ARC.c, ARC.p1, p), tx2 = lerp(FL.x0 + 30, FL.x1 - 30, ((i * 5) % 16) / 15), [x, y] = B.qPt([sx, sy], [(sx + tx2) / 2, sy - 40], [tx2, FL.y], sineIO(k));
        B.smallCoin(ctx, x, y, 12, { col: 'gold', a: 1 - span(k, .85, 1) }); }
      K.plank(ctx, FL.x0, FL.x1, FL.y, t, { u: build, glow: 1 + 2.5 * dawn, label: 'THE FLOOR' });
      if (dawn > 0) halo(ctx, 960, FL.y, 900 * (1 + dawn), .5 * dawn, rgba(SUN.hot, 1), SUN.core);
      big(ctx, [['Back fair rates', .9]], W / 2, 196, 80, fair * (1 - span(t, s.w('interest') + .3, s.w('interest') + .9)), { align: 'center' });
      caps(ctx, '3.7 BN PEOPLE LIVE IN COUNTRIES THAT SPEND MORE ON INTEREST THAN ON EDUCATION OR HEALTH', W / 2, 800, debt * (1 - dawn), { size: 19, col: AMBER.lit, align: 'center', spacing: .12 });
      caps(ctx, 'UNCTAD, A WORLD OF DEBT 2026', W / 2, 828, debt * (1 - dawn), { size: 15, col: INK.sub, align: 'center', spacing: .14 });
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
}
