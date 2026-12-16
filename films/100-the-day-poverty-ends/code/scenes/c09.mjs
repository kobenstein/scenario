// Film 100 · c09 (9.01–9.14, mid-roll cut 3, builder B2) · chapter 5 PEACE: who is left · war zones · not with a machine · people and peace ·
// the tools already exist (Nigeria flood forecast)
// S1 '9.01' (iris out of 8.13's forest ring) CHAPTER CARD 5 OF 5 · PEACE, then SCENARIO · 2040: a world map with few remaining dots · 9.02 they pulse
//                                                                   carrier: the same map, the dots move →
// S2 '9.03' the dots gather in shaded zones (war, no working state; amber edges, no borders, no flags) · 9.04 TODAY: many dots drift there
//                                                                   carrier: the dots fly into cells →
// S3 '9.05' 100 cells, 87 lit: BY 2030: 87% OF THE EXTREME POOR IN SUB-SAHARAN AFRICA OR FRAGILE/CONFLICT STATES (WORLD BANK 2026)
//                                                                   carrier: the grid folds into the register's lines →
// S4 '9.06' three things: a broken pillar (WEAKEST STATES) · the empty register (LISTS MISSING) · a phone without signal (NO PHONE)
//                                                                   carrier: the phone's screen becomes the counter's frame →
// S5 '9.07' the counter stuck on its last digits, flickering: HOW DOES IT REACH ZERO IN A WAR ZONE?            HARD CUT (mid-roll 3) →
// S6 '9.08' the cyan disc in the counter's place: NOT WITH A MACHINE · 9.09 it goes dark and becomes a warm lamp
//                                                                   carrier: the lamp's pool of light →
// S7 '9.10' WOW: two groups of upright people meet in the lamp's light, a hand reaches across: PEOPLE · PEACE (no table: #95)
//                                                                   carrier: the pool spreads →
// S8 '9.11' where peace holds, the tools come into the light: the scan ring, a phone, a coin
//                                                                   carrier: the scan ring's sweep becomes the forecast line →
// S9 '9.12' NIGERIA (KOGI) 2024: the river, the A.I. forecast ahead of it, payments 2+ weeks before the peak · 9.13 the unpaid stay grey
//    (CRITICS REPORT EXCLUSIONS) · 9.14 the 3,250 glow                carrier into c10: the lit dots rise into the ring
import * as K from '../lib/f100_kit.mjs';
import * as B from '../lib/f100_b2.mjs';
import { C08_RING } from './c08.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, bump, big, caps, halo, lin, prng, GOLD, STEEL, AMBER, INK, CYAN } = K;

// the river chart of 9.12 (c10 picks its lit dots up): RIV = the kit's riverChart box; RIV_DOTS() = screen positions of the paid dots
export const RIV = { x: 300, y: 250, w: 1320, h: 380, peak: .74, n: 60, paid: 3250 / 4650 };
export const RIV_DOTS = () => { const pw = RIV.x + RIV.w * (RIV.peak - .2), out = []; for (let i = 0; i < RIV.n; i++) if (i / RIV.n < RIV.paid) out.push([pw - 40 - (i % 12) * 22, RIV.y + RIV.h + 40 + Math.floor(i / 12) * 22]); return out; };

export default async function c09(Tm, R) {
  const MR3 = (() => { try { return Tm.MR(3); } catch { return R['9.08'] - 1.4; } })();

  // ---------------------------------------------------------------- the world map and its dots (S1, S2, S3 share them)
  const MAP = { box: [140, 170, 1640, 680], bounds: [-170, -45, 180, 75] }, Pj = K.geo(MAP.box, MAP.bounds);
  const LEFT40 = [[-2, 16], [9, 15], [18, 14], [13, 11.5], [-1.5, 12.5], [30, 14], [31, 7], [40, 9], [45, 5], [28, -2], [21, 6.5], [39, -13], [47, -19], [47, 15.5], [66, 34], [38, 35], [96, 21], [-72.5, 19], [30, -3.4], [34, -13.5], [24, -6], [16, 3], [43, 2], [-9, 10]];
  const ZONES = [[3, 15, 15, 5.5], [29, 11, 6, 6.5], [44, 6, 5, 5], [25, 1, 7, 7], [47, 15, 3, 2.2], [66, 34, 4.5, 3], [38, 35, 2.5, 2], [96, 21, 3, 4.5], [-72.5, 19, 1.6, 1.2], [39, -13, 3, 3]];
  // today's extreme poor (schematic, ≈ where they live: most in Sub-Saharan Africa, then South Asia): land anchors [lon, lat, dots, spread°]
  const ANCH = [[8, 11, 6, 1.6], [7, 7.5, 5, 1.2], [23, -3, 6, 2.2], [26, -7, 4, 1.8], [28, -1, 3, 1.2], [39, 9, 6, 2], [34, -6, 5, 1.8], [36, -15, 4, 1.4], [46.5, -19.5, 4, 1.2],
    [34, -12.5, 3, .9], [32.5, 1.5, 3, 1], [37.5, .5, 3, 1.2], [8, 14.5, 3, 1.4], [-4, 13.5, 3, 1.4], [-1.5, 12.3, 2, .9], [18, 12, 3, 1.6], [30, 7, 2, 1.2], [30, 14, 2, 1.6],
    [45, 4, 2, 1.2], [27, -14, 2, 1.4], [17, -12, 2, 1.6], [12.5, 5.5, 2, 1], [20.5, 6.5, 2, 1.2], [29.8, -3, 2, .6], [-11, 10.5, 2, .8], [-10, 7.5, 2, .6], [-5.5, 7.5, 1, .8],
    [1.5, 9, 2, .7], [-14.5, 14.5, 1, .6], [30, -19, 2, 1.2], [80, 24, 4, 2.5], [85, 22, 2, 1.5], [77, 19, 2, 2], [83, 26.5, 2, 1.2], [90, 24, 2, .8], [70, 29, 2, 1.6],
    [66, 33.5, 2, 1.4], [46, 15.5, 2, 1], [96, 21, 1, 1.2], [144, -6, 1, 1], [114, .5, 1, 1.2], [-72.5, 19, 1, .3], [-66, 7.5, 1, 1.2], [-88, 15, 1, .7], [-65, -17, 1, 1.2], [38, 35, 1, .6]];
  const TODAY = (() => { const r = prng(909), out = []; for (const [lo, la, n, sp] of ANCH) for (let i = 0; i < n; i++) out.push([lo + (r() - .5) * 2 * sp, la + (r() - .5) * 2 * sp * .8, r()]); return out; })();
  // where each of today's dots drifts (the nearest zone; one in eight stays put)
  const NEAR = TODAY.map(([lo, la, k]) => { if (k < .13) return null; let best = null, bd = 1e9; for (const z of ZONES) { const d = (z[0] - lo) ** 2 + (z[1] - la) ** 2; if (d < bd) { bd = d; best = z; } } return best; });
  const ZF = [20, 6];                                                  // the push towards Africa (S2)
  const zoom2 = (t) => 1 + .45 * sineIO(span(t, R['9.03'] - .2, R['9.03'] + 3.2));
  const scr = (lo, la, z) => { const [x, y] = Pj(lo, la), [fx, fy] = Pj(ZF[0], ZF[1]); return [fx + (x - fx) * z, fy + (y - fy) * z]; };
  const todayDot = (i, t) => { const [lo, la] = TODAY[i], n = NEAR[i], d = n ? sineIO(span(t, R['9.04'] + .2 + (i % 9) * .06, R['9.04'] + 2.4 + (i % 9) * .06)) * .8 : 0;
    const j = prng(5000 + i)(); return n ? [lerp(lo, n[0] + (j - .5) * n[2] * 1.2, d), lerp(la, n[1] + (prng(7000 + i)() - .5) * n[3] * 1.2, d)] : [lo, la]; };
  const drawMap = (ctx, t, z, a = 1) => { ctx.save(); ctx.globalAlpha *= a; const [fx, fy] = Pj(ZF[0], ZF[1]); B.zoomAt(ctx, z, fx, fy); K.worldMap(ctx, t, { box: MAP.box, bounds: MAP.bounds }); ctx.restore(); };
  const drawZones = (ctx, t, z, u) => { if (u <= 0) return; for (const [lo, la, rx, ry] of ZONES) { const [x, y] = scr(lo, la, z), [x1] = scr(lo + rx, la, z), [, y1] = scr(lo, la - ry, z), sx = Math.abs(x1 - x), sy = Math.abs(y1 - y);
      ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = K.rad(ctx, x, y, Math.max(sx, sy), [[0, rgba(AMBER.base, .22)], [1, rgba(AMBER.base, .05)]]); ctx.beginPath(); ctx.ellipse(x, y, sx, sy, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = rgba(AMBER.lit, .75); ctx.lineWidth = 2; ctx.setLineDash([7, 6]); ctx.lineDashOffset = -t * 6; ctx.stroke(); ctx.restore(); } };
  const dot = (ctx, x, y, r, col, a) => { if (a <= 0) return; halo(ctx, x, y, r * 3.4, .35 * a, rgba(col, 1), col); ctx.fillStyle = rgba(col, a); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };

  // ================================================================ S1 CHAPTER 5 · PEACE → SCENARIO · 2040: few dots left · 9.02 who's left?
  const S1 = { id: '9.01', out: B.handOver({ lead: .25, dur: .7 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 480, 1000, .42] });
      const cu = span(t, s.a - .3, s.a + .9), co = span(t, s.a + 1.5, s.a + 2.3);
      K.chapterCard(ctx, t, { n: 5, u: cu, out: co, x: W / 2, y: 520 });
      const mu = span(t, s.a + 1.7, s.a + 2.8); if (mu <= 0) return;
      ctx.save(); B.push(ctx, t, { a: s.a + 1.7, b: s.b }, { amt: .03, fx: Pj(ZF[0], ZF[1])[0], fy: Pj(ZF[0], ZF[1])[1] });
      drawMap(ctx, t, 1, mu);
      const pu = bump(t, s.r('9.02') + .2, 1.6);                     // 9.02: the remaining dots pulse
      LEFT40.forEach(([lo, la], i) => { const [x, y] = Pj(lo, la), a = span(t, s.a + 2.2 + i * .03, s.a + 2.8 + i * .03); dot(ctx, x, y, 6 + 2.5 * pu * (.6 + .4 * Math.sin(t * 5 + i)), GOLD.lit, a);
        if (pu > 0) { const p = ((t * .8 + i * .13) % 1); ctx.strokeStyle = rgba(GOLD.lit, .5 * pu * (1 - p)); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 6 + 26 * p, 0, 7); ctx.stroke(); } });
      ctx.restore();
      // the number of 9.01 (then the question of 9.02 takes its place)
      const hu = s.w('one in a hundred'), r2 = s.r('9.02');
      big(ctx, [['≈ 1 in 100', .9]], W / 2, 800, 84, span(t, hu - .3, hu + .3) * (1 - span(t, r2 - .35, r2 - .05)), { align: 'center' });
      big(ctx, [["Who's left?", .3]], W / 2, 800, 84, span(t, r2 - .05, r2 + .4) * (1 - span(t, s.b - .5, s.b)), { align: 'center' });
    } };

  // ================================================================ S2 the zones (war · no working state) · 9.04 TODAY: the trend points there
  const S2 = { id: '9.03', out: { k: 'fn', lead: .3, dur: 1.2, fn: (ctx, u, dA, dB, t) => { dB(ctx); ctx.save(); ctx.globalAlpha = 1 - sineIO(span(u, 0, .5)); dA(ctx); ctx.restore(); } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 480, 1000, .42] });
      const z = zoom2(t), r4 = s.r('9.04');
      drawMap(ctx, t, z);
      drawZones(ctx, t, z, span(t, s.w('where there is war') - .3, s.w('no state') + .3));
      // the 2040 dots gather into the zones (most of them are already there)
      const gu = sineIO(span(t, s.a + .2, s.a + 2.2)), fade40 = 1 - span(t, r4 - .2, r4 + .4);
      LEFT40.forEach(([lo, la], i) => { let best = ZONES[0], bd = 1e9; for (const q of ZONES) { const d = (q[0] - lo) ** 2 + (q[1] - la) ** 2; if (d < bd) { bd = d; best = q; } }
        const [x, y] = scr(lerp(lo, best[0] + (i % 3 - 1) * .3 * best[2], gu * .6), lerp(la, best[1] + ((i * 7) % 3 - 1) * .3 * best[3], gu * .6), z); dot(ctx, x, y, 5.5, GOLD.lit, fade40); });
      // 9.04 TODAY: many dots (pale steel = today), drifting towards the zones
      const tu = span(t, r4 - .3, r4 + .6);
      if (tu > 0) TODAY.forEach((_, i) => { const [lo, la] = todayDot(i, t), [x, y] = scr(lo, la, z); ctx.fillStyle = rgba(STEEL.lit, .85 * clamp(tu * 2 - (i % 10) * .08)); ctx.beginPath(); ctx.arc(x, y, 4.2, 0, 7); ctx.fill(); });
      const lu = span(t, s.w('where there is war') + .1, s.w('where there is war') + .7) * (1 - span(t, r4 - .3, r4));
      caps(ctx, 'WAR · NO STATE THAT WORKS', W / 2, 800, lu, { size: 24, col: AMBER.lit, align: 'center', spacing: .24 });
      caps(ctx, 'TODAY THE TREND POINTS THERE', W / 2, 800, span(t, r4 + .2, r4 + .8), { size: 24, col: STEEL.lit, align: 'center', spacing: .24 });
    } };

  // ================================================================ S3 87 OF 100 (by 2030)
  const CG = { x: 420, y: 240, n: 10, s: 46, g: 8 }, cell = (i) => [CG.x + (i % 10) * (CG.s + CG.g), CG.y + Math.floor(i / 10) * (CG.s + CG.g)];
  const OFF = mixHex(P.blue2, INK.sub, .3), ON = mixHex(STEEL.base, STEEL.lit, .35);
  // one cell: lit (on 0..1) with a slow light wave running over the lit ones, amber edge (ea) = fragile / conflict
  const cellAt = (ctx, t, i, x, y, sz, on, ea, offA = 1) => { const sh = .07 * (1 + Math.sin(t * 1.3 - (i % 10) * .38 - Math.floor(i / 10) * .27)) / 2;
    ctx.fillStyle = on > 0 ? mixHex(mixHex(OFF, ON, on), STEEL.core, sh * on) : rgba(OFF, offA); ctx.beginPath(); ctx.roundRect(x - sz / 2, y - sz / 2, sz, sz, 4); ctx.fill();
    if (on > 0 && ea > 0) { ctx.strokeStyle = rgba(AMBER.base, .9 * on * ea); ctx.lineWidth = 2.6; ctx.stroke(); } };
  const edgeOf = (i, edge) => clamp(edge * 3 - (i % 10) * .15 - Math.floor(i / 10) * .1);
  const S3 = { id: '9.05', out: B.handOver({ lead: .05, dur: .45 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [900, 480, 1000, .42] });
      B.push(ctx, t, s, { amt: .02, fx: 800, fy: 480 });
      const r5 = s.a, nine = s.w('nine in ten'), fill = sineIO(span(t, nine - .35, nine + 1.5)), edge = span(t, s.w('fragile') - .2, s.w('fragile') + .9), z = zoom2(r5);
      // the first 100 of today's dots fly into the cells (a cell = 1 % of the poorest); 87 light up on "nine in ten", amber edges on "fragile"
      for (let i = 0; i < 100; i++) { const [cx, cy] = cell(i), fl = sineIO(span(t, r5 - .2 + (i % 17) * .02, r5 + 1.2 + (i % 17) * .02)), [lo, la] = todayDot(i % TODAY.length, r5), [sx, sy] = scr(lo, la, z);
        const on = i < 87 ? clamp(fill * 87 - i) : 0; cellAt(ctx, t, i, lerp(sx, cx + CG.s / 2, fl), lerp(sy, cy + CG.s / 2, fl), lerp(8, CG.s, fl), on, edgeOf(i, edge), .55 + .45 * (1 - fl)); }
      const tx = 1000, nu = span(t, s.w('nine in ten') - .1, s.w('nine in ten') + .5);
      caps(ctx, 'BY 2030', tx, 330, span(t, s.a + .3, s.a + .9), { size: 24, col: STEEL.lit, spacing: .24 });
      big(ctx, [['87 %', .9]], tx - 6, 460, 150, nu);
      caps(ctx, 'NEARLY 9 IN 10', tx + 4, 512, span(nu, .3, 1), { size: 24, col: GOLD.lit, spacing: .2 });
      caps(ctx, 'OF THE EXTREME POOR IN SUB-SAHARAN AFRICA', tx + 4, 572, span(t, s.w('Sub-Saharan') - .1, s.w('Sub-Saharan') + .6), { size: 21, col: P.cream, spacing: .14 });
      caps(ctx, 'OR FRAGILE/CONFLICT STATES', tx + 4, 604, span(t, s.w('fragile') - .1, s.w('fragile') + .6), { size: 21, col: AMBER.lit, spacing: .14 });
      caps(ctx, 'WORLD BANK 2026', tx + 4, 644, span(t, s.w('fragile') + .1, s.w('fragile') + .7), { size: 16, col: INK.sub, spacing: .14 });
    } };

  // ================================================================ S4 weakest states · lists missing · no phone
  const ICON = { y: 600, xs: [500, 960, 1420] };
  // a classical column of the state, broken: stepped base, fluted stump with a jagged top (amber crack), the top part with its capital
  //   leaning off to the right, two fragments at its foot
  const JAG = [[-.5, 0], [-.3, .07], [-.12, -.04], [.06, .09], [.24, .01], [.5, .1]];
  const pillar = (ctx, x, y, h, t, u) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); const w = h * .22, e = expoOut(u), hs = h * .46, hp = h * .3;
    ctx.translate(x, y + (1 - e) * 40); const gr = lin(ctx, -w / 2, 0, w / 2, 0, [[0, STEEL.lit], [.42, STEEL.base], [1, STEEL.shade]]);
    ctx.fillStyle = STEEL.shade; ctx.fillRect(-w * .95, -12, w * 1.9, 12); ctx.fillStyle = gr; ctx.fillRect(-w * .75, -24, w * 1.5, 12);
    const top = -24 - hs; ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-w / 2, -24); ctx.lineTo(-w / 2, top); for (const [px, py] of JAG) ctx.lineTo(px * w, top + py * w); ctx.lineTo(w / 2, -24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(STEEL.deep, .32); for (const k of [-.27, 0, .27]) ctx.fillRect(k * w - 1.5, top + w * .14, 3, hs - w * .14 - 4);
    ctx.strokeStyle = rgba(AMBER.lit, .9); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); JAG.forEach(([px, py], i) => i ? ctx.lineTo(px * w, top + py * w) : ctx.moveTo(px * w, top + py * w)); ctx.stroke();
    const lean = .42 * sineIO(span(u, .2, 1)) + .012 * Math.sin(t * .7);
    ctx.save(); ctx.translate(w / 2 + 4, top - 10); ctx.rotate(lean); ctx.fillStyle = gr;
    ctx.beginPath(); ctx.moveTo(-w, -hp); ctx.lineTo(-w, 0); for (const [px, py] of JAG) ctx.lineTo(px * w - w / 2, py * w - 4); ctx.lineTo(0, -hp); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(STEEL.deep, .32); for (const k of [-.27, 0, .27]) ctx.fillRect(k * w - w / 2 - 1.5, -hp + 4, 3, hp - w * .2);
    ctx.fillStyle = gr; ctx.fillRect(-w * 1.2, -hp - 14, w * 1.4, 14); ctx.fillStyle = STEEL.lit; ctx.fillRect(-w * 1.27, -hp - 24, w * 1.54, 10); ctx.restore();
    ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.moveTo(w * 1.1, -2); ctx.lineTo(w * 1.3, -14); ctx.lineTo(w * 1.5, -3); ctx.fill(); ctx.beginPath(); ctx.moveTo(w * 1.6, -1); ctx.lineTo(w * 1.7, -8); ctx.lineTo(w * 1.82, -1); ctx.fill();
    ctx.restore(); };
  // the register (from Togo) with its missing entries: amber dashed slots where names should be
  const missing = (ctx, x, y, w, h, t, u) => { if (u <= 0) return; ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(-.02 + K.drift(t, .003, 7));
    const rows = 12, ga = ctx.globalAlpha; ctx.strokeStyle = rgba(AMBER.base, .85); ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
    for (let i = 3; i < rows; i++) for (const sd of [-1, 1]) { const k = clamp(u * 2.2 - (i - 3) * .1 - (sd > 0 ? .08 : 0)); if (k <= 0 || (i * 5 + (sd > 0 ? 2 : 0)) % 7 === 0) continue;
      const yy = -h / 2 + 70 + i * (h - 100) / rows; ctx.globalAlpha = ga * k; ctx.strokeRect(sd < 0 ? -w / 2 + 34 : 30, yy - 13, (w / 2 - 90) * (.55 + .4 * ((i * 3 + (sd > 0 ? 1 : 0)) % 4) / 4), 10); }
    ctx.restore(); };
  const PH = { x: ICON.xs[2], y: ICON.y - 130, h: 180 };
  const S4 = { id: '9.06', out: { k: 'fn', lead: .35, dur: .8, fn: (ctx, u, dA, dB) => {   // B's frame grows out of the phone by itself; A dissolves on top
      dB(ctx); const a = 1 - sineIO(span(u, 0, .45)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; dA(ctx); ctx.restore(); } } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 520, 1000, .4] });
      B.push(ctx, t, s, { amt: .025, fy: 520 });
      const u1 = span(t, s.w('weakest') - .15, s.w('weakest') + .7), u2 = span(t, s.w('lists') - .3, s.w('lists') + .6), u3 = span(t, s.w('no phone') - .4, s.w('no phone') + .5);
      // the grid of S3 (held exactly as S3 left it, its push included) folds into the register: its cells become the register's lines
      const fold = sineIO(span(t, s.a + .1, s.a + 1.1));
      if (fold < 1) { ctx.save(); B.zoomAt(ctx, lerp(1.02, 1, fold), 800 + K.drift(t, 4, 1), 480 + K.drift(t, 3, 3));
        for (let i = 0; i < 100; i++) { const [cx, cy] = cell(i), row = i % 12, sd = Math.floor(i / 12) % 2, k = sineIO(span(fold, (i % 10) * .03, .7 + (i % 10) * .03));
          const tx = sd ? 960 + 26 + 67 : 960 - 190 + 30 + 67, ty = 370 + row * 15, x = lerp(cx + CG.s / 2, tx, k), y = lerp(cy + CG.s / 2, ty, k);
          ctx.save(); ctx.globalAlpha *= 1 - span(fold, .55, 1); ctx.translate(x, y); ctx.scale(lerp(1, 134 / CG.s, k), lerp(1, 2 / CG.s, k)); cellAt(ctx, t, i, 0, 0, CG.s, i < 87 ? 1 : 0, edgeOf(i, 1) * (1 - k)); ctx.restore(); }
        ctx.restore(); }
      pillar(ctx, ICON.xs[0], ICON.y, 330, t, u1);
      K.register(ctx, ICON.xs[1] - 190, ICON.y - 300, 380, 280, t, { u: span(fold, .35, 1), fill: .25 });
      missing(ctx, ICON.xs[1] - 190, ICON.y - 300, 380, 280, t, u2);
      if (u3 > 0) { K.miniPhone(ctx, PH.x, PH.y + (1 - expoOut(u3)) * 30, PH.h, t, { lit: .12, a: clamp(u3 * 2), rot: 0 });
        // no signal: the bars stay empty, struck through (amber)
        ctx.save(); ctx.globalAlpha *= u3; const py = PH.y + (1 - expoOut(u3)) * 30; ctx.strokeStyle = rgba(STEEL.lit, .75); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(PH.x - PH.h * .25, py - PH.h / 2, PH.h * .5, PH.h, PH.h * .08); ctx.stroke();
        const bx = PH.x - 30, by = py + 6;                                    // on its dark screen: the signal bars, empty, struck through (amber)
        for (let k = 0; k < 4; k++) { ctx.fillStyle = rgba(STEEL.shade, .8); ctx.fillRect(bx + k * 16, by - 10 - k * 9, 10, 10 + k * 9); }
        ctx.strokeStyle = rgba(AMBER.lit, .95); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx - 8, by - 50); ctx.lineTo(bx + 66, by + 8); ctx.stroke(); ctx.restore(); }
      caps(ctx, 'WEAKEST STATES', ICON.xs[0], ICON.y + 50, u1, { size: 21, col: P.cream, align: 'center', spacing: .2 });
      caps(ctx, 'LISTS MISSING', ICON.xs[1], ICON.y + 50, u2, { size: 21, col: P.cream, align: 'center', spacing: .2 });
      caps(ctx, 'NO PHONE', ICON.xs[2], ICON.y + 50, u3, { size: 21, col: P.cream, align: 'center', spacing: .2 });
    } };

  // ================================================================ S5 the counter stuck · HOW DOES IT REACH ZERO IN A WAR ZONE?  (cut: mid-roll 3)
  const PLATE = { x: C08_RING.x, y: 430, w: 760, h: 250 };
  const S5 = { id: '9.07', out: { k: 'cut' },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 440, 1000, .4] });
      B.push(ctx, t, s, { amt: .03, fy: 440 });
      const g = quartIO(span(t, s.a - .35, s.a + .7)), pw = lerp(PH.h * .5, PLATE.w, g), ph = lerp(PH.h, PLATE.h, g), px = lerp(PH.x, PLATE.x, g), py = lerp(PH.y, PLATE.y, g), pr = lerp(PH.h * .08, 16, g);
      ctx.save(); ctx.fillStyle = rgba('#0b1234', .9); ctx.strokeStyle = rgba(STEEL.lit, lerp(.75, .8, g)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(px - pw / 2, py - ph / 2, pw, ph, pr); ctx.fill(); ctx.stroke(); ctx.clip();
      ctx.globalAlpha *= span(g, .45, 1);
      // the last millions: the counter stalls, its last digits flicker (it cannot count further)
      const v = 92e6 - 1.6e6 * sineIO(span(t, s.a, s.a + 1.6)), fl = Math.floor(t * 9);
      const shown = v - (v % 1000) + (prng(fl)() * 999 | 0) * (span(t, s.a + 1.4, s.a + 2) > 0 ? 1 : 0);
      const r = K.digits(ctx, shown, PLATE.x, PLATE.y + 40, 118, { align: 'center', glow: .6 });
      const flick = .55 + .45 * Math.sin(t * 31) * Math.sin(t * 17); ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = rgba('#0b1234', .5 * (1 - flick) * span(t, s.a + 1.4, s.a + 2)); ctx.fillRect(r.x1 - r.cell * 3.3, PLATE.y - 70, r.cell * 3.4, 130); ctx.restore();
      caps(ctx, 'SCENARIO · 2040 · THE LAST MILLIONS', PLATE.x, PLATE.y + PLATE.h / 2 - 24, span(t, s.a + .2, s.a + .8), { size: 18, col: GOLD.lit, align: 'center', spacing: .2 });
      ctx.restore();
      const q = s.w('reach zero');
      big(ctx, [['How does it reach ', 0], ['zero', .95]], W / 2, 720, 72, span(t, q - .25, q + .35), { align: 'center' });
      big(ctx, [['in a war zone?', 0]], W / 2, 800, 72, span(t, s.w('war zone') - .2, s.w('war zone') + .4), { align: 'center' });
    } };

  // ================================================================ S6 NOT WITH A MACHINE · 9.09 the disc goes dark and becomes a lamp
  const LAMP = { x: PLATE.x, y: PLATE.y - 40 };
  const S6 = { id: '9.08', pre: R['9.08'] - MR3,
    out: B.handOver({ lead: .3, dur: .8 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 430, 900, .32] });
      B.push(ctx, t, s, { amt: .03, fy: 430 });
      const r9 = s.r('9.09'), dark = sineIO(span(t, r9 - .1, r9 + 1)), warm = sineIO(span(t, r9 + 1.1, r9 + 2.2));
      const dim = 1 - .45 * span(t, s.w('a machine') - .1, s.w('a machine') + .8);
      K.machine(ctx, LAMP.x, PLATE.y, 92 * lerp(1, .55, dark), t, { think: .3, a: dim * (1 - dark) });
      ctx.save(); ctx.globalAlpha *= dark * (1 - warm); ctx.fillStyle = '#060a20'; ctx.beginPath(); ctx.arc(LAMP.x, lerp(PLATE.y, LAMP.y, dark), 52, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(STEEL.shade, .6); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      if (warm > 0) lamp(ctx, LAMP.x, LAMP.y, t, warm);
      big(ctx, [['Not with a ', 0], ['machine.', 0]], W / 2, 760, 80, span(t, s.a + .05, s.a + .6) * (1 - span(t, r9 - .2, r9 + .2)), { align: 'center', col: CYAN.core });
      caps(ctx, "A.I. CAN'T END A WAR", W / 2, 760, span(t, r9 + .1, r9 + .7), { size: 26, col: P.cream, align: 'center', spacing: .24 });
    } };
  // the lamp: a warm round light hanging on a thin line (the disc's place), its cone and pool
  function lamp(ctx, x, y, t, u, spread = 1, cone = 1) {
    ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = rgba(STEEL.shade, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, -40); ctx.lineTo(x, y - 40); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= u; ctx.fillStyle = lin(ctx, 0, Math.max(0, y), 0, 820, [[0, rgba(K.SUN.hot, .26 * cone)], [1, rgba(K.SUN.gold, .04)]]);
    ctx.beginPath(); ctx.moveTo(x - 40, y + 10); ctx.lineTo(x + 40, y + 10); ctx.lineTo(x + 520 * spread, 820); ctx.lineTo(x - 520 * spread, 820); ctx.closePath(); ctx.fill(); ctx.restore();
    halo(ctx, x, y, 260, .5 * u, rgba(K.SUN.hot, 1), K.SUN.core);
    ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = K.rad(ctx, x - 10, y - 12, 56, [[0, K.SUN.core], [.5, K.SUN.hot], [1, K.SUN.gold]]); ctx.beginPath(); ctx.arc(x, y, 46 * (1 + .015 * Math.sin(t * 2.1)), 0, 7); ctx.fill(); ctx.restore();
    B.pool(ctx, x, 812, 760, u, K.SUN.hot, .2);
  }

  // ================================================================ S7 WOW: PEOPLE · PEACE (two groups meet in the lamp's light)
  const S7 = { id: '9.10', out: B.handOver({ lead: .3, dur: .9 }),
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 600, 1100, .5], low: mixHex(P.ind0, '#3a2a40', .3) });
      const z = B.push(ctx, t, s, { amt: .05, fy: 520 }); void z;
      lamp(ctx, LAMP.x, LAMP.y, t, 1);
      const meet = sineIO(span(t, s.a - .2, s.a + 1.6)), reach = sineIO(span(t, s.w('people') - .3, s.w('people') + .8)), glow = span(t, s.w('peace') - .2, s.w('peace') + .6);
      const L = [[-300, 250, 1, 1], [-410, 236, 1, 2], [-500, 258, 1, 3]], Rr = [[300, 246, -1, 4], [405, 262, -1, 5], [510, 240, -1, 6]];
      [...L, ...Rr].forEach(([dx, h, dir, sd], i) => { const first = i === 0 || i === 3, x = LAMP.x + dx * lerp(1.5, 1, meet) + (first ? -dir * -110 * reach * 0 : 0);
        const arm = first ? [lerp(.25, 1.42, reach), lerp(.12, 1.55, reach)] : [.2 + .05 * Math.sin(t + i), .1];
        K.person(ctx, x, 812, h, { pose: 'stand', dir, long: sd % 2 === 0, look: .15 + .05 * Math.sin(t * .7 + i), light: dir, rim: K.SUN.hot, armR: arm }); });
      halo(ctx, LAMP.x, 812 - 150, 200, .55 * reach * (.8 + .2 * Math.sin(t * 2)), rgba(K.SUN.hot, 1), K.SUN.core);
      big(ctx, [['People', .2], [' · ', 0], ['peace', .95]], W / 2, 220, 104, span(t, s.w('people') - .1, s.w('people') + .45), { align: 'center' });
      halo(ctx, W / 2, 560, 900, .18 * glow, rgba(K.SUN.hot, 1), K.SUN.core);
    } };

  // ================================================================ S8 where peace holds, the tools already exist (scan ring · phone · coin)
  const SCAN = { x: 640, y: 470, r: 84 };
  const S8 = { id: '9.11',
    out: { k: 'fn', lead: .35, dur: 1.2, fn: (ctx, u, dA, dB, t) => {   // the scan ring's sweep stretches into the forecast line of the river chart
      dB(ctx); ctx.save(); ctx.globalAlpha = 1 - sineIO(span(u, 0, .55)); dA(ctx); ctx.restore();
      const e = sineIO(u); ctx.save(); ctx.globalAlpha = 1 - span(u, .75, 1); ctx.strokeStyle = CYAN.body; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath();
      ctx.moveTo(lerp(SCAN.x, RIV.x, e), lerp(SCAN.y, RIV.y + RIV.h * .8, e)); ctx.lineTo(lerp(SCAN.x + SCAN.r, RIV.x + RIV.w * .55, e), lerp(SCAN.y, RIV.y + RIV.h * .35, e)); ctx.stroke(); ctx.restore();
    } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 600, 1100, .48], low: mixHex(P.ind0, '#3a2a40', .3) });
      B.push(ctx, t, s, { amt: .03, fy: 520 });
      const sp = sineIO(span(t, s.a - .3, s.a + 1.8));                // the pool spreads: the lamp rises out of the picture, its light widens
      lamp(ctx, LAMP.x, lerp(LAMP.y, -160, sp), t, 1 - .3 * sp, lerp(1, 2.2, sp), 1 - .8 * sp); B.pool(ctx, W / 2, 800, lerp(760, 1300, sp), .9 * sp, K.SUN.hot, .24);
      K.people(ctx, t, { x0: lerp(560, 300, sp), x1: lerp(1360, 1620, sp), y: 812, h: 232, n: 6, seed: 92, look: .1 });
      const tu = span(t, s.w('the tools') - .3, s.w('the tools') + .9), e = (k) => expoOut(span(tu, k * .18, .6 + k * .18));
      // the scan ring (cyan, sweeping), a phone, a coin float into the light
      const k0 = e(0); if (k0 > 0) { const y = lerp(260, SCAN.y, k0); ctx.save(); ctx.globalAlpha *= k0; ctx.strokeStyle = CYAN.body; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(SCAN.x, y, SCAN.r, 0, 7); ctx.stroke();
        const a = t * 2.2; ctx.beginPath(); ctx.moveTo(SCAN.x, y); ctx.lineTo(SCAN.x + Math.cos(a) * SCAN.r, y + Math.sin(a) * SCAN.r); ctx.stroke(); ctx.restore(); halo(ctx, SCAN.x, y, 160, .3 * k0, rgba(CYAN.body, 1), CYAN.core); }
      const k1 = e(1); if (k1 > 0) K.miniPhone(ctx, W / 2, lerp(250, 450, k1), 150, t, { lit: 1, a: k1, rot: -.05, text: 'PAID' });
      const k2 = e(2); if (k2 > 0) K.coin(ctx, 1280, lerp(240, 470, k2), 62, t, { a: k2 });
      caps(ctx, 'FIND', SCAN.x, 610, span(tu, .3, .7), { size: 20, col: CYAN.body, align: 'center', spacing: .3 });
      caps(ctx, 'PAY', W / 2, 610, span(tu, .5, .9), { size: 20, col: P.cream, align: 'center', spacing: .3 });
      caps(ctx, 'FLOOR', 1280, 610, span(tu, .7, 1), { size: 20, col: GOLD.lit, align: 'center', spacing: .3 });
      big(ctx, [['The tools ', 0], ['already exist', .9]], W / 2, 200, 84, span(t, s.w('already exist') - .1, s.w('already exist') + .45), { align: 'center' });
    } };

  // ================================================================ S9 NIGERIA (KOGI) 2024 · the forecast, the payments, the peak · 9.13 · 9.14
  const S9 = { id: '9.12', out: { k: 'fn', lead: .25, dur: 1.0, fn: (ctx, u, dA, dB) => { dB(ctx); ctx.save(); ctx.globalAlpha = 1 - sineIO(span(u, 0, .8)); dA(ctx); ctx.restore(); } },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [900, 480, 1100, .42] });
      B.push(ctx, t, s, { amt: .02, fy: 480 });
      const r13 = s.r('9.13'), r14 = s.r('9.14');
      const f = sineIO(span(t, s.a - .2, s.w('flood forecast') + 1.2)), u = sineIO(span(t, s.w('flood forecast') + .4, s.we('the flood') + .6)), pay = span(t, s.w('pay thousands') - .2, s.w('weeks before') + .8);
      // the water under the river line (so the level reads as a river, not a graph line)
      if (u > 0) { const lvl = (p) => .12 + .78 * Math.exp(-(((p - RIV.peak) / .16) ** 2)) + .03 * Math.sin(p * 30), by = RIV.y + RIV.h;
        ctx.save(); ctx.fillStyle = lin(ctx, 0, RIV.y, 0, by, [[0, rgba(STEEL.base, .26)], [1, rgba(STEEL.base, .05)]]); ctx.beginPath(); ctx.moveTo(RIV.x, by);
        for (let i = 0; i <= 100 * u; i++) { const p = i / 100; ctx.lineTo(RIV.x + RIV.w * p, by - RIV.h * lvl(p)); } ctx.lineTo(RIV.x + RIV.w * Math.floor(100 * u) / 100, by); ctx.closePath(); ctx.fill(); ctx.restore(); }
      K.riverChart(ctx, t, { x: RIV.x, y: RIV.y, w: RIV.w, h: RIV.h, u, f, pay, paid: RIV.paid, n: RIV.n, peak: RIV.peak });
      // 9.13 the unpaid stay grey, amber-edged · 9.14 the paid ones glow
      const ex = span(t, s.w('not everyone') - .2, s.w('not everyone') + .6), gl = span(t, r14 - .1, r14 + .6);
      RIV_DOTS().forEach(([x, y], i) => { if (gl > 0) { halo(ctx, x, y, 26, .55 * gl * (.85 + .15 * Math.sin(t * 3 + i)), rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = rgba(GOLD.core, .9 * gl); ctx.beginPath(); ctx.arc(x, y, 6 + 1.5 * gl, 0, 7); ctx.fill(); } });
      if (ex > 0) { const pw = RIV.x + RIV.w * (RIV.peak - .2); for (let i = 0; i < RIV.n; i++) if (i / RIV.n >= RIV.paid) { const x = pw - 40 - (i % 12) * 22, y = RIV.y + RIV.h + 40 + Math.floor(i / 12) * 22;
        ctx.strokeStyle = rgba(AMBER.lit, .8 * ex); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.stroke(); } }
      // the locator: Nigeria, Kogi (in the chart's empty upper left)
      const nu = span(t, s.w('Nigeria') - .2, s.w('Nigeria') + .6), Pn = B.fitGeo('nigeria', [RIV.x + 20, RIV.y + 40, 170, 140]);
      B.outlineSmooth(ctx, 'nigeria', Pn, { a: nu, fill: rgba(STEEL.shade, .45), stroke: rgba(STEEL.lit, .7), lw: 1.5 });
      const [kx, ky] = Pn(6.7, 7.8); K.pin(ctx, kx, ky, t, { u: span(nu, .4, 1), r: 6, col: GOLD.lit, label: 'KOGI', size: 16 });
      caps(ctx, 'A.I. FLOOD FORECAST + CASH', RIV.x, 210, span(t, s.w('flood forecast') - .1, s.w('flood forecast') + .6), { size: 22, col: CYAN.body, spacing: .18 });
      // the captions beside the dots, one set at a time
      const CX = RIV.x + RIV.w * (RIV.peak - .2) + 10, c1 = span(t, s.w('weeks before') - .1, s.w('weeks before') + .6) * (1 - span(t, r13 - .3, r13)), c2 = span(t, r13 + .05, r13 + .55) * (1 - span(t, r14 - .3, r14)), c3 = span(t, r14 + .05, r14 + .5);
      const set = (a, l1, l2, src, col) => { if (a <= 0) return; caps(ctx, l1, CX, 690, a, { size: 21, col, spacing: .14 }); caps(ctx, l2, CX, 720, a, { size: 21, col, spacing: .14 }); caps(ctx, src, CX, 752, a, { size: 15, col: INK.sub, spacing: .14 }); };
      set(c1, '3,250 OF ≈ 4,650 PAID', '2+ WEEKS BEFORE THE PEAK', 'GIVEDIRECTLY, SELF-REPORTED', GOLD.lit);
      set(c2, 'NOT EVERYONE IN TIME', 'CRITICS REPORT EXCLUSIONS', 'THE NEW HUMANITARIAN 2026', AMBER.lit);
      set(c3, 'BUT MOST WERE:', '3,250 OF ≈ 4,650', 'GIVEDIRECTLY, SELF-REPORTED', GOLD.lit);
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8, S9];
}
