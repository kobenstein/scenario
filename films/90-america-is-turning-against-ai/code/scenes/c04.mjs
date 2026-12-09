// Film 90 · c04 THE CRITICAL MOMENT (2.24–2.34 + C5, B1). A fair doubt, then the same warning, then the closed report (MID-ROLL 2).
// Q '2.24' the three lab plates with their levers, ? · the +16 % line returns beside ANTHROPIC        carrier: the ANTHROPIC plate → the giant →
// R '2.26' ONE READING: a RULES weight lands on two buildings: the small one gives, the giant holds        carrier: the giant → the post →
// S '2.27' David Sacks' post (exact wording, via Axios) + his role                                       carrier: the post → the policy paper →
// T '2.28' IN FAIRNESS: the policy paper; a ring closes round only the largest developers ($500M / $1B)    carrier: IRIS from the ring →
// U '2.29' THE WHITE HOUSE (flat front, no flag): NO PAUSE · Michael Kratsios → C5 → the plate folds into a thin beam of light: three tokens
//    land and never settle: MIXED                                                                        carrier: the beam → the race lanes →
// V '2.32' the three lanes: each disc sends the same warning forward (a small brake lever)               carrier: the levers' line → the quote rule →
// W '2.33' AS AXIOS PUT IT: the line in type, word by word                                              carrier: the rule → the cover's gold bar →
// X '2.34' a closed report cover in the light (K.report at REPORT0, open 0), a ? beside it → HARD CUT (mid-roll 2), c05 opens the same cover
import * as K from '../lib/f90_kit.mjs';
import * as B from '../lib/f90_b1.mjs';
import { clipPlate } from './clips.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, bump, big, caps, measure, GOLD, STEEL, CYAN, NIGHT, INK, PAPER } = K;
const { bigC, carry, lerpRect, hideIn, showIn, stage } = B;
const PX = [560, 960, 1360], PY = 340;
const LCY = { core: CYAN.core, lit: CYAN.core, base: CYAN.body, shade: CYAN.deep };

function building(ctx, x, base, w, h, t, o = {}) {   // a flat company building: night body, a grid of gold windows
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = K.lin(ctx, x, 0, x + w, 0, [[0, NIGHT.c], [.6, NIGHT.d], [1, NIGHT.edge]]); ctx.fillRect(x, base - h, w, h);
  ctx.fillStyle = rgba(STEEL.lit, .4); ctx.fillRect(x, base - h, w, 3);
  const cols = Math.max(2, Math.round(w / 50)), rows = Math.max(2, Math.round(h / 60));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const fl = .55 + .3 * Math.sin(t * .5 + r * 1.3 + c * 2.1); ctx.fillStyle = mixHex(NIGHT.b, GOLD.lit, fl * .7); ctx.fillRect(x + w * (c + .3) / cols, base - h + h * (r + .3) / rows, w / cols * .4, h / rows * .35); }
  ctx.restore();
}

export default async function c04(Tm, R) {
  // ================================================================ Q 2.24–2.25 at their word?
  const GIANT = [1030, 340, 300, 420];
  const Q = { id: '2.24', out: carry((ctx, e, t, u) => { const r = lerpRect([PX[0] - 130, PY - 26, 260, 52], GIANT, e); ctx.globalAlpha = span(u, 0, .2) * (1 - span(e, .6, 1)); ctx.fillStyle = mixHex(NIGHT.d, NIGHT.c, e); ctx.beginPath(); ctx.roundRect(...r, lerp(8, 0, e)); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .55 * (1 - e)); ctx.lineWidth = 1.5; ctx.stroke(); }),
    draw(ctx, t, s) {
      const a = s.a, tWo = s.w('word'), t25 = s.r('2.25'), tSt = s.w('stock price');
      stage(ctx, t, [960, 420, 1000, .45]);
      const dim = span(t, t25 - .2, t25 + .4);
      PX.forEach((x, i) => { if (i === 0 && hideIn(t, s) <= 0) return; const sh = showIn(t, s, .5, 1.1);
        if (sh <= 0) return; ctx.save(); ctx.globalAlpha *= sh * (i === 0 ? 1 : 1 - .65 * dim);
        K.labPlate(ctx, B.HOOK_END.names[i], x, PY, 1);
        K.lever(ctx, x, 620, 120, t, { pull: .6 + .03 * Math.sin(t * 1.4 + i), col: LCY, a: span(t, a + .3 + i * .1, a + .8 + i * .1) * (i === 0 ? 1 - dim : 1) });
        ctx.restore(); });
      bigC(ctx, [['?', .9]], 960, 230, 150, span(t, tWo - .3, tWo + .2) * (1 - dim));
      caps(ctx, 'AT THEIR WORD?', 960, 790, span(t, tWo - .1, tWo + .4) * (1 - dim), { size: 26, align: 'center', col: P.cream, spacing: .3 });
      // the Monday line returns small beside the ANTHROPIC plate
      const lu = span(t, tSt - .5, tSt + .2) * hideIn(t, s);
      if (lu > 0) { B.priceLine(ctx, 400, 450, 330, 180, lu, { lw: 3 }); big(ctx, [['+16 %', .9]], 750, 470, 64, span(t, tSt, tSt + .4)); caps(ctx, 'MON · NOV 30', 400, 680, lu, { size: 16, col: INK.sub }); }
    } };

  // ================================================================ R 2.26 one reading: giants can afford rules
  const SMALL = [560, 760, 170, 170], POST = [460, 290, 1000, 330];
  const Rs = { id: '2.26', out: carry((ctx, e, t, u) => { const r = lerpRect(GIANT, POST, e); ctx.globalAlpha = span(u, 0, .2) * (1 - span(e, .6, 1)); ctx.fillStyle = mixHex(NIGHT.d, '#1d2a62', e); ctx.beginPath(); ctx.roundRect(...r, lerp(0, 18, e)); ctx.fill(); }),
    draw(ctx, t, s) {
      const a = s.a, tOne = s.w('One reading'), tRu = s.w('rules'), tEx = s.w('expensive'), tGi = s.w('giants'), tAf = s.w('afford');
      stage(ctx, t, [1000, 480, 1000, .45]);
      caps(ctx, 'ONE READING', 960, 200, span(t, tOne - .1, tOne + .4), { size: 28, align: 'center', col: P.cream, spacing: .3 });
      const drop = (ts) => back(span(t, ts - .35, ts + .25)), d1 = drop(tRu), d2 = drop(tRu + .18);
      const give = sineIO(span(t, tEx - .1, tEx + .5)), sh = SMALL[3] * (1 - .32 * give);
      building(ctx, SMALL[0], SMALL[1], SMALL[2], sh, t);
      if (hideIn(t, s) > 0) building(ctx, GIANT[0], GIANT[1] + GIANT[3], GIANT[2], GIANT[3], t);
      const slab = (x, w, topY, u) => { if (u <= 0) return; const y = lerp(topY - 360, topY - 46, u); ctx.save(); ctx.globalAlpha *= clamp(u * 3) * hideIn(t, s);
        ctx.fillStyle = K.lin(ctx, 0, y, 0, y + 46, [[0, STEEL.lit], [1, STEEL.shade]]); ctx.beginPath(); ctx.roundRect(x - 20, y, w + 40, 46, 6); ctx.fill();
        K.T(ctx, 'RULES', x + w / 2, y + 32, { size: 22, weight: 600, col: NIGHT.a, align: 'center', spacing: .3 }); ctx.restore(); };
      slab(SMALL[0], SMALL[2], SMALL[1] - sh, d1); slab(GIANT[0], GIANT[2], GIANT[1], d2);
      caps(ctx, 'EXPENSIVE', SMALL[0] + SMALL[2] / 2, SMALL[1] - sh - 120, span(t, tEx, tEx + .4), { size: 20, align: 'center', col: P.cream });
      caps(ctx, 'SMALL COMPANY', SMALL[0] + SMALL[2] / 2, 810, span(t, tRu - .4, tRu), { size: 18, align: 'center', col: INK.sub });
      caps(ctx, 'GIANT', GIANT[0] + GIANT[2] / 2, 810, span(t, tGi - .3, tGi + .2) * hideIn(t, s), { size: 18, align: 'center', col: INK.sub });
      caps(ctx, 'GIANTS CAN AFFORD THEM', GIANT[0] + GIANT[2] / 2, 236, span(t, tAf - .2, tAf + .3) * hideIn(t, s), { size: 24, align: 'center', col: GOLD.lit });
    } };

  // ================================================================ S 2.27 Sacks
  const DOC = [240, 170, 560, 620];
  const S = { id: '2.27', out: carry((ctx, e, t, u) => { const r = lerpRect(POST, DOC, e); ctx.globalAlpha = span(u, 0, .2) * (1 - span(e, .6, 1)); ctx.fillStyle = mixHex('#1d2a62', PAPER.body, e); ctx.beginPath(); ctx.roundRect(...r, lerp(18, 6, e)); ctx.fill(); }),
    draw(ctx, t, s) {
      const a = s.a, tCo = s.w('co-chairs'), tCa = s.w('called'), tRe = s.w('regulatory');
      stage(ctx, t, [960, 440, 1000, .45]);
      if (hideIn(t, s) > 0) {
        const r = K.post(ctx, t, { x: POST[0], y: POST[1], w: POST[2], u: 1, size: 54, name: 'David Sacks', handle: 'ON X', date: 'NOV 30, 2026', text: 'The regulatory capture could not be more obvious', textU: span(t, a + .5, a + 1.1), mark: [1, 2], markU: span(t, tRe - .1, tRe + .5), via: 'VIA AXIOS, DEC 2' });
        caps(ctx, 'CO-CHAIR, PRESIDENT’S COUNCIL OF ADVISORS ON SCIENCE AND TECHNOLOGY', 960, (r ? r.y + r.h : 620) + 60, span(t, tCo - .2, tCo + .4), { size: 18, align: 'center', col: INK.sub });
      }
    } };

  // ================================================================ T 2.28 in fairness: only the largest
  const DEVS = [12, 15, 18, 22, 26, 31, 52, 74], DX = (i) => 960 + [0, 70, 150, 240, 340, 450, 600, 790][i], DY = 600;
  const RING = [DX(6) + 95, DY - 50, 215];
  const T2 = { id: '2.28', out: { k: 'iris', lead: .55, dur: 1.5, c: [RING[0], RING[1], 60], rim: GOLD.lit },
    draw(ctx, t, s) {
      const a = s.a, tFa = s.w('fairness'), tPa = s.w('paper'), tBi = s.w('binds'), tLa = s.w('largest');
      stage(ctx, t, [1100, 480, 1000, .45]);
      K.doc(ctx, t, { x: DOC[0], y: DOC[1], w: DOC[2], h: DOC[3], u: 1, head: 'ANTHROPIC POLICY PAPER · 2026', lines: ['Who must comply:', null, null, null, null, null, null], size: 30,
        marks: [{ line: 0, u: span(t, tBi - .2, tBi + .4) }] });
      caps(ctx, 'IN FAIRNESS', 1300, 250, span(t, tFa - .2, tFa + .3), { size: 30, align: 'center', col: P.cream, spacing: .3 });
      DEVS.forEach((r, i) => { const u = span(t, tPa - .3 + i * .06, tPa + .2 + i * .06); if (u <= 0) return; K.machine(ctx, DX(i) + r, DY - r, r * expoOut(u), t, { think: .1, a: clamp(u * 2) }); });
      caps(ctx, 'AI DEVELOPERS, BY SIZE', 960, DY + 60, span(t, tPa, tPa + .5), { size: 16, col: INK.sub });
      const ru = sineIO(span(t, tLa - .3, tLa + .5));
      if (ru > 0) { ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(RING[0], RING[1], RING[2], RING[2] * .75, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ru); ctx.stroke(); ctx.restore(); }
      caps(ctx, 'APPLIES ABOVE $500M AI REVENUE', RING[0], DY + 110, span(t, tBi - .2, tBi + .3), { size: 20, align: 'center', col: GOLD.lit });
      caps(ctx, 'OR $1B AI R&D', RING[0], DY + 142, span(t, tBi, tBi + .5), { size: 20, align: 'center', col: GOLD.lit });
      K.source(ctx, 'SOURCE: ANTHROPIC POLICY PAPER, 2026', span(t, tBi, tBi + .5));
    } };

  // ================================================================ U 2.29–2.31 the White House, Kratsios + C5, the beam: MIXED
  const BEAM = [560, 640, 800, 6], NAME = [170, 345, 820, 130], TOK = [['SAFETY', -300], ['ADVANTAGE', 20], ['RULES FOR OTHERS', 290]];
  const beamAng = (t, t0) => .09 * Math.sin((t - t0) * 2.1) + .035 * Math.sin((t - t0) * 3.7 + 1);
  const U = { id: '2.29', out: carry((ctx, e, t) => { const ang = lerp(beamAng(t, R['2.31']), 0, e), cx = 960, cy = lerp(BEAM[1], 470, e), w = lerp(BEAM[2], 1600, e);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.fillStyle = mixHex(GOLD.core, STEEL.base, e); ctx.fillRect(-w / 2, -3, w, lerp(6, 2, e)); ctx.restore(); }),
    draw(ctx, t, s) {
      const a = s.a, tNo = s.w('no to'), t30 = s.r('2.30'), tSc = s.w('science chief'), c5 = s.T.clip('C5'), t31 = s.r('2.31'), tMo = s.w('motives'), tMi = s.w('mixed');
      stage(ctx, t, [960, 520, 1000, .45]);
      const fOut = 1 - span(t, c5.start - .6, c5.start - .1), sh = quartIO(span(t, t30 - .3, t30 + .7));
      if (fOut > 0) { ctx.save(); ctx.globalAlpha *= fOut * span(t, a - .5, a + .3); const fx = lerp(960, 1400, sh), sc = lerp(1, .62, sh);
        ctx.translate(fx, 780); ctx.scale(sc, sc); ctx.translate(-fx, -780); K.front(ctx, fx, 780, 960, 'white', t, { lit: .7 }); caps(ctx, 'THE WHITE HOUSE', fx, 830, 1, { size: 22, align: 'center', col: STEEL.lit, spacing: .3 }); ctx.restore();
        const nu = span(t, tNo - .2, tNo + .3); if (nu > 0) { const x = lerp(760, 1200, sh), y = lerp(250, 300, sh);
          B.plate(ctx, x, y, 400, 110, nu, { a: fOut, fn: (c) => bigC(c, [['No ', 0], ['pause', .9]], x + 200, y + 80, 78, 1) }); } }
      const nu = span(t, tSc - .15, tSc + .4) * (1 - span(t, c5.start - .7, c5.start - .4));
      K.nameCard(ctx, 'Michael Kratsios', 'DIRECTOR, WHITE HOUSE OSTP · UN SECURITY COUNCIL, SEPT 23', 200, 440, nu, { size: 64 });
      const m = span(t, c5.start - .6, c5.start) * (1 - span(t, c5.end, c5.end + .7));
      if (m > 0) clipPlate(ctx, t, s.T, 'C5', t < c5.end ? NAME : BEAM, m);
      // the beam of light on a small steel pivot; three tokens land and never settle
      const bu = span(t, c5.end + .55, c5.end + .8) * hideIn(t, s);
      if (bu > 0) { const ang = beamAng(t, t31);
        ctx.save(); ctx.globalAlpha *= bu; ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.moveTo(960, BEAM[1] + 6); ctx.lineTo(1010, BEAM[1] + 96); ctx.lineTo(910, BEAM[1] + 96); ctx.closePath(); ctx.fill();
        ctx.translate(960, BEAM[1]); ctx.rotate(ang); K.halo(ctx, 0, 0, 420, .18, P.halo0, GOLD.core); ctx.fillStyle = GOLD.core; ctx.fillRect(-BEAM[2] / 2, -3, BEAM[2], 6);
        TOK.forEach(([w, x], i) => { const u = span(t, tMo - .3 + i * .22, tMo + .1 + i * .22); if (u <= 0) return; const tw = K.capsW(w, 18, .16) + 34, y = lerp(-320, -30, back(u));
          ctx.fillStyle = rgba(NIGHT.d, .95); ctx.beginPath(); ctx.roundRect(x - tw / 2, y - 26, tw, 52, 8); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 1.5; ctx.stroke();
          K.T(ctx, w, x, y + 7, { size: 18, weight: 600, col: P.cream, align: 'center', spacing: .16 }); });
        ctx.restore(); }
      bigC(ctx, [['Mixed', .9]], 960, 330, 120, span(t, tMi - .2, tMi + .2) * hideIn(t, s));
    } };

  // ================================================================ V 2.32 rivals, the same warning
  const LN = { x0: 160, x1: 1760, y: 470, gap: 150, r: 34 };
  const V = { id: '2.32', out: carry((ctx, e) => { ctx.fillStyle = mixHex(P.cream, GOLD.base, e); const x = lerp(960, 240, e), y0 = lerp(LN.y - LN.gap, 360, e), y1 = lerp(LN.y + LN.gap, 600, e); ctx.fillRect(x - 2, y0, 4, y1 - y0); }),
    draw(ctx, t, s) {
      const a = s.a, tRi = s.w('rivals'), tSa = s.w('same warning'), tWa = s.w('warning');
      stage(ctx, t, [960, 470, 1000, .45]);
      const run = span(t, a - 1, s.b + 1), pos = [0, 1, 2].map((i) => .22 + run * (.32 + [0, .04, .02][i]));
      const dl = K.lanes(ctx, t, { ...LN, pos, a: 1 });
      [0, 1, 2].forEach((i) => caps(ctx, B.HOOK_END.names[i], LN.x0 + 10, LN.y + (i - 1) * LN.gap - 50, span(t, a - .2, a + .4), { size: 16, col: CYAN.body, spacing: .2 }));
      caps(ctx, 'RIVALS IN A RACE', 960, 230, span(t, tRi - .2, tRi + .3), { size: 26, align: 'center', col: P.cream, spacing: .3 });
      // the same warning goes forward from each disc: one identical small lever, pulled
      const wu = span(t, tSa - .3, tSa + .3) * hideIn(t, s);
      if (wu > 0) dl.forEach(([x, y], i) => { const k = expoOut(wu), wx = x + 90 + 140 * k + 30 * span(t, tSa, s.b); K.lever(ctx, wx, y + 28, 52, t, { pull: back(span(t, tWa + i * .05, tWa + .5 + i * .05)), col: P.cream, a: clamp(wu * 2) }); });
      bigC(ctx, [['The same ', 0], ['warning', .9]], 960, 790, 80, span(t, tWa - .2, tWa + .25));
    } };

  // ================================================================ W 2.33 as Axios put it
  const WL = [["they", "don't", "trust", "themselves,"], ["or", "each", "other,"], ["to", "control", "what", "they're", "building."]];
  const COVER_BAR = [K.REPORT0.x - K.REPORT0.w / 2 + 36, K.REPORT0.y - K.REPORT0.h / 2 + 46, 70, 4];
  const Wt = { id: '2.33', out: carry((ctx, e, t, u) => { const r = lerpRect([238, 360, 4, 240], COVER_BAR, e); ctx.fillStyle = GOLD.base; ctx.fillRect(...r); }),
    draw(ctx, t, s) {
      const a = s.a, tAx = s.w('Axios');
      stage(ctx, t, [900, 480, 1000, .45]);
      if (showIn(t, s) > 0 && hideIn(t, s) > 0) { ctx.fillStyle = GOLD.base; ctx.fillRect(238, 360, 4, 240); }
      caps(ctx, 'AS AXIOS PUT IT · DEC 2, 2026', 290, 300, span(t, tAx - .2, tAx + .3), { size: 24, col: GOLD.lit, spacing: .24 });
      let from = a; const out = hideIn(t, s);
      WL.forEach((line, li) => { const words = line.map((w) => { const tw = s.T.G(w.replace(/[,.]/g, ''), 0, from - .05); from = tw; return [w, tw, /trust|control/.test(w) ? .9 : 0]; });
        K.wordsIn(ctx, t, words, 290, 420 + li * 96, 82); });
      K.source(ctx, 'SOURCE: AXIOS, DEC 2, 2026 · “AI LEADERS BEG: STOP US, PLEASE!”', span(t, tAx, tAx + .5));
    } };

  // ================================================================ X 2.34 the closed report (MID-ROLL 2)
  const X = { id: '2.34', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tWh = s.w('what did'), tNow = s.w('now');
      stage(ctx, t, [960, 470, 1000, .5]);
      K.report(ctx, t, { open: 0, u: span(t, a - .45, a + .55) });
      bigC(ctx, [['?', .9]], 1330, 560, 220, span(t, tWh - .1, tWh + .4));
      caps(ctx, 'WHAT DID THEY SEE?', 1330, 640, span(t, tNow - .3, tNow + .2), { size: 22, align: 'center', col: P.cream, spacing: .26 });
    } };

  return [Q, Rs, S, T2, U, V, Wt, X];
}
