// Film 81 · c03 the senior stays, the beginner fades · door 1 closes · MR 1 · DOOR 2 · THE JOB OPENING (1.14–2.10, B1).
// G '1.14' the C1 plate folds back into the staffing pyramid; the senior on top stays lit, a cyan line passes him by: SENIOR ENGINEER ·
//    SAFE; a dotted career path runs from one beginner to the top · 1.15 that beginner fades, the path breaks at its start
//                                                                         carrier: the empty place in the base opens (reveal) →
// H '1.16' two bars from a zero line (one hue, gold): AGES 22–25 −4.2 % · 1.17 AGES 26–30 lands at −3.4 %, FALLING SINCE JAN 2025 ·
//    1.18 the bars fold into two figures; the young one walks an arc and grows into an expert · 1.19 the arc flattens into a timeline
//    TODAY → TOMORROW: at TODAY the IN gate shuts, at TOMORROW the expert row has gaps: FEWER EXPERTS
//                                                                         carrier: PULL, the timeline shrinks into door 1's glass →
// I '1.20' the street: door 1 swings shut (heavy, short hard stop), counter: door 1 CLOSING · 1.21 the street sinks into the dark, the
//    façade's roof line becomes the calm line, 4.0 %: Why so calm?            → HARD CUT (MR 1) on the line (y 238)
// K '2.01' the line continues as the top edge of the DOOR 2 OF 3 card · 2.02 THE JOB OPENING · 2.03 the card's dashed frame opens
//    into the workforce grid (100 figures) · 2.04 9 light gold (AGES 20–24 ≈ 9 %) · 2.05 their door slides shut, the big 4.0 % barely
//    moves · 2.06 the lights dim                                             carrier: the numeral opens into the news (reveal) →
// L '2.07' the news strip flashes, people carry boxes out · 2.08 the posting that never gets posted: a dashed card, silent, fading ·
//    2.09 its outline becomes the layoff counter: 0                          carrier: the 0 opens into the bars (reveal) →
// M '2.10' HIRING RATE 3.4 % vs 2015–2019 average 3.76 % (BLS JOLTS)          carrier: the lower bar opens into the memo (reveal) →
import * as K from '../lib/f81_kit.mjs';
import { clipPlate } from './clips.mjs';
import { sayLine, pyramid, pyrPts, glyph } from '../lib/f81_b1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, measure, GOLD, STEEL, CYAN, NIGHT, INK, PAPER, STREET } = K;
const src = (ctx, s, u) => K.source(ctx, s, u);
export const MR1_Y = 238;   // the façade's roof line = the calm line = the DOOR 2 card's top edge

export default async function c03(Tm, R) {
  const c1 = Tm.clip('C1');
  // ================================================================ G the pyramid again: the senior stays, the beginner fades
  const BG = pyrPts[22], APEX = pyrPts[0];
  const pathPt = (u) => { const p0 = [BG.x + 20, BG.y - 80], p1 = [1370, 470], p2 = [APEX.x + 36, APEX.y - 40]; return [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1]]; };
  const GAP = [BG.x - 48, BG.y - 92, 96, 104];
  const G = { id: '1.14', pre: R['1.14'] - c1.end, out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn(GAP, { edge: GOLD.lit, radius: 4 }) },
    draw(ctx, t, s) {
      const tMac = s.w('machine'), tSen = s.w('senior'), tEng = s.w('engineer'), t15 = s.r('1.15'), tPer = s.w('person who'), tBec = s.w('become one');
      const z = 1.0 + .04 * sineIO(span(t, s.a, s.b + .5));
      K.ground(ctx, t, { glow: [960, 520, 1000, .4], stars: 40 });
      K.view(ctx, { z, fx: 1040, fy: 600, x: K.drift(t, 3, 5) }, 1, () => {
        const fade = span(t, tPer - .1, tBec + .2), sen = span(t, tSen - .2, tSen + .4);
        pyramid(ctx, t, { outline: .45, style: (p, i) => i === 0 ? { col: mixHex(P.cream, GOLD.core, sen), glow: sen } : i === 22 ? { col: GOLD.lit, a: 1 - fade } : p.r === 4 ? { col: GOLD.lit } : {} });
        // the cyan line: sweeps through the lower rows, arcs under the top and passes him by
        const sw = span(t, tMac - .2, tEng + .6);
        if (sw > 0) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .85 * (1 - span(t, t15, t15 + .8))); ctx.lineWidth = 3; ctx.shadowColor = rgba(CYAN.body, .9); ctx.shadowBlur = 14; ctx.beginPath();
          for (let k = 0; k <= 60 * sw; k++) { const x = lerp(380, 1560, k / 60), y = 690 - 150 * Math.sin(Math.PI * k / 60) + 2 * Math.sin(t * 2 + k * .3); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
        // the dotted career path from the beginner up to the top; on 1.15 it breaks at its start
        const pd = span(t, tEng - .1, t15 + .3), brk = span(t, tBec - .4, tBec + .5);
        for (let k = 0; k < 24; k++) { const u = k / 23; if (u > pd) break; const a = k < 9 ? 1 - span(brk, k / 12, k / 12 + .3) : 1; if (a <= 0) continue;
          const [x, y] = pathPt(u); ctx.fillStyle = rgba(GOLD.lit, .8 * a); ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
      });
      caps(ctx, 'SENIOR ENGINEER', APEX.x + 60, APEX.y - 70, span(t, tSen - .1, tSen + .4), { size: 21, col: P.cream });
      caps(ctx, 'SAFE', APEX.x + 60, APEX.y - 36, span(t, tEng, tEng + .4), { size: 21, col: GOLD.lit });
      caps(ctx, 'WOULD HAVE BECOME ONE', BG.x + 10, BG.y + 52, span(t, tPer, tPer + .5), { size: 18, align: 'center', col: GOLD.lit });
      // the C1 plate folds back into the pyramid (first ~0.7 s)
      const m = 1 - span(t, c1.end, c1.end + .7);
      if (m > 0) { ctx.save(); ctx.globalAlpha *= span(m, 0, .3); clipPlate(ctx, t, s.T, 'C1', [530, 292, 860, 530], m); ctx.restore(); }
    } };

  // ================================================================ H bars → two figures → the arc → TODAY → TOMORROW
  const ZX = 1000, GY = 650, A0 = [ZX, GY], A1 = [1460, GY], EXP = [1289, 1346, 1403, 1460, 1517, 1574, 1631], HAVE = [1, 0, 1, 1, 0, 1, 0];
  const camI = (t) => ({ z: lerp(1.1, 1.0, sineIO(span(t, R['1.20'] - .7, R['1.21'] + .3))), fx: lerp(560, 960, sineIO(span(t, R['1.20'] - .7, R['1.21'] + .3))), fy: 560, x: 0 });
  const D1 = (t) => K.viewRect(camI(t), 1, STREET.xs[0] - STREET.w / 2 + 10, STREET.gy - STREET.h + 10, STREET.w - 20, STREET.h - 20);
  const D1w = (t) => { const r = D1(t), h = r[2] * 9 / 16; return [r[0], r[1] + (r[3] - h) * .45, r[2], h]; };
  const Hs = { id: '1.16', out: { k: 'pull', lead: .8, dur: 1.9, ease: K.sineIO, win: (t) => D1w(t), radius: 4, fadeFrom: .5 },
    draw(ctx, t, s) {
      const tTw = s.w('twenties'), t18 = s.r('1.18'), t19 = s.r('1.19'), tStop = s.w('stops hiring'), tBeg = s.w('beginners today'), tShort = s.w('short of'), tExp = s.w('experts tomorrow');
      K.ground(ctx, t, { glow: [960, 480, 1000, .38], stars: 40 });
      const col = quartIO(span(t, t18 - .55, t18 + .1));
      K.hbars(ctx, t, { x: ZX, y: 400, max: 5, L: 560, gap: 124, th: 30, dir: -1, a: 1 - span(col, .6, 1), rows: [
        { label: 'AGES 22–25', v: 4.2, text: '−4.2 %', u: span(t, s.a - .3, s.a + .7) * (1 - col) },
        { label: 'AGES 26–30', v: 3.4, text: '−3.4 %', u: span(t, tTw - .5, tTw + .6) * (1 - col) }] });
      const hk = span(t, s.a, s.a + .6) * (1 - col);
      caps(ctx, 'JOBS MOST EXPOSED TO AI · EMPLOYMENT, OCT 2026 VS OCT 2025', 140, 250, hk, { size: 20, col: STEEL.lit });
      caps(ctx, 'FALLING SINCE JAN 2025', ZX + 24, 400 + 124 + 46, span(t, tTw + .3, tTw + .8) * (1 - col), { size: 18, col: GOLD.lit });
      src(ctx, 'SOURCE: ADP RESEARCH / STANFORD DIGITAL ECONOMY LAB · NOV 18, 2026', hk);
      // 1.18: the bars fold into two figures at the zero line; the young one walks the arc and grows into an expert
      const zt = lerp(1, 1.22, sineIO(span(t, t18 - .4, t18 + .8))); ctx.save(); ctx.translate(960, 600); ctx.scale(zt, zt); ctx.translate(-960, -600);
      const fig = span(t, t18 - .2, t18 + .3), walk = sineIO(span(t, t18 + .2, t19 - .2)), flat = quartIO(span(t, t19 - .2, t19 + .7));
      const arcPt = (u) => [lerp(A0[0], A1[0], u), GY - 260 * Math.sin(Math.PI * u) * (1 - flat)];
      // the line under them (from 1.18 on), it grows into the timeline on 1.19
      const tl = span(t, t18 - .2, t18 + .4);
      if (tl > 0) { ctx.strokeStyle = rgba(P.cream, .45 * tl); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lerp(ZX - 120, 220, flat), GY); ctx.lineTo(lerp(ZX + 120, 1780, Math.max(flat, walk * .9)), GY); ctx.stroke(); }
      // the arc (dotted, gold), drawn behind the walker
      if (walk > 0) { for (let k = 0; k <= 40; k++) { const u = k / 40; if (u > walk) break; const [x, y] = arcPt(u); ctx.fillStyle = rgba(GOLD.lit, .7 * (1 - flat)); ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); } }
      if (fig > 0) {
        const [wx, wy] = arcPt(walk), h = lerp(74, 132, sineIO(span(t, t18 + .2, t19 - .2)));
        ctx.save(); ctx.globalAlpha *= clamp(fig * 2) * (1 - span(t, t18 + .3, t18 + 1.0)); glyph(ctx, ZX + 60, GY, 74, mixHex(GOLD.lit, GOLD.shade, .55)); ctx.restore();
        if (walk > 0 && walk < 1) K.person(ctx, wx, wy, h, { pose: 'walk', walk: t * 4.2, dir: 1, light: 1 });
        else { ctx.save(); ctx.globalAlpha *= clamp(fig * 2); K.person(ctx, wx, wy, h, { pose: 'stand', dir: walk >= 1 ? -1 : 1, look: .2, light: 1 }); ctx.restore(); }
        caps(ctx, 'BEGINNER', ZX, GY + 44, span(t, t18, t18 + .4) * (1 - flat), { size: 18, align: 'center', col: GOLD.lit });
        caps(ctx, 'EXPERT', A1[0], GY + 44, span(t, t19 - .5, t19) * (1 - flat), { size: 18, align: 'center', col: P.cream });
      }
      // 1.19: TODAY → TOMORROW; at TODAY the IN gate shuts; at TOMORROW the expert row has gaps
      const tu = span(t, t19 - .1, t19 + .5);
      caps(ctx, 'TODAY', ZX, GY + 50, tu, { size: 22, align: 'center', col: P.cream });
      caps(ctx, 'TOMORROW', A1[0], GY + 50, span(t, tExp - .2, tExp + .3) + tu * .99 * (1 - span(t, tExp - .2, tExp + .3)), { size: 22, align: 'center', col: P.cream });
      if (tu > 0) {
        const gx = ZX, gw = 76, gh = 136, sh = expoOut(span(t, tStop - .15, tStop + .25)) + .04 * bump(t, tStop + .25, .3);
        ctx.save(); ctx.globalAlpha *= tu; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.strokeRect(gx - gw / 2, GY - gh, gw, gh);
        ctx.fillStyle = mixHex(NIGHT.c, GOLD.shade, .25); ctx.fillRect(gx - gw / 2 + 3, GY - gh + 3, (gw - 6) * clamp(sh), gh - 6);
        caps(ctx, 'HIRING', gx, GY - gh - 20, 1, { size: 16, align: 'center', col: GOLD.lit }); ctx.restore();
        const q = span(t, tBeg - .2, tBeg + .5); for (let i = 0; i < 4; i++) glyph(ctx, gx - 90 - i * 62, GY, 70, mixHex(INK.sub, GOLD.lit, .5), q * clamp(q * 4 - i * .5));
        caps(ctx, 'NO BEGINNERS IN', gx - 180, GY + 50, q, { size: 16, align: 'center', col: INK.sub });
      }
      const ex = span(t, tShort - .3, tExp + .3);
      if (ex > 0) { EXP.forEach((x, i) => { if (x === A1[0]) return; const k = clamp(ex * 3 - i * .2); if (k <= 0) return;
          if (HAVE[i]) { ctx.save(); ctx.globalAlpha *= k; K.person(ctx, x, GY, 132, { pose: 'stand', dir: i % 2 ? 1 : -1, look: .2, light: 1 }); ctx.restore(); }
          else { ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.roundRect(x - 20, GY - 128, 40, 126, 14); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); } });
        caps(ctx, 'FEWER EXPERTS', A1[0], GY + 90, span(t, tExp, tExp + .5), { size: 22, align: 'center', col: GOLD.lit }); }
      ctx.restore();
    } };

  // ================================================================ I the street: door 1 shuts → the calm line, 4.0 %
  const I = { id: '1.20', pre: .1, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tCl = s.w('closing'), t21 = s.r('1.21'), tWhy = s.w('why'), tSo = s.w('so calm'), tCalm = s.w('calm');
      const cl = expoIn(span(t, tCl - .75, tCl)), open = .42 * (1 - cl) + .022 * bump(t, tCl, .32), dim = sineIO(span(t, t21 - .2, t21 + .9));
      K.ground(ctx, t, { stars: 0 });
      ctx.save(); ctx.globalAlpha *= 1 - .72 * dim;
      K.street(ctx, t, { cam: camI(t), lit: [1 - .55 * cl, .3, .3], open: [open, 0, 0], heavy: [span(t, tCl - 1.2, tCl - .6), 0, 0], shut: [.45 * cl, 0, 0], names: [span(t, s.a + .2, s.a + .8), 0, 0] });
      ctx.restore();
      // a small jolt of the frame on the hard stop
      if (cl > 0 && cl < 1 || bump(t, tCl, .2) > 0) { /* the stop is carried by the leaf bounce; no shake (calm DNA) */ }
      const d1r = D1(t); caps(ctx, 'CLOSING', d1r[0] + d1r[2] / 2, d1r[1] - 90, span(t, tCl - .1, tCl + .4) * (1 - dim), { size: 22, align: 'center', col: GOLD.lit });
      // 1.21: the roof line becomes the calm line; 4.0 % sits on it
      K.band(ctx, 140, 1780, MR1_Y, t, { u: span(t, t21 - .3, t21 + .8), col: GOLD.lit });
      big(ctx, [['4.0 %', .55]], 960, MR1_Y - 34, 120, span(t, t21 + .2, t21 + .8), { align: 'center' });
      caps(ctx, 'UNEMPLOYMENT · NOV 2026', 1780, MR1_Y + 40, span(t, t21 + .4, t21 + 1.0), { size: 18, align: 'right', col: STEEL.lit });
      sayLine(ctx, t, [['Why', tWhy], ['so', tSo], ['calm?', tCalm, .9]], 960, 560, 104, { align: 'center' });
      src(ctx, 'SOURCE: BLS, DEC 4, 2026', span(t, t21 + .4, t21 + 1.0));
    } };

  // ================================================================ K DOOR 2 card → the workforce grid → 9 % → barely moves
  const GR = { x: 300, y: 430, s: 40, gap: 44 }, BOXG = [262, 362, 916, 300], NUM = [1500, 560];
  const Kc = { id: '2.01', pre: R['2.01'] - Tm.MR(1), out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn([NUM[0] - 170, NUM[1] - 120, 340, 160], { edge: STEEL.lit, radius: 6 }) },
    draw(ctx, t, s) {
      const t2 = s.r('2.02'), t3 = s.r('2.03'), tSl = s.w('small slice'), tDoor = s.w('door can'), tClose = s.w('close,'), tBig = s.w('big number'), tBar = s.w('barely'), t6 = s.r('2.06');
      K.ground(ctx, t, { glow: [960, 520, 1000, .4], stars: 40 });
      // the line from the cut (same y) turns from gold to steel and gathers into the card's top edge
      const e = quartIO(span(t, s.a, s.a + .9)), cu = span(t, s.a - .02, s.a + .9), k = lerp(.86, 1, expoOut(cu)), out = span(t, t3 - .45, t3 + .2);
      const la = 1 - span(t, s.a + .7, s.a + 1.1);
      if (la > 0) { ctx.save(); ctx.strokeStyle = rgba(mixHex(GOLD.lit, STEEL.lit, e), la); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lerp(140, 960 - 260 * k, e), MR1_Y); ctx.lineTo(lerp(1780, 960 + 260 * k, e), MR1_Y); ctx.stroke(); ctx.restore(); }
      K.chapterCard(ctx, t, 1, cu, { y: MR1_Y + 300 * k, name: span(t, t2 - .1, t2 + .5), out });
      // the card's dashed frame (the door 2 sign) opens into the workforce frame
      const sy = MR1_Y + 300 - 120, m = quartIO(span(t, t3 - .45, t3 + .5)), quiet = span(t, t6 - .2, t6 + 1.2);
      if (m > 0) { const r = [lerp(900, BOXG[0], m), lerp(sy - 60 - 60 * sineIO(out) * (1 - m), BOXG[1], m), lerp(120, BOXG[2], m), lerp(120, BOXG[3], m)];
        ctx.save(); ctx.strokeStyle = rgba(STEEL.base, lerp(1, .45, m) * (1 - .6 * quiet)); ctx.lineWidth = 3; ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 6; ctx.strokeRect(...r); ctx.setLineDash([]); ctx.restore(); }
      const gu = span(t, t3 - .1, t3 + 1.3), lit = 9 * span(t, tSl - .3, tSl + .6);
      if (gu > 0) {
        ctx.save(); ctx.globalAlpha *= 1 - .6 * quiet;
        K.unitGrid(ctx, t, { x: GR.x, y: GR.y, n: 100, cols: 20, s: GR.s, gap: GR.gap, k: lit, col: GOLD.lit, u: gu, dim: .6 });
        // 2.05: their door slides shut in front of the 9
        const dc = expoOut(span(t, tClose - .45, tClose + .2));
        if (dc > 0) { const w = 9 * GR.gap * dc; ctx.fillStyle = mixHex(NIGHT.c, P.night0, .2); ctx.fillRect(GR.x - 26, GR.y - 46, w, 58); ctx.fillStyle = GOLD.lit; ctx.fillRect(GR.x - 26 + w - 4, GR.y - 46, 4, 58); }
        ctx.restore();
        caps(ctx, 'THE WORKFORCE · 100 FIGURES', BOXG[0], BOXG[1] - 22, span(t, t3, t3 + .5) * (1 - .6 * quiet), { size: 20, col: STEEL.lit });
        caps(ctx, 'AGES 20–24 ≈ 9 % OF THE WORKFORCE', BOXG[0], BOXG[1] + BOXG[3] + 44, span(t, tSl, tSl + .5) * (1 - .6 * quiet), { size: 22, col: GOLD.lit });
        caps(ctx, 'THEIR DOOR CAN CLOSE', BOXG[0], BOXG[1] + BOXG[3] + 84, span(t, tDoor - .1, tDoor + .4) * (1 - .6 * quiet), { size: 18, col: INK.sub });
        src(ctx, 'SOURCE: FEDERAL RESERVE BANK OF DALLAS, JAN 2026', span(t, tSl, tSl + .5) * (1 - .6 * quiet));
      }
      // the big number beside the grid: it barely moves
      const nu = span(t, tBig - .5, tBig + .1), nudge = 3 * bump(t, tBar - .05, .5);
      big(ctx, [['4.0 %', .55]], NUM[0], NUM[1] + nudge, 150, nu * (1 - .4 * quiet), { align: 'center' });
      caps(ctx, 'UNEMPLOYMENT', NUM[0], NUM[1] + 56, nu * (1 - .5 * quiet), { size: 20, align: 'center', col: STEEL.lit });
      caps(ctx, 'BARELY MOVES', NUM[0], NUM[1] + 96, span(t, tBar, tBar + .5) * (1 - .5 * quiet), { size: 22, align: 'center', col: P.cream });
    } };

  // ================================================================ L the news vs the silent posting → LAYOFFS 0
  const NEWS = [140, 240, 800, 150], POST = [1100, 250, 640, 380], CNT = [660, 260, 600, 380];
  const L = { id: '2.07', out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn([CNT[0] + 200, CNT[1] + 110, 200, 220], { edge: STEEL.lit, radius: 8 }) },
    draw(ctx, t, s) {
      const tLay = s.w('layoff makes'), t8 = s.r('2.08'), tNever = s.w('never gets'), tSound = s.w('no sound'), t9 = s.r('2.09'), tCount = s.w('to count');
      K.ground(ctx, t, { glow: [lerp(560, 1400, span(t, t8 - .3, t8 + .8)), 480, 950, .36], stars: 30 });
      const quietL = span(t, t8 - .2, t8 + .6), gone = quartIO(span(t, t9 - .3, t9 + .6));
      // the news strip (no logo) with a bright flash; people carry boxes out under it
      const nu = expoOut(span(t, s.a - .3, s.a + .4));
      ctx.save(); ctx.globalAlpha *= clamp(nu * 2) * (1 - .62 * quietL) * (1 - gone);
      ctx.fillStyle = mixHex(NIGHT.c, STEEL.deep, .5); ctx.beginPath(); ctx.roundRect(NEWS[0], NEWS[1] + 40 * (1 - nu), NEWS[2], NEWS[3], 10); ctx.fill();
      ctx.fillStyle = STEEL.lit; ctx.fillRect(NEWS[0], NEWS[1] + 40 * (1 - nu), 10, NEWS[3]);
      caps(ctx, 'NEWS', NEWS[0] + 40, NEWS[1] + 44, 1, { size: 18, col: STEEL.lit });
      K.T(ctx, 'Job cuts at …', NEWS[0] + 40, NEWS[1] + 112, { size: 58, serif: true, col: P.cream });
      const fl = bump(t, tLay - .05, .45); if (fl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(P.core1, .45 * fl); ctx.beginPath(); ctx.roundRect(NEWS[0] - 20, NEWS[1] - 20, NEWS[2] + 40, NEWS[3] + 40, 16); ctx.fill(); ctx.restore(); }
      ctx.fillStyle = rgba(P.blue0, .4); ctx.fillRect(100, 700, 900, 2);
      for (let i = 0; i < 3; i++) { const x = lerp(1000, 120, span(t, s.a - .2 + i * .5, s.a + 6 + i * .5)) - i * 40; if (x < 140 || x > 980) continue; const h = 170 + i * 12;
        K.person(ctx, x, 700, h, { pose: 'walk', walk: t * 4 + i * 1.3, dir: -1, light: 1, long: i === 1 });
        ctx.fillStyle = PAPER.edge; ctx.fillRect(x - h * .2, 700 - h * .6, h * .3, h * .2); ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(x - h * .2, 700 - h * .6, h * .3, 3); }
      caps(ctx, 'MAKES THE NEWS', 560, 760, span(t, s.w('news') - .1, s.w('news') + .4), { size: 22, align: 'center', col: P.cream });
      ctx.restore();
      // the posting that never gets posted: a dashed card that never fills in; on 2.09 its outline becomes the layoff counter
      const pu = span(t, t8 - .1, tNever + .6), fadeP = .55 * span(t, tSound, tSound + 1.0);
      if (pu > 0) {
        const r = POST.map((v, i) => lerp(v, CNT[i], gone));
        ctx.save(); ctx.globalAlpha *= 1 - fadeP * (1 - gone); ctx.strokeStyle = rgba(lerp(0, 1, gone) > .5 ? STEEL.lit : P.cream, .7); ctx.lineWidth = 3;
        ctx.setLineDash(gone > 0 ? [] : [14, 11]); const per = 2 * (r[2] + r[3]); ctx.setLineDash(gone > .5 ? [] : [14, 11]);
        ctx.save(); ctx.beginPath(); ctx.roundRect(...r, 14); ctx.restore();
        // draw on: the outline traces round once
        ctx.save(); ctx.lineDashOffset = 0; ctx.beginPath(); ctx.roundRect(...r, 14); ctx.setLineDash(gone > .5 ? [per] : [14, 11]); ctx.stroke(); ctx.restore();
        const ia = (1 - gone) * clamp(pu * 2);
        if (ia > 0) { ctx.globalAlpha *= ia; caps(ctx, 'JOB OPENING', r[0] + 44, r[1] + 70, 1, { size: 28, col: P.cream }); caps(ctx, 'ENTRY LEVEL', r[0] + 44, r[1] + 110, 1, { size: 20, col: INK.sub });
          ctx.setLineDash([10, 9]); ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; for (let i = 0; i < 4; i++) ctx.strokeRect(r[0] + 44, r[1] + 160 + i * 46, (r[2] - 88) * (.9 - i * .15), 18); ctx.setLineDash([]); }
        ctx.restore();
        caps(ctx, 'MAKES NO SOUND', POST[0] + POST[2] / 2, POST[1] + POST[3] + 60, span(t, tSound - .1, tSound + .4) * (1 - gone), { size: 22, align: 'center', col: P.cream });
      }
      // 2.09 the layoff counter: 0, and it does not move
      const cu = span(t, t9 + .1, t9 + .7);
      if (cu > 0) { caps(ctx, 'LAYOFFS', CNT[0] + CNT[2] / 2, CNT[1] + 70, cu, { size: 26, align: 'center', col: STEEL.lit });
        big(ctx, [['0', .2]], CNT[0] + CNT[2] / 2, CNT[1] + 300, 220, cu, { align: 'center' });
        caps(ctx, 'NO ONE TO COUNT', 960, CNT[1] + CNT[3] + 70, span(t, tCount - .3, tCount + .3), { size: 22, align: 'center', col: P.cream }); }
    } };

  // ================================================================ M the hiring rate
  const M = { id: '2.10', out: { k: 'fn', lead: .5, dur: 1.2, fn: K.revealFn([700, 560 - 17, 900 * 3.76 / 4, 34], { edge: P.cream, radius: 4 }) },
    draw(ctx, t, s) {
      const tSl = s.w('slower'), z = 1 + .03 * sineIO(span(t, s.a - .5, s.b + .5));
      K.ground(ctx, t, { glow: [1000, 500, 1000, .4], stars: 30 });
      K.view(ctx, { z, fx: 960, fy: 500, x: K.drift(t, 3, 2) }, 1, () => {
        K.hbars(ctx, t, { x: 700, y: 430, max: 4, L: 900, gap: 130, th: 34, col: GOLD.lit, rows: [
          { label: 'OCT 2026', v: 3.4, text: '3.4 %', u: span(t, s.a - .4, s.a + .6) },
          { label: 'AVERAGE 2015–2019', v: 3.76, text: '3.76 %', u: span(t, s.a, s.a + 1.0), mute: true }] });
      });
      caps(ctx, 'HIRING RATE · HIRES AS A SHARE OF ALL JOBS, PER MONTH', 140, 290, span(t, s.a - .3, s.a + .3), { size: 20, col: STEEL.lit });
      big(ctx, [['Slower ', 0], ['hiring', .6]], 140, 760, 64, span(t, tSl - .3, tSl + .2));
      src(ctx, 'SOURCE: BLS JOLTS, DEC 1, 2026', span(t, s.a, s.a + .5));
    } };

  return [G, Hs, I, Kc, L, M];
}
