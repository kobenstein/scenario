// Film 79 v2 · BUILDER B2 kit (c05 way 3 · c06 way 4 · c07 the players). Own file: nothing here changes a shared lib.
// Pieces on the night ground (K.dusk) in the dataviz colours of lib/f79_x2.mjs (RISK crimson · YOU amber · context neutral, text cream),
// the two way-streets graded into a real worst case (cold, desaturated night, no human light, crimson only from machine sources),
// and two carriers the shared kit does not have (portalOut: A shrinks into a window of B; ringIris).
//   txt / serif         masked type (rises out of its baseline, exits by sinking back): u 0..1
//   env(t,a,b,i,o)      in/out envelope for masked type
//   portalOut(...)      reverse portal: B starts zoomed so its window fills the frame (= A), then pulls back; A lives in the window
//   hudRot(t,R)         the HUD cylinder's chained chapter spins (the big chapter cylinder turns in sync with it)
//   darkGrade / fadeGrade  full-frame grades for the way-streets (multiply + desaturate), drawn over street50
//   lanes, gates, weaponBlock, sensor, alertChain, talksArc, agreement, mech, pie, seatTable, dial, lever, sandTimer, balance, trustCard
import * as K from './f79_kit.mjs';
import * as Y from './f79_cyl.mjs';
import * as X from './f79_x2.mjs';
import { alertScreen, grass } from './f79_street50.mjs';
import { WAYS_AT } from '../scenes/hud.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, rad, lin, expoOut, expoIn, quartIO, sineIO, CARM, AMBER } = K;
export const RISK = X.RISK, YOU = X.YOU, REST = X.REST, SUB = X.INK.sub, PALE = '#b8c4f0', CREAM = P.cream;
export const PALEFIG = { base: '#c9d2f4', lit: '#eef2ff', shade: '#8f9ad0', deep: '#6a74a8', hem: .44 };
// ---------------------------------------------------------------- type
export const env = (t, a, b, i = .5, o = .45) => clamp(span(t, a, a + i) - span(t, b - o, b));
export function txt(ctx, s, x, y, u, o = {}) { if (u <= 0) return; K.scr(ctx, (c) => K.maskLine(c, [[s, 0]], x, y, o.size ?? 26, K.rise(u), { serif: false, weight: o.weight ?? 600, col: o.col ?? CREAM, glow: false, align: o.align })); }
export function serif(ctx, s, x, y, size, u, o = {}) { if (u <= 0) return; K.scr(ctx, (c) => K.maskLine(c, [[s, 0]], x, y, size, K.rise(u), { serif: true, col: o.col ?? CREAM, glow: false, align: o.align })); }
// a source line (bottom left, above the subtitle band); masked like the rest
export function src(ctx, s, u) { txt(ctx, s, 110, 858, u, { size: 22, col: SUB }); }
// ---------------------------------------------------------------- carriers
// reverse portal: at u 0 the frame is A; B is zoomed so that its window winB (B screen coords) covers the frame; B pulls back to identity
// while A shrinks into the window (cover-fit). o.rim draws a thin rim on the window while it is small.
export function portalOut(ctx, u, winB, dA, dB, o = {}) {
  const [wx, wy, ww, wh] = winB, cx = wx + ww / 2, cy = wy + wh / 2, z0 = Math.max(W / ww, H / wh) * 1.1;
  const e = o.lin ? 1 - Math.log(lerp(z0, 1, sineIO(clamp(u)))) / Math.log(z0) : quartIO(clamp(u)), z = Math.exp(lerp(Math.log(z0), 0, e));
  const ox = lerp(W / 2, cx, e), oy = lerp(H / 2, cy, e), mB = { k: z, e: ox - cx * z, f: oy - cy * z };
  K.outer(mB, () => dB(ctx));
  const rx = mB.e + wx * z, ry = mB.f + wy * z, rw = ww * z, rh = wh * z, cover = Math.max(rw / W, rh / H);
  const ka = Math.exp(lerp(0, Math.log(cover), e)), acx = rx + rw / 2, acy = ry + rh / 2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(rx, ry, rw, rh); ctx.clip();
  K.outer({ k: ka, e: acx - W / 2 * ka, f: acy - H / 2 * ka }, () => dA(ctx)); ctx.restore();
  if (o.rim !== false && e > .05) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = rgba(o.rim || '#ffb8c6', .6 * span(e, .05, .4) * (1 - span(e, .85, 1))); ctx.lineWidth = 3; ctx.strokeRect(rx, ry, rw, rh); ctx.restore(); }
}
// the kit's portal and iris with the growth made LINEAR in size (sine-eased) instead of exponential: the area that changes per frame stays
// small at the end (tools/smooth.py LURCH on bright → dark swaps). quartIO inverse maps the wanted e back to the kit's u.
const quartInv = (e) => (e < .5 ? Math.pow(e / 8, .25) : 1 - Math.pow(2 * (1 - e), .25) / 2);
export function portalLin(ctx, u, win, dA, dB, o = {}) {
  const zEnd = Math.max(W / win[2], H / win[3]) * 1.04, e = Math.log(lerp(1, zEnd, sineIO(clamp(u)))) / Math.log(zEnd);
  K.portal(ctx, quartInv(clamp(e)), win, dA, dB, o);
}
export function irisLin(ctx, u, c, dA, dB, o = {}) {
  const [cx, cy, r0] = c, R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02, a = Math.max(4, r0);
  const e = Math.log(lerp(a, R, sineIO(clamp(u))) / a) / Math.log(R / a);
  K.iris(ctx, quartInv(clamp(e)), c, dA, dB, o);
}
// ---------------------------------------------------------------- the HUD cylinder's rotation (scenes/hud.mjs chains the chapter spins the same way)
export function hudRot(t, R) {
  let rot = 0, spd = 0, from = 0;
  for (const [id] of WAYS_AT) { const t0 = R[id]; if (t0 == null || t < t0 - .25) break; const sp = Y.spin(t, t0, { from, turns: 1.5, dur: 1.3 }); rot = sp.a; spd = sp.v; from = sp.to; }
  return { a: rot, v: spd };
}
export const HUDCYL = [116, 142, 20];   // the HUD cylinder (scenes/hud.mjs: x + 20, y2 - 8, r 20)
// ---------------------------------------------------------------- grades for the way-streets (worst case: cold, desaturated, no human light)
// multiply a cold ink over the drawn street and pull the saturation down; a = strength. Respects the OUTER transform (carriers).
export function grade(ctx, mul = '#4a5384', sat = .55, a = 1) {
  if (a <= 0) return;
  K.scr(ctx, (c) => { c.globalAlpha = a; c.globalCompositeOperation = 'multiply'; c.fillStyle = mul; c.fillRect(-W, -H, W * 3, H * 3);
    c.globalCompositeOperation = 'saturation'; c.globalAlpha = a * sat; c.fillStyle = '#7f7f7f'; c.fillRect(-W, -H, W * 3, H * 3); });
}
// a low cold haze band over the road (air of a dead night), drawn after the grade
export function nightHaze(ctx, y0 = 520, y1 = 760, a = .22, col = '#2a3266') { K.scr(ctx, (c) => { c.fillStyle = lin(c, 0, y0, 0, y1, [[0, rgba(col, 0)], [.5, rgba(col, a)], [1, rgba(col, 0)]]); c.fillRect(-W, y0, W * 3, y1 - y0); }); }
// decay on the asphalt of card 2600 (road band 770–1100): cracks, weeds, drifted leaves and paper; called from street50's near()
// o.pin (street50's out.pin): glue each piece to the one ground (else they slide over the asphalt on camera moves)
export function decay(ctx, t, L, o = {}) {
  const r = K.prng(o.seed ?? 77), VPx = 960, hw = (y) => Math.max(0, (y - 560) * 1.35), pin = o.pin || ((u, v, fn) => fn());
  ctx.save();
  for (let k = 0; k < 11; k++) { const y = lerp(800, 1090, r()), s = (y - 560) / 440, x = VPx + (r() * 2 - 1) * hw(y) * .8;
    pin(x, y, () => { ctx.strokeStyle = rgba('#03040f', .55); ctx.lineWidth = Math.max(1, 2.4 * s); ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 60 * s, y + 2 * s); ctx.lineTo(x - 22 * s, y - 5 * s); ctx.lineTo(x + 8 * s, y + 4 * s); ctx.lineTo(x + 46 * s, y - 3 * s); ctx.lineTo(x + 70 * s, y + 1 * s); ctx.stroke();
    if (k % 2 === 0) grass(ctx, t, x + 10 * s, y + 3 * s, 30 * s, { ...L, grass: mixHex(L.grass, '#5a6648', .35), light: mixHex(L.light, '#6a7458', .3) }, 6, k + 9); }); }
  for (let k = 0; k < 16; k++) { const y = lerp(880, 1100, r()), s = (y - 560) / 440, x = VPx + (r() * 2 - 1) * hw(y) * 1.05 + Math.sin(t * .4 + k) * 6 * s, rot = r() * 3 + Math.sin(t * .6 + k) * .08;
    pin(x, y, () => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s * .5);
    if (k % 4 === 0) { ctx.fillStyle = mixHex('#8a90b0', L.shade, .35); ctx.fillRect(-16, -11, 32, 22); ctx.strokeStyle = rgba('#03040f', .35); ctx.lineWidth = 1.5; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(-11, -5 + j * 6); ctx.lineTo(10, -5 + j * 6); ctx.stroke(); } }
    else { ctx.fillStyle = mixHex(k % 3 ? '#6a4a3a' : '#5a4636', L.shade, .3); ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, 7); ctx.fill(); }
    ctx.restore(); }); }
  ctx.restore();
}
// ---------------------------------------------------------------- RACE LANES: n lanes, a ring per lane at x = pos(i) (0..1 along the lane)
// o: x0, x1, y0, gap, n, pos(i) → 0..1, ring colour per lane col(i), lab(i) lane label, u (draw-in), a
export function lanes(ctx, t, o = {}) {
  const { x0 = 260, x1 = 1660, y0 = 400, gap = 100, n = 4, u = 1 } = o, a = o.a ?? 1; if (a <= 0 || u <= 0) return [];
  const out = [];
  K.scr(ctx, (c) => {
    c.globalAlpha = a;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * gap, e = expoOut(span(u, i * .08, .6 + i * .08)); if (e <= 0) continue;
      c.strokeStyle = rgba(SUB, .32); c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(lerp(x0, x1, e), y); c.stroke();
      c.setLineDash([3, 14]); c.strokeStyle = rgba(SUB, .14); c.beginPath(); c.moveTo(x0, y + gap / 2); c.lineTo(lerp(x0, x1, e), y + gap / 2); c.stroke(); c.setLineDash([]);
      if (o.lab) T(c, o.lab(i), x0 - 24, y + 8, { size: 22, align: 'right', col: SUB, a: e });
      const p = o.pos ? o.pos(i) : .5, rx = lerp(x0, x1, clamp(p)), col = o.col ? o.col(i) : RISK, rr = o.r ?? 22;
      // speed streaks behind the ring (what makes it read as a race)
      const v = o.vel ? o.vel(i) : 1, ry = y - (o.dy ? o.dy(i) : 0);
      for (let k = 1; k <= 4; k++) { c.strokeStyle = rgba(col, .22 * v * (1 - k / 5) * e); c.lineWidth = 3; c.beginPath(); c.moveTo(rx - rr - k * 26 * v, ry); c.lineTo(rx - rr - k * 26 * v - 22 * v, ry); c.stroke(); }
      labRing(c, t + i * .7, rx, ry, rr * e, col, 1);
      out.push([rx, ry, rr]);
    }
  });
  return out;
}
// a machine ring (the lab) in a series colour: hollow ring + core, pulsing inward (scenario-motion: the machine is a ring)
export function labRing(c, t, x, y, r, col = RISK, a = 1) {
  if (r <= .5 || a <= 0) return; c.save(); c.globalAlpha *= a;
  c.fillStyle = rad(c, x, y, r * 2.2, [[0, rgba(col, .28)], [1, rgba(col, 0)]]); c.fillRect(x - r * 2.2, y - r * 2.2, r * 4.4, r * 4.4);
  const p = (t * .6) % 1; c.strokeStyle = rgba(mixHex(col, '#ffffff', .35), .55 * (1 - p)); c.lineWidth = 2; c.beginPath(); c.arc(x, y, r * (1.35 - .35 * p), 0, 7); c.stroke();
  c.strokeStyle = col; c.lineWidth = Math.max(2, r * .16); c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.fillStyle = mixHex(col, '#ffffff', .45); c.beginPath(); c.arc(x, y, r * .34, 0, 7); c.fill();
  c.restore();
}
const T = (c, s, x, y, o = {}) => K.glowText(c, s, x, y, { size: 24, weight: 600, col: CREAM, glow: false, ...o });
// ---------------------------------------------------------------- safety gates on a lane (K.05): boxes with ticks that turn into skip arcs
// o: x[], y, labels[], skip(i) 0..1 (tick → crimson skip arc over the box), u
export function gates(ctx, t, o = {}) {
  const { xs, y, u = 1 } = o; K.scr(ctx, (c) => {
    xs.forEach((x, i) => { const a = span(u, i * .1, .4 + i * .1); if (a <= 0) return; const sk = clamp(o.skip ? o.skip(i) : 0), e = expoOut(a);
      c.globalAlpha = 1; c.strokeStyle = rgba(CREAM, .8 * e); c.lineWidth = 3; c.beginPath(); c.roundRect(x - 22, y - 22 - (1 - e) * 20, 44, 44, 6); c.stroke();
      const tick = 1 - span(sk, 0, .35);
      if (tick > 0) { c.strokeStyle = rgba(YOU, tick * e); c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x - 3, y + 9); c.lineTo(x + 13, y - 11); c.stroke(); }
      if (sk > 0) { const s = expoOut(span(sk, .15, 1)); c.strokeStyle = RISK; c.lineWidth = 4; c.lineCap = 'round';
        const pts = []; for (let k = 0; k <= 20; k++) { const v = k / 20; pts.push([x - 70 + 140 * v, y - 34 - 70 * Math.sin(Math.PI * v)]); } K.strokeIn(c, pts, s);
        if (s > .9) { const [ex, ey] = pts[20]; c.fillStyle = RISK; c.beginPath(); c.moveTo(ex + 6, ey + 4); c.lineTo(ex - 9, ey - 6); c.lineTo(ex - 4, ey + 12); c.closePath(); c.fill(); }
        c.strokeStyle = rgba(CREAM, .5 * s); c.lineWidth = 2; c.beginPath(); c.moveTo(x - 16, y + 16); c.lineTo(x + 16, y - 16); c.stroke(); }
      if (o.labels) T(c, o.labels[i], x, y + 62, { size: 22, align: 'center', col: SUB, a: e * (1 - .5 * sk) });
    });
  });
}
// ---------------------------------------------------------------- an abstract WEAPON SYSTEM block (no gun, no missile shape): a dark box, a crimson status bar
export function weaponBlock(ctx, t, x, y, w, h, u = 1, on = 0) {
  if (u <= 0) return; const e = expoOut(u); K.scr(ctx, (c) => {
    c.save(); c.translate(x, y); c.scale(lerp(.6, 1, e), lerp(.2, 1, e)); c.globalAlpha = clamp(u * 2);
    c.fillStyle = rgba('#02030f', .5); c.beginPath(); c.roundRect(-w / 2 + 10, -h / 2 + 14, w, h, 10); c.fill();
    c.fillStyle = lin(c, 0, -h / 2, 0, h / 2, [[0, '#1c2350'], [1, '#0c1030']]); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 10); c.fill();
    c.strokeStyle = rgba(PALE, .45); c.lineWidth = 2; c.stroke();
    for (let k = 0; k < 4; k++) { c.fillStyle = rgba(PALE, .12); c.fillRect(-w / 2 + 24, -h / 2 + 70 + k * 22, w - 48, 8); }
    const br = .75 + .25 * Math.sin(t * 3.1); c.fillStyle = on > 0 ? mixHex('#3a1426', CARM.hot, on * br) : '#3a1426'; c.fillRect(-w / 2 + 24, -h / 2 + 24, w - 48, 14);
    if (on > 0) K.carmGlow(c, 0, -h / 2 + 31, w * .7, .22 * on * br);
    c.restore();
    T(c, 'WEAPON SYSTEM', x, y + h / 2 + 40, { size: 24, align: 'center', a: span(u, .4, 1) });
  });
}
// a sensor (a radar-like flat dish as a ring + a trace) with a GLITCH blip; g 0..1 the blip
export function sensor(ctx, t, x, y, u = 1, g = 0) {
  if (u <= 0) return; const e = expoOut(u); K.scr(ctx, (c) => {
    c.globalAlpha = clamp(u * 2);
    c.fillStyle = lin(c, 0, y - 80, 0, y + 80, [[0, '#18204a'], [1, '#0c1030']]); c.beginPath(); c.roundRect(x - 150, y - 80 * e, 300, 160 * e, 10); c.fill(); c.strokeStyle = rgba(PALE, .4); c.lineWidth = 2; c.stroke();
    c.save(); c.beginPath(); c.rect(x - 140, y - 70, 280, 140); c.clip();
    c.strokeStyle = rgba(PALE, .7); c.lineWidth = 2.5; c.beginPath();
    for (let i = 0; i <= 70; i++) { const xx = x - 140 + i * 4, ph = i / 70, spike = g * Math.exp(-Math.pow((ph - .62) / .025, 2)) * 60 * Math.sin(i * 2.7), yy = y + 4 * Math.sin(i * .5 + t * 6) + spike; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke();
    c.restore();
    T(c, 'SENSOR', x, y + 120, { size: 22, align: 'center', col: SUB, a: e });
    if (g > 0) T(c, 'GLITCH', x + 34, y - 96, { size: 24, align: 'center', col: CREAM, a: clamp(g * 2) });
  });
}
// a chain of small alert screens (K.07): k = how many are lit (fractional), xs/ys positions, w/h
export function alertChain(ctx, t, pts, k, w = 120, h = 80) {
  K.scr(ctx, (c) => pts.forEach(([x, y], i) => { const a = clamp(k - i); if (a <= 0) return; const e = expoOut(a);
    c.save(); c.translate(x, y); c.scale(lerp(.7, 1, e), lerp(.1, 1, e)); alertScreen(c, t + i * .37, -w / 2, -h / 2, w, h, clamp(a * 1.5), { label: 'ALERT' }); c.restore(); }));
}
// ---------------------------------------------------------------- talks arc (K.11): two capitals as dots, an arc, a pulse on the channel
export function talksArc(ctx, t, o = {}) {
  const { a = [560, 560], b = [1360, 560], lift = 200, u = 1, ch = 0 } = o; if (u <= 0) return null;
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - lift], pts = []; for (let i = 0; i <= 40; i++) { const v = i / 40; pts.push([(1 - v) ** 2 * a[0] + 2 * (1 - v) * v * mid[0] + v * v * b[0], (1 - v) ** 2 * a[1] + 2 * (1 - v) * v * mid[1] + v * v * b[1]]); }
  K.scr(ctx, (c) => {
    c.strokeStyle = rgba(CREAM, .75); c.lineWidth = 3; c.lineCap = 'round'; K.strokeIn(c, pts, expoOut(u));
    if (ch > 0) { c.save(); c.setLineDash([10, 12]); c.lineDashOffset = -t * 30; c.strokeStyle = rgba(YOU, .9 * ch); c.lineWidth = 3; c.beginPath(); pts.forEach(([x, y], i) => { const yy = y + 26; i ? c.lineTo(x, yy) : c.moveTo(x, yy); }); c.stroke(); c.restore();
      for (let k = 0; k < 2; k++) { const v = ((t * .32 + k * .5) % 1), j = Math.round(v * 40), [px, py] = pts[j]; c.fillStyle = rgba(YOU, ch * Math.sin(Math.PI * v)); c.beginPath(); c.arc(px, py + 26, 7, 0, 7); c.fill(); } }
  });
  return pts;
}
export function capital(ctx, t, x, y, name, u = 1) { if (u <= 0) return; K.scr(ctx, (c) => { const e = expoOut(u); c.fillStyle = rad(c, x, y, 40, [[0, rgba(CREAM, .35 * e)], [1, rgba(CREAM, 0)]]); c.fillRect(x - 40, y - 40, 80, 80); c.fillStyle = CREAM; c.beginPath(); c.arc(x, y, 10 * e, 0, 7); c.fill(); }); txt(ctx, name, x, y + 56, u, { size: 28, align: 'center' }); }
// ---------------------------------------------------------------- the unsigned agreement (K.11 end / K.12): a pale sheet, two empty signature lines, an empty seal ring
// returns the seal centre and radius in the sheet's local coords (sheet is 600 × 780, centred)
export const DOC = { w: 600, h: 780, seal: [200, 250, 46] };
export function agreement(c, t, sig = 0, o = {}) {
  const w = DOC.w, h = DOC.h;
  c.fillStyle = rgba('#02030f', .35); c.beginPath(); c.roundRect(-w / 2 + 14, -h / 2 + 18, w, h, 8); c.fill();
  c.fillStyle = lin(c, 0, -h / 2, 0, h / 2, [[0, '#dfe4f6'], [1, '#b9c0dc']]); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 8); c.fill();
  K.glowText(c, 'SUPERINTELLIGENCE', 0, -h / 2 + 92, { size: 40, serif: true, align: 'center', col: '#1a2050', glow: false });
  K.glowText(c, 'INCIDENT CHANNEL', 0, -h / 2 + 138, { size: 24, weight: 600, align: 'center', col: '#4a5488', glow: false });
  c.fillStyle = rgba('#4a5488', .35); for (let k = 0; k < 7; k++) c.fillRect(-w / 2 + 70, -h / 2 + 200 + k * 34, (w - 140) * (k === 6 ? .55 : 1), 6);
  // two signature lines, empty
  for (const sx of [-1, 1]) { const x0 = sx < 0 ? -w / 2 + 60 : 30, y = h / 2 - 150;
    c.strokeStyle = '#1a2050'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + 210, y); c.stroke();
    K.glowText(c, '×', x0 - 4, y - 10, { size: 30, serif: true, col: '#1a2050', glow: false });
    K.glowText(c, sx < 0 ? 'WASHINGTON' : 'BEIJING', x0, y + 32, { size: 22, weight: 600, col: '#4a5488', glow: false }); }
  if (sig > 0) { const p = .6 + .4 * Math.sin(t * 5); c.strokeStyle = rgba(RISK, sig * p); c.lineWidth = 5; for (const x0 of [-w / 2 + 60, 30]) { c.beginPath(); c.moveTo(x0, h / 2 - 146); c.lineTo(x0 + 210, h / 2 - 146); c.stroke(); } }
  const [sx, sy, sr] = DOC.seal; c.save(); c.setLineDash([7, 7]); c.lineDashOffset = -t * 6; c.strokeStyle = '#4a5488'; c.lineWidth = 3; c.beginPath(); c.arc(sx, sy - h / 2 + 300, sr, 0, 7); c.stroke(); c.restore();
  K.glowText(c, 'SEAL', sx, sy - h / 2 + 308, { size: 22, weight: 600, align: 'center', col: '#4a5488', glow: false });
}
export const sealLocal = () => [DOC.seal[0], DOC.seal[1] - DOC.h / 2 + 300, DOC.seal[2]];
// ---------------------------------------------------------------- the need mechanism (D.05–D.08, D.18–D.19)
// nodes: YOU (amber figure in a ring) at (x,y); targets [{x,y,lab,sub}]; lines u(i) 0..1 drawn from you; pale(i) 0..1 your line goes pale;
// machine ring at mx,my taking over (mu 0..1): its crimson lines to the same targets
export function needLine(c, x0, y0, x1, y1, u, col, w = 4, dash = null) {
  if (u <= 0) return; const pts = []; for (let i = 0; i <= 24; i++) { const v = i / 24; pts.push([lerp(x0, x1, v), lerp(y0, y1, v) - Math.sin(Math.PI * v) * 40]); }
  c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; if (dash) c.setLineDash(dash); K.strokeIn(c, pts, expoOut(u)); c.restore();
  if (u >= 1) { const [ex, ey] = pts[24], [px, py] = pts[22], a = Math.atan2(ey - py, ex - px); c.save(); c.translate(ex, ey); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(4, 0); c.lineTo(-12, -8); c.lineTo(-12, 8); c.closePath(); c.fill(); c.restore(); }
}
export function youNode(ctx, t, x, y, u = 1, pale = 0, o = {}) {
  if (u <= 0) return; K.scr(ctx, (c) => { const e = expoOut(u), r = (o.r ?? 120) * e;
    c.fillStyle = rad(c, x, y - 20, r * 1.6, [[0, rgba(YOU, .22 * (1 - pale))], [1, rgba(YOU, 0)]]); c.fillRect(x - r * 1.6, y - 20 - r * 1.6, r * 3.2, r * 3.2);
    c.strokeStyle = rgba(mixHex(YOU, PALE, pale), .8); c.lineWidth = 3; c.beginPath(); c.arc(x, y - 20, r, 0, 7); c.stroke();
    c.save(); c.globalAlpha = e; if (pale < .99) { c.save(); c.globalAlpha *= 1 - pale; K.you(c, t, x, y + r * .72, r * 1.35, { look: .1 * Math.sin(t * .5) }); c.restore(); }
    if (pale > .01) { c.save(); c.globalAlpha *= pale * .8; K.figureRaw(c, x, y + r * .72, r * 1.35, { look: 0 }, PALEFIG, false); c.restore(); } c.restore(); });
  if (o.label !== false) txt(ctx, 'YOU', x, y + (o.r ?? 120) + 64, u, { size: 28, align: 'center', col: CREAM });
}
export function node(ctx, t, x, y, lab, u = 1, o = {}) {
  if (u <= 0) return; const e = expoOut(u); K.scr(ctx, (c) => { const w = o.w ?? 300, h = 96;
    c.save(); c.translate(x, y); c.scale(lerp(.7, 1, e), lerp(.3, 1, e)); c.globalAlpha = clamp(u * 2);
    c.fillStyle = lin(c, 0, -h / 2, 0, h / 2, [[0, '#1c2558'], [1, '#111842']]); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 12); c.fill();
    c.strokeStyle = rgba(o.edge ?? PALE, .5); c.lineWidth = 2; c.stroke(); c.restore(); });
  txt(ctx, lab, x, y + 10, u, { size: 30, align: 'center' });
  if (o.icon) K.scr(ctx, (c) => o.icon(c, x, y - 90, e));
}
// ---------------------------------------------------------------- a pie of output (D.17): slices [{v, col, lab}], gap (dashed amber slice for you) 0..1
export function pie(ctx, t, x, y, r, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; K.scr(ctx, (c) => {
    const tot = (o.slices || []).reduce((s, q) => s + q.v, 0) + (o.you ?? 0); let a0 = -Math.PI / 2; const e = expoOut(u);
    for (const q of o.slices || []) { const a1 = a0 + q.v / tot * Math.PI * 2 * e; c.fillStyle = q.col; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a0, a1); c.closePath(); c.fill();
      c.strokeStyle = '#0b1238'; c.lineWidth = 4; c.stroke(); a0 = a1; }
    if (o.you) { const a1 = a0 + o.you / tot * Math.PI * 2 * e, g = clamp(o.gap ?? 0); if (g > 0) { c.save(); c.setLineDash([10, 9]); c.lineDashOffset = -t * 8; c.strokeStyle = rgba(YOU, g); c.lineWidth = 4; c.fillStyle = rgba(YOU, .12 * g);
        const ox = Math.cos((a0 + a1) / 2) * 22 * g, oy = Math.sin((a0 + a1) / 2) * 22 * g; c.beginPath(); c.moveTo(x + ox, y + oy); c.arc(x + ox, y + oy, r, a0, a1); c.closePath(); c.fill(); c.stroke(); c.restore(); }
      else { c.strokeStyle = rgba(SUB, .25); c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a0, a1); c.closePath(); c.stroke(); } }
  });
}
// ---------------------------------------------------------------- the table seats (positions as in X.table) for seat-level work
export function seatPos(o = {}) {   // returns { players: [[x,y]×3], res: [[x,y]×12] } in table-local coords (felt 1)
  const rx = 620, ry = 300, players = [0, 1, 2].map((k) => [-rx - 40, (k - 1) * 90]), res = [];
  for (let i = 0; i < 12; i++) { const side = i < 6 ? -1 : 1, k = i % 6; res.push([lerp(-rx * .62, rx * .78, k / 5), side * (ry + 34) * (1 - .12 * Math.pow((k - 2.5) / 2.5, 2))]); }
  return { players, res, rx, ry };
}
// a seat seen from above (shoulders + head), lit by a ring of light (col) when on > 0
export function seat(c, x, y, col, a = 1, on = 0, onCol = CREAM, s = 1) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
  if (on > 0) { c.fillStyle = rad(c, 0, 0, 90, [[0, rgba(onCol, .35 * on)], [1, rgba(onCol, 0)]]); c.fillRect(-90, -90, 180, 180); }
  c.fillStyle = rgba('#02030f', .4); c.beginPath(); c.ellipse(4, 6, 34, 28, 0, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 32, 26, 0, 0, 7); c.fill(); c.fillStyle = mixHex(col, '#ffffff', .18); c.beginPath(); c.arc(0, -4, 13, 0, 7); c.fill();
  if (on > 0) { c.strokeStyle = rgba(onCol, .9 * on); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 46, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * expoOut(on)); c.stroke(); }
  c.restore();
}
// ---------------------------------------------------------------- a dial 0–100 % (P.05): a half ring with the needle; v value, u draw-in
export function dial(ctx, t, x, y, r, v, u = 1, o = {}) {
  if (u <= 0) return; K.scr(ctx, (c) => { const e = expoOut(u), A0 = Math.PI, A = (p) => A0 + Math.PI * p / 100;
    c.lineCap = 'round'; c.strokeStyle = rgba(SUB, .35); c.lineWidth = 14; c.beginPath(); c.arc(x, y, r, A0, A0 + Math.PI * e); c.stroke();
    const vv = v * expoOut(span(u, .3, 1)); c.strokeStyle = RISK; c.lineWidth = 14; c.beginPath(); c.arc(x, y, r, A0, A(vv)); c.stroke();
    for (const p of [0, 50, 100]) { const a = A(p); c.fillStyle = rgba(SUB, .7 * e); c.fillRect(x + Math.cos(a) * (r + 18) - 1, y + Math.sin(a) * (r + 18) - 8, 2, 16); T(c, p + ' %', x + Math.cos(a) * (r + 52), y + Math.sin(a) * (r + 52) + (p === 50 ? 0 : 30), { size: 22, align: 'center', col: SUB, a: e }); }
    const na = A(vv); c.strokeStyle = CREAM; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(na) * r * .82, y + Math.sin(na) * r * .82); c.stroke();
    c.fillStyle = CREAM; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill();
  });
}
// ---------------------------------------------------------------- a lever on a fulcrum (D.19): tilt -1..1, three amber strands become its beam (u 0..1)
export function lever(ctx, t, x, y, len, tilt, u = 1) {
  if (u <= 0) return; K.scr(ctx, (c) => { const e = expoOut(u);
    c.fillStyle = lin(c, 0, y, 0, y + 90, [[0, '#2a3470'], [1, '#141a44']]); c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x + 60 * e, y + 96); c.lineTo(x - 60 * e, y + 96); c.closePath(); c.fill();
    c.save(); c.translate(x, y); c.rotate(tilt * .22); c.strokeStyle = YOU; c.lineCap = 'round';
    c.lineWidth = 10; c.beginPath(); c.moveTo(-len / 2 * e, 0); c.lineTo(len / 2 * e, 0); c.stroke(); c.restore(); });
}
export function sandTimer(ctx, t, x, y, s, run, u = 1) {   // run 0..1: how much sand has fallen
  if (u <= 0) return; K.scr(ctx, (c) => { const e = expoOut(u); c.save(); c.translate(x, y); c.scale(s * e, s);
    c.strokeStyle = rgba(CREAM, .8); c.lineWidth = 3; c.beginPath(); c.moveTo(-40, -70); c.lineTo(40, -70); c.lineTo(6, -4); c.lineTo(40, 70); c.lineTo(-40, 70); c.lineTo(-6, -4); c.closePath(); c.stroke();
    const top = 1 - run; c.fillStyle = YOU; c.beginPath(); c.moveTo(-36 * top, -6 - 60 * top); c.lineTo(36 * top, -6 - 60 * top); c.lineTo(4, -6); c.lineTo(-4, -6); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-36 * Math.sqrt(run), 66); c.lineTo(36 * Math.sqrt(run), 66); c.lineTo(0, 66 - 50 * run); c.closePath(); c.fill();
    if (run > 0 && run < 1) { c.fillRect(-1.5, -6, 3, 70 - 50 * run); }
    c.restore(); });
}
// ---------------------------------------------------------------- a balance (P.15): left pan STOPPING, right pan the weight COST: BILLIONS; tilt -1..1 (+ = right side down)
export function balance(ctx, t, x, y, tilt, u = 1, o = {}) {
  if (u <= 0) return; const e = expoOut(u), a = tilt * .28, arm = 330;
  K.scr(ctx, (c) => {
    c.strokeStyle = rgba(PALE, .7); c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y + 300 * e); c.lineTo(x, y); c.stroke();
    c.fillStyle = rgba(PALE, .6); c.beginPath(); c.roundRect(x - 90, y + 300 * e - 10, 180, 16, 6); c.fill();
    c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = CREAM; c.lineWidth = 6; c.beginPath(); c.moveTo(-arm * e, 0); c.lineTo(arm * e, 0); c.stroke(); c.restore();
    c.fillStyle = CREAM; c.beginPath(); c.arc(x, y, 10, 0, 7); c.fill();
    for (const s of [-1, 1]) { const px = x + Math.cos(a) * arm * s * e, py = y + Math.sin(a) * arm * s * e;
      c.strokeStyle = rgba(PALE, .6); c.lineWidth = 2; c.beginPath(); c.moveTo(px, py); c.lineTo(px - 70, py + 110); c.moveTo(px, py); c.lineTo(px + 70, py + 110); c.stroke();
      c.strokeStyle = CREAM; c.lineWidth = 5; c.beginPath(); c.moveTo(px - 90, py + 110); c.quadraticCurveTo(px, py + 150, px + 90, py + 110); c.stroke();
      if (s < 0) T(c, 'STOPPING', px, py + 96, { size: 26, align: 'center', a: span(u, .5, 1) });
      else if (o.weight > 0) { const wu = expoOut(o.weight), wy = py + 104 - (1 - wu) * 260; c.fillStyle = lin(c, 0, wy - 110, 0, wy, [[0, '#3a2640'], [1, '#1e1028']]);
        c.beginPath(); c.moveTo(px - 60, wy); c.lineTo(px - 44, wy - 100); c.lineTo(px + 44, wy - 100); c.lineTo(px + 60, wy); c.closePath(); c.fill(); c.strokeStyle = rgba(RISK, .8); c.lineWidth = 3; c.stroke();
        c.strokeStyle = rgba(PALE, .7); c.lineWidth = 4; c.beginPath(); c.arc(px, wy - 116, 14, Math.PI, 0); c.stroke();
        T(c, 'COST', px, wy - 64, { size: 22, align: 'center', col: SUB, a: wu }); T(c, 'BILLIONS', px, wy - 30, { size: 24, align: 'center', a: wu }); } }
  });
}
// ---------------------------------------------------------------- a card (P.16–P.17): word on the front; flip 0..1 shows the back (an ad frame) at 1
export function trustCard(ctx, t, x, y, w, h, word, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return null; const e = expoOut(u), fl = clamp(o.flip ?? 0), sx = Math.cos(Math.PI * fl), back = fl > .5;
  K.scr(ctx, (c) => {
    c.save(); c.translate(x, y + (1 - e) * 120); c.rotate((o.rot ?? 0) + .01 * Math.sin(t * .6 + x)); c.scale(Math.max(.02, Math.abs(sx)), 1);
    c.fillStyle = rgba('#02030f', .4); c.beginPath(); c.roundRect(-w / 2 + 12, -h / 2 + 16, w, h, 10); c.fill();
    if (!back) { c.fillStyle = lin(c, 0, -h / 2, 0, h / 2, [[0, '#1e2860'], [1, '#121a46']]); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 10); c.fill(); c.strokeStyle = rgba(PALE, .55); c.lineWidth = 2; c.stroke();
      K.glowText(c, word, 0, 30, { size: 110, serif: true, align: 'center', col: CREAM, glow: false });
      const st = clamp(o.stamp ?? 0); if (st > 0) { c.save(); c.rotate(-.12); const k = lerp(1.6, 1, expoOut(st)); c.scale(k, k); c.globalAlpha = clamp(st * 3);
        c.strokeStyle = RISK; c.lineWidth = 4; c.beginPath(); c.roundRect(-150, 70, 300, 64, 6); c.stroke(); K.glowText(c, 'NOT ON TRUST', 0, 114, { size: 30, weight: 700, align: 'center', col: '#ff6b86', glow: false }); c.restore(); } }
    else { c.scale(-1, 1); c.fillStyle = lin(c, 0, -h / 2, 0, h / 2, [[0, '#e6e2d4'], [1, '#c9c2ae']]); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 10); c.fill();
      c.strokeStyle = '#1a2050'; c.lineWidth = 3; c.strokeRect(-w / 2 + 24, -h / 2 + 24, w - 48, h - 48); c.setLineDash([12, 8]); c.strokeRect(-w / 2 + 40, -h / 2 + 40, w - 80, h * .42); c.setLineDash([]);
      K.glowText(c, 'AD', -w / 2 + 52, -h / 2 + 78, { size: 24, weight: 700, col: '#1a2050', glow: false });
      K.glowText(c, 'FEAR', 0, -h / 2 + 40 + h * .27, { size: 74, serif: true, align: 'center', col: '#1a2050', glow: false });
      K.glowText(c, 'MARKETING?', 0, h / 2 - 70, { size: 40, weight: 700, align: 'center', col: '#b0183e', glow: false }); }
    c.restore();
  });
  return [x - w / 2, y - h / 2, w, h];
}
// a tick (amber) drawn in at (x,y), size s
export function tick(ctx, x, y, s, u, col = YOU) { if (u <= 0) return; K.scr(ctx, (c) => { c.strokeStyle = col; c.lineWidth = s * .16; c.lineCap = 'round'; c.lineJoin = 'round'; K.strokeIn(c, [[x - s * .5, y], [x - s * .15, y + s * .38], [x + s * .55, y - s * .48]], expoOut(u)); }); }
export function strike(ctx, pts, u, w = 7) { if (u <= 0) return; K.scr(ctx, (c) => { c.strokeStyle = CARM.hot; c.lineWidth = w; c.lineCap = 'round'; c.shadowColor = CARM.hot; c.shadowBlur = 14; K.strokeIn(c, pts, expoOut(u)); }); }
