// Film 95 · B3 helpers (c08–c10) on top of lib/f95_kit.mjs. Same rules as the kit: pure functions of t, seeded randomness only, no
// setTransform, no canvas / pattern objects per frame, design space 1920×1080, nothing important below y 860.
//   sayLine      serif words rising on their spoken words (as in c01)
//   zoomAt / zr  zoom a whole shot about a point; map a rect through that zoom (carriers aim at objects of the zoomed picture)
//   sideRoad     a second road beside the leitbild road (6.01: our warm road next to the cold one), drawn in the leitbild's ground plane
//   roadHouse    a small house standing by the leitbild road (a shut door on the cold road 6.02, the lit kitchen window at 7.39 / END)
//   europe       outline map of Western Europe (Natural Earth 1:50m, public domain, via world-atlas; simplified): the 13 countries of
//                Anelli, Colantone & Stanig (PNAS 2021) shaded steel, the neighbours as dim context. No flags.
//   queue        the shut door and the long queue of young upright silhouettes (6.03)
//   crowd        a dense crowd of silhouettes with hot AMBER edges (6.10; no red)
//   valley, roadSign, coinStream, turbine, villageGirl, stepCard, sketchDesk, subscribeLight, miniOutline, chatScreen, phoneOnTable
import * as K from './f95_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, big, caps, measure, halo, prng, lin, rad, drift, person, GOLD, CYAN, INK, STEEL, COLD, AMBER, NIGHT, SUN, VIOLET, PAPER, ROAD, roadAt } = K;

export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const zr = (r, z, fx, fy) => [fx + (r[0] - fx) * z, fy + (r[1] - fy) * z, r[2] * z, r[3] * z];
export const zp = (p, z, fx, fy) => [fx + (p[0] - fx) * z, fy + (p[1] - fy) * z];

// ---------------------------------------------------------------- the leitbild's ground plane additions
// sideRoad(ctx, t, o): a road parallel to the leitbild road, offset sideways (o.off px at the near end, shrinking with perspective), in the
//   ground plane of K.roadView (pass the same cam). o { cam, off (-1150), warm 0..1 (gold light, else steel), a, glow (a far warm glow on
//   the horizon at this road's end) }
export function sideRoad(ctx, t, o = {}) {
  const c = o.cam || {}, off = o.off ?? -1150, a = o.a ?? 1, wm = o.warm ?? 1; if (a <= 0) return;
  const at = (u) => { const p = roadAt(u), q = (1 - u) ** 2; return { x: p.x + off * q - 40 * (1 - q), y: p.y, hw: p.hw * .9, s: p.s }; };
  ctx.save(); ctx.globalAlpha *= a;
  K.view(ctx, c, 1, () => {
    const L = [], Rr = []; for (let i = 0; i <= 70; i++) { const u = -.08 + i / 70 * 1.06, p = at(Math.min(u, .985)); L.push([p.x - p.hw, p.y]); Rr.push([p.x + p.hw, p.y]); }
    ctx.beginPath(); L.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); Rr.slice().reverse().forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, ROAD.hor, 0, H + 80, [[0, mixHex(COLD.lit, SUN.hot, wm)], [.08, mixHex(COLD.base, mixHex(SUN.deep, VIOLET.c, .4), wm)], [.35, mixHex(NIGHT.d, mixHex(VIOLET.a, NIGHT.d, .5), wm)], [1, NIGHT.b]]); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.beginPath(); for (let i = 0; i <= 50; i++) { const p = at(i / 50 * .985); ctx.lineTo(p.x - p.hw * .25, p.y); } for (let i = 50; i >= 0; i--) { const p = at(i / 50 * .985); ctx.lineTo(p.x + p.hw * .25, p.y); } ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, ROAD.hor, 0, H, [[0, rgba(mixHex(COLD.core, SUN.core, wm), .45)], [.3, rgba(mixHex(COLD.lit, SUN.gold, wm), .1)], [1, rgba(SUN.gold, 0)]]); ctx.fill(); ctx.restore();
    ctx.strokeStyle = rgba(mixHex(COLD.lit, SUN.hot, wm), .5); ctx.lineWidth = 2.5;
    for (const sg of [-1, 1]) { ctx.beginPath(); for (let i = 0; i <= 50; i++) { const p = at(i / 50 * .985); ctx.lineTo(p.x + sg * p.hw * .94, p.y); } ctx.stroke(); }
    for (let n = 0; n < 40; n++) { const d0 = 1 + n * .55 - ((t * .4) % .55), d1 = d0 + .26, u0 = 1 - 1 / d0, u1 = 1 - 1 / d1; if (u0 < 0 || u1 > .975) continue; const p0 = at(u0), p1 = at(u1);
      ctx.fillStyle = rgba(mixHex(COLD.core, SUN.core, wm), .7 * clamp(p0.s * 3)); ctx.beginPath(); ctx.moveTo(p0.x - 4 * p0.s - 1, p0.y); ctx.lineTo(p0.x + 4 * p0.s + 1, p0.y); ctx.lineTo(p1.x + 4 * p1.s + .5, p1.y); ctx.lineTo(p1.x - 4 * p1.s - .5, p1.y); ctx.closePath(); ctx.fill(); }
  });
  ctx.restore();
  return (u) => { const p = at(u), v = K.viewPt(c, 1, p.x, p.y); return [v[0], v[1], p.s * v[2]]; };
}
// roadHouse(ctx, t, o): a small house by the leitbild road, at road position o.u on o.side (±1), o.dx px further out (scaled). o { cam, u,
//   side (1 right), dx, h (px at scale 1), door 0..1 (a shut door with a thin cold light line under it) | window 0..1 (a warm lit window),
//   cold 0..1, a }. Returns the screen rect of the door / window.
export function roadHouse(ctx, t, o = {}) {
  const c = o.cam || {}, p = roadAt(o.u ?? .3), sd = o.side ?? 1, s = p.s, a = o.a ?? 1; let res = null; if (a <= 0) return null;
  const hh = (o.h ?? 300) * s + 8, ww = hh * 1.1, x = p.x + sd * (p.hw + (o.dx ?? 200) * s) - ww / 2, y = p.y, cold = o.cold ?? 0;
  ctx.save(); ctx.globalAlpha *= a;
  K.view(ctx, c, 1, () => {
    ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x + ww / 2, y + 2, ww * .7, hh * .05, 0, 0, 7); ctx.fill();
    const body = mixHex(mixHex(P.ind1, VIOLET.b, .3), NIGHT.c, cold);
    ctx.fillStyle = lin(ctx, x, 0, x + ww, 0, [[0, body], [1, mixHex(body, P.night0, .35)]]);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - hh * .62); ctx.lineTo(x + ww / 2, y - hh); ctx.lineTo(x + ww, y - hh * .62); ctx.lineTo(x + ww, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(mixHex(SUN.hot, COLD.lit, cold), .3); ctx.beginPath(); ctx.moveTo(x, y - hh * .62); ctx.lineTo(x + ww / 2, y - hh); ctx.lineTo(x + ww / 2 + 3, y - hh + 3); ctx.lineTo(x + 3, y - hh * .62 + 2); ctx.closePath(); ctx.fill();
    if ((o.door ?? 0) > 0) { const dw = ww * .26, dh = hh * .46, dx = x + ww * .37, dy = y - dh; ctx.fillStyle = mixHex(NIGHT.a, COLD.deep, .5); ctx.fillRect(dx, dy, dw, dh); ctx.strokeStyle = rgba(COLD.lit, .55 * o.door); ctx.lineWidth = Math.max(1, hh * .012); ctx.strokeRect(dx, dy, dw, dh);
      ctx.fillStyle = rgba(COLD.core, .8 * o.door); ctx.fillRect(dx, y - Math.max(1, hh * .01), dw, Math.max(1, hh * .01)); const v = K.viewPt(c, 1, dx, dy), q = K.viewPt(c, 1, dx + dw, y); res = [v[0], v[1], q[0] - v[0], q[1] - v[1]]; }
    if ((o.window ?? 0) > 0) { const w2 = ww * .3, h2 = hh * .22, wx = x + ww * .35, wy = y - hh * .52, fl = o.window * (.92 + .08 * Math.sin(t * .9));
      halo(ctx, wx + w2 / 2, wy + h2 / 2, w2 * 2.4, .45 * fl, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = rgba(GOLD.lit, .95 * fl); ctx.fillRect(wx, wy, w2, h2);
      ctx.fillStyle = rgba(mixHex(P.night0, GOLD.shade, .3), .8); ctx.fillRect(wx + w2 / 2 - Math.max(.7, w2 * .03), wy, Math.max(1.4, w2 * .06), h2);
      const v = K.viewPt(c, 1, wx, wy), q = K.viewPt(c, 1, wx + w2, wy + h2); res = [v[0], v[1], q[0] - v[0], q[1] - v[1]]; }
  });
  ctx.restore(); return res;
}

// houseWin(cam, o): the screen rect of roadHouse's window without drawing (for carriers that start before the house is drawn)
export function houseWin(c, o = {}) { const p = roadAt(o.u ?? .3), sd = o.side ?? 1, s = p.s, hh = (o.h ?? 300) * s + 8, ww = hh * 1.1, x = p.x + sd * (p.hw + (o.dx ?? 200) * s) - ww / 2, y = p.y;
  const w2 = ww * .3, h2 = hh * .22, wx = x + ww * .35, wy = y - hh * .52; const v = K.viewPt(c, 1, wx, wy), q = K.viewPt(c, 1, wx + w2, wy + h2); return [v[0], v[1], q[0] - v[0], q[1] - v[1]]; }
// ---------------------------------------------------------------- 6.05 the map of Western Europe
export const STUDY13 = ['Austria', 'Belgium', 'Denmark', 'Finland', 'France', 'Germany', 'Ireland', 'Italy', 'Netherlands', 'Norway', 'Spain', 'Sweden', 'United Kingdom'];
// europe(ctx, t, o): o { x, y (screen point of lon 10 / lat 52), s (px per degree of latitude), u 0..1 (outlines draw in), study 0..1 (the
//   13 countries fill steel, one after another), hi 0..1 (a slow steel shimmer over the study area), a }. Coast + borders as thin lines.
export function europe(ctx, t, o = {}) {
  const x0 = o.x ?? 640, y0 = o.y ?? 450, s = o.s ?? 21, u = clamp(o.u ?? 1), st = clamp(o.study ?? 0); if (u <= 0) return;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1);
  const path = (ring) => { ctx.beginPath(); for (let i = 0; i < ring.length; i += 2) { const X = x0 + ring[i] * s, Y = y0 + ring[i + 1] * s; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.closePath(); };
  const names = Object.keys(GEO);
  // context first (dim), then the study countries
  names.filter((n) => !STUDY13.includes(n)).forEach((n) => { for (const r of GEO[n]) { path(r); ctx.fillStyle = rgba(NIGHT.b, .75 * u); ctx.fill(); ctx.strokeStyle = rgba(INK.sub, .14 * u); ctx.lineWidth = 1; ctx.stroke(); } });
  STUDY13.forEach((n, i) => { const k = clamp(u * 16 - i * .8), f = clamp(st * 16 - i * 1.0); if (k <= 0) return; for (const r of GEO[n] || []) { path(r);
    ctx.fillStyle = mixHex(NIGHT.d, mixHex(STEEL.shade, STEEL.base, .3 + .08 * Math.sin(t * .7 + i)), f * .85); ctx.globalAlpha = (o.a ?? 1) * k; ctx.fill();
    ctx.strokeStyle = rgba(mixHex(INK.sub, STEEL.lit, f), .5 + .4 * f); ctx.lineWidth = 1.4; ctx.stroke(); } });
  ctx.restore();
}
// mini country outline (for 7.25 COUNTRIES · ALLIANCES): fitted into a box w×h centred at (x, y). o { a, col, fill }
export function miniOutline(ctx, name, x, y, w, h, o = {}) {
  const rs = GEO[name]; if (!rs || (o.a ?? 1) <= 0) return; let mnx = 1e9, mny = 1e9, mxx = -1e9, mxy = -1e9;
  const main = rs.slice().sort((p, q) => q.length - p.length).slice(0, o.n ?? 3);
  for (const r of main) for (let i = 0; i < r.length; i += 2) { mnx = Math.min(mnx, r[i]); mxx = Math.max(mxx, r[i]); mny = Math.min(mny, r[i + 1]); mxy = Math.max(mxy, r[i + 1]); }
  const k = Math.min(w / (mxx - mnx), h / (mxy - mny)), cx = (mnx + mxx) / 2, cy = (mny + mxy) / 2;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || GOLD.lit; ctx.lineWidth = 1.6; ctx.lineJoin = 'round';
  for (const r of main) { ctx.beginPath(); for (let i = 0; i < r.length; i += 2) { const X = x + (r[i] - cx) * k, Y = y + (r[i + 1] - cy) * k; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.closePath(); if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); } ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- 6.03 the shut door, the queue
// queue(ctx, t, o): a wall with ONE shut door (cold light under it), a long queue of young silhouettes in front, receding to the right.
//   o { cam (view: wall .6, people 1), n (people shown, may grow), gy (ground y 780), doorX (520), a }. Returns the door rect (screen).
export function queue(ctx, t, o = {}) {
  const c = o.cam || {}, gy = o.gy ?? 780, dx = o.doorX ?? 520, a = o.a ?? 1; let res = null; if (a <= 0) return null;
  ctx.save(); ctx.globalAlpha *= a;
  K.view(ctx, c, .35, () => { ctx.fillStyle = lin(ctx, 0, -300, 0, gy, [[0, P.night0], [.7, mixHex(NIGHT.b, COLD.deep, .4)], [1, mixHex(NIGHT.c, COLD.deep, .5)]]); ctx.fillRect(-W, -H, W * 3, H * 3); K.stars(ctx, 17, 40, t, [-200, -100, W + 200, 300], .35); });
  K.view(ctx, c, .7, () => {   // the long wall
    ctx.fillStyle = lin(ctx, 0, gy - 520, 0, gy, [[0, mixHex(NIGHT.c, COLD.deep, .4)], [1, mixHex(NIGHT.b, COLD.deep, .3)]]); ctx.fillRect(-600, gy - 520, W + 1600, 520);
    ctx.fillStyle = rgba(COLD.lit, .12); ctx.fillRect(-600, gy - 520, W + 1600, 2);
    for (let i = 0; i < 12; i++) { const wx = -500 + i * 230; if (Math.abs(wx + 60 - dx) < 220) continue; ctx.fillStyle = rgba(NIGHT.a, .7); ctx.fillRect(wx, gy - 420, 120, 150); }
  });
  K.view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, gy, 0, H + 200, [[0, mixHex(NIGHT.c, COLD.deep, .5)], [1, P.night0]]); ctx.fillRect(-W, gy, W * 3, H);
    ctx.fillStyle = rgba(COLD.lit, .18); ctx.fillRect(-W, gy, W * 3, 2);
    // the door: shut; a cold light line under it, a lamp above it
    const dw = 170, dh = 330, x = dx - dw / 2, y = gy - dh;
    halo(ctx, dx, y - 40, 260, .35, rgba(COLD.lit, 1), COLD.core);
    ctx.fillStyle = mixHex(NIGHT.d, COLD.deep, .4); ctx.fillRect(x - 16, y - 16, dw + 32, dh + 16);
    ctx.fillStyle = lin(ctx, x, 0, x + dw, 0, [[0, mixHex(NIGHT.a, COLD.deep, .6)], [1, mixHex(NIGHT.a, COLD.deep, .3)]]); ctx.fillRect(x, y, dw, dh);
    ctx.strokeStyle = rgba(COLD.lit, .35); ctx.lineWidth = 2; ctx.strokeRect(x + 14, y + 14, dw - 28, dh * .42); ctx.strokeRect(x + 14, y + dh * .5, dw - 28, dh * .44);
    ctx.fillStyle = rgba(COLD.lit, .8); ctx.beginPath(); ctx.arc(x + dw - 26, y + dh * .52, 6, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(COLD.core, .9); ctx.fillRect(x, gy - 3, dw, 3);
    ctx.fillStyle = mixHex(NIGHT.d, COLD.base, .4); ctx.fillRect(dx - 30, y - 50, 60, 10); halo(ctx, dx, y - 36, 50, .7, rgba(COLD.lit, 1), COLD.core);
    res = K.viewRect(c, 1, x, y, dw, dh);
    // the queue: young figures, upright, waiting (backpacks, short coats), the line recedes to the right
    const r = prng(41), n = o.n ?? 16;
    const ppl = []; for (let i = 0; i < 22; i++) { const p = i / 21, xx = dx + 150 + i * 92 + r() * 20, hh = 250 - 40 * p + r() * 22, yy = gy + 30 + i * 2.5; ppl.push([xx, yy, hh, r(), i]); }
    ppl.reverse().forEach(([xx, yy, hh, rk, i]) => { const k = clamp(n - i); if (k <= 0) return; person(ctx, xx, yy, hh, { a: clamp(k * 1.5), dir: -1, long: rk < .3, look: .06 + .04 * Math.sin(t * .6 + i), light: 1, back: .45, rim: COLD.lit });
      if (rk > .45) { ctx.save(); ctx.globalAlpha *= clamp(k * 1.5); ctx.fillStyle = mixHex(NIGHT.d, COLD.deep, .5); ctx.beginPath(); ctx.roundRect(xx + hh * .07, yy - hh * .74, hh * .11, hh * .2, hh * .03); ctx.fill(); ctx.restore(); } });
  });
  ctx.restore(); return res;
}
// crowd(ctx, t, x0, x1, y, o): a dense crowd of silhouettes standing on a ground line y between x0 and x1, hot AMBER rim light behind
//   them (anger as heat, never red). o { n (40), h (90), u 0..1 (they gather from the sides), heat 0..1, a, seed }
export function crowd(ctx, t, x0, x1, y, o = {}) {
  const u = clamp(o.u ?? 1), heat = o.heat ?? 1; if (u <= 0) return; const r = prng(o.seed ?? 23), n = o.n ?? 40, h = o.h ?? 90;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  // the heat behind them: soft amber glows along the ground (no hard box), a warm line on the ground
  if (heat * u > 0) { const m = 7; for (let i = 0; i < m; i++) { const gx = lerp(x0 + 20, x1 - 20, i / (m - 1)); halo(ctx, gx, y - h * .45, h * 1.25, .4 * heat * u * (.8 + .2 * Math.sin(t * 1.3 + i * 2)), rgba(AMBER.base, 1), AMBER.lit); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, x0 - 40, 0, x1 + 40, 0, [[0, rgba(AMBER.lit, 0)], [.2, rgba(AMBER.lit, .35 * heat * u)], [.8, rgba(AMBER.lit, .35 * heat * u)], [1, rgba(AMBER.lit, 0)]]); ctx.fillRect(x0 - 40, y + 6, x1 - x0 + 80, 3); ctx.restore(); }
  const ps = []; for (let i = 0; i < n; i++) ps.push([lerp(x0, x1, r()), y - 4 + r() * 14, h * (.8 + r() * .35), r(), r()]);
  ps.sort((p, q) => p[1] - q[1]).forEach(([xx, yy, hh, rk, d], i) => { const from = rk < .5 ? x0 - 300 : x1 + 300, k = clamp(u * 1.6 - d * .6); if (k <= 0) return;
    person(ctx, lerp(from, xx, expoOut(k)), yy, hh, { a: clamp(k * 2), dir: rk < .5 ? 1 : -1, long: d < .3, look: .1 + .05 * Math.sin(t * 2 + i), light: 1, back: .7, rim: AMBER.lit, armR: d > .8 ? [2.6 + .15 * Math.sin(t * 3 + i), 2.8] : undefined }); });
  ctx.restore();
}

// ---------------------------------------------------------------- 7.01–7.08 vignettes along the warm road map
// valley(ctx, t, x, y, w, o): a far valley at dusk above the road (two hill layers), village lights come on one by one. o { lights 0..1, a }
export function valley(ctx, t, x, y, w, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const r = prng(61);
  for (const [k, col, hh] of [[0, mixHex(VIOLET.a, NIGHT.d, .3), 150], [1, mixHex(NIGHT.c, VIOLET.a, .2), 100]]) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - w / 2, y); for (let i = 0; i <= 24; i++) { const p = i / 24; ctx.lineTo(x - w / 2 + w * p, y - hh * (.35 + .65 * Math.sin(Math.PI * p) ** 1.5) * (k ? 1 - .7 * Math.exp(-(((p - .5) / .18) ** 2)) : 1) - 10 * Math.sin(p * 9 + k)); } ctx.lineTo(x + w / 2, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(SUN.hot, .25); ctx.lineWidth = 1.5; ctx.stroke(); }
  const L = o.lights ?? 0; for (let i = 0; i < 26; i++) { const px = x + (r() - .5) * w * .7, py = y - 8 - r() * 60 * (1 - Math.abs(px - x) / w), k = clamp(L * 30 - i * 1.05); if (k <= 0) continue;
    halo(ctx, px, py, 16, .5 * k, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = rgba(GOLD.core, k * (.85 + .15 * Math.sin(t * 2 + i))); ctx.fillRect(px - 2, py - 2, 4, 4); }
  ctx.restore();
}
// roadSign(ctx, x, y, h, kind, t, o): an ordinary road sign on a post standing on y: kind 'speed' (a round sign with a number), 'curve',
//   'text' (a rectangular sign with o.text in caps: LAND VALUE TAX), o { a, col, text, num }
export function roadSign(ctx, x, y, h, kind, t, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const sw = drift(t, .6, x * .01);
  ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .4); ctx.fillRect(x - 2.5, y - h, 5, h);
  ctx.translate(x + sw, y - h);
  if (kind === 'speed') { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.arc(0, 0, h * .22, 0, 7); ctx.fill(); ctx.strokeStyle = mixHex(STEEL.shade, NIGHT.d, .3); ctx.lineWidth = h * .04; ctx.stroke(); K.T(ctx, String(o.num ?? 50), 0, h * .08, { size: h * .2, weight: 700, col: PAPER.ink, align: 'center' }); }
  else if (kind === 'curve') { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(0, -h * .24); ctx.lineTo(h * .24, 0); ctx.lineTo(0, h * .24); ctx.lineTo(-h * .24, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = PAPER.ink; ctx.lineWidth = h * .03; ctx.beginPath(); ctx.moveTo(-h * .06, h * .1); ctx.quadraticCurveTo(-h * .06, -h * .04, h * .06, -h * .1); ctx.stroke(); }
  else { const tw = K.capsW(o.text, h * .11, .12) + h * .2, th = h * .3; ctx.fillStyle = o.col || mixHex(PAPER.lit, GOLD.lit, .25); ctx.beginPath(); ctx.roundRect(-tw / 2, -th / 2, tw, th, h * .03); ctx.fill(); ctx.strokeStyle = rgba(PAPER.ink, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-tw / 2 + 5, -th / 2 + 5, tw - 10, th - 10, h * .02); ctx.stroke();
    K.T(ctx, o.text, 0, h * .04, { size: h * .11, weight: 700, col: PAPER.ink, align: 'center', spacing: .12 }); }
  ctx.restore();
}
// small houses along the road (the share's coin lights run to them): returns their door points
export function houses(ctx, t, xs, y, h, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const out = [];
  xs.forEach((x, i) => { const hh = h * (.85 + .2 * Math.sin(i * 2.3)), ww = hh * 1.05; ctx.fillStyle = mixHex(P.ind1, VIOLET.b, .35); ctx.beginPath(); ctx.moveTo(x - ww / 2, y); ctx.lineTo(x - ww / 2, y - hh * .6); ctx.lineTo(x, y - hh); ctx.lineTo(x + ww / 2, y - hh * .6); ctx.lineTo(x + ww / 2, y); ctx.closePath(); ctx.fill();
    const lt = (o.lit ?? 1) * (.85 + .15 * Math.sin(t * .8 + i)); ctx.fillStyle = rgba(GOLD.lit, .8 * lt); ctx.fillRect(x - ww * .3, y - hh * .5, ww * .2, hh * .18); ctx.fillRect(x + ww * .1, y - hh * .5, ww * .2, hh * .18);
    ctx.fillStyle = rgba(GOLD.base, .5 + .5 * (o.door ?? 0)); ctx.fillRect(x - ww * .08, y - hh * .3, ww * .16, hh * .3); out.push([x, y - hh * .15]); });
  ctx.restore(); return out;
}
// coinStream(ctx, t, from, tos, o): a steady stream of small gold coin lights from a point to every target (arcs). o { u 0..1 (flow on), a }
export function coinStream(ctx, t, from, tos, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  tos.forEach(([tx, ty], j) => { const mx = (from[0] + tx) / 2, my = Math.min(from[1], ty) - 70 - 20 * (j % 3);
    for (let k = 0; k < 7; k++) { const p = ((t * .45 + k / 7 + j * .13) % 1); if (p > u * 1.2) continue; const q = 1 - p, x = q * q * from[0] + 2 * q * p * mx + p * p * tx, y = q * q * from[1] + 2 * q * p * my + p * p * ty, a = Math.sin(Math.PI * p);
      halo(ctx, x, y, 10, .35 * a, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = rgba(GOLD.core, .9 * a); ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill(); } });
  ctx.restore();
}
// turbine(ctx, t, x, y, h, o): a wind turbine on a hill (y = its foot); blades turn slowly. o { a, col }
export function turbine(ctx, t, x, y, h, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const col = o.col || mixHex(P.cream, VIOLET.c, .35);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - h * .025, y); ctx.lineTo(x - h * .012, y - h); ctx.lineTo(x + h * .012, y - h); ctx.lineTo(x + h * .025, y); ctx.closePath(); ctx.fill();
  ctx.translate(x, y - h); ctx.rotate(t * .7); for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.moveTo(-h * .012, 0); ctx.quadraticCurveTo(-h * .03, -h * .3, 0, -h * .5); ctx.quadraticCurveTo(h * .015, -h * .25, h * .012, 0); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = mixHex(col, '#ffffff', .3); ctx.beginPath(); ctx.arc(0, 0, h * .025, 0, 7); ctx.fill();
  ctx.restore();
}
// villageGirl(ctx, t, o): a room in a far village at night, one electric lamp, a girl (indigo silhouette, no face) at a small table doing
//   homework, a book, an emptied plate, (o.tablet 0..1) her tablet with the cyan disc and a small lever. o { cam, lamp 0..1, tablet, a }
//   returns { disc: [x, y, r] (the tablet disc, screen), tablet: [x, y, w, h] }
export const VG = { gy: 830, top: 650, lamp: [930, 300], tablet: [1040, 560, 120, 80] };
export function villageGirl(ctx, t, o = {}) {
  const c = o.cam || {}, lamp = o.lamp ?? 1, res = {}; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  K.view(ctx, c, .3, () => {   // the night outside the open doorway: hills, a few far lights, stars
    ctx.fillStyle = lin(ctx, 0, -200, 0, VG.gy, [[0, P.night0], [.6, VIOLET.a], [1, mixHex(VIOLET.b, SUN.deep, .3)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    K.stars(ctx, 88, 90, t, [-200, -150, W + 200, 420], .6);
    ctx.fillStyle = mixHex(NIGHT.c, VIOLET.a, .3); ctx.beginPath(); ctx.moveTo(-400, 640); for (let x = -400; x <= W + 400; x += 60) ctx.lineTo(x, 600 - 60 * Math.sin(x * .003 + 1) - 30 * Math.sin(x * .011)); ctx.lineTo(W + 400, H); ctx.lineTo(-400, H); ctx.closePath(); ctx.fill();
    const r = prng(5); for (let i = 0; i < 9; i++) { const x = 100 + r() * 1700, y = 610 + r() * 40; ctx.fillStyle = rgba(GOLD.lit, .55 + .2 * Math.sin(t + i)); ctx.fillRect(x, y, 3, 3); }
  });
  K.view(ctx, c, .75, () => {   // the room: walls of a simple house, an open doorway at the left
    ctx.fillStyle = lin(ctx, 0, 0, 0, VG.gy, [[0, mixHex(P.night0, AMBER.deep, .25)], [1, mixHex(P.ind1, AMBER.shade, .3 * lamp)]]);
    ctx.beginPath(); ctx.rect(-600, -200, W + 1200, VG.gy + 200); ctx.rect(250, 260, 300, VG.gy - 260); ctx.fill('evenodd');
    ctx.strokeStyle = rgba(AMBER.shade, .4); ctx.lineWidth = 6; ctx.strokeRect(250, 260, 300, VG.gy - 260);
    ctx.fillStyle = rgba(NIGHT.a, .5); ctx.fillRect(-600, -200, W + 1200, 60);
  });
  K.view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, VG.gy, 0, H + 200, [[0, mixHex(P.ind1, AMBER.shade, .35 * lamp)], [1, P.night0]]); ctx.fillRect(-W, VG.gy, W * 3, H);
    const [lx, ly] = VG.lamp; ctx.strokeStyle = rgba(P.night0, .9); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(lx, -200); ctx.lineTo(lx, ly - 14); ctx.stroke();
    if (lamp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, ly, 0, VG.top + 30, [[0, rgba(GOLD.lit, .22 * lamp)], [1, rgba(GOLD.lit, .05 * lamp)]]); ctx.beginPath(); ctx.moveTo(lx - 10, ly); ctx.lineTo(lx + 10, ly); ctx.lineTo(lx + 380, VG.top + 30); ctx.lineTo(lx - 380, VG.top + 30); ctx.closePath(); ctx.fill(); ctx.restore();
      halo(ctx, lx, ly, 240, .55 * lamp, rgba(GOLD.lit, 1), GOLD.core); }
    ctx.fillStyle = rgba(GOLD.core, lamp); ctx.beginPath(); ctx.ellipse(lx, ly, 11, 14, 0, 0, 7); ctx.fill();
    // the girl, seated (the table hides her legs), bent a little over her book
    person(ctx, 805, VG.top + 100, 205, { dir: 1, long: true, lean: .14, look: -.22 + .04 * Math.sin(t * .7), light: 1, back: .5, armR: [1.15 + .06 * Math.sin(t * 2.6), 1.95 + .05 * Math.sin(t * 2.6 + 1)], rim: GOLD.lit });
    // table
    ctx.fillStyle = lin(ctx, 0, VG.top, 0, VG.gy, [[0, mixHex(NIGHT.d, GOLD.shade, .5 * lamp)], [.06, mixHex(NIGHT.c, GOLD.shade, .2)], [1, NIGHT.a]]); ctx.fillRect(700, VG.top, 560, 26); ctx.fillRect(720, VG.top + 26, 18, VG.gy - VG.top - 26); ctx.fillRect(1222, VG.top + 26, 18, VG.gy - VG.top - 26);
    ctx.fillStyle = rgba(GOLD.lit, .4 * lamp); ctx.fillRect(700, VG.top, 560, 2);
    // a cloth over the table hangs to below her knees: she sits (no legs standing under it)
    ctx.fillStyle = lin(ctx, 0, VG.top, 0, VG.top + 130, [[0, mixHex(VIOLET.a, GOLD.shade, .35 * lamp)], [1, mixHex(NIGHT.b, VIOLET.a, .4)]]); ctx.beginPath(); ctx.moveTo(696, VG.top + 4); ctx.lineTo(1264, VG.top + 4); ctx.lineTo(1270, VG.top + 128); for (let x = 1270; x >= 690; x -= 40) ctx.lineTo(x, VG.top + 128 + 5 * Math.sin(x * .05)); ctx.closePath(); ctx.fill();
    // the open book, the emptied plate
    ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(850, VG.top - 2); ctx.lineTo(905, VG.top - 10); ctx.lineTo(960, VG.top - 2); ctx.lineTo(960, VG.top); ctx.lineTo(850, VG.top); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mixHex(PAPER.body, NIGHT.d, .2); ctx.beginPath(); ctx.ellipse(1190, VG.top - 3, 42, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = mixHex(PAPER.lit, GOLD.lit, .2); ctx.beginPath(); ctx.ellipse(1190, VG.top - 5, 30, 4, 0, 0, 7); ctx.fill();
    // her tablet, propped up
    const tb = o.tablet ?? 0; if (tb > 0) { const [tx, ty, tw, th] = VG.tablet; ctx.save(); ctx.globalAlpha *= clamp(tb * 2); ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.beginPath(); ctx.roundRect(tx - 6, ty - 6, tw + 12, th + 12, 7); ctx.fill();
      ctx.fillStyle = mixHex(NIGHT.a, CYAN.deep, .5); ctx.fillRect(tx, ty, tw, th); K.machine(ctx, tx + tw * .38, ty + th / 2, 14, t, { think: .3 }); K.lever(ctx, tx + tw * .78, ty + th - 10, 46, t, { lit: .8, small: true });
      halo(ctx, tx + tw / 2, ty + th / 2, 120, .2, rgba(CYAN.body, 1), CYAN.core);
      ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.beginPath(); ctx.moveTo(tx + tw * .35, ty + th + 6); ctx.lineTo(tx + tw * .65, ty + th + 6); ctx.lineTo(tx + tw * .6, VG.top); ctx.lineTo(tx + tw * .4, VG.top); ctx.closePath(); ctx.fill(); ctx.restore();
      const p = K.viewPt(c, 1, tx + tw * .38, ty + th / 2); res.disc = [p[0], p[1], 14 * p[2]]; res.tablet = K.viewRect(c, 1, tx, ty, tw, th); }
  });
  ctx.restore(); return res;
}
// ---------------------------------------------------------------- screens for the 2050 kitchen table (tabletFn helpers)
// libraryAsk(ctx, x, y, w, h, t, u, ask): shelves of books stream into the cyan disc (u 0..1), then the question (ask 0..1)
export function libraryAsk(ctx, x, y, w, h, t, u, ask) {
  const cx = x + w * .62, cy = y + h * .42;
  for (let i = 0; i < 4; i++) { const sy = y + 18 + i * 26; ctx.fillStyle = rgba(CYAN.body, .25); ctx.fillRect(x + 8, sy + 16, w * .32, 2);
    for (let j = 0; j < 9; j++) { const bx = x + 10 + j * 8, bh = 10 + (j * 7 + i * 3) % 7; ctx.fillStyle = rgba(mixHex(CYAN.body, P.cream, .4), .5); ctx.fillRect(bx, sy + 16 - bh, 5, bh); } }
  for (let k = 0; k < 14; k++) { const p = ((t * .6 + k / 14) % 1) * clamp(u * 1.4), sx = x + 14 + (k * 13) % (w * .3), sy = y + 20 + (k * 29) % 100; if (p <= 0) continue; const px = lerp(sx, cx, sineIO(p)), py = lerp(sy, cy, sineIO(p));
    ctx.fillStyle = rgba(CYAN.core, .8 * Math.sin(Math.PI * p)); ctx.fillRect(px - 2, py - 3, 4, 6); }
  K.machine(ctx, cx, cy, 20, t, { think: .5 + .3 * u });
  if (ask > 0) K.T(ctx, 'WHAT DO YOU WANT?', x + w / 2, y + h - 12, { size: 13, weight: 700, col: CYAN.core, align: 'center', spacing: .12, a: clamp(ask * 2) });
}
// chatScreen: a rebuilt chat (no logo): your bubble, the assistant's bubble; NOTHING in an ad slot (the beat 7.12)
export function chatScreen(ctx, x, y, w, h, t, u) {
  const b = (bx, by, bw, col, a) => { ctx.fillStyle = rgba(col, a); ctx.beginPath(); ctx.roundRect(bx, by, bw, 18, 8); ctx.fill(); };
  b(x + w - 110, y + 14, 98, mixHex(P.cream, GOLD.lit, .4), .85 * clamp(u * 3));
  b(x + 12, y + 42, 150, CYAN.body, .5 * clamp(u * 3 - .5)); b(x + 12, y + 64, 120, CYAN.body, .5 * clamp(u * 3 - 1));
  b(x + w - 90, y + 94, 78, mixHex(P.cream, GOLD.lit, .4), .85 * clamp(u * 3 - 1.5));
  K.machine(ctx, x + 22, y + h - 18, 9, t, { think: .3 });
}
// phoneOnTable(ctx, t, x, y, o): a phone propped on the table (bottom centre x, y), screen: incoming SHARE (gold bar), RENT (steel bar,
//   smaller). o { share 0..1, rent 0..1, a }. Returns the screen rect.
export function phoneOnTable(ctx, t, x, y, o = {}) {
  const w = 74, h = 132, sx = x - w / 2, sy = y - h - 8; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .5); ctx.beginPath(); ctx.roundRect(sx - 5, sy - 5, w + 10, h + 10, 10); ctx.fill();
  ctx.fillStyle = mixHex(NIGHT.a, NIGHT.d, .6); ctx.fillRect(sx, sy, w, h);
  const s = o.share ?? 0, r = o.rent ?? 0;
  if (s > 0) { K.T(ctx, 'SHARE', sx + 8, sy + 30, { size: 10, weight: 700, col: GOLD.lit, spacing: .14, a: clamp(s * 3) }); ctx.fillStyle = GOLD.lit; ctx.fillRect(sx + 8, sy + 38, (w - 16) * expoOut(s), 8); halo(ctx, sx + 8 + (w - 16) * expoOut(s), sy + 42, 16, .4 * clamp(s * 3), rgba(GOLD.lit, 1), GOLD.core); }
  if (r > 0) { K.T(ctx, 'RENT', sx + 8, sy + 72, { size: 10, weight: 700, col: STEEL.lit, spacing: .14, a: clamp(r * 3) }); ctx.fillStyle = STEEL.base; ctx.fillRect(sx + 8, sy + 80, (w - 16) * .42 * expoOut(r), 8); }
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.fillRect(x - 12, sy + h + 5, 24, 4);
  if (s > 0) halo(ctx, x, sy + h / 2, 110, .15, rgba(GOLD.lit, 1), GOLD.core);
  ctx.restore(); return [sx, sy, w, h];
}
// ---------------------------------------------------------------- c10 pieces
// stepCard(ctx, t, x, y, w, n, head, body, u, o): a calm next-step card: number, a caps head (gold), a serif line. o { dim 0..1, a }
export function stepCard(ctx, t, x, y, w, n, head, body, u, o = {}) {
  if (u <= 0) return; const e = expoOut(u), lines = K.wrap(body, 44, w - 70), h = 150 + lines.length * 52, dim = o.dim ?? 0;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (1 - .55 * dim) * (o.a ?? 1); ctx.translate(0, (1 - e) * 40 + drift(t, 2, n));
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 8, y + 14, w, h, 14); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .75); ctx.lineWidth = 2; ctx.stroke();
  K.T(ctx, String(n), x + 34, y + 76, { size: 54, serif: true, col: GOLD.lit });
  caps(ctx, head, x + 90, y + 64, span(u, .15, .6), { size: 21, col: GOLD.lit, spacing: .2 });
  lines.forEach((ln, i) => big(ctx, ln, x + 90, y + 122 + i * 52, 44, span(u, .25 + i * .1, .85 + i * .1)));
  ctx.restore(); return h;
}
// subscribeLight(ctx, t, x, y, u): a quiet pill of light with SUBSCRIBE in caps (no logo, no button graphics)
export function subscribeLight(ctx, t, x, y, u) {
  if (u <= 0) return; const w = 300, h = 66, e = expoOut(u); ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  halo(ctx, x, y, 220, .35 * e * (.9 + .1 * Math.sin(t * 2)), rgba(GOLD.lit, 1), GOLD.core);
  ctx.strokeStyle = rgba(GOLD.core, .9); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x - w / 2 * e, y - h / 2, w * e, h, h / 2); ctx.stroke();
  caps(ctx, 'SUBSCRIBE', x, y + 9, span(u, .3, 1), { size: 26, col: GOLD.core, align: 'center', spacing: .3 });
  ctx.restore();
}
// sketchSheet(ctx, t, x, y, w, h, kind, u, o): a pinned paper sketch of this film (kind 'road': the road to the sun with levers;
//   'map': the road map with 8 levers; 'lever': one big lever), pencil lines draw in with u. o { rot, a }
export function sketchSheet(ctx, t, x, y, w, h, kind, u, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x + w / 2, y + h / 2); ctx.rotate((o.rot ?? 0) + drift(t, .004, x)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(8, 12, w, h); ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = mixHex(GOLD.base, P.night0, .2); ctx.beginPath(); ctx.arc(w / 2, 14, 6, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.ink, .75); ctx.lineWidth = 2; ctx.lineCap = 'round'; const e = clamp(u);
  const seg = (pts, k) => { if (k <= 0) return; ctx.beginPath(); const n = Math.max(2, Math.floor(pts.length * k)); for (let i = 0; i < n; i++) i ? ctx.lineTo(...pts[i]) : ctx.moveTo(...pts[i]); ctx.stroke(); };
  if (kind === 'road') { const hy = h * .38, cx = w * .52; ctx.beginPath(); ctx.arc(cx, hy, w * .09, Math.PI, 0); ctx.globalAlpha *= 1; if (e > .1) ctx.stroke();
    seg([[w * .08, hy], [w * .92, hy]], span(e, 0, .3)); seg(Array.from({ length: 20 }, (_, i) => [lerp(cx - 3, w * .12, (i / 19) ** 1.4), lerp(hy, h * .92, i / 19)]), span(e, .2, .6)); seg(Array.from({ length: 20 }, (_, i) => [lerp(cx + 3, w * .7, (i / 19) ** 1.4), lerp(hy, h * .92, i / 19)]), span(e, .25, .65));
    for (let i = 0; i < 4; i++) { const k = span(e, .6 + i * .08, .7 + i * .08); if (k > 0) { const lx = lerp(cx + 12, w * .8, (i / 3) ** 1.3), ly = lerp(hy + 8, h * .86, i / 3), lh = lerp(10, 40, i / 3); seg([[lx, ly], [lx + lh * .4, ly - lh]], k); } } }
  else if (kind === 'map') { const my = h * .55; seg([[w * .08, my], [w * .92, my]], span(e, 0, .35)); seg([[w * .08, my + 14], [w * .92, my + 14]], span(e, .1, .45));
    for (let i = 0; i < 8; i++) { const k = span(e, .4 + i * .06, .5 + i * .06), lx = w * (.14 + i * .07); seg([[lx, my], [lx + 10, my - 40]], k); }
    ctx.beginPath(); ctx.arc(w * .92, my, 18, Math.PI, 0); if (e > .9) ctx.stroke(); }
  else { const px = w * .5, py = h * .78; seg([[px - w * .25, py], [px + w * .25, py]], span(e, 0, .3)); ctx.beginPath(); ctx.arc(px, py - 10, h * .3, -Math.PI / 2 - .6, -Math.PI / 2 + .6); if (e > .3) ctx.stroke(); seg([[px, py - 10], [px + h * .2, py - h * .5]], span(e, .4, .8));
    ctx.strokeRect(px + h * .2 - 12, py - h * .5 - 8, 24, 16); }
  ctx.restore();
}
// the GEO data: Western Europe from Natural Earth 1:50m (public domain), via world-atlas@2.0.2 countries-50m.json; projection
// x = (lon − 10°)·cos 52°, y = −(lat − 52°), degrees; Douglas–Peucker simplified (study countries .07°, context .16°). Built by B3 (geo.py).
export const GEO = {"United Kingdom":[[-7.8,0.38,-8.18,0.61,-8.55,0.41,-8.76,0.43,-8.68,0.34,-8.86,0.26,-9.17,0.37,-9.34,0.26,-9.4,0.12,-9.35,0.05,-8.75,-0.28,-8.61,-0.54,-8.67,-0.61,-8.68,-0.92,-9.04,-0.81,-8.78,-1.14,-8.27,-1.34,-8.06,-1.26,-8.11,-1.39,-8.04,-1.43,-7.85,-1.31,-8.04,-1.51,-7.96,-1.73,-8.02,-1.77,-8.02,-1.91,-7.91,-2.14,-8.11,-2.13,-8.35,-2.47,-8.29,-2.77,-8.03,-2.95,-8.34,-2.95,-8.59,-2.78,-9.12,-2.85,-9.18,-2.69,-9.25,-2.76,-9.34,-2.99,-9.27,-2.99,-9.04,-3.5,-9.17,-3.7,-9.16,-3.87,-8.98,-3.94,-9.14,-4.05,-9.11,-4.16,-9.38,-3.89,-9.29,-4.2,-9.49,-4.0,-9.46,-3.83,-9.58,-3.39,-9.68,-3.33,-9.66,-3.62,-9.55,-3.8,-9.62,-3.81,-9.61,-4.05,-9.35,-4.76,-9.64,-4.53,-9.93,-4.71,-9.68,-4.85,-9.77,-4.9,-9.58,-5.23,-9.74,-5.44,-9.59,-5.55,-9.69,-5.67,-9.61,-5.88,-9.33,-5.88,-9.49,-6.07,-9.44,-6.24,-9.24,-6.26,-9.29,-6.38,-9.25,-6.57,-8.53,-6.58,-8.03,-6.62,-8.13,-6.32,-8.61,-5.96,-8.64,-5.85,-8.53,-5.82,-8.7,-5.58,-8.25,-5.71,-7.43,-5.7,-7.25,-5.49,-7.75,-4.56,-8.19,-4.36,-7.93,-4.4,-7.8,-4.25,-8.23,-4.03,-8.49,-4.09,-8.03,-3.95,-7.76,-4.03,-7.48,-3.9,-7.18,-3.57,-6.92,-2.7,-6.57,-2.5,-6.21,-2.12,-6.28,-2.02,-6.08,-1.61,-6.56,-1.72,-6.34,-1.69,-5.99,-1.34,-5.94,-1.16,-6.13,-0.91,-5.98,-0.81,-5.81,-0.97,-5.37,-0.92,-5.14,-0.75,-5.08,-0.58,-5.18,-0.12,-5.4,0.03,-5.37,0.16,-5.69,0.27,-5.6,0.31,-5.61,0.43,-5.9,0.53,-5.28,0.64,-5.3,0.82,-5.57,1.07,-5.97,1.22,-6.64,1.24,-7.03,1.1,-6.98,1.18,-7.09,1.25,-7.41,1.28,-7.37,1.37,-7.41,1.4,-8.0,1.28,-8.25,1.37,-8.42,1.76,-8.74,1.61,-9.07,1.71,-9.31,1.96,-9.62,1.95,-9.64,1.87,-9.17,1.47,-8.98,1.22,-8.94,1.02,-8.8,0.97,-8.74,0.81,-8.09,0.79],[-6.96,-8.54,-6.81,-8.38,-6.96,-7.88,-6.94,-8.11,-7.02,-8.19,-7.18,-8.28,-7.0,-8.33,-7.12,-8.5,-7.0,-8.61],[-9.97,-6.36,-10.19,-6.09,-10.11,-6.02,-10.44,-5.75,-10.52,-5.81,-10.38,-5.92,-10.5,-6.02,-10.48,-6.22,-10.3,-6.19,-10.33,-6.3,-10.0,-6.5],[-9.94,-5.51,-9.93,-5.31,-9.65,-5.23,-9.84,-5.04,-9.87,-5.2,-10.05,-5.2,-10.32,-5.44,-10.07,-5.67],[-9.99,-2.09,-10.25,-2.06,-10.25,-2.16,-10.47,-2.41,-10.69,-2.12,-10.99,-2.22,-11.17,-2.45,-10.93,-2.59,-11.03,-2.7,-10.81,-2.77,-10.7,-3.03,-10.53,-3.05,-10.43,-3.18,-9.93,-3.22,-9.68,-2.82,-9.77,-2.64,-9.59,-2.66,-9.52,-2.5,-9.65,-2.55,-9.64,-2.38,-9.58,-2.37,-9.61,-2.27,-9.74,-2.24,-9.86,-2.05]],"Ukraine":[[17.37,4.91,15.9,5.38,15.43,5.9,15.53,5.56,15.3,5.81,15.36,6.27,14.66,5.79,13.84,5.92,13.44,5.72,13.55,5.57,13.27,5.44,13.9,5.38,13.57,5.36,13.4,4.79,13.47,5.35,12.8,5.45,12.45,6.13,12.09,6.28,12.13,6.74,11.95,6.58,11.55,6.77,11.21,6.55,11.66,5.95,11.67,5.54,12.39,5.58,11.78,4.51,11.78,4.04,10.8,3.52,9.22,4.28,8.13,3.92,7.93,4.05,7.47,3.59,7.72,2.93,7.91,2.96,7.82,2.83,7.82,2.39,8.67,1.47,8.38,0.39,8.84,0.13,9.8,0.09,10.9,0.52,11.76,0.37,11.91,0.62,12.41,0.52,12.65,0.74,12.67,0.31,12.92,-0.05,14.61,-0.34,15.02,0.22,14.85,0.32,14.91,0.74,15.58,0.96,15.76,1.63,16.39,1.79,16.88,1.59,17.27,2.08,17.4,1.95,18.47,2.4,18.46,2.87,18.28,2.99,18.47,3.18,18.25,3.41,18.44,3.73,18.33,4.11,17.46,4.39]],"Tunisia":[[0.93,18.82,0.95,19,-1.1,19,-1.38,18.77,-1.53,17.92,-1.08,17.27,-1.04,15.81,-1.1,15.48,-0.53,14.81,0.05,14.75,0.25,15.27,0.65,14.93,0.69,15.13,0.29,15.82,0.69,16.76,0.02,17.86,0.19,18.27,0.59,18.37]],"Switzerland":[[-0.29,4.48,-0.32,4.94,0.28,5.1,0.27,5.45,0.05,5.4,0.08,5.76,-0.43,5.5,-0.64,6.17,-1.0,5.55,-1.32,6.05,-1.77,6.12,-2.0,5.58,-2.48,5.85,-1.87,4.55,-0.88,4.22]],"Sweden":[[5.59,-5.84,5.43,-5.71,5.41,-5.48,5.49,-5.4,5.13,-4.98,5.02,-4.92,5.05,-5.01,5.1,-5.08,4.99,-5.27,5.01,-5.56,5.26,-5.83,5.48,-5.92],[4.02,-4.29,3.94,-4.31,3.95,-4.57,4.31,-5.32,4.38,-5.32],[0.85,-7.04,0.91,-6.91,1.01,-6.93,1.11,-7.29,1.03,-7.59,1.19,-7.86,1.53,-8.11,1.59,-8.45,1.41,-9.0,1.67,-9.06,1.77,-9.35,1.33,-9.72,1.42,-10.28,1.3,-10.59,1.3,-10.92,1.36,-11.0,1.23,-11.29,1.36,-11.49,1.34,-11.6,1.72,-12.0,2.44,-12.01,2.5,-12.1,2.55,-12.26,2.51,-12.46,2.25,-12.58,2.76,-13.3,2.85,-13.79,2.8,-14.13,3.38,-14.31,3.34,-14.49,3.94,-15.06,3.96,-15.15,3.77,-15.43,4.06,-15.63,4.18,-15.9,4.51,-16.1,4.87,-15.97,5.04,-16.2,5.03,-16.53,5.11,-16.56,6.14,-16.36,6.31,-16.48,6.14,-16.54,6.37,-16.85,6.23,-17.02,6.54,-17.04,7.39,-16.52,7.91,-16.37,8.4,-15.95,8.31,-15.87,8.28,-15.46,8.46,-15.42,8.4,-15.13,8.61,-14.81,8.44,-14.48,8.44,-14.25,8.62,-14.06,8.71,-13.81,8.07,-13.74,7.63,-13.86,7.54,-13.6,7.12,-13.41,7.15,-13.26,7.03,-13.32,7.13,-13.13,6.86,-12.81,7.01,-12.54,7.09,-12.46,7.06,-12.38,6.78,-12.18,6.63,-11.87,5.99,-11.46,5.76,-11.48,5.56,-11.24,5.3,-11.18,5.12,-11.0,5.23,-10.99,5.21,-10.9,5.03,-10.79,4.85,-10.87,4.91,-10.72,4.87,-10.66,4.95,-10.6,4.54,-10.46,4.7,-10.23,4.54,-9.87,4.6,-9.68,4.43,-9.72,4.39,-9.57,4.46,-8.7,4.72,-8.54,4.9,-8.59,5.27,-8.25,5.25,-8.15,5.41,-8.08,5.54,-7.83,4.9,-7.36,5.27,-7.39,5.31,-7.33,5.18,-7.29,5.1,-7.11,4.3,-6.65,3.82,-6.64,4.26,-6.49,4.1,-6.43,4.17,-6.21,4.12,-5.92,4.04,-5.81,4.1,-5.5,3.99,-5.26,4.02,-5.07,3.65,-4.17,2.9,-4.13,2.93,-4.03,2.81,-4.05,2.59,-3.83,2.67,-3.53,2.57,-3.4,1.78,-3.41,1.83,-3.75,1.52,-4.29,1.72,-4.26,1.64,-4.44,1.76,-4.45,1.77,-4.62,1.49,-4.91,1.27,-5.45,1.21,-5.43,1.16,-5.68,1.07,-5.72,1.05,-5.97,0.89,-6.12,0.88,-6.34,0.77,-6.37,0.71,-6.99,0.74,-7.08]],"Spain":[[-4.22,12.21,-4.03,12.3,-4.21,12.67,-4.43,12.61,-4.54,12.44,-4.62,12.52,-4.7,12.39,-4.44,12.15,-4.21,12.03],[-7.26,8.59,-7.02,8.76,-7.04,8.96,-6.96,8.9,-6.18,9.31,-5.77,9.31,-5.73,9.15,-5.33,9.31,-5.26,9.56,-5.11,9.5,-4.93,9.64,-4.52,9.66,-4.38,9.54,-4.18,9.57,-4.12,9.71,-4.21,9.74,-4.16,10.06,-4.87,10.71,-5.52,10.94,-5.72,11.18,-5.61,11.28,-5.79,11.39,-6.36,12.48,-6.28,12.94,-6.03,13.24,-6.48,13.68,-6.66,14.23,-6.6,14.37,-6.97,14.44,-7.17,14.61,-7.46,15.22,-8.85,15.28,-9.03,15.49,-9.34,15.58,-9.46,15.86,-9.62,15.97,-9.87,15.81,-10.09,15.36,-10.11,15.27,-9.98,15.09,-10.09,15.17,-10.4,14.81,-10.38,14.72,-10.72,14.82,-10.78,14.41,-10.74,14.27,-10.44,13.81,-10.53,13.82,-10.68,13.54,-10.64,13.28,-10.46,12.94,-10.57,12.86,-10.8,12.34,-10.54,12.32,-10.45,12.2,-10.4,11.98,-10.49,11.83,-10.35,11.66,-10.42,10.99,-9.99,10.44,-10.18,10.33,-10.23,10.06,-10.56,10.02,-10.71,10.17,-11.18,10.19,-11.22,10.1,-11.17,9.96,-11.25,9.86,-11.61,10.07,-11.63,9.89,-11.51,9.73,-11.58,9.72,-11.53,9.59,-11.58,9.36,-11.72,9.41,-11.65,9.2,-11.84,9.02,-11.81,8.83,-11.62,8.67,-11.24,8.56,-11.24,8.42,-10.9,8.23,-10.5,8.45,-9.76,8.35,-8.94,8.58,-8.38,8.48,-7.6,8.67]],"Slovakia":[[7.72,2.93,7.46,3.61,6.46,3.47,6.13,3.85,5.02,4.24,4.4,3.99,4.23,3.61,4.39,3.16,4.78,3.11,5.29,2.51,5.81,2.4,6.03,2.81,6.99,2.57]],"Slovenia":[[4.01,5.5,3.47,5.8,3.48,6.14,3.25,6.27,3.23,6.56,2.81,6.34,2.22,6.52,2.39,6.39,2.26,6.21,2.14,5.99,2.24,5.82,2.08,5.74,2.28,5.48,2.8,5.6,3.75,5.14]],"Serbia":[[7.82,7.76,7.62,8.22,7.97,8.9,7.67,9.16,7.65,9.67,7.12,9.75,7.24,9.33,6.65,8.74,6.37,9.17,5.68,8.55,5.85,8.36,5.69,8.04,5.9,7.99,5.62,7.67,5.68,7.39,5.76,7.12,5.54,7.1,5.79,6.79,5.54,6.6,5.44,6.16,6.26,5.86,7.07,6.85,6.99,7.17,7.44,7.46,7.78,7.35,7.69,7.56]],"Russia":[[6.75,-3.28,6.52,-2.98,6.89,-2.93,7.01,-3.27,7.74,-3.06,7.9,-2.87,7.81,-2.56,7.84,-2.35,5.91,-2.46,6.14,-2.92]],"Romania":[[11.21,6.55,12.13,6.74,12.04,7.16,11.63,7.08,11.44,8.26,10.52,7.83,9.54,8.33,7.95,8.17,8.02,7.92,7.69,7.56,7.83,7.39,7.44,7.46,6.99,7.17,7.07,6.85,6.63,6.4,6.31,5.89,6.87,5.69,7.57,4.27,8.09,3.91,9.22,4.28,10.29,3.74,11.13,5.02]],"Portugal":[[-11.56,10.06,-11.25,9.86,-11.18,10.19,-10.23,10.06,-9.99,10.44,-10.42,10.99,-10.45,12.2,-10.8,12.34,-10.46,12.94,-10.64,13.28,-10.68,13.54,-10.44,13.81,-10.74,14.27,-10.72,14.82,-11.7,14.97,-11.62,13.55,-11.49,13.58,-11.83,13.55,-11.85,13.34,-11.57,12.92,-11.78,13.26,-11.99,13.2,-11.5,11.25]],"Poland":[[8.38,0.48,8.67,1.47,7.79,2.46,7.89,2.98,7.17,2.59,6.19,2.82,5.81,2.4,5.52,2.6,5.27,2.12,4.7,1.88,4.74,1.69,4.23,1.57,4.3,1.76,4.09,1.9,3.82,1.58,3.92,1.38,3.07,0.99,2.96,1.14,3.09,0.75,2.83,0.17,2.84,-0.53,2.54,-0.88,2.72,-1.22,2.62,-1.73,2.82,-1.64,2.81,-1.82,2.58,-1.92,4.83,-2.82,5.39,-2.68,5.19,-2.75,5.29,-2.51,5.53,-2.35,7.89,-2.4,8.23,-2.2,8.56,-0.91,8.11,-0.29,8.41,-0.04]],"Norway":[[6.54,-17.04,6.23,-17.02,6.37,-16.85,6.14,-16.54,6.31,-16.48,6.14,-16.36,5.11,-16.56,5.03,-16.53,5.04,-16.2,4.87,-15.97,4.51,-16.1,4.18,-15.9,4.06,-15.63,3.77,-15.43,3.96,-15.15,3.94,-15.06,3.34,-14.49,3.38,-14.31,2.8,-14.13,2.85,-13.79,2.76,-13.3,2.25,-12.58,2.51,-12.46,2.55,-12.26,2.5,-12.1,2.44,-12.01,1.72,-12.0,1.34,-11.6,1.36,-11.49,1.23,-11.29,1.36,-11.0,1.3,-10.92,1.3,-10.59,1.42,-10.28,1.33,-9.72,1.77,-9.35,1.67,-9.06,1.41,-9.0,1.59,-8.45,1.53,-8.11,1.19,-7.86,1.03,-7.59,1.11,-7.29,1.01,-6.93,0.91,-6.91,0.84,-7.1,0.51,-7.18,0.4,-7.39,0.37,-7.76,0.35,-7.59,0.25,-7.52,0.27,-7.28,0.11,-7.01,-0.1,-6.96,-0.27,-7.11,-0.21,-6.97,-1.13,-6.14,-1.84,-6.02,-1.92,-6.15,-2.1,-6.1,-2.06,-6.26,-2.43,-6.38,-2.76,-6.73,-2.7,-7.01,-2.4,-6.87,-2.24,-7.0,-2.4,-6.95,-2.53,-7.1,-2.49,-7.3,-2.21,-7.56,-2.86,-7.17,-3.0,-7.23,-2.89,-7.64,-2.6,-7.66,-2.33,-7.82,-2.63,-7.86,-2.38,-8.23,-2.14,-8.41,-2.14,-8.15,-2.02,-8.42,-1.85,-8.51,-2.37,-8.35,-2.99,-7.64,-2.95,-8.09,-2.65,-8.12,-2.9,-8.21,-2.99,-8.44,-2.68,-8.69,-2.93,-8.57,-3.01,-8.64,-3.07,-9.04,-1.98,-9.14,-1.82,-8.95,-1.82,-9.09,-1.47,-9.21,-1.63,-9.3,-1.57,-9.43,-1.74,-9.17,-2.09,-9.29,-2.23,-9.13,-2.88,-9.11,-3.01,-9.19,-3.08,-9.43,-2.87,-9.48,-3.12,-9.71,-3.12,-9.88,-2.45,-9.79,-2.01,-9.87,-2.91,-9.94,-3.02,-10.03,-2.99,-10.16,-2.86,-10.15,-2.52,-10.42,-2.11,-10.41,-2.38,-10.41,-2.25,-10.61,-1.54,-10.54,-1.42,-10.59,-1.52,-10.67,-1.17,-10.73,-2.01,-10.72,-1.88,-10.93,-1.49,-11.1,-1.17,-11.09,-0.85,-10.85,-1.13,-11.16,-1.06,-11.29,-0.84,-11.34,-1.01,-11.5,-0.88,-11.6,-0.53,-11.59,-0.57,-11.5,-0.52,-11.46,-0.19,-11.63,0.01,-11.39,0.47,-11.46,0.45,-11.63,0.84,-11.81,0.72,-11.9,0.9,-12.0,0.66,-11.99,0.56,-11.92,0.64,-11.85,0.58,-11.77,0.03,-11.51,-0.14,-11.7,-0.25,-11.68,-0.24,-11.8,0.35,-12.42,0.94,-12.74,0.96,-12.82,0.8,-12.76,0.92,-12.98,1.33,-13.18,1.54,-13.1,1.79,-13.34,1.49,-13.18,1.31,-13.36,1.66,-13.9,1.87,-13.96,1.71,-14.1,2.48,-14.3,1.92,-14.23,1.89,-14.43,1.98,-14.64,2.44,-14.8,2.25,-14.91,2.67,-15.16,3.34,-15.2,2.73,-15.27,3.06,-15.57,3.44,-15.35,3.5,-15.52,3.23,-15.6,3.27,-15.77,2.99,-15.66,2.95,-15.81,3.16,-15.97,3.46,-15.95,3.27,-16.07,3.7,-16.23,3.89,-15.88,3.85,-16.0,3.94,-16.09,3.82,-16.32,4.65,-16.43,4.05,-16.47,4.05,-16.59,4.39,-16.69,4.74,-17.1,4.99,-17.16,4.97,-17.32,5.09,-17.47,5.49,-17.33,5.3,-17.49,5.54,-17.56,5.66,-17.75,5.99,-17.78,5.93,-17.42,6.13,-17.82,6.36,-17.95,6.36,-17.62,6.19,-17.33,6.46,-17.54,6.61,-17.52,6.48,-17.69,6.54,-17.91,6.87,-17.89,7.04,-18.01,7.37,-17.83,7.27,-18.07,6.99,-18.23,7.59,-18.27,7.81,-18.37,8.22,-17.98,8.18,-18.11,8.24,-18.25,8.64,-18.49,8.88,-18.7,8.78,-18.83,9.09,-19.01,9.4,-18.84,9.5,-18.91,9.72,-18.82,9.4,-18.55,9.23,-18.22,9.26,-18.11,10.16,-18.91,10.3,-18.85,10.19,-18.67,10.25,-18.64,10.21,-18.41,10.46,-18.51,10.58,-18.74,10.8,-18.8,10.61,-18.95,10.83,-19.09,11.32,-18.98,11.28,-18.82,11.02,-18.68,11.25,-18.67,11.2,-18.25,11.46,-18.76,11.59,-18.86,12.15,-18.65,12.35,-18.7,12.46,-18.62,12.44,-18.54,12.88,-18.4,12.89,-18.27,12.48,-18.12,11.56,-18.15,12.07,-17.98,12.09,-17.78,12.19,-17.73,12.37,-17.72,12.46,-17.86,12.58,-17.72,12.85,-17.78,12.84,-17.54,12.41,-17.63,12.37,-17.43,11.94,-17.3,11.8,-17.07,11.68,-17.02,11.6,-17.18,11.9,-17.47,11.78,-17.67,10.93,-18.06,10.55,-17.91,10.17,-17.91,9.9,-17.69,9.71,-17.28,9.7,-16.99,9.2,-16.59,8.62,-16.8,8.2,-16.65,7.64,-16.72,7.14,-17.27,6.81,-17.21,6.81,-17.04],[8.28,-18.82,7.9,-18.54,7.49,-18.56,7.38,-18.66],[3.21,-16.94,3.32,-16.78,3.22,-16.62,2.78,-16.63,2.69,-16.71,2.77,-16.77,2.96,-16.79,3.0,-16.91,3.1,-16.89,3.1,-17.0],[5.7,-18.07,5.91,-17.97,5.41,-17.58,5.01,-17.56,4.96,-17.6,5.07,-17.68,5.34,-17.78,5.35,-17.89,5.57,-18.04,5.62,-18.24],[4.62,-17.6,4.93,-17.5,4.97,-17.4,4.89,-17.33,4.9,-17.2,4.61,-17.2,4.36,-17.01,4.29,-17.07,4.19,-17.07,4.29,-17.14,4.31,-17.36,4.53,-17.38,4.45,-17.48],[3.55,-16.56,3.73,-16.68,3.79,-16.84,3.99,-16.8,4.01,-16.63,3.68,-16.4,3.1,-16.28,2.68,-16.18,2.62,-16.26,2.82,-16.4,3.14,-16.44,3.33,-16.62,3.43,-16.87,3.35,-16.92,3.38,-17.04,3.63,-17.28,3.77,-17.27,3.58,-17.02,3.65,-16.73]],"Netherlands":[[-2.47,1.25,-2.68,1.16,-2.59,0.85,-2.95,0.72,-3.06,0.53,-3.39,0.53,-3.46,0.64,-4.03,0.46,-3.85,0.4,-3.52,0.53,-3.69,0.4,-3.58,0.39,-3.73,0.19,-3.4,-0.31,-3.22,-0.94,-3.04,-0.96,-2.75,-1.27,-2.43,-1.41,-1.96,-1.44,-1.72,-1.28,-1.83,-0.65,-2.03,-0.6,-2.0,-0.46,-1.82,-0.38,-1.86,-0.21,-2.02,-0.08,-1.97,0.03,-2.49,0.2,-2.34,0.55,-2.38,0.85,-2.55,0.97,-2.43,1.09]],"Montenegro":[[5.66,8.47,6.37,9.15,6.2,9.45,5.94,9.37,5.71,9.83,5.75,10.08,5.19,9.48,5.21,9.0]],"Moldova":[[10.23,3.74,10.8,3.52,11.78,4.04,11.78,4.51,12.39,5.58,12.04,5.59,11.67,5.54,11.66,5.95,11.21,6.55,11.13,5.02,10.45,3.84]],"Luxembourg":[[-2.39,1.88,-2.16,2.29,-2.25,2.55,-2.51,2.52,-2.62,2.08]],"Lithuania":[[7.86,-2.36,7.9,-2.87,7.74,-3.06,6.92,-3.26,6.8,-4.07,7.17,-4.31,9.18,-4.4,10.22,-3.67,10.13,-3.34,10.32,-3.29,9.76,-2.92,9.57,-2.33,9.65,-2.14,9.52,-2.29,9.09,-1.97,8.35,-1.92]],"Latvia":[[10.22,-3.67,9.14,-4.41,7.44,-4.41,6.8,-4.07,6.82,-4.82,7.22,-5.57,7.73,-5.72,8.18,-5.09,8.58,-5.01,8.85,-5.25,8.82,-5.87,9.3,-6.06,10.98,-5.29,10.86,-4.85,11.15,-4.55,11.17,-4.14,10.82,-3.8]],"Kosovo":[[6.37,9.17,6.65,8.74,7.24,9.33,7.11,9.72,6.51,10.13,6.2,9.45]],"Italy":[[-1.83,6.07,-1.36,6.08,-1.16,5.84,-1.17,5.73,-0.97,5.55,-0.95,5.75,-0.73,5.92,-0.75,6.0,-0.64,6.17,-0.43,5.5,-0.29,5.69,-0.04,5.64,0.05,5.77,0.05,5.4,0.27,5.45,0.28,5.13,0.61,5.22,0.77,5.02,1.34,4.92,1.33,5.06,1.47,5.3,2.28,5.48,2.08,5.74,2.24,5.82,2.15,6.01,2.22,6.02,2.21,6.19,2.39,6.39,2.29,6.41,2.33,6.37,2.23,6.23,1.97,6.23,1.4,6.55,1.37,6.76,1.55,7.03,1.38,7.28,1.48,7.78,2.19,8.43,2.47,9.31,2.8,9.76,3.18,10.07,3.8,10.1,3.63,10.49,4.9,11.35,5.13,11.63,5.22,11.9,5.14,12.18,4.97,12.06,4.84,11.72,4.6,11.69,4.42,11.5,4.27,11.54,4.02,12.25,4.38,12.62,4.42,13.0,4.07,13.2,4.03,13.59,3.73,14.06,3.52,14.06,3.47,13.82,3.59,13.7,3.65,13.33,3.82,13.24,3.82,13.06,3.51,12.01,3.05,11.76,3.05,11.53,2.93,11.33,2.67,11.4,2.75,11.27,2.49,11.19,2.3,10.76,1.87,10.73,1.62,10.53,1.01,9.71,0.7,9.61,0.72,9.47,0.44,9.06,0.32,9.03,0.32,8.8,0.15,8.15,0.03,7.98,-0.76,7.58,-1.23,8.12,-1.54,8.23,-1.45,7.84,-1.65,7.86,-1.91,7.66,-1.94,7.49,-1.83,7.28,-1.85,7.17,-2.07,6.93,-1.8,6.76,-1.76,6.62,-1.98,6.26],[3.43,13.78,3.14,14.54,3.26,14.94,3.15,15.31,2.81,15.22,2.55,14.9,2.34,14.86,1.95,14.52,1.7,14.43,1.5,14.18,1.68,13.82,1.79,13.97,2.06,13.82,2.33,14.02,3.39,13.71,3.47,13.73],[-0.23,11.12,-0.12,11.5,-0.22,11.73,-0.18,11.98,-0.27,12.83,-0.58,12.76,-0.64,13.04,-0.83,13.07,-0.97,12.79,-0.98,12.52,-0.89,12.16,-0.98,12.08,-0.94,11.71,-1.12,11.35,-1.09,11.09,-0.88,11.15,-0.47,10.74,-0.24,10.98,-0.28,11.07]],"Ireland":[[-10.6,-3.09,-10.81,-2.77,-11.03,-2.7,-10.93,-2.59,-11.17,-2.45,-10.84,-2.14,-10.67,-2.13,-10.47,-2.41,-10.25,-2.16,-10.25,-2.06,-9.96,-2.05,-10.07,-1.94,-9.94,-1.58,-9.87,-0.93,-9.98,-0.54,-10.14,-0.34,-10.05,-0.25,-10.4,-0.16,-10.44,-0.25,-11.12,0.17,-11.33,0.11,-11.3,0.26,-11.58,0.42,-12.15,0.53,-12.21,0.52,-12.02,0.32,-12.39,0.4,-12.07,0.13,-12.52,0.2,-12.55,0.13,-12.26,-0.12,-12.55,-0.17,-12.44,-0.27,-12.17,-0.25,-12.26,-0.4,-12.09,-0.55,-11.56,-0.68,-11.69,-0.76,-11.81,-0.63,-12.26,-0.57,-12.02,-0.78,-11.88,-1.1,-11.65,-1.21,-12.01,-1.24,-12.37,-1.41,-12.39,-1.55,-12.14,-1.6,-12.25,-1.73,-12.05,-1.8,-12.05,-1.88,-12.26,-1.86,-12.22,-2.09,-12.37,-2.16,-12.35,-2.26,-11.42,-2.24,-11.47,-2.35,-11.16,-2.64,-11.55,-2.68,-11.32,-2.89,-11.25,-3.15,-10.88,-3.26,-10.81,-3.12,-10.87,-2.97,-10.76,-3.05,-10.79,-3.25,-10.66,-3.37,-10.44,-3.24]],"Hungary":[[7.47,3.59,7.93,4.05,7.39,4.5,6.85,5.72,5.87,5.84,5.15,6.25,4.5,6.0,3.75,5.14,3.97,4.99,4.03,4.25,4.35,4.29,4.42,3.99,5.37,4.21,5.49,3.95,6.09,3.87,6.55,3.45]],"Greece":[[8.26,13.04,8.7,13.35,8.79,13.78,8.98,13.88,8.75,13.88,7.93,13.15],[10.1,12.67,10.19,13.01,9.95,12.97,10.0,12.84,9.8,12.71],[8.53,16.47,9.69,16.65,9.72,16.88,10.03,16.69,9.95,16.98,9.11,17.07,8.37,16.74,8.36,16.47],[10.05,10.28,10.23,10.6,9.92,11.25,9.3,11.01,8.47,11.25,8.83,11.85,8.45,11.67,8.59,12.03,8.27,11.74,8.42,12.04,8.25,12.01,7.96,11.41,7.77,11.5,7.75,11.96,8.2,12.82,7.95,12.69,8.04,12.96,7.74,13.13,8.6,13.73,8.65,14.29,8.31,13.97,8.03,14.12,8.3,14.56,7.83,14.46,8.1,15.55,7.83,15.21,7.69,15.55,7.44,14.97,7.35,15.11,7.23,15.14,7.19,14.61,6.86,14.15,7.02,13.8,7.36,13.68,7.95,14.04,8.12,13.87,7.65,13.56,6.89,13.65,6.63,13.13,6.85,12.97,6.34,12.67,6.16,12.29,6.56,11.88,6.75,11.15,8.65,10.47,9.8,10.69,9.95,10.56,9.9,10.3]],"Germany":[[-0.29,4.48,-0.88,4.22,-0.98,4.31,-0.89,4.38,-0.97,4.41,-1.5,4.39,-1.47,3.84,-1.15,3.03,-1.57,2.85,-2.01,2.84,-2.25,2.55,-2.16,2.2,-2.31,2.13,-2.4,1.91,-2.24,1.68,-2.25,1.55,-2.35,1.48,-2.32,1.4,-2.47,1.25,-2.43,1.09,-2.55,0.97,-2.38,0.85,-2.42,0.78,-2.34,0.59,-2.49,0.2,-2.01,0.09,-2.02,-0.08,-1.86,-0.21,-1.82,-0.38,-2.04,-0.53,-2.0,-0.63,-1.84,-0.63,-1.74,-0.97,-1.72,-1.28,-1.81,-1.38,-1.72,-1.66,-1.23,-1.69,-1.13,-1.54,-1.16,-1.47,-1.08,-1.45,-1.03,-1.61,-0.93,-1.51,-0.93,-1.39,-0.85,-1.88,-0.49,-1.86,-0.13,-1.55,-0.42,-1.86,-0.63,-1.93,-0.67,-2.26,-0.83,-2.29,-0.83,-2.4,-0.64,-2.54,-0.82,-2.9,-0.16,-2.83,0.01,-2.67,-0.08,-2.47,0.45,-2.32,0.62,-2.38,0.66,-2.28,0.5,-2.08,0.53,-2.01,0.86,-1.95,1.11,-2.14,1.3,-2.17,1.59,-2.47,1.87,-2.41,2.12,-2.14,2.29,-2.15,2.38,-1.85,2.62,-1.73,2.72,-1.22,2.54,-0.88,2.84,-0.53,2.8,-0.36,2.93,-0.08,2.83,0.17,2.91,0.48,3.02,0.54,3.09,0.75,2.93,1.18,2.66,0.96,2.62,1.0,2.69,1.1,2.19,1.3,1.81,1.59,1.57,1.61,1.4,1.82,1.29,1.7,1.55,2.1,1.47,2.26,1.65,2.59,2.35,3.23,2.29,3.46,2.15,3.42,2.08,3.64,1.7,3.89,1.82,4.11,1.78,4.28,1.88,4.34,1.86,4.52,1.65,4.33,1.36,4.28,1.34,4.38,0.64,4.61,0.54,4.48,0.27,4.45,0.23,4.63,0.11,4.72,0.12,4.64,-0.02,4.5],[2.28,-2.38,2.28,-2.28,2.14,-2.34,2.07,-2.25,1.95,-2.37,1.99,-2.58,2.11,-2.7,2.25,-2.56,2.2,-2.46]],"France":[[-0.32,9.19,-0.27,9.84,-0.5,10.61,-0.73,10.41,-0.69,10.3,-0.79,10.24,-0.78,10.07,-0.85,10.07,-0.8,9.96,-0.88,9.64,-0.79,9.45,-0.42,9.29,-0.39,8.98,-0.33,9.02],[-1.47,4.41,-1.64,4.57,-1.87,4.55,-1.91,4.61,-1.85,4.68,-2.18,5.05,-2.48,5.79,-2.34,5.81,-2.32,5.67,-2.2,5.57,-1.98,5.59,-1.99,5.84,-1.83,6.07,-1.98,6.26,-1.75,6.6,-1.8,6.76,-2.08,6.88,-2.01,7.08,-1.85,7.17,-1.92,7.61,-1.76,7.8,-1.45,7.84,-1.43,7.92,-1.54,8.23,-2.16,8.83,-2.58,8.9,-3.04,8.56,-3.26,8.63,-3.75,8.44,-4.15,8.81,-4.28,9.09,-4.18,9.57,-4.38,9.54,-4.52,9.66,-4.93,9.64,-5.11,9.5,-5.1,9.4,-5.28,9.4,-5.69,9.16,-5.77,9.31,-6.18,9.31,-6.96,8.9,-7.04,8.96,-7.02,8.76,-7.26,8.59,-7.07,8.44,-6.92,7.44,-6.82,7.31,-6.87,7.24,-6.92,7.33,-6.82,6.47,-6.67,6.62,-6.49,7.0,-6.61,6.62,-6.89,6.29,-6.79,6.26,-6.86,5.69,-7.26,5.48,-7.45,5.13,-7.4,4.96,-7.51,4.84,-7.45,4.74,-7.23,4.78,-7.7,4.69,-7.65,4.53,-7.86,4.49,-7.87,4.37,-8.81,4.18,-9.04,3.96,-8.82,3.83,-8.97,3.71,-8.77,3.7,-9.06,3.64,-9.06,3.46,-8.15,3.16,-7.81,3.46,-7.66,3.35,-7.39,3.42,-7.33,3.3,-7.0,3.35,-7.12,3.2,-7.13,2.8,-7.3,2.32,-6.93,2.32,-6.86,2.61,-6.26,2.7,-5.9,2.55,-6.08,2.49,-6.04,2.3,-5.29,1.91,-5.18,1.75,-5.16,1.18,-4.98,1.01,-4.6,0.9,-4.46,1.25,-4.24,1.22,-4.14,1.47,-3.94,1.52,-3.89,1.69,-3.59,1.75,-3.58,2.04,-3.36,2.04,-3.16,1.86,-3.21,2.04,-3.16,2.21,-2.77,2.49,-2.31,2.51,-2.13,2.6,-2.01,2.84,-1.57,2.85,-1.15,3.03,-1.47,3.84,-1.52,4.33]],"Finland":[[8.71,-13.81,8.62,-14.06,8.44,-14.25,8.44,-14.48,8.61,-14.81,8.4,-15.13,8.46,-15.42,8.28,-15.46,8.31,-15.87,8.4,-15.95,7.91,-16.37,7.39,-16.52,6.54,-17.04,6.81,-17.04,6.81,-17.21,7.14,-17.27,7.64,-16.72,8.2,-16.65,8.62,-16.8,9.2,-16.59,9.7,-16.99,9.71,-17.28,9.86,-17.65,10.17,-17.91,10.55,-17.91,11.01,-18.06,11.34,-17.82,11.78,-17.67,11.9,-17.47,11.6,-17.18,11.68,-17.02,11.34,-16.9,11.56,-16.84,11.37,-16.49,11.5,-16.19,11.91,-16.06,12.3,-15.69,12.28,-15.55,11.74,-14.89,12.25,-14.09,12.37,-13.79,12.37,-13.68,12.14,-13.63,12.2,-13.57,12.07,-13.25,12.21,-13.15,12.07,-13.0,12.13,-12.85,12.38,-12.73,12.3,-12.56,12.38,-12.37,12.63,-12.2,12.62,-12.02,12.44,-11.8,12.32,-11.75,12.35,-11.69,13.04,-11.21,13.26,-10.89,13.04,-10.48,11.85,-9.29,10.88,-8.5,10.59,-8.54,10.18,-8.41,10.2,-8.63,10.08,-8.42,9.82,-8.47,9.87,-8.34,9.7,-8.27,9.64,-8.33,8.89,-8.02,8.29,-7.99,7.98,-7.83,8.12,-8.02,7.92,-8.22,7.88,-8.08,7.67,-8.03,7.75,-8.38,7.04,-8.6,6.99,-8.97,7.12,-9.48,7.08,-9.55,7.15,-9.59,6.93,-9.99,6.98,-10.28,6.84,-10.62,7.06,-11.03,7.17,-11.04,7.11,-11.21,7.58,-11.31,7.54,-11.44,7.71,-11.65,8.37,-12.04,8.96,-12.8,9.41,-12.86,9.45,-13.48,9.04,-13.67,8.98,-13.76,9.01,-13.86]],"Estonia":[[10.68,-5.53,10.14,-5.54,9.41,-6.05,8.82,-5.87,8.94,-6.35,8.48,-6.36,8.32,-7.11,9.55,-7.64,11.09,-7.48,11.17,-7.37,10.73,-6.79,10.95,-5.87],[7.77,-6.62,8.2,-6.45,7.38,-6.0,7.5,-6.16,7.3,-6.5],[7.96,-6.83,7.72,-6.69,7.42,-6.94,7.79,-7.09]],"Denmark":[[1.58,-3.79,1.57,-3.66,1.36,-3.47,1.49,-3.29,1.29,-3.19,1.26,-2.81,1.15,-2.77,1.02,-3.19,0.79,-3.2,0.72,-3.33,0.66,-3.63,0.6,-3.72,0.82,-3.75,0.91,-3.94,1.0,-3.96,1.04,-3.73,1.12,-3.7,1.19,-3.9,1.15,-3.97,1.37,-4.12,1.59,-4.06],[-0.16,-2.83,-0.82,-2.9,-0.88,-3.13,-0.82,-3.16,-0.85,-3.42,-1.15,-3.6,-1.13,-4.61,-0.82,-4.5,-0.69,-4.73,-0.57,-4.79,-0.49,-4.7,-0.46,-5.01,-0.62,-5.02,-0.76,-4.72,-0.94,-4.66,-1.07,-4.75,-1.06,-4.85,-0.85,-5.11,-0.28,-5.23,-0.02,-5.58,0.38,-5.74,0.28,-5.62,0.32,-5.24,0.18,-5.0,0.17,-4.62,0.57,-4.44,0.46,-4.24,0.23,-4.25,0.11,-3.87,-0.06,-3.84,0.01,-3.76,-0.25,-3.49,-0.2,-3.27,-0.34,-3.04,-0.19,-3.0],[0.4,-3.61,0.5,-3.32,0.48,-3.13,0.27,-3.05,-0.02,-3.21,-0.08,-3.52]],"Czechia":[[5.44,2.49,4.28,3.4,3.07,3.0,2.89,3.4,2.49,3.4,1.47,2.26,1.55,2.1,1.29,1.69,1.85,1.54,2.64,0.97,2.91,1.18,3.07,0.99,3.92,1.38,3.82,1.58,4.09,1.9,4.3,1.76,4.23,1.57,4.74,1.69,4.7,1.88,5.27,2.12]],"Croatia":[[2.2,6.48,2.81,6.34,3.29,6.53,3.47,5.8,3.96,5.48,4.81,6.21,5.48,6.07,5.54,6.6,5.79,6.81,5.55,7.08,4.26,6.72,3.87,6.99,3.56,6.82,3.53,7.23,4.67,9.06,4.25,8.61,3.69,8.48,3.19,7.83,3.37,7.73,2.8,6.7,2.65,6.66,2.38,7.16]],"Bulgaria":[[11.09,10.03,10.23,10.03,9.92,10.27,9.93,10.61,9.8,10.69,9.39,10.76,8.92,10.44,7.95,10.66,8.01,10.26,7.6,9.69,7.68,9.46,7.67,9.16,7.99,8.81,7.62,8.22,7.82,7.76,8.02,7.92,7.95,8.17,9.54,8.33,10.52,7.83,11.44,8.26,10.76,9.53]],"Bosnia and Herz.":[[5.66,8.47,5.21,9.0,5.21,9.44,4.67,9.06,3.53,7.23,3.56,6.82,3.79,6.93,4.26,6.72,5.76,7.12,5.61,7.64,5.9,7.99,5.69,8.04,5.85,8.36]],"Belgium":[[-3.56,0.61,-3.06,0.53,-2.95,0.72,-2.59,0.85,-2.68,1.16,-2.47,1.25,-2.25,1.55,-2.24,1.68,-2.39,1.88,-2.48,1.83,-2.62,2.08,-2.54,2.35,-2.58,2.45,-2.77,2.49,-3.16,2.21,-3.21,2.04,-3.16,1.86,-3.36,2.04,-3.58,2.04,-3.59,1.75,-3.67,1.68,-3.89,1.69,-3.94,1.52,-4.14,1.47,-4.24,1.22,-4.41,1.29,-4.56,1.12,-4.6,0.9,-4.17,0.65,-3.76,0.79]],"Belarus":[[13.4,-0.1,12.78,0.11,12.65,0.74,12.41,0.52,11.91,0.62,11.76,0.37,10.9,0.52,9.72,0.08,8.84,0.13,8.38,0.48,8.41,-0.04,8.11,-0.29,8.57,-0.77,8.3,-1.94,8.81,-1.89,9.52,-2.29,9.65,-2.14,9.62,-2.46,9.76,-2.92,10.33,-3.27,10.13,-3.34,10.22,-3.67,10.82,-3.8,11.1,-4.13,11.87,-3.97,11.99,-3.68,12.59,-3.79,12.87,-3.57,12.8,-2.81,12.97,-2.49,13.44,-2.03,13.39,-1.81,13.98,-1.42,13.63,-1.09,13.19,-1.2,13.09,-1.02]],"Austria":[[-0.29,4.73,-0.23,4.53,-0.29,4.48,-0.15,4.42,0.12,4.64,0.11,4.72,0.23,4.63,0.27,4.45,0.54,4.48,0.64,4.61,1.34,4.38,1.36,4.28,1.65,4.33,1.86,4.52,1.88,4.34,1.78,4.28,1.82,4.11,1.7,3.92,1.73,3.84,2.08,3.64,2.15,3.42,2.29,3.46,2.35,3.23,2.49,3.4,2.89,3.4,3.03,3.23,3.07,3.0,3.73,3.25,4.03,3.2,4.24,3.3,4.28,3.41,4.23,3.61,4.4,3.99,4.35,4.29,3.95,4.33,4.11,4.46,3.97,4.6,3.97,4.99,3.72,5.16,3.67,5.32,3.01,5.39,2.8,5.6,1.53,5.33,1.33,5.06,1.34,4.92,0.77,5.02,0.61,5.22,0.29,5.14,0.21,5.01,0.08,5.15,-0.26,4.94]],"Albania":[[5.75,10.13,5.71,9.83,5.97,9.35,6.46,9.78,6.46,10.73,6.75,11.13,6.74,11.51,6.31,12.32,6.16,12.29,5.74,11.59,5.9,10.21]]};

// idCard(ctx, t, x, y, w, u, o): a rebuilt identity card (6.06 "built India's digital identity system"): a plate with a head-and-shoulders
//   silhouette (no face), text lines and a cyan fingerprint whose ridges draw in with u. No logo, no flag, no real number. o { a }
export function idCard(ctx, t, x, y, w, u, o = {}) {
  const a = (o.a ?? 1) * clamp(u * 2); if (a <= 0) return; const h = w * .63, e = expoOut(clamp(u));
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + (1 - e) * 24); ctx.rotate(-.025 + .006 * Math.sin(t * .4));
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(10, 14, w, h, 18); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, mixHex(NIGHT.c, STEEL.shade, .35)], [1, mixHex(NIGHT.b, STEEL.shade, .2)]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 18); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.lit, .55); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = rgba(CYAN.body, .5); ctx.fillRect(0, h * .17, w, 2);
  // the silhouette (head + shoulders), indigo, no face
  const px = w * .2, py = h * .62; ctx.fillStyle = mixHex(NIGHT.a, STEEL.shade, .3); ctx.beginPath(); ctx.arc(px, py - h * .2, h * .12, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(px, py + h * .15, h * .2, h * .16, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.strokeRect(px - h * .24, h * .27, h * .48, h * .6);
  // text lines (no letters)
  for (let i = 0; i < 4; i++) { const k = clamp(span(u, .25 + i * .1, .55 + i * .1)); ctx.fillStyle = rgba(P.cream, i ? .35 : .6); ctx.fillRect(w * .42, h * (.33 + i * .13), (w * (i ? .3 : .36) - (i % 2) * 30) * k, i ? 6 : 9); }
  // the fingerprint: cyan ridges drawing in
  const fx = w * .82, fy = h * .66, R = h * .2; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const k = clamp(span(u, .35 + i * .08, .7 + i * .08)); if (k <= 0) continue; const r = R * (.25 + i * .15), a0 = Math.PI * (1.05 - .02 * i), a1 = a0 + Math.PI * (1.1 + .08 * i) * k;
    ctx.strokeStyle = rgba(CYAN.body, .75); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(fx, fy, r * .8, r, 0, a0, a1); ctx.stroke(); }
  ctx.restore(); halo(ctx, fx, fy, R * 1.8, .25 * clamp(span(u, .5, 1)), rgba(CYAN.body, 1), CYAN.core);
  ctx.restore();
}
