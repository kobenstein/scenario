// Film 102 · c03 ACT 1b: MULTIPLY IT, PUT IT ON THE SCALE, EFFICIENCY (1.10–2.03).
// S110 '1.10' THE WORLD: the Louisiana dot (C3 pulled into it) multiplies into data-centre hubs on every continent · 1.11 the dots lift
//      off and fill a bar: 415 TWh (2024) → 950 TWh (2030, dashed = projection) ≈ JAPAN TODAY · 1.12 the bar lays down into the mix of
//      its power: COAL · GAS · RENEWABLES · NUCLEAR, a bracket MOST over coal + gas · 1.13 nine data centres, the ground under three of
//      them dries and cracks: 34 % IN HIGH WATER STRESS · the three graphics turn into weights (gas, the Japan block, the dry drop)
//                                                                     carrier: PULL (the picture shrinks into the TAKES pan) →
// S114 '1.14' THE SCALE: the three weights drop into TAKES one after another (small tilts) · 1.15 IT DROPS (the one heavy hit of act 1:
//      a fall with a hard stop, dust, the camera shakes)                carrier: PORTAL into the dust of the hit →
// S116 '1.16' EFFICIENCY: the machine disc, a gauge fills round it, REAL · 1.17 the camera pushes in on energy per A.I. question: a tall
//      steel bar, a sliver of gold: ÷33 · 1.18 it trucks along the axis to Google's total electricity: +37 % · 1.19 it pulls back: two
//      lines race under both charts: BUILD-OUT outruns CLEAN GRID, the gap opens
//                                                                     carrier: PAN right, the gold ÷33 piece travels to the scale →
// S120 '1.20' THE SCALE: the gold piece lands in GIVES BACK: the beam barely moves · 1.21 VERDICT? hovers over the beam · 2.01 pulled
//      away · 2.02 the world's electricity as one long bar: Japan is a 3 % sliver · 2.03 the camera turns to the gold pan, its light
//      swells                                                         carrier: PORTAL into the gold light (c04: India) →
import * as K from '../lib/f102_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { SC, PLANE, SLOTS, WORLD, LA, tiltFn, hitAge, scaleWorld, scalePt, dustHit, shake } from './scaleworld.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, capsW, GOLD, CYAN, AMBER, INK, STEEL, LEAF, ASH, DRY, VIOLET2 } = K;
const { lab, env, zoomAt } = K;

const HUBS = [[-77.5, 39], [-97, 32.8], [-121, 45.6], [-112, 33.4], [-83, 40], [-84.4, 33.7], [-93.6, 41.6], [-87.6, 41.9], [-121.9, 37.4], [-73.6, 45.5],
  [-100.4, 20.6], [-46.6, -23.5], [-70.7, -33.4], [-58.4, -34.6], [-6.3, 53.3], [-.1, 51.5], [4.9, 52.4], [8.7, 50.1], [2.35, 48.9], [18, 59.3], [-3.7, 40.4],
  [9.2, 45.5], [21, 52.2], [28, -26.2], [3.4, 6.5], [31.2, 30], [55.3, 25.2], [46.7, 24.7], [72.9, 19.1], [80.3, 13.1], [77.2, 28.6], [103.8, 1.35], [106.8, -6.2],
  [114.2, 22.3], [121.5, 31.2], [116.4, 39.9], [106.7, 26.6], [111.7, 40.8], [139.7, 35.7], [135.5, 34.7], [127, 37.5], [121.5, 25], [151.2, -33.9], [145, -37.8]];
const COAL = { lit: ASH.base, base: ASH.shade, shade: ASH.deep }, GAS = { lit: ASH.lit, base: ASH.base, shade: ASH.shade };
const VIO = { lit: VIOLET2.lit, base: VIOLET2.base, shade: VIOLET2.shade };

export default async function c03(Tm, R) {
  const tilt = tiltFn(Tm, R);
  const WF = K.mapFrame(WORLD.view, WORLD.rect), [lx0, ly0] = WF.P(LA[0], LA[1]);
  // the scale's camera in S114 (also needed by S110's pull window)
  const cam14 = (t) => { const t14 = R['1.14'], age = hitAge(Tm, R, t), [sx, sy] = shake(age), k = sineIO(span(t, t14 - .5, t14 + 1.6));
    return { x: lerp(0, -120, k) + sx + K.drift(t, 4, 2), y: lerp(0, 30, k) + sy + K.drift(t, 2, 5), z: lerp(1, 1.08, k), fx: 960, fy: 600 }; };
  const panAt = (cam, t, side, dy = 0) => { const G = K.scaleGeom({ x: SC.x, y: SC.y, s: SC.s, tilt: tilt(t) }), p = side === 'L' ? G.pL : G.pR; return scalePt(cam, p[0], p[1] + dy); };

  // ================================================================ S110 THE WORLD → THE BARS → THE MIX → THE WATER
  const BY = 700, KB = 500 / 950, XB = { y24: 1010, y30: 1230, jp: 1530 }, ST = { x: 360, y: 470, w: 1200, th: 74 };
  const DCX = Array.from({ length: 9 }, (_, i) => 330 + i * 157), GY = 772;
  const S110 = { id: '1.10', out: { k: 'pull', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .4, fadeTo: .92, radius: 30,
    win: (t) => { const [x, y] = panAt(cam14(t), t, 'L', -40); return [x - 150, y - 84, 300, 169]; } },
    draw(ctx, t, s) {
      const t10 = s.r('1.10'), t11 = s.r('1.11'), t12 = s.r('1.12'), t13 = s.r('1.13');
      const tMul = s.w('multiply', 0, t10 + .3), tThirty = s.w('thirty', 0, t11 + .7), tJapan = s.w('Japan', 0, t11 + 4.9);
      const tCoal = s.w('coal', 0, t12 + 2.0), tThird = s.w('third', 0, t13 + 1.0), tScarce = s.w('scarce', 0, t13 + 4.4);
      K.ground(ctx, t, { glow: [960, 420, 1000, .34], stars: 40 });
      // the map: full → shrinks to the left (1.11) → fades back (1.12)
      const mk = quartIO(span(t, t11 - .3, t11 + .9)), mz = lerp(1, .46, mk), mcx = lerp(960, 470, mk), mcy = lerp(430, 410, mk), ma = 1 - .7 * span(t, t12 - .4, t12 + .6);
      const M = ([x, y]) => [mcx + (x - 960) * mz, mcy + (y - 430) * mz];
      ctx.save(); ctx.globalAlpha *= ma; ctx.translate(mcx, mcy); ctx.scale(mz, mz); ctx.translate(-960, -430);
      K.mapDraw(ctx, WF, { land: '#1b2766', landA: 1 }); ctx.restore();
      // the Louisiana dot (where the clip landed) and the hubs it multiplies into; at 1.11 they lift off into the 2030 bar
      const [lx, ly] = M([lx0, ly0]);
      K.halo(ctx, lx, ly, 46, .7 * ma, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, ma); ctx.beginPath(); ctx.arc(lx, ly, 6, 0, 7); ctx.fill();
      const fill = span(t, tThirty - .5, tThirty + 1.7);
      HUBS.forEach(([lon, lat], i) => {
        const t0 = tMul - .25 + i * .024, u = span(t, t0, t0 + .62); if (u <= 0) return;
        const [hx, hy] = M(WF.P(lon, lat)), e = sineIO(u), cx = (lx + hx) / 2, cy = Math.min(ly, hy) - 60 * mz;
        let x = (1 - e) * (1 - e) * lx + 2 * (1 - e) * e * cx + e * e * hx, y = (1 - e) * (1 - e) * ly + 2 * (1 - e) * e * cy + e * e * hy;
        const f = span(fill, i / HUBS.length * .6, i / HUBS.length * .6 + .4);   // into the bar, one after another
        if (f >= 1) return;
        if (f > 0) { const g = sineIO(f), tx = XB.y30 + (((i * 37) % 11) - 5) * 9, ty = BY - 500 * (i / HUBS.length) - 6; x = lerp(x, tx, g); y = lerp(y, ty, g) - 90 * Math.sin(Math.PI * g); }
        K.halo(ctx, x, y, 18, .55, CYAN.deep, CYAN.body); ctx.fillStyle = CYAN.core; ctx.beginPath(); ctx.arc(x, y, 3.6, 0, 7); ctx.fill();
      });
      // 1.11 the bars
      const ba = 1 - span(t, t12 - .3, t12 + .4), axU = span(t, t11 + .2, t11 + .9);
      if (axU > 0 && ba > 0) {
        ctx.save(); ctx.globalAlpha *= ba;
        ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(930, BY, 760 * sineIO(axU), 2);
        Q.vbar(ctx, XB.y24, BY, 130, 415 * KB, span(t, t11 + .3, t11 + 1.2), { col: STEEL, val: '415', label: '2024 · TWh', valSize: 46 });
        Q.vbar(ctx, XB.y30, BY, 130, 950 * KB * fill, fill > 0 ? 1 : 0, { col: Q.CY, dashed: true, label: '2030 · TWh', valSize: 46 });
        if (fill > .98) big(ctx, [['950', .6]], XB.y30, BY - 500 - 18, 46, span(t, tThirty + 1.2, tThirty + 1.8), { align: 'center' });
        const jk = span(t, tJapan - .3, tJapan + .7);
        if (jk > 0) {
          const jh = 494 * expoOut(jk); ctx.fillStyle = K.lin(ctx, 0, BY - jh, 0, BY, [[0, rgba(P.cream, .22)], [1, rgba(P.cream, .08)]]); ctx.beginPath(); ctx.roundRect(XB.jp - 90, BY - jh, 180, jh, [6, 6, 0, 0]); ctx.fill();
          ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2; ctx.stroke();
          K.mapShape(ctx, 'JPN', [XB.jp - 70, BY - jh + 40, 140, Math.max(10, jh - 80)], { fill: rgba(P.cream, .55 * jk) });
          caps(ctx, 'JAPAN · TODAY', XB.jp, BY + 40, jk, { size: 20, col: P.cream, align: 'center', spacing: .16 });
          K.T(ctx, '≈', (XB.y30 + XB.jp) / 2 + 8, BY - 240, { size: 90, serif: true, col: GOLD.lit, align: 'center', a: span(jk, .4, 1) });
        }
        ctx.restore();
      }
      // 1.12 the 2030 bar lays down into the mix of its power (IEA, 2024): coal 30 · gas 26 · renewables 27 · nuclear 15 · other
      const su = span(t, t12 - .2, t12 + 1.1), up = quartIO(span(t, t13 - .3, t13 + .8)), sy = lerp(ST.y, 236, up), sw = lerp(ST.w, 1000, up), sx = 960 - sw / 2;
      if (su > 0) {
        if (su < 1) { const k = 1 - expoOut(su); ctx.save(); ctx.globalAlpha *= k; Q.vbar(ctx, XB.y30, BY, 130, 500 * k, 1, { col: Q.CY, dashed: true }); ctx.restore(); }
        Q.stack(ctx, sx, sy, sw, lerp(ST.th, 56, up), [{ v: .30, col: COAL, label: 'COAL 30 %' }, { v: .26, col: GAS, label: 'GAS 26 %' }, { v: .27, col: GOLD, label: 'RENEWABLES 27 %' }, { v: .15, col: VIO, label: 'NUCLEAR 15 %' }, { v: .02, col: STEEL }], su, { labSize: 20 });
        caps(ctx, 'WHERE DATA CENTRES GET THEIR POWER · 2024', sx, sy - 92, span(su, .5, 1) * (1 - up), { size: 19, col: INK.sub, spacing: .16 });
        const bu = span(t, tCoal - .1, tCoal + .6) * (1 - up);
        if (bu > 0) { const x0 = sx, x1 = sx + sw * .56, yb = sy + 70; ctx.save(); ctx.globalAlpha *= bu; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + 2, yb); ctx.lineTo(x0 + 2, yb + 14); ctx.lineTo(x1 - 2, yb + 14); ctx.lineTo(x1 - 2, yb); ctx.stroke(); ctx.restore();
          lab(ctx, 'MOST · 56 %', (x0 + x1) / 2, yb + 58, bu, { size: 26, col: P.cream }); }
      }
      // 1.13 nine data centres; under three of them the ground dries and cracks
      const du = span(t, t13 - .1, t13 + .9), dry = sineIO(span(t, tThird - .3, tThird + .8)), sc = span(t, tScarce - .5, tScarce + .3);
      if (du > 0) {
        ctx.fillStyle = rgba('#0a1238', .9 * du); ctx.fillRect(250, GY, 1420, 70);
        if (dry > 0) { ctx.fillStyle = K.lin(ctx, 0, GY, 0, GY + 70, [[0, rgba(DRY.lit, .85 * dry)], [1, rgba(DRY.shade, .9 * dry)]]); ctx.fillRect(250, GY, 470 * dry, 70);
          ctx.strokeStyle = rgba(DRY.shade, .9 * dry); ctx.lineWidth = 2.5; const r = K.prng(4); for (let i = 0; i < 16; i++) { const x = 262 + r() * 450, y = GY + 8 + r() * 54; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14 + r() * 14, y + (r() - .5) * 18); ctx.lineTo(x + 26 + r() * 10, y + (r() - .5) * 24); ctx.stroke(); } }
        DCX.forEach((x, i) => { const k = span(du, i * .06, i * .06 + .5); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.translate(0, (1 - expoOut(k)) * 24); K.dcIcon(ctx, x, GY, 128, t, { slits: 1, steel: i < 3 ? .5 * dry : 0 }); ctx.restore(); });
        if (dry > 0) K.drop(ctx, 487, GY - 150, 30, t, { dry: .9, a: dry });
        if (sc > 0 || dry > .5) { big(ctx, [['34 %', .4]], 487, GY - 236, 76, span(t, tThird + .1, tThird + .7), { align: 'center' }); caps(ctx, 'IN HIGH WATER STRESS', 487, GY + 112, span(t, tThird + .3, tThird + .9), { size: 22, col: DRY.lit, align: 'center', spacing: .18 }); }
      }
      // the end of the beat: three graphics become weights (they ride the pull into the TAKES pan)
      const wu = span(t, s.b - .95, s.b - .45);
      if (wu > 0) { const e = expoOut(wu);
        K.weight(ctx, 'gas', sx + sw * .28, sy - 66, .9 * e, t, { a: e });
        K.weight(ctx, 'japan', 960, sy - 66, .9 * e, t, { a: e });
        K.weight(ctx, 'dry', 487, GY - 300, .9 * e, t, { a: e }); }
    } };

  // ================================================================ S114 PUT IT ON THE SCALE · IT DROPS
  const S114 = { id: '1.14', out: { k: 'portal', lead: .45, dur: 1.3, ease: sineIO, fadeFrom: .2, fadeTo: .6, radius: 110,
    win: (t) => { const [x, y] = panAt(cam14(t), t, 'L', 0); return [x - 190, y - 120, 380, 214]; } },
    draw(ctx, t, s) {
      const t14 = s.r('1.14'), age = hitAge(Tm, R, t), cam = cam14(t);
      const land = [t14 + .75, t14 + 1.05, t14 + 1.35];
      const above = (i) => { const [x, y] = panAt(cam, t, 'L', 0); return [x + SLOTS[i] * SC.s * cam.z, y - 190 - i * 20, .9]; };
      const wL = ['gas', 'japan', 'dry'].map((kind, i) => ({ kind, slot: i, u: span(t, land[i] - .42, land[i]) || (t >= land[i] ? 1 : 0), from: above(i) }));
      scaleWorld(ctx, t, { cam, tilt: tilt(t), glowL: .55, glowR: .45, labL: 1, labR: 1, wL,
        after: (c, G) => { if (age != null) { const [x, y] = scalePt(cam, G.pL[0], G.pL[1] + 30 * G.s); dustHit(c, x, y, age, 1.2); } } });
    } };

  // ================================================================ S116 EFFICIENCY · ÷33 · +37 % · THE RACE
  const DISC = [960, 400], C1 = { x: 470, yb: 760 }, C2 = { x: 1450, yb: 760 }, EFF = [C1.x + 95, C1.yb - 300 / 33];
  const camRace = (t) => 1 - .1 * sineIO(span(t, R['1.19'] - .3, R['1.19'] + 1.0));
  const S116 = { id: '1.16',
    out: { k: 'fn', lead: .3, dur: 1.3, fn: K.panFn({ dir: -1, carrier: (ctx, u, t) => {
      // the gold ÷33 piece travels with the pan into the GIVES BACK pan's sky
      const e = quartIO(u), a = [EFF[0] - W * e, EFF[1] - 20], b = S120from(t);
      const x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e) - 220 * Math.sin(Math.PI * e);
      K.weight(ctx, 'eff', x, y, lerp(1.2, .9, e), t);
    } }) },
    draw(ctx, t, s) {
      const t16 = s.r('1.16'), t17 = s.r('1.17'), t18 = s.r('1.18'), t19 = s.r('1.19');
      const tEff = s.w('efficiency', 0, t16 + 1.3), tReal = s.w('real', 0, t16 + 2.9), tQ = s.w('question', 0, t17 + 1.0), t33 = s.w('thirty-three', 0, t17 + 2.6);
      const tTot = s.w('total', 0, t18 + 2.3), tThird = s.w('third', 0, t18 + 4.2), tBuild = s.w('build-out', 0, t19 + .2), tClean = s.w('clean', 0, t19 + 4.6);
      K.ground(ctx, t, { glow: [960, 420, 980, .36], stars: 50 });
      // the camera (one picture per sentence): 1.16 wide on the disc · 1.17 pushes in on the left chart · 1.18 trucks to the right chart ·
      // 1.19 pulls back so the race runs under both (identity again well before the out pan)
      const kIn = sineIO(span(t, t17 - .3, t17 + 1.5)), kTr = sineIO(span(t, t18 - .2, t18 + 1.6)), kOut = sineIO(span(t, t19 - .5, t19 + 1.5));
      const zk = kIn * (1 - kOut), cz = Math.exp(Math.log(1.38) * zk) * (1 + .03 * zk * span(t, t17 + 1.5, t19)), ccx = lerp(960, lerp(C1.x, C2.x, kTr), zk), ccy = lerp(540, 590, zk);
      const P2 = (x, y) => [(x - ccx) * cz + 960, (y - ccy) * cz + 540];
      // 1.16 the disc and its efficiency gauge
      const dk = quartIO(span(t, t17 - .4, t17 + .6)), dx = lerp(DISC[0], 960, dk), dy = lerp(DISC[1], 190, dk), dr = lerp(96, 52, dk), fade19 = 1 - .72 * span(t, t19 - .3, t19 + .5);
      const [qx, qy] = P2(dx, dy);   // the disc rides with the world and rises out of the top of the frame in the close-ups; it comes back at 1.19
      ctx.save(); ctx.globalAlpha *= fade19; ctx.translate(qx - dx, qy - dy - 150 * zk);
      const du = span(t, s.a - .2, s.a + .6);
      K.machine(ctx, dx, dy, dr * expoOut(du), t, { pupil: false, think: .4 });
      const gv = sineIO(span(t, tEff - .3, tEff + 1.6));
      if (du > 0) { ctx.save(); ctx.strokeStyle = rgba(STEEL.base, .25); ctx.lineWidth = dr * .16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(dx, dy, dr * 1.9, Math.PI * .75, Math.PI * 2.25); ctx.stroke();
        if (gv > 0) { ctx.strokeStyle = K.lin(ctx, dx - dr * 2, 0, dx + dr * 2, 0, [[0, GOLD.base], [1, GOLD.core]]); ctx.beginPath(); ctx.arc(dx, dy, dr * 1.9, Math.PI * .75, Math.PI * (.75 + 1.5 * gv)); ctx.stroke(); } ctx.restore(); }
      lab(ctx, 'EFFICIENCY', dx, dy + dr * 2.6, span(t, tEff - .1, tEff + .5) * (1 - dk), { size: 30, col: GOLD.lit });
      const rk = span(t, tReal - .05, tReal + .45) * (1 - dk); Q.tick(ctx, dx - 62, dy + dr * 3.35, 44, rk); lab(ctx, 'REAL', dx + 22, dy + dr * 3.35 + 10, rk, { size: 28, col: GOLD.lit });
      ctx.restore();
      ctx.save(); ctx.translate(960, 540); ctx.scale(cz, cz); ctx.translate(-ccx, -ccy);
      // 1.17 energy per A.I. question: ÷33 (left chart)
      const c1 = span(t, tQ - .4, tQ + .5);
      if (c1 > 0) { ctx.save(); ctx.globalAlpha *= fade19;
        Q.chatBubble(ctx, C1.x - 250, C1.yb - 330, 1.3, span(t, tQ - .4, tQ + .2));
        caps(ctx, 'ENERGY PER A.I. QUESTION', C1.x, C1.yb - 400, c1, { size: 20, col: INK.sub, align: 'center', spacing: .16 });
        ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(C1.x - 170, C1.yb, 340 * sineIO(c1), 2);
        Q.vbar(ctx, C1.x - 95, C1.yb, 120, 300, span(t, tQ - .2, tQ + .7), { col: STEEL, label: 'MAY 2024' });
        const g = span(t, t33 - .5, t33 + .3); Q.vbar(ctx, C1.x + 95, C1.yb, 120, 300 * lerp(1, 1 / 33, sineIO(g)), span(t, tQ, tQ + .8), { col: g > .5 ? GOLD : STEEL, label: 'MAY 2025' });
        if (g > 0) big(ctx, [['÷33', .9]], C1.x + 95, C1.yb - 300 / 33 - 40, 84, span(g, .5, 1), { align: 'center' });
        ctx.restore(); }
      // 1.18 total electricity: +37 % (right chart)
      // the truck runs along one axis: chart 1's baseline draws on to chart 2, whose title and baseline are there when the camera arrives
      const ax = sineIO(span(t, t18 - .3, t18 + 1.2)), c2 = span(t, t18 + .25, t18 + .95);
      if (ax > 0) { ctx.save(); ctx.globalAlpha *= fade19; ctx.fillStyle = rgba(P.cream, .2); ctx.fillRect(C1.x + 170, C1.yb, (C2.x - C1.x - 340) * ax, 2); ctx.restore(); }
      if (c2 > 0) { ctx.save(); ctx.globalAlpha *= fade19;
        caps(ctx, 'GOOGLE · TOTAL ELECTRICITY', C2.x, C2.yb - 400, c2, { size: 20, col: INK.sub, align: 'center', spacing: .16 });
        ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(C2.x - 170, C2.yb, 340 * sineIO(c2), 2);
        Q.vbar(ctx, C2.x - 95, C2.yb, 120, 220, span(t, tTot - .3, tTot + .5), { col: STEEL, label: '2024' });
        Q.vbar(ctx, C2.x + 95, C2.yb, 120, 220 * 1.37, span(t, tThird - .4, tThird + .5), { col: Q.CY, label: '2025', val: '+37 %', valSize: 54 });
        ctx.restore(); }
      // 1.19 the race: two lines from one start, the build-out outruns the clean grid
      const ru = span(t, tBuild - .4, tBuild + 2.2), cu = span(t, tClean - .6, tClean + .8);
      if (ru > 0) {
        const x0 = 380, y0 = 800, x1 = 1540, line = (k, slope, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 60 * k; i++) { const q = i / 60, x = lerp(x0, x1, q), y = y0 - slope(q); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); };
        const fast = (q) => 520 * q ** 1.35, slow = (q) => 230 * q ** 1.05, k = sineIO(ru);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.deep, .22); ctx.beginPath();
        for (let i = 0; i <= 60 * k; i++) { const q = i / 60; ctx.lineTo(lerp(x0, x1, q), y0 - fast(q)); } for (let i = Math.floor(60 * k); i >= 0; i--) { const q = i / 60; ctx.lineTo(lerp(x0, x1, q), y0 - slow(q)); } ctx.closePath(); ctx.fill(); ctx.restore();
        line(k, slow, GOLD.lit, 6); line(k, fast, CYAN.body, 6);
        const ex = lerp(x0, x1, k);
        lab(ctx, 'BUILD-OUT', Math.min(ex, 1500) + 20, y0 - fast(k) - 26, span(ru, .3, .7), { size: 28, col: CYAN.body, align: 'right' });
        lab(ctx, 'CLEAN GRID', Math.min(ex, 1500) + 20, y0 - slow(k) + 52, cu, { size: 28, col: GOLD.lit, align: 'right' });
        K.halo(ctx, ex, y0 - fast(k), 40, .6, CYAN.deep, CYAN.core); K.halo(ctx, ex, y0 - slow(k), 40, .6, GOLD.base, GOLD.core);
      }
      ctx.restore();
    } };

  // ================================================================ S120 THE SCALE: EFFICIENCY LANDS · VERDICT? · NOT YET · 3 % · THE OTHER PAN
  const cam20 = (t) => { const t03 = R['2.03'], k = sineIO(span(t, t03 - .2, t03 + 1.6)), k0 = sineIO(span(t, R['1.20'] - .6, R['1.20'] + 1.2));
    return { x: lerp(0, 150, k) + K.drift(t, 4, 2), y: lerp(10, 40, k) + K.drift(t, 2, 4), z: lerp(1.02, 1.1, k) * lerp(1.04, 1, k0), fx: 960, fy: 600 }; };
  function S120from(t) { const [x, y] = panAt(cam20(t), t, 'R', 0); return [x, y - 260, .9]; }
  const S120 = { id: '1.20', pre: .6, out: { k: 'portal', lead: .45, dur: 1.35, ease: sineIO, fadeFrom: .2, fadeTo: .6, radius: 110,
    win: (t) => { const [x, y] = panAt(cam20(t), t, 'R', -40); return [x - 190, y - 107, 380, 214]; } },
    draw(ctx, t, s) {
      const t20 = s.r('1.20'), t21 = s.r('1.21'), t01 = s.r('2.01'), t02 = s.r('2.02'), t03 = s.r('2.03');
      const tVer = s.w('verdict', 0, t21 + .4), tNot = s.w('Not yet', 0, t01 + .05), tJap = s.w('Japan', 0, t02 + .3), tThree = s.w('three percent', 0, t02 + 2.0), tEmpty = s.w('empty', 0, t03 + 1.2);
      const cam = cam20(t), landE = t20 + 1.55, fromE = S120from(t);
      const wL = ['gas', 'japan', 'dry'].map((kind, i) => ({ kind, slot: i, u: 1 }));
      const wR = [{ kind: 'eff', slot: 1, u: span(t, s.a + 1.0, landE) || (t >= landE ? 1 : 0), from: [fromE[0], fromE[1], .9] }];
      const glowJ = env(t, tJap - .2, t03, .4, .5);
      scaleWorld(ctx, t, { cam, tilt: tilt(t), glowL: .55 + .5 * glowJ, glowR: .45 + .9 * sineIO(span(t, tEmpty - .8, s.b)), labL: 1, labR: 1, wL, wR,
        after: (c, G) => {
          // 1.21 VERDICT? hovers over the beam · 2.01 it is pulled away (up and out)
          const vu = span(t, tVer - .35, tVer + .25), off = expoIn(span(t, tNot - .1, tNot + .55));
          if (vu > 0 && off < 1) { const [px, py] = scalePt(cam, G.piv[0], G.piv[1] - 190); c.save(); c.translate(0, -620 * off + Math.sin(t * 2.1) * 6); c.globalAlpha *= 1 - off; K.stamp(c, 'VERDICT?', px, py, vu, { col: GOLD.lit, size: 58, rot: -.06 + .04 * Math.sin(t * 1.3) }); c.restore(); }
          // 2.02 the world's electricity as one long bar: Japan is a 3 % sliver; a light runs from the Japan block in the pan to it
          const wu = span(t, tJap - .3, tJap + .8) * (1 - span(t, t03 - .3, t03 + .3));
          if (wu > 0) {
            const x0 = 330, w = 1260, y = 152, th = 34;
            c.save(); c.globalAlpha *= wu; c.fillStyle = K.lin(c, x0, 0, x0 + w, 0, [[0, STEEL.shade], [1, STEEL.base]]); c.beginPath(); c.roundRect(x0, y - th / 2, w * expoOut(wu), th, 5); c.fill(); c.restore();
            caps(c, 'WORLD ELECTRICITY', x0, y - th / 2 - 16, wu, { size: 20, col: INK.sub, spacing: .16 });
            const sk = span(t, tThree - .3, tThree + .3);
            if (sk > 0) { c.save(); c.globalAlpha *= sk; c.fillStyle = GOLD.lit; c.beginPath(); c.roundRect(x0, y - th / 2 - 4, w * .03, th + 8, 4); c.fill(); c.restore();
              lab(c, 'JAPAN ≈ 3 %', x0 - 6, y + th / 2 + 40, sk, { size: 28, col: GOLD.lit, align: 'left' });
              const [jx, jy] = scalePt(cam, G.pL[0], G.pL[1] - 30 * G.s), q = span(t, tThree - .1, tThree + .7);
              if (q > 0) { c.save(); c.strokeStyle = rgba(GOLD.lit, .55 * (1 - span(q, .8, 1) * .5)); c.lineWidth = 2; c.setLineDash([6, 8]); c.beginPath(); c.moveTo(jx, jy); c.lineTo(lerp(jx, x0 + w * .015, sineIO(q)), lerp(jy, y + th / 2 + 6, sineIO(q))); c.stroke(); c.restore(); } }
          }
        } });
    } };

  return [S110, S114, S116, S120];
}
