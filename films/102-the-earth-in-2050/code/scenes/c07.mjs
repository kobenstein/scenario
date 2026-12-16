// Film 102 · c07 ACT 5: WHY ISN'T IT HAPPENING (5.01–5.20).
// S501 '5.01' (HARD CUT at mid-roll 2: the rule sheet's top edge becomes the lid line) THE CAP on everything that burns: its screws
//      turn out, one end lifts, smoke slips past it: LIMITS LOOSENED · 5.02 the world sinks away and the lid tips into the EU cap
//      line on a year axis: planned to reach zero ≈ 2039 (dashed), now it runs on INTO THE 2040s (no end year: the proposal names
//      none)                                                        carrier: PULL (the chart shrinks onto a tablet in the middle of a table) →
// S503 '5.03' THOSE ROOMS from above: a long table under warm lamps, people, papers (nobody a villain) · 5.04 the camera drops to the
//      table: a gauge whose needle the gold limit notch holds back: COSTS SPEED; across the tablet a second gauge with China on its
//      face runs free: THE RACE · 5.05 the room dims: ALEX EPSTEIN, author of Fossil Future, and the book · 5.06–5.07 his words on a
//      quote card, each word as the narrator says it (CHEAPER, NOT MORE EXPENSIVE warm)
//                                                                   carrier: PAN right, a gold coin (the stake) flies to the bet →
// S508 '5.08' THE BET: a mat with two fields, A.I. and LIMITS; the climate goals as a flag that droops: LOST ANYWAY?; the stake
//      slides onto A.I. · 5.09 CHEAPER ✓ FASTER ✓ · 5.10 the gold needle spins over them and settles nowhere: NOT A DIRECTION ·
//      5.11 the mat goes; the coin is tossed (PAYS OFF · OR NOT) while a cap lands on the stacks and holds: THE LIMIT WORKS
//                                                                   carrier: PAN right, the tossed coin's light →
// S512 '5.12' ECONOMIST · an alarm bell that stops ringing, a question mark · RICHARD TOL · 5.13 the study (Ye, Tol, Wang · preprint)
//      slides in, stamped NOT YET PEER-REVIEWED; its marked line: "AI development is net polluting." · 5.14 "… mitigation is
//      complementary to AI development.": two puzzle pieces click, A.I. + CLIMATE POLICY · 5.15 PARTNER ✓ · BRAKE struck
//                                                                   carrier: PAN right →
// S516 '5.16' THE BILL: the camera pushes in on the data centre with its rule; a coin stack rises: THE RULE COSTS · 5.17 MORE
//      EXPENSIVE; it pulls back to the users, the stack splits, one coin to every user · 5.18 the camera pans the other way: governments pour coins into a fuel nozzle: $725 BN A YEAR (IMF,
//      explicit subsidies, 2024) · 5.19 one dollar as 100 cents, 8 lit; they fly to the poorest of five people: POOREST FIFTH
//                                                                   carrier: PAN right, dawn light →
// S520 '5.20' DAWN on the fields: a man walks the path to his well with a solar panel on his head (people not waiting)
//                                                                   carrier: PULL into the Muridke pin of c08's map
import * as K from '../lib/f102_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { needle, plate, groundBand } from './c06.mjs';
import { win601At } from './c08.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, big, caps, GOLD, CYAN, AMBER, INK, STEEL, LEAF, ASH, DRY, NIGHT, PAPER, mixHex } = K;
const { lab, env } = K;

const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9]/g, '');
// a quote's own words timed to the narrator: a word he says takes his time; the others are spread between their timed neighbours
// (the reading paraphrases parts of the quote, so the card still fills in at speaking pace and in order)
function quoteWordsI(Tm, text, rowId, t0, warmFrom = 1e9) {
  const vo = Tm.words.filter((w) => w.line === rowId), toks = text.split(' '); let j = 0;
  const tt = toks.map((wd) => { const n = norm(wd); if (!n) return null; for (let k = j; k < vo.length; k++) if (norm(vo[k].w) === n) { j = k + 1; return vo[k].s; } return null; });
  return toks.map((wd, i) => {
    let v = tt[i];
    if (v == null) { let a = i - 1; while (a >= 0 && tt[a] == null) a--; let b = i + 1; while (b < toks.length && tt[b] == null) b++;
      const ta = a >= 0 ? tt[a] : t0, tb = b < toks.length ? tt[b] : ta + .28 * (b - a); v = lerp(ta, tb, (i - a) / (b - a)); }
    return [wd, v, i >= warmFrom ? .9 : 0];
  });
}
// a small star (EU ring)
function star5(ctx, x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const q = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .42 : r; ctx.lineTo(x + Math.cos(q) * rr, y + Math.sin(q) * rr); } ctx.closePath(); ctx.fill(); }
// an alarm bell (x, y = crown), s scale, swing angle q
function bell(ctx, x, y, s, q, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(q); ctx.scale(s, s);
  ctx.fillStyle = K.lin(ctx, -60, 0, 60, 0, [[0, STEEL.lit], [.6, STEEL.base], [1, STEEL.shade]]);
  ctx.beginPath(); ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-46, 6, -50, 70); ctx.quadraticCurveTo(-54, 104, -72, 118); ctx.lineTo(72, 118); ctx.quadraticCurveTo(54, 104, 50, 70); ctx.quadraticCurveTo(46, 6, 10, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.arc(0, -6, 12, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, 128, 14, 0, 7); ctx.fill();
  ctx.restore();
}
// the book (closed, cover up): (x, y) centre, w × h
function book(ctx, x, y, w, h, u, t) {
  if (u <= 0) return; const e = expoOut(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - e) * 60); ctx.rotate(-.03 + K.drift(t, .006, 3));
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 12, -h / 2 + 14, w, h, 6); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, '#3a4682'], [1, '#1c2456']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  ctx.fillStyle = GOLD.base; ctx.fillRect(-w / 2, -h / 2, 14, h);
  K.T(ctx, 'FOSSIL', 8, -18, { size: w * .17, serif: true, col: P.cream, align: 'center', spacing: .06 }); K.T(ctx, 'FUTURE', 8, 24, { size: w * .17, serif: true, col: P.cream, align: 'center', spacing: .06 });
  ctx.fillStyle = rgba(GOLD.lit, .7); ctx.fillRect(-w * .2 + 8, 48, w * .4, 2);
  ctx.restore();
}
// a flag on a pole (the climate goals): base (x, y), pole length L, droop 0..1 (tips over, turns ash)
function flag(ctx, x, y, L, t, droop, a = 1) {
  if (a <= 0) return; const q = .75 * sineIO(clamp(droop)), col = mixHex(GOLD.lit, ASH.base, clamp(droop)); ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(q);
  ctx.strokeStyle = P.cream; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -L); ctx.stroke();
  const wv = Math.sin(t * 3.1) * 8 * (1 - droop); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -L); ctx.quadraticCurveTo(60, -L + 6 + wv, 118, -L + 26 + wv * .5); ctx.quadraticCurveTo(60, -L + 40 - wv, 0, -L + 58); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a government building (columns + pediment): (x, y) foot centre, s scale
function govt(ctx, x, y, s, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = STEEL.shade; ctx.fillRect(-180, -26, 360, 26); ctx.fillRect(-160, -44, 320, 18);
  ctx.fillStyle = K.lin(ctx, -150, 0, 150, 0, [[0, STEEL.lit], [1, STEEL.base]]); for (let i = 0; i < 6; i++) ctx.fillRect(-140 + i * 52, -214, 24, 170);
  ctx.fillStyle = STEEL.shade; ctx.fillRect(-170, -232, 340, 20); ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.moveTo(-180, -232); ctx.lineTo(0, -310); ctx.lineTo(180, -232); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export default async function c07(Tm, R) {
  const at = (ph, row, d = .5) => { try { return Tm.G(ph, 0, R[row] - .05); } catch { return R[row] + d; } };
  const MR2 = (() => { try { return Tm.MR(2); } catch { return R['5.01'] - 1.5; } })();

  // ================================================================ S501 THE CAP LOOSENS · THE EU CAP REACHES ZERO LATER THAN PLANNED
  const LIDW = { x: 520, w: 880, y: 402 }, TY = -102, WS = 1.16;   // the cap of 4.11 (world); the world 102 px higher (lid at y 300), × 1.16 about it
  const LIDS = { x: 960 - 440 * WS, w: 880 * WS };                  // the lid on screen
  const X = (yr) => 400 + (yr - 2026) * (1160 / 24), YZ = 700, YT = 330;   // chart: year → x, zero line, the cap's start level
  const P0 = [400, YT], PPLAN = [X(2039), YZ], PNEW = [X(2046), YZ];
  const TAB = [870, 419, 180, 101];                           // the tablet in the middle of the table (S503), = the pull window
  function capChart(ctx, t, o) {                              // the chart in full-frame coordinates (also drawn small on the tablet)
    const { ax = 1, m = 1, sw = 1, lw = 7, a = 1, ghost = 1 } = o; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    if (ax > 0) { ctx.save(); ctx.globalAlpha *= ax; ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = Math.max(2, lw * .3); ctx.beginPath(); ctx.moveTo(400, 290); ctx.lineTo(400, YZ); ctx.lineTo(lerp(400, 1580, sineIO(ax)), YZ); ctx.stroke(); ctx.restore(); }
    if (sw > 0 && ghost > 0) { ctx.save(); ctx.globalAlpha *= sw * ghost; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = Math.max(3, lw * .45); ctx.setLineDash([lw * 1.4, lw * 1.3]); ctx.beginPath(); ctx.moveTo(...P0); ctx.lineTo(...PPLAN); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
    ctx.restore();
  }
  const a503 = R['5.03'] - .3, t4_ = R['5.04'], t5_ = R['5.05'], tCountry_ = at('country', '5.04');
  const cam503 = (t) => Q.chain(t, { z: 1.35, cx: 960, cy: 470 }, [[a503, t4_ - a503, { z: 1.42 }, sineIO], [t4_ - .25, 1.15, { z: 2.1, cx: 800, cy: 470 }, quartIO],
    [tCountry_ - .45, 1.25, { z: 1.7, cx: 960, cy: 470 }, quartIO], [t5_ - .35, 1.5, { z: 1.22, cx: 960, cy: 470 }, quartIO], [t5_ + 1.2, 12, { z: 1.28 }, sineIO]]);
  const S501 = { id: '5.01', pre: (Rr) => Rr['5.01'] - MR2,
    out: { k: 'pull', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .45, fadeTo: .92, radius: 10, win: (t) => { const c = cam503(t); return [960 + (TAB[0] - c.cx) * c.z, 500 + (TAB[1] - c.cy) * c.z, TAB[2] * c.z, TAB[3] * c.z]; } },
    draw(ctx, t, s) {
      const t2 = s.r('5.02');
      const tLim = at('limits', '5.01'), tLoose = at('loosened', '5.01'), tEU = at('European Commission', '5.02'), tCap = at('carbon cap', '5.02');
      const tZero = at('zero', '5.02'), tLater = at('later', '5.02'), tPlan = at('planned', '5.02');
      K.ground(ctx, t, { glow: [960, 360, 1000, .3], stars: 50, seed: 21 });
      const z = 1 + .03 * sineIO(span(t, s.a, s.b)); ctx.save(); K.zoomAt(ctx, z, 960, 420);
      const lo = span(t, tLoose - .5, tLoose + .9), wl = sineIO(span(t, t2 - .35, t2 + .55)), m = sineIO(span(t, tCap - .7, tCap + .45)), sw = sineIO(span(t, tLater - .25, tLater + .8));
      // the world under the cap (the stacks of 4.11); its smoke slips out past the lifted end; at 5.02 it sinks away
      if (wl < 1) { ctx.save(); ctx.translate(960, 300); ctx.scale(WS, WS); ctx.translate(-960, -300); ctx.translate(0, TY + wl * 380); ctx.globalAlpha *= 1 - wl;
        groundBand(ctx, 770);
        ctx.save(); ctx.beginPath(); ctx.rect(-400, LIDW.y + 16 - lo * 26, W + 800, H * 2); ctx.clip(); Q.stacks(ctx, 920, 770, 1.4, t, { smoke: 1 }); ctx.restore();
        for (let i = 0; i < 8; i++) { const ph = (t * .32 + i / 8) % 1, k = lo * Math.sin(Math.PI * ph); if (k <= 0) continue; ctx.fillStyle = rgba(ASH.lit, .34 * k); ctx.beginPath(); ctx.arc(1405 + ph * 110 + 18 * Math.sin(i * 2.1 + t * .8), LIDW.y - 16 - ph * 250, 16 + 38 * ph, 0, 7); ctx.fill(); }
        ctx.restore(); }
      // the EU chart builds under the cap at 5.02
      const ax = span(t, t2 + .45, t2 + 1.2);
      capChart(ctx, t, { ax, sw });
      if (ax > 0) { for (const yr of [2026, 2030, 2035, 2045, 2050]) { const x = X(yr); ctx.save(); ctx.globalAlpha *= ax; ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(x - 1, YZ, 2, 10); ctx.restore();
          caps(ctx, String(yr), x, YZ + 40, span(t, t2 + .7, t2 + 1.3), { size: 20, col: INK.sub, align: 'center', spacing: .08 }); } }
      // the cap: loosened, then it tips over into the chart as the cap line (its end swings on into the 2040s)
      const ly = LIDW.y + TY, tilt = -.06 * lo * lo;
      if (m < 1) { ctx.save(); ctx.globalAlpha *= 1 - clamp(m * 6); Q.lid(ctx, LIDS.x, ly, LIDS.w, 1, t, { loose: lo }); ctx.restore();
        K.halo(ctx, 960, ly, 300, .4 * Math.sin(Math.PI * span(t, tLim - .2, tLim + .6)), GOLD.base, GOLD.core); }
      if (m > 0) { const hw = LIDS.w / 2, cx = LIDS.x + hw, c = Math.cos(tilt), sn = Math.sin(tilt);
        const A0 = [cx - hw * c, ly - hw * sn], B0 = [cx + hw * c, ly + hw * sn], Be = [lerp(PPLAN[0], PNEW[0], sw), YZ];
        const A = [lerp(A0[0], P0[0], m), lerp(A0[1], P0[1], m)], B = [lerp(B0[0], Be[0], m), lerp(B0[1], Be[1], m)];
        ctx.save(); ctx.globalAlpha *= clamp(m * 4); ctx.lineCap = 'round'; ctx.lineWidth = lerp(32, 7, m);
        ctx.strokeStyle = K.lin(ctx, X(2040), 0, X(2045.6), 0, [[0, GOLD.lit], [1, rgba(GOLD.lit, 1 - sw)]]); ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...B); ctx.stroke(); ctx.restore();
        K.halo(ctx, P0[0], P0[1], 60, .35 * m, GOLD.base, GOLD.core); }
      // the planned zero, ≈ 2039: a dot on the axis (stays as the cap swings on)
      const zu = span(t, tZero - .15, tZero + .4);
      if (zu > 0) { ctx.save(); ctx.globalAlpha *= zu; K.halo(ctx, PPLAN[0], YZ, 40, .5, GOLD.base, GOLD.core); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(PPLAN[0], YZ, 8 * back(clamp(zu)), 0, 7); ctx.fill(); ctx.restore();
        caps(ctx, '≈ 2039', PPLAN[0], YZ + 40, zu, { size: 21, col: P.cream, align: 'center', spacing: .08 });
        caps(ctx, 'PLANNED', PPLAN[0] - 6, YZ + 72, span(t, tPlan - .15, tPlan + .4), { size: 18, col: P.cream, align: 'center', spacing: .16 }); }
      // the bracket: the 2040s (no end year)
      const bu = span(t, tLater + .15, tLater + .8);
      if (bu > 0) { const x0 = X(2040) + 8, x1 = lerp(x0, X(2050), sineIO(bu)), y = YZ + 70; ctx.save(); ctx.globalAlpha *= bu; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y - 12); ctx.lineTo(x0, y); ctx.lineTo(x1, y); ctx.lineTo(x1, y - 12); ctx.stroke(); ctx.restore();
        caps(ctx, 'INTO THE 2040s', X(2045), y + 36, bu, { size: 22, col: GOLD.lit, align: 'center', spacing: .16 }); }
      ctx.restore();
      // the EU ring and the chart title
      const eu = span(t, tEU - .2, tEU + .5);
      if (eu > 0) { ctx.save(); ctx.globalAlpha *= eu; ctx.fillStyle = GOLD.lit; for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6 + .3 * (1 - expoOut(eu)); star5(ctx, 1520 + Math.cos(q) * 46, 330 + Math.sin(q) * 46, 8); } ctx.restore();
        caps(ctx, 'EUROPEAN COMMISSION', 1520, 420, eu, { size: 19, col: P.cream, align: 'center', spacing: .16 }); }
      caps(ctx, 'EU CARBON CAP · ALLOWANCES ISSUED', 400, 262, span(t, t2 + .6, t2 + 1.2), { size: 20, col: INK.sub, spacing: .14 });
      lab(ctx, 'LIMITS LOOSENED', 960, 196, env(t, tLoose - .1, t2 + .2), { size: 34, col: P.cream, spacing: .22 });
    } };

  // ================================================================ S503 THOSE ROOMS · COSTS SPEED · THE RACE · ALEX EPSTEIN · HIS WORDS
  const G1 = [800, 470], G2 = [1120, 470], GR = 46, LIM = .55;
  const gAng = (p) => Math.PI * .8 + p * Math.PI * 1.4;
  const Z2 = Tm.quote('Z2'), Z2p = Z2 && Z2.parts && Z2.parts.length === 2 ? Z2.parts : ['… energy is existential for AI.', 'There are AI policies that can actually allow data centers to make electricity cheaper, not more expensive.'];
  const ZW1 = quoteWordsI(Tm, Z2p[0], '5.06', R['5.06']);
  const ZW2 = quoteWordsI(Tm, Z2p[1], '5.07', R['5.07'], Z2p[1].split(' ').findIndex((w) => /^cheaper/i.test(w)));
  const S503 = { id: '5.03', pre: .3,
    out: { k: 'fn', lead: .35, dur: 1.3, fn: K.panFn({ dir: -1, carrier: (ctx, u, t) => { const e = quartIO(u), x = lerp(860, 1700, e), y = lerp(560, 690, e) - 170 * Math.sin(Math.PI * e);
      K.halo(ctx, x, y, 60, .7 * Math.sin(Math.PI * u), GOLD.base, GOLD.core); Q.coin(ctx, x, y, 26, { flat: lerp(1, .36, e) }); } }) },
    draw(ctx, t, s) {
      const t4 = s.r('5.04'), t5 = s.r('5.05'), t6 = s.r('5.06'), t7 = s.r('5.07');
      const tLim = at('limit', '5.04'), tCosts = at('costs', '5.04'), tSpeed = at('speed', '5.04'), tCountry = at('country', '5.04'), tRace = at('race', '5.04'), tChina = at('China', '5.04');
      const tEp = at('Epstein', '5.05'), tBook = at('Fossil Future', '5.05');
      const c = cam503(t);
      const S = (x, y) => [960 + (x - c.cx) * c.z, 500 + (y - c.cy) * c.z];
      ctx.save(); ctx.translate(960, 500); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy);
      Q.meetingRoom(ctx, t, { x: 960, y: 470, w: 1000, h: 240, seed: 6 });
      for (const lx of [660, 960, 1260]) K.halo(ctx, lx, 470, 170, .26 + .04 * Math.sin(t * 1.3 + lx), AMBER.base, AMBER.core);   // warm lamps over the table
      // the tablet with the cap chart (arrived from S501)
      ctx.save(); ctx.fillStyle = '#0c1238'; ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(TAB[0] - 4, TAB[1] - 4, TAB[2] + 8, TAB[3] + 8, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.rect(TAB[0], TAB[1], TAB[2], TAB[3]); ctx.clip(); ctx.translate(TAB[0], TAB[1]); ctx.scale(TAB[2] / W, TAB[3] / H);
      capChart(ctx, t, { lw: 26 }); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = K.lin(ctx, X(2040), 0, X(2045.6), 0, [[0, GOLD.lit], [1, rgba(GOLD.lit, 0)]]); ctx.beginPath(); ctx.moveTo(...P0); ctx.lineTo(...PNEW); ctx.stroke();
      ctx.restore();
      // the two gauges on the table: ours with the gold limit notch (5.04), China's (from COUNTRY)
      const g1 = span(t, t4 - .5, t4 + .3), g2 = span(t, tCountry - .2, tCountry + .5);
      const rise = .08 + (LIM - .08) * quartIO(span(t, tCosts - .1, tSpeed)), hit = t - tSpeed;
      const v1 = hit < 0 ? rise : LIM - .045 * Math.exp(-hit * 6) * Math.abs(Math.sin(hit * 17)) - .004 * (1 + Math.sin(t * 29));
      if (g1 > 0) { Q.speedo(ctx, G1[0], G1[1], GR, v1, g1, t, {});
        const nu = span(t, tLim - .2, tLim + .25); if (nu > 0) { const q = gAng(LIM + .03), k = back(clamp(nu)); ctx.save(); ctx.translate(G1[0] + Math.cos(q) * GR * .86, G1[1] + Math.sin(q) * GR * .86); ctx.rotate(q); ctx.scale(k, k); K.halo(ctx, 0, 0, 22, .5, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } }
      const v2 = .08 + .84 * expoOut(span(t, tRace - .25, tRace + .7)) + .006 * Math.sin(t * 23);
      if (g2 > 0) { Q.speedo(ctx, G2[0], G2[1], GR, v2, g2, t, {}); ctx.save(); ctx.globalAlpha *= g2 * .9; K.mapShape(ctx, 'CHN', [G2[0] - 18, G2[1] + 12, 36, 24], { fill: rgba(STEEL.base, .55), stroke: GOLD.lit, lw: 1.2 }); ctx.restore(); }
      ctx.restore();
      // 5.05 the room dims for the name, the book, the words
      const dim = sineIO(span(t, t5 - .3, t5 + .9)); if (dim > 0) { ctx.fillStyle = rgba('#080c28', .74 * dim); ctx.fillRect(-W, -H, W * 3, H * 3); }
      // labels on the gauges (screen space)
      const off = 1 - span(t, t5 - .4, t5);
      if (g1 > 0) { const q = gAng(LIM + .03), [nx, ny] = S(G1[0] + Math.cos(q) * GR * .86, G1[1] + Math.sin(q) * GR * .86);
        const lu = span(t, tLim - .1, tLim + .4) * off; plate(ctx, nx + 4, ny - 44, 130, 44, lu); caps(ctx, 'LIMIT', nx + 4, ny - 36, lu, { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
        const [gx, gy] = S(G1[0], G1[1] + GR), cu = span(t, tSpeed - .1, tSpeed + .4) * off; plate(ctx, gx, gy + 34, 270, 56, cu); lab(ctx, 'COSTS SPEED', gx, gy + 44, cu, { size: 26, col: P.cream }); }
      if (g2 > 0) { const [gx, gy] = S(G2[0], G2[1] + GR), cu = span(t, tChina - .15, tChina + .35) * off; plate(ctx, gx, gy + 34, 170, 56, cu); lab(ctx, 'CHINA', gx, gy + 44, cu, { size: 26, col: P.cream }); }
      const ru = span(t, tRace - .15, tRace + .35) * off; if (ru > 0) { plate(ctx, 960, 214, 300, 62, ru); lab(ctx, 'THE RACE', 960, 226, ru, { size: 28, col: GOLD.lit, spacing: .3 }); }
      // ALEX EPSTEIN and his book; then his words
      const nm = env(t, tEp - .35, t6 - .05, .5, .45);
      K.nameC(ctx, 'Alex Epstein', 'AUTHOR', 960, 380, nm);
      book(ctx, 960, 610, 150, 200, span(t, tBook - .35, tBook + .4) * (1 - span(t, t6 - .4, t6)), t);
      const q1 = span(t, t6 - .3, t6 + .2), q2 = span(t, t7 - .3, t7 + .2);
      if (q1 > 0) K.quoteCard(ctx, t, { x: 330, y: 300, w: 1260, size: 62, words: ZW1, u: q1 });
      if (q2 > 0) K.quoteCard(ctx, t, { x: 330, y: 452, w: 1260, size: 50, words: ZW2, u: q2, who: 'ALEX EPSTEIN · JUL 2026' });
    } };

  // ================================================================ S508 THE BET · CHEAPER ✓ FASTER ✓ · NOT A DIRECTION · THE LIMIT WORKS
  const AIF = [400, 580, 540, 190], LMF = [980, 580, 540, 190], PILE = [1590, 768], ONAI = [830, 712], COIN11 = [1440, 400];
  const S508 = { id: '5.08', pre: .35,
    out: { k: 'fn', lead: .35, dur: 1.3, fn: K.panFn({ dir: -1, carrier: (ctx, u, t) => { const e = quartIO(u); K.halo(ctx, lerp(COIN11[0], 300, e), lerp(COIN11[1], 420, e), 70, .8 * Math.sin(Math.PI * u), GOLD.base, GOLD.core); } }) },
    draw(ctx, t, s) {
      const t9 = s.r('5.09'), t10 = s.r('5.10'), t11 = s.r('5.11');
      const tTech = at('tech', '5.08'), tGoals = at('climate goals', '5.08'), tLost = at('lost anyway', '5.08'), tBet = at('bet', '5.08'), tInst = at('instead', '5.08');
      const tCh = at('Cheaper', '5.09'), tFa = at('faster', '5.09'), tTrue = at('true', '5.09'), tDir = at('direction', '5.10');
      const tLim = at('limit', '5.11'), tWorks = at('works', '5.11'), tPays = at('pays', '5.11'), tNot = at('not', '5.11');
      K.ground(ctx, t, { glow: [960, 620, 1000, .3], stars: 50, seed: 23 });
      const z = 1.0 + .03 * sineIO(span(t, s.a, s.b)); ctx.save(); K.zoomAt(ctx, z, 960, 600);
      const mo = 1 - sineIO(span(t, t11 - .45, t11 + .45));
      // the mat: A.I. | LIMITS
      if (mo > 0) { ctx.save(); ctx.globalAlpha *= mo;
        ctx.fillStyle = rgba(NIGHT.a, .92); ctx.strokeStyle = rgba(GOLD.lit, .45); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(380, 560, 1160, 230, 22); ctx.fill(); ctx.stroke();
        const lDim = 1 - .62 * span(t, tInst - .1, tInst + .5);
        for (const [f, col] of [[AIF, CYAN.body], [LMF, GOLD.lit]]) { ctx.save(); if (f === LMF) ctx.globalAlpha *= lDim; ctx.strokeStyle = rgba(col, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(f[0], f[1], f[2], f[3], 14); ctx.stroke(); ctx.restore(); }
        K.machine(ctx, 520, 675, 34, t, { a: 1 }); caps(ctx, 'A.I.', 590, 688, 1, { size: 34, col: CYAN.body, spacing: .2 });
        ctx.save(); ctx.globalAlpha *= lDim; Q.lid(ctx, 1015, 668, 170, 1, t, {}); caps(ctx, 'LIMITS', 1225, 688, 1, { size: 34, col: GOLD.lit, spacing: .2 }); ctx.restore();
        ctx.restore(); }
      // the stake: a pile by the mat (SOME IN TECH), then six coins slide onto A.I.
      const pu = span(t, tTech - .3, tTech + .4), N = 6, moved = (i) => span(t, tBet + i * .09, tBet + .55 + i * .09);
      let onAI = 0; for (let i = 0; i < N; i++) if (moved(i) >= 1) onAI++;
      if (pu > 0 && mo > 0) { ctx.save(); ctx.globalAlpha *= mo; Q.coinStack(ctx, PILE[0], PILE[1], 26, (N + 2 - onAI) * clamp(pu * 1.5), { a: clamp(pu * 2) });
        ctx.save(); ctx.globalAlpha *= clamp(pu * 2); for (let i = 0; i < 3; i++) K.person(ctx, 1680 + i * 54, 786, 120 - i * 6, { pose: 'stand', dir: -1, light: 1, look: .2 + .05 * Math.sin(t * .8 + i) }); ctx.restore();
        for (let i = 0; i < N; i++) { const k = moved(i); if (k <= 0 || k >= 1) continue; const e = sineIO(k), x = lerp(PILE[0], ONAI[0], e), y = lerp(PILE[1] - (N + 1 - i) * 8, ONAI[1] - i * 8, e) - 120 * Math.sin(Math.PI * e); Q.coin(ctx, x, y, 26, { flat: .5 }); }
        if (onAI > 0) Q.coinStack(ctx, ONAI[0], ONAI[1], 26, onAI);
        ctx.restore(); }
      // the climate goals: a flag that droops: LOST ANYWAY?
      const fa = span(t, s.a, s.a + .6) * (1 - span(t, t9 - .3, t9 + .2)), dr = span(t, tLost - .2, tLost + .7);
      flag(ctx, 940, 440, 220, t, dr, fa);
      caps(ctx, 'CLIMATE GOALS', 960, 494, span(t, tGoals - .15, tGoals + .35) * fa, { size: 22, col: P.cream, align: 'center', spacing: .2 });
      lab(ctx, 'LOST ANYWAY?', 1250, 330, span(t, tLost - .1, tLost + .4) * fa, { size: 28, col: P.cream });
      // 5.09 CHEAPER ✓ FASTER ✓ over the A.I. field
      const cu = (tt) => span(t, tt - .1, tt + .45) * mo;
      for (const [txt, x, tt] of [['CHEAPER', 520, tCh], ['FASTER', 800, tFa]]) { const k = cu(tt); if (k <= 0) continue; Q.tick(ctx, x - 30, 470, 34, k, {}); caps(ctx, txt, x + 4, 482, k, { size: 26, col: P.cream, spacing: .2 });
        K.halo(ctx, x - 30, 470, 50, .5 * Math.sin(Math.PI * span(t, tTrue - .1, tTrue + .5)), GOLD.base, GOLD.core); }
      // 5.10 the gold needle spins over them and settles nowhere
      const nd = span(t, t10 - .35, t10 + .3) * mo;
      if (nd > 0) { const th = t * 3.2 + 1.6 * Math.sin(t * 1.9) + .8 * Math.sin(t * 3.7); needle(ctx, 960, 270, 150, th, { a: nd, glow: .8 });
        ctx.save(); ctx.globalAlpha *= nd; ctx.strokeStyle = rgba(GOLD.lit, .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(960, 270, 176, 0, 7); ctx.stroke(); ctx.restore();
        lab(ctx, 'NOT A DIRECTION', 1330, 284, span(t, tDir - .1, tDir + .4) * mo, { size: 28, col: P.cream }); }
      // 5.11 the cap lands on the stacks and holds; the coin is tossed: it pays off, or not
      const w11 = sineIO(span(t, t11 - .3, t11 + .5));
      if (w11 > 0) { ctx.save(); ctx.globalAlpha *= w11;
        groundBand(ctx, 800, {});
        const lu = span(t, tLim - .35, tLim + .3), lidY = 552;
        ctx.save(); if (lu > 0) { ctx.beginPath(); ctx.rect(-400, lidY - 120 * (1 - expoOut(lu)) + 16, W + 800, H); ctx.clip(); } ctx.translate(0, (1 - expoOut(w11)) * 70); Q.stacks(ctx, 760, 800, .9, t, { smoke: 1 }); ctx.restore();
        Q.lid(ctx, 420, lidY, 700, lu, t, {});
        const wk = span(t, tWorks - .1, tWorks + .5), wk2 = span(t, tNot + .1, tNot + .6);
        Q.tick(ctx, 520, 462, 36, wk, {}); caps(ctx, 'THE LIMIT WORKS', 560, 474, wk, { size: 28, col: GOLD.lit, spacing: .2 });
        K.halo(ctx, 770, lidY, 380, .35 * Math.sin(Math.PI * wk2), GOLD.base, GOLD.core);
        ctx.restore(); }
      // the coin: from the A.I. stack up into a toss that keeps turning (both faces)
      const tc = span(t, t11 - .2, t11 + .9);
      if (tc > 0) { const e = expoOut(tc), x = lerp(ONAI[0], COIN11[0], e), y = lerp(ONAI[1] - 50, COIN11[1], e) - 160 * Math.sin(Math.PI * e) + 10 * Math.sin(t * 2.4), fl = Math.cos(t * 7.5);
        K.halo(ctx, x, y, 90, .4, GOLD.base, GOLD.core); Q.coin(ctx, x, y, 44, { flat: Math.max(.08, Math.abs(fl)) });
        caps(ctx, 'BET PAYS OFF', COIN11[0], 540, span(t, tPays - .15, tPays + .35), { size: 24, col: P.cream, align: 'center', spacing: .2 });
        caps(ctx, 'OR NOT', COIN11[0], 584, span(t, tNot - .1, tNot + .35), { size: 24, col: INK.sub, align: 'center', spacing: .2 }); }
      ctx.restore();
    } };

  // ================================================================ S512 RICHARD TOL · THE STUDY · NET POLLUTING · COMPLEMENTARY · PARTNER
  const SP = [520, 520, 380, 500];
  const TQ1 = 'AI development is net polluting.', TQ2 = '… mitigation is complementary to AI development.';
  const TW1 = quoteWordsI(Tm, TQ1, '5.13', R['5.13'] + 3.2), TW2 = quoteWordsI(Tm, TQ2, '5.14', R['5.14']);
  const S512 = { id: '5.12', pre: .3,
    out: { k: 'fn', lead: .35, dur: 1.3, fn: K.panFn({ dir: -1, carrier: (ctx, u, t) => { const e = quartIO(u); K.halo(ctx, lerp(1200, 820, e), lerp(700, 640, e), 70, .8 * Math.sin(Math.PI * u), GOLD.base, GOLD.core); } }) },
    draw(ctx, t, s) {
      const t13 = s.r('5.13'), t14 = s.r('5.14'), t15 = s.r('5.15');
      const tEcon = at('economist', '5.12'), tDoubt = at('doubting', '5.12'), tAlarm = at('alarm', '5.12'), tTol = at('Richard Tol', '5.12');
      const tStudy = at('study', '5.13'), tCo = at('co-wrote', '5.13'), tPeer = at('peer-reviewed', '5.13'), tFinds = at('finds', '5.13');
      const tPol = at('climate policy', '5.14'), tComp = at('complementary', '5.14'), tPart = at('partner', '5.15'), tBrake = at('brake', '5.15');
      K.ground(ctx, t, { glow: [900, 480, 1000, .32], stars: 50, seed: 25 });
      // 5.12 the climate alarm: a bell that rings until DOUBTING, then a question mark · ECONOMIST · RICHARD TOL
      const out12 = 1 - sineIO(span(t, t13 - .4, t13 + .4));
      if (out12 > 0) { ctx.save(); ctx.globalAlpha *= out12;
        const bu = span(t, s.a, s.a + .7), ring = t < tDoubt ? 1 : Math.exp(-(t - tDoubt) * 3), BX = 960, BY = 420, BS = 1.45;
        bell(ctx, BX, BY, BS, .2 * ring * Math.sin(t * 15) + .015 * Math.sin(t * 1.1), clamp(bu * 2));
        if (ring > .03) for (const sd of [-1, 1]) { ctx.save(); ctx.globalAlpha *= ring * bu; ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 5; ctx.lineCap = 'round';
          for (let i = 0; i < 2; i++) { const r = 170 + i * 42 + 6 * Math.sin(t * 15 + i); ctx.beginPath(); ctx.arc(BX, BY + 100, r, sd > 0 ? -.45 : Math.PI - .45, sd > 0 ? .45 : Math.PI + .45); ctx.stroke(); } ctx.restore(); }
        const qm = span(t, tDoubt - .1, tDoubt + .35); if (qm > 0) big(ctx, '?', 1210, 600, 170, qm, { align: 'center' });
        caps(ctx, 'CLIMATE ALARM', BX, 740, span(t, tAlarm - .2, tAlarm + .3), { size: 24, col: INK.sub, align: 'center', spacing: .2 });
        const ru = span(t, tEcon - .2, tEcon + .3), nu = span(t, tTol - .3, tTol + .3);
        ctx.fillStyle = rgba(GOLD.lit, .8 * ru); ctx.fillRect(960 - 60 * ru, 140, 120 * ru, 3);
        big(ctx, 'Richard Tol', 960, 232, 88, nu, { align: 'center' });
        caps(ctx, 'ECONOMIST', 960, 286, ru, { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
        ctx.restore(); }
      // 5.13 the study comes up in the middle, gets its stamp, then moves left for its words
      const pu = span(t, t13 - .25, t13 + .6), mk1 = span(t, tFinds - .1, tFinds + .7), mk2 = span(t, tPol - .1, tPol + .7), sl = sineIO(span(t, tFinds - .7, tFinds + .2));
      const px = lerp(960, SP[0], sl), py = SP[1] + (1 - expoOut(pu)) * 160;
      if (pu > 0) {
        Q.paper(ctx, px, py, t, { w: SP[2], h: SP[3], title: 'STUDY', lines: 8, seed: 9, a: clamp(pu * 2), rot: -.02, signLine: false, mark: mk2 > 0 ? [5, mk2] : [2, mk1] });
        if (mk2 > 0) { ctx.save(); ctx.translate(px, py); ctx.rotate(-.02); ctx.fillStyle = rgba(GOLD.base, .4); ctx.fillRect(-SP[2] / 2 + 24, -SP[3] / 2 + 100 + 2 * SP[3] * .055 - 9, SP[2] - 48, 20); ctx.restore(); }
        caps(ctx, 'YE · TOL · WANG', px, py - SP[3] / 2 + 94, span(t, tCo - .2, tCo + .3) * clamp(pu * 2), { size: 17, col: PAPER.ink, align: 'center', spacing: .16 });
        K.gstamp(ctx, 'NOT YET PEER-REVIEWED', px, py + 150, span(t, tPeer - .12, tPeer + .3), { col: STEEL.shade, size: 24, rot: -.07 }); }
      const q1 = span(t, tFinds - .2, tFinds + .3), q2 = span(t, t14 - .25, t14 + .2);
      if (q1 > 0) K.quoteCard(ctx, t, { x: 840, y: 360, w: 930, size: 56, words: TW1, u: q1 });
      if (q2 > 0) K.quoteCard(ctx, t, { x: 840, y: 500, w: 930, size: 46, words: TW2, u: q2 });
      // 5.14 the pieces click: A.I. + CLIMATE POLICY · 5.15 PARTNER ✓ · BRAKE struck
      const pz = span(t, tPol - .3, tPol + .3), jn = sineIO(span(t, tComp - .2, tComp + .6)), PY = 680, PS = 110, JX = 1180, PW = PS * 1.2;
      if (pz > 0) { const xl = lerp(JX - PW / 2 - 170, JX - PW / 2, jn), xr = lerp(JX + PW / 2 + 190, JX + PW / 2, jn);
        Q.puzzle(ctx, xl, PY, PS, 'L', { lit: CYAN.core, base: CYAN.body, shade: CYAN.deep }, null, pz); Q.puzzle(ctx, xr, PY, PS, 'R', GOLD, null, pz);
        caps(ctx, 'A.I.', xl - PW / 2 - 22, PY + 9, pz, { size: 24, col: CYAN.body, align: 'right', spacing: .2 }); caps(ctx, 'CLIMATE POLICY', xr + PW / 2 + 22, PY + 9, pz, { size: 24, col: GOLD.lit, spacing: .16 });
        K.halo(ctx, JX, PY, 120, .7 * Math.sin(Math.PI * span(t, tComp + .3, tComp + .9)), GOLD.base, GOLD.core); }
      const pa = span(t, tPart - .1, tPart + .4), br = span(t, tBrake - .1, tBrake + .4);
      if (pa > 0) { Q.tick(ctx, 1000, 788, 30, pa, {}); caps(ctx, 'PARTNER', 1028, 798, pa, { size: 26, col: GOLD.lit, spacing: .22 }); }
      if (br > 0) { caps(ctx, 'BRAKE', 1260, 798, br, { size: 26, col: INK.sub, spacing: .22 }); Q.strike(ctx, 1250, 789, 1378, 789, span(t, tBrake + .1, tBrake + .5), { lw: 5 }); }
    } };

  // ================================================================ S516 THE RULE COSTS · A SHARE EACH · $725 BN · 8 CENTS · POOREST FIFTH
  const GY6 = 750, DCX = 450, STK = [760, GY6], USERS = Array.from({ length: 8 }, (_, i) => 960 + i * 108), PANX = 1700;
  const GOV = [520 - PANX, GY6], NOZ = [1150 - PANX, 630], GRID = [910, 290, 30];
  const S516 = { id: '5.16', pre: .3,
    out: { k: 'fn', lead: .35, dur: 1.4, fn: K.panFn({ dir: -1, carrier: (ctx, u, t) => { const e = quartIO(u); K.halo(ctx, lerp(1300, 1500, e), lerp(760, 640, e), 140, .8 * Math.sin(Math.PI * u), AMBER.base, AMBER.core); } }) },
    draw(ctx, t, s) {
      const t17 = s.r('5.17'), t19 = s.r('5.19');
      const tCosts = at('costs', '5.16'), tMore = at('more expensive', '5.17'), tEvery = at('everyone', '5.17'), tPays = at('pays', '5.17'), tShare = at('share', '5.17');
      const tOther = at('other direction', '5.18'), tGov = at('governments', '5.18'), tSeven = at('seven', '5.18'), tBil = at('billion', '5.18'), tYear = at('year', '5.18'), tCheap = at('cheaper', '5.18');
      const tDol = at('every dollar', '5.19'), tEight = at('eight cents', '5.19'), tPoor = at('poorest', '5.19');
      K.ground(ctx, t, { glow: [960, 520, 1000, .3], stars: 45, seed: 27 });
      // the camera pans the other way at 5.18 (the world slides right): the data-centre side leaves, the fossil side arrives
      const pn = sineIO(span(t, tOther - .5, tOther + 1.0)), wx = PANX * pn, dim19 = sineIO(span(t, t19 - .3, t19 + .5)), f18 = 1 - clamp(dim19 * 2);
      // the camera: the pan arrives wide (the carrier lands on the stack), pushes in on the rule and its bill (5.16), creeps on while the
      // bill grows (5.17), and pulls back at "everyone" to reveal the users who each pay a share; identity again long before the 5.18 pan
      const pin = sineIO(span(t, s.a + .55, s.a + 2.4)), pout = sineIO(span(t, tEvery - .75, tEvery + 1.05)), zk = pin * (1 - pout);
      const cz = Math.exp(Math.log(1.62) * zk) * (1 + .035 * zk * span(t, s.a + 2.4, tEvery)), ccx = lerp(960, 438, zk), ccy = lerp(540, 648, zk);
      const P2 = (x, y) => [(x - ccx) * cz + 960, (y - ccy) * cz + 540];
      ctx.save(); ctx.translate(960, 540); ctx.scale(cz, cz); ctx.translate(-ccx, -ccy);
      ctx.save(); ctx.translate(wx, 0); ctx.globalAlpha *= 1 - .72 * dim19;
      groundBand(ctx, GY6, {});
      // the data centre with its rule · 5.16 the coin stack rises · 5.17 the stack splits: one coin to every user
      ctx.save(); ctx.globalAlpha *= 1 - pn;
      K.dcIcon(ctx, DCX, GY6, 420, t, { a: 1 }); Q.paper(ctx, DCX - 300, GY6 - 82, t, { w: 104, h: 134, title: 'RULE', titleSize: 14, lines: 4, rot: -.12, signLine: false, a: 1 });
      const sk = span(t, tCosts - .5, tCosts + .4), split = (i) => span(t, tPays - .15 + i * .07, tPays + .5 + i * .07);
      let gone = 0; for (let i = 0; i < USERS.length; i++) if (split(i) > 0) gone++;
      Q.coinStack(ctx, STK[0], STK[1], 34, Math.max(0, 12 * expoOut(sk) - gone * 1.5));
      const uu = span(t, tEvery - .3, tEvery + .5);
      USERS.forEach((x, i) => { const k = clamp(uu * 1.6 - i * .08); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; const hand = K.person(ctx, x, GY6, 150 - (i % 3) * 10, { pose: 'hold', dir: i % 2 ? 1 : -1, light: 1, look: .3 + .05 * Math.sin(t * .7 + i), long: i % 3 === 0 });
        if (hand && hand.R) K.halo(ctx, hand.R[0], hand.R[1], 30, .65, CYAN.deep, CYAN.body); ctx.restore();
        const f = split(i), yc = GY6 - 196; if (f > 0 && f < 1) { const e = sineIO(f); Q.coin(ctx, lerp(STK[0], x, e), lerp(STK[1] - 130, yc, e) - 120 * Math.sin(Math.PI * e), 18, { flat: .5 }); }
        if (f >= 1) Q.coin(ctx, x, yc + 3 * Math.sin(t * 2 + i), 18, { flat: .5 }); });
      ctx.restore();
      // 5.18 the other direction: governments pour coins into a fuel nozzle
      if (pn > 0) { govt(ctx, GOV[0], GOV[1], 1.05, 1); Q.nozzle(ctx, NOZ[0], NOZ[1], 1.55, { a: 1 });
        const dr = (t * .9) % 1; ctx.fillStyle = rgba('#0b0c1c', .9 * (1 - dr)); ctx.beginPath(); ctx.arc(NOZ[0] - 6, NOZ[1] + 18 + dr * 70, 7, 0, 7); ctx.fill();
        const st = span(t, tSeven - .4, tSeven + .2); if (st > 0) for (let i = 0; i < 12; i++) { const ph = (t * .55 + i / 12) % 1, a0 = [GOV[0] + 40, GOV[1] - 345], a1 = [NOZ[0] + 175, NOZ[1] - 75];
          const x = lerp(a0[0], a1[0], ph), y = lerp(a0[1], a1[1], ph) - 120 * Math.sin(Math.PI * ph); Q.coin(ctx, x, y, 15, { flat: .6, a: st * (1 - dim19) * Math.min(1, ph * 8, (1 - ph) * 8) }); } }
      ctx.restore();
      // labels of the data-centre side (screen space at their camera-mapped anchors; they leave with the pan) · the MORE EXPENSIVE arrow
      // is an object beside the data centre and scales with the camera
      const lo = 1 - pn, mo = span(t, tMore - .15, tMore + .35) * lo * (1 - span(t, tShare - .4, tShare)), ly = 440 + 60 * zk;
      if (mo > 0) { ctx.save(); ctx.globalAlpha *= mo; ctx.fillStyle = GOLD.lit; const ay = 520 - 30 * expoOut(mo); ctx.beginPath(); ctx.moveTo(DCX + 236, ay); ctx.lineTo(DCX + 214, ay + 30); ctx.lineTo(DCX + 258, ay + 30); ctx.closePath(); ctx.fill(); ctx.restore(); }
      ctx.restore();
      const [rx, ry] = P2(600, ly), [mx, my] = P2(DCX, ly);
      lab(ctx, 'THE RULE COSTS', rx + wx, ry, env(t, tCosts - .1, t17 + .2) * lo, { size: 32, col: P.cream });
      if (mo > 0) lab(ctx, 'MORE EXPENSIVE', mx + wx, my, mo, { size: 28, col: P.cream });
      lab(ctx, 'A SHARE FOR EVERY USER', 1340 + wx, 440, span(t, tShare - .15, tShare + .35) * lo, { size: 28, col: P.cream });
      if (pn > 0) { caps(ctx, 'GOVERNMENTS', GOV[0] + wx, GY6 + 46, span(t, tGov - .15, tGov + .35) * f18, { size: 22, col: INK.sub, align: 'center', spacing: .2 });
        const cu = span(t, tSeven - .2, tBil + .3); if (cu > 0 && f18 > 0) { ctx.save(); ctx.globalAlpha *= f18; Q.count(ctx, 725, 1040, 236, 112, cu, { pre: '$', suf: ' BN' }); ctx.restore(); }
        caps(ctx, 'A YEAR · FOSSIL FUEL SUBSIDIES', 1040, 300, span(t, tYear - .15, tYear + .35) * f18, { size: 22, col: P.cream, align: 'center', spacing: .18 });
        const ch = span(t, tCheap - .2, tCheap + .3) * f18; if (ch > 0) { const x = NOZ[0] + wx + 300, y = NOZ[1] - 150; caps(ctx, 'CHEAPER FUEL', x, y, ch, { size: 22, col: STEEL.lit, align: 'center', spacing: .2 });
          ctx.save(); ctx.globalAlpha *= ch; ctx.fillStyle = STEEL.lit; const yy = y + 16 + 14 * expoOut(ch); ctx.beginPath(); ctx.moveTo(x, yy + 22); ctx.lineTo(x - 14, yy); ctx.lineTo(x + 14, yy); ctx.closePath(); ctx.fill(); ctx.restore(); } }
      // 5.19 one dollar as 100 cents: 8 lit; they go to the poorest of five
      if (dim19 > 0) { const du = span(t, tDol - .3, tDol + .5), lit = Math.round(8 * span(t, tEight - .1, tEight + .5)), fly = sineIO(span(t, tPoor - .2, tPoor + .6));
        ctx.save(); ctx.globalAlpha *= dim19; Q.dollar100(ctx, GRID[0], GRID[1], GRID[2], fly > 0 ? 0 : lit, du, t); ctx.restore();
        big(ctx, '8¢', 1440, 450, 120, span(t, tEight - .1, tEight + .4), { align: 'center', warm: .9 });
        caps(ctx, 'OF EVERY DOLLAR', 1440, 508, span(t, tEight, tEight + .5), { size: 22, col: P.cream, align: 'center', spacing: .18 });
        const pp = span(t, tPoor - .5, tPoor + .1), PX = (i) => 820 + i * 120;
        for (let i = 0; i < 5; i++) { const k = clamp(pp * 1.6 - i * .1); if (k <= 0) continue; ctx.save(); ctx.globalAlpha *= k; if (i === 4) K.halo(ctx, PX(i), 740, 80, .55 * fly, AMBER.base, AMBER.core); K.person(ctx, PX(i), 810, 124, { pose: 'stand', dir: i % 2 ? 1 : -1, light: 1, look: .2, long: i === 2 }); ctx.restore(); }
        if (fly > 0) for (let i = 0; i < 8; i++) { const sx = GRID[0] + (i % 10) * GRID[2] + GRID[2] / 2, sy = GRID[1] + GRID[2] / 2, e = sineIO(clamp(fly * 1.3 - i * .04)); const x = lerp(sx, PX(4) + (i - 3.5) * 10, e), y = lerp(sy, 700 + Math.abs(i - 3.5) * 4, e) - 80 * Math.sin(Math.PI * e);
          ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); K.halo(ctx, x, y, 26, .35, GOLD.base, GOLD.core); }
        caps(ctx, 'POOREST FIFTH', PX(4), 646, span(t, tPoor + .2, tPoor + .7), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 }); }
    } };

  // ================================================================ S520 DAWN: A MAN CARRIES A SOLAR PANEL TO HIS WELL
  const HZ = 610, PUMP = [1230, 640];
  const S520 = { id: '5.20', pre: .35,
    draw(ctx, t, s) {
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, HZ, [[0, '#0d1440'], [.55, '#33306e'], [.85, '#7a4a6a'], [1, '#d8925a']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      K.stars(ctx, 41, 40, t, [0, 0, W, 260], .4);
      const sunY = HZ + 30 - 70 * sineIO(span(t, s.a, s.b + 2)); ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, HZ + H); ctx.clip(); Q.sun(ctx, 1520, sunY, 46, t, { a: .95 }); ctx.restore();
      // the fields in perspective: bands to the horizon, a path to the well
      const bands = [[HZ, 640, LEAF.deep], [640, 690, '#2a4a33'], [690, 770, LEAF.deep], [770, 880, '#2a4a33'], [880, 1080, '#1b3326']];
      for (const [y0, y1, col] of bands) { ctx.fillStyle = col; ctx.fillRect(-W, y0, W * 3, y1 - y0); }
      ctx.fillStyle = K.lin(ctx, 0, HZ, 0, HZ + 6, [[0, rgba('#f2c38a', .7)], [1, rgba('#f2c38a', 0)]]); ctx.fillRect(-W, HZ, W * 3, 6);
      ctx.fillStyle = K.lin(ctx, 0, HZ, 0, H, [[0, rgba(DRY.base, .85)], [1, rgba(DRY.shade, .9)]]); ctx.beginPath(); ctx.moveTo(PUMP[0] - 30, PUMP[1]); ctx.lineTo(PUMP[0] + 10, PUMP[1]); ctx.lineTo(760, H); ctx.lineTo(380, H); ctx.closePath(); ctx.fill();
      Q.pumpHouse(ctx, PUMP[0], PUMP[1], .8, t, { run: 0 });
      // the man: walks up the path toward the well, the panel on his head catching the first light
      const k = span(t, s.a, s.b + 1.2), x = lerp(640, 900, k), y = lerp(960, 800, k), h = lerp(250, 205, k);
      const hands = K.person(ctx, x, y, h, { walk: t * 4.2, view: 'side', dir: 1, light: 1, armR: [2.95, 3.1], armL: [-2.95, -3.1], look: .1 });
      const hx = hands && hands.R ? (hands.R[0] + hands.L[0]) / 2 : x, hy = hands && hands.R ? Math.min(hands.R[1], hands.L[1]) : y - h;
      ctx.save(); ctx.translate(hx + 6, hy - 6); ctx.rotate(-.05 + .02 * Math.sin(t * 4.2)); const pw = h * .9, ph = h * .3;
      ctx.fillStyle = K.lin(ctx, 0, -ph, 0, 0, [[0, '#4d74d6'], [1, '#1f3a8a']]); ctx.beginPath(); ctx.roundRect(-pw / 2, -ph, pw, ph, 3); ctx.fill();
      ctx.strokeStyle = rgba('#a9c4ff', .5); ctx.lineWidth = 1.2; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-pw / 2 + pw * i / 6, -ph); ctx.lineTo(-pw / 2 + pw * i / 6, 0); ctx.stroke(); }
      ctx.fillStyle = rgba('#ffe2a8', .5 + .2 * Math.sin(t * 1.3)); ctx.fillRect(-pw / 2, -ph, pw, 3); ctx.restore();
      K.halo(ctx, hx + pw * .3, hy - ph, 80, .35, AMBER.base, AMBER.core);
    },
    out: { k: 'pull', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .45, fadeTo: .92, radius: 46, win: (t, h) => win601At(t, h.R) } };

  return [S501, S503, S508, S512, S516, S520];
}
