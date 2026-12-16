// Film 99 · c03 "OWNING ≠ BEING PAID" → THE KNOT → THE TAKE (1.15–2.07, B1). Five shots:
// S1 '1.15' OWNING ≠ BEING PAID (1.15–1.22, one world, one camera): the slice (owning a piece) ≠ the envelope (being paid from it); the camera
//    moves down the pipe to the paychecks the envelope runs on (1.16); 9 gold coins rise from the slips, 1 steel coin from the side: 91 % FROM
//    PAYROLL TAXES (1.17); beside it the trust-fund tank drains along 2026 → 2032: EMPTY ≈ 2032 · PROJECTION (1.18); the envelope loses its right
//    fifth in steel: 78 % PAYABLE (1.19); the camera glides down to the world: 80+ 174 MILLION vs BABIES 130 MILLION (1.20); Laura Carstensen
//    (1.21); her question and an empty 16:9 frame (1.22).                       carrier: openSoft — the clip opens out of the empty frame →
// C3 Carstensen (original footage, scenes/clips99.mjs)                          carrier: PULL — the clip shrinks into the knot (KNOT) →
// S3 '1.23' THE KNOT (1.23–1.26): two lines grow in and cross: gold from the slice to the machines, cream from the envelope to the paychecks;
//    on "knot" the loop pulls tight (the wow of c03); a pulse runs the gold line back to the slice (1.24), the cream line back to the envelope
//    while the paychecks by the machines flicker out (1.25); the envelope travels into the knot and hangs there: the question (1.26).
//                                                     carrier: CUT at MR1 — the envelope hangs at KNOT, same place, same width (300) →
// S4 '2.01' THE TAKE (2.01–2.06): the envelope opens, three blank cards rise on gold threads and fill on their words (NOT ONLY WAGES · A FIXED,
//    PROTECTED SHARE · CARE: WELL-PAID HUMAN TIME), merge into one certificate (CO-OWNERSHIP); the vault of the pension fund rises, takes it in,
//    closes: FIXED · PROTECTED · FOR EVERYONE.               carrier: IRIS out of the closed vault door →
// S5 '2.07' NOT ALONE: you walk with your grown-up child, who carries a stack of crates; the helper walks beside and takes the top crate (it
//    slides across, the helper never touches a person).      carrier: REVEAL out of the helper's crate → c04 (2.08)
import * as K from '../lib/f99_kit.mjs';
import { sayLine, camApply, camPt, camKeys, onCam, pipe, alongPath, tank, glyphGrid, takeCard, goldSliceSimple } from '../lib/f99_b1.mjs';
import { clipShot } from './clips99.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, drift, GOLD, CYAN, STEEL, INK, PAPER, NIGHT, T, halo } = K;

// S1 world: the slice and the envelope side by side, the paychecks one level down, the world of the old one level further down
const SLC = { x: 300, y: 600, r: 300, a0: -1.25, a1: -.3 };
const ENV = { x: 1360, y: 450, w: 440 };
const SLIPS = [1000, 1180, 1360, 1540, 1720].map((x) => [x, 940]);
const TANK = [700, 300, 150, 300];
const QF = [1010, 318, 760];                                     // the empty 16:9 frame of the question (screen), the clip opens out of it
// openSoft: clips99's openFn with a sine ease (its quart peak made the clip burst open: smooth.py LURCH 34) — the clip opens out of the frame
function openSoft([x, y, w]) { const h = w * 9 / 16;
  return (ctx, u, dA, dB) => { const e = sineIO(clamp(u)), rx = lerp(x, 0, e), ry = lerp(y, 0, e), rw = lerp(w, W, e), rh = lerp(h, H, e);
    dA(ctx); ctx.save(); ctx.fillStyle = rgba(P.night0, .45 * Math.sin(Math.PI * clamp(u))); ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = clamp(u * 4); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 10 * (1 - e)); ctx.clip(); ctx.transform(rw / W, 0, 0, rh / H, rx, ry); dB(ctx); ctx.restore();
    if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .85 * (1 - e)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 10 * (1 - e)); ctx.stroke(); ctx.restore(); } }; }
// S3: the knot
const KN = K.KNOT, KSL = { x: 250, y: 430, r: 230 }, KENV = [330, 672, 250], MACH = [[1560, 770], [1730, 770]], KSLIPS = [[1560, 300, -.06], [1700, 330, .05], [1625, 392, -.02]];

export default async function c03(Tm, R) {
  const r = (id) => R[id], w = (ph, after) => Tm.G(ph, 0, after - .3);
  const t15 = r('1.15'), t16 = r('1.16'), t17 = r('1.17'), t18 = r('1.18'), t19 = r('1.19'), t20 = r('1.20'), t21 = r('1.21'), t22 = r('1.22'), t23 = r('1.23'), t24 = r('1.24'), t25 = r('1.25'), t26 = r('1.26');
  const t201 = r('2.01'), t202 = r('2.02'), t203 = r('2.03'), t204 = r('2.04'), t205 = r('2.05'), t206 = r('2.06'), t207 = r('2.07');
  const C3 = Tm.clip('C3'), MR1 = Tm.MR(1);
  const tOwn = w('owning', t15), tIsnt = w("isn't the", t15), tBeing = w('being paid', t15), tPaid = w('paid from', t15);
  const tMon = w('monthly', t16), tRuns = w('runs on', t16), tPay16 = w('paychecks', t16);
  const tNine = w('nine', t17), tTen = w('ten', t17), tSoc = w('Social Security', t17), tDol = w('dollars', t17), tStr = w('straight', t17);
  const tProj = w('projections', t18), tTrust = w('trust fund', t18), tDry = w('dry', t18), tSix = w('six years', t18);
  const tShr = w('shrink', t19), tFifth = w('fifth', t19);
  const tMore = w('more people', t20), tEighty = w('eighty', t20), tEarth = w('Earth', t20), tBabies = w('babies', t20);
  const tLaura = t21, tFound = w('founded', t21), tCent = w('Center', t21);
  const tQ = w('question', t22), tHow = w('how should', t22), tLonger = w('longer', t22), tWork = w('work and', t22), tRet = w('retirement', t22);
  const tKnot = w('knot', t23), tSav = w('savings', t24), tPiece24 = w('piece', t24), tMach24 = w('machines', t24);
  const tPub = w('public pension', t25), tDep = w('depends', t25), tPay25 = w('paychecks', t25), tRepl = w('replace', t25);
  const tSo = t26, tTake26 = w('take', t26), tMach26 = w('machines', t26), tOld26 = w('old age', t26), tToo26 = w('too', t26);
  const tHere = t201, tStop = w('stop', t202), tOnly = w('only on', t202), tWages = w('wages', t202);
  const tFixed = w('fixed', t203), tProt = w('protected share', t203), tProduce = w('produce', t203);
  const tCare = w('care', t204), tWell = w('well-paid', t204), tHuman = w('human time', t204);
  const tCo = w('co-ownership', t205);
  const tAlr = w('already does', t206), tFix6 = w('fixed', t206), tProt6 = w('protected', t206), tEvery = w('everyone', t206);
  const tChildren = w("children's", t207), tCarry = w('carry', t207), tAlone = w('alone', t207);

  // ================================================================ S1 OWNING ≠ BEING PAID → the paychecks → the numbers → the question
  const cam = camKeys([
    { t: 0, z: 1, cx: 900, cy: 500 },
    { t: t16 + .2, z: 1, cx: 1150, cy: 730, d: 1.8 },               // down the pipe to the paychecks
    { t: t17 + .3, z: .94, cx: 1060, cy: 690, d: 1.6 },              // the coins and the share
    { t: t18 + .2, z: .84, cx: 1120, cy: 645, d: 1.9 },             // the tank and the timeline (pulled back: the slips stay above the subtitle band)
    { t: t20 - .35, z: 1, cx: 960, cy: 1560, d: 2.4 },               // down to the world of the old
    { t: t21 + .2, z: 1.04, cx: 1010, cy: 1540, d: 3.0 },
  ], 1.5);
  const envCut = (t) => sineIO(span(t, tShr - .2, tFifth + .3));   // the fifth slides off
  const drain = (t) => span(t, tDry - .4, tSix + .55);
  const S1 = { id: '1.15', out: { k: 'fn', lead: 1.3, dur: 2.8, fn: openSoft(QF) },
    draw(ctx, t, s) {
      const c = cam(t);
      K.ground(ctx, t, { glow: [960, 470, 1050, .5], col: P.blue0 });
      ctx.save(); camApply(ctx, c);
      const top = 1 - span(t, t20 - .3, t20 + 1.0);                  // the upper world fades as we glide down to the old
      if (top > 0 && onCam(c, 0, 150, 2000, 1100)) {
        ctx.save(); ctx.globalAlpha *= top;
        // the slice (owning a piece) ≠ the envelope (being paid from it)
        const sa = 1 - .75 * span(t, t16 - .3, t16 + .8);
        goldSliceSimple(ctx, SLC.x, SLC.y, SLC.r, SLC.a0, SLC.a1, t, { a: sa, glow: .6 });
        const ne = span(t, tIsnt - .15, tIsnt + .4) * (1 - span(t, t16 - .3, t16 + .4));
        if (ne > 0) { ctx.save(); ctx.globalAlpha *= ne; ctx.strokeStyle = P.cream; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(790, 420); ctx.lineTo(790 + 150 * sineIO(ne), 420); ctx.moveTo(790, 470); ctx.lineTo(790 + 150 * sineIO(ne), 470); ctx.stroke(); const sl = sineIO(span(ne, .4, 1)); ctx.beginPath(); ctx.moveTo(900, 375); ctx.lineTo(lerp(900, 830, sl), lerp(375, 515, sl)); ctx.stroke(); ctx.restore(); }
        caps(ctx, 'OWNING A PIECE', 440, 680, span(t, tOwn - .1, tOwn + .4) * (1 - span(t, t16 - .3, t16 + .2)), { size: 28, col: GOLD.lit, align: 'center', spacing: .24 });
        caps(ctx, 'BEING PAID FROM IT', ENV.x, 680, span(t, tBeing - .1, tBeing + .4) * (1 - span(t, t16 - .3, t16 + .2)), { size: 28, col: P.cream, align: 'center', spacing: .24 });
        // the pipe from the paychecks up into the envelope, and the trust-fund tank beside it (1.18)
        const pu = span(t, t16 + .1, t16 + 1.5), eh = ENV.w * .62;      // the pipe grows down with the camera; the slips land on 'paychecks'
        pipe(ctx, [[ENV.x, ENV.y + eh / 2 - 6], [ENV.x, 860]], t, { u: pu, w: 20, flow: -40 });
        pipe(ctx, [[SLIPS[0][0], 860], [SLIPS[4][0], 860]], t, { u: span(pu, .55, 1), w: 18, flow: 30 });
        SLIPS.forEach(([x, y], i) => { pipe(ctx, [[x, y - 40], [x, 860]], t, { u: span(pu, .68 + i * .05, .9 + i * .025), w: 14 }); K.paySlip(ctx, x, y, 150, t, { a: span(t, tPay16 - .35 + i * .07, tPay16 + .25 + i * .07), rot: (i % 2 ? .03 : -.03) }); });
        caps(ctx, 'YOUR MONTHLY CHECK', 560, 640, span(t, tMon - .1, tMon + .4) * (1 - span(t, t17 - .2, t17 + .3)), { size: 28, col: P.cream, align: 'center', spacing: .24 });
        caps(ctx, 'RUNS ON PAYCHECKS', 560, 690, span(t, tRuns - .1, tRuns + .4) * (1 - span(t, t17 - .2, t17 + .3)), { size: 28, col: GOLD.lit, align: 'center', spacing: .24 });
        // 1.17: nine gold coins rise from the slips through the pipe, one steel coin comes from the side; 91 %
        for (let i = 0; i < 10; i++) { const t0 = tNine - .6 + i * .3, k = span(t, t0, t0 + 1.3); if (k <= 0 || k >= 1) continue; const e = sineIO(k);
          if (i < 9) { const sx = SLIPS[i % 5][0], path = [[sx, 900], [sx, 860], [ENV.x, 860], [ENV.x, ENV.y + 40]], [x, y] = alongPath(path, e); K.coin(ctx, x, y, 17, { a: 1 - span(e, .92, 1) }); }
          else { const x = lerp(1900, ENV.x + 60, e), y = lerp(560, ENV.y + 30, e) - Math.sin(e * Math.PI) * 60; K.coin(ctx, x, y, 17, { steel: true, a: 1 - span(e, .92, 1) }); } }
        const tally = span(t, tNine - .3, tDol + .3) * (1 - span(t, t18 - .3, t18 + .3));
        if (tally > 0) { for (let i = 0; i < 10; i++) { const k = span(t, tNine - .6 + i * .3 + 1.2, tNine - .6 + i * .3 + 1.45); K.coin(ctx, 430 + i * 44, 880, 16, { steel: i === 9, a: tally * (.25 + .75 * k) }); }
          big(ctx, [['91 %', .9]], 430, 800, 150, span(t, tDol - .2, tDol + .3) * (1 - span(t, t18 - .3, t18 + .3)));
          caps(ctx, 'OF SOCIAL SECURITY’S INCOME', 430, 640, span(t, tSoc - .1, tSoc + .4) * (1 - span(t, t18 - .3, t18 + .3)), { size: 22, col: P.cream, spacing: .2 });
          caps(ctx, 'FROM PAYROLL TAXES · 2025', 430, 935, span(t, tStr - .1, tStr + .4) * (1 - span(t, t18 - .3, t18 + .3)), { size: 22, col: GOLD.lit, spacing: .2 }); }
        // 1.18: the trust fund (OASI) drains along 2026 → 2032 (a projection)
        const tk = span(t, tProj - .2, tTrust + .3);
        if (tk > 0) { ctx.save(); ctx.globalAlpha *= clamp(tk * 2); tank(ctx, ...TANK, t, { fill: 1 - drain(t) }); ctx.restore();
          pipe(ctx, [[TANK[0] + TANK[2], TANK[1] + TANK[3] - 40], [ENV.x - ENV.w / 2 + 10, TANK[1] + TANK[3] - 40]], t, { u: span(tk, .3, 1), w: 14, flow: 40 * (1 - drain(t)) });
          caps(ctx, 'RETIREMENT TRUST FUND', TANK[0] + TANK[2] / 2, TANK[1] - 60, tk, { size: 22, col: P.cream, align: 'center', spacing: .2 });
          caps(ctx, '(OASI)', TANK[0] + TANK[2] / 2, TANK[1] - 28, tk, { size: 18, col: INK.sub, align: 'center', spacing: .2 });
          const X = K.timeStrip(ctx, t, { x0: 560, x1: 1640, y: 720, y0: 2026, y1: 2032, every: 1, u: span(t, tProj, tTrust + .3), hi: { a: 2026, b: 2032, u: drain(t), label: '', col: STEEL.lit } });
          caps(ctx, 'EMPTY ≈ 2032 · PROJECTION', (560 + 1640) / 2, 720 - 26, span(drain(t), .82, 1), { size: 24, col: STEEL.lit, align: 'center', spacing: .18 }); }
        // the envelope (Social Security): its right fifth slides off in cold steel (1.19)
        const ec = envCut(t), lab = t > tSoc - .3 ? 'SOCIAL SECURITY' : '', x0 = ENV.x - ENV.w / 2, ew = ENV.w;
        ctx.save(); ctx.beginPath(); ctx.rect(x0 - 40, ENV.y - 260, ew * .78 + 40, 520); ctx.clip(); K.envelope(ctx, ENV.x, ENV.y, ENV.w, t, { label: lab, glow: .3 }); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(x0 + ew * .78, ENV.y - 260, ew * .22 + 60, 520); ctx.clip(); ctx.translate(30 * ec, 120 * expoIn(ec)); ctx.globalAlpha *= 1 - .8 * span(ec, .4, 1); K.envelope(ctx, ENV.x, ENV.y, ENV.w, t, { label: lab });
        if (ec > 0) { ctx.fillStyle = rgba(STEEL.base, .55 * clamp(ec * 3)); ctx.fillRect(x0 + ew * .78, ENV.y - eh / 2, ew * .22, eh); } ctx.restore();
        if (ec > 0) { ctx.save(); ctx.strokeStyle = rgba(STEEL.lit, .9 * clamp(ec * 4)); ctx.lineWidth = 3; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(x0 + ew * .78, ENV.y - eh / 2 - 20); ctx.lineTo(x0 + ew * .78, ENV.y + eh / 2 + 20); ctx.stroke(); ctx.restore(); }
        const pct = span(t, tShr - .2, tShr + .3);
        if (pct > 0) { const v = Math.round(lerp(100, 78, envCut(t))); big(ctx, [[v + ' %', .8]], ENV.x - ENV.w / 2, ENV.y - eh / 2 - 40, 96, pct); const cu = span(t, tShr + .1, tShr + .6);
          caps(ctx, 'OF SCHEDULED BENEFITS', ENV.x - ENV.w / 2, ENV.y - eh / 2 - 172, cu, { size: 22, col: STEEL.lit, spacing: .16 }); caps(ctx, 'PAYABLE AFTER ≈ 2032 · PROJECTION', ENV.x - ENV.w / 2, ENV.y - eh / 2 - 146, cu, { size: 22, col: STEEL.lit, spacing: .16 }); }
        ctx.restore();
      }
      // 1.20 the world of the old: more people over 80 than babies under one (1 figure = 2 million)
      const wo = span(t, t20 - .5, t20 + .8);
      if (wo > 0 && onCam(c, 0, 1100, 2000, 2100)) {
        const dim = 1 - .88 * span(t, t21 - .3, t21 + .6);
        K.worldDots(ctx, t, { x: 160, y: 1290, w: 1600, u: wo, a: .45 * dim });
        ctx.save(); ctx.globalAlpha *= dim;
        const gA = span(t, tMore - .4, tEighty + 1.0), gB = span(t, tBabies - .5, tBabies + 1.0);
        glyphGrid(ctx, t, { x: 330, y: 1380, n: 87, cols: 12, s: 38, gap: 36, u: gA, k: 87, col: GOLD.lit, elder: true });
        glyphGrid(ctx, t, { x: 1150, y: 1380 + 7 * 49.4 - 5 * 38 * .72 * 1.3, n: 65, cols: 12, s: 38 * .72, gap: 36, u: gB, k: 65, col: P.cream });
        caps(ctx, 'PEOPLE OVER 80', 330, 1262, span(t, tMore - .2, tMore + .3), { size: 24, col: GOLD.lit, spacing: .22 });
        big(ctx, [['174 million', .8]], 326, 1330, 64, span(t, tEarth - .2, tEarth + .3));
        caps(ctx, 'BABIES UNDER 1', 1150, 1262, span(t, tBabies - .2, tBabies + .3), { size: 24, col: P.cream, spacing: .22 });
        big(ctx, [['130 million', 0]], 1146, 1330, 64, span(t, tBabies + .2, tBabies + .7));
        caps(ctx, 'WORLD · 2026 · 1 FIGURE = 2 MILLION PEOPLE', 330, 1806, span(t, tBabies, tBabies + .5), { size: 18, col: INK.sub, spacing: .2 });
        ctx.restore();
      }
      ctx.restore();
      // sources (screen)
      K.source(ctx, 'SOCIAL SECURITY TRUSTEES REPORT, 9 JUN 2026', span(t, tDol, tDol + .5) * (1 - span(t, t20 - .4, t20)));
      K.source(ctx, 'UN WORLD POPULATION PROSPECTS 2024 · OWN CALCULATION FOR 2026', span(t, tBabies + .3, tBabies + .8) * (1 - span(t, t21 - .2, t21 + .3)));
      // 1.21–1.22 (screen): Laura Carstensen, her question, the empty frame the clip opens out of
      const nc = span(t, tLaura - .15, tLaura + .6) * (1 - span(t, tQ - .4, tQ + .1));
      if (nc > 0) K.nameCard(ctx, 'Laura Carstensen', 'FOUNDING DIRECTOR, STANFORD CENTER ON LONGEVITY', 150, 430, nc, { size: 82, sub: 22 });
      const fr = span(t, tCent - .4, tCent + .8);
      if (fr > 0) { const [fx, fy, fw] = QF, fh = fw * 9 / 16; ctx.save(); ctx.fillStyle = rgba(P.night0, .45 * fr); ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 10); ctx.fill();
        ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2.5; ctx.setLineDash([2 * (fw + fh) * sineIO(fr), 9999]); ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 10); ctx.stroke(); ctx.restore();
        caps(ctx, 'ORIGINAL FOOTAGE', fx + 28, fy + 48, span(fr, .5, 1), { size: 18, col: GOLD.lit, spacing: .2 }); }
      const qu = span(t, tHow - .2, tHow + .5);
      if (qu > 0) { caps(ctx, 'HER QUESTION', 150, 330, span(t, tQ - .1, tQ + .4), { size: 22, col: GOLD.lit, spacing: .3 });
        sayLine(ctx, t, [['How', tHow], ['should', w('should', t22)], ['longer', tLonger, .95], ['lives', w('lives', t22)]], 150, 430, 70);
        sayLine(ctx, t, [['change', w('change', t22)], ['work', tWork], ['and', w('and retirement', t22)]], 150, 520, 70);
        sayLine(ctx, t, [['retirement?', tRet]], 150, 610, 70); }
    } };

  // ================================================================ C3 (original footage) → pulls back into the knot
  const SC3 = clipShot(Tm, R, 'C3', '1.23', { into: [400, 205, 1120], tail: 1.1 });   // lead: a wider rect + a longer tail (the pull-out lurched)

  // ================================================================ S3 THE KNOT (1.23–1.26)
  const grow = (t) => sineIO(span(t, C3.end - .2, C3.end + 1.1));        // the lines grow in while the clip shrinks into the knot
  const tight = (t) => quartIO(span(t, tKnot - .35, tKnot + .35));
  const push = (t) => 1 + .12 * sineIO(span(t, tKnot - .4, tKnot + .9)) * (1 - sineIO(span(t, tSav - .3, tSav + 1.2)));
  const travel = (t) => sineIO(span(t, tSo - .1, tTake26 + .9));           // the envelope moves into the knot
  // the two lines: point lists through the knot (a loop round it), drawn in from both ends
  const loopR = (t) => lerp(90, 34, tight(t));
  const lineG = (t) => { const lr = loopR(t), out = []; const a = [KSL.x + 110, KSL.y - 95], b = [MACH[0][0] - 60, MACH[0][1] - 110];
    for (let i = 0; i <= 20; i++) { const u = i / 20; out.push([lerp(a[0], KN.x - lr, u), lerp(a[1], KN.y - 10, u) + Math.sin(u * Math.PI) * -30]); }
    for (let i = 1; i <= 24; i++) { const q = Math.PI + i / 24 * Math.PI * 2; out.push([KN.x + Math.cos(q) * lr, KN.y - 10 + Math.sin(q) * lr * .8]); }
    for (let i = 1; i <= 20; i++) { const u = i / 20; out.push([lerp(KN.x - lr, b[0], u), lerp(KN.y - 10, b[1], u) + Math.sin(u * Math.PI) * 40]); } return out; };
  const lineC = (t) => { const lr = loopR(t) * .8, out = []; const a = [KENV[0] + KENV[2] / 2 + 10, KENV[1] - 10], b = [KSLIPS[0][0] - 80, KSLIPS[0][1] + 20];
    for (let i = 0; i <= 20; i++) { const u = i / 20; out.push([lerp(a[0], KN.x + lr, u), lerp(a[1], KN.y + 10, u) + Math.sin(u * Math.PI) * 40]); }
    for (let i = 1; i <= 24; i++) { const q = -i / 24 * Math.PI * 2; out.push([KN.x + Math.cos(q) * lr, KN.y + 10 + Math.sin(q) * lr * .9]); }
    for (let i = 1; i <= 20; i++) { const u = i / 20; out.push([lerp(KN.x + lr, b[0], u), lerp(KN.y + 10, b[1], u) + Math.sin(u * Math.PI) * -40]); } return out; };
  const strokeLine = (ctx, pts, col, wdt, u0, u1) => { const n = pts.length - 1, i0 = Math.floor(n * u0), i1 = Math.ceil(n * u1); if (i1 <= i0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = i0; i <= i1; i++) (i === i0 ? ctx.moveTo(...pts[i]) : ctx.lineTo(...pts[i])); ctx.stroke(); ctx.restore(); };
  const envAt = (t) => { const e = travel(t); return [lerp(KENV[0], KN.x, e), lerp(KENV[1], KN.y, e) - Math.sin(e * Math.PI) * 70, lerp(KENV[2], 300, e)]; };
  const S3 = { id: '1.23', out: { k: 'cut' },
    draw(ctx, t, s) {
      const z = push(t);
      K.ground(ctx, t, { glow: [960, 500, 1000, .5 + .15 * tight(t) * (1 - span(t, tSo, tToo26))], col: P.blue0 });
      ctx.save(); K.zoomAt(ctx, z, KN.x, KN.y);
      const g = grow(t), dimQ = 1 - .55 * span(t, tSo + .2, tTake26 + .6);
      // the four ends
      ctx.save(); ctx.globalAlpha *= dimQ;
      goldSliceSimple(ctx, KSL.x, KSL.y, KSL.r, -1.25, -.3, t, { glow: .5 + .6 * span(t, tSav - .2, tSav + .4) * (1 - span(t, tPub - .3, tPub + .3)) });
      MACH.forEach(([x, y], i) => K.helper(ctx, x, y, 170, t, { carry: 'crate', dir: -1, a: 1 }));
      const fl = span(t, tPay25 - .2, tRepl + .5);
      KSLIPS.forEach(([x, y, rt], i) => { const fo = clamp(fl * 3 - i), flick = fo > 0 && fo < 1 ? .5 + .5 * Math.sin(t * 40 + i) : 1; K.paySlip(ctx, x, y, 140, t, { rot: rt, a: (1 - fo) * flick }); if (fo > 0) K.paySlip(ctx, x, y, 140, t, { ghost: true, rot: rt, a: fo }); });
      ctx.restore();
      // the lines
      const G = lineG(t), C = lineC(t);
      strokeLine(ctx, G, rgba(GOLD.lit, .9 * dimQ), 6, 0, g * .5); strokeLine(ctx, G, rgba(GOLD.lit, .9 * dimQ), 6, 1 - g * .5, 1);
      strokeLine(ctx, C, rgba(P.cream, .85 * dimQ), 5, 0, g * .5); strokeLine(ctx, C, rgba(P.cream, .85 * dimQ), 5, 1 - g * .5, 1);
      if (g >= 1) { strokeLine(ctx, G, rgba(GOLD.lit, .9 * dimQ), 6, 0, 1); strokeLine(ctx, C, rgba(P.cream, .85 * dimQ), 5, 0, 1); }
      const fx = Math.max(0, 1 - Math.abs(t - tKnot - .05) / .45); if (fx > 0) halo(ctx, KN.x, KN.y, 260, .7 * fx, GOLD.lit, GOLD.core);
      // pulses: gold back to the slice (1.24), cream back to the envelope (1.25)
      const p1 = span(t, tSav - .1, tMach24 + .3), p2 = span(t, tPub - .1, tDep + .9);
      if (p1 > 0 && p1 < 1) { const [x, y] = alongPath([...G].reverse(), sineIO(p1)); halo(ctx, x, y, 70, .9, GOLD.lit, GOLD.core); }
      if (p2 > 0 && p2 < 1) { const [x, y] = alongPath([...C].reverse(), sineIO(p2)); halo(ctx, x, y, 60, .8, P.cream, '#ffffff'); }
      // captions at the four ends
      ctx.save(); ctx.globalAlpha *= dimQ;
      caps(ctx, 'YOUR SAVINGS', KSL.x + 80, 172, span(t, tSav - .1, tSav + .4) * (1 - span(t, tSo - .3, tSo + .2)), { size: 26, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'OWN A PIECE OF THE MACHINES', KSL.x + 80, 204, span(t, tPiece24 - .1, tPiece24 + .4) * (1 - span(t, tSo - .3, tSo + .2)), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
      caps(ctx, 'YOUR PUBLIC PENSION', KENV[0], 786, span(t, tPub - .1, tPub + .4) * (1 - travel(t)), { size: 26, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'DEPENDS ON PAYCHECKS', KENV[0], 816, span(t, tDep - .1, tDep + .4) * (1 - travel(t)), { size: 22, col: P.cream, align: 'center', spacing: .2 });
      caps(ctx, 'THE MACHINES', (MACH[0][0] + MACH[1][0]) / 2, 816, span(t, tMach24 - .1, tMach24 + .4), { size: 22, col: CYAN.body, align: 'center', spacing: .24 });
      caps(ctx, 'PAYCHECKS', KSLIPS[1][0] - 40, 230, span(t, tPay25 - .1, tPay25 + .4) * (1 - span(t, tSo - .3, tSo + .2)), { size: 22, col: P.cream, align: 'center', spacing: .24 });
      ctx.restore();
      ctx.restore();
      // the envelope (screen = world here): it travels along the cream line into the knot and hangs there, width 300 (= 2.01's first frame)
      const [ex, ey, ew] = envAt(t); K.envelope(ctx, ex, ey, ew, t, { glow: .2 });
      K.question(ctx, 'What would it take for the machines to pay into your old age, too?', 960, 272, 56, span(t, tSo + .1, tSo + 1.0) * (1 - span(t, MR1 - .25, MR1 - .02)), { w: 880, warm: 'machines' });   // two lines, clear of the stamp zone
    } };

  // ================================================================ S4 THE TAKE (2.01–2.06): the envelope opens, three cards, the certificate, the vault
  const CARDS = [[560, 346, -.04], [960, 262, 0], [1360, 346, .04]], CW = 340, CH = 210;   // outer cards low enough to stay out of the stamp zone at the push (z 1.13)
  const cardsUp = (t) => expoOut(span(t, tHere + .5, tHere + 1.6));
  const merge = (t) => quartIO(span(t, tCo - .5, tCo + .5));
  const vaultU = (t) => sineIO(span(t, t206 - .5, t206 + 1.0)), intoV = (t) => quartIO(span(t, tAlr - .2, tAlr + .8)), shut = (t) => sineIO(span(t, tAlr + .7, tFix6 - .1));
  const pull = (t) => lerp(1, .9, sineIO(span(t, t206 - .5, t206 + 1.5)));
  const VLT = [960, 560, 170];
  const S4 = { id: '2.01', pre: r('2.01') - MR1, out: { k: 'fn', lead: .6, dur: 1.5, fn: (ctx, u, dA, dB, t) => { const z = pull(t), [x, y, rr] = VLT; K.iris(ctx, u, [W / 2 + (x - W / 2) * z, H / 2 + (y - H / 2) * z, rr * z], dA, dB, { pushA: .4, fadeIn: .15 }); } },   // fadeIn (lead pass): the disc's inside popped at 198.27 s
    draw(ctx, t, s) {
      // the pool of light grows while the envelope hangs (MR1 → 'Here's'), so the 1.5 s hold after the cut is never still. It only ever
      // grows here (lead: the old breathing sine cancelled the ramp half the time → near-frozen frames 173.7–174.2); its breath is in the radius
      const br = Math.sin((t - MR1) * 2.2) * span(t, MR1, MR1 + .5) * (1 - span(t, tHere + .1, tHere + .8));
      const ramp = span(t, MR1, tHere + .3) * (1 - span(t, tHere + .3, tHere + 1.6));   // and slowly grows toward the opening
      K.ground(ctx, t, { glow: [960, 500, 1000 + 40 * br, .46 + .42 * ramp], col: P.blue0 });
      // a soft push that leans toward the card being filled (2.02 left, 2.04 right), back to the centre for the certificate
      const bmp = (t0, t1, t2, t3) => span(t, t0, t1) * (1 - span(t, t2, t3));
      const lean1 = bmp(tStop - .7, tStop + .5, tFixed - .7, tFixed + .5), lean3 = bmp(tCare - .7, tCare + .5, tCo - 1.0, tCo - .1);
      // + from the MR1 cut on a slow push toward the hanging envelope (the 1.5 s hold before it opens is never still); back to 1 before the vault
      const z = pull(t) * (1 + .06 * sineIO(bmp(tHere + .6, tStop + .6, tCo - 1.0, tCo - .1)) + .07 * Math.sin(Math.PI / 2 * bmp(MR1, tHere + 1.4, tCo - 1.0, tCo - .1))), fx = 960 - 400 * sineIO(lean1) + 400 * sineIO(lean3);
      ctx.save(); K.zoomAt(ctx, z, fx, H / 2);
      const op = sineIO(span(t, tHere - .1, tHere + .6)), up = cardsUp(t), mg = merge(t), envOut = span(t, tCo - .6, tCo + .4);
      // the envelope at the knot (2.01's first frame = 1.26's last), opening
      halo(ctx, KN.x, KN.y, 420, .64 * ramp * (1 - .5 * op), GOLD.lit, GOLD.core);   // light gathers round the hanging envelope
      K.envelope(ctx, KN.x, KN.y + 140 * sineIO(envOut), 300, t, { open: op, glow: op, a: 1 - envOut });
      // gold threads from the envelope to the cards
      if (up > 0 && mg < 1) CARDS.forEach(([x, y]) => { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .6 * (1 - mg) * clamp(up * 2)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(KN.x, KN.y - 60); ctx.quadraticCurveTo((KN.x + x) / 2, KN.y - 80, lerp(KN.x, x, up), lerp(KN.y - 60, y + CH / 2, up)); ctx.stroke(); ctx.restore(); });
      // the three cards
      const icons = [
        (c2, x, y, f) => { K.paySlip(c2, x - 40, y, 110, t, { rot: -.06 }); if (f > 0) goldSliceSimple(c2, x + 30, y + 40, 80 * sineIO(f), -1.25, -.3, t, { glow: .4 }); },
        (c2, x, y, f) => { goldSliceSimple(c2, x - 40, y + 40, 90, -1.25, -.3, t, { glow: .4 }); K.lock(c2, x + 60, y + 10, 52, f, { closed: span(f, .3, .9) }); },
        (c2, x, y, f) => { K.hourRing(c2, x, y, 48, t, { u: f, w: 4 }); K.figGlyph(c2, x - 12, y + 26, 44, P.coat, { elder: true }); K.figGlyph(c2, x + 14, y + 26, 46, mixHex(P.blue0, P.cream, .35)); },
      ];
      const lines = [['NOT ONLY', 'WAGES'], ['A FIXED, PROTECTED SHARE', 'OF WHAT MACHINES PRODUCE'], ['CARE:', 'WELL-PAID HUMAN TIME']];
      const fills = [span(t, tStop - .2, tWages + .3), span(t, tFixed - .3, tProduce + .2), span(t, tCare - .2, tHuman + .3)];
      CARDS.forEach(([x, y, rt], i) => { if (up <= 0 || mg >= 1) return; const cx = lerp(lerp(KN.x, x, up), 960, mg), cy = lerp(lerp(KN.y - 40, y, up), 330, mg);
        takeCard(ctx, cx, cy, CW, CH, t, { u: up, rot: rt * (1 - mg), fill: fills[i], lines: lines[i], icon: icons[i], hot: Math.max(0, 1 - Math.abs(t - [tWages, tProduce, tHuman][i]) / .8) * .8, size: i === 1 ? 17 : 21, a: 1 - span(mg, .7, 1) }); });
      // the certificate: CO-OWNERSHIP; it flies into the vault
      const cu = span(mg, .6, 1), iv = intoV(t);
      if (cu > 0 && iv < 1) { const cx = lerp(960, VLT[0], iv), cy = lerp(330, VLT[1], iv), sc = lerp(1, .25, iv);
        ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(cu * 2) * (1 - span(iv, .85, 1));
        ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-300 + 10, -150 + 14, 600, 300, 14); ctx.fill();
        ctx.fillStyle = K.lin(ctx, -300, -150, 300, 150, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-300, -150, 600, 300, 14); ctx.fill();
        ctx.strokeStyle = GOLD.base; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-284, -134, 568, 268, 10); ctx.stroke();
        T(ctx, 'SHARE OF THE A.I. ECONOMY', 0, -62, { size: 20, weight: 600, col: PAPER.ink2, align: 'center', spacing: .2 });
        T(ctx, 'Co-ownership', 0, 22, { size: 84, serif: true, col: PAPER.ink, align: 'center' });
        goldSliceSimple(ctx, -40, 118, 70, -1.25, -.3, t, { glow: 0 }); T(ctx, 'OWNER: EVERYONE', 40, 104, { size: 18, weight: 600, col: PAPER.ink2, spacing: .2 });
        ctx.restore(); }
      // 2.06: the vault of the pension fund rises, takes the certificate, closes; three stamps
      const vu = vaultU(t);
      if (vu > 0) { const [x, y, rr] = VLT; ctx.save(); ctx.translate(0, (1 - expoOut(vu)) * 260); ctx.globalAlpha *= clamp(vu * 2);
        K.vault(ctx, x, y, rr, t, { open: 1 - shut(t), glow: .4 * vu, label: 'YOUR PENSION FUND', inside: (c2, xx, yy, r2) => K.econDisc(c2, xx, yy, r2 * .92, t, { u: 1, slices: [{ a0: -1.25, a1: .15, col: GOLD.lit }] }) });
        ctx.restore();
        [['FIXED', tFix6, -380, -40, -.12], ['PROTECTED', tProt6, 0, 250, .06], ['FOR EVERYONE', tEvery, 400, -40, .1]].forEach(([s0, tw, dx, dy, rt]) => K.stamp(ctx, s0, x + dx, y + dy, span(t, tw - .12, tw + .3), { col: GOLD.lit, size: 44, rot: rt })); }
      ctx.restore();
    } };

  // ================================================================ S5 NOT ALONE (2.07): the helper takes a crate off your child's stack
  const walkX = (t) => (t - t207) * 26;                               // they walk right, the camera keeps pace (the ground slides)
  const slideC = (t) => sineIO(span(t, tCarry - .4, tAlone - .1));
  const HLP = [1120, 760, 190], KID = 780, OLD = 470;
  const crateBox = (t) => { const [x, y, h] = HLP; return [x + h * .06 - h * .18, y - h * .5, h * .36, h * .24]; };
  const S5 = { id: '2.07', out: { k: 'fn', lead: .6, dur: 1.4, fn: K.revealFn((t) => crateBox(t), { radius: 6, pushA: 1.05, edge: GOLD.lit }) },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 520, 1000, .55], col: mixHex(P.blue0, GOLD.shade, .12) });
      const gx = -walkX(t) % 160; ctx.fillStyle = rgba(STEEL.base, .2); ctx.fillRect(0, 760, W, 2); for (let i = -1; i < 14; i++) { ctx.fillStyle = rgba(STEEL.base, .12); ctx.fillRect(gx + i * 160, 790, 60, 2); }
      const ph = t * 4.2, e = slideC(t);
      // you (yellow, the elder) walk in the middle; your child (indigo) carries the stack; the helper walks beside on the right
      K.elder(ctx, OLD, 760, 230, { walk: ph + 1.2, view: 'side', light: 1, back: .2 });
      K.person(ctx, KID, 760, 262, { walk: ph, view: 'side', light: 1, back: .15, rim: mixHex(GOLD.lit, P.blue0, .3), armR: [2.6, 2.75], armL: [-2.6, -2.75], lean: .06 * (1 - e) });
      // the stack on the child's raised hands: three crates; the top one slides across to the helper (no touch: it glides over a gap)
      const bob = Math.abs(Math.sin(ph)) * 4;
      for (let i = 0; i < 2; i++) K.crate(ctx, KID - 62, 760 - 262 * 1.06 - 46 - i * 48 - bob, 124, 44, t, { goods: false });
      const [bx, by, bw, bh] = crateBox(t), cx0 = KID - 62, cy0 = 760 - 262 * 1.06 - 46 - 2 * 48 - bob, cx = lerp(cx0, bx, e), cy = lerp(cy0, by, e) - Math.sin(e * Math.PI) * 120;
      K.crate(ctx, cx, cy, lerp(124, bw, e), lerp(44, bh, e), t, { goods: false });
      K.helper(ctx, HLP[0], HLP[1], HLP[2], t, { carry: e >= 1 ? 'crate' : null, step: ph + .6, dir: 1 });
      caps(ctx, 'NOT ALONE', 960, 250, span(t, tAlone - .15, tAlone + .4), { size: 40, col: GOLD.lit, align: 'center', spacing: .34 });
      caps(ctx, "YOUR CHILDREN'S PAYCHECKS", KID, 300, span(t, tChildren - .1, tChildren + .4) * (1 - span(t, tAlone - .4, tAlone)), { size: 22, col: P.cream, align: 'center', spacing: .2 });
    } };

  return [S1, SC3, S3, S4, S5];
}
