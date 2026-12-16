// Film 100 · builder B1 helpers (c02–c06). Owned by B1; same rules as the kit (lib/f100_kit.mjs): pure functions of t, seeded randomness only,
// never setTransform, no canvas / pattern / image created per frame, design space 1920×1080, nothing important below y 860, HUD zones free
// (top left x < 1160 / y < 140, top right x > 1500 / y < 170).
import { Path2D } from '@napi-rs/canvas';
import * as K from './f100_kit.mjs';
import { handPath, handMatrix } from './f10_editorial.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, rad, lin, prng, drift, halo, T, big, caps, measure, GOLD, STEEL, AMBER, NIGHT, CYAN, INK, SUN, DAWN, person } = K;

// ---------------------------------------------------------------- small tools
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
// push(ctx, t, a, b, o): the slow push every picture lives in (nothing ever stands still): zoom grows by o.amt over [a, b] around (fx, fy) + drift
export function push(ctx, t, a, b, o = {}) { const z = 1 + (o.amt ?? .03) * sineIO(span(t, a, b)); zoomAt(ctx, z, (o.fx ?? W / 2) + drift(t, o.dx ?? 5, o.ph ?? 1), (o.fy ?? H / 2) + drift(t, o.dy ?? 3, (o.ph ?? 1) + 2)); return z; }
// finder(Tm): G(phrase, after, fallback) – the first hit of a phrase after a fence time (warns once on a miss); GE = its end
export function finder(Tm) {
  const warned = new Set(), w = (ph, after) => { if (!warned.has(ph)) { warned.add(ph); console.warn(`[b1] phrase not found: "${ph}" after ${after}`); } };
  return { G: (ph, after = -1, fb) => { try { return Tm.G(ph, 0, after); } catch { w(ph, after); return fb ?? after + 1; } },
    GE: (ph, after = -1, fb) => { try { return Tm.GE(ph, 0, after); } catch { w(ph, after); return fb ?? after + 1.5; } } };
}
// on(t, t0, d): 0 → 1 over d seconds from t0 (eased), the standard onset of a thing on its word
export const on = (t, t0, d = .5) => sineIO(span(t, t0, t0 + d));
// sayLine: a serif line whose words rise on their spoken times. words = [[text, time, warm]]; o { align, out 0..1 (the line sinks), col } → { x0, w }
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  const x0 = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; let xx = x0; const out = 1 - clamp(o.out ?? 0);
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u, { col: o.col }); xx += ws[i]; });
  return { x0, w: tot };
}
// handOver: B (which starts on the carrier exactly where A leaves it) underneath, A dissolves away on top (o.sink px: A sinks while it goes)
export const handOver = (o = {}) => ({ k: 'fn', lead: o.lead ?? .3, dur: o.dur ?? .8, fn: (ctx, u, dA, dB) => {
  dB(ctx); const a = 1 - sineIO(clamp(u)); if (a > .002) { ctx.save(); ctx.globalAlpha = a; if (o.sink) ctx.translate(0, o.sink * sineIO(clamp(u))); dA(ctx); ctx.restore(); } } });
// planChain(ctx, t, o): K.planChain drawn word by word (K.planChain sets globalAlpha = 1 after an arrow, so a fading carrier layer would
//   lose its fade from PAY on). Same options as K.planChain; the arrows are drawn here with the caller's alpha kept.
export function planChain(ctx, t, o = {}) {
  const x = o.x ?? W / 2, y = o.y ?? 420, g = o.gap ?? 420, U = o.u || [1, 1, 1], tk = o.tick || [0, 0, 0];
  for (let i = 0; i < 3; i++) { if (clamp(U[i]) <= 0) continue; const u = [0, 0, 0], k = [0, 0, 0]; u[i] = U[i]; k[i] = tk[i];
    ctx.save(); K.planChain(ctx, t, { ...o, u, tick: k, dashed: i === 2 ? o.dashed : 0, stamp: i === 2 ? o.stamp : 0 }); ctx.restore(); }
  for (let i = 0; i < 2; i++) { const a = clamp(clamp(U[i + 1]) * 2); if (clamp(U[i]) <= 0 || a <= 0) continue; const xx = x + (i - 1) * g, x0 = xx + 130, x1 = xx + g - 130;
    ctx.save(); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 3; ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(x0, y - 32); ctx.lineTo(lerp(x0, x1, sineIO(a)), y - 32); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x1 - 14, y - 42); ctx.lineTo(x1, y - 32); ctx.lineTo(x1 - 14, y - 22); ctx.stroke(); ctx.restore(); }
}
// expandFn(win, o): a screen of A opens up into B (fn carrier, the shared-element move): the rect win = [x, y, w, h] (or (t) => …, in screen
//   coordinates) grows to the full frame while A leans in a little behind it; B fills the rect ("cover"), so no bezel or frame edge flies past
//   (a portrait phone screen cannot portal into a 16:9 frame without one). o { pushA (.2), radius (8), fadeTo (.3) }
export const expandFn = (win, o = {}) => (ctx, u, dA, dB, t) => {
  const [x, y, w, h] = typeof win === 'function' ? win(t) : win, e = sineIO(clamp(u)), cx = x + w / 2, cy = y + h / 2, k = 1 + (o.pushA ?? .2) * e;
  ctx.save(); zoomAt(ctx, k, cx, cy); dA(ctx); ctx.restore();
  const sx = cx + (x - cx) * k, sy = cy + (y - cy) * k, rx = lerp(sx, 0, e), ry = lerp(sy, 0, e), rw = lerp(w * k, W, e), rh = lerp(h * k, H, e), kb = Math.max(rw / W, rh / H);
  ctx.save(); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, (o.radius ?? 8) * k * (1 - e)); ctx.clip(); ctx.fillStyle = P.night0; ctx.globalAlpha = clamp(u / (o.fadeTo ?? .3)); ctx.fillRect(rx, ry, rw, rh);
  ctx.transform(kb, 0, 0, kb, rx + rw / 2 - W / 2 * kb, ry + rh / 2 - H / 2 * kb); dB(ctx); ctx.restore();
};
// irisFn(c, o): a porthole iris (fn carrier). B opens inside a growing circle that starts as a round object of A at c = [x, y, r0] (or (t) => …);
//   unlike K.iris, B is NOT clipped to its own (shrunk) frame: it lies behind the hole at near full scale (o.k0 → 1) and slides from the hole's
//   centre to the frame centre, so no frame edge ever shows inside the circle. o { k0 (1.3), pushA (.5), rim (colour | false) }
export const irisFn = (c, o = {}) => (ctx, u, dA, dB, t) => {
  const [cx, cy, r0] = typeof c === 'function' ? c(t) : c, e = K.quartIO(clamp(u)), R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02;
  const r = Math.exp(lerp(Math.log(Math.max(4, r0)), Math.log(R), e)), zA = 1 + e * (o.pushA ?? .5);
  ctx.save(); ctx.transform(zA, 0, 0, zA, cx - cx * zA, cy - cy * zA); dA(ctx); ctx.restore();
  const k = lerp(o.k0 ?? 1.3, 1, sineIO(e)), bx = lerp(cx, W / 2, e), by = lerp(cy, H / 2, e);
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); ctx.fillStyle = P.night0; ctx.fillRect(0, 0, W, H);
  ctx.transform(k, 0, 0, k, bx - W / 2 * k, by - H / 2 * k); dB(ctx); ctx.restore();
  if (o.rim !== false && e < .98) { ctx.save(); ctx.strokeStyle = rgba(o.rim || '#fff2c4', .9 * (1 - e)); ctx.lineWidth = 4; ctx.shadowColor = rgba('#f2b632', .9); ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
};
// arc points between p and q (a quadratic bow lifted by `lift` px), n samples (for money paths)
export function arcPts(p, q, lift, n = 14) { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - lift], out = []; for (let i = 0; i <= n; i++) { const s = i / n, a = (1 - s) ** 2, b = 2 * (1 - s) * s, c = s * s; out.push([a * p[0] + b * m[0] + c * q[0], a * p[1] + b * m[1] + c * q[1]]); } return out; }
// a polyline through stops with bows; returns { pts, at: [fraction of the length where each stop is reached] }
export function loopPath(stops, lifts) {
  let pts = [stops[0]]; const at = [0], seg = [];
  for (let i = 1; i < stops.length; i++) { const a = arcPts(stops[i - 1], stops[i], lifts[i - 1] ?? 80); pts = pts.concat(a.slice(1)); seg.push(pts.length - 1); }
  let L = 0; const acc = [0]; for (let i = 1; i < pts.length; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); acc.push(L); }
  seg.forEach((k) => at.push(acc[k] / L)); return { pts, at, L, acc };
}
// point at fraction p along a loopPath
export function pathAt(lp, p) { const goal = lp.L * clamp(p); let i = 1; while (i < lp.pts.length - 1 && lp.acc[i] < goal) i++; const s = (goal - lp.acc[i - 1]) / Math.max(1e-6, lp.acc[i] - lp.acc[i - 1]); return K.lerpPt(lp.pts[i - 1], lp.pts[i], clamp(s)); }
// strokeAlong: draws the part [p0, p1] of a loopPath
export function strokeAlong(ctx, lp, p0, p1, o = {}) {
  if (p1 <= p0) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = o.col || GOLD.lit; ctx.lineWidth = o.w ?? 4; if (o.dash) { ctx.setLineDash(o.dash); ctx.lineDashOffset = o.off ?? 0; }
  ctx.beginPath(); const a = pathAt(lp, p0); ctx.moveTo(a[0], a[1]); for (let i = 1; i < lp.pts.length; i++) { const f = lp.acc[i] / lp.L; if (f > p0 && f < p1) ctx.lineTo(...lp.pts[i]); } const b = pathAt(lp, p1); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore();
}
// a small gold coin of light (the money that moves): halo + coin
export function lightCoin(ctx, x, y, r, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; halo(ctx, x, y, r * 3.2, .55, rgba(GOLD.lit, 1), GOLD.core); K.coin(ctx, x, y, r, t, { label: '' }); ctx.restore(); }
// handPos: where person()/du() puts the right hand for armR = [shoulder, elbow] (stand pose, no lean) – for carriers into a hand
export function handPos(x, y, h, dir, [s1, s2]) { return [x + h * dir * (.098 + Math.sin(s1) * .17 + Math.sin(s2) * .155), y + h * (-.74 + Math.cos(s1) * .17 + Math.cos(s2) * .155)]; }
// strike(ctx, x0, x1, y, u, col): a hand-drawn strike line through type, drawn left → right
export function strike(ctx, x0, x1, y, u, col = P.cream) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y + 3); ctx.lineTo(lerp(x0, x1, sineIO(u)), y - 3 * sineIO(u)); ctx.stroke(); ctx.restore(); }
// tick(ctx, x, y, s, u): a gold check mark
export const tick = (ctx, x, y, s, u, col = GOLD.lit) => K.uiCheck(ctx, x, y, s, col, u);
// capsBox: a flat caps sign (a plate lying flat, never hanging): text in a rounded box. o { col, fill, size, a, pad } → [x0, y0, w, h]
export function capsBox(ctx, s, x, y, u, o = {}) {
  const size = o.size ?? 22, w = K.capsW(s, size, o.spacing ?? .16) + (o.pad ?? 22) * 2, h = size * 2; if (u <= 0) return [x, y - h / 2, w, h];
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); ctx.fillStyle = o.fill || rgba(STEEL.deep, .9); ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, 8); ctx.fill();
  ctx.strokeStyle = rgba(o.col || STEEL.lit, .5); ctx.lineWidth = 1.5; ctx.stroke(); caps(ctx, s, x + (o.pad ?? 22), y + size * .36, 1, { size, col: o.col || STEEL.lit, spacing: o.spacing ?? .16 }); ctx.restore();
  return [x, y - h / 2, w, h];
}

// ---------------------------------------------------------------- c02: the $3, the goods, the Kenyan lane
// sleeve(ctx, x0, y0, x1, y1, w, t): YOUR forearm seen from above, entering the frame: the yellow coat sleeve (only "you" wears yellow), a
//   darker cuff and a bare hand resting flat (palm down, no detail). (x0, y0) = where it enters, (x1, y1) = the wrist, w = sleeve width.
const SKIN = mixHex(P.shade0, P.night1, .5);
export function sleeve(ctx, x0, y0, x1, y1, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const ang = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  ctx.save(); ctx.globalAlpha *= a;
  // the hand (its path carries a stub of forearm behind the wrist; the sleeve covers it)
  const m = handMatrix(x1, y1, ang + drift(t, .01, 2), w * .56, 1), hp = new Path2D(); hp.addPath(handPath({ pose: 'open', curl: .18, spread: .3 }), m);
  ctx.save(); ctx.translate(12, 16); ctx.fillStyle = rgba(P.night0, .4); ctx.fill(hp); ctx.restore();
  ctx.fillStyle = SKIN; ctx.fill(hp); ctx.save(); ctx.clip(hp); ctx.fillStyle = rgba(P.blue1, .3); ctx.translate(-6, -6); ctx.fill(hp); ctx.restore();
  ctx.translate(x0, y0); ctx.rotate(ang);
  const sh = (dx, dy, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-80 + dx, -w * .56 + dy); ctx.quadraticCurveTo(L * .5 + dx, -w * .54 + dy, L - w * .22 + dx, -w * .4 + dy); ctx.quadraticCurveTo(L - w * .1 + dx, dy, L - w * .22 + dx, w * .4 + dy);
    ctx.quadraticCurveTo(L * .5 + dx, w * .54 + dy, -80 + dx, w * .56 + dy); ctx.closePath(); ctx.fill(); };
  sh(14, 18, rgba(P.night0, .45));   // its shadow on the cloth
  ctx.save(); sh(0, 0, lin(ctx, 0, -w / 2, 0, w / 2, [[0, mixHex(P.coat, P.core1, .5)], [.4, P.coat], [1, mixHex(P.coat, P.night1, .6)]])); ctx.restore();
  ctx.strokeStyle = rgba(mixHex(P.coat, P.night1, .5), .6); ctx.lineWidth = 3; for (const f of [.3, .55]) { ctx.beginPath(); ctx.moveTo(L * f, -w * .45); ctx.quadraticCurveTo(L * f + 20, 0, L * f - 6, w * .4); ctx.stroke(); }   // two folds
  ctx.fillStyle = mixHex(P.coat, P.night1, .42); ctx.beginPath(); ctx.moveTo(L - w * .5, -w * .47); ctx.lineTo(L - w * .24, -w * .41); ctx.quadraticCurveTo(L - w * .12, 0, L - w * .24, w * .41); ctx.lineTo(L - w * .5, w * .47); ctx.quadraticCurveTo(L - w * .36, 0, L - w * .5, -w * .47); ctx.fill();   // the cuff
  ctx.restore();
}
// fillGood: a goods icon (K.goods) whose share is shown as a fill level: the empty icon dim, the part paid for gold, filled from below.
//   o { label, u (in), dashed 0..1: the missing part outlined (IT DOES NOT REACH), pulse }
export function fillGood(ctx, kind, x, y, s, fill, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const k = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, (1 - k) * 24);
  K.goods(ctx, kind, x, y, s, 1, { col: mixHex(NIGHT.d, STEEL.shade, .55) });
  const f = clamp(fill); if (f > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x - s, y + s * .52 - f * s * 1.04, s * 2, f * s * 1.04 + 2); ctx.clip(); halo(ctx, x, y, s * 1.2, .35, rgba(GOLD.lit, 1), GOLD.core); K.goods(ctx, kind, x, y, s, 1, { col: GOLD.lit }); ctx.restore();
    ctx.fillStyle = rgba(GOLD.core, .9); ctx.fillRect(x - s * .55, y + s * .52 - f * s * 1.04 - 1, s * 1.1, 2); }
  const d = clamp(o.dashed ?? 0); if (d > 0) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .55 * d * (.75 + .25 * Math.sin(t * 4))); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 8; ctx.strokeRect(x - s * .62, y - s * .56, s * 1.24, (1 - f) * s * 1.08); ctx.restore(); }
  if (o.label) caps(ctx, o.label, x, y + s * .9, 1, { size: Math.max(15, s * .19), col: P.cream, align: 'center', spacing: .18 });
  ctx.restore();
}
// acacia(ctx, x, y, h): a flat-topped acacia silhouette (Kenya), (x, y) = foot
export function acacia(ctx, x, y, h, t, o = {}) {
  const col = o.col || mixHex(NIGHT.a, P.night0, .4), sw = drift(t, h * .004, o.seed ?? 1);
  ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
  ctx.lineWidth = h * .05; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - h * .04, y - h * .45, x + h * .05, y - h * .72); ctx.stroke();
  ctx.lineWidth = h * .025; ctx.beginPath(); ctx.moveTo(x - h * .01, y - h * .4); ctx.quadraticCurveTo(x - h * .25, y - h * .6, x - h * .42, y - h * .78); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + h * .03, y - h * .55); ctx.quadraticCurveTo(x + h * .3, y - h * .68, x + h * .5, y - h * .8); ctx.stroke();
  const r = prng(o.seed ?? 7); ctx.beginPath(); for (let i = 0; i < 9; i++) { const cx = x + lerp(-h * .62, h * .66, i / 8) + sw, cy = y - h * (.82 + .05 * Math.sin(i * 1.7)) - r() * h * .04; ctx.ellipse(cx, cy, h * (.13 + r() * .06), h * (.055 + r() * .02), 0, 0, 7); } ctx.fill();
  if (o.rim) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(SUN.hot, .1 * o.rim); ctx.fillRect(x - h * .62, y - h * .9, h * 1.3, h * .025); }
  ctx.restore();
}
// LANE: the Kenyan village lane at dusk (2.08–2.10, NOT the thumbnail street: a shop with a serving hatch, a tailor's awning, a field edge).
//   Design coordinates at rest; LANE.stops = where the money stops (phone, shop hatch, tailor's table, farmer's hand).
export const LANE = { gy: 792, woman: [640, 796, 286], shop: [190, 640], tailor: [1060, 792, 262], farmer: [1548, 796, 276], awn: [835, 1215],
  stops: { phone: null, shop: [408, 660], tailor: [1000, 688], farmer: [1470, 612] } };
const WOMAN_ARM = [.72, 2.36];
LANE.stops.phone = handPos(LANE.woman[0], LANE.woman[1], LANE.woman[2], 1, WOMAN_ARM);
// lane(ctx, t, o): o { cam {x,y,z,fx,fy}, lit {shop, tailor, farmer} 0..1 (each stop lights when money arrives), phone 0..1 (screen on), coin (0..1 coin
//   drops into the phone), text, dim } → { phone: [x, y] screen position of the phone in design space (before the camera) }
export function lane(ctx, t, o = {}) {
  const c = { x: 0, y: 0, z: 1, ...(o.cam || {}) }, L = o.lit || {}, gy = LANE.gy;
  // sky: indigo above, the last warm light of dusk low on the horizon
  ctx.fillStyle = lin(ctx, 0, -260, 0, 820, [[0, P.night0], [.42, NIGHT.b], [.72, mixHex(NIGHT.d, DAWN.b, .55)], [.9, mixHex(DAWN.b, DAWN.c, .55)], [1, mixHex(DAWN.c, DAWN.glow, .45)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  K.view(ctx, c, .04, () => stars(ctx, 61, 80, t, [0, 0, W, 420], .55));
  // far: low hills and acacias against the glow
  K.view(ctx, c, .25, () => { ctx.fillStyle = lin(ctx, 0, 560, 0, 760, [[0, mixHex(NIGHT.c, DAWN.c, .22)], [1, NIGHT.b]]); ctx.beginPath(); ctx.moveTo(-300, 760); ctx.lineTo(-300, 640); ctx.quadraticCurveTo(300, 585, 760, 628); ctx.quadraticCurveTo(1200, 596, 1500, 622); ctx.quadraticCurveTo(1850, 590, 2250, 640); ctx.lineTo(2250, 760); ctx.fill();
    acacia(ctx, 96, 640, 150, t, { seed: 3, rim: 1 }); acacia(ctx, 1290, 616, 104, t, { seed: 5, rim: 1 }); acacia(ctx, 1760, 628, 176, t, { seed: 8, rim: 1 }); });
  // mid: the field edge (maize rows) on the right
  K.view(ctx, c, .7, () => maize(ctx, 1330, 2100, gy + 4, t, { lit: L.farmer ?? 0 }));
  // the lane's ground (one plane; no road lines)
  K.view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, gy - 10, 0, 1150, [[0, mixHex(NIGHT.c, DAWN.c, .18)], [.25, NIGHT.b], [1, P.night0]]); ctx.fillRect(-500, gy - 6, W + 1000, 600);
    shop(ctx, t, L.shop ?? 0); awning(ctx, t, L.tailor ?? 0);
    // the tailor behind the table, the farmer at the field edge with a hoe, the woman with her phone
    const [tx, ty, th] = LANE.tailor; person(ctx, tx, ty, th, { pose: 'stand', dir: -1, long: false, look: .05 + .05 * Math.sin(t * .8), armR: [1.0 + .08 * Math.sin(t * 2.1), 1.75], armL: [-.2, -.1], light: -1 });
    table(ctx, t, L.tailor ?? 0);
    const [fx, fy, fh] = LANE.farmer; ctx.strokeStyle = mixHex(NIGHT.a, GOLD.shade, .25); ctx.lineWidth = 5; ctx.lineCap = 'round'; const hp = handPos(fx, fy, fh, -1, [.55, .95]); ctx.beginPath(); ctx.moveTo(hp[0] - 20, hp[1] - 60); ctx.lineTo(hp[0] + 60, fy - 4); ctx.stroke();
    person(ctx, fx, fy, fh, { pose: 'stand', dir: -1, long: false, look: .1, armR: [.55, .95], light: -1, rim: L.farmer > 0 ? mixHex(P.blue0, GOLD.core, L.farmer) : undefined });
    const [wx, wy, wh] = LANE.woman; person(ctx, wx, wy, wh, { pose: 'stand', dir: 1, long: true, look: .12 + .04 * Math.sin(t * .7), armR: WOMAN_ARM, light: 1, rim: (o.phone ?? 0) > .5 ? mixHex(P.blue0, GOLD.core, .5) : undefined });
    const ph = LANE.stops.phone; K.miniPhone(ctx, ph[0] + 6, ph[1] - 10, 54, t, { lit: o.phone ?? 0, text: o.text, coin: o.coin ?? 0, rot: -.12 });
  });
  return { phone: LANE.stops.phone };
}
function shop(ctx, t, lit) {
  const [x0, x1] = LANE.shop, gy = LANE.gy, top = 548;
  ctx.fillStyle = lin(ctx, x0, 0, x1, 0, [[0, mixHex(NIGHT.c, P.night0, .35)], [1, mixHex(NIGHT.c, DAWN.c, .16)]]); ctx.fillRect(x0, top, x1 - x0, gy - top);
  ctx.fillStyle = mixHex(NIGHT.c, STEEL.shade, .3); ctx.beginPath(); ctx.moveTo(x0 - 30, top + 6); ctx.lineTo(x0 + 20, top - 34); ctx.lineTo(x1 + 30, top - 34); ctx.lineTo(x1 + 60, top + 10); ctx.closePath(); ctx.fill();   // the tin roof
  ctx.fillStyle = rgba(STEEL.lit, .14); for (let i = 0; i < 14; i++) ctx.fillRect(x0 + i * 34, top - 32, 2, 36);
  ctx.fillStyle = mixHex(NIGHT.b, P.night0, .3); ctx.fillRect(x0 + 96, top + 18, 240, 30);   // a blank sign board (no text, no logo)
  ctx.strokeStyle = rgba(GOLD.shade, .5); ctx.lineWidth = 2; ctx.strokeRect(x0 + 100, top + 22, 232, 22);
  const hx = x0 + 150, hy = 608, hw = 136, hh = 96;   // the serving hatch (not a door)
  ctx.fillStyle = mixHex(P.night0, AMBER.base, .25 + .6 * lit); ctx.fillRect(hx, hy, hw, hh);
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, hx + hw / 2, hy + hh / 2, 260, [[0, rgba(AMBER.base, .32 * lit)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(hx - 260, hy - 260, hw + 520, hh + 520); ctx.restore(); }
  ctx.fillStyle = mixHex(NIGHT.a, GOLD.shade, .3 + .3 * lit); ctx.fillRect(hx - 14, hy + hh, hw + 28, 12);   // the counter ledge
  ctx.fillStyle = rgba(P.night0, .55); for (let i = 0; i < 4; i++) ctx.fillRect(hx + 12 + i * 32, hy + 16, 20, 30 + (i % 2) * 8);   // goods on the shelf
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x0 + 360, gy - 2, 70, 8, 0, 0, 7); ctx.fill();
  K.jar(ctx, x0 + 44, gy + 4, 50, { col: mixHex(NIGHT.a, SUN.deep, .2) });
}
function awning(ctx, t, lit) {
  const [x0, x1] = LANE.awn, gy = LANE.gy, top = 566, edge = 612, sway = drift(t, 2, 4);
  ctx.strokeStyle = mixHex(NIGHT.a, P.night0, .3); ctx.lineWidth = 7; for (const x of [x0 + 10, x1 - 10]) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, edge - 4); ctx.stroke(); }
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, (x0 + x1) / 2, 640, 330, [[0, rgba(GOLD.lit, .3 * lit)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(x0 - 330, 300, x1 - x0 + 660, 600); ctx.restore(); }
  const n = 9; for (let i = 0; i < n; i++) { const a = lerp(x0 - 20, x1 + 20, i / n), b = lerp(x0 - 20, x1 + 20, (i + 1) / n);
    ctx.fillStyle = i % 2 ? mixHex(NIGHT.c, GOLD.shade, .5 + .25 * lit) : mixHex(NIGHT.b, DAWN.c, .35); ctx.beginPath(); ctx.moveTo(a + 10, top); ctx.lineTo(b + 10, top); ctx.lineTo(b + sway, edge); ctx.quadraticCurveTo((a + b) / 2 + sway, edge + 14, a + sway, edge); ctx.closePath(); ctx.fill(); }
  const bx = (x0 + x1) / 2 - 10, by = 632; ctx.strokeStyle = rgba(STEEL.shade, .6); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(bx, edge); ctx.lineTo(bx, by - 8); ctx.stroke();   // a bulb under the awning
  ctx.fillStyle = mixHex(NIGHT.d, GOLD.core, .2 + .8 * lit); ctx.beginPath(); ctx.arc(bx, by, 8, 0, 7); ctx.fill(); if (lit > 0) halo(ctx, bx, by, 70, .6 * lit, rgba(GOLD.lit, 1), GOLD.core);
  // bolts of cloth on a rail at the back
  for (let i = 0; i < 5; i++) { ctx.fillStyle = mixHex([NIGHT.d, DAWN.c, GOLD.shade, STEEL.shade, DAWN.b][i], P.night0, .45 - .2 * lit); ctx.fillRect(x0 + 40 + i * 30, 640, 22, 80); }
}
function table(ctx, t, lit) {
  const x0 = LANE.awn[0] + 30, x1 = LANE.awn[1] - 140, y = 704;
  ctx.fillStyle = mixHex(NIGHT.a, GOLD.shade, .22 + .2 * lit); ctx.fillRect(x0, y, x1 - x0, 12); ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.fillRect(x0 + 12, y + 12, 9, LANE.gy - y - 12); ctx.fillRect(x1 - 21, y + 12, 9, LANE.gy - y - 12);
  // the sewing machine (a flat silhouette: arm, head, wheel)
  const mx = x0 + 120; ctx.fillStyle = mixHex(NIGHT.a, P.night0, .2); ctx.beginPath(); ctx.moveTo(mx - 60, y); ctx.lineTo(mx - 60, y - 44); ctx.lineTo(mx + 46, y - 44); ctx.lineTo(mx + 46, y - 18); ctx.lineTo(mx - 34, y - 18); ctx.lineTo(mx - 34, y); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(mx + 52, y - 30, 14, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .25 + .5 * lit); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx + 52, y - 30, 14, t * 2, t * 2 + 2); ctx.stroke();
  ctx.fillStyle = rgba(mixHex(DAWN.c, GOLD.lit, .4), .8); ctx.beginPath(); ctx.moveTo(mx - 20, y); ctx.lineTo(mx + 90, y - 3); ctx.lineTo(mx + 120, y); ctx.closePath(); ctx.fill();   // cloth on the table
}
function maize(ctx, x0, x1, gy, t, o = {}) {
  const r = prng(33), lit = o.lit ?? 0;
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1470, 700, 420, [[0, rgba(GOLD.lit, .22 * lit)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(1000, 300, 900, 600); ctx.restore(); }
  for (let x = x0; x < x1; x += 22) { const h = 150 + r() * 90, sw = drift(t, 3, x * .01), col = mixHex(NIGHT.a, mixHex('#2f5a52', GOLD.shade, .3), .35 + .15 * r());
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, gy); ctx.quadraticCurveTo(x + sw * .5, gy - h * .5, x + sw, gy - h); ctx.stroke();
    ctx.fillStyle = col; for (let k = 0; k < 4; k++) { const yy = gy - h * (.3 + k * .17), s = k % 2 ? 1 : -1, lw = 30 + r() * 16; ctx.beginPath(); ctx.moveTo(x + sw * (.3 + k * .17), yy); ctx.quadraticCurveTo(x + s * lw * .6, yy - 18, x + s * lw, yy + 6); ctx.quadraticCurveTo(x + s * lw * .5, yy - 6, x + sw * (.3 + k * .17), yy + 4); ctx.fill(); } }
}

// ---------------------------------------------------------------- c03: FIND (the scan ring, Togo, the satellite view, data, the server house)
// scanRing(ctx, x, y, r, t, o): the sign of chapter 1 at any size (K.chapterSign n = 1 is scanRing(r 42, lw 7, dot 1)): a cyan ring, a centre dot
//   (o.dot 0..1), a sweep line turning (t · 1.3 rad/s) with a soft radar wedge behind it (o.wedge 0..1). o { a, lw, col }
export function scanRing(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r <= 0) return; const col = o.col || CYAN.body, q = t * 1.3, lw = o.lw ?? 7;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round';
  const wg = o.wedge ?? 0; if (wg > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const q0 = q - (i + 1) * .12, q1 = q - i * .12; ctx.fillStyle = rgba(col, .07 * wg * (1 - i / 6)); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, q0, q1); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  const d = o.dot ?? 1; if (d > 0) { ctx.save(); ctx.globalAlpha *= d; ctx.beginPath(); ctx.arc(x, y, r * .38, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(q) * r, y + Math.sin(q) * r); ctx.stroke();
  ctx.restore();
}
// padlock(ctx, x, y, s, t, o): a flat padlock (body + shackle), (x, y) = body centre, s = body width. o { open 0..1 (the shackle lifts), col, a, glow }
export function padlock(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || GOLD.lit, op = clamp(o.open ?? 0), bw = s, bh = s * .82;
  ctx.save(); ctx.globalAlpha *= a;
  if (o.glow) halo(ctx, x, y, s * 1.6, .35 * o.glow, rgba(col, 1), GOLD.core);
  ctx.strokeStyle = mixHex(col, STEEL.base, .35); ctx.lineWidth = s * .13; ctx.lineCap = 'butt';
  const sy = y - bh / 2 - op * s * .28; ctx.beginPath(); ctx.moveTo(x - bw * .3, y - bh / 2 + 2 - op * s * .28); ctx.lineTo(x - bw * .3, sy - s * .18); ctx.arc(x, sy - s * .18, bw * .3, Math.PI, 0); ctx.lineTo(x + bw * .3, op > 0 ? sy - s * .18 + s * .2 * (1 - op) : y - bh / 2 + 2); ctx.stroke();
  ctx.fillStyle = lin(ctx, x - bw / 2, y - bh / 2, x + bw / 2, y + bh / 2, [[0, mixHex(col, GOLD.core, .35)], [.6, col], [1, mixHex(col, GOLD.shade, .55)]]); ctx.beginPath(); ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, s * .12); ctx.fill();
  ctx.fillStyle = mixHex(col, P.night0, .65); ctx.beginPath(); ctx.arc(x, y - bh * .06, s * .09, 0, 7); ctx.fill(); ctx.fillRect(x - s * .035, y - bh * .06, s * .07, bh * .26);
  ctx.restore();
}
// openHand(ctx, x, y, L, ang, t, o): a small open hand (palm up, offering), wrist at (x, y), fingers along ang, palm length L (never giant)
export function openHand(ctx, x, y, L, ang, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const p = new Path2D(); p.addPath(handPath({ pose: 'open', curl: o.curl ?? .12, spread: o.spread ?? .45 }), handMatrix(x, y, ang + drift(t, .015, 3), L, o.flip ?? 1));
  ctx.save(); ctx.globalAlpha *= a; ctx.save(); ctx.translate(8, 10); ctx.fillStyle = rgba(P.night0, .35); ctx.fill(p); ctx.restore();
  ctx.fillStyle = SKIN; ctx.fill(p); ctx.save(); ctx.clip(p); ctx.fillStyle = rgba(o.rim || P.blue1, .35); ctx.translate(-4, -5); ctx.fill(p); ctx.restore(); ctx.restore();
}
// satellite(ctx, x, y, s, t, o): a small flat satellite (body + two solar panels), cyan, slowly turning. o { a, rot }
export function satellite(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate((o.rot ?? -.3) + drift(t, .05, 9));
  halo(ctx, 0, 0, s * 1.6, .35, rgba(CYAN.body, 1), CYAN.core);
  ctx.fillStyle = mixHex(CYAN.deep, NIGHT.b, .3); for (const sd of [-1, 1]) { ctx.fillRect(sd > 0 ? s * .3 : -s * 1.3, -s * .22, s, s * .44); }
  ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = 1.5; for (const sd of [-1, 1]) { ctx.strokeRect(sd > 0 ? s * .3 : -s * 1.3, -s * .22, s, s * .44); for (let k = 1; k < 4; k++) { const xx = (sd > 0 ? s * .3 : -s * 1.3) + k * s / 4; ctx.beginPath(); ctx.moveTo(xx, -s * .22); ctx.lineTo(xx, s * .22); ctx.stroke(); } }
  ctx.fillStyle = mixHex(CYAN.body, STEEL.lit, .4); ctx.beginPath(); ctx.roundRect(-s * .3, -s * .3, s * .6, s * .6, s * .1); ctx.fill();
  ctx.fillStyle = CYAN.core; ctx.beginPath(); ctx.arc(0, s * .1, s * .1, 0, 7); ctx.fill();
  ctx.restore();
}
// crackPts(x0, y0, x1, y1, n, seed, amp): a hairline crack as a zig-zag polyline (pure, seeded)
export function crackPts(x0, y0, x1, y1, n = 14, seed = 5, amp = 16) {
  const r = prng(seed), out = [[x0, y0]], nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny);
  for (let i = 1; i < n; i++) { const s = i / n, j = (r() - .5) * 2 * amp * Math.sin(Math.PI * s) ** .5; out.push([lerp(x0, x1, s) + nx / L * j, lerp(y0, y1, s) + ny / L * j]); }
  out.push([x1, y1]); return out;
}
// polyPart(ctx, pts, u): strokes the first fraction u of a polyline (by length); returns the head point
export function polyPart(ctx, pts, u) {
  if (u <= 0) return pts[0]; let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let goal = L * clamp(u), head = pts[0]; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) { if (goal <= seg[i - 1]) { head = K.lerpPt(pts[i - 1], pts[i], goal / seg[i - 1]); ctx.lineTo(head[0], head[1]); break; } goal -= seg[i - 1]; head = pts[i]; ctx.lineTo(head[0], head[1]); }
  ctx.stroke(); return head;
}
// lampPost(ctx, x, yb, h, t, o): a pole with one warm bulb (the assembly's light) and its pool of light. o { lit 0..1, a }
export function lampPost(ctx, x, yb, h, t, o = {}) {
  const a = o.a ?? 1, lit = o.lit ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = mixHex(NIGHT.a, P.night0, .3); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, yb); ctx.lineTo(x, yb - h); ctx.quadraticCurveTo(x, yb - h - 26, x + 40, yb - h - 26); ctx.stroke();
  const bx = x + 44, by = yb - h - 8, fl = 1 + .03 * Math.sin(t * 7.1) * Math.sin(t * 2.3);
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, by, 0, yb + 30, [[0, rgba(SUN.hot, .2 * lit)], [1, rgba(SUN.gold, 0)]]); ctx.beginPath(); ctx.moveTo(bx - 10, by); ctx.lineTo(bx + 10, by); ctx.lineTo(bx + h * .62, yb + 30); ctx.lineTo(bx - h * .62, yb + 30); ctx.closePath(); ctx.fill(); ctx.restore();
    halo(ctx, bx, by, 120 * fl, .7 * lit, rgba(SUN.gold, 1), SUN.core); }
  ctx.fillStyle = mixHex(NIGHT.d, SUN.core, .25 + .75 * lit); ctx.beginPath(); ctx.arc(bx, by, 11, 0, 7); ctx.fill();
  ctx.restore(); return [bx, by];
}
// serverHouse(ctx, x, yb, w, h, t, o): a small flat-roofed data house (Lomé, 2050): one wide window with server racks (cyan LEDs blinking), a lock
//   plate on its front (no door). o { lit 0..1 (window), lock (true), lockOpen 0..1, a } → { win: [x, y, w, h], lock: [x, y, s] }
export function serverHouse(ctx, x, yb, w, h, t, o = {}) {
  const a = o.a ?? 1, lit = o.lit ?? 1, top = yb - h; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(x + w / 2, yb + 4, w * .62, 12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, mixHex(NIGHT.d, SUN.deep, .2)], [1, mixHex(NIGHT.c, P.night0, .3)]]); ctx.fillRect(x, top, w, h);
  ctx.fillStyle = mixHex(NIGHT.c, STEEL.shade, .3); ctx.fillRect(x - 10, top - 12, w + 20, 14);
  const win = [x + w * .1, top + h * .2, w * .58, h * .52];
  ctx.fillStyle = mixHex('#0a1036', CYAN.deep, .35 + .4 * lit); ctx.fillRect(...win);
  for (let k = 0; k < 4; k++) { const rx = win[0] + 10 + k * (win[2] - 20) / 4, rw = (win[2] - 20) / 4 - 10; ctx.fillStyle = rgba(P.night0, .55); ctx.fillRect(rx, win[1] + 8, rw, win[3] - 16);
    for (let j = 0; j < 6; j++) { const on = .5 + .5 * Math.sin(t * (2.2 + k * .7) + j * 1.9 + k); ctx.fillStyle = rgba(CYAN.body, (.25 + .7 * on) * lit); ctx.fillRect(rx + 5, win[1] + 14 + j * (win[3] - 28) / 6, 4, 3); ctx.fillStyle = rgba(STEEL.lit, .18); ctx.fillRect(rx + 12, win[1] + 15 + j * (win[3] - 28) / 6, rw - 18, 1.5); } }
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, win[0] + win[2] / 2, win[1] + win[3] / 2, win[2], [[0, rgba(CYAN.body, .22 * lit)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(win[0] - win[2] / 2, win[1] - win[3], win[2] * 2, win[3] * 3); ctx.restore(); }
  const ls = Math.min(56, w * .16), lock = [x + w * .84, top + h * .48, ls];
  if (o.lock !== false) padlock(ctx, lock[0], lock[1], ls, t, { open: o.lockOpen ?? 0, glow: .6 });
  ctx.restore(); return { win, lock };
}

// ---------------------------------------------------------------- c05 / c06
// stars / ground: the kit's look, but the stars keep the caller's alpha (the editorial stars() sets globalAlpha absolutely, so a fading carrier
//   layer kept its stars at full strength until it stopped drawing: a pop of stars at the end of a hand-over). Same seeds, same positions.
const STARS = new Map();
export function stars(ctx, seed, n, t, box = [0, 0, W, H * .7], a = 1) {
  const key = seed + ':' + n; if (!STARS.has(key)) { const r = prng(seed), s = []; for (let i = 0; i < n; i++) { const bg = r() < .06; s.push([r(), r(), bg ? 2 + r() * 1.1 : .9 + r() * .8, r() * 6.3, .4 + r() * 1.2]); } STARS.set(key, s); }
  const [x0, y0, bw, bh] = box, ga = ctx.globalAlpha; if (ga * a <= 0) return; ctx.save(); ctx.fillStyle = P.cream;
  for (const [u, v, s, ph, f] of STARS.get(key)) { ctx.globalAlpha = ga * a * (.6 + .4 * Math.sin(t * f + ph)) * (s > 1.5 ? 1 : .85); ctx.beginPath(); ctx.arc(x0 + u * bw, y0 + v * bh, s, 0, 6.29); ctx.fill(); }
  ctx.restore();
}
export function ground(ctx, t, o = {}) { K.ground(ctx, t, { ...o, stars: 0 }); if (o.stars !== 0) stars(ctx, o.seed || 3, o.stars || 70, t, [0, 0, W, H * .8], .5); }
// warmSky(ctx, t, k): the warm sky of the scenario frames (3.15's dawn palette, without hills); k 0..1 warmth; o.a = its strength over a ground
export function warmSky(ctx, t, k = 1, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, -200, 0, 1150, [[0, P.night0], [.42, mixHex(P.ind1, DAWN.a, .6 * k)], [.78, mixHex(NIGHT.edge, DAWN.b, .75 * k)], [1, mixHex(DAWN.c, DAWN.glow, .42 * k)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  stars(ctx, 23, 60, t, [0, 0, W, H * .5], .3); ctx.restore();
}
// priceTag(ctx, x, y, s, t, o): the BLANK PRICE TAG of the floor, LYING on the plank (never hanging, #95): a cream tag with a hole and a short
//   string to the plank (B2's look, f100_b2.priceTag). (x, y) = where the string meets the plank. o { u 0..1 (folds up from the plank), text,
//   tcol, tsize, textU, a, rot }
const tagPath = (ctx, w, h, dx, dy) => { const r = h * .5; ctx.moveTo(dx, dy); ctx.lineTo(dx + r, dy - r); ctx.lineTo(dx + w, dy - r); ctx.lineTo(dx + w, dy + r); ctx.lineTo(dx + r, dy + r); ctx.closePath(); };
export function priceTag(ctx, x, y, s, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0 || (o.a ?? 1) <= 0) return; const e = expoOut(u), w = s * 1.5, h = s * .78;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 3); ctx.translate(x, y); ctx.rotate((o.rot ?? -.06) + drift(t, .01, 3));
  ctx.scale(1, lerp(.08, 1, e));
  ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = Math.max(1.5, s * .03); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * .2, -s * .32, s * .42, -h * .5 - s * .06); ctx.stroke();
  ctx.translate(s * .36, -h * .5 - s * .06);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); tagPath(ctx, w, h, 6, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -h / 2, w, h / 2, [[0, mixHex(P.cream, GOLD.lit, .25)], [1, mixHex(GOLD.lit, GOLD.base, .35)]]); ctx.beginPath(); tagPath(ctx, w, h, 0, 0); ctx.fill();
  ctx.fillStyle = mixHex(GOLD.shade, P.night0, .3); ctx.beginPath(); ctx.arc(h * .32, 0, s * .06, 0, 7); ctx.fill();
  if (o.text) T(ctx, o.text, w * .58, s * .1, { size: o.tsize ?? s * .34, serif: true, col: o.tcol || GOLD.deep, align: 'center', a: clamp(o.textU ?? 1) });
  ctx.restore();
}
