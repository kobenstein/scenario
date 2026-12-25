// Film 101 · the parts of c08-c10 (the B3 run: WAY 4, the price, the objections, the scenario 2030-2040, today, 2050 again, the end).
// Pure functions of t, design space 1920×1080, seeded prng only, never setTransform. Colour code: docs/MOTION.md §4 (gold = the question /
// human, cyan = A.I. disc only, steel = institutions / statistics, cream paper + indigo ink = evidence, violet = WAY 4).
import { Path2D, createCanvas } from '@napi-rs/canvas';
import * as K from './f101_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, dust, caps, capsW, big, T, measure, lin, rad,
  person, machine, stars, glowText, bubble, GOLD, CYAN, STEEL, INK, PAPER, QG, WAYC } = K;
const TAU = Math.PI * 2;
export const B3 = { ground: 760, strip: [240, 420, 1440, 300], hor: 600 };

// ======================================================================= FIGURES: an exact cross-fade of two poses of one figure
// poseMix(ctx, box, k, drawA, drawB): A·(1−k) + B·k on premultiplied pixels ('lighter'), each pose in its own layer, so the coat never turns
//   see-through half-way (walk → stand, a turn). box = [x, y, w, h] in design px (must hold the figure). Returns the result of the stronger pose.
export function poseMix(ctx, box, k, drawA, drawB) {
  if (k <= 0) return drawA(ctx); if (k >= 1) return drawB(ctx);
  const [bx, by, bw, bh] = box.map(Math.round), mk = (fn) => { const c = createCanvas(bw, bh), g = c.getContext('2d'); g.translate(-bx, -by); return [c, fn(g)]; };
  const [ca, ra] = mk(drawA), [cb, rb] = mk(drawB), out = createCanvas(bw, bh), o = out.getContext('2d');
  o.globalAlpha = 1 - k; o.drawImage(ca, 0, 0); o.globalCompositeOperation = 'lighter'; o.globalAlpha = k; o.drawImage(cb, 0, 0);
  ctx.drawImage(out, bx, by); return k < .5 ? ra : rb;
}
// track(t, segs, x0, d0): a figure that walks segment by segment. segs = [[t0, t1, xTo], ...] (sineIO between). Returns { x, dir, wk, ph }:
//   dir faces the way of the last / current walk (d0 before the first), wk = walking weight (0 standing … 1 walking, eased at both ends),
//   ph = the step phase from the distance walked (stride 80 px = π), so the legs slow down with the body.
export function track(t, segs, x0, d0 = 1) {
  let x = x0, dir = d0, wk = 0, dist = 0;
  for (const [a, b, xt] of segs) { const k = span(t, a, b), xs = x; if (k <= 0) break; x = lerp(xs, xt, sineIO(k)); dir = xt >= xs ? 1 : -1; dist += Math.abs(x - xs);
    if (k < 1) wk = clamp(Math.min(k, 1 - k) * 7); if (k < 1) break; }
  return { x, dir, wk, ph: dist / 80 * Math.PI };
}

// ======================================================================= 10.01 THE WORLD STRIP (c07's gold band of time opens into it)
// worldStrip(ctx, t, o): a panorama in a rounded window: BHUTAN (ridges, white stupas via o.decor) · land · the Pacific · CALIFORNIA (golden
//   coast, glass towers, the low sun). The horizon runs at y 600 = the band's centre line, so the band's gold lives on as the dusk.
//   o { rect [x, y, w, h] (the window now; grows from the band to B3.strip), gold 0..1 (the band's gold still lying over it), a, decor(ctx) }
const SKEY = (() => { const r = prng(1001); const ridge = (x0, x1, base, amp, n) => { const pts = []; for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n), k = Math.abs(Math.sin(i * 1.7 + r() * .8)); pts.push([x, base - amp * (.35 + .65 * k) * (i === 0 || i === n ? .2 : 1)]); } return pts; };
  return { r1: ridge(200, 820, 600, 150, 9), r2: ridge(200, 760, 606, 112, 11), r3: ridge(200, 700, 640, 70, 8), towers: [[1468, 72], [1500, 118], [1532, 150], [1566, 96], [1598, 132], [1632, 64]] }; })();
function poly(ctx, pts, yb, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], yb); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(pts[pts.length - 1][0], yb); ctx.closePath(); ctx.fill(); }
export function worldStrip(ctx, t, o = {}) {
  const [x, y, w, h] = o.rect || B3.strip, a = o.a ?? 1, gold = clamp(o.gold ?? 0), hz = B3.hor, [, sy, , sh] = B3.strip; if (a <= 0 || h <= .5) return;
  ctx.save(); ctx.globalAlpha *= a;
  const clip = new Path2D(); clip.roundRect(x, y, w, h, Math.min(h / 2, 22));
  ctx.save(); ctx.clip(clip);
  ctx.fillStyle = lin(ctx, 0, sy, 0, hz, [[0, '#121c56'], [.55, '#2e3478'], [.86, '#8a6a7a'], [1, '#f0bf6a']]); ctx.fillRect(x, sy - 40, w, hz - sy + 41);
  stars(ctx, 1003, 60, t, [x, sy, w, 110], .5);
  halo(ctx, 1560, hz - 4, 230, .55, '#ffcf7a', '#fff1c8'); ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.arc(1560, hz + 6, 24, 0, TAU); ctx.fill();   // the low sun (California)
  // Bhutan: three ranges of steep ridges, the near one carries the stupas (o.decor)
  poly(ctx, SKEY.r1, hz + 2, '#4e5f9e'); poly(ctx, SKEY.r2, hz + 30, '#33447e'); poly(ctx, SKEY.r3, sy + sh + 10, '#1f2c62');
  ctx.fillStyle = rgba('#ffd98a', .25); for (const [px, py] of SKEY.r1) ctx.fillRect(px - 1, py, 2, 2);
  // land in the middle: a plain with a river and a far town with lights
  ctx.fillStyle = lin(ctx, 0, hz, 0, sy + sh, [[0, '#2a3270'], [1, '#121a48']]); ctx.beginPath(); ctx.moveTo(700, hz); ctx.lineTo(1000, hz); ctx.quadraticCurveTo(1030, hz + 60, 1010, sy + sh + 10); ctx.lineTo(640, sy + sh + 10); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#f6dc96', .45); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(760, sy + sh + 4); ctx.bezierCurveTo(830, hz + 80, 760, hz + 30, 860, hz + 6); ctx.stroke();
  for (let i = 0; i < 9; i++) { const bx = 872 + i * 11, bh = 8 + (i * 37 % 13); ctx.fillStyle = '#1d2560'; ctx.fillRect(bx, hz - bh, 9, bh); ctx.fillStyle = rgba('#ffd98a', .5 + .3 * Math.sin(t * 1.3 + i)); ctx.fillRect(bx + 3, hz - bh + 3, 2, 2); }
  // the Pacific: a long flat sea with slow glints
  ctx.fillStyle = lin(ctx, 0, hz, 0, sy + sh, [[0, '#3a4a8e'], [1, '#141f56']]); ctx.beginPath(); ctx.moveTo(1000, hz); ctx.lineTo(1400, hz); ctx.lineTo(1400, sy + sh + 10); ctx.lineTo(1010, sy + sh + 10); ctx.quadraticCurveTo(1030, hz + 60, 1000, hz); ctx.fill();
  for (let i = 0; i < 26; i++) { const gx = 1020 + ((i * 53 + t * 14) % 520), gy = hz + 8 + (i * 29 % 100), gw = 14 + (i % 5) * 6; ctx.fillStyle = rgba('#ffd98a', (.18 + .18 * Math.sin(t * 1.7 + i)) * (gx < 1400 ? 1 : 0)); ctx.fillRect(gx, gy, gw, 2); }
  // California: a golden coast, the valley's glass towers (cyan-lit edges), the sun on the water
  ctx.fillStyle = lin(ctx, 1300, 0, 1700, 0, [[0, '#7a5a5a'], [1, '#c99a5a']]); ctx.beginPath(); ctx.moveTo(1330, sy + sh + 10); ctx.lineTo(1352, hz + 4); ctx.quadraticCurveTo(1400, hz - 58, 1452, hz - 52); ctx.quadraticCurveTo(1520, hz - 40, 1690, hz - 30); ctx.lineTo(1690, sy + sh + 10); ctx.closePath(); ctx.fill();
  for (const [tx, th] of SKEY.towers) { const ty = hz - 34 - th; ctx.fillStyle = '#1a2560'; ctx.fillRect(tx - 13, ty, 26, th + 6); ctx.fillStyle = rgba(CYAN.body, .55); ctx.fillRect(tx + 11, ty, 2, th + 6);
    for (let k = 0; k < th / 12 - 1; k++) { ctx.fillStyle = rgba(CYAN.core, .25 + .2 * Math.sin(t * .9 + k + tx)); ctx.fillRect(tx - 9, ty + 8 + k * 12, 18, 3); } }
  ctx.fillStyle = rgba('#ffe7a8', .35); ctx.fillRect(1460, hz + 14, 200, 3); ctx.fillRect(1500, hz + 26, 120, 2);
  if (o.decor) o.decor(ctx);
  // the band's gold still lying over it (the seam: at gold = 1 this is exactly c07's band of time, with its moving shimmer)
  if (gold > 0) { ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, rgba('#d8962e', gold)], [.5, rgba('#ffe59a', gold)], [1, rgba('#d8962e', gold)]]); ctx.fillRect(x, y, w, h);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const p = (t * .12) % 1, bx = 300 + 1320 * p; ctx.fillStyle = rad(ctx, bx, y + h / 2, 160, [[0, rgba('#ffffff', .35 * gold)], [1, rgba('#ffffff', 0)]]); ctx.fillRect(bx - 160, y - 20, 320, h + 40); ctx.restore(); }
  ctx.restore();
  ctx.strokeStyle = rgba(GOLD.lit, .55 * (1 - gold)); ctx.lineWidth = 2; ctx.stroke(clip);
  ctx.restore();
}
// the dotted arc between two places (the distance): from p to q, peak height hgt; u draws it in; a small light travels along it
export function distArc(ctx, t, p, q, hgt, u, o = {}) {
  if (u <= 0) return; const a = o.a ?? 1, c = [(p[0] + q[0]) / 2, Math.min(p[1], q[1]) - hgt], at = (k) => [(1 - k) ** 2 * p[0] + 2 * (1 - k) * k * c[0] + k * k * q[0], (1 - k) ** 2 * p[1] + 2 * (1 - k) * k * c[1] + k * k * q[1]];
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = GOLD.lit; const n = 46;
  for (let i = 0; i <= n; i++) { const k = i / n; if (k > u) break; const [px, py] = at(k); ctx.beginPath(); ctx.arc(px, py, 3.2, 0, TAU); ctx.fill(); }
  const m = (t * .22) % 1; if (u >= 1) { const [mx, my] = at(m); halo(ctx, mx, my, 30, .6, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(mx, my, 5, 0, TAU); ctx.fill(); }
  ctx.restore(); return at;
}

// ======================================================================= 10.03-10.05 THE LADDER OF 22 (schematic ranks, only the ends labelled)
export const LAD = { x: 760, y0: 196, y1: 756, n: 22, rich: [4, 8, 10, 12, 13, 15, 16, 17, 19, 21] };   // rich: 0-based ranks (Japan = 21, last)
export const ladY = (i) => lerp(LAD.y0, LAD.y1, i / (LAD.n - 1));

// ======================================================================= 10.06-10.08 THE GLOBE · ONE COMPANY · A GOVERNMENT WITH ITS OWN A.I.
// globe(ctx, x, y, r, t, o): a calm night globe (soft land shapes, no real map), turning slowly. o { a, dots 0..1 (22 small gold lights =
//   the countries' own answers), cover 0..1 (THE DEFAULT ANSWER pasted over it: a cyan sheet that wraps the globe) }
const LANDS = [[.2, .35, .5, .3], [1.4, -.25, .42, .36], [2.3, .5, .3, .2], [3.3, -.1, .55, .4], [4.4, .3, .36, .25], [5.3, -.45, .3, .22]];
export const globeDot = (i) => { const rr = .8 * Math.sqrt((i + .5) / 22), th = i * 2.39996 + .4; return [rr * Math.cos(th), rr * Math.sin(th) * .92]; };
export function globe(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r <= 1) return;
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y, r * 1.9, .22, '#4a6ad0', '#cfe0ff');
  ctx.fillStyle = rad(ctx, x - r * .35, y - r * .4, r * 1.45, [[0, '#3d5eae'], [.55, '#22397c'], [1, '#101a4c']]); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  const rot = t * .06;
  for (const [lon, lat, sw, sh] of LANDS) { const q = lon + rot, c = Math.cos(q); if (c <= 0) continue; const lx = x + r * Math.sin(q) * Math.cos(lat), ly = y + r * Math.sin(lat);
    ctx.fillStyle = rgba(mixHex('#3f6a8a', '#5a8a7a', (lon * 7) % 1), .55 * c); ctx.beginPath(); ctx.ellipse(lx, ly, r * sw * c * .7, r * sh * .6, lat * .6, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = rgba('#9fb6ea', .16); ctx.lineWidth = 1.5;
  for (let i = -2; i <= 2; i++) { const yy = y + i * r * .36, rr = Math.sqrt(Math.max(0, 1 - (i * .36) ** 2)) * r; ctx.beginPath(); ctx.ellipse(x, yy, rr, rr * .1, 0, 0, TAU); ctx.stroke(); }
  for (let k = 0; k < 6; k++) { const ph = (k / 6 * Math.PI + rot) % Math.PI; ctx.beginPath(); ctx.ellipse(x, y, Math.abs(Math.cos(ph)) * r, r, 0, 0, TAU); ctx.stroke(); }
  ctx.fillStyle = rad(ctx, x + r * .55, y + r * .5, r * 1.2, [[0, rgba(P.night0, .55)], [1, rgba(P.night0, 0)]]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r);   // the night side
  ctx.restore();
  const dt = clamp(o.dots ?? 0);
  if (dt > 0) for (let i = 0; i < 22; i++) { const [dx, dy] = globeDot(i), k = clamp(dt * 22 - i * .6); if (k <= 0) continue; const px = x + dx * r, py = y + dy * r, s = (3 + 1.5 * Math.sin(t * 1.6 + i)) * (r / 210);
    halo(ctx, px, py, 16 * r / 210, .5 * k, QG.glow, QG.core); ctx.fillStyle = rgba(QG.hot, k); ctx.beginPath(); ctx.arc(px, py, Math.max(1.5, s + 2), 0, TAU); ctx.fill(); }
  const cv = clamp(o.cover ?? 0);
  if (cv > 0) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * (1 + .02 * Math.sin(Math.PI * cv)), 0, TAU); ctx.clip();
    const e = expoOut(cv), cy0 = lerp(y - r * 1.2, y - r, e), ch = lerp(0, 2 * r, e);
    ctx.fillStyle = rgba('#bff0ff', .92); ctx.fillRect(x - r, cy0, 2 * r, ch);
    ctx.fillStyle = rad(ctx, x - r * .3, y - r * .4, r * 1.4, [[0, rgba('#ffffff', .35)], [1, rgba(CYAN.deep, .35)]]); ctx.fillRect(x - r, cy0, 2 * r, ch);
    ctx.fillStyle = rgba(CYAN.deep, .55); [[-.55, -.32, 1.1], [-.55, -.08, .9], [-.55, .16, 1.0], [-.55, .4, .6]].forEach(([bx, by, bw]) => { if (y + by * r < cy0 + ch) { ctx.beginPath(); ctx.roundRect(x + bx * r, y + by * r, bw * r, r * .08, r * .04); ctx.fill(); } });
    ctx.restore();
    caps(ctx, 'THE ANSWER', x, y - r * .5, span(cv, .6, 1), { size: Math.round(r * .11), col: CYAN.deep, align: 'center', spacing: .3 }); }
  ctx.strokeStyle = rgba(cv > .5 ? CYAN.core : '#cfe0ff', .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  ctx.restore();
}
// officeBlock(ctx, x, y, w, h, t, o): ONE COMPANY: a glass block standing on the ground (x = centre, y = ground), its own cyan disc on the
//   roof, a slot on the right that prints the answer card. o { a, grow 0..1 (rises out of the ground), slot 0..1 (the slot glows), dim }
export function officeBlock(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1, g = sineIO(clamp(o.grow ?? 1)); if (a <= 0 || g <= 0) return null; const hh = h * g, top = y - hh, x0 = x - w / 2;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.beginPath(); ctx.rect(x0 - 80, -H, w + 200, y + H); ctx.clip();
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(x0 + 14, top + 14, w, hh);
  ctx.fillStyle = lin(ctx, x0, 0, x0 + w, 0, [[0, '#16225c'], [.7, '#1f2e70'], [1, '#2a3c84']]); ctx.fillRect(x0, top, w, hh);
  const cols = 6, rows = Math.floor(h / 34); for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const wy = y - h + 26 + r * 34; if (wy < top + 8) continue; const k = (Math.sin(r * 3.1 + c * 1.7) + 1) / 2;
    ctx.fillStyle = rgba(CYAN.core, .1 + .32 * k * (1 - (o.dim ?? 0) * .6) + .05 * Math.sin(t * .8 + r + c)); ctx.fillRect(x0 + 16 + c * (w - 32) / cols, wy, (w - 32) / cols - 8, 18); }
  ctx.fillStyle = rgba(CYAN.body, .6); ctx.fillRect(x0 + w - 3, top, 3, hh); ctx.fillStyle = rgba(CYAN.body, .25); ctx.fillRect(x0, top, w, 3);
  const sy = y - h * .42; if (sy > top) { ctx.fillStyle = '#0a1030'; ctx.fillRect(x0 + w - 6, sy - 9, 22, 18); const sl = clamp(o.slot ?? 0); if (sl > 0) halo(ctx, x0 + w + 12, sy, 60, .5 * sl, CYAN.body, CYAN.core); }
  ctx.restore();
  if (g > .9) { const k = span(g, .9, 1); ctx.strokeStyle = rgba(STEEL.lit, .6 * k); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top - 44); ctx.stroke(); machine(ctx, x, top - 66, 22, t, { think: .5, a: k }); }
  ctx.restore();
  return { slot: [x0 + w + 8, y - h * .42], top: [x, top - 66] };
}
// stateHouse(ctx, x, y, w, h, t, o): A GOVERNMENT: a broad steel building (steps, six columns, a pediment; no flag, no emblem) with its own
//   cyan disc on a mast above the roof. o { a, grow 0..1, disc 0..1 } → { disc: [x, y, r] }
export function stateHouse(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1, g = sineIO(clamp(o.grow ?? 1)); if (a <= 0 || g <= 0) return null; const x0 = x - w / 2;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x0 - 100, -H, w + 200, y + H); ctx.clip(); ctx.translate(0, (1 - g) * (h + 120));
  const body = STEEL.shade, lit = STEEL.lit, dk = '#2a3a6e';
  const cb = y - 54, ct = y - h * .7, n = 6, pt = y - h;
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.moveTo(x0 + 6, ct - 18); ctx.lineTo(x + 16, pt + 16); ctx.lineTo(x0 + w + 26, ct - 18); ctx.lineTo(x0 + w + 46, y); ctx.lineTo(x0 - 14, y); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.fillStyle = mixHex(dk, body, .4 + i * .15); ctx.fillRect(x0 - 30 + i * 14, y - 18 - i * 18, w + 60 - i * 28, 18); ctx.fillStyle = rgba(lit, .35); ctx.fillRect(x0 - 30 + i * 14, y - 18 - i * 18, w + 60 - i * 28, 2); }
  ctx.fillStyle = mixHex(dk, body, .3); ctx.fillRect(x0 + 10, ct, w - 20, cb - ct);
  for (let i = 0; i < n; i++) { const cx = x0 + 34 + i * (w - 68) / (n - 1); ctx.fillStyle = lin(ctx, cx - 16, 0, cx + 16, 0, [[0, mixHex(body, dk, .3)], [.6, lit], [1, body]]); ctx.fillRect(cx - 15, ct, 30, cb - ct); }
  ctx.fillStyle = body; ctx.fillRect(x0, ct - 34, w, 34); ctx.fillStyle = rgba(lit, .5); ctx.fillRect(x0, ct - 34, w, 3);
  ctx.fillStyle = mixHex(body, dk, .2); ctx.beginPath(); ctx.moveTo(x0 - 10, ct - 34); ctx.lineTo(x + 0, pt); ctx.lineTo(x0 + w + 10, ct - 34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(lit, .55); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  const dk2 = clamp(o.disc ?? 1) * span(g, .85, 1), dx = x, dy = y - h - 70 + (1 - g) * (h + 120);
  if (dk2 > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(STEEL.lit, .6 * dk2); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - h + (1 - g) * (h + 120)); ctx.lineTo(dx, dy); ctx.stroke(); machine(ctx, dx, dy, 26, t, { think: .6, a: dk2 }); ctx.restore(); }
  return { disc: [dx, dy, 26] };
}

// ======================================================================= 11.01 THE ATTENTION MACHINE (a feed with a coin slot) · 11.03 THE SEESAW
// feedMachine(ctx, x, y, w, h, t, o): a tall cabinet on the ground (x = centre, y = ground): a screen with a scrolling feed (cards), a coin
//   slot and a counter EARNED. o { a, feed 0..1 (the feed runs and glows), count (shown number), coins (0..1 phases of falling coins), sink 0..1 }
export function feedMachine(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const sk = sineIO(clamp(o.sink ?? 0)), x0 = x - w / 2, top = y - h, fd = clamp(o.feed ?? 1);
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x0 - 200, -H, w + 400, y + H); ctx.clip(); ctx.translate(0, sk * (h + 60));
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x0 + 14, top + 14, w, h, [40, 40, 8, 8]); ctx.fill();
  ctx.fillStyle = lin(ctx, x0, 0, x0 + w, 0, [[0, '#2a3a74'], [.55, '#3a4c8a'], [1, '#22306a']]); ctx.beginPath(); ctx.roundRect(x0, top, w, h, [40, 40, 8, 8]); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.lit, .45); ctx.lineWidth = 3; ctx.stroke();
  // the screen with the feed
  const sx = x0 + 28, sy = top + 74, sw = w - 56, sh = h * .46;
  ctx.fillStyle = '#0a1238'; ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 14); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 14); ctx.clip();
  const sp = (o.scroll ?? t * 70) % 96;
  for (let i = -1; i < 7; i++) { const cy = sy + 12 + i * 96 - sp; ctx.fillStyle = rgba('#dfe8ff', (.16 + .5 * fd) * (i % 3 === 1 ? 1.15 : 1)); ctx.beginPath(); ctx.roundRect(sx + 14, cy, sw - 28, 80, 10); ctx.fill();
    ctx.fillStyle = rgba(CYAN.body, .35 + .4 * fd); ctx.beginPath(); ctx.arc(sx + 42, cy + 26, 14, 0, TAU); ctx.fill(); ctx.fillStyle = rgba('#5a6aa8', .6); ctx.fillRect(sx + 66, cy + 18, sw * .45, 8); ctx.fillRect(sx + 66, cy + 34, sw * .3, 6); ctx.fillRect(sx + 26, cy + 56, sw - 60, 8); }
  ctx.fillStyle = lin(ctx, 0, sy, 0, sy + sh, [[0, rgba('#0a1238', .6)], [.2, rgba('#0a1238', 0)], [.8, rgba('#0a1238', 0)], [1, rgba('#0a1238', .6)]]); ctx.fillRect(sx, sy, sw, sh);
  ctx.restore();
  if (fd > 0) halo(ctx, x, sy + sh / 2, sw * 1.1, .22 * fd, '#9fc0ff', '#e8f0ff');
  // the counter, the coin slot, the tray
  const cy = sy + sh + 36; ctx.fillStyle = '#0a1238'; ctx.beginPath(); ctx.roundRect(x - 104, cy - 26, 208, 52, 8); ctx.fill();
  caps(ctx, 'EARNED', x - 90, cy - 34, 1, { size: 15, col: STEEL.lit, spacing: .22 });
  T(ctx, o.countText ?? String(o.count ?? 0), x + 90, cy + 15, { size: 38, weight: 600, col: o.countCol || STEEL.lit, align: 'right' });
  const ky = cy + 64; ctx.fillStyle = '#0a1030'; ctx.beginPath(); ctx.roundRect(x - 34, ky - 7, 68, 14, 7); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(x - 28, ky - 1, 56, 2);
  ctx.fillStyle = '#18225a'; ctx.beginPath(); ctx.roundRect(x - 80, y - 70, 160, 46, 10); ctx.fill(); ctx.fillStyle = '#0a1238'; ctx.fillRect(x - 64, y - 60, 128, 22);
  for (const c of o.coins || []) { if (c <= 0 || c >= 1) continue; const e = expoIn(c), cx = x + 6 * Math.sin(c * 9), yy = lerp(ky - 120, ky, e);
    ctx.save(); ctx.globalAlpha *= 1 - span(c, .85, 1); ctx.fillStyle = '#e2b862'; ctx.beginPath(); ctx.ellipse(cx, yy, 15 * Math.abs(Math.cos(c * 12)) + 3, 15, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a8661a'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// seesaw(ctx, x, y, w, tilt, t, o): a plank on a fulcrum standing on the ground line y; tilt (rad, + = right end down). o.left(ctx) /
//   o.right(ctx) draw the loads in the plank's frame (origin on the plank's top at each end, upright = -y). o { a, u (rises in) }
export function seesaw(ctx, x, y, w, tilt, t, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1); if (a <= 0 || u <= 0) return null; const e = expoOut(u), py = y - 92;
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 3); ctx.translate(0, (1 - e) * 80);
  ctx.fillStyle = '#22306a'; ctx.beginPath(); ctx.moveTo(x - 64, y); ctx.lineTo(x + 64, y); ctx.lineTo(x + 10, py + 6); ctx.lineTo(x - 10, py + 6); ctx.closePath(); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.arc(x, py, 9, 0, TAU); ctx.fill();
  ctx.save(); ctx.translate(x, py); ctx.rotate(tilt);
  ctx.fillStyle = lin(ctx, 0, -10, 0, 12, [[0, '#4a5f96'], [1, '#2a3a74']]); ctx.beginPath(); ctx.roundRect(-w / 2, -10, w, 20, 8); ctx.fill(); ctx.fillStyle = rgba(STEEL.lit, .5); ctx.fillRect(-w / 2 + 6, -10, w - 12, 2);
  for (const [sd, f] of [[-1, o.left], [1, o.right]]) if (f) { ctx.save(); ctx.translate(sd * (w / 2 - 110), -10); f(ctx); ctx.restore(); }
  ctx.restore(); ctx.restore();
  const end = (sd) => [x + Math.cos(tilt) * sd * (w / 2 - 110) + Math.sin(tilt) * 10, py + Math.sin(tilt) * sd * (w / 2 - 110) - Math.cos(tilt) * 10 + (1 - e) * 80];
  return { L: end(-1), R: end(1) };
}
// miniTable(ctx, s, t, o): the Sunday table in small (origin = the middle of its feet line): a cloth, two chairs, a jug of flowers, bread
export function miniTable(ctx, s, t, o = {}) {
  ctx.save(); ctx.scale(s, s);
  ctx.fillStyle = '#1c2456'; for (const cx of [-118, 118]) { ctx.fillRect(cx - 4, -110, 8, 110); ctx.fillRect(cx - (cx < 0 ? 4 : 30), -58, 34, 8); }
  ctx.fillStyle = '#2a2347'; ctx.fillRect(-80, -64, 10, 64); ctx.fillRect(70, -64, 10, 64);
  ctx.fillStyle = mixHex('#e6d6b0', '#7a6c80', .25); ctx.beginPath(); ctx.moveTo(-96, -70); ctx.lineTo(96, -70); ctx.lineTo(104, -44); ctx.lineTo(-104, -44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#fff1c8', .35); ctx.fillRect(-96, -70, 192, 3);
  ctx.fillStyle = '#3d5aa8'; ctx.beginPath(); ctx.moveTo(-14, -70); ctx.lineTo(14, -70); ctx.lineTo(19, -104); ctx.lineTo(-19, -104); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) { const q = -2.0 + i * .26 + Math.sin(t * .7 + i) * .03, fx = Math.cos(q) * 34, fy = -104 + Math.sin(q) * 34; ctx.fillStyle = i % 2 ? '#f2b632' : '#ffd27a'; ctx.beginPath(); ctx.arc(fx, fy, 7, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#d39a52'; ctx.beginPath(); ctx.ellipse(54, -76, 26, 11, 0, Math.PI, 0); ctx.fill();
  ctx.restore();
}
// cushion(ctx, s, t, o): a big soft cushion (comfort), puffy, a button in the middle, the cyan glow of an answer on it. origin = bottom middle
export function cushion(ctx, s, t, o = {}) {
  ctx.save(); ctx.scale(s, s); const br = 1 + .015 * Math.sin(t * 1.2);
  ctx.fillStyle = rgba(P.night0, .35); ctx.beginPath(); ctx.ellipse(0, -4, 120, 12, 0, 0, TAU); ctx.fill();
  const p = new Path2D(); p.moveTo(-120, -14); p.bezierCurveTo(-136, -60 * br, -110, -104 * br, -60, -100 * br); p.bezierCurveTo(-20, -112 * br, 20, -112 * br, 60, -100 * br); p.bezierCurveTo(110, -104 * br, 136, -60 * br, 120, -14); p.bezierCurveTo(60, -2, -60, -2, -120, -14); p.closePath();
  ctx.fillStyle = lin(ctx, 0, -110, 0, 0, [[0, '#8a86d0'], [.6, '#5a58a8'], [1, '#3a3a80']]); ctx.fill(p);
  ctx.strokeStyle = rgba('#c9c6ff', .45); ctx.lineWidth = 3; ctx.stroke(p);
  ctx.fillStyle = '#3a3a80'; ctx.beginPath(); ctx.arc(0, -58, 7, 0, TAU); ctx.fill();
  ctx.strokeStyle = rgba('#2a2a66', .6); ctx.lineWidth = 2; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -58); ctx.quadraticCurveTo(sd * 40, -70, sd * 90, -88); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -58); ctx.quadraticCurveTo(sd * 40, -40, sd * 96, -26); ctx.stroke(); }
  if ((o.glow ?? 1) > 0) halo(ctx, 0, -60, 160, .28 * (o.glow ?? 1), CYAN.body, CYAN.core);
  ctx.restore();
}

// ======================================================================= 11.13 → 12.01 THE QUESTION GETS LOUDER (the seam c08 → c09: both draw it)
// louderQ(ctx, t, t0, o): the golden "?" at (960, 430) with sound rings that grow from t0 on (louder and louder). o { a, u (the bubble), rings 0..1 }
export const LQ = [960, 430, 96];
export function louderQ(ctx, t, t0, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const [x, y, r] = LQ, ru = clamp(o.rings ?? span(t, t0 + .3, t0 + 1.2)), loud = span(t, t0 + .3, t0 + 2.8);
  ctx.save(); ctx.globalAlpha *= a;
  if (ru > 0) for (let i = 0; i < 6; i++) { const ph = (Math.max(0, t - t0) * .55 + i / 6) % 1, rr = r * (1.3 + ph * (1.9 + 1.1 * loud));
    ctx.strokeStyle = rgba(GOLD.lit, ru * (.18 + .5 * loud) * Math.sin(Math.PI * ph) ** 1.5); ctx.lineWidth = 3 + 3 * loud * (1 - ph); ctx.beginPath(); ctx.ellipse(x, y, rr * 1.18, rr, 0, 0, TAU); ctx.stroke(); }
  if (!o.noQ) bubble(ctx, x, y, r * (1 + .05 * loud * Math.sin(t * 6)), t, { u: o.u ?? 1, col: 'gold', text: '?', glow: 1 + .4 * loud, seed: 13, tail: 2.3 });
  ctx.restore();
}
export const LGROUND = { glow: [960, 430, 900, .28], stars: 24, seed: 113, col: '#4a3a6a' };
// louderScene(ctx, t, Tm, R): the whole frame of 11.13 → 12.01 (ground, the "?" with its rings, the caption). c08 ends on it, c09 starts on it.
export function louderScene(ctx, t, Tm, R, o = {}) {
  const t13 = R['11.13'], t12 = R['12.01'], tLo = Tm.G('getting louder');
  K.ground(ctx, t, LGROUND);
  louderQ(ctx, t, t13, { u: span(t, t13 + .15, t13 + .75), a: o.qa ?? 1 });
  caps(ctx, 'THE QUESTION IS GETTING LOUDER', 960, 846, span(t, tLo - .45, tLo + .05) * (1 - span(t, t12 + .3, t12 + .7)), { size: 30, col: GOLD.lit, align: 'center', spacing: .24 });
}

// ======================================================================= hands, books, candles
// sleeveHand(ctx, x0, y0, x1, y1, t, o): YOUR arm (the yellow coat sleeve) reaching in from (x0, y0) (off screen) to the wrist (x1, y1), an
//   open, slightly cupped hand beyond the wrist. o { u 0..1 (reaches in), a }
export function sleeveHand(ctx, x0, y0, x1, y1, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const e = expoOut(u), wx = lerp(x0, x1, e), wy = lerp(y0, y1, e), ang = Math.atan2(wy - y0, wx - x0), L = Math.hypot(wx - x0, wy - y0);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x0, y0); ctx.rotate(ang);
  ctx.fillStyle = lin(ctx, 0, -50, 0, 50, [[0, mixHex(P.coat, '#fff1c8', .25)], [.5, P.coat], [1, '#b98a2a']]);
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.quadraticCurveTo(L * .5, -40, L, -34); ctx.lineTo(L, 34); ctx.quadraticCurveTo(L * .5, 46, 0, 56); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mixHex(P.coat, '#8a5a1a', .35); ctx.beginPath(); ctx.roundRect(L - 18, -36, 22, 72, 8); ctx.fill();
  const skin = mixHex('#8a5a3a', '#d8a070', .35);
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(L + 34, 4, 40, 27, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = mixHex(skin, '#5a3a2a', .25); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(L + 66 + i * 2, -14 + i * 11, 15, 7, -.5 + i * .12, 0, TAU); ctx.fill(); }
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(L + 30, -28, 18, 9, -.9, 0, TAU); ctx.fill();
  ctx.restore();
  return [wx + Math.cos(ang) * 40, wy + Math.sin(ang) * 40];
}
// candle(ctx, x, y, h, t, o): a plain candle standing on y (x = centre): cream body, a gold flame that breathes. o { a, flame 0..1, flicker }
export function candle(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = h * .2, fl = clamp(o.flame ?? 1), fk = o.flicker ?? 0;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(x + 8, y, w * 1.4, w * .3, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#c9bc96'], [.45, '#fbf5e4'], [1, '#d8cba6']]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, [6, 6, 2, 2]); ctx.fill();
  ctx.fillStyle = rgba('#fff6d6', .6); ctx.beginPath(); ctx.ellipse(x, y - h, w / 2, w * .14, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x, y - h - 10); ctx.stroke();
  if (fl > 0) { const fh = h * .26 * (1 + .06 * Math.sin(t * 7.3) + fk * .25 * Math.sin(t * 23)) * fl, sw = Math.sin(t * 2.1) * 3 + fk * 4 * Math.sin(t * 17), fy = y - h - 8;
    halo(ctx, x, fy - fh * .5, h * 1.3, .55 * fl * (1 - .35 * fk * (.5 + .5 * Math.sin(t * 19))), '#ffcf7a', '#fff6d6');
    ctx.fillStyle = rad(ctx, x, fy - fh * .3, fh, [[0, '#fffbe6'], [.4, '#ffe59a'], [1, '#f2a632']]); ctx.beginPath(); ctx.moveTo(x - fh * .2, fy); ctx.quadraticCurveTo(x - fh * .26, fy - fh * .5, x + sw, fy - fh); ctx.quadraticCurveTo(x + fh * .26, fy - fh * .5, x + fh * .2, fy); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
// oldBook(ctx, x, y, w, h, t, o): an old book lying open or closed (x = the spine when open, y = centre). open 0..1: the cover (hinged at the
//   spine) turns from lying over the right page to the left (where its inside becomes the left page). The closed book's centre is x + w / 4;
//   the caller shifts it. A gold ribbon: hangs out at the bottom when closed, lies across the right page when open. o { open, a }
export function oldBook(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const op = clamp(o.open ?? 0), th = op * Math.PI, pw = w / 2, top = y - h / 2;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x + pw * .5 * (1 - op) + 10, y + h / 2 + 12, pw * (1 + op), 18, 0, 0, TAU); ctx.fill();
  const leather = (x0, x1) => { ctx.fillStyle = lin(ctx, 0, top, 0, top + h, [[0, '#6a4430'], [1, '#3e2618']]); ctx.beginPath(); ctx.roundRect(Math.min(x0, x1), top - 6, Math.abs(x1 - x0) + 8, h + 12, 8); ctx.fill(); };
  // the back cover under everything (wider once open), then the page block
  const cx1 = x + pw * Math.cos(th), shade = Math.abs(Math.cos(th));   // the cover's free edge (right of the spine until op .5, then left)
  leather(Math.min(x, cx1) - 6, x + pw + 4);
  const page = (x0, x1, sd) => { ctx.fillStyle = sd < 0 ? '#efe6cf' : '#fbf5e4'; ctx.beginPath(); ctx.moveTo(x, top + 4); ctx.quadraticCurveTo(lerp(x, x1, .5), top - 6, x1, top); ctx.lineTo(x1, top + h); ctx.quadraticCurveTo(lerp(x, x1, .5), top + h - 8, x, top + h + 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba('#1b2a66', .3); for (let i = 0; i < 9; i++) { const ly = top + h * .14 + i * h * .085, lx0 = sd < 0 ? x1 + pw * .1 : x + pw * .1; ctx.fillRect(lx0, ly, pw * (i % 4 === 3 ? .5 : .78), 3); } };
  ctx.fillStyle = '#d8cba6'; for (let i = 0; i < 4; i++) ctx.fillRect(x + 4, top + h + 1 + i * 2.5 * (1 - op), pw - 4, 1.6);   // page edges (closed)
  page(x, x + pw, 1);
  if (op >= 1) page(x, x - pw, -1);
  ctx.fillStyle = rgba('#8a6a3a', .6 * op); ctx.fillRect(x - 1.5, top + 4, 3, h - 4);
  // the ribbon: across the right page (the cover hides it while it lies there), the tail below the book shortens as it opens (no switch)
  const rb = x + pw * .32 + Math.sin(t * 1.1) * 2, sw = Math.sin(t * 1.3) * 4 * (1 - op), tl = lerp(74, 30, op);
  ctx.fillStyle = GOLD.base; ctx.fillRect(rb - 7, top - 2, 14, h + 3);
  ctx.beginPath(); ctx.moveTo(rb - 7, top + h); ctx.lineTo(rb + 7, top + h); ctx.lineTo(rb + 7 + sw, top + h + tl); ctx.lineTo(rb + sw, top + h + tl - 10); ctx.lineTo(rb - 7 + sw, top + h + tl); ctx.closePath(); ctx.fill();
  // the turning cover: the outside (leather, gold lines) while it lies right, its inside (paper) once past the spine
  if (op < 1) {
    if (th < Math.PI / 2) { ctx.fillStyle = lin(ctx, 0, top, 0, top + h, [[0, mixHex('#7a5034', '#4a2e1c', 1 - shade)], [1, '#432a1a']]); ctx.beginPath(); ctx.roundRect(x - 2, top - 8, cx1 - x + 8, h + 16, 8); ctx.fill();
      if (shade > .2) { ctx.save(); ctx.globalAlpha *= shade; ctx.strokeStyle = rgba(GOLD.lit, .75); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x + 22 * shade, top + 18, (cx1 - x) - 40 * shade, h - 36, 6); ctx.stroke();
        ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(x + 32 * shade, top + 28, (cx1 - x) - 60 * shade, h - 56, 4); ctx.stroke();
        for (const [qx, qy] of [[x + 32 * shade, top + 28], [cx1 - 28 * shade, top + 28], [x + 32 * shade, top + h - 28], [cx1 - 28 * shade, top + h - 28]]) { ctx.fillStyle = GOLD.lit; ctx.fillRect(qx - 5, qy - 5, 10, 10); } ctx.restore(); }
      ctx.fillStyle = rgba('#2a1a10', .6); ctx.fillRect(x - 2, top - 8, 10, h + 16); }
    else { ctx.save(); ctx.translate(x, 0); ctx.scale(Math.max(.001, -Math.cos(th)), 1); ctx.translate(-x, 0); page(x, x - pw, -1);
      ctx.fillStyle = rgba('#2a1a10', .5 * (1 - shade)); ctx.fillRect(x - pw, top - 8, pw, h + 16); ctx.restore(); } }
  ctx.restore();
}

// ======================================================================= c10 · THE HILL AGAIN (14.05-END), one take
// The hill of thumbnail A (K.hill / K.crestY), extended so a wide camera never finds its edges: a left flank (the hill becomes a dome with
//   its top near x 100), ground far below the frame, the town drawn three times side by side. Planes like K.hillScene: sky d .12, town d .45,
//   hill d 1 (the caller draws the people and the lights on the hill plane with view(ctx, cam, 1, …)).
const FLANK = [[-200, 775], [-520, 786], [-950, 905], [-1800, 1320]];
const cub = (p, m) => [(1 - m) ** 3 * p[0][0] + 3 * (1 - m) ** 2 * m * p[1][0] + 3 * (1 - m) * m * m * p[2][0] + m ** 3 * p[3][0], (1 - m) ** 3 * p[0][1] + 3 * (1 - m) ** 2 * m * p[1][1] + 3 * (1 - m) * m * m * p[2][1] + m ** 3 * p[3][1]];
export function crest2050(x) {
  if (x >= -200 && x <= 1450) return K.crestY(x);
  if (x > 1450) return 1200 + (x - 1450) * .24;
  let lo = 0, hi = 1; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; if (cub(FLANK, m)[0] > x) lo = m; else hi = m; } return cub(FLANK, (lo + hi) / 2)[1];
}
function hillPath2050() {
  const p = new Path2D(); p.moveTo(-3200, 2000); p.lineTo(FLANK[3][0], FLANK[3][1]); p.bezierCurveTo(FLANK[2][0], FLANK[2][1], FLANK[1][0], FLANK[1][1], FLANK[0][0], FLANK[0][1]);
  const y0 = 765; p.bezierCurveTo(200, y0 - 30, 520, y0 + 10, 760, y0 + 120); p.bezierCurveTo(980, y0 + 230, 1200, y0 + 380, 1450, H + 120); p.lineTo(3400, 1200 + 1950 * .24); p.lineTo(3400, 4000); p.lineTo(-3200, 4000); p.closePath(); return p;
}
const HP = hillPath2050();
// the sky of 14.05-END (plane d .12): SKY101 sorted by brightness. At stars .5 only the 110 brightest shine (the "about 100" of 9.05's star
//   counter); towards 1 all 2300 arrive (THE STARS ARE BACK): faint ones last, low ones last (the town's glow leaves the horizon last), each
//   with a small flare as it arrives. Covers the plane window every camera of the take sees (x -160..2080, y -170..770).
const SKY101 = (() => {
  const r = prng(2150), out = [];
  for (let i = 0; i < 2300; i++) out.push({ x: -160 + r() * 2240, y: -170 + r() * 940, b: Math.pow(r(), 2.6), ph: r() * TAU, f: .5 + r() * 1.6, j: r(), c: r() });
  out.sort((p, q) => q.b - p.b); const N0 = 110, L = Math.log(out.length / N0);
  out.forEach((s, i) => { s.arr = i < N0 ? -1 : .6 * Math.log(i / N0) / L + .18 * clamp((s.y + 170) / 940) + .08 * s.j; }); return out;
})();
export function skyStars101(ctx, t, sv) {
  const p = clamp((sv - .5) / .5);
  for (const s of SKY101) {
    const k = s.arr < 0 ? 1 : clamp((p - s.arr) / .14); if (k <= 0) continue;
    const fl = k < 1 ? Math.sin(Math.PI * k) : 0, tw = .78 + .22 * Math.sin(t * s.f + s.ph), r = .6 + 2 * s.b;
    const col = s.c < .1 ? '#ffe9c4' : s.c < .3 ? '#cfe0ff' : '#eef2ff';
    ctx.fillStyle = rgba(col, clamp((.28 + .72 * s.b) * k * tw * (1 + .9 * fl))); ctx.beginPath(); ctx.arc(s.x, s.y, r * (1 + .5 * fl), 0, TAU); ctx.fill();
    if (s.b > .7 || (fl > .2 && s.b > .3)) halo(ctx, s.x, s.y, r * (7 + 6 * fl), .22 * k * Math.max(s.b, fl * .8), '#cfe0ff', '#ffffff');
  }
}
// milky101(ctx, t, u, rise): the Milky Way of the hill, rising from the horizon (lower left) up across the sky: soft glows along its axis, a
//   dense cloud of tiny stars, a dark dust lane, a warm core. u 0..1 strength, rise 0..1 how far up it has risen. Sky plane (d .12).
const MW = { c: [1190, 342], ang: -.52, len: 1350 };
const MWB = (() => { const r = prng(2161); return Array.from({ length: 31 }, () => .55 + .9 * r()); })();
const MWK = (() => { const r = prng(2162), out = []; for (let i = 0; i < 12; i++) out.push([lerp(-MW.len * .9, MW.len * .8, r()), (r() - .5) * 130, 50 + r() * 70, .05 + .05 * r()]); return out; })();
const MWS = (() => { const r = prng(2160), out = []; for (let i = 0; i < 1500; i++) { const g = (r() + r() + r() - 1.5) / 1.5; out.push([lerp(-MW.len, MW.len, r()), g * 175, .45 + r() * .6, r() * TAU, r()]); } return out; })();
export function milky101(ctx, t, u, rise) {
  if (u <= 0) return; const front = lerp(-MW.len - 300, MW.len + 300, clamp(rise)), vis = (s) => clamp((front - s) / 320);
  ctx.save(); ctx.translate(MW.c[0], MW.c[1]); ctx.rotate(MW.ang);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i <= 30; i++) { const s = lerp(-MW.len, MW.len, i / 30), k = vis(s) * u * (.5 + .5 * Math.cos(s / MW.len * Math.PI * .5)) * MWB[i]; if (k <= 0) continue;
    const w = 200 + 150 * Math.sin(i * 1.7) ** 2; ctx.save(); ctx.translate(s, 30 * Math.sin(i * .9) + 12 * Math.sin(i * 2.3)); ctx.scale(1, .5);
    ctx.fillStyle = rad(ctx, 0, 0, w * 1.6, [[0, rgba('#c9d3ff', .07 * k)], [.45, rgba('#8fa2e8', .035 * k)], [1, rgba('#5a6fc8', 0)]]); ctx.beginPath(); ctx.arc(0, 0, w * 1.6, 0, TAU); ctx.fill(); ctx.restore(); }
  for (let i = 0; i < 7; i++) { const s = lerp(-420, 320, i / 6), k = vis(s) * u; if (k <= 0) continue; ctx.save(); ctx.translate(s, -10); ctx.scale(1, .55);
    ctx.fillStyle = rad(ctx, 0, 0, 220, [[0, rgba('#ffe8c8', .055 * k)], [1, rgba('#ffe8c8', 0)]]); ctx.beginPath(); ctx.arc(0, 0, 220, 0, TAU); ctx.fill(); ctx.restore(); }
  for (const [s, n, r0, al] of MWK) { const k = vis(s) * u; if (k <= 0) continue; ctx.save(); ctx.translate(s, n); ctx.scale(1, .7);   // bright star clouds (knots)
    ctx.fillStyle = rad(ctx, 0, 0, r0, [[0, rgba('#dfe5ff', al * k)], [.5, rgba('#aab8f0', al * .4 * k)], [1, rgba('#8fa2e8', 0)]]); ctx.beginPath(); ctx.arc(0, 0, r0, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore();
  for (const [s, n, b, ph, j] of MWS) { const k = vis(s) * u; if (k <= 0) continue; ctx.fillStyle = rgba(j < .15 ? '#ffe9c4' : '#e8ecff', (.2 + .4 * b) * k * (.8 + .2 * Math.sin(t * (.7 + j) + ph)));
    ctx.beginPath(); ctx.arc(s, n, .55 + .55 * b, 0, TAU); ctx.fill(); }
  // the dark rift: soft, wide, faint strokes along one side of the axis, only where the band has risen
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [w, al] of [[72, .04], [50, .05], [32, .06], [18, .05]]) { ctx.strokeStyle = rgba('#070c26', al * u); ctx.lineWidth = w; ctx.beginPath(); let on = false;
    for (let s = -MW.len * .8; s <= Math.min(front - 200, MW.len * .75); s += 24) { const y = -18 + 14 * Math.sin(s / 260) + 6 * Math.sin(s / 97 + 1); on ? ctx.lineTo(s, y) : ctx.moveTo(s, y); on = true; } if (on) ctx.stroke(); }
  ctx.restore();
}
// hillWorld(ctx, t, o): o { cam, stars 0..1 (.5 = the sky of a lit town … 1 = the stars are back), milky 0..1, rise 0..1, dim 0..1 (the town
//   dims), lit, rim 0..1 }
export function hillWorld(ctx, t, o = {}) {
  const c = o.cam || {}, dim = clamp(o.dim ?? 0), sv = clamp(o.stars ?? .5);
  K.view(ctx, c, .12, () => {
    K.sky(ctx, t, { stars: 0, milky: 0, hor: 760, glow: .35 * (1 - dim) + .06 });
    milky101(ctx, t, o.milky ?? 0, o.rise ?? o.milky ?? 0);
    skyStars101(ctx, t, sv);
  });
  K.view(ctx, c, .45, () => { for (const [dx, seed] of [[-(W + 230), 12], [0, 11], [W + 230, 13]]) { ctx.save(); ctx.translate(dx, 0); K.town(ctx, t, { y: 760, lit: o.lit ?? 1, dim, seed, valley: dx === 0 ? 1150 : 960 }); ctx.restore(); } });
  K.view(ctx, c, 1, () => {
    const rim = o.rim ?? .8;
    ctx.fillStyle = lin(ctx, 0, 725, 0, H, [[0, '#0e1638'], [.4, '#0a1030'], [1, '#060a22']]); ctx.fill(HP);
    ctx.strokeStyle = rgba(P.halo0, .35 * rim); ctx.lineWidth = 2.2; ctx.beginPath(); for (let x = -1800; x <= 2600; x += 12) { const y = crest2050(x); x === -1800 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    const r = prng(5); ctx.strokeStyle = rgba(P.halo0, .55 * rim); ctx.lineWidth = 1.6;
    for (let i = 0; i < 190; i++) { const x = lerp(-1700, 2500, r()), yy = crest2050(x), hh = 8 + r() * 14, sw = Math.sin(t * 1.4 + i) * 2;
      ctx.beginPath(); ctx.moveTo(x, yy + 2); ctx.quadraticCurveTo(x + 2, yy - hh * .5, x + 4 + sw, yy - hh); ctx.stroke(); }
  });
}
// girlWalk(ctx, x, y, h, t, o): your granddaughter WALKING (side view): K.girl()'s long hair over du()'s walk pose. o { dir, walk (phase), look, a }
export function girlWalk(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return {}; const dir = o.dir ?? 1, look = o.look ?? .05;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(dir, 1);
  const hx = -.03, hy = -.885 - .008 * look, wv = Math.sin(t * 1.3 + x * .01) * .012, HAIR = '#2e2148';
  ctx.fillStyle = HAIR; ctx.beginPath(); ctx.moveTo(h * (hx - .07), h * (hy - .02)); ctx.quadraticCurveTo(h * (hx - .13), h * (hy + .14), h * (hx - .11 + wv), h * (hy + .27));
  ctx.lineTo(h * (hx - .03 + wv), h * (hy + .27)); ctx.quadraticCurveTo(h * (hx + .0), h * (hy + .12), h * (hx + .04), h * (hy - .04)); ctx.closePath(); ctx.fill();
  ctx.restore();
  const hands = K.du(ctx, x, y, h, { pose: 'walk', walk: o.walk ?? 0, look, light: 1, back: .35, hood: false, dir });
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(dir, 1);
  ctx.fillStyle = HAIR; ctx.beginPath(); ctx.ellipse(h * (hx + .012), h * (hy - .014), h * .078, h * .08, 0, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
  ctx.beginPath(); ctx.moveTo(h * (hx - .06), h * (hy - .03)); ctx.quadraticCurveTo(h * (hx - .09 + wv), h * (hy + .1), h * (hx - .08 + wv * 1.5), h * (hy + .2)); ctx.lineTo(h * (hx - .04 + wv), h * (hy + .19)); ctx.quadraticCurveTo(h * (hx - .05), h * (hy + .08), h * (hx - .03), h * (hy + .01)); ctx.closePath(); ctx.fill();
  ctx.restore();
  return hands;
}
// warmLight(ctx, x, y, r, t, o): the small warm light between you two (14.08: your faith's answer; 14.09: it softens and flickers). Its light
//   falls on both coats and the grass (a wide soft spill). o { a, flicker 0..1, pulse 0..1 (a warm swell) }
export function warmLight(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const f = clamp(o.flicker ?? 0), n = 1 - f * (.35 + .25 * Math.sin(t * 13.1) * Math.sin(t * 7.3 + 1) + .15 * Math.sin(t * 23.7)), sw = 1 + .3 * clamp(o.pulse ?? 0);
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y + r * 4, r * 26 * sw * (1 - .2 * f), .3 * n * sw, QG.glow, QG.hot);                    // its light on both coats and the grass
  halo(ctx, x, y, r * 13 * sw * (1 - .25 * f), .5 * n, QG.glow, QG.hot); halo(ctx, x, y, r * 5, .9 * n, QG.glow, QG.core); halo(ctx, x, y, r * 2.2, .9 * n, '#ffd98a', '#fffbe6');
  ctx.fillStyle = rgba('#fff4d0', .97 * n); ctx.beginPath(); ctx.arc(x, y, r * (1 - .2 * f), 0, TAU); ctx.fill(); ctx.restore();
}
// seatedBack101(ctx, x, y, h, t, o): K.seatedBack (same cape, hood, folds, rim) with a head that can look UP: o.up 0..1 = the head tips
//   back (it sinks a little and its back foreshortens), the long hair falls shorter down the back, starlight catches the crown. Other options
//   as K.seatedBack (look, turn, rim, lean, hair, wind, a).
export function seatedBack101(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  const up = clamp(o.up ?? 0), look = o.look ?? .3, tn = o.turn ?? 0, rim = o.rim ?? .8, lean = o.lean ?? 0, wv = (o.wind ?? 1) * Math.sin(t * 1.1 + x * .013) * .01;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(lean); ctx.scale(h, h);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(0, 0, .42, .05, 0, 0, 7); ctx.fill();
  const cape = new Path2D();
  cape.moveTo(-.1, -.7); cape.bezierCurveTo(-.2, -.7, -.27, -.66, -.3, -.56); cape.bezierCurveTo(-.33, -.42, -.34, -.24, -.37, -.12); cape.bezierCurveTo(-.39, -.06, -.41, -.02, -.42, -.005);
  cape.quadraticCurveTo(0, .03, .42, -.005); cape.bezierCurveTo(.41, -.02, .39, -.06, .37, -.12); cape.bezierCurveTo(.34, -.24, .33, -.42, .3, -.56); cape.bezierCurveTo(.27, -.66, .2, -.7, .1, -.7); cape.quadraticCurveTo(0, -.72, -.1, -.7); cape.closePath();
  ctx.fillStyle = lin(ctx, -.4, 0, .4, 0, [[0, mixHex(P.coat, P.shade0, .55)], [.45, P.coat], [.8, mixHex(P.coat, P.core1, .35)], [1, mixHex(P.coat, P.core1, .55)]]); ctx.fill(cape);
  ctx.save(); ctx.clip(cape);
  ctx.fillStyle = rgba(mixHex(P.coat, P.night1, .5), .35); ctx.beginPath(); ctx.moveTo(-.05, -.66); ctx.quadraticCurveTo(-.09, -.3, -.16, .02); ctx.lineTo(-.1, .02); ctx.quadraticCurveTo(-.05, -.3, -.03, -.66); ctx.fill();
  ctx.fillStyle = rgba(mixHex(P.coat, P.night1, .5), .25); ctx.beginPath(); ctx.moveTo(.08, -.62); ctx.quadraticCurveTo(.12, -.3, .2, .02); ctx.lineTo(.26, .02); ctx.quadraticCurveTo(.15, -.3, .1, -.62); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -.75, 0, -.5, [[0, rgba(P.core1, .35)], [1, rgba(P.core1, 0)]]); ctx.fillRect(-.5, -.8, 1, .35);
  ctx.restore();
  if (rim > 0) { ctx.save(); ctx.strokeStyle = rgba(P.core1, .55 * rim); ctx.lineWidth = .012; ctx.stroke(cape); ctx.restore(); }
  ctx.fillStyle = mixHex(P.coat, P.shade0, .35); ctx.beginPath(); ctx.ellipse(0, -.665, .2, .07, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba(P.core1, .25); ctx.beginPath(); ctx.ellipse(.03, -.69, .14, .03, 0, 0, 7); ctx.fill();
  const hx = tn * .035, hy = -.83 + look * .012 + .03 * up, ry = .135 - look * .012 - .026 * up, HAIR = o.hair === 'long' ? '#2e2148' : '#1f1a44';
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(tn * .18);
  ctx.fillStyle = HAIR; ctx.beginPath(); ctx.ellipse(0, 0, .12, ry, 0, 0, 7); ctx.fill();
  if (o.hair === 'long') { const hl = .3 - .07 * up; ctx.beginPath(); ctx.moveTo(-.12, -.01); ctx.quadraticCurveTo(-.15 + wv, .14, -.15 + wv * 2, hl); ctx.quadraticCurveTo(0, hl + .04, .15 + wv * 2, hl); ctx.quadraticCurveTo(.15 + wv, .14, .12, -.01); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = rgba('#5a5a9a', .55 * (1 - .5 * up)); ctx.beginPath(); ctx.ellipse(.04 - tn * .02, -.045 - .025 * up, .04, .07 - .025 * up, .2, 0, 7); ctx.fill();   // light on the hair
  if (up > 0) { ctx.strokeStyle = rgba('#dfe6ff', .6 * up); ctx.lineWidth = .016; ctx.beginPath(); ctx.ellipse(0, 0, .12, ry, 0, -2.65, -.5); ctx.stroke(); }   // starlight on the crown
  if (rim > 0) { ctx.strokeStyle = rgba(P.halo0, .5 * rim); ctx.lineWidth = .012; ctx.beginPath(); ctx.ellipse(0, 0, .12, ry, 0, -2.4, -.7); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}

// library101(ctx, t, o): the kit's library() (lib/f101_kit.mjs, same options) with ONE prng PER SHELF ROW: when the shelf widens (x1 grows,
//   c04 5.15) a new book at the end of row 0 no longer reshuffles every book of rows 1-3 (it made the shelves flicker frame by frame).
export function library101(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return {}; const x0 = o.x0 ?? 160, x1 = o.x1 ?? 1760, y0 = o.y0 ?? 200, y1 = o.y1 ?? 780, [lx, ly] = o.lamp || K.SPOT.flame, la = o.lampA ?? 1;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#0c1440'; ctx.fillRect(x0 - 30, y0 - 30, x1 - x0 + 60, y1 - y0 + 60);
  const rows = 4, rh = (y1 - y0) / rows, cols = ['#2f4f9a', '#3e5fae', '#24407f', '#8a6a3a', '#a8823e', '#5a4a8a', '#e2b862', '#1e3370', '#c9a45a'];
  for (let j = 0; j < rows; j++) { const r = prng((o.seed ?? 17) * 97 + j * 13 + 1), yb = y0 + (j + 1) * rh - 10; let x = x0 + 6;
    while (x < x1 - 30) { const bw = 14 + r() * 20, bh = rh * (.55 + r() * .35), lean = r() < .07 ? .12 : 0, col = cols[Math.floor(r() * cols.length)];
      ctx.save(); ctx.translate(x, yb); ctx.rotate(lean); ctx.fillStyle = col; ctx.fillRect(0, -bh, bw, bh); ctx.fillStyle = rgba('#fff1cc', .18); ctx.fillRect(2, -bh + 8, bw - 4, 3); ctx.restore(); x += bw + 2 + (r() < .08 ? 30 : 0); }
    ctx.fillStyle = '#1a1438'; ctx.fillRect(x0 - 20, yb, x1 - x0 + 40, 12); }
  // the warm light from the lamp over the shelves
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, lx, ly + 80, 900, [[0, rgba('#ffcf7a', .32 * la)], [.5, rgba('#ffb35c', .1 * la)], [1, rgba('#ffb35c', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
  // the pendant lamp (a round warm globe)
  ctx.strokeStyle = '#0a1030'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, -40); ctx.lineTo(lx, ly - 34); ctx.stroke();
  halo(ctx, lx, ly, 260, .75 * la, '#f2b632', '#fff7dc'); ctx.fillStyle = rad(ctx, lx - 8, ly - 10, 40, [[0, '#ffffff'], [.5, '#ffe7a8'], [1, '#f2b632']]); ctx.beginPath(); ctx.arc(lx, ly, 34, 0, 7); ctx.fill();
  // the reading table
  ctx.fillStyle = '#20183e'; ctx.fillRect(lx - 300, y1 + 10, 600, 26); ctx.fillRect(lx - 280, y1 + 36, 16, 120); ctx.fillRect(lx + 264, y1 + 36, 16, 120);
  ctx.fillStyle = '#efe6cf'; ctx.beginPath(); ctx.moveTo(lx - 80, y1 + 10); ctx.lineTo(lx, y1 + 2); ctx.lineTo(lx + 80, y1 + 10); ctx.lineTo(lx, y1 + 14); ctx.closePath(); ctx.fill();   // an open book
  if ((o.reader ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= o.reader; person(ctx, lx - 190, y1 + 150, 300, { dir: 1, look: -.2, light: 1, back: .4, armR: [1.1, 1.7] }); ctx.restore(); }
  const pt = clamp(o.point ?? 0); if (pt > 0) { const mx = x1 - 210, my = y0 + rh * 1.5, tx = x0 + (x1 - x0) * .62, ty = y0 + rh * 2.6; machine(ctx, mx, my, 30, t, { a: pt }); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const e = expoOut(pt); ctx.strokeStyle = rgba(CYAN.body, .7 * pt); ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(mx - 34, my + 10); ctx.lineTo(lerp(mx - 34, tx, e), lerp(my + 10, ty, e)); ctx.stroke(); ctx.setLineDash([]); halo(ctx, lerp(mx - 34, tx, e), lerp(my + 10, ty, e), 60, .5 * pt, CYAN.body, CYAN.core); ctx.restore(); }
  ctx.restore(); return { lamp: [lx, ly] };
}
