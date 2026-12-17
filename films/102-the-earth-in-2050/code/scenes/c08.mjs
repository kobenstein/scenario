// Film 102 · c08 ACT 6: ABUNDANCE FROM BELOW (6.01–6.11).
// S601 '6.01' (PULL from c07's dawn path: the field shrinks into a window on the map) PAKISTAN with the Indus and the five rivers of the
//      Punjab; the Punjab lights up · 6.02 the camera pushes to the window over MURIDKE: KARAMAT ALI · RICE FARMER
//                                                                   carrier: PORTAL into the window →
// S603 '6.03' THE FARM: the pump house at his well, rice paddies, a dozen cows and buffaloes; they walk away down the path (12 ·
//      COWS & BUFFALOES) and where they stood solar panels rise (SOLAR PANELS); a cable runs to the pump, the water flows
//                                                                   carrier: PULL back into the window on the map →
// S604 '6.04' the map: the window closes into one point of light; from Muridke out, points light up across Pakistan and the count rolls
//      with them (≈ 400,000 PUMPS SWITCHED TO SOLAR, all of Pakistan, Reuters) · 6.05 the map tips back and every point rises as a
//      column of light: ABUNDANCE · BUILT FROM BELOW              carrier: PORTAL into the light at Muridke →
// S606 '6.06' the fields under the sun: a bill floats down and is struck: NO BILL; the pumps run harder: MORE PUMPING · 6.07 the camera
//      sinks into the cross-section: the water table falls toward the critical depth (60 FT): SINKING (area below 60 ft +25 % since
//      2020) · 6.08 researchers at recharge wells, gold arrows run down, the table lifts a little: RECHARGE · 6.09 the cross-section
//      narrows to one column, NATURE (low), beside a column of light, ENERGY (full): ≠ · 6.10 a gold frame closes round the NATURE
//      column: LIMITS OF ITS OWN · 6.11 the frame rounds into a ring round the Earth, the taken half in ash
//                                                                   → HARD CUT at mid-roll 3 (the ring → the turtle's shell, c09)
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f102_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { cloud } from './c06.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, back, big, caps, GOLD, CYAN, AMBER, INK, STEEL, LEAF, ASH, DRY, SEA, PAPER, mixHex, prng } = K;
const { lab, env } = K;

// ======================================================================= the map (S601, S604)
export const FP = K.mapFrame({ lon0: 60.4, lon1: 78.6, lat0: 23.3, lat1: 37.3 }, [470, 90, 980, 720]);
const MUR = FP.P(74.26, 31.80);
const PUNJAB = [[73.4, 33.9], [73.7, 33.3], [74.6, 32.8], [75.35, 32.3], [74.6, 31.6], [74.55, 31.0], [73.9, 30.4], [73.3, 29.7], [72.6, 28.9], [71.6, 28.2],
  [70.6, 27.9], [69.9, 28.3], [69.4, 28.8], [69.7, 29.6], [70.0, 30.2], [70.2, 31.0], [70.8, 31.6], [71.2, 32.4], [71.6, 33.0], [72.3, 33.8], [72.9, 33.9]];
const RIVERS = [   // the Indus and the five rivers of the Punjab (approximate courses), [width, points]
  [3.2, [[77.0, 34.9], [76.0, 35.2], [75.4, 35.5], [74.6, 35.75], [73.9, 35.45], [73.2, 35.1], [72.8, 34.4], [72.7, 34.05], [72.25, 33.9], [71.85, 33.3], [71.55, 32.95], [71.2, 32.3],
    [70.9, 31.8], [70.75, 31.2], [70.65, 30.6], [70.45, 29.6], [70.1, 28.9], [69.6, 28.35], [68.85, 27.7], [68.4, 26.9], [68.2, 26.2], [68.4, 25.4], [68.0, 24.9], [67.6, 24.3], [67.3, 24.0]]],
  [2, [[73.75, 33.9], [73.65, 33.2], [73.35, 32.95], [72.95, 32.55], [72.6, 32.0], [72.15, 31.15]]],
  [2, [[74.95, 32.85], [74.45, 32.6], [73.8, 32.2], [73.2, 31.75], [72.6, 31.4], [72.15, 31.15], [71.65, 30.45], [71.3, 29.75], [71.05, 29.35]]],
  [2, [[75.2, 32.45], [74.6, 31.85], [74.25, 31.55], [73.7, 31.2], [73.0, 30.85], [72.4, 30.55], [71.9, 30.65]]],
  [2, [[74.6, 31.1], [74.0, 30.6], [73.4, 30.1], [72.8, 29.7], [72.1, 29.45], [71.6, 29.35], [71.05, 29.35], [70.75, 29.1], [70.45, 28.95]]],
].map(([w, pts]) => [w, pts.map(([lo, la]) => FP.P(lo, la))]);
const PJL = FP.P(71.3, 29.55), PKL = FP.P(66.3, 28.4);
// pumps on solar: seeded points in Pakistan, dense on the plains of the Indus (Punjab, Sindh), sparse elsewhere; sorted outward from Muridke
const inRings = (lon, lat, rings) => { let c = false; for (const r of rings) for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) { const xi = r[i], yi = r[i + 1], xj = r[j], yj = r[j + 1]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) c = !c; } return c; };
const DOTS = (() => {
  const rings = K.SHAPES.PAK.rings, r = prng(602), out = [];
  const blobs = [[73.2, 31.2, 1.3, .9, .36], [72.0, 30.2, 1.1, .8, .18], [71.0, 29.0, .7, .6, .08], [68.7, 26.8, .55, 1.3, .14], [68.3, 25.2, .5, .5, .06], [72.0, 34.0, .45, .3, .05], [67.2, 29.9, .7, .6, .07], [73.3, 32.9, .5, .3, .06]];
  const tot = blobs.reduce((s, b) => s + b[4], 0), g = () => { let u = 0; for (let i = 0; i < 4; i++) u += r(); return (u - 2) / .58; };
  while (out.length < 1500) {
    let pick = r() * tot, b = blobs[0]; for (const bb of blobs) { if ((pick -= bb[4]) <= 0) { b = bb; break; } }
    const lon = b[0] + g() * b[2], lat = b[1] + g() * b[3]; if (!inRings(lon, lat, rings)) continue;
    const [x, y] = FP.P(lon, lat); out.push({ x, y, d: Math.hypot(x - MUR[0], y - MUR[1]) + 70 * r(), h: 22 + 78 * r() ** 1.6, ph: r() * 6.28 });
  }
  out.sort((p, q) => p.d - q.d); out.forEach((p, i) => { p.k = i / out.length; }); out[0].x = MUR[0]; out[0].y = MUR[1];
  return out;
})();
function mapBase(ctx, z, o = {}) {
  const pk = o.pk ?? 1;
  K.mapDraw(ctx, FP, { land: '#151d52', landA: .95, shapes: [['IND', rgba('#141b4c', 1), rgba(STEEL.lit, .1), 1], ['CHN', rgba('#141b4c', 1), rgba(STEEL.lit, .08), 1], ['PAK', rgba('#22317a', .95), rgba(GOLD.lit, .5 * pk), 1]], lw: 1.6 / z });
  const pj = clamp(o.pj ?? 0);
  if (pj > 0) {
    ctx.beginPath(); PUNJAB.forEach(([lo, la], i) => { const [x, y] = FP.P(lo, la); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath();
    ctx.fillStyle = rgba(LEAF.shade, .5 * pj); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .55 * pj); ctx.lineWidth = 1.6 / z; ctx.setLineDash([6 / z, 5 / z]); ctx.stroke(); ctx.setLineDash([]);
  }
  const rv = clamp(o.rv ?? 1);
  if (rv > 0) for (const [w, pts] of RIVERS) {
    ctx.strokeStyle = rgba(SEA.lit, .7); ctx.lineWidth = w / z * 1.1; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    const n = pts.length - 1, m = n * sineIO(rv); for (let i = 0; i <= Math.ceil(m); i++) { const k = Math.min(i, m), i0 = Math.floor(k), f = k - i0, p = pts[i0], q = pts[Math.min(n, i0 + 1)], x = lerp(p[0], q[0], f), y = lerp(p[1], q[1], f); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
  }
}
// the window over Muridke: a pill (16:9 at its middle) on a gold stem, showing the farm live; P = screen point, r = half height
const lensRect = (P, r) => { const h = 2 * r, w = h * W / H; return [P[0] - w / 2, P[1] - 26 - h, w, h]; };
function lens(ctx, t, P, r, u, content) {
  if (u <= 0) return; const e = expoOut(clamp(u)), [x, y, w, h] = lensRect(P, r), cx = x + w / 2, cy = y + h / 2;
  ctx.save(); K.halo(ctx, P[0], P[1], 30, .6 * e, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(P[0], P[1], 5.5, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .9 * e); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.lineTo(P[0], lerp(P[1], y + h, e)); ctx.stroke();
  const ww = w * e, hh = h * e; ctx.beginPath(); ctx.roundRect(cx - ww / 2, cy - hh / 2 + (1 - e) * h / 2, ww, hh, r * e); ctx.save(); ctx.clip();
  const k = h / H; ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2); content(ctx); ctx.restore();
  ctx.strokeStyle = rgba(GOLD.lit, .95 * e); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.restore();
}

// ======================================================================= the farm (S603, and inside the window of S601 / S604)
// side view, close: the farmyard (dry ground) between rice paddies; the pump house at his well; the herd; Karamat Ali; panels later
const HZF = 430, PUMPF = [1290, 772], PANELS = [880, 670, 460, 250];
const HERD = (() => { const r = prng(71), L = []; for (let i = 0; i < 12; i++) { const row = i % 2; L.push({ x: (row ? 200 : 250) + Math.floor(i / 2) * 124 + 24 * r(), y: row ? 836 : 750, s: row ? .95 : .8, col: r() < .55 ? '#262a4c' : '#55536c', ph: r() * 6 }); } L.sort((p, q) => p.x - q.x); L.forEach((p, i) => { p.go = i * .07; }); return L; })();
const PADDY = (() => { const r = prng(73), L = []; const n = 7; for (let k = 0; k < n; k++) { const y0 = HZF + (H + 80 - HZF) * (k / n) ** 1.9, y1 = HZF + (H + 80 - HZF) * ((k + 1) / n) ** 1.9, sp = lerp(22, 80, k / n), pl = []; for (let x = -60 + r() * sp; x < W + 60; x += sp * (.8 + .4 * r())) pl.push([x, r()]); L.push({ y0, y1, pl }); } return L; })();
const TREES = (() => { const r = prng(74), L = []; for (let x = -40; x < W + 40; x += 16 + 26 * r()) L.push([x, 12 + 20 * r(), r()]); return L; })();
const CHANNEL = (() => { const ch = new Path2D(); ch.moveTo(1500, 776); ch.quadraticCurveTo(1640, 800, 1700, 900); ch.quadraticCurveTo(1760, 1000, 1980, 1040); return ch; })();
const YARD = [[-40, 690], [180, 668], [700, 650], [1180, 640], [1460, 652], [1560, 700], [1600, 1120], [-40, 1120]];
function farmWorld(ctx, t, st) {
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, HZF, [[0, '#17215c'], [.55, '#3a4790'], [.86, '#a6809a'], [1, '#f0c088']]); ctx.fillRect(-W, -H, W * 3, HZF + H);
  K.stars(ctx, 77, 18, t, [0, 0, W, 160], .18);
  Q.sun(ctx, 1600, 190 - 40 * (st.sun ?? 0), 40, t, { a: .95 });
  for (const [x, h, k] of TREES) { ctx.fillStyle = mixHex(LEAF.deep, '#2a3e4a', k * .5); ctx.beginPath(); ctx.ellipse(x, HZF - h * .4, h * .9, h * .6, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#1d3a2c'; ctx.fillRect(-W, HZF, W * 3, H * 2);
  // paddies: flooded bands to the horizon, the sky in the water, rows of rice seedlings
  for (const { y0, y1, pl } of PADDY) {
    const d = (y1 - y0);
    ctx.fillStyle = K.lin(ctx, 0, y0, 0, y1, [[0, rgba('#8a86b0', .5)], [1, rgba('#3a4790', .55)]]); ctx.fillRect(-W, y0 + d * .14, W * 3, d * .8);
    ctx.fillStyle = DRY.shade; ctx.fillRect(-W, y0, W * 3, Math.max(1.5, d * .09));
    ctx.strokeStyle = LEAF.base; ctx.lineWidth = Math.max(1, d * .03); ctx.lineCap = 'round';
    ctx.beginPath(); for (const [x, k] of pl) { const yy = y0 + d * (.35 + .5 * k), hh = d * (.3 + .2 * k), sw = Math.sin(t * .9 + x * .02) * d * .05; ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + sw * .4, yy - hh * .6, x + sw, yy - hh); } ctx.stroke();
    const gl = Math.sin(t * .5 + y0 * .05); if (gl > .2) { ctx.fillStyle = rgba('#fff2c4', .12 * gl); ctx.fillRect(1560 - d * 4, y0 + d * .5, d * 8, Math.max(1, d * .05)); }
  }
  // the yard: dry ground where the herd stands and the panels will rise
  ctx.fillStyle = K.lin(ctx, 0, 640, 0, H, [[0, '#5a4630'], [.35, DRY.shade], [1, '#3a2c22']]); ctx.beginPath(); YARD.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(DRY.lit, .12); ctx.beginPath(); ctx.ellipse(620, 900, 560, 70, 0, 0, 7); ctx.fill();
  // the water channel from the pump into the paddies (empty: a dark furrow; running: water)
  const run = clamp(st.run ?? 0), ch = CHANNEL;
  ctx.strokeStyle = '#3a3040'; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.stroke(ch);
  if (run > 0) { ctx.strokeStyle = rgba(SEA.lit, .9 * run); ctx.lineWidth = 20; ctx.stroke(ch); ctx.strokeStyle = rgba(SEA.core, .7 * run); ctx.lineWidth = 4; ctx.setLineDash([26, 40]); ctx.lineDashOffset = -t * 150; ctx.stroke(ch); ctx.setLineDash([]); }
  Q.pumpHouse(ctx, PUMPF[0], PUMPF[1], 1.6, t, { run });
  if ((st.pumpGlow ?? 0) > 0) K.halo(ctx, PUMPF[0], PUMPF[1] - 90, 210, .45 * st.pumpGlow, AMBER.base, AMBER.core);
  // the herd: grazing, then walking off to the left (sold), a little smaller as they go
  for (const a of HERD) {
    const tau = Math.max(0, (st.herd ?? -1) - a.go), x = a.x - 400 * tau - 40 * tau * tau; if (x < -260) continue;
    Q.cow(ctx, x, a.y - 22 * Math.min(tau, 3), a.s * (1 - .07 * Math.min(tau, 3)), tau > 0 ? t * 1.7 : t * .2, { dir: -1, walk: tau > 0 ? 1 : .12, ph: a.ph, col: a.col });
  }
  // the panels rise where the herd stood (right to left, behind the last animal); the cable runs to the pump
  PANELS.forEach((x, i) => { const p = st.panel ? st.panel(i) : 0; if (p <= 0) return; const e = back(clamp(p)); ctx.save(); ctx.translate(x, 866); ctx.scale(1, Math.max(.02, e)); Q.solarPanel(ctx, 0, 0, 196, t + i, { a: clamp(p * 3) }); ctx.restore(); });
  if ((st.wire ?? 0) > 0) Q.wire(ctx, [930, 846], [PUMPF[0] - 96, PUMPF[1] - 12], st.wire, { sag: 16, lw: 3.5, glow: run });
  // Karamat Ali by his pump house
  K.person(ctx, 1100, 842, 262, { pose: 'look', dir: -1, light: 1, look: .15 + .1 * Math.sin(t * .4) });
}
export default function c08(Tm, R) {
  const at = (ph, row, d = .5) => { try { return Tm.G(ph, 0, R[row] - .05); } catch { return R[row] + d; } };
  const MR3 = Tm.MR(3);

  // ----------------------------------------------------------------- farm state (one function of t, shared by S601's window, S603, S604's window)
  const a603 = R['6.03'] - .4, tPump = at('pump', '6.03'), tSold = at('sold', '6.03'), tDozen = at('dozen', '6.03'), tCows = at('cows', '6.03');
  const tBought = at('bought', '6.03'), tSolar = at('solar', '6.03'), tPanels = at('panels', '6.03');
  const cam603 = (t) => ({ z: 1 + .05 * sineIO(span(t, a603, R['6.04'] + 1)), fx: 760, fy: 700 });
  const farmState = (t) => ({
    sun: span(t, R['6.01'], R['6.05']), herd: t - tSold, pumpGlow: env(t, tPump - .1, tSold + .2, .4, .6),
    panel: (i) => span(t, tBought + i * .13, tBought + i * .13 + .6), wire: span(t, tPanels - .1, tPanels + .5), run: span(t, tPanels + .3, tPanels + 1.0),
  });
  const farmView = (ctx, t) => { const c = cam603(t); ctx.save(); K.zoomAt(ctx, c.z, c.fx, c.fy); farmWorld(ctx, t, farmState(t)); ctx.restore(); };

  // ================================================================ S601 THE MAP: PUNJAB, PAKISTAN · KARAMAT ALI NEAR MURIDKE
  const a601 = R['6.01'] - .4, t602 = R['6.02'], tPak = at('Pakistan', '6.01'), tMur = at('Muridke', '6.02');
  const cam601 = (t) => Q.chain(t, { z: 1.3, cx: MUR[0] - 40, cy: MUR[1] + 70 }, [[a601 + .15, 1.8, { z: 1.0, cx: 960, cy: 450 }, sineIO], [t602 - .1, 3.2, { z: 2.15, cx: MUR[0] - 70, cy: MUR[1] + 30 }, quartIO]]);
  const r601 = (t) => lerp(46, 76, quartIO(span(t, t602 - .1, t602 + 3.1)));
  const scr = (c, x, y) => [960 + (x - c.cx) * c.z, 540 + (y - c.cy) * c.z];
  const win601 = (t) => { const c = cam601(t); return lensRect(scr(c, ...MUR), r601(t)); };
  const mapBg = (ctx) => { ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#0a1036'], [1, '#131b4c']]); ctx.fillRect(-W, -H, W * 3, H * 3); };
  const S601 = { id: '6.01', pre: .4,
    draw(ctx, t, s) {
      const c = cam601(t); mapBg(ctx);
      ctx.save(); ctx.translate(960, 540); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy);
      mapBase(ctx, c.z, { pj: span(t, R['6.01'] - .15, R['6.01'] + .6), rv: span(t, a601, a601 + 1.6) }); ctx.restore();
      const out = 1 - span(t, t602 + .4, t602 + 1.4);
      lab(ctx, 'PUNJAB', ...scr(c, PJL[0], PJL[1]), span(t, R['6.01'] + .05, R['6.01'] + .5) * out, { size: 24, col: GOLD.lit });
      lab(ctx, 'PAKISTAN', ...scr(c, PKL[0], PKL[1]), span(t, tPak - .1, tPak + .4) * out, { size: 30, col: P.cream, spacing: .3 });
      const M = scr(c, ...MUR), r = r601(t);
      lens(ctx, t, M, r, 1, (cc) => farmView(cc, t));
      const [lx, ly, lw, lh] = lensRect(M, r);
      caps(ctx, 'MURIDKE', lx + lw + 20, ly + lh / 2 + 9, span(t, tMur - .1, tMur + .4), { size: 26, col: P.cream, align: 'left', spacing: .2 });
      K.nameC(ctx, 'Karamat Ali', 'RICE FARMER · PUNJAB', 520, 700, span(t, t602 - .05, t602 + .6), { size: 84 });
    },
    out: { k: 'portal', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .1, fadeTo: .45, radius: 76, win: (t) => win601(t) } };

  // ================================================================ S603 THE FARM: A DOZEN COWS AND BUFFALOES → SOLAR PANELS
  const S603 = { id: '6.03', pre: .4,
    draw(ctx, t, s) {
      farmView(ctx, t);
      const c = cam603(t), sp = (x, y) => [c.fx + (x - c.fx) * c.z, c.fy + (y - c.fy) * c.z];
      const u12 = span(t, tDozen - .12, tDozen + .45) * (1 - span(t, tBought - .35, tBought + .05));
      big(ctx, [['12', .7]], 560, 318, 128, u12, { align: 'center' });
      lab(ctx, 'COWS & BUFFALOES', 560, 376, span(t, tCows - .1, tCows + .4) * (1 - span(t, tBought - .35, tBought + .05)), { size: 24, col: P.cream });
      lab(ctx, 'SOLAR PANELS', 560, 376, span(t, tSolar - .1, tSolar + .4), { size: 28 });
      const [px, py] = sp(PUMPF[0], PUMPF[1] - 236); lab(ctx, 'HIS WELL', px, py, env(t, tPump - .05, tSold, .4, .4), { size: 22, col: P.cream });
    },
    out: { k: 'pull', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 76, win: (t) => win604(t) } };

  // ================================================================ S604 ≈ 400,000 PUMPS ON SOLAR · ABUNDANCE, BUILT FROM BELOW
  const a604 = R['6.04'] - .4, tFour = at('four', '6.04'), tSun4 = at('sunlight', '6.04'), tAb = at('abundance', '6.05'), tBuilt = at('built', '6.05');
  const tT0 = R['6.05'] - .35;
  const cam604 = (t) => Q.chain(t, { z: 2.15, cx: MUR[0] - 70, cy: MUR[1] + 30 }, [[a604 + .25, 2.2, { z: 1.0, cx: 960, cy: 450 }, sineIO], [tT0, 1.5, { z: 1.45, cx: 1030, cy: 470 }, quartIO]]);
  const tilt604 = (t) => quartIO(span(t, tT0, tT0 + 1.4));
  const proj604 = (t) => { const c = cam604(t), k = tilt604(t), sy = lerp(1, .36, k), py = lerp(540, 712, k); return { c, k, sy, py, P: (x, y) => [960 + (x - c.cx) * c.z, py + (y - c.cy) * c.z * sy] }; };
  const lensU604 = (t) => 1 - span(t, tFour + .15, tFour + 1.0);
  function win604(t) { const pr = proj604(t); return lensRect(pr.P(...MUR), 76); }
  const dotT = (k) => lerp(tFour + .2, tSun4, Math.pow(k, .75));
  const SHEET = [440, 70, 1040, 760];
  const S604 = { id: '6.04', pre: .4,
    draw(ctx, t, s) {
      const pr = proj604(t), { c, k, sy, py } = pr; mapBg(ctx);
      // 6.05: the map tips back like a sheet on a table; behind its far edge a warm horizon
      const [fx0, fy0] = pr.P(SHEET[0], SHEET[1]), [fx1, fy1] = pr.P(SHEET[0] + SHEET[2], SHEET[1] + SHEET[3]);
      if (k > 0) { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = K.lin(ctx, 0, fy0 - 340, 0, fy0 + 60, [[0, rgba('#0a1036', 0)], [.6, rgba('#5a3f6e', .5)], [.85, rgba(AMBER.shade, .62)], [.88, rgba(AMBER.base, .5)], [.9, rgba('#2a2450', .5)], [1, rgba('#0a1036', 0)]]); ctx.fillRect(0, fy0 - 340, W, 400); K.stars(ctx, 61, 50, t, [0, 0, W, fy0 - 200], .35); ctx.restore(); }
      ctx.save();
      if (k > 0) { const ck = sineIO(k); ctx.beginPath(); ctx.rect(lerp(-W, fx0, ck), lerp(-H, fy0, ck), lerp(W * 3, fx1 - fx0, ck), lerp(H * 3, fy1 - fy0, ck)); ctx.clip(); }
      ctx.translate(960, py); ctx.scale(c.z, c.z * sy); ctx.translate(-c.cx, -c.cy); mapBase(ctx, c.z, { pj: 1 - .6 * span(t, tFour, tFour + 2), rv: 1 }); ctx.restore();
      if (k > 0) { ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = rgba(GOLD.lit, .35); ctx.lineWidth = 2; ctx.strokeRect(fx0, fy0, fx1 - fx0, fy1 - fy0); ctx.fillStyle = rgba('#05081c', .6); ctx.fillRect(fx0, fy1, fx1 - fx0, 10); ctx.restore(); }
      // points of light, outward from Muridke; then each rises as a column
      const n = DOTS.length; let lit = 0;
      for (let i = 0; i < n; i++) {
        const d = DOTS[i], t0 = dotT(d.k); if (t < t0) continue; lit++;
        const [x, y] = pr.P(d.x, d.y), f = span(t, t0, t0 + .45);
        if (f < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.core, .35 * (1 - f)); ctx.beginPath(); ctx.arc(x, y, 2 + 8 * f, 0, 7); ctx.fill(); ctx.restore(); }
        const cu = i % 2 ? 0 : expoOut(span(t, tAb - .4 + d.k * 1.1, tAb + .3 + d.k * 1.1));
        if (cu > 0) { const hh = d.h * 1.25 * cu * (1 + .06 * Math.sin(t * 1.3 + d.ph)); ctx.fillStyle = rgba(GOLD.lit, .3); ctx.fillRect(x - .9, y - hh, 1.8, hh); ctx.fillStyle = rgba(GOLD.core, .75); ctx.fillRect(x - 1.4, y - hh - 1.4, 2.8, 2.8); }
        ctx.fillStyle = rgba(GOLD.lit, .8); ctx.fillRect(x - 1.3, y - 1.3 * sy, 2.6, 2.6 * sy + .4);
      }
      lens(ctx, t, pr.P(...MUR), 76, lensU604(t), (cc) => farmView(cc, t));
      // the count rolls with the points (each point ≈ 270 pumps)
      const fo = 1 - span(t, tT0 + .05, tT0 + .5), cu = span(t, tFour - .15, tFour + .35) * fo, v = Math.round(400000 * lit / n / 1000) * 1000;
      if (cu > 0) { big(ctx, [['≈ ' + v.toLocaleString('en-US'), .7]], 300, 392, 88, cu, { align: 'center' }); lab(ctx, 'PUMPS SWITCHED TO SOLAR', 300, 446, span(t, tFour + .2, tFour + .7) * fo, { size: 22 }); lab(ctx, 'ALL OF PAKISTAN', 300, 484, span(t, at('Pakistan', '6.04') - .1, at('Pakistan', '6.04') + .4) * fo, { size: 18, col: INK.sub }); }
      big(ctx, [['Abundance', .55]], 960, 232, 104, span(t, tAb - .12, tAb + .5), { align: 'center' });
      lab(ctx, 'BUILT FROM BELOW', 960, 300, span(t, tBuilt - .1, tBuilt + .4), { size: 28 });
    },
    out: { k: 'portal', lead: .3, dur: 1.3, ease: sineIO, fadeFrom: .12, fadeTo: .5, radius: 10, win: (t) => { const [x, y] = proj604(t).P(...MUR); return [x - 160, y - 150, 320, 180]; } } };

  // ================================================================ S606 NO BILL · MORE PUMPING · SINKING · RECHARGE · ENERGY ≠ NATURE · LIMITS · THE EARTH
  const a606 = R['6.06'] - .45, tSun6 = at('sunlight', '6.06'), tNo = at('no', '6.06'), tBill = at('bill', '6.06'), tFarm = at('farmers', '6.06'), tPump6 = at('pump', '6.06');
  const t607 = R['6.07'], tGw = at('groundwater', '6.07'), tSink = at('sinking', '6.07'), t608 = R['6.08'], tSteer = at('steer', '6.08'), tGround = at('ground', '6.08');
  const t609 = R['6.09'], tEn = at('energy', '6.09'), tNot = at('not', '6.09'), tNat = at('nature', '6.09'), tLim = at('limits', '6.10'), t611 = R['6.11'], tTaken = at('taken', '6.11'), tCome = at('come', '6.11');
  const cam606 = (t) => Q.chain(t, { z: 1.75, cx: 1000, cy: 300 }, [[a606, 4.4, { z: 1.82 }, sineIO], [t607 - .35, 1.5, { z: 1.0, cx: 960, cy: 540 }, quartIO], [t607 + 1.3, 4.6, { z: 1.035 }, sineIO], [t609 - 1.0, .9, { z: 1.0 }, sineIO]]);
  const WELLS = [300, 700, 1220, 1620], RW = [500, 1420], NAT = [1120, 150, 200, 700], ENG = [600, 150, 200, 700], ER = 330, EC = [960, 500];
  const level = (t) => lerp(lerp(.8, .42, sineIO(span(t, t607 + .3, tSink + .9))), .5, sineIO(span(t, tSteer + .2, tGround + .5)));
  const aqWorld = (ctx, t) => {
    const pu = .25 + .75 * span(t, tPump6 - .35, tPump6 + .3);
    const { gy } = Q.aquifer(ctx, t, { level: level(t), pump: pu, wells: WELLS, rwells: RW, recharge: span(t, tSteer - .15, tSteer + .7), crit: span(t, tGw - .3, tGw + .3), critLabel: '60 FT · CRITICAL DEPTH', critX: 1480,
      sky: [[0, '#1a2766'], [.6, '#3d4c94'], [1, '#b78f8c']] });
    Q.sun(ctx, 1320, 150, 50, t, { a: .95 });
    cloud(ctx, 560 + 6 * Math.sin(t * .1), 120, .9, .5); cloud(ctx, 1700 - 5 * Math.sin(t * .12), 210, .7, .4);
    for (const x of WELLS) Q.pumpHouse(ctx, x, gy - 30, .75, t, { run: pu * (.6 + .4 * Math.sin(t * 6 + x)) });
    for (const x of WELLS) K.person(ctx, x - 78, gy - 30, 76, { pose: 'stand', dir: 1, light: 1, look: .2 * Math.sin(t * .5 + x) });
    // researchers walk to the recharge wells
    RW.forEach((x, i) => { const k = sineIO(span(t, t608 - .3 + i * .2, t608 + .9 + i * .2)); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 3); K.person(ctx, lerp(x - 160, x - 40, k), gy - 30, 84, k < 1 ? { walk: t * 6, view: 'side', dir: 1, light: 1 } : { pose: 'hold', dir: 1, light: 1 }); ctx.restore(); });
  };
  const S606 = { id: '6.06', pre: .45,
    draw(ctx, t, s) {
      const c = cam606(t), S = (x, y) => [960 + (x - c.cx) * c.z, 540 + (y - c.cy) * c.z];
      ctx.fillStyle = '#0a1036'; ctx.fillRect(-W, -H, W * 3, H * 3);
      // 6.09: the cross-section narrows into the NATURE column; 6.11: that column's frame rounds into the ring round the Earth
      const m9 = quartIO(span(t, t609 - .45, t609 + .75)), mo = quartIO(span(t, t611 - .3, t611 + 1.3));
      const cr = [lerp(0, NAT[0], m9), lerp(0, NAT[1], m9), lerp(W, NAT[2], m9), lerp(H, NAT[3], m9)];
      const fr = { x: lerp(cr[0] + cr[2] / 2, EC[0], mo), y: lerp(cr[1] + cr[3] / 2, EC[1], mo), w: lerp(cr[2] + 32 * m9, 2 * (ER + 18), mo), h: lerp(cr[3] + 32 * m9, 2 * (ER + 18), mo), r: lerp(12 * m9, ER + 18, mo) };
      ctx.save(); ctx.beginPath(); if (mo > 0) ctx.roundRect(fr.x - fr.w / 2 + 16 * (1 - mo), fr.y - fr.h / 2 + 16 * (1 - mo), fr.w - 32 * (1 - mo), fr.h - 32 * (1 - mo), Math.max(0, fr.r - 16 * (1 - mo))); else ctx.rect(...cr); ctx.clip();
      if (mo < 1) { ctx.save(); ctx.globalAlpha *= 1 - mo; ctx.translate(960, 540); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy); aqWorld(ctx, t); ctx.restore(); }
      if (mo > 0) { ctx.fillStyle = rgba('#070b26', mo); ctx.fillRect(0, 0, W, H); K.earth(ctx, EC[0], EC[1], ER, t, { a: mo, slot: 6, N: 420, lon: -30, spin: 2.2, hazeL: .98 * sineIO(span(t, tTaken - .45, tTaken + .6)), greenR: .6 + .3 * span(t, tCome - .2, tCome + .8), clouds: .55, glow: .8 }); }
      ctx.restore();
      // 6.06: the bill that never comes · more pumping
      const bu = span(t, tSun6 - .2, tSun6 + .6), bo = span(t, tFarm - .4, tFarm + .2);
      if (bu > 0 && bo < 1) { ctx.save(); ctx.globalAlpha *= 1 - bo; const by = lerp(150, 330, expoOut(bu)) + 60 * bo * bo; Q.paper(ctx, 1150, by, t, { w: 170, h: 214, title: 'BILL', titleSize: 26, lines: 4, seed: 9, rot: -.08, signLine: false, a: clamp(bu * 2) }); Q.strike(ctx, 1062, by - 92, 1238, by + 92, span(t, tNo - .05, tNo + .3), { col: GOLD.lit, lw: 9 }); lab(ctx, 'NO BILL', 1150, by + 160, span(t, tBill - .05, tBill + .35), { size: 30 }); ctx.restore(); }
      lab(ctx, 'MORE PUMPING', 960, 470, env(t, tPump6 - .2, t607 - .1, .4, .5), { size: 32 });
      // 6.07 sinking · 6.08 recharge (between the wells, above the water)
      const [lx, ly] = S(960, 560), dn = env(t, tSink - .15, tSteer - .1, .4, .4), upk = env(t, tSteer - .1, t609 - .3, .4, .5);
      if (dn > 0) { lab(ctx, 'SINKING', lx, ly, dn, { size: 32, col: P.cream }); arrowV(ctx, lx + 132, ly - 30, 46, 1, dn, P.cream); lab(ctx, 'AREA BELOW 60 FT: +25 % SINCE 2020', lx, ly + 44, dn * span(t, tSink + .2, tSink + .7), { size: 19, col: INK.sub, spacing: .14 }); }
      if (upk > 0) { lab(ctx, 'RECHARGE', lx, ly, upk, { size: 32 }); arrowV(ctx, lx + 140, ly - 10, 46, -1, upk, GOLD.lit); }
      // 6.09: ENERGY (a column of light, full) ≠ NATURE (the groundwater column, low)
      const ea = span(t, t609 - .2, t609 + .5) * (1 - span(t, t611 - .3, t611 + .4));
      if (ea > 0) {
        ctx.save(); ctx.globalAlpha *= ea * (1 - .35 * span(t, tLim - .2, tLim + .5));
        const [x, y, w, h] = ENG, fe = expoOut(span(t, tEn - .15, tEn + .9));
        ctx.fillStyle = rgba('#0d1442', .9); ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.clip(); ctx.fillStyle = K.lin(ctx, 0, y + h, 0, y, [[0, GOLD.base], [.7, GOLD.lit], [1, GOLD.core]]); ctx.fillRect(x, y + h - (h - 14) * fe, w, (h - 14) * fe); ctx.restore();
        Q.sun(ctx, x + w / 2, y + 58, 26, t, { a: fe });
        const rs = prng(66); for (let i = 0; i < 26; i++) { const ph = (t * (.25 + .2 * rs()) + rs()) % 1, yy = y + h - 20 - (h - 120) * ph, top = y + h - (h - 14) * fe; if (yy < top + 8) continue; ctx.fillStyle = rgba(GOLD.core, .55 * Math.sin(Math.PI * ph)); ctx.fillRect(x + 16 + (w - 32) * rs(), yy, 3, 3); }
        ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.stroke();
        ctx.restore();
        lab(ctx, 'ENERGY', ENG[0] + ENG[2] / 2, 118, span(t, tEn - .1, tEn + .4) * ea, { size: 28 });
        lab(ctx, 'NATURE', NAT[0] + NAT[2] / 2, 118, span(t, tNat - .1, tNat + .4) * ea, { size: 28, col: LEAF.lit });
        big(ctx, [['≠', .6]], 960, 560, 150, span(t, tNot - .1, tNot + .4) * ea, { align: 'center' });
      }
      // 6.10: a gold frame closes round NATURE · 6.11: it rounds into the ring round the Earth
      const fl = span(t, tLim - .1, tLim + .8);
      if (fl > 0) {
        ctx.save(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.shadowColor = rgba(GOLD.base, .9); ctx.shadowBlur = 14;
        const per = 2 * (fr.w + fr.h); ctx.setLineDash(mo > 0 ? [] : [per * sineIO(fl), per]); ctx.beginPath(); ctx.roundRect(fr.x - fr.w / 2, fr.y - fr.h / 2, fr.w, fr.h, Math.max(0, fr.r)); ctx.stroke(); ctx.restore();
        if (mo > 0) K.halo(ctx, EC[0], EC[1] - ER, 60, .35 * mo * (1 + .5 * span(t, tCome - .2, tCome + .6)), GOLD.base, GOLD.core);
      }
      caps(ctx, 'LIMITS OF ITS OWN', NAT[0] + NAT[2] + 52, 508, span(t, tLim + .05, tLim + .5) * (1 - span(t, t611 - .3, t611 + .3)), { size: 28, col: GOLD.lit, align: 'left', spacing: .2 });
    } };
  function arrowV(ctx, x, y, L, dir, u, col) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; const y1 = y + dir * L * expoOut(clamp(u)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 11, y1 - dir * 12); ctx.lineTo(x, y1 + dir * 3); ctx.lineTo(x + 11, y1 - dir * 12); ctx.closePath(); ctx.fill(); ctx.restore(); }

  return [S601, S603, S604, S606];
}
// the window over Muridke at S601's start, for c07's dawn path to shrink into (S520.out)
export function win601At(t, R) {
  const a601 = R['6.01'] - .4, t602 = R['6.02'];
  const c = Q.chain(t, { z: 1.3, cx: MUR[0] - 40, cy: MUR[1] + 70 }, [[a601 + .15, 1.8, { z: 1.0, cx: 960, cy: 450 }, sineIO], [t602 - .1, 3.2, { z: 2.15, cx: MUR[0] - 70, cy: MUR[1] + 30 }, quartIO]]);
  return lensRect([960 + (MUR[0] - c.cx) * c.z, 540 + (MUR[1] - c.cy) * c.z], lerp(46, 76, quartIO(span(t, t602 - .1, t602 + 3.1))));
}
