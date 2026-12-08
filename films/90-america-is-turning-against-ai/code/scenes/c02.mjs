// Film 90 · c02 ACT 1 (1.01–1.24, B1). Trenton → the polls → Clarksville → the booth (WHO DECIDES?) → the race → MID-ROLL 1.
// A '1.01' IN COMMON?: the hook's three discs slide into a column, one ballot rises right    carrier: IRIS from the ballot's place dot →
// B '1.02' locator TRENTON, OHIO                                                         carrier: PORTAL into the gold dot →
// C '1.03' the field at the edge of Trenton: the scaffold rises (PROJECT MILA · 250 MW · PROLOGIS) · residents sign (SIZE LIMIT 25 MW) ·
//    the camera follows the petition to city hall: PETITION BLOCKED (WCPO)                carrier: TILT up, the sheet climbs →
// D '1.06' the stair to OHIO SUPREME COURT: the sheet climbs three steps · a ballot drops down: VOTE ORDERED   carrier: TILT down, the ballot falls →
// E '1.08' five ballots, four flip gold · one bar 79.68 % YES (ISSUE 17, NOV 3, WCPO)     carrier: the bar becomes the strike line →
// F '1.09' BAN AI struck: NOT THIS · the line rises into a ceiling MAX 25 MW, the scaffold block grows and stops under it   carrier: the ceiling → the top step →
// G '1.11' the stair again: the residents on the top step; the ballot gets the gold word ASKED   carrier: ASKED → the ? over the columns →
// H '1.12' three columns DEMOCRATS · INDEPENDENTS · REPUBLICANS fill past 50 % (76 · 67 · 52, WASHINGTON POST) · slide into one gold band:
//    THE BACKLASH IS REAL · NEITHER RED NOR BLUE                                         carrier: the band → the ballot →
// I '1.16' a ballot, YES lights · locator CLARKSVILLE, ARKANSAS · DEC 1 · FINANCING FOR A DATA CENTER · bar ABOUT 65 % YES   carrier: IRIS from the YES oval →
// J '1.19' ANCHOR the booth: your hand lifts the pen; AI: YES OR NO? struck, wiped, WHO DECIDES? in gold; the lamp swells   carrier: the gold words lift off →
// K '1.22' WHO DECIDES? lands before the three lab discs · they become three race lanes (A RACE) · the camera rides the middle disc · a
//    brake lever rises beside its lane, its handle straight up at (960, 560) · ?           HARD CUT (mid-roll 1) → c03 the week clock (hand = handle)
import * as K from '../lib/f90_kit.mjs';
import * as B from '../lib/f90_b1.mjs';
import { hookEnd } from './c01.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, bump, big, caps, measure, GOLD, STEEL, CYAN, NIGHT, INK, PAPER } = K;
const { sayLine, bigC, carry, tilt, lerpRect, hideIn, showIn, LEAD, DUR, stage } = B;

// the IN COMMON? ballot (right of A) and its place dot
const BAL1 = { x: 1180, y: 300, w: 520, h: 360 };
const BAL1_DOT = [BAL1.x + 58, BAL1.y + BAL1.h - 46];
function ballot1(ctx, t, u, o = {}) {
  K.paperCard(ctx, BAL1.x, BAL1.y, BAL1.w, BAL1.h, t, (c, w, h) => {
    K.T(c, 'LOCAL BALLOT', 40, 54, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 }); c.fillStyle = rgba(PAPER.ink, .5); c.fillRect(40, 70, w - 80, 2);
    for (let i = 0; i < 3; i++) { c.fillStyle = rgba(PAPER.ink2, .28); c.fillRect(40, 110 + i * 34, (w - 80) * (i === 2 ? .55 : .92), 12); }
    const g = o.mark ?? 1; c.strokeStyle = PAPER.ink; c.lineWidth = 3; c.beginPath(); c.ellipse(66, 240, 26, 15, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(266, 240, 26, 15, 0, 0, 7); c.stroke();
    K.T(c, 'YES', 106, 249, { size: 22, weight: 600, col: PAPER.ink }); K.T(c, 'NO', 306, 249, { size: 22, weight: 600, col: PAPER.ink });
    if (g > 0) { c.save(); c.beginPath(); c.ellipse(66, 240, 24, 13, 0, 0, 7); c.clip(); c.fillStyle = GOLD.base; c.fillRect(40, 225, 52 * sineIO(g), 30); c.restore(); }
    if (o.dot !== false) { c.fillStyle = GOLD.base; c.beginPath(); c.arc(58, h - 46, 9, 0, 7); c.fill(); K.T(c, 'YOUR TOWN', 80, h - 39, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 }); }
  }, { u, seed: 4 });
}

export default async function c02(Tm, R) {
  // ================================================================ A 1.01 IN COMMON?
  const A = { id: '1.01', pre: .35, out: { k: 'iris', lead: .5, dur: 1.45, c: [BAL1_DOT[0], BAL1_DOT[1], 12] },
    draw(ctx, t, s) {
      const a = s.a, tV = s.w('voters'), tC = s.w('common');
      const m = sineIO(span(t, a + .25, a + 1.5));
      if (m <= 0) { hookEnd(ctx, t); return; }
      stage(ctx, t, [960, 420, 1000, .45]);
      const COL = { x: 330, ys: [250, 450, 650], r: 62, px: 640 };
      B.labDiscs(ctx, t, { pos: (i) => [lerp(B.HOOK_END.xs[i], COL.x, m), lerp(B.HOOK_END.y, COL.ys[i], m), lerp(B.HOOK_END.r, COL.r, m)],
        plate: (i) => [lerp(B.HOOK_END.xs[i], COL.px, m), lerp(B.HOOK_END.plateY, COL.ys[i], m), 1] });
      ballot1(ctx, t, span(t, tV - .35, tV + .5), { mark: span(t, tV + .2, tV + .8) });
      // between them: = with a ?
      const eq = span(t, tC - .9, tC - .3);
      if (eq > 0) { const k = expoOut(eq); ctx.save(); ctx.globalAlpha *= eq; ctx.fillStyle = GOLD.lit; ctx.fillRect(960 - 50 * k, 432, 100 * k, 9); ctx.fillRect(960 - 50 * k, 464, 100 * k, 9); ctx.restore();
        bigC(ctx, [['?', .9]], 960, 400, 90, span(t, tC - .4, tC + .1)); }
      bigC(ctx, [['In ', 0], ['common?', .9]], 960, 800, 84, span(t, tC - .2, tC + .3));
    } };

  // ================================================================ B 1.02 locator Trenton
  const LOC = { x: 820, y: 440, s: 540 };
  const dotB = K.locator({ save() {}, restore() {} }, 0, 'TRENTON', { ...LOC, a: 0 }).dot;
  const Bs = { id: '1.02', out: { k: 'portal', lead: .5, dur: 1.45, win: [dotB[0] - 64, dotB[1] - 36, 128, 72], radius: 30 },
    draw(ctx, t, s) {
      const a = s.a, tT = s.w('Trenton');
      stage(ctx, t, [dotB[0], dotB[1], 900, .4]);
      const z = 1 + .08 * sineIO(span(t, a - .3, s.b + .4));
      ctx.save(); ctx.translate(dotB[0], dotB[1]); ctx.scale(z, z); ctx.translate(-dotB[0], -dotB[1]);
      K.locator(ctx, t, 'TRENTON', { ...LOC, u: span(t, a - .55, tT + .7), sub: 'NEAR CINCINNATI' });
      ctx.restore();
    } };

  // ================================================================ C 1.03–1.05 the field, the scaffold, the residents, city hall
  const HOR = 660, SC = { x: 600, w: 920, h: 310 }, HALL = 2420;
  const C = { id: '1.03', out: tilt(1, { lead: .55, dur: 1.5 }),
    draw(ctx, t, s) {
      const a = s.a, t4 = s.r('1.04'), t5 = s.r('1.05'), tDev = s.w('developer'), tL = s.w('large'), tSig = s.w('signatures'), tSz = s.w('size limit'), tBl = s.w('blocks'), tRe = s.w('reports');
      const pan = 1500 * quartIO(span(t, t5 - .1, t5 + 1.9)), push = 1 + .05 * sineIO(span(t, a - .5, t5)) - .05 * sineIO(span(t, t5 - .1, t5 + 1.9));
      ctx.save(); ctx.translate(960, 640); ctx.scale(push, push); ctx.translate(-960 - pan, -640);
      B.fieldGround(ctx, t, HOR);
      for (let i = 0; i < 7; i++) B.smallHouse(ctx, 40 + i * 74, HOR + 2, 46 + (i * 13) % 20, 30 + (i * 7) % 14, 1, t, i);   // the edge of town
      const su = span(t, tDev - .2, tL + 1.6);
      B.scaffold(ctx, SC.x, HOR + 2, SC.w, SC.h, su, t);
      caps(ctx, 'PROJECT MILA', SC.x, HOR - SC.h - 70, span(t, tL - .1, tL + .5), { size: 30, col: CYAN.core, spacing: .24 });
      caps(ctx, '250 MW · DEVELOPER: PROLOGIS', SC.x, HOR - SC.h - 32, span(t, tL + .3, tL + .9), { size: 20, col: CYAN.body });
      // the residents: upright, in front of the site, with clipboards
      const ru = span(t, t4 - .6, t4 + .3);
      const walk = span(t, t5 + .1, t5 + 2.2), px = (i) => 360 + i * 120 + 1520 * sineIO(walk) * (i < 2 ? 1 : .0);
      for (let i = 0; i < 4; i++) { if (ru <= 0) break; const x = px(i), y = 905 + (i % 2) * 14, h = 230 + (i * 23) % 30, w = walk > 0 && walk < 1 && i < 2;
        ctx.save(); ctx.globalAlpha *= ru * (i >= 2 ? 1 - span(t, t5 + .3, t5 + 1.2) : 1);
        K.person(ctx, x, y, h, w ? { pose: 'walk', walk: t * 5 + i * 2, dir: 1, light: 1 } : { pose: 'stand', dir: i % 2 ? -1 : 1, long: i === 1, look: .1 + .05 * Math.sin(t * .8 + i), light: 1 });
        if (i >= 2) K.clipboard(ctx, x + 34, y - h * .45, 70, span(t, tSig - .2 + i * .3, tSig + 2 + i * .3), t);
        ctx.restore(); }
      // the petition sheet: SIZE LIMIT · 25 MW, signatures fill; carried to city hall
      const pu = span(t, tSz - .5, tSz + .2);
      if (pu > 0) { const x = lerp(700, HALL - 250, sineIO(walk)), y = lerp(690, 660, sineIO(walk)) - Math.sin(Math.PI * walk) * 30;
        ctx.save(); ctx.globalAlpha *= clamp(pu * 2) * hideIn(t, s, .55); B.petition(ctx, x, y + (1 - expoOut(pu)) * 60, 190, t, span(t, tSig, t5 - .2)); ctx.restore(); }
      // city hall, its door, the bar
      K.front(ctx, HALL, 860, 620, 'cityhall', t, { lit: .7 });
      caps(ctx, 'TRENTON CITY HALL', HALL, 470, span(t, t5 + .9, t5 + 1.6), { size: 22, align: 'center', col: STEEL.lit, spacing: .24 });
      const bu = span(t, tBl - .1, tBl + .45);
      if (bu > 0) { K.brakeBar(ctx, HALL - 400, HALL - 100, 690, bu, t, { col: STEEL }); }
      ctx.restore();
      bigC(ctx, [['Petition ', 0], ['blocked', .9]], 960, 250, 96, span(t, tBl, tBl + .4) * hideIn(t, s, .55));
      K.source(ctx, 'SOURCE: WCPO (LOCAL NEWS REPORTS)', span(t, tRe - .2, tRe + .4));
    } };

  // ================================================================ D 1.06–1.07 the stair to the court
  const D = { id: '1.06', out: tilt(-1, { lead: .5, dur: 1.45 }),
    draw(ctx, t, s) {
      const a = s.a, tH = s.w('highest'), tCo = s.w('court'), tO = s.w('orders'), tV = s.w('vote');
      stage(ctx, t, [960, 380, 900, .5]);
      const z = 1 + .05 * sineIO(span(t, a - .5, s.b + .5));
      ctx.save(); ctx.translate(960, 560); ctx.scale(z, z); ctx.translate(-960, -560);
      const r = B.stairCourt(ctx, t, { lit: .5 + .4 * span(t, tO - .2, tO + .3), label: span(t, tCo - .3, tCo + .3) });
      K.others(ctx, t, 420, 820, 3, 130, { seed: 8, gap: 60 });
      // the sheet climbs: bottom → step 2 → step 3 → the door
      const pts = [[560, 760], [760, 640], [900, 520], [960, 470]], c = span(t, a - .2, tCo + .5) * 3, i = Math.min(2, Math.floor(c)), f = clamp(c - i);
      const p = [lerp(pts[i][0], pts[i + 1][0], sineIO(f)), lerp(pts[i][1], pts[i + 1][1], sineIO(f)) - Math.sin(Math.PI * f) * 50];
      B.petition(ctx, p[0], p[1], lerp(110, 70, span(t, a, tCo + .5)), t, 1, { a: 1 - span(t, tCo + .3, tCo + .8) });
      // the ballot drops down the stair
      const bu = span(t, tO - .1, tV + .4), steps = [[960, 500], [900, 560], [760, 680], [560, 800]];
      if (bu > 0) { const k = bu * 3, j = Math.min(2, Math.floor(k)), g = clamp(k - j), q = [lerp(steps[j][0], steps[j + 1][0], g), lerp(steps[j][1], steps[j + 1][1], g) - Math.sin(Math.PI * g) * 46];
        K.card55(ctx, q[0], q[1] - 40, 70, t, { flip: 1, mark: false, rot: -.1 * j, a: hideIn(t, s, .5) }); }
      ctx.restore();
      caps(ctx, 'VOTE ORDERED · SEPT 1, 2026', 1440, 640, span(t, tO, tO + .5) * hideIn(t, s, .5), { size: 24, align: 'center', col: GOLD.lit, spacing: .2 });
    } };

  // ================================================================ E 1.08 four of five
  const CX = [560, 760, 960, 1160, 1360], BAR = { x: 460, y: 640, w: 1000, h: 28 }, PCT = .7968;
  const E = { id: '1.08', out: carry((ctx, e) => { const r = lerpRect([BAR.x, BAR.y, BAR.w * PCT, BAR.h], [700, 588, 520, 6], e); ctx.fillStyle = lerp(0, 1, e) > .5 ? P.cream : GOLD.base; ctx.fillRect(...r); }),
    draw(ctx, t, s) {
      const a = s.a, tF = s.w('four'), tCh = s.w('choose'), tAs = s.w('asked');
      stage(ctx, t, [960, 420, 1000, .5]);
      CX.forEach((x, i) => { const u = i === 0 ? 1 : expoOut(span(t, a - .2 + i * .1, a + .5 + i * .1)); if (u <= 0) return;
        K.card55(ctx, x, 380 - (1 - u) * 260, 120, t, { flip: i < 4 ? back(span(t, tF - .1 + i * .14, tF + .35 + i * .14)) : 0, a: clamp(u * 2) }); });
      caps(ctx, 'TRENTON · ISSUE 17 · NOV 3, 2026', 960, 200, span(t, tAs - .5, tAs), { size: 24, align: 'center', col: GOLD.lit, spacing: .22 });
      const hu = hideIn(t, s);
      if (hu > 0) { const end = B.hbar(ctx, BAR.x, BAR.y, BAR.w, BAR.h, PCT, span(t, tCh - .6, tCh + .5), { a: span(t, tF, tF + .5) });
        big(ctx, [['79.68 %', .9]], Math.min(end, BAR.x + BAR.w * PCT) - measure('79.68 %', 80, true), BAR.y - 24, 80, span(t, tCh - .2, tCh + .3));
        caps(ctx, 'YES · LIMIT DATA CENTERS TO 25 MW', BAR.x, BAR.y + 70, span(t, tCh, tCh + .5), { size: 20, col: INK.sub }); }
      K.source(ctx, 'SOURCE: WCPO', span(t, tCh, tCh + .5));
    } };

  // ================================================================ F 1.09–1.10 BAN AI struck → the ceiling
  const F = { id: '1.09', out: carry((ctx, e) => { const r = lerpRect([700, 300, 520, 6], [420, 580, 600, 4], e); ctx.fillStyle = mixHex(P.cream, STEEL.lit, e); ctx.fillRect(...r); }),
    draw(ctx, t, s) {
      const a = s.a, tB = s.w('ban'), t10 = s.r('1.10'), tCa = s.w('capped'), tCe = s.w('center');
      stage(ctx, t, [960, 470, 1000, .45]);
      const strike = sineIO(span(t, tB - .1, tB + .35)), up = quartIO(span(t, t10 - .1, t10 + .7)), txtA = 1 - span(t, t10, t10 + .5);
      // BAN AI rises, the line (the 79.68 % bar) waits under it, then strikes through
      ctx.save(); ctx.globalAlpha *= txtA; bigC(ctx, 'Ban AI', 960, 470, 190, span(t, a - .5, a + .2)); ctx.restore();
      const ly = lerp(lerp(588, 416, strike), 300, up), lw = lerp(520, 640, up);
      if (showIn(t, s) > 0 && hideIn(t, s) > 0) { ctx.fillStyle = P.cream; ctx.fillRect(960 - lw / 2, ly, lw, 6); }
      caps(ctx, 'NOT THIS', 960, 640, span(t, tB + .2, tB + .6) * txtA, { size: 30, align: 'center', col: P.cream, spacing: .3 });
      // the block grows under the ceiling and stops
      const g = span(t, tCa - .2, tCe), hh = Math.min(lerp(0, 470, expoOut(g)) + 14 * bump(t, tCe - .2, .5), 476);
      if (g > 0) { B.scaffold(ctx, 700, 780, 520, hh, 1, t, { cols: 10 }); caps(ctx, 'DATA CENTER', 960, 820, g, { size: 18, align: 'center', col: CYAN.body }); }
      caps(ctx, 'MAX 25 MW', 960, ly - 22, span(t, t10 + .3, t10 + .8) * hideIn(t, s), { size: 26, align: 'center', col: STEEL.lit, spacing: .3 });
    } };

  // ================================================================ G 1.11 asked (the stair again)
  const G = { id: '1.11', out: carry((ctx, e) => { const x = lerp(1490, 960, e), y = lerp(520, 240, e), sz = lerp(96, 150, e);
      ctx.save(); ctx.globalAlpha = 1 - span(e, .55, .9); bigC(ctx, [['ASKED', .9]], x, y, sz, 1); ctx.restore(); ctx.save(); ctx.globalAlpha = span(e, .5, .9); bigC(ctx, [['?', .9]], x, y, sz, 1); ctx.restore(); }),
    draw(ctx, t, s) {
      const a = s.a, tSue = s.w('sue'), tAs = s.w('asked');
      stage(ctx, t, [720, 380, 900, .5]);
      const z = 1.02 + .04 * sineIO(span(t, a, s.b + .5));
      ctx.save(); ctx.translate(720, 560); ctx.scale(z * .82, z * .82); ctx.translate(-720, -560);
      B.stairCourt(ctx, t, { cx: 720, lit: .8 });
      { ctx.save(); ctx.globalAlpha *= span(t, a + .3, a + 1); K.others(ctx, t, 720, 580, 4, 130, { seed: 3, gap: 64 }); ctx.restore(); }
      ctx.restore();
      caps(ctx, 'SUED FOR THE RIGHT TO VOTE', 720, 840, span(t, tSue - .2, tSue + .4), { size: 22, align: 'center', col: STEEL.lit, spacing: .2 });
      // the ballot: the gold word ASKED is written in
      const bu = span(t, a + .1, a + .8);
      K.paperCard(ctx, 1260, 300, 460, 340, t, (c, w, h) => {
        K.T(c, 'TRENTON · ISSUE 17', 36, 50, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 }); c.fillStyle = rgba(PAPER.ink, .5); c.fillRect(36, 66, w - 72, 2);
        for (let i = 0; i < 2; i++) { c.fillStyle = rgba(PAPER.ink2, .25); c.fillRect(36, 270 + i * 26, (w - 72) * (i ? .5 : .85), 10); }
      }, { u: bu, seed: 6 });
      if (hideIn(t, s) > 0) bigC(ctx, [['ASKED', 0]], 1490, 520, 96, span(t, tAs - .15, tAs + .35), { col: GOLD.shade, glow: false });
    } };

  // ================================================================ H 1.12–1.15 the columns → one band
  const COLX = [660, 960, 1260], CW = 200, BASE = 760, HMAX = 500, VAL = [76, 67, 52], NAMES = ['DEMOCRATS', 'INDEPENDENTS', 'REPUBLICANS'];
  const BANDR = [760, BASE - .64 * HMAX, 400, .64 * HMAX];
  const Hs = { id: '1.12', out: carry((ctx, e) => { const r = lerpRect(BANDR, [680, 290, 560, 400], e); ctx.globalAlpha = 1 - span(e, .6, 1); ctx.fillStyle = mixHex(GOLD.base, PAPER.body, e); ctx.beginPath(); ctx.roundRect(...r, 6); ctx.fill(); }, { b0: .45 }),
    draw(ctx, t, s) {
      const a = s.a, t13 = s.r('1.13'), t14 = s.r('1.14'), t15 = s.r('1.15'), tNo = s.w('said no'), tReal = s.w('real'), tRed = s.w('red');
      stage(ctx, t, [960, 470, 1000, .45]);
      const q = showIn(t, s) * (1 - span(t, t13 - .2, t13 + .3));
      if (q > 0) bigC(ctx, [['?', .9]], 960, 240, 150, q);
      const tk = [s.w('Democrats'), s.w('independents'), s.w('Republicans')];
      const merge = quartIO(span(t, t14 - .3, t14 + .7));
      // the 50 % line
      const ml = span(t, t13 - .2, t13 + .4) * (1 - merge);
      if (ml > 0) { ctx.save(); ctx.globalAlpha *= ml; ctx.setLineDash([10, 10]); ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(480, BASE - HMAX * .5); ctx.lineTo(1440, BASE - HMAX * .5); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
        caps(ctx, 'MAJORITY · 50 %', 470, BASE - HMAX * .5 + 8, ml, { size: 18, align: 'right', col: P.cream }); }
      COLX.forEach((x0, i) => {
        const appear = span(t, a + i * .1, a + .6 + i * .1), fill = expoOut(span(t, tk[i] - .2, tk[i] + .6));
        const x = lerp(x0 - CW / 2, BANDR[0] + i * BANDR[2] / 3, merge), w = lerp(CW, BANDR[2] / 3 + 1, merge);
        const hv = lerp(HMAX * VAL[i] / 100 * fill, BANDR[3], merge);
        ctx.save(); ctx.globalAlpha *= appear * hideIn(t, s);
        ctx.fillStyle = rgba(NIGHT.d, .8 * (1 - merge)); ctx.fillRect(x, BASE - HMAX, w, HMAX);
        ctx.fillStyle = K.lin(ctx, 0, BASE - hv, 0, BASE, [[0, GOLD.lit], [1, GOLD.base]]); ctx.fillRect(x - merge * .5, BASE - hv, w + merge, hv);
        ctx.restore();
        caps(ctx, NAMES[i], x0, BASE + 40, appear * (1 - merge), { size: 20, align: 'center', col: P.cream });
        if (fill > 0) big(ctx, [[VAL[i] + ' %', .9]], x0 - measure(VAL[i] + ' %', 54, true) / 2, BASE - HMAX * VAL[i] / 100 * fill - 18, 54, fill * (1 - merge));
      });
      caps(ctx, 'AGAINST A DATA CENTER IN THEIR OWN COMMUNITY', 960, 196, span(t, tNo - .1, tNo + .5) * (1 - merge), { size: 24, align: 'center', col: P.cream, spacing: .16 });
      K.source(ctx, 'SOURCES: WASHINGTON POST, NOV 24 (SHOWN) · ANNENBERG PUBLIC POLICY CENTER · NBC NEWS DECISION DESK POLL', span(t, tNo, tNo + .5) * (1 - merge));
      bigC(ctx, [['The backlash is ', 0], ['real', .9]], 960, 300, 100, span(t, tReal - .3, tReal + .2) * (1 - span(t, t15 - .3, t15)));
      caps(ctx, 'NEITHER RED NOR BLUE', 960, 250, span(t, tRed - .3, tRed + .2), { size: 34, align: 'center', col: GOLD.lit, spacing: .3 });
      if (merge > .5) caps(ctx, 'ONE BACKLASH', 960, BASE + 40, span(t, t14 + .3, t14 + .8) * hideIn(t, s), { size: 20, align: 'center', col: INK.sub });
    } };

  // ================================================================ I 1.16–1.18 being asked → yes (Clarksville)
  const BI = { w: 560, h: 400 };
  let yesI = [1180, 600];
  const I = { id: '1.16', out: { k: 'iris', lead: .6, dur: 1.6, c: (t) => [yesI[0], yesI[1], 22] },
    draw(ctx, t, s) {
      const a = s.a, t17 = s.r('1.17'), t18 = s.r('1.18'), tAl = s.w('always'), tCl = s.w('Clarksville'), tFi = s.w('financing'), tYes = s.w('yes'), tWi = s.w('wide');
      stage(ctx, t, [960, 450, 1000, .45]);
      const mv = quartIO(span(t, t17 - .1, t17 + .9)), bx = lerp(680, 1060, mv), by = lerp(290, 200, mv), bs = lerp(1, .92, mv);
      const head = span(t, tFi - .2, tFi + .4);
      {
        ctx.save(); ctx.translate(bx, by); ctx.scale(bs, bs);
        K.paperCard(ctx, 0, 0, BI.w, BI.h, t, (c, w, h) => {
          K.T(c, 'LOCAL BALLOT QUESTION', 40, 52, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 }); c.fillStyle = rgba(PAPER.ink, .5); c.fillRect(40, 68, w - 80, 2);
          c.save(); c.globalAlpha *= 1 - head; for (let i = 0; i < 2; i++) { c.fillStyle = rgba(PAPER.ink2, .28); c.fillRect(40, 116 + i * 40, (w - 80) * (i ? .5 : .9), 14); } c.restore();
          if (head > 0) { K.maskLine(c, [['Financing for a', 0]], 40, 140, 44, K.rise(head), { col: PAPER.ink, glow: false }); K.maskLine(c, [['data center?', 0]], 40, 192, 44, K.rise(span(head, .2, 1)), { col: PAPER.ink, glow: false }); }
          const yes = span(t, tAl - .2, tAl + .4);
          [['YES', yes], ['NO', 0]].forEach(([lb, f], i) => { const ox = 60 + i * 200, oy = h - 90; c.strokeStyle = PAPER.ink; c.lineWidth = 3; c.beginPath(); c.ellipse(ox + 26, oy, 28, 17, 0, 0, 7); c.stroke();
            if (f > 0) { c.save(); c.beginPath(); c.ellipse(ox + 26, oy, 26, 15, 0, 0, 7); c.clip(); c.fillStyle = GOLD.base; c.fillRect(ox - 2, oy - 17, 56 * sineIO(f), 34); c.restore(); K.halo(c, ox + 26, oy, 90, .3 * f, P.halo0, GOLD.core); }
            K.T(c, lb, ox + 68, oy + 9, { size: 26, weight: 600, col: PAPER.ink, spacing: .14 }); });
        }, { u: 1, seed: 9 });
        ctx.restore();
      }
      yesI = [bx + (60 + 26) * bs, by + (BI.h - 90) * bs];
      // Clarksville
      const lu = span(t, t17 - .2, tCl + .7);
      K.locator(ctx, t, 'CLARKSVILLE', { x: 470, y: 420, s: 300, u: lu, sub: 'DEC 1, 2026', a: 1 });
      // the two-part bar: about 65 % yes / 35 % no
      const bu = span(t, t18 - .3, tYes + .5);
      if (bu > 0) { const x = 1060, y = 640, w = BI.w * .92, hh = 30, fw = w * .65 * sineIO(bu);
        ctx.save(); ctx.globalAlpha *= clamp(bu * 3); ctx.fillStyle = rgba(STEEL.shade, .45); ctx.beginPath(); ctx.roundRect(x + w * .65 + 3, y, w * .35 - 3, hh, 4); ctx.fill();
        ctx.fillStyle = K.lin(ctx, x, y, x + fw, y, [[0, GOLD.base], [1, GOLD.lit]]); ctx.beginPath(); ctx.roundRect(x, y, fw, hh, 4); ctx.fill(); ctx.restore();
        caps(ctx, 'ABOUT 65 % YES', x, y + 70, span(t, tYes, tYes + .4), { size: 22, col: GOLD.lit }); caps(ctx, '35 % NO', x + w, y + 70, span(t, tWi - .2, tWi + .3), { size: 20, col: INK.sub, align: 'right' }); }
      K.source(ctx, 'SOURCE: BALLOTPEDIA, DEC 3', span(t, tYes, tYes + .5));
    } };

  // ================================================================ J 1.19–1.21 ANCHOR the booth: WHO DECIDES?
  const J = { id: '1.19', out: carry((ctx, e) => { bigC(ctx, [['Who ', .9], ['decides?', .9]], 960, lerp(330, 760, e), lerp(120, 84, e), 1); }, { lead: .45, dur: 1.1 }),
    draw(ctx, t, s) {
      const a = s.a, tPen = s.w('pen'), tNe = s.w('never'), t20 = s.r('1.20'), tAns = s.w('answering a'), tWho = s.w('Who'), tDe = s.w('decides');
      const z = 1.22 + .1 * sineIO(span(t, a - .5, s.b + .5));
      const lamp = 1 + .35 * bump(t, tWho - .1, 1.4);
      K.booth(ctx, t, { cam: { z, fx: 960, fy: 650 }, lamp, hand: span(t, tPen - .5, tPen + .1),
        ballot: (c, w, h) => K.ballotFace(c, t, w, h, { head: 'LOCAL BALLOT QUESTION', text: 'AI: yes or no?', u: 1, size: 60, strike: span(t, tNe - .1, tNe + .5), wipe: span(t, tAns - .3, tAns + .5),
          rewrite: hideIn(t, s, .45) > 0 ? [['Who', tWho, 1], ['decides?', tDe, 1]] : null }),
        pen: { lift: sineIO(span(t, tPen - .3, tPen + 1)), at: [.92, .8], swing: .4 } });
      // the gold words lift off the paper
      const lift = span(t, tDe + .25, tDe + .9) * hideIn(t, s, .45);
      if (lift > 0) bigC(ctx, [['Who ', .9], ['decides?', .9]], 960, lerp(520, 330, expoOut(lift)), lerp(80, 120, lift), lift);
      caps(ctx, 'AI: YES OR NO?', 960, 250, span(t, s.w('A.I., yes') - .2, s.w('A.I., yes') + .3) * (1 - span(t, t20, t20 + .5)), { size: 30, align: 'center', col: P.cream, spacing: .26 });
    } };

  // ================================================================ K 1.22–1.24 the labs → the race → the lever (MR 1)
  const LN = { x0: 160, x1: 1760, y: 470, gap: 150, r: 34 };
  const K1 = { id: '1.22', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, t23 = s.r('1.23'), t24 = s.r('1.24'), tRa = s.w('race'), tHi = s.w('hits'), tBr = s.w('brake'), tPu = s.w('purpose');
      stage(ctx, t, [960, 440, 1000, .45]);
      const toLane = quartIO(span(t, t23 - .4, t23 + .6)), race = span(t, t23 + .2, s.b + 2);
      const pos = (i) => clamp(.06 + race * (.62 + [0, .08, .03][i]));
      // ride: from 1.24 the camera follows the middle disc (it stays near x 1150, the world slides)
      const ride = quartIO(span(t, t24 - .2, t24 + 1.4));
      const midX = lerp(LN.x0 + LN.r * 2, LN.x1 - LN.r * 2, pos(1)), z = lerp(1, 1.35, ride), camX = lerp(0, z * (midX - 960) - 220, ride);
      ctx.save(); ctx.translate(960, 470); ctx.scale(z, z); ctx.translate(-960 - camX / z, -470 - 70 * ride);
      if (toLane < 1) B.labDiscs(ctx, t, { a: () => 1 - span(toLane, .85, 1), pos: (i) => { const ly = LN.y + (i - 1) * LN.gap, lx = lerp(LN.x0 + LN.r * 2, LN.x1 - LN.r * 2, pos(i)); return [lerp(B.HOOK_END.xs[i], lx, toLane), lerp(B.HOOK_END.y, ly, toLane), lerp(B.HOOK_END.r, LN.r, toLane)]; },
        plate: (i) => [lerp(B.HOOK_END.xs[i], 300, toLane), lerp(B.HOOK_END.plateY, LN.y + (i - 1) * LN.gap - 46, toLane), 1 - toLane], clamp: () => 1 - toLane });
      if (toLane > .85) K.lanes(ctx, t, { ...LN, pos: [0, 1, 2].map(pos), a: span(toLane, .85, 1) });
      [0, 1, 2].forEach((i) => caps(ctx, B.HOOK_END.names[i], LN.x0 + 10, LN.y + (i - 1) * LN.gap - 50, span(toLane, .7, 1), { size: 16, col: CYAN.body, spacing: .2 }));
      ctx.restore();
      // WHO DECIDES? lands in front of the labs, then makes room for the race
      const wd = showIn(t, s, .45, 1.1) * (1 - span(t, t23 - .5, t23));
      if (wd > 0) bigC(ctx, [['Who ', .9], ['decides?', .9]], 960, 760, 84, wd);
      bigC(ctx, [['A ', 0], ['race', .9]], 960, 820, 96, span(t, tRa - .25, tRa + .2) * (1 - span(t, t24 + .3, t24 + .9)));
      // the brake lever beside the middle lane: pivot (960, 560), handle straight up at the cut (= the week clock's hand on MON)
      const lu = span(t, tHi - .3, tHi + .3);
      if (lu > 0) K.lever(ctx, 960, 560 + (1 - expoOut(lu)) * 40, 170, t, { pull: .47 * back(span(t, tBr - .2, tBr + .4)), col: GOLD, a: clamp(lu * 2) });
      bigC(ctx, [['?', .9]], 800, 600, 130, span(t, tPu - .2, tPu + .25));
    } };

  return [A, Bs, C, D, E, F, G, Hs, I, J, K1];
}
