// Film 100 · c06 (6.01–6.14 + C3, builder B1) · chapter 4 LADDER: NOT CASH · what ended it · GROWTH (2.3 BN → 811 M, East and South Asia,
// the World Bank line, the jobs) · the objection to the plan · CASH = A FLOOR · GROWTH = A LADDER (wow 6.08) · A.I. cuts the bottom rung ·
// Raghuram Rajan + CLIP C3 · the lowest rung dissolves · how does anyone climb out? · MR 2 HARD CUT on the plank (y 760, x 360–1560 → B2's 7.01).
// Shots: S1 6.01–6.05 (c05's halved bar has tilted into the long falling line; card 4 OF 5 LADDER; NOT CASH; the question; GROWTH: three
//   rungs of light rise out of the line and become the two bars; the map; the World Bank line; job icons on the map gather into a stack of
//   rungs) · S2 6.06 (the plan + OBJECTION beside the stack of JOBS rungs; FLOOR's sign drops into the plank) · S3 6.07–6.11 (the plank catches
//   a falling figure; the ladder rises out of the plank, the stack's rungs fly into it, a country climbs it; the cyan cut; Rajan, India,
//   SERVICES; the 16:9 frame) · C3 (pulls back into the frame) · S4 6.12–6.14 (NOT AGAINST A.I.; the lowest rung dissolves; the figure
//   reaches into the gap; HARD CUT: plank, pool and figure exactly as B2's 7.01 opens, drawn outside any push).
// Carriers: c05 → S1 the bar (CS.bar, drawn by both) · S1 → S2 the job icons → the stack of rungs (stack(), drawn by both outside any push) ·
//   S2 → S3 FLOOR's sign bar → THE plank (floorDrop(), both) and the stack · S3 → C3 the frame (openFn) · C3 → S4 the frame (clipShot pull).
import * as K from '../lib/f100_kit.mjs';
import * as B1 from '../lib/f100_b1.mjs';
import { clipShot, openFn } from './clips100.mjs';
import { counterStory } from './c05.mjs';

const { P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, caps, capsW, big, halo, drift, person, measure, prng, bump, GOLD, STEEL, AMBER, NIGHT, INK, CYAN } = K;

// ---------------------------------------------------------------- geometry (design space 1920×1080)
const LN = { x0: 360, y0: 540, x1: 1560, y1: 780 };                                   // = c05's C06_LINE (the falling line)
const lineY = (x) => LN.y0 + (x - LN.x0) / (LN.x1 - LN.x0) * (LN.y1 - LN.y0);
const RG = { x: 960, w: 240, th: 10, y: [600, 520, 440], from: [800, 960, 1120] };   // 6.03: three rungs of light rise out of the line
const BAR = { x0: 250, L: 500, th: 28, y90: 430, y26: 540 };                           // 6.04: 1990 2.3 BN / 2026 811 M, lengths to scale
const L26 = BAR.L * 811e6 / 2.3e9;
const MAPB = { box: [980, 290, 860, 506], bounds: [-20, -40, 150, 60] };               // Europe, Africa, Asia (equal px per degree), clipped to CLIPM
const CLIPM = [966, 186, 954, 690];                                                     // keeps the Arctic out of the HUD counter and Chukotka off the left
const EAST = ['chn', 'jpn', 'kor', 'prk', 'mng', 'twn', 'idn', 'tls', 'khm', 'tha', 'lao', 'mmr', 'vnm', 'phl', 'mys', 'brn'], SOUTH = ['ind', 'bgd', 'btn', 'npl', 'pak', 'afg', 'lka'];
const ICONS = [['f', 114.1, 22.6], ['f', 121.5, 31.2], ['o', 116.4, 39.9], ['f', 106.6, 10.8], ['o', 121.0, 14.6], ['f', 90.4, 23.8], ['o', 77.6, 13.0], ['o', 72.9, 19.1]];
const STK = { x: 1690, hw: 60, y0: 610, dy: 90 };                                       // the stack of JOBS rungs (rung k at y0 − dy·k)
const CH = { x: 860, y: 470, gap: 380 }, FSX = CH.x + CH.gap, FSY = CH.y - 120, FSS = 70;   // the plan chain; FLOOR's sign (6.06)
const PL = { x0: 360, x1: 1560, y: 760 };                                               // THE plank (6.07 → MR 2 = B2's 7.01 plank)
const FIG = { x: 860, h: 236 };                                                         // the figure on it (= B2's FIG)
const ARM_DOWN = [.22, .1], ARM_UP = [2.5, 2.62];                                       // B2's arm at rest / reaching (at the cut)
const LAD = { x: 960, hw: 85, rungs: [605, 430, 255, 80], top: -240 };                  // the ladder (rails 875 / 1045); rung 0 = the bottom rung
const CFR = [120, 236, 690];                                                            // the 16:9 frame → C3 → back
const QX = 150;                                                                         // the left text column
const DUST = (() => { const r = prng(83); return Array.from({ length: 34 }, () => [r(), r(), r()]); })();

// ---------------------------------------------------------------- small drawing helpers
const rings = (shp) => (Array.isArray(shp[0][0]) ? shp : [shp]);
const BBOX = new Map();
function bbox(name) { if (BBOX.has(name)) return BBOX.get(name); let a = [1e9, 1e9, -1e9, -1e9]; for (const r of rings(K.GEO[name])) for (const [lo, la] of r) a = [Math.min(a[0], lo), Math.min(a[1], la), Math.max(a[2], lo), Math.max(a[3], la)]; BBOX.set(name, a); return a; }
// a country outline standing on y = yb, centred on cx, h px tall
function shape(ctx, name, cx, yb, h, o = {}) { if (!K.GEO[name]) return; const [lo0, la0, lo1, la1] = bbox(name), s = h / (la1 - la0); K.outline(ctx, name, (lo, la) => [cx + (lo - (lo0 + lo1) / 2) * s, yb - (la - la0) * s], o); }
// a serif line whose words rise on their spoken times; words = [[text, time, warm, col]]
function sayC(ctx, t, words, x, y, size, o = {}) {
  const sp = measure(' ', size, true), ws = words.map(([w]) => measure(w, size, true)), tot = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  let xx = o.align === 'center' ? x - tot / 2 : x; const out = 1 - clamp(o.out ?? 0);
  words.forEach(([w, tw, warm, col], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u, col ? { col } : {}); xx += ws[i] + sp; });
}
// a rung of light (a short thick gold line with a glow); also the stack's rungs and the ladder's
function rungL(ctx, x0, x1, y, a = 1, col = GOLD.lit, glow = 1, lw = 8) {
  if (a <= 0 || x1 - x0 < .5) return; ctx.save(); ctx.globalAlpha *= a;
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, y - 28, 0, y + 28, [[0, rgba(col, 0)], [.5, rgba(col, .2 * glow)], [1, rgba(col, 0)]]); ctx.fillRect(x0 - 12, y - 28, x1 - x0 + 24, 56); ctx.restore(); }
  ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  ctx.strokeStyle = mixHex(col, '#ffffff', .55); ctx.lineWidth = Math.max(1.5, lw * .28); ctx.beginPath(); ctx.moveTo(x0, y - lw * .18); ctx.lineTo(x1, y - lw * .18); ctx.stroke();
  ctx.restore();
}
// a flat bar with rounded ends (the 6.04 bars)
function barRect(ctx, x, y, w, th, col, a = 1) {
  if (a <= 0 || w <= .5) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = K.lin(ctx, 0, y - th / 2, 0, y + th / 2, [[0, mixHex(col, '#ffffff', .3)], [.45, col], [1, mixHex(col, P.night0, .35)]]); ctx.beginPath(); ctx.roundRect(x, y - th / 2, w, th, Math.min(th / 2, w / 2)); ctx.fill(); ctx.restore();
}
// a tiny factory ('f') or office ('o') standing on (x, y), s ≈ its height
function jobIcon(ctx, kind, x, y, s, a) {
  if (a <= 0 || s <= .5) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s / 30, s / 30);
  halo(ctx, 0, -13, 34, .4, GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath();
  if (kind === 'f') { ctx.moveTo(-15, 0); ctx.lineTo(-15, -12); ctx.lineTo(-9, -18); ctx.lineTo(-9, -12); ctx.lineTo(-3, -18); ctx.lineTo(-3, -12); ctx.lineTo(3, -18); ctx.lineTo(3, -12); ctx.lineTo(8, -12); ctx.lineTo(8, -27); ctx.lineTo(13, -27); ctx.lineTo(13, 0); ctx.closePath(); }
  else ctx.rect(-8, -29, 16, 29);
  ctx.fill(); ctx.fillStyle = rgba(P.night0, .55);
  if (kind === 'o') { for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) ctx.fillRect(-5 + c * 6, -26 + r * 6, 4, 3.5); } else for (let c = 0; c < 3; c++) ctx.fillRect(-12 + c * 6, -8, 3.5, 4);
  ctx.restore();
}
// the gold pool of light under the figure (same as B2's pool(): it must match at the MR 2 cut)
function pool(ctx, x, y, r, a, col = GOLD.lit, sy = .22) {
  if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y); ctx.scale(1, sy);
  ctx.fillStyle = K.rad(ctx, 0, 0, r, [[0, rgba(col, .32 * a)], [.55, rgba(col, .1 * a)], [1, rgba(col, 0)]]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.restore();
}
// the 16:9 panel (the frame before C3 / after it)
function panel(ctx, x, y, w, h, a = 1, rr = 10) {
  if (a <= 0 || w < 2) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(x + 14, y + 18, w, h, rr); ctx.fill();
  ctx.fillStyle = K.lin(ctx, x, y, x + w, y + h, [[0, mixHex(NIGHT.b, STEEL.deep, .4)], [1, P.night0]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.fill();
  ctx.strokeStyle = mixHex(STEEL.lit, P.cream, .4); ctx.globalAlpha *= .75; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.stroke(); ctx.restore();
}
// the chapter card 4 OF 5 · LADDER, high in the frame (the falling line runs below it)
function card4(ctx, t, u, out) {
  const C = K.CHAPTERS[3], o = sineIO(clamp(out)); if (u <= 0 || o >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - o; ctx.translate(0, -50 * o);
  K.chapterSign(ctx, 4, 960, 196, 96, span(u, 0, .6), t);
  caps(ctx, '4 OF 5', 960, 300, span(u, .1, .6), { size: 26, col: C.col, align: 'center', spacing: .4 });
  big(ctx, [[C.name, 0]], 960, 440, 150, span(u, .2, 1), { align: 'center', serif: true });
  const k = sineIO(span(u, .3, 1)); ctx.fillStyle = rgba(C.col, .8); ctx.fillRect(960 - 300 * k, 464, 600 * k, 2);
  caps(ctx, C.line, 960, 508, span(u, .5, 1), { size: 22, col: P.cream, align: 'center', spacing: .26 });
  ctx.restore();
}

export default async function c06(Tm, R) {
  const t601 = R['6.01'], t602 = R['6.02'], t603 = R['6.03'], t604 = R['6.04'], t605 = R['6.05'], t606 = R['6.06'], t607 = R['6.07'];
  const t608 = R['6.08'], t609 = R['6.09'], t610 = R['6.10'], t611 = R['6.11'], t612 = R['6.12'], t613 = R['6.13'], t614 = R['6.14'];
  if ([t601, t602, t603, t604, t605, t606, t607, t608, t609, t610, t611, t612, t613, t614].some((x) => x == null)) return [];
  const MR2 = (() => { try { return Tm.MR(2); } catch { return t614 + 4.54; } })();
  // word times (the first word after a fence; punctuation ignored)
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9.']/g, '').replace(/\.+$/, '');
  const wt = (word, after, fb) => { const n = norm(word), x = (Tm.words || []).find((q) => q.s >= after - .05 && norm(q.w) === n); if (!x) console.warn(`[b1 c06] word not found: ${word} after ${after}`); return x ? x.s : (fb ?? after + .5); };
  const tCash = wt('cash', t601), tWhat = wt('what', t602), tDid = wt('did', t602), tEndQ = wt('end', t602), tIt = wt('it', t602), tCould = wt('could', t602), tAI2 = wt('a.i.', t602);
  const tTake = wt('take', t602), tThat = wt('that', tTake), tAway = wt('away', t602);
  const tEast = wt('east', t604), tSouth = wt('south', t604), tBillion = wt('billion', t604), tLeft = wt('left', t604);
  const tWB = wt('world', t605), tGrowth5 = wt('growth', t605), tJobs5 = wt('jobs', t605), tObj = wt('objection', t606), tFalling = wt('falling', t607);
  const tLadder = wt('ladder', t608), tLifts = wt('lifts', t608), tCountry = wt('country', t608), tSaw = wt('saw', t609), tBottom9 = wt('bottom', t609);
  const tServices = wt('services', t610), tComing = wt('coming', t611), tThose = wt('those', t611), tAgainst = wt('against', t612), tAI12 = wt('a.i.', t612);
  const tLowest = wt('lowest', t613), tRoutine = wt('routine', t613), tRich = wt('rich', t613), tAI13 = wt('a.i.', t613);
  const tHow = wt('how', t614), tDoes = wt('does', t614), tAnyone = wt('anyone', t614), tClimb = wt('climb', t614), tOut = wt('out', t614);
  const CS = counterStory(Tm, R);

  // ---------------------------------------------------------------- shared pieces (pure functions of t, drawn by the shots on both sides of a carrier)
  const cam1 = (t) => ({ z: 1 + .03 * sineIO(span(t, t601 + .45, t604 - .3)) - .03 * sineIO(span(t, t604 - .3, t604 + 1.2)) + .025 * sineIO(span(t, t604 + 1.5, t606 + .5)), fx: 960 + drift(t, 5, 1), fy: 560 + drift(t, 3, 3) });
  const at1 = (m, x, y) => [m.fx + (x - m.fx) * m.z, m.fy + (y - m.fy) * m.z];
  const Pj = K.geo(MAPB.box, MAPB.bounds);
  // the job icons (6.05) → the stack of JOBS rungs (6.06) → the ladder's rungs (6.08). Screen space (S1's camera is applied to the icons here).
  const icT = (j) => tGrowth5 + .1 + .11 * j, MS = (j) => t606 - .85 + .05 * j, MD = .75;
  const flyT = (k) => tLadder - .55 + .17 * k, FD = .6, stkY = (k, t) => STK.y0 - STK.dy * k + 2.5 * Math.sin(t * 1.3 + k * 1.7);
  function stack(ctx, t) {
    if (t < icT(0)) return; const m = cam1(t);
    for (let j = 0; j < ICONS.length; j++) {
      const [kind, lo, la] = ICONS[j], pu = span(t, icT(j), icT(j) + .35), me = quartIO(span(t, MS(j), MS(j) + MD)); if (pu <= 0 || me >= 1) continue;
      const [ix, iy] = at1(m, ...Pj(lo, la)), k = j >> 1, sx = STK.x + (j % 2 ? 1 : -1) * 30 * (1 - me);
      const x = lerp(ix, sx, me), y = lerp(iy, stkY(k, t), me) - 40 * Math.sin(Math.PI * me), s = 30 * m.z * expoOut(pu) * (1 + .3 * bump(t, tJobs5 + .04 * j, .7));
      if (me < .6) jobIcon(ctx, kind, x, y, s, (1 - span(me, .2, .6)) * clamp(pu * 2));
      if (me > .12) { const hw = lerp(12, STK.hw, me); rungL(ctx, x - hw, x + hw, y, span(me, .12, .5), GOLD.lit, .8, 7); }
    }
    const la = span(t, t606 - .2, t606 + .4) * (1 - span(t, flyT(0) - .4, flyT(0) + .1)); if (la > 0) caps(ctx, 'JOBS', STK.x, STK.y0 + 58, la, { size: 18, col: GOLD.lit, align: 'center', spacing: .3 });
    for (let k = 0; k < 4; k++) {
      if (t < MS(2 * k + 1) + MD) continue; const fe = quartIO(span(t, flyT(k), flyT(k) + FD)); if (fe >= 1) continue;
      const y0 = stkY(k, t), x = lerp(STK.x, LAD.x, fe), y = lerp(y0, LAD.rungs[k], fe) - 90 * Math.sin(Math.PI * fe), hw = lerp(STK.hw, LAD.hw, fe);
      rungL(ctx, x - hw, x + hw, y, 1, GOLD.lit, .8 + .6 * Math.sin(Math.PI * fe), lerp(7, 8, fe));
    }
  }
  // FLOOR's sign (its plank bar) drops and widens into THE plank (6.06 → 6.07)
  const FD0 = t607 - .45, FD1 = t607 + .5;
  function floorDrop(ctx, t) {
    const e = quartIO(span(t, FD0, FD1)); if (t < FD0 || e >= 1) return;
    const x0 = lerp(FSX - FSS * .5, PL.x0, e), x1 = lerp(FSX + FSS * .5, PL.x1, e), th = lerp(FSS * .16, 18, e), y = lerp(FSY - FSS * .08, PL.y, e) - 60 * Math.sin(Math.PI * e) * .4;
    ctx.save(); ctx.globalAlpha *= 1 - span(e, .82, 1);
    if (e > .05) halo(ctx, (x0 + x1) / 2, y + th / 2, lerp(60, 380, e), .3 * Math.sin(Math.PI * e), GOLD.lit, GOLD.core);
    ctx.fillStyle = mixHex(K.CHAPTERS[2].col, GOLD.lit, e); ctx.beginPath(); ctx.roundRect(x0, y, x1 - x0, th, Math.min(4, th / 2)); ctx.fill(); ctx.restore();
  }

  // ================================================================ S1 6.01–6.05: the falling line · NOT CASH · the question · GROWTH → the bars, the map, the jobs
  const S1 = { id: '6.01', out: B1.handOver({ lead: .45, dur: .9 }),
    draw(ctx, t) {
      B1.ground(ctx, t, { glow: [960, 560, 1000, .34], stars: 40 });
      const wk = 1 - sineIO(span(t, t601 - .55, t601 + 1.6)); if (wk > 0) B1.warmSky(ctx, t, 1, { a: wk });   // 5.14's warm sky goes: today again
      // the falling line (c05's bar, shared; outside the push: S1's push only starts when the hand-over is done)
      const la = (1 - .45 * sineIO(span(t, t602 - .2, t602 + .6)) + .3 * sineIO(span(t, t603 - .3, t603 + .3))) * (1 - sineIO(span(t, t604 - .25, t604 + .6)));
      if (la > 0) CS.bar(ctx, t, { a: t < t601 + .5 ? 1 : la });
      const m = cam1(t); ctx.save(); B1.zoomAt(ctx, m.z, m.fx, m.fy);
      // 6.01 the card, NOT CASH (a tiny coin beside the line)
      card4(ctx, t, span(t, t601 + .1, t601 + 1.3), span(t, t602 - .5, t602 + .15));
      const ca = span(t, tCash - .15, tCash + .3) * (1 - span(t, t602 + .2, t602 + .7));
      if (ca > 0) { const cx = 1240, cy = lineY(1240) - 28, cr = 14 * expoOut(span(t, tCash - .15, tCash + .35)); B1.lightCoin(ctx, cx, cy, cr, t, ca);
        caps(ctx, 'NOT', cx + 30, cy + 8, ca, { size: 20, col: STEEL.lit, spacing: .24 }); caps(ctx, 'CASH', cx + 30 + capsW('NOT ', 20, .24), cy + 8, ca, { size: 20, col: GOLD.lit, spacing: .24 }); }
      // 6.02 the question (A.I. in cyan) · 6.03 GROWTH
      const qo = span(t, t603 - .35, t603 + .1); if (qo < 1) { ctx.save(); ctx.translate(0, -30 * sineIO(qo));
        sayC(ctx, t, [['What', tWhat], ['did', tDid], ['end', tEndQ], ['it?', tIt, .45]], 960, 330, 96, { align: 'center', out: qo });
        sayC(ctx, t, [['Could', tCould], ['A.I.', tAI2, 0, CYAN.body], ['take', tTake], ['that', tThat], ['away?', tAway]], 960, 420, 60, { align: 'center', out: qo }); ctx.restore(); }
      const gu = span(t, t603 - .12, t603 + .4) * (1 - span(t, t604 - .3, t604 + .25)); if (gu > 0) { ctx.save(); ctx.translate(0, 24 * (1 - expoOut(span(t, t603 - .12, t603 + .6)))); big(ctx, [['GROWTH', .55]], 960, 340, 160, gu, { align: 'center' }); ctx.restore(); }
      // 6.03 three rungs of light rise out of the line → 6.04 they become the two bars (1990, 2026) and the outline of those who left
      const ba = 1 - sineIO(span(t, t605 - .35, t605 + .35));
      for (let k = 0; k < 3; k++) {
        const ri = expoOut(span(t, t603 - .05 + .12 * k, t603 + .85 + .12 * k)); if (ri <= 0 || ba <= 0) continue;
        const mo = quartIO(span(t, t604 - .1 + .1 * (2 - k), t604 + .9 + .1 * (2 - k)));
        const tg = k === 2 ? [BAR.x0, BAR.y90, BAR.L] : k === 1 ? [BAR.x0, BAR.y26, L26] : [BAR.x0 + L26, BAR.y90, BAR.L - L26];
        const w0 = lerp(40, RG.w, ri), x = lerp(lerp(RG.from[k] - 20, RG.x - RG.w / 2, ri), tg[0], mo), y = lerp(lerp(lineY(RG.from[k]), RG.y[k], ri), tg[1], mo), w = lerp(w0, tg[2], mo), th = lerp(RG.th, BAR.th, mo);
        ctx.save(); ctx.globalAlpha *= ba;
        if (mo < 1) rungL(ctx, x + th / 2, x + w - th / 2, y, (1 - mo) * clamp(ri * 3), GOLD.lit, 1.2, th);
        if (k > 0) barRect(ctx, x, y, w, th, mixHex(GOLD.lit, STEEL.lit, mo), mo);
        else if (mo > 0) { const g = bump(t, tLeft - .1, 1.4), gl = span(t, tLeft - .1, tLeft + .4); ctx.save(); ctx.globalAlpha *= mo; if (g > 0) halo(ctx, x + w / 2, y, w * .7, .35 * g, GOLD.lit, GOLD.core);
          if (gl > 0) { ctx.fillStyle = rgba(GOLD.lit, .5 * gl); ctx.beginPath(); ctx.roundRect(x, y - th / 2, w, th, th / 2); ctx.fill(); }
          ctx.strokeStyle = rgba(GOLD.lit, .8 + .2 * g); ctx.lineWidth = 2.5; ctx.setLineDash([10, 7]); ctx.lineDashOffset = -t * 8; ctx.beginPath(); ctx.roundRect(x - 5, y - th / 2 - 6, w + 10, th + 12, th / 2 + 6); ctx.stroke(); ctx.restore(); }
        ctx.restore();
      }
      if (ba > 0) { ctx.save(); ctx.globalAlpha *= ba; const lu = (a, d = .5) => span(t, a, a + d);
        caps(ctx, 'PEOPLE IN EXTREME POVERTY', BAR.x0, 372, lu(t604 + .5), { size: 16, col: INK.sub, spacing: .2 });
        caps(ctx, '1990', BAR.x0 - 24, BAR.y90 + 8, lu(t604 + .45), { size: 22, col: P.cream, align: 'right', spacing: .16 });
        caps(ctx, '2026', BAR.x0 - 24, BAR.y26 + 8, lu(t604 + .65), { size: 22, col: P.cream, align: 'right', spacing: .16 });
        big(ctx, [['2.3 BN', 0]], BAR.x0 + BAR.L + 24, BAR.y90 + 18, 52, lu(t604 + .6));
        big(ctx, [['811 M', 0]], BAR.x0 + L26 + 24, BAR.y26 + 18, 52, lu(t604 + .85));
        caps(ctx, 'LEFT EXTREME POVERTY', BAR.x0 + L26 + (BAR.L - L26) / 2, BAR.y90 + 50, lu(tLeft - .1), { size: 15, col: GOLD.lit, align: 'center', spacing: .18 });
        caps(ctx, 'WORLD BANK', BAR.x0, 622, lu(t604 + 1.1), { size: 15, col: INK.sub, spacing: .2 }); ctx.restore(); }
      // the map: Europe, Africa, Asia; East Asia and South Asia light up on their words
      const mu = span(t, t604 + .25, t604 + 1.0) * (1 - span(t, t606 - .45, t606 + .1)); if (mu > 0) { ctx.save(); ctx.globalAlpha *= mu; ctx.beginPath(); ctx.rect(...CLIPM); ctx.clip(); ctx.translate(0, 14 * (1 - sineIO(mu)));
        for (const n of ['europe', 'africa', 'asia', 'australia']) K.outline(ctx, n, Pj, { fill: rgba(NIGHT.d, .9), stroke: rgba(STEEL.base, .4), lw: 1.5 });
        const he = sineIO(span(t, tEast - .15, tEast + .45)), hs = sineIO(span(t, tSouth - .15, tSouth + .45));
        for (const [list, h] of [[EAST, he], [SOUTH, hs]]) if (h > 0) for (const iso of list) K.outline(ctx, 'esa_' + iso, Pj, { fill: rgba(GOLD.lit, .6 * h), stroke: rgba(GOLD.core, .9 * h), lw: 1.2 });
        const [ex, ey] = Pj(126, 22), [sx, sy] = Pj(71, 5);
        caps(ctx, 'EAST ASIA', ex, ey, he, { size: 18, col: GOLD.lit, spacing: .2 }); caps(ctx, 'SOUTH ASIA', sx, sy, hs, { size: 18, col: GOLD.lit, align: 'right', spacing: .2 }); ctx.restore(); }
      // 6.05 the World Bank line, as type
      const qa = span(t, t605 + .05, t605 + .5) * (1 - span(t, t606 - .45, t606 + .05)); if (qa > 0) { ctx.save(); ctx.globalAlpha *= qa;
        K.T(ctx, '“', QX - 8, 372, { size: 110, serif: true, col: GOLD.lit, a: .85 });
        ['LARGELY DRIVEN BY ROBUST,', 'BROAD-BASED ECONOMIC GROWTH', 'IN EAST ASIA AND SOUTH ASIA”'].forEach((l, i) => caps(ctx, l, QX + 44, 402 + 46 * i, span(t, tWB + .1 + .3 * i, tWB + .55 + .3 * i), { size: 27, col: P.cream, spacing: .12 }));
        caps(ctx, 'WORLD BANK', QX + 46, 560, span(t, tWB + 1.1, tWB + 1.6), { size: 15, col: INK.sub, spacing: .2 }); ctx.restore(); }
      ctx.restore();
      stack(ctx, t);
    } };

  // ================================================================ S2 6.06: the plan + OBJECTION, the stack of JOBS rungs beside it
  const S2 = { id: '6.06', out: B1.handOver({ lead: .45, dur: .9 }),
    draw(ctx, t) {
      B1.ground(ctx, t, { glow: [960, 560, 1000, .34], stars: 40 });
      const ca = 1 - sineIO(span(t, FD0, FD0 + .45)); if (ca > 0) { ctx.save(); ctx.globalAlpha *= ca; B1.push(ctx, t, t606 + .45, t607 + .5, { amt: .02, fx: CH.x, fy: CH.y });
        const u = [0, 1, 2].map((i) => span(t, t606 - .3 + .16 * i, t606 + .3 + .16 * i));
        B1.planChain(ctx, t, { x: CH.x, y: CH.y, gap: CH.gap, u, stamp: span(t, tObj - .05, tObj + .55) }); ctx.restore(); }
      stack(ctx, t); floorDrop(ctx, t);
    } };

  // ================================================================ S3 6.07–6.11: the floor catches · the ladder (wow) · the cut · Rajan, India, SERVICES · the frame
  const land = tFalling + .12, fall0 = land - .72;
  const dip = (t) => (t < land ? 0 : 15 * Math.exp(-(t - land) * 5) * Math.sin((t - land) * 16));
  const railTop = (t) => lerp(PL.y, LAD.top, expoOut(span(t, t608 - .25, t608 + 1.0)));
  const cutU = (t) => span(t, tSaw - .12, tSaw + .38), gapK = (t) => sineIO(span(t, tSaw + .1, tSaw + .5)), CUTX = LAD.x + 10;
  // the ladder: rails from the plank up out of the frame; rungs that have landed; rung 0 cut (6.09) and gone (6.13)
  function ladder(ctx, t, o = {}) {
    const top = o.top ?? railTop(t); if (top >= PL.y - 2) return; const xl = LAD.x - LAD.hw, xr = LAD.x + LAD.hw, wow = bump(t, tLifts, 2.2);
    if (wow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(LAD.x, 330); ctx.scale(.6, 1); ctx.fillStyle = K.rad(ctx, 0, 0, 620, [[0, rgba(GOLD.lit, .16 * wow)], [.5, rgba(GOLD.deep, .07 * wow)], [1, rgba(GOLD.deep, 0)]]); ctx.fillRect(-700, -700, 1400, 1400); ctx.restore(); }
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = mixHex(GOLD.lit, STEEL.base, .35); ctx.lineWidth = 9;
    for (const x of [xl, xr]) { ctx.beginPath(); ctx.moveTo(x, PL.y + 2); ctx.lineTo(x, top); ctx.stroke(); } ctx.restore();
    const fl = o.flick ?? 0, gone = o.gone ?? 0;
    for (let k = 0; k < 4; k++) {
      if (t < flyT(k) + FD || LAD.rungs[k] < top) continue; const y = LAD.rungs[k], land2 = bump(t, flyT(k) + FD, .6);
      let col = GOLD.lit; if (k < 2 && fl > 0) col = mixHex(GOLD.lit, CYAN.body, fl);
      if (k === 0) { if (gone >= 1) continue; col = mixHex(col, CYAN.body, Math.max(.4 * gapK(t), gone)); const ga = 1 - gone, g = 6 * gapK(t), hl = 1 + 1.4 * bump(t, tLowest + .1, 1.2);
        rungL(ctx, xl, CUTX - g, y, ga, col, hl + land2); rungL(ctx, CUTX + g, xr, y, ga, col, hl + land2);
        if (gone > 0) { const r = prng(61); for (let p = 0; p < 30; p++) { const px = lerp(xl, xr, r()), sp = r(), py = y - gone * (24 + sp * 90); ctx.fillStyle = rgba(CYAN.body, (1 - gone) * .9); ctx.fillRect(px - 2, py - 2, 4, 4); } } }
      else rungL(ctx, xl, xr, y, 1, col, 1 + land2);
    }
    // the cut (6.09): a cyan slash through the bottom rung; a fine mark stays
    const cu = cutU(t); if (cu > 0 && gone < 1) { const ax = CUTX - 62, ay = LAD.rungs[0] + 58, bx = CUTX + 62, by = LAD.rungs[0] - 58, e = sineIO(cu), cx = lerp(ax, bx, e), cy = lerp(ay, by, e), ma = cu < 1 ? 1 : .55;
      ctx.save(); ctx.globalAlpha *= 1 - gone; ctx.lineCap = 'round'; ctx.strokeStyle = rgba(CYAN.body, .35 * ma); ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(cx, cy); ctx.stroke();
      ctx.strokeStyle = rgba(CYAN.core, ma); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(cx, cy); ctx.stroke();
      if (cu < 1) halo(ctx, cx, cy, 70, .9, CYAN.body, CYAN.core); ctx.restore(); }
  }
  const S3 = { id: '6.07', out: { k: 'fn', lead: .4, dur: .9, fn: openFn(CFR) },
    draw(ctx, t) {
      B1.ground(ctx, t, { glow: [960, 600, 1000, .42] });
      ctx.save(); B1.push(ctx, t, t607 + .5, t611 + .7, { amt: .04, fx: 960, fy: 600 });
      // the ladder rises out of (behind) the plank (6.08); the stack's rungs fly into it
      ladder(ctx, t, { flick: span(t, tComing - .05, tComing + .1) * (.55 + .45 * Math.sign(Math.sin(t * 37 + 2 * Math.sin(t * 11)))) * (1 - span(t, tThose + .3, tThose + .8)) });
      // the plank: FLOOR's sign lands as it (floorDrop), then the kit's plank; it gives a little when the figure lands
      floorDrop(ctx, t); const py = PL.y + dip(t);
      K.plank(ctx, PL.x0, PL.x1, py, t, { u: 1, a: span(t, FD1 - .25, FD1) });
      caps(ctx, 'CASH = A FLOOR', 960, 836, span(t, land - .1, land + .4) * (1 - span(t, t609 + .2, t609 + .8)), { size: 24, col: GOLD.lit, align: 'center', spacing: .24 });
      stack(ctx, t);
      caps(ctx, 'GROWTH = A LADDER', LAD.x + LAD.hw + 44, 262, span(t, tLadder - .1, tLadder + .4) * (1 - span(t, t609 + .2, t609 + .8)), { size: 24, col: GOLD.lit, spacing: .24 });
      // a whole country climbs the rungs and goes on up (6.08)
      const c0 = tLifts - .25, hop = .38; if (t > c0 && t < c0 + 6 * hop + .6) { const ys = [PL.y, ...LAD.rungs, -120, -420], f = (t - c0) / hop, i = Math.min(5, Math.floor(f)), e = sineIO(clamp(f - i)), yb = lerp(ys[i], ys[i + 1], e) - 70 * Math.sin(Math.PI * e) * (i < 4 ? 1 : 0);
        const ca = clamp((t - c0) * 4); shape(ctx, 'esa_chn', i === 0 ? lerp(LAD.x + 230, LAD.x, e) : LAD.x, yb - 5, 118, { fill: rgba(GOLD.lit, .85), stroke: GOLD.core, lw: 2, a: ca }); }
      // the figure: falls and is caught (6.07), stands at the foot of the ladder and looks up at it
      if (t >= fall0) { const fy = t < land ? lerp(-80, PL.y, ((t - fall0) / (land - fall0)) ** 2) : py, ad = sineIO(span(t, land - .04, land + .3));
        if (t >= land) pool(ctx, FIG.x, py, 220, .7 * span(t, land, land + .5));
        person(ctx, FIG.x, fy, FIG.h, { pose: 'stand', dir: 1, long: true, look: lerp(.3, .55, sineIO(span(t, land + .3, t608 + .6))) + .15 * bump(t, tCountry - .3, 1.6), light: 1, rim: GOLD.lit, armR: [lerp(2.8, ARM_DOWN[0], ad), lerp(3.0, ARM_DOWN[1], ad)], lean: t < land ? -.08 : 0 }); }
      // 6.10 Raghuram Rajan · India on the ladder · the services rungs
      const nu = span(t, t610 - .3, t610 + .5) * (1 - span(t, tThose - .35, tThose + .05));
      K.nameCard(ctx, 'Raghuram Rajan', 'FORMER GOVERNOR, RESERVE BANK OF INDIA', QX, 380, nu);
      const iu = span(t, t610 - .1, t610 + .6) * (1 - span(t, tThose - .2, tThose + .3)); if (iu > 0) shape(ctx, 'india', LAD.x, LAD.rungs[1] - 7, 116, { fill: rgba(GOLD.lit, .6), stroke: rgba(GOLD.core, .95), lw: 2, a: iu });
      const su = span(t, tServices - .15, tServices + .4) * (1 - span(t, tThose - .2, tThose + .3)); if (su > 0) { const bx = LAD.x + LAD.hw + 34, y0 = LAD.rungs[1] - 6, y1 = LAD.rungs[0] + 6;
        ctx.save(); ctx.globalAlpha *= su; ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx - 10, y0); ctx.lineTo(bx, y0); ctx.lineTo(bx, y1); ctx.lineTo(bx - 10, y1); ctx.stroke(); ctx.restore();
        caps(ctx, 'SERVICES', bx + 22, (y0 + y1) / 2 + 8, su, { size: 24, col: GOLD.lit, spacing: .24 }); }
      // 6.11 the 16:9 frame grows out of the name card (→ C3)
      const fu = quartIO(span(t, tThose - .3, tThose + .6)); if (fu > 0) { const FH = CFR[2] * 9 / 16; panel(ctx, lerp(QX - 30, CFR[0], fu), lerp(300, CFR[1], fu), lerp(620, CFR[2], fu), lerp(130, FH, fu), clamp(fu * 3)); }
      ctx.restore();
    } };

  const C3 = clipShot(Tm, R, 'C3', '6.12', { into: CFR });

  // ================================================================ S4 6.12–6.14: NOT AGAINST A.I. · the lowest rung dissolves · how does anyone climb out? · HARD CUT
  const goneU = (t) => span(t, tAI13 - .05, tAI13 + 1.25), reach = (t) => sineIO(span(t, tClimb - .95, tClimb - .15));
  const S4 = { id: '6.12', out: { k: 'cut' },
    draw(ctx, t) {
      // the plank, the pool and the figure: exactly B2's 7.01 at the cut (kit ground, kit plank, no push)
      K.ground(ctx, t, { glow: [960, 600, 1000, .42] });
      ctx.save(); B1.push(ctx, t, t612 - 1.3, MR2 + .5, { amt: .025, fx: 960, fy: PL.y });
      ladder(ctx, t, { top: LAD.top, gone: goneU(t) });
      // the gap where the bottom rung was (dashed, faint)
      const ga = span(t, tAI13 + .9, tAI13 + 1.5); if (ga > 0) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .3 * ga); ctx.lineWidth = 2; ctx.setLineDash([8, 8]); ctx.lineDashOffset = -t * 6; ctx.beginPath(); ctx.moveTo(LAD.x - LAD.hw, LAD.rungs[0]); ctx.lineTo(LAD.x + LAD.hw, LAD.rungs[0]); ctx.stroke(); ctx.restore(); }
      // the frame comes back from C3 and becomes the small Rajan card: NOT AGAINST A.I.
      const pu = quartIO(span(t, t612 - .05, t612 + .6)); if (pu < 1) { const FH = CFR[2] * 9 / 16; panel(ctx, lerp(CFR[0], QX - 24, pu), lerp(CFR[1], 300, pu), lerp(CFR[2], 520, pu), lerp(FH, 150, pu), 1 - span(pu, .45, 1)); }
      const cu = span(t, t612 + .1, t612 + .7) * (1 - span(t, tRoutine - .2, tRoutine + .3));
      if (cu > 0) { K.nameCard(ctx, 'Raghuram Rajan', '', QX, 360, cu, { size: 52 }); const na = span(t, tAgainst - .1, tAgainst + .35) * (1 - span(t, tRoutine - .2, tRoutine + .3));
        caps(ctx, 'NOT AGAINST', QX + 2, 420, na, { size: 26, col: P.cream, spacing: .22 }); caps(ctx, 'A.I.', QX + 2 + capsW('NOT AGAINST ', 26, .22), 420, span(t, tAI12 - .1, tAI12 + .3) * na, { size: 26, col: CYAN.body, spacing: .22 }); }
      // 6.13 the bottom rung: ROUTINE WORK FOR RICH COUNTRIES; Rajan & Lamba
      const lu = span(t, tRoutine - .1, tRoutine + .45) * (1 - span(t, tAI13 + .5, tAI13 + 1.3)); if (lu > 0) caps(ctx, 'ROUTINE WORK FOR RICH COUNTRIES', LAD.x + LAD.hw + 34, LAD.rungs[0] + 8, lu, { size: 20, col: mixHex(P.cream, CYAN.body, goneU(t)), spacing: .16 });
      const qa = span(t, tRich - .5, tRich + .1) * (1 - span(t, t614 - .15, t614 + .4)); if (qa > 0) { ctx.save(); ctx.globalAlpha *= qa;
        big(ctx, [['“Coding sweatshops don’t', 0]], QX, 340, 54, 1); big(ctx, [['stand a chance against AI.”', 0]], QX, 404, 54, 1);
        caps(ctx, 'RAJAN & LAMBA', QX + 2, 452, 1, { size: 16, col: INK.sub, spacing: .22 }); ctx.restore(); }
      // 6.14 the question
      sayC(ctx, t, [['How', tHow], ['does', tDoes], ['anyone', tAnyone]], QX, 410, 76);
      sayC(ctx, t, [['climb', tClimb], ['out?', tOut, .5]], QX, 494, 76);
      ctx.restore();
      const rc = reach(t);
      K.plank(ctx, PL.x0, PL.x1, PL.y, t, { u: 1 });
      pool(ctx, FIG.x, PL.y, 220, .7);
      person(ctx, FIG.x, PL.y, FIG.h, { pose: 'stand', dir: 1, long: true, look: lerp(.55, .85, rc), light: 1, rim: GOLD.lit, armR: [lerp(ARM_DOWN[0], ARM_UP[0], rc), lerp(ARM_DOWN[1], ARM_UP[1], rc)] });
    } };

  return [S1, S2, S3, C3, S4].filter(Boolean);
}
