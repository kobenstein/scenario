// Film 88 · c03 THE LADDER (2.01–2.15 + clip C1, B1). ONE picture: the scale of key sizes (K.ladder), everything else happens ON it.
// in: HARD CUT (mid-roll 1) from c02's wide scale onto the record marker: same marker, same place and size, the scale cut in close.
//  2.01 the marker at 829 (RSA-250, FEB 2020), the calendar leaf flips 2020 → 2026, the marker does not move
//  2.02 it jumps to 862 (RSA-260 · ERIC LU (COGNITION) · AI AGENT DEVIN)   2.03 16 days · it jumps to 896   2.04 19 SEPT 2026 · ANTHROPIC
//  2.05 STEVE WEIS + the machine disc CLAUDE      carrier: the disc opens into →
//  2.06 the software panel, rewritten line by line (CPU → GRAPHICS CARDS)   carrier: the lines become →
//  2.07 rows of graphics cards lighting up, the 896 lock among them gives way      carrier: the panel flattens into →
//  2.08–2.09 two bars to the same scale: SIX YEARS · 16 DAYS                carrier: the tiny bar flies back into the marker →
//  2.10–2.11 NO NEW MATH · RAW COMPUTING POWER + ENGINEERING
//  2.12 * the camera rides up the scale (the whole ladder is rescaled, no cut): 1024 OUTDATED · 2048 YOUR BANK'S LOCK · the wall
//  2.13 + C1 the name plate STEVE WEIS opens into the clip plate and folds back   2.14 the lock at 2048: NOT TOUCHED
//  2.15 the two statements of the hook slide in: WARNING ABOUT WHAT?
// drawScale() is ALSO the first shot of c04 (3.01–3.04: the ram, the side path, the machine at its foot): the seam c03 → c04 is the same
// function at the same t (pixel match, out 'cut').
import * as K from '../lib/f88_kit.mjs';
import * as B from '../lib/f88_b1.mjs';
import { clipPlate } from './clips.mjs';
import { LAD, LOCK2048 } from './c02.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, caps, big, OLD, CRIM, CYAN, PAPER, INK, lin } = K;
const { G, on, off, big2, caps2, lerpRect } = B;
const VA = { lo: 821.67, range: 160 }, VW = { lo: 768, range: 1332 };          // close view (the three records) · the whole scale
const view = (v) => { const range = Math.exp(lerp(Math.log(VA.range), Math.log(VW.range), v)), f = lerp((896 - VA.lo) / VA.range, (896 - VW.lo) / VW.range, v), lo = 896 - f * range; return { lo, hi: lo + range }; };
export const wallX = (bits) => LAD.x + 32 + 380 * (1 - Math.pow(clamp((bits - 896) / (2100 - 896)), .35));   // right edge of K.ladder's wall
export const PATH = [[1090, 736], [1330, 560], [1150, 250], [LAD.x + 20, 252]];   // the side path (3.02): foot → the 2048 rung
export const pathAt = (u) => { const [a, b, c, d] = PATH, m = 1 - u; return [m * m * m * a[0] + 3 * m * m * u * b[0] + 3 * m * u * u * c[0] + u * u * u * d[0], m * m * m * a[1] + 3 * m * m * u * b[1] + 3 * m * u * u * c[1] + u * u * u * d[1]]; };
const PN = [1080, 200, 760, 500], BAR1 = [720, 410, 1040, 40], NP = [1100, 600, 560, 120];
const CODE = (() => { const r = K.prng(206), L = []; for (let i = 0; i < 8; i++) { const ind = [0, 1, 1, 2, 2, 1, 1, 0][i] * 34, a = [], b = []; let x = ind; for (let k = 0; k < 2 + Math.floor(r() * 3); k++) { const w = 50 + r() * 150; a.push([x, w]); x += w + 14; } x = ind; for (let k = 0; k < 2 + Math.floor(r() * 3); k++) { const w = 50 + r() * 170; b.push([x, w]); x += w + 14; } L.push({ a, b }); } return L; })();
const plate = (ctx, x, y, w, h, label, u) => { if (u <= 0) return; const k = rise(u); ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 26); ctx.fillStyle = '#131d52'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.strokeStyle = rgba(P.halo0, .8); ctx.lineWidth = 2; ctx.stroke(); T(ctx, label, x + w / 2, y + h / 2 + 9, { size: 24, weight: 600, col: P.cream, align: 'center', spacing: .16 }); ctx.restore(); };

export function drawScale(ctx, t, s) {
  const r = s.r, g = (ph, row, n) => G(s, ph, row, n), c1 = s.T.clip('C1');
  const t202 = r('2.02'), t203 = r('2.03'), t204 = r('2.04'), t205 = r('2.05'), t206 = r('2.06'), t207 = r('2.07'), t208 = r('2.08'), t210 = r('2.10'), t212 = r('2.12'), t214 = r('2.14'), t215 = r('2.15');
  const t301 = r('3.01'), t301b = r('3.01b'), t302 = r('3.02'), t303 = r('3.03'), t304 = r('3.04'), t305 = r('3.05');
  const tSix = g('six years', '2.01'), tNot = g('did not move', '2.01'), tBig = g('biggest', '2.01'), tOpen = g('openly', '2.01');
  const tEarly = g('early', '2.02'), tFell = g('fell', '2.02'), tSoft = g('software', '2.02'), tAI = g('A.I. agent', '2.02');
  const tSixteen = g('sixteen', '2.03'), tFell2 = g('fell', '2.03'), tAnth = g('Anthropic', '2.04'), tClimb = g('climb', '2.12');
  const j1 = back(span(t, tFell - .05, tFell + .4)), j2 = back(span(t, tFell2 - .05, tFell2 + .4));
  const v = quartIO(span(t, tClimb - .2, tClimb + 3.0)), vw = view(v), Yb = (b) => lerp(LAD.y0, LAD.y1, (b - vw.lo) / (vw.hi - vw.lo));
  const bars = span(t, t208 - .3, t208 + .3) * (1 - span(t, t210 - .25, t210 + .4)), dim = 1 - .72 * bars;
  K.ground(ctx, t, { glow: [700, 470, 900, .5] });
  { const cm = span(t, c1.start - .6, c1.start) * (1 - span(t, c1.end, c1.end + .6)), k = 1 + .014 * Math.sin(t * .45) * (1 - cm); ctx.translate(LAD.x, 520); ctx.scale(k, k); ctx.translate(-LAD.x, -520); }   // the picture breathes (not during the clip)

  // ============================================================ the ladder itself
  const marker = 829 + 33 * j1 + 34 * j2 - 3.5 * (bump(t, tFell - .28, .24) + bump(t, tFell2 - .28, .24));
  const tBank = g('bank', '2.12'), near = 1 - span(v, 0, .3);
  if (near > 0) { ctx.save(); ctx.globalAlpha = .3 * near * dim; ctx.strokeStyle = '#a9b2d8'; ctx.lineWidth = 1.5; for (let b = 824; b <= 980; b += 8) { const y = Yb(b); if (y > LAD.y0 || y < LAD.y1) continue; ctx.beginPath(); ctx.moveTo(LAD.x - 6, y); ctx.lineTo(LAD.x, y); ctx.stroke(); } ctx.restore(); }
  const wa = span(v, .25, .95); if (wa > 0) { const top = lerp(896, 2100, wa); ctx.save(); ctx.fillStyle = lin(ctx, 0, Yb(2100), 0, Yb(896), [[0, rgba('#3d63c8', .5 * wa)], [1, rgba('#1b2f78', .28 * wa)]]); ctx.beginPath(); ctx.moveTo(LAD.x + 2, Yb(896)); for (let i = 0; i <= 40; i++) { const b = lerp(896, top, i / 40); ctx.lineTo(wallX(b), Yb(b)); } ctx.lineTo(LAD.x + 2, Yb(top)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .4 * wa); ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const b = lerp(896, top, i / 40); i ? ctx.lineTo(wallX(b), Yb(b)) : ctx.moveTo(wallX(b), Yb(b)); } ctx.stroke(); ctx.restore(); }
  const Y = K.ladder(ctx, t, { ...LAD, lo: vw.lo, hi: vw.hi, a: dim, marker, wall: span(v, .2, .9), marks: [{ bits: 829, a: .7 }, { bits: 862, a: .7 * j1 }, { bits: 896, a: .7 * j2 },
    { bits: 1024, label: '1024', size: 40, a: span(v, .55, .8) }, { bits: 2048, label: '2048', size: 48, a: on(t, tBank, .5) }] });
  caps(ctx, 'OUTDATED', LAD.x + 36, Y(1024) + 40, span(v, .6, .85), { size: 19 }); caps(ctx, 'YOUR BANK’S LOCK', LAD.x + 36, Y(2048) + 44, on(t, tBank + .2), { size: 20, col: P.halo0 });
  for (const [tt] of [[tFell + .32], [tFell2 + .32]]) { const f = bump(t, tt - .1, .7); if (f > 0) K.halo(ctx, LAD.x, Y(marker), 190, .7 * f); }
  // the three record locks left of the axis (829 open from the start; 862 and 896 spring open when the marker lands)
  if (near > 0) [[829, 1], [862, span(t, tFell + .1, tFell + .6)], [896, span(t, tFell2 + .1, tFell2 + .6)]].forEach(([b, op]) => K.padlock(ctx, LAD.x - 76, Y(b) + 4, 54, t, { open: op, lit: .45 + .45 * op, a: near * dim }));
  // the bank's lock at 2048
  const y2048 = Y(2048); if (y2048 > -80) { const tNT = g('not', '2.14'); K.padlock(ctx, LOCK2048.x, y2048 + K.drift(t, 1.5, 4), LOCK2048.w, t, { glow: .8 + .5 * bump(t, tNT, 1.4), pull: -9 * bump(t, tNT - .05, .7) }); }
  // the labels at the rungs (close view)
  const rl = near * (1 - span(t, t208 - .35, t208 - .05));
  if (rl > 0) {
    const lx = LAD.x + 46, o1 = rl * (1 - .45 * span(t, t202, t202 + .5)), o2 = rl * (1 - .45 * span(t, t203, t203 + .5));
    const o3 = off(t, t205 - .1);
    big(ctx, 'RSA-250', lx, Y(829) + 10, 58, on(t, r('2.01') - .22, .6) * o1); caps(ctx, '829 BITS · FEB 2020', lx + 2, Y(829) + 40, on(t, r('2.01') - .05, .6) * o1, { size: 20, col: P.halo0 }); caps(ctx, 'THE BIGGEST RSA LOCK OPENLY BROKEN', lx + 290, Y(829) + 40, on(t, tOpen - .5) * o1 * off(t, t202 + .3), { size: 20 });
    big(ctx, 'RSA-260', lx, Y(862) + 10, 58, on(t, tFell + .15) * o2); caps(ctx, '862 BITS · EARLY SEPT 2026', lx + 2, Y(862) + 40, on(t, tFell + .4) * o2, { size: 20, col: P.halo0 });
    caps(ctx, 'ERIC LU (COGNITION) · SOFTWARE BUILT WITH AI AGENT DEVIN', lx + 2, Y(862) + 68, on(t, tSoft) * o2 * o3, { size: 19 }); K.machine(ctx, lx + 2 + K.capsW('ERIC LU (COGNITION) · SOFTWARE BUILT WITH AI AGENT DEVIN', 19) + 24, Y(862) + 61, 12 * back(on(t, tAI, .5)), t, { a: o2 * o3 * on(t, tAI, .3), think: 1 });
    big(ctx, 'RSA-896', lx, Y(896) + 10, 58, on(t, tFell2 + .15) * rl); caps(ctx, '896 BITS', lx + 2, Y(896) + 40, on(t, tFell2 + .4) * rl, { size: 20, col: P.halo0 }); caps(ctx, '· 19 SEPT 2026 · ANTHROPIC', lx + 2 + K.capsW('896 BITS ', 20), Y(896) + 40, on(t, tAnth - .6) * rl * off(t, t206 - .1), { size: 20, col: P.halo0 });
  }
  const cl = on(t, t210 + .3) * near; if (cl > 0) [[829, '829 · FEB 2020'], [862, '862 · EARLY SEPT 2026'], [896, '896 · 19 SEPT 2026']].forEach(([b, x]) => caps(ctx, x, LAD.x + 46, Y(b) + 7, cl, { size: 20, col: b === 896 ? P.halo0 : INK.sub }));
  caps(ctx, '896 BITS · THE PUBLIC RECORD', LAD.x + 46, Y(896) + 30, span(v, .8, 1) * off(t, t305 + .6), { size: 20, col: P.halo0 });

  // ============================================================ 2.01–2.04 the calendar leaf · the type on the right
  if (t < t208 + .2) {
    const yu = span(t, tSix - .1, tNot + .25) * 6, yi = Math.min(6, Math.floor(yu)), yf = yu - yi, tCnt = clamp(Math.ceil(span(t, tSixteen - .1, tFell2 - .15) * 16), 1, 16);
    const st = [[-1, 'YEAR', String(2020 + yi + (yf >= .5 && yi < 6 ? 1 : 0)), '829 BITS', .36], [tEarly, '2026', 'Sept', 'EARLY', .36], [tSixteen - .2, 'DAYS LATER', String(tCnt), '', .5], [t204 + .15, 'SEPT 2026', '19', 'ANTHROPIC', .5]];
    let k = 0; for (let i = 1; i < st.length; i++) if (t >= st[i][0]) k = i;
    let fl = k === 0 ? (yi < 6 ? yf : 0) : 0; for (let i = 1; i < st.length; i++) { const d = span(t, st[i][0] - .2, st[i][0] + .2); if (d > 0 && d < 1) fl = d; }
    B.calLeaf(ctx, t, 300 - 520 * expoIn(span(t, t208 - .45, t208)), 420, 220, { head: st[k][1], body: st[k][2], sub: st[k][3], size: st[k][4], flip: fl });
    big2(ctx, [['Six years', .9]], 1040, 330, 150, t, tSix, t202 - .2); big2(ctx, 'The record did not move', 1040, 420, 64, t, tNot, t202 - .15);
    big2(ctx, 'Then it fell', 1040, 330, 130, t, tFell, t203 - .2);
    big2(ctx, [['16 days', .9]], 1040, 330, 150, t, tSixteen, t205 - .25); big2(ctx, 'and it fell again', 1040, 420, 64, t, tFell2, t205 - .2);
  }

  // ============================================================ 2.05–2.09 Weis + Claude → the software → the cards → the two bars
  if (t > t205 - .2 && t < t210 + .6) {
    const tClaude = g('Claude', '2.05'), tLabs = g('lab', '2.05'), tRew = g('rewrote', '2.06'), tGfx = g('graphics', '2.06'), tRan = g('ran', '2.07'), tHap = g('happened', '2.07'), tIdle = g('idle', '2.07'), tUntil = g('until', '2.07'), tGave = g('gave way', '2.07');
    const tNothing = g('nothing', '2.08'), tSix2 = g('sixteen', '2.09');
    const pu = quartIO(span(t, t206 - .15, t206 + .65)), mc = quartIO(span(t, t207 - .2, t207 + .5)), pb = quartIO(span(t, t208 - .35, t208 + .5)), fu = quartIO(span(t, t210 - .3, t210 + .45));
    K.nameCard(ctx, 'Steve Weis', 'ANTHROPIC · BROKE RSA-896', 1066, 330, on(t, t205 + .05) * off(t, t206 - .05));
    const dk = back(span(t, tClaude - .25, tClaude + .2)), dx = lerp(1130, 1124, pu), dy = lerp(540, 246, pu), dr = lerp(62, 18, pu);
    const la = on(t, tClaude - .3, .5) * off(t, t206 - .05); if (la > 0) { ctx.strokeStyle = rgba(P.halo0, .6 * la); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1042, 362); ctx.lineTo(1042, 362 + 120 * la); ctx.lineTo(1042 + 30 * la, 362 + 120 * la + 30 * la); ctx.stroke(); }
    caps(ctx, 'CLAUDE', 1226, 535, on(t, tClaude) * off(t, t206 - .05), { size: 26, col: CYAN.body }); caps(ctx, 'THE LAB’S OWN A.I.', 1226, 569, on(t, tLabs) * off(t, t206 - .05), { size: 20 });
    // the panel: disc → software → cards → the long bar
    const barOut = expoIn(span(t, t210 - .3, t210 + .15));
    let rect = lerpRect(lerpRect([1068, 478, 124, 124], PN, pu), BAR1, pb); rect = [rect[0], rect[1], rect[2] * (1 - barOut), rect[3]];
    if (pu > 0 && barOut < 1) B.panel(ctx, rect, { c0: mixHex('#101a4a', P.halo0, pb), c1: mixHex('#0a1032', P.halo1, pb), radius: lerp(lerp(62, 14, pu), 6, pb), rim: rgba('#7f93d6', .6 * (1 - pb)), rimW: 2, a: span(pu, 0, .3), shadow: 1 - pb });
    B.inRect(ctx, [1000, 200, 800, 500], rect, span(pu, .5, 1) * (1 - span(pb, 0, .35)), () => {
      caps(ctx, 'CLAUDE', 1080, 254, 1, { size: 18, col: CYAN.body }); caps(ctx, '· REWRITES THE LOCK-BREAKING SOFTWARE', 1176, 254, on(t, tRew - .3), { size: 18 });
      const sw = span(t, tGfx - .15, tGfx + .25); caps(ctx, 'FOR CPUS', 1040, 668, (1 - sw), { size: 20 }); caps(ctx, 'FOR GRAPHICS CARDS', 1040, 668, sw * (1 - span(mc, 0, .5)), { size: 20, col: CYAN.body });
      // the code lines, rewritten line by line
      if (mc < 1) CODE.forEach((L, i) => { const y = 296 + i * 44, ru = span(t, tRew + i * .22, tRew + i * .22 + .32), cx = 1040 + ru * 720; ctx.save(); ctx.globalAlpha *= 1 - span(mc, 0, .5);
        ctx.save(); ctx.beginPath(); ctx.rect(cx, y - 4, 800, 30); ctx.clip(); ctx.fillStyle = rgba('#a9b2d8', .4); for (const [x, w] of L.a) ctx.fillRect(1040 + x, y, w, 20); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(1000, y - 4, cx - 1000, 30); ctx.clip(); ctx.fillStyle = rgba(CYAN.body, .75); for (const [x, w] of L.b) ctx.fillRect(1040 + x, y, w, 20); ctx.restore();
        if (ru > 0 && ru < 1) { ctx.fillStyle = CYAN.core; ctx.fillRect(cx - 5, y - 4, 10, 28); K.halo(ctx, cx, y + 10, 50, .6, CYAN.body, CYAN.core); } ctx.restore(); });
      // the rows of graphics cards (the lines become rows); the 896 lock sits among them
      if (mc > 0) { for (let rr = 0; rr < 8; rr++) for (let c = 0; c < 9; c++) { if (rr >= 2 && rr <= 5 && c >= 3 && c <= 5) continue; const ord = rr * 9 + c, tl = tRan + ord / 72 * (tIdle + .5 - tRan), lit = span(t, tl, tl + .25) * (.86 + .14 * Math.sin(t * 5 + ord * 1.7)), gk = expoOut(span(mc, .1 + c * .04, .6 + c * .04)); B.gpuCard(ctx, 1040 + c * 81.5, 292 + rr * 44, 70 * gk, 28, lit, span(mc, .2, .8)); }
        const sh = 2.5 * Math.sin(t * 41) * span(t, tUntil, tGave - .05) * (t < tGave ? 1 : 0), fl = bump(t, tGave, .9);
        if (fl > 0) K.halo(ctx, 1401, 462, 260, .8 * fl);
        K.padlock(ctx, 1401 + sh, 466, 96, t, { open: span(t, tGave, tGave + .5), pull: -4 * bump(t, tGave - .22, .22), glow: .5 + .5 * fl, a: span(mc, .5, 1) }); caps(ctx, '896 BITS', 1401, 540, span(mc, .7, 1), { size: 16, align: 'center', col: P.halo0 }); }
    });
    K.machine(ctx, dx, dy, dr * dk, t, { a: dk > 0 ? 1 - span(pb, 0, .35) : 0, think: span(t, tRew - .3, tRew) * (1 - span(t, tGave, tGave + .5)) });
    caps(ctx, 'UP TO 2,048 IDLE GRAPHICS CARDS · ABOUT 30 GPU-YEARS', 1084, 744, on(t, tHap) * off(t, t208 - .3), { size: 19 });
    // 2.08–2.09 the two bars, drawn to the same scale
    if (pb > 0) {
      const bo = off(t, t210 - .2);
      big2(ctx, 'Six years', 720, 370, 110, t, t208, t210 - .25); big2(ctx, 'of nothing', 720 + K.measure('Six years ', 110), 370, 110, t, tNothing - .12, t210 - .25);
      const tk = back(span(t, tSix2 - .1, tSix2 + .3)) * (1 - span(fu, .85, 1)); if (tk > 0) { const p = [lerp(724, LAD.x, fu), lerp(580, Yb(896), fu) - 70 * Math.sin(Math.PI * fu)], hh = lerp(40, 14, fu) * tk; K.halo(ctx, p[0], p[1], 60, .7 * tk); ctx.fillStyle = P.core1; ctx.beginPath(); ctx.roundRect(p[0] - 3.8, p[1] - hh / 2, 7.6, hh, 2); ctx.fill(); }
      big2(ctx, [['16 days', .9]], 762, 616, 110, t, tSix2, t210 - .25);
      ctx.fillStyle = rgba('#a9b2d8', .5 * span(pb, .6, 1) * bo); ctx.fillRect(716, 392, 2, 226);
      caps2(ctx, 'BOTH BARS DRAWN TO THE SAME SCALE', 722, 676, t, tSix2 + .5, t210 - .25, { size: 17 });
    }
  }

  // ============================================================ 2.10–2.11 no new math · computing power + engineering
  if (t > t210 - .2 && t < t212 + .5) {
    const tNoNew = g('no new', '2.10'), tRaw = g('raw', '2.11'), tPlus = g('plus', '2.11'), tEng = g('engineering', '2.11'), o = off(t, t212 - .05);
    big2(ctx, [['No new ', 0], ['math', .9]], 1000, 480, 130, t, tNoNew, t212 - .1);
    plate(ctx, 1000, 566, 400, 84, 'RAW COMPUTING POWER', on(t, tRaw) * o); T(ctx, '+', 1434, 632, { size: 76, serif: true, col: P.halo0, align: 'center', a: on(t, tPlus) * o }); plate(ctx, 1468, 566, 310, 84, 'ENGINEERING', on(t, tEng) * o);
  }

  // ============================================================ 2.12–2.15 the climb · the name plate + C1 · not touched · the two statements
  if (v > 0 && t < t302) {
    const tMany = g('many times', '2.12'), tRH = g('record-holder', '2.13'), tNT = g('not', '2.14'), tKeys = g('keys', '2.14'), tWash = g('Washington', '2.15'), tWarn = g('warning', '2.15');
    const bu = span(v, .45, 1) * (1 - span(t, tWash - .5, tWash - .1)); if (bu > 0) { const ya = Y(896), yb = lerp(ya, Y(2048), bu); ctx.strokeStyle = rgba(P.halo0, .85); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(1062, ya); ctx.lineTo(1078, ya); ctx.lineTo(1078, yb); ctx.lineTo(1062, yb); ctx.stroke(); }
    big2(ctx, [['Many times longer', .9]], 1112, 470, 92, t, tMany, c1.start - .75); caps2(ctx, 'MORE THAN 1,100 BITS TO GO', 1116, 524, t, tMany + .55, c1.start - .7, { size: 22 });
    big2(ctx, [['Not touched', .9]], 1112, 470, 120, t, tNT, tWash - .45); caps2(ctx, 'THE KEYS THAT PROTECT YOU TODAY · RSA-2048', 1116, 524, t, tKeys, tWash - .4, { size: 20 });
    // the two statements of the hook
    const out = quartIO(span(t, t301 - .8, t301 + .2)); if (out < 1) {
      K.doc(ctx, t, { x: 1060 + 950 * out, y: 170, w: 500, h: 330, u: span(t, tWash - .2, tWash + .6), rot: -.025, head: 'WHITE HOUSE ONCD · NSA · CISA', title: 'Joint Statement', date: 'WASHINGTON · 2 DECEMBER 2026', lines: [null, null, null], size: 24, titleSize: 38, seed: 4 });
      K.stamp(ctx, 'STATEMENT', 1420 + 950 * out, 250, span(t, tWash + .35, tWash + .8), { size: 26, rot: .06, col: '#b8860b' });
      K.doc(ctx, t, { x: 1330 + 950 * out, y: 330, w: 500, h: 330, u: span(t, tWash + .05, tWash + .85), rot: .02, head: 'EIGHT COMPANIES · 2 DEC 2026', title: 'Joint Statement', lines: [null, null, null, null], size: 24, titleSize: 38, seed: 9 });
      big2(ctx, [['Warning ', 0], ['about what?', .9]], 1060, 790, 100, t, tWarn, t301 - .5);
    }
    // the name plate that opens into the clip (C1) and folds back
    const na = on(t, tRH) * (1 - span(t, c1.end + .7, c1.end + 1.05)), m = span(t, c1.start - .6, c1.start) * (1 - span(t, c1.end, c1.end + .6));
    if (na > 0) { const k = rise(na); ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 30); clipPlate(ctx, t, s.T, 'C1', NP, m); const ta = 1 - span(m, 0, .25); if (ta > 0) { ctx.globalAlpha = k * ta; T(ctx, 'Steve Weis', NP[0] + 34, NP[1] + 62, { size: 54, serif: true, col: P.cream }); T(ctx, 'ANTHROPIC · BROKE RSA-896 · THE RECORD-HOLDER', NP[0] + 36, NP[1] + 96, { size: 16, weight: 600, col: P.halo2, spacing: .14 }); } ctx.restore(); }
  }

  // ============================================================ c04: 3.01–3.04 force bounces off · the side path · an idea · the machine
  if (t > t301 - .7) {
    const tForce = g('force', '3.01'), tNever = g('never', '3.01b'), tBet = g('bet', '3.02'), tShort = g('shortcut', '3.02'), tSh2 = g('shortcut', '3.03'), tIdea = g('idea', '3.03'), tMach = g('machines', '3.04'), tIdeas = g('ideas', '3.04');
    // the ram
    const hx = wallX(1300), hy = Y(1300), sink = expoIn(span(t, t301b + .35, t301b + 1.05));
    if (sink < 1) { const xo = 1250 * (1 - expoIn(span(t, tForce - .55, tForce))) + 250 * expoOut(span(t, tForce, tForce + .7)), bo = expoOut(span(t, tForce, tForce + .7)), fl = bump(t, tForce - .02, .5);
      if (fl > 0) K.halo(ctx, hx, hy, 240, .9 * fl);
      ctx.save(); ctx.translate(hx + xo, hy + 40 * bo + 760 * sink); ctx.rotate(.2 * bo + .5 * sink); ctx.fillStyle = lin(ctx, 0, -22, 0, 22, [[0, mixHex(OLD.base, P.night1, .2)], [1, mixHex(OLD.shade, P.night1, .3)]]); ctx.beginPath(); ctx.roundRect(30, -19, 330, 38, 8); ctx.fill();
      ctx.fillStyle = lin(ctx, 0, -30, 0, 30, [[0, OLD.lit], [1, OLD.shade]]); ctx.beginPath(); ctx.roundRect(0, -30, 62, 60, 12); ctx.fill(); ctx.fillStyle = rgba(OLD.deep, .5); ctx.fillRect(150, -19, 10, 38); ctx.fillRect(250, -19, 10, 38); ctx.restore(); }
    ctx.save(); ctx.globalAlpha = 1 - .6 * span(t, t301b + .1, t301b + .7); big2(ctx, 'Force', 1150, 330, 150, t, tForce - .15, t302 - .2); ctx.restore();
    caps2(ctx, 'WAS NEVER THE REAL DANGER', 1158, 386, t, tNever, t302 - .2, { size: 22 });
    // the side path
    const pu = sineIO(span(t, tShort - .6, tShort + .6)), po = off(t, t305 + .6);
    if (pu > 0) { ctx.save(); ctx.globalAlpha = po; ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 2.5; ctx.setLineDash([3, 11]); ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 80 * pu; i++) { const [x, y] = pathAt(i / 80); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
    big2(ctx, 'The bet:', 1300, 400, 96, t, tBet, t303 - .15); big2(ctx, [['no shortcut', .9]], 1300, 500, 96, t, tShort - .25, t303 - .1);
    big2(ctx, 'A shortcut', 1300, 400, 96, t, tSh2, t305 - .45); big2(ctx, [['is an idea', .9]], 1300, 500, 96, t, tIdea - .3, t305 - .4);
    // the machine at the foot of the path; its light runs a stretch up the path
    const mk = back(span(t, tMach - .25, tMach + .2)), ru = .36 * sineIO(span(t, tIdeas - .35, tIdeas + 1.1));
    if (ru > 0) { ctx.save(); ctx.strokeStyle = CYAN.body; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.shadowColor = CYAN.body; ctx.shadowBlur = 14; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = pathAt(ru * i / 40); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); const [x, y] = pathAt(ru); K.halo(ctx, x, y, 60, .8, CYAN.body, CYAN.core); }
    if (mk > 0) K.machine(ctx, PATH[0][0], PATH[0][1], 30 * mk, t, { think: span(t, tIdeas - .4, tIdeas) });
    caps2(ctx, 'MACHINES · 2026', PATH[0][0] + 52, PATH[0][1] + 44, t, tMach + .2, t305 - .3, { size: 18, col: CYAN.body });
  }
}

export default async function c03(Tm, R) {
  return [{ id: '2.01', pre: .3, out: { k: 'cut' }, draw: drawScale }];
}
