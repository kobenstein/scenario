// Film 118 · station 1 · own drawings (only for scenes/s1.mjs). Everything is a pure function of t, drawn with Canvas 2D over the kit of the film.
// Cameras are MAPPINGS (C.p(x, y), C.z), never ctx.scale, so grain and ink stay sharp from close by.
import * as K from './f118_kit.mjs';
import { canvas, freeze, rgb } from '../../../../bausatz/index.mjs';
const { P, E, seg, lerp, clamp, prng, fill, clipTo, line, poly, blob, circ, rrect, solid, curveOpen, speck, speckR, grad, rgba, mixc, type, textW, drop } = K;

// ---------- plates without their history: K.plate keeps every drawing command with its own copy of the grain (8 MB for one little person), here only the pixels stay ----------
const lean = (x) => { const c = x.canvas, d = x.getImageData(0, 0, c.width, c.height); c.width = c.width + 0; x.putImageData(d, 0, 0); };
export const baked = (key, w, h, paint) => K.plate(key, w, h, (x, W, H) => { paint(x, W, H); lean(x); });
export const bg = (ctx, key, paint, dx = 0, dy = 0) => ctx.drawImage(baked('bg:' + key, 2400, 1360, (x) => { x.translate(240, 140); paint(x); }), -240 + dx, -140 + dy);

// ---------- big discs of light and grain, painted once. Same looks as K.glow, K.speckR and K.stipple; for discs that keep their colour ----------
const pxOf = (ctx) => { const { a, b, c, d } = ctx.getTransform(); return Math.sqrt(Math.abs(a * d - b * c)) || 1; };
const SHELF = new Map(); let shelfPx = 0; const SHELF_PX = 3e7;   // least recently used first, 120 MB at most
const shelf = (key, w, h, draw) => { let e = SHELF.get(key); if (e) { SHELF.delete(key); SHELF.set(key, e); return e; } const [cv, x] = canvas(Math.ceil(w), Math.ceil(h)); draw(x); lean(x); e = freeze(cv); SHELF.set(key, e); shelfPx += cv.width * cv.height; while (shelfPx > SHELF_PX && SHELF.size > 1) { const [k, v] = SHELF.entries().next().value; SHELF.delete(k); shelfPx -= v.width * v.height; } return e; };
const near6 = (c) => '#' + rgb(c).map((v) => Math.min(255, Math.round(v / 6) * 6).toString(16).padStart(2, '0')).join('');   // the grain knows no finer colours
export const quick = { on: false };   // while the camera rushes in, one disc serves for a longer stretch
const step12 = (v, q = quick.on ? 1.7 : 1.12) => q ** Math.ceil(Math.log(v) / Math.log(q) - 1e-6);
// R = radius of the whole disc, sy = squashed by. The sprite is never blown up, unless it would need more than 6 million dots
const discOf = (ctx, x, y, R, sy, key, draw, op, snap) => { const r = R * pxOf(ctx), q = step12(Math.max(.02, sy)), rq = Math.min(step12(r), Math.sqrt(1.5e6 / q)), w = Math.ceil(rq) + 2, h = Math.ceil(rq * q) + 2, im = shelf(`${key}|${rq.toFixed(1)}|${q.toFixed(3)}`, 2 * w, 2 * h, (c) => { c.translate(w, h); draw(c, rq, q); }), k = R / rq, ky = k * sy / q; ctx.save(); if (op) ctx.globalCompositeOperation = op; let D = [x - w * k, y - h * ky, x + w * k, y + h * ky]; if (snap) D = D.map(Math.round); ctx.drawImage(im, D[0], D[1], D[2] - D[0], D[3] - D[1]); ctx.restore(); return D; };
const bigDisc = (ctx, R, sy = 1) => R * pxOf(ctx) >= 560 || (sy <= .7 && R * pxOf(ctx) > 60);
export function stippleS(ctx, x, y, R, col, a = 1, o = {}) { if (a <= 0 || R <= 0) return; if (!bigDisc(ctx, R, o.sy)) return K.stipple(ctx, x, y, R, col, a, o); col = near6(col); ctx.save(); ctx.globalAlpha *= Math.min(1, a * (o.top ?? .6) * 1.35); discOf(ctx, x, y, R, o.sy ?? 1, `st|${col}|${o.pow ?? 1.6}`, (c, r, q) => K.stipple(c, 0, 0, r, col, 1, { pow: o.pow ?? 1.6, top: 1 / 1.35, sy: q })); ctx.restore(); }
export function glowS(ctx, x, y, R, col, a = 1, o = {}) { if (a <= 0 || R <= 0) return; if (!bigDisc(ctx, R, o.sy)) return K.glow(ctx, x, y, R, col, a, o); col = near6(col); ctx.save(); ctx.globalAlpha *= a; discOf(ctx, x, y, R, o.sy ?? 1, `gl|${col}|${o.core ?? ''}|${o.hard ?? .25}|${o.dust ?? 0}`, (c, r, q) => K.glow(c, 0, 0, r, col, 1, { ...o, sy: q, op: 'lighter' }), o.op ?? 'lighter'); ctx.restore(); }
export function speckRS(ctx, x, y, r0, r1, col, a = 1, o = {}) {
  if (a <= 0) return; const R = Math.max(r0, r1); if (!bigDisc(ctx, R, o.sy)) return K.speckR(ctx, x, y, r0, r1, col, a, o); col = near6(col); const st = Math.min(1, ((o.soft ?? .6) + (o.grain ?? .6)) / .95) * Math.min(1.1, (o.top ?? .8) / .75), sy = o.sy ?? 1;
  ctx.save(); ctx.globalAlpha *= Math.min(1, a * st); const f = Math.min(r0, r1) / R, D = discOf(ctx, x, y, R, sy, `sp|${col}|${f.toFixed(3)}|${r0 > r1}`, (c, r, q) => K.speckR(c, 0, 0, r0 > r1 ? r : f * r, r0 > r1 ? f * r : r, col, 1, { soft: .95, grain: 0, top: .75, sy: q }), null, r0 > r1);
  if (r0 > r1) { ctx.fillStyle = col; const F = 4000; ctx.beginPath(); ctx.rect(x - F, y - F, 2 * F, 2 * F); ctx.rect(D[0], D[1], D[2] - D[0], D[3] - D[1]); ctx.fill('evenodd'); } ctx.restore();
}
// a straight fade like K.speck. Its grain is a repeating pattern, and a pattern costs five times as much as a picture: a colour that comes back gets its ramp as one long picture
const LENS = [48, 96, 192, 384, 768, 1400], TALL = 4096, RAMPS = new Map(), ASKED = new Map(); let rampPx = 0;
const rampOf = (col, w) => { const key = col + w; let e = RAMPS.get(key); if (e) { RAMPS.delete(key); RAMPS.set(key, e); return e; } const n = (ASKED.get(key) || 0) + 1; ASKED.set(key, n); if (n < 5) { if (ASKED.size > 4000) ASKED.clear(); return null; }
  const [cv, x] = canvas(w, TALL); K.speck(x, 0, 0, w, 0, col, 1, { soft: .95, grain: 0, top: .75 }); lean(x); e = freeze(cv); RAMPS.set(key, e); rampPx += w * TALL; for (const [k, v] of RAMPS) { if (rampPx <= 5e7 || k === key) break; RAMPS.delete(k); ASKED.delete(k); rampPx -= v.width * TALL; } return e; };
export function speckS(ctx, x0, y0, x1, y1, col, a = 1, o = {}) {
  const al = Math.min(1, a * Math.min(1, ((o.soft ?? .6) + (o.grain ?? .6)) / .95) * Math.min(1.1, (o.top ?? .8) / .75)); if (al <= 0) return; const px = pxOf(ctx), L = Math.hypot(x1 - x0, y1 - y0) || 1, w = LENS.find((c) => c >= L * px * .8) || 1400, im = rampOf(col, w); if (!im) return K.speck(ctx, x0, y0, x1, y1, col, a, o);
  ctx.save(); ctx.globalAlpha *= al; ctx.translate(x0, y0); ctx.rotate(Math.atan2(y1 - y0, x1 - x0)); ctx.scale(1 / px, 1 / px);
  // which rows of the ramp the canvas shows. The picture starts at a full turn of the pattern, so the grain lies as it did
  const { a: A, b: B, c: C, d: D, e: X, f: Y } = ctx.getTransform(), det = A * D - B * C || 1, W = ctx.canvas.width, H = ctx.canvas.height, vs = [[0, 0], [W, 0], [0, H], [W, H]].map(([sx, sy]) => (A * (sy - Y) - B * (sx - X)) / det), lo = Math.floor((Math.min(...vs) - 4) / 1024) * 1024;
  if (Math.max(...vs) + 4 > lo + TALL) { ctx.restore(); return K.speck(ctx, x0, y0, x1, y1, col, a, o); }
  ctx.fillStyle = col; ctx.fillRect(-8000, -8000, 8000 + .6 * al ** 3, 16000); ctx.scale(L * px / w, 1); ctx.drawImage(im, 0, lo); ctx.restore();
}
/** Light or shade that follows a line: n bands on both sides of it, dense at the line, gone after w. Every band is painted once, with the grain that n strokes on top of each other would give */
const BANDS = new Map();
const bandsOf = (col, a, n) => { const key = `${col}|${a}|${n}`; let e = BANDS.get(key); if (!e) { e = []; for (let s = 1; s <= n; s++) { const [cv, x] = canvas(256, 256); x.globalAlpha = a; for (let j = n; j >= s; j--) { x.fillStyle = K.pat(col, (1 - (j - .5) / n) ** 1.15 * K.LV); x.fillRect(0, 0, 256, 256); } e.push(x.createPattern(freeze(cv), 'repeat')); } } else BANDS.delete(key); BANDS.set(key, e); if (BANDS.size > 40) BANDS.delete(BANDS.keys().next().value); return e; };
export function under(ctx, pts, col, w, a = 1, n = 9) {
  if (a <= 0) return; const m = pts.length, ring = Math.hypot(pts[0][0] - pts[m - 1][0], pts[0][1] - pts[m - 1][1]) < .5, N = pts.map((p, i) => { const q = pts[i ? i - 1 : ring ? m - 2 : 0], r = pts[i < m - 1 ? i + 1 : ring ? 1 : i], dx = r[0] - q[0], dy = r[1] - q[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; }), P2 = bandsOf(near6(col), Math.round(a * 40) / 40, n);
  const mt = ctx.getTransform(), { a: A, b: B, c: C, d: D } = mt, k = A * D - B * C || 1; Object.assign(mt, { a: D / k, b: -B / k, c: -C / k, d: A / k, e: 0, f: 0 }); const at = (h) => pts.map((p, i) => [p[0] + N[i][0] * h, p[1] + N[i][1] * h]), go = (L) => L.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  for (let s = n; s >= 1; s--) { const h1 = w * (s / n) ** 1.25, h0 = s > 1 ? w * ((s - 1) / n) ** 1.25 : 0; P2[s - 1].setTransform(mt); ctx.fillStyle = P2[s - 1]; ctx.beginPath(); if (s > 1) { go([...at(-h1), ...at(-h0).reverse()]); ctx.closePath(); go([...at(h0), ...at(h1).reverse()]); } else go([...at(-h1), ...at(h1).reverse()]); ctx.closePath(); ctx.fill(); }
}

/** A layer that stands still for a while. slot = its name, key = everything it depends on. The second time in a row it is painted on a plate, from then on only the plate is drawn */
const HOLD = new Map();
export function hold(ctx, slot, key, draw, m = 40) {
  const { a, b, c, d, e, f } = ctx.getTransform(); if (Math.abs(a - 1) + Math.abs(b) + Math.abs(c) + Math.abs(d - 1) + Math.abs(e) + Math.abs(f) > 1e-6 || ctx.globalAlpha < .999) return draw(ctx);
  const h = HOLD.get(slot); if (!h || h.key !== key) { HOLD.delete(slot); HOLD.set(slot, { key, im: null }); return draw(ctx); }
  if (!h.im) { const [cv, x] = canvas(1920 + 2 * m, 1080 + 2 * m); x.translate(m, m); draw(x); h.im = freeze(cv); } HOLD.delete(slot); HOLD.set(slot, h); let n = 0; for (const [k, v] of [...HOLD].reverse()) if (v.im && ++n > 8) HOLD.delete(k); ctx.drawImage(h.im, -m, -m);
}

/** One picture per slot that stays as long as its key stays: for things that change so slowly that a new painting every few frames is enough */
const STILL = new Map();
export function still(slot, key, w, h, paint) { let s = STILL.get(slot); if (!s || s.key !== key) { const [cv, x] = canvas(Math.ceil(w), Math.ceil(h)); paint(x); lean(x); s = { key, im: freeze(cv) }; STILL.set(slot, s); } return s.im; }

// ---------- camera as a mapping ----------
export const cam = ([cx, cy, z = 1]) => ({ z, cx, cy, p: (x, y) => [(x - cx) * z + 960, (y - cy) * z + 540], X: (x) => (x - cx) * z + 960, Y: (y) => (y - cy) * z + 540, m: (pts) => pts.map((q) => [(q[0] - cx) * z + 960, (q[1] - cy) * z + 540, ...q.slice(2)]) });
// keys = [[time, [cx, cy, z], ease?], …]: rests on a key until the next move starts. Each entry: [t0, dur, state, ease]
export const camPath = (t, first, moves) => { let c = first; for (const [t0, d, to, e] of moves) { if (t <= t0) break; c = K.camMix(c, to, (e || E.sio)(seg(t, t0, t0 + d))); } return c; };

// ---------- your handwriting: capitals of single strokes (units: cap height 1, y down, base line y = 1). Written stroke by stroke, so the pen can ride on it ----------
const L_ = (...p) => ({ p }), C_ = (...p) => ({ p, c: 1 });
const GLY = {
  A: [.66, L_([.02, 1.01], [.34, -.02], [.65, 1.02]), L_([.14, .67], [.55, .63])], B: [.58, L_([.08, 0], [.06, 1]), C_([.05, .03], [.36, .02], [.5, .2], [.38, .42], [.08, .47]), C_([.08, .47], [.42, .5], [.57, .73], [.42, .97], [.04, 1])],
  C: [.62, C_([.6, .17], [.42, .01], [.16, .1], [.03, .48], [.14, .87], [.4, 1.01], [.62, .86])], D: [.64, L_([.08, 0], [.07, 1]), C_([.03, .03], [.38, .05], [.62, .3], [.6, .68], [.36, .95], [.04, 1])],
  E: [.52, L_([.06, 0], [.05, 1]), L_([.05, .02], [.5, -.01]), L_([.06, .48], [.42, .46]), L_([.04, 1], [.53, .98])], F: [.5, L_([.07, 0], [.05, 1.03]), L_([.05, .02], [.5, -.01]), L_([.06, .49], [.4, .47])],
  G: [.68, C_([.62, .18], [.44, .01], [.16, .1], [.03, .48], [.14, .88], [.42, 1.01], [.63, .85], [.64, .58]), L_([.38, .57], [.69, .56])], H: [.62, L_([.07, 0], [.05, 1.02]), L_([.56, -.02], [.55, 1]), L_([.06, .5], [.56, .47])],
  I: [.18, L_([.1, 0], [.08, 1])], J: [.42, C_([.36, 0], [.36, .55], [.3, .92], [.12, 1], [0, .8])], K: [.58, L_([.07, 0], [.05, 1.02]), L_([.54, 0], [.07, .55]), L_([.2, .44], [.58, 1.02])], L: [.48, L_([.07, 0], [.05, .99], [.48, .97])],
  M: [.8, L_([.03, 1.02], [.12, 0], [.4, .72], [.68, -.01], [.77, 1.01])], N: [.64, L_([.05, 1.02], [.07, 0], [.56, 1], [.58, -.02])], O: [.68, C_([.34, 0], [.08, .2], [.04, .6], [.2, .96], [.46, .96], [.65, .6], [.58, .18], [.3, .01])],
  P: [.54, L_([.07, 0], [.05, 1.03]), C_([.05, .03], [.37, .02], [.53, .2], [.42, .46], [.07, .54])], Q: [.7, C_([.34, 0], [.08, .2], [.04, .6], [.2, .96], [.46, .96], [.65, .6], [.58, .18], [.3, .01]), L_([.4, .72], [.7, 1.08])],
  R: [.58, L_([.07, 0], [.05, 1.02]), C_([.05, .03], [.36, .02], [.52, .19], [.4, .44], [.07, .51]), L_([.26, .5], [.58, 1.02])], S: [.52, C_([.49, .14], [.34, 0], [.12, .08], [.07, .28], [.28, .47], [.47, .66], [.44, .9], [.22, 1.02], [.01, .88])],
  T: [.58, L_([0, .02], [.58, -.01]), L_([.3, .01], [.28, 1.02])], U: [.62, C_([.06, -.01], [.05, .6], [.16, .95], [.42, .97], [.56, .62], [.57, -.02])], V: [.62, L_([0, 0], [.31, 1.01], [.62, -.02])], W: [.86, L_([0, 0], [.2, 1], [.43, .28], [.64, 1], [.86, -.02])],
  X: [.6, L_([.02, 0], [.58, 1.01]), L_([.56, -.02], [.02, 1.02])], Y: [.58, L_([0, 0], [.29, .5]), L_([.58, -.02], [.24, 1.03])], Z: [.58, L_([.03, .02], [.55, 0], [.02, 1], [.58, .98])],
  0: [.6, C_([.32, 0], [.09, .22], [.05, .62], [.2, .97], [.42, .95], [.57, .58], [.5, .14], [.28, .01])], 2: [.56, C_([.05, .2], [.2, .01], [.46, .06], [.5, .3], [.3, .64], [.03, .98]), L_([.03, .98], [.56, .97])], 3: [.52, C_([.05, .1], [.3, 0], [.47, .18], [.34, .42], [.16, .47], [.42, .52], [.51, .76], [.3, 1], [.02, .9])],
  '.': [.14, L_([.05, .97], [.08, 1])], "'": [.14, L_([.1, -.02], [.05, .2])], '…': [.6, L_([.05, .97], [.07, 1]), L_([.28, .97], [.3, 1]), L_([.51, .97], [.53, 1])],
};
const HWC = new Map(), GAP = .19, SPACE = .5, LIFT = .34;
function hwLayout(str) {
  let q = HWC.get(str); if (q) return q; const r = prng(str.length * 131 + str.charCodeAt(0) * 7 + 5), S = []; let x = 0;
  for (const ch of str) { if (ch === ' ') { x += SPACE; continue; } const g = GLY[ch]; if (!g) { x += .4; continue; } const dy = (r() - .5) * .07, k = 1 + (r() - .5) * .07, a = (r() - .5) * .05;
    for (const st of g.slice(1)) { const pt = st.p.map(([a0, b0]) => { const px = a0 * k, py = (b0 - 1) * k; return [x + px + (-py) * .09 - py * a + (r() - .5) * .018, 1 + py + px * a + dy + (r() - .5) * .018]; }), d = st.c ? curveOpen(pt, 6) : pt; let l = 0; for (let i = 1; i < d.length; i++) l += Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]); S.push({ d, l }); } x += g[0] * k + GAP; }
  let c = 0; for (const s of S) { s.c0 = c; c += s.l; s.c1 = c; c += LIFT; } q = { w: x - GAP, S, tot: c - LIFT }; HWC.set(str, q); return q;
}
export const hwW = (str, cap) => hwLayout(str).w * cap;
// hw(ctx, str, x, y, cap, u, o): (x, y) = left end of the base line, cap = cap height, u = written so far. o: { col, w (stroke / cap), a, sheen: 0…1 wet ink }. Returns the pen tip [x, y]
export function hw(ctx, str, x, y, cap, u = 1, o = {}) {
  const q = hwLayout(str), at = clamp(u) * q.tot, X = (p) => [x + p[0] * cap, y + (p[1] - 1) * cap], w = (o.w ?? .115) * cap; let tip = X(q.S[0]?.d[0] || [0, 1]);
  if (u > 0) { ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || P.ink; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    for (const s of q.S) { if (at <= s.c0) break; const m = Math.min(s.l, at - s.c0); let l = 0; const a = X(s.d[0]); ctx.moveTo(a[0], a[1]); tip = a; for (let i = 1; i < s.d.length; i++) { const p = s.d[i - 1], n = s.d[i], dl = Math.hypot(n[0] - p[0], n[1] - p[1]); if (l + dl <= m + 1e-6) { const b = X(n); ctx.lineTo(b[0], b[1]); tip = b; l += dl; } else { const k = (m - l) / (dl || 1), b = X([lerp(p[0], n[0], k), lerp(p[1], n[1], k)]); ctx.lineTo(b[0], b[1]); tip = b; break; } } } ctx.stroke();
    if (cap > 60) { ctx.fillStyle = o.col || P.ink; ctx.beginPath(); for (const s of q.S) { if (at < s.c0) break; const a = X(s.d[0]); ctx.moveTo(a[0] + w * .6, a[1]); ctx.arc(a[0], a[1], w * .6, 0, 7); if (at >= s.c1) { const b = X(s.d[s.d.length - 1]); ctx.moveTo(b[0] + w * .58, b[1]); ctx.arc(b[0], b[1], w * .58, 0, 7); } } ctx.fill(); }   // ink pools where the pen rests
    ctx.restore(); }
  return tip;
}
// where the pen is at progress u, smoothed over a short stretch (the hand does not shake with every letter)
export function hwTip(str, x, y, cap, u, soft = .07) { const q = hwLayout(str), one = (v) => { const at = clamp(v) * q.tot; for (let i = 0; i < q.S.length; i++) { const s = q.S[i]; if (at <= s.c1) { if (at < s.c0) { const a = q.S[i - 1].d, b = s.d[0], e = a[a.length - 1], k = (at - q.S[i - 1].c1) / LIFT; return [lerp(e[0], b[0], k), lerp(e[1], b[1], k)]; } let l = at - s.c0; for (let j = 1; j < s.d.length; j++) { const p = s.d[j - 1], n = s.d[j], dl = Math.hypot(n[0] - p[0], n[1] - p[1]); if (l <= dl) { const k = l / (dl || 1); return [lerp(p[0], n[0], k), lerp(p[1], n[1], k)]; } l -= dl; } return s.d[s.d.length - 1]; } } const e = q.S[q.S.length - 1].d; return e[e.length - 1]; };
  let sx = 0, sy = 0, n = 0; for (let i = -4; i <= 4; i++) { const p = one(u + soft * i / 4), k = 5 - Math.abs(i); sx += p[0] * k; sy += p[1] * k; n += k; } return [x + sx / n * cap, y + (sy / n - 1) * cap]; }

// ---------- an image drawn in narrow strips, every strip with its own place: bent paper, flags in the wind, folding pages. f(v) → { a: [x, y], b: [x, y], sh } = the two ends of the cut at v (0…1); sh < 0 darker, > 0 lighter ----------
export function bent(ctx, im, f, n = 20, o = {}) {
  const w = im.width, h = im.height, V = o.vertical; let q = f(0);   // vertical: strips stand upright (flag), a = upper end, b = lower end
  for (let i = 0; i < n; i++) { const r = f((i + 1) / n), s0 = i / n, s1 = (i + 1) / n, ov = o.ov ?? .6; ctx.save();
    if (V) { const sw = w / n, ux = (r.a[0] - q.a[0]) / sw, uy = (r.a[1] - q.a[1]) / sw, vx = (q.b[0] - q.a[0]) / h, vy = (q.b[1] - q.a[1]) / h; ctx.transform(ux, uy, vx, vy, q.a[0], q.a[1]); ctx.drawImage(im, s0 * w, 0, sw, h, 0, 0, sw + ov / Math.max(.2, Math.hypot(ux, uy)), h); if (q.sh) { ctx.globalAlpha *= Math.min(.9, Math.abs(q.sh)); ctx.fillStyle = q.sh < 0 ? (o.dark || '#1a1440') : (o.light || '#fffbe6'); ctx.fillRect(0, 0, sw + ov, h); } }
    else { const sh = h / n, ux = (q.b[0] - q.a[0]) / w, uy = (q.b[1] - q.a[1]) / w, vx = (r.a[0] - q.a[0]) / sh, vy = (r.a[1] - q.a[1]) / sh; ctx.transform(ux, uy, vx, vy, q.a[0], q.a[1]); { const h1 = o.over ? Math.min(h - s0 * h, sh * (1 + o.over)) : sh; ctx.drawImage(im, 0, s0 * h, w, h1, 0, 0, w, h1 + ov / Math.max(.2, Math.hypot(vx, vy))); } if (q.sh) { ctx.globalAlpha *= Math.min(.9, Math.abs(q.sh)); ctx.fillStyle = q.sh < 0 ? (o.dark || '#1a1440') : (o.light || '#fffbe6'); ctx.fillRect(0, 0, w, sh + ov); } }
    ctx.restore(); q = r; }
}

// ---------- the kitchen table from above, wood as lines (sharp at every zoom) ----------
const WOOD = (() => { const r = prng(31), o = []; for (let i = -5; i < 14; i++) { const y0 = -140 + i * 152, g = []; for (let j = 0; j < 11; j++) { const yy = y0 + 6 + r() * 142, a = r() * 6; g.push({ p: Array.from({ length: 49 }, (_, q) => [-900 + q * 80, yy + Math.sin(q * .4 + a) * 4 + Math.sin(q * .15 + a) * 7]), d: r() < .6, w: .8 + r() * 1.7, a: .15 + r() * .2 }); } o.push({ y0, g, k: r(), j: -900 + r() * 3600 }); } return o; })();
export function wood(ctx, C, o = {}) {
  const g = o.col || ['#a56a3c', '#7f4c2d', '#532e1f'], y = (v) => C.Y(v), z = Math.min(2, Math.max(1, C.z ** .5)); ctx.fillStyle = grad(ctx, 0, -40, 0, 1120, g[0], [.55, g[1]], [1, g[2]]); ctx.fillRect(-1920, -1080, 5760, 3240);
  for (const b of WOOD) { const y0 = y(b.y0), y1 = y(b.y0 + 152); if (y1 < -60 || y0 > 1140) continue; ctx.save(); ctx.globalAlpha *= .1; ctx.fillStyle = b.k < .5 ? '#2c1522' : '#f2c078'; ctx.globalAlpha *= Math.abs(b.k - .5) * 2; ctx.fillRect(-1920, y0, 5760, y1 - y0); ctx.restore(); for (const l of b.g) line(ctx, C.m(l.p), l.d ? '#4a271c' : '#d39a5c', l.w * z, { a: l.a }); line(ctx, [[-1920, y0], [3840, y0]], '#2c1720', 3.2 * z, { a: .7 }); line(ctx, [[-1920, y0 + 3 * z], [3840, y0 + 3 * z]], '#e0a868', 1.4 * z, { a: .25 }); const jx = C.X(b.j); line(ctx, [[jx, y0], [jx, y1]], '#2c1720', 2.6 * z, { a: .6 }); }
  if (o.light !== false) { const [lx, ly] = o.at || [860, 420]; const im = baked('woodlight', 4000, 2500, (c) => { c.translate(2000, 1250); speckR(c, 0, 0, 1500, 480, '#26111f', .95, { soft: .5, grain: .5 }); speckR(c, 0, 0, 40, 880, '#ffcf8a', .34, { soft: .42, grain: .5, top: .5 }); }); ctx.drawImage(im, Math.round(clamp(lx, -40, 1960)) - 2000, Math.round(clamp(ly, -130, 1210)) - 1250); }   // painted once at full size, moves with the lamp
}
// a sheet for close views: q = { x, y, w, h } (centre, table coordinates). Everything on it is drawn by o.on(C)
export function sheet(ctx, C, q, o = {}) {
  const [x0, y0] = C.p(q.x - q.w / 2, q.y - q.h / 2), W = q.w * C.z, H = q.h * C.z, sh = rrect(x0, y0, W, H, 1.5), c = o.col || ['#fffbe2', '#f8ecc6', '#dcc595'], S = Math.min(q.w, q.h) * C.z, edge = x0 > -80 || y0 > -80 || x0 + W < 2000 || y0 + H < 1160;
  if (edge) { const lf = o.lift ?? .12; drop(ctx, sh, S * (.012 + lf * .05), S * (.018 + lf * .085), '#2a1420', .55); }
  fill(ctx, sh, grad(ctx, x0, y0, x0 + W, y0 + H, c[0], [.45, c[1]], [1, mixc(c[1], c[2], .62)]));
  clipTo(ctx, sh, () => { ctx.save(); ctx.translate(((x0 % 512) + 512) % 512 - 512, ((y0 % 512) + 512) % 512 - 512); K.fibreFill(ctx, rrect(-600, -600, 4400, 3400, 0)); ctx.restore();
    if (C.z > 1.8) fibres(ctx, C, q, seg(C.z, 1.8, 3.4)); speck(ctx, x0 + W * 1.02, y0 + H * 1.02, x0 + W * .42, y0 + H * .42, c[2], .5, { soft: .4, grain: .42, top: .7 });
    for (const f of o.fold || []) { const y = y0 + H * f; speck(ctx, 0, y, 0, y + 70 * C.z ** .5, c[2], .42, { soft: .55, grain: .5 }); speck(ctx, 0, y, 0, y - 44 * C.z ** .5, '#fffdf0', .7, { soft: .5, grain: .3 }); line(ctx, [[x0, y], [x0 + W, y + .5]], '#b3946a', 1.6 * C.z ** .6, { a: .6 }); line(ctx, [[x0, y - 1.8 * C.z ** .6], [x0 + W, y - 1.8 * C.z ** .6]], '#fffdf2', 1.6 * C.z ** .6, { a: .8 }); }
    for (const f of o.foldV || []) { const x = x0 + W * f; speck(ctx, x, 0, x + 70 * C.z ** .5, 0, c[2], .34, { soft: .55, grain: .5 }); speck(ctx, x, 0, x - 44 * C.z ** .5, 0, '#fffdf0', .7, { soft: .5, grain: .3 }); line(ctx, [[x, y0], [x + .5, y0 + H]], '#b3946a', 1.6 * C.z ** .6, { a: .5 }); line(ctx, [[x - 1.8 * C.z ** .6, y0], [x - 1.8 * C.z ** .6, y0 + H]], '#fffdf2', 1.6 * C.z ** .6, { a: .75 }); }
    if (o.on) { ctx.save(); o.on(C); ctx.restore(); }
    if (edge) { line(ctx, [[x0, y0 + H - 1], [x0 + W, y0 + H - 1]], '#9c7a4c', 2, { a: .5 }); line(ctx, [[x0 + W - 1, y0], [x0 + W - 1, y0 + H]], '#9c7a4c', 1.6, { a: .35 }); line(ctx, [[x0, y0 + 1], [x0 + W, y0 + 1]], '#ffffff', 1.6, { a: .7 }); } });
}
// single fibres that belong to the paper: they grow with the camera (macro views)
const FIBR = (() => { const r = prng(909); return Array.from({ length: 900 }, () => { const x = r(), y = r(), a = r() * 6.28, l = .006 + r() * .02, b = a + (r() - .5) * 1.8; return { x, y, q: [[0, 0], [Math.cos(a) * l * .5, Math.sin(a) * l * .5], [(Math.cos(a) + Math.cos(b)) * l * .5, (Math.sin(a) + Math.sin(b)) * l * .5]], d: r() < .5, a: .12 + r() * .3, w: .12 + r() * .26 }; }); })();
function fibres(ctx, C, q, a) { if (a <= 0) return; for (const f of FIBR) { const [x, y] = C.p(q.x + (f.x - .5) * q.w, q.y + (f.y - .5) * q.h); if (x < -80 || x > 2000 || y < -80 || y > 1160) continue; const k = q.w * C.z; line(ctx, curveOpen(f.q.map((v) => [x + v[0] * k, y + v[1] * k]), 4), f.d ? '#a87b46' : '#fffef4', Math.max(.8, f.w * C.z), { a: f.a * a * (f.d ? .55 : 1) }); } }

// ---------- a hand with a pen, and the shadow both throw on the paper ----------
export function penHand(ctx, x, y, s, t, o = {}) {   // o.sr: the shadow turns with a turned hand (= o.r), it still falls to the lower right, away from the light
  const lift = o.lift ?? 0, a = -52 * Math.PI / 180, sx = x + (26 + 60 * lift) * s, sy = y + (20 + 74 * lift) * s, sh = o.shadow || '#4a2a24', al = (o.sa ?? .34) * (1 - .35 * lift), sr = o.sr ?? 0, sk = Math.min(1, Math.abs(sr) / 1.4), ex = 30 * sk * s, ey = 14 * sk * s, oy = -62 * sk;
  if (al > 0) { ctx.save(); ctx.globalAlpha *= al; const M = (p, on) => K.xf(p, { x: lerp(x, sx, .25 + .75 * lift) + (on ? 0 : ex), y: lerp(y, sy, .25 + .75 * lift) + (on ? 0 : ey), s, r: .16 + sr }); for (const [g, k] of [[1.1, .3], [1, .42], [.86, .5]]) { const G = (p) => [200 + (p[0] - 200) * g, -10 + (p[1] + 10) * g + oy], hs = blob(M([[36, -34], [96, -112], [190, -150], [300, -128], [390, -40], ...(o.sleeveLen ? [] : [[560, 40], [560, 180]]), [380, 118], [250, 112], [150, 88], [92, 56], [96, 10]].map(G)), .9); ctx.save(); ctx.globalAlpha *= k; fill(ctx, o.sleeveLen ? K.join(hs, poly(M([[330, -100], [1826, 216], [1826, 396], [310, 112]].map(G)))) : hs, sh); ctx.restore(); }   /* a long sleeve: its shadow leaves the picture with it */ fill(ctx, poly(M([[0, 0], [40, -40], [70, -30]], 1)), sh); ctx.restore(); }
  if (o.pen === false) { K.hand(ctx, 'pinch', x, y, s, t, { close: o.close ?? 1, light: o.light, m: o.m, sl: o.sl, r: o.r, sleeveLen: o.sleeveLen }); return; }
  K.hand(ctx, 'pinch', x, y - lift * 18 * s, s, t, { close: o.close ?? 1, light: o.light, m: o.m, sl: o.sl, r: o.r, sleeveLen: o.sleeveLen, item: (c, k) => K.pen(c, k.x, k.y, k.s, a + (o.r ?? 0), { light: o.light }) });
}

// the same, but as a mesh of triangles: for strong bends and turns (no gaps on the outer side). f as in bent(), strips from top to bottom
export function bentMesh(ctx, im, f, n = 16, o = {}) {
  const w = im.width, h = im.height, tri = (S0, S1, S2, D0, D1, D2) => { const a = [S1[0] - S0[0], S1[1] - S0[1]], b = [S2[0] - S0[0], S2[1] - S0[1]], d = a[0] * b[1] - b[0] * a[1]; if (Math.abs(d) < 1e-6) return; const C = [D1[0] - D0[0], D1[1] - D0[1]], D = [D2[0] - D0[0], D2[1] - D0[1]], m = [(C[0] * b[1] - D[0] * a[1]) / d, (C[1] * b[1] - D[1] * a[1]) / d, (D[0] * a[0] - C[0] * b[0]) / d, (D[1] * a[0] - C[1] * b[0]) / d]; const cx = (D0[0] + D1[0] + D2[0]) / 3, cy = (D0[1] + D1[1] + D2[1]) / 3, ex = (p) => { const l = Math.hypot(p[0] - cx, p[1] - cy) || 1; return [p[0] + (p[0] - cx) / l * 1.1, p[1] + (p[1] - cy) / l * 1.1]; }; ctx.save(); ctx.beginPath(); poly([ex(D0), ex(D1), ex(D2)])(ctx); ctx.clip(); ctx.transform(m[0], m[1], m[2], m[3], D0[0] - m[0] * S0[0] - m[2] * S0[1], D0[1] - m[1] * S0[0] - m[3] * S0[1]); ctx.drawImage(im, 0, 0); ctx.restore(); };
  let q = f(0); for (let i = 0; i < n; i++) { const r = f((i + 1) / n), y0 = h * i / n, y1 = h * (i + 1) / n; tri([0, y0], [w, y0], [0, y1], q.a, q.b, r.a); tri([w, y0], [w, y1], [0, y1], q.b, r.b, r.a); if (q.sh) { ctx.save(); ctx.globalAlpha *= Math.min(.9, Math.abs(q.sh)); fill(ctx, poly([q.a, q.b, r.b, r.a]), q.sh < 0 ? (o.dark || '#1a1440') : (o.light || '#fffbe6')); ctx.restore(); } q = r; }
}

// a flag on a pole. (x, y) = foot of the pole, H = length of the pole in px, o: { label, col: [light, base, dark], ink, un 0…1 (unfurled), a (lean), w (length of the cloth / H), dir }
export function flag(ctx, x, y, H, t, o = {}) {
  const a = o.a ?? 0, un = o.un ?? 1, dir = o.dir ?? 1, M = (px, py) => [x + (px * Math.cos(a) - py * Math.sin(a)) * H, y + (px * Math.sin(a) + py * Math.cos(a)) * H], top = M(0, -1), c = o.col || ['#ffe08a', '#f4b542', '#b46d26'], w = o.w ?? .86, hh = o.h ?? .3;
  if (un > .01) { const [tw, th] = o.tex || [w, hh], im = baked(['flag', o.label, c[1], tw, th].join('|'), 900, 900 * th / tw, (g, W, Q) => { g.fillStyle = grad(g, 0, 0, W, Q, c[0], [.5, c[1]], [1, c[2]]); g.fillRect(0, 0, W, Q); speck(g, W, Q, W * .3, 0, c[2], .5, { soft: .3, grain: .6 }); const sz = Math.min(Q * .62, W * .84 / textW(o.label, { size: 1 })); type(g, o.label, W / 2, Q / 2 + sz * .34, { size: sz, col: o.ink || P.ink, align: 'center' }); g.fillStyle = rgba(c[2], .6); g.fillRect(0, 0, 10, Q); });
    const n = o.n ?? 16, sag = 1 - un, f = (v) => { const wv = Math.sin(v * 6.2 - t * 5.4 + (o.ph ?? 0)) * .03 * v * un, wx = v * w * (un * .97 + .03) * dir, dr = sag * v * (1.1 - v * .2) * .7 + .05 * v * v; const A = M(wx, -.985 + dr + wv), B = M(wx - .02 * v * dir, -.985 + hh + dr * .92 + wv * 1.2); return { a: A, b: B, sh: Math.cos(v * 6.2 - t * 5.4 + (o.ph ?? 0)) * .16 * (.3 + v) }; };
    if (dir > 0) bent(ctx, im, f, n, { vertical: true, dark: c[2], light: '#fff6d2' }); else { const g = (v) => f(1 - v); bent(ctx, im, g, n, { vertical: true, dark: c[2], light: '#fff6d2' }); } }
  const b = M(0, .01), pw = Math.max(2.4, H * .016); line(ctx, [b, top], o.pole || '#4a2f2c', pw); line(ctx, [[b[0] - pw * .28, b[1]], [top[0] - pw * .28, top[1]]], '#ffd999', pw * .3, { a: .9 }); solid(ctx, circ(top[0], top[1], pw * 1.15), { fill: '#f0b04a', light: [-.5, -.8], lit: '#fff0c0', litW: pw * .7, shade: '#8a5224', shadeW: pw }); return { top, M };
}

// =====================================================================================================================
// A SHEET IN SPACE. eye(q) turns a point of the sheet into a point of the picture; everything written on it goes through that map, so ink, boxes and checks lie flat on hills, in the depth, at every angle.
//   q = { x, y: the point of the sheet we look at, z: its height, D: distance, phi: 90 = from straight above … 10 = nearly flat, yaw: degrees, cx, cy: where that point stands in the picture, F: lens }
//   sheet coordinates: x to the right, y down the page (towards us), z up. p(x, y, z) → [screen x, screen y, pixels per unit]
// =====================================================================================================================
const RAD = Math.PI / 180, EY = { z: 0, yaw: 0, cx: 960, cy: 540, F: 1100, roll: 0 };
export function eye(o) {
  const q = { ...EY, ...o }, s = Math.sin(q.phi * RAD), c = Math.cos(q.phi * RAD), cw = Math.cos(q.yaw * RAD), sw = Math.sin(q.yaw * RAD), cr = Math.cos(q.roll * RAD), sr = Math.sin(q.roll * RAD);
  return { q, s, c, k: q.F / q.D, p: (x, y, z = 0) => { const dx = x - q.x, dy = q.y - y, X = dx * cw - dy * sw, Y = dx * sw + dy * cw, h = z - q.z, d = Math.max(24, q.D + Y * c - h * s), k = q.F / d, a = X * k, b = -(Y * s + h * c) * k; return [q.cx + a * cr - b * sr, q.cy + a * sr + b * cr, k]; } };
}
export const eyeMix = (a, b, u) => { const A = { ...EY, ...a }, B = { ...EY, ...b }, o = {}; for (const k of ['x', 'y', 'z', 'phi', 'yaw', 'cx', 'cy', 'roll']) o[k] = lerp(A[k], B[k], u); o.D = Math.exp(lerp(Math.log(A.D), Math.log(B.D), u)); o.F = Math.exp(lerp(Math.log(A.F), Math.log(B.F), u)); return o; };
export const eyePath = (t, first, moves) => { let c = first; for (const [t0, d, to, e] of moves) { if (t <= t0) break; c = eyeMix(c, { ...c, ...to }, (e || E.sio)(seg(t, t0, t0 + d))); } return c; };

// strokes on the sheet. M(x, y) → screen point. Adds the stroke to the current path: quads with round joints, all turned the same way, so nothing is cut out where they cross
const RING8 = Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)]);
export function inkPath(ctx, M, pts, w, u = 1, press) {
  const n = pts.length; if (n < 2 || u <= 0) return pts[0]; let L = 0; const l = [0]; for (let i = 1; i < n; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); l.push(L); }
  const end = L * clamp(u), W = (d) => w / 2 * (press ? press(d / (L || 1)) : 1), dot = (p, r) => { RING8.forEach(([a, b], i) => { const q = M(p[0] + a * r, p[1] + b * r); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }; let tip = pts[0]; dot(pts[0], W(0));
  for (let i = 1; i < n; i++) { const a = pts[i - 1]; let b = pts[i], e = l[i]; const len = l[i] - l[i - 1]; if (len < 1e-6) continue; if (e > end) { const k = (end - l[i - 1]) / len; if (k <= 0) break; b = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; e = end; }
    const nx = -(b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]), ny = (b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), r0 = W(l[i - 1]), r1 = W(e), q = [[a[0] - nx * r0, a[1] - ny * r0], [b[0] - nx * r1, b[1] - ny * r1], [b[0] + nx * r1, b[1] + ny * r1], [a[0] + nx * r0, a[1] + ny * r0]].map((v) => M(v[0], v[1])); ctx.moveTo(q[0][0], q[0][1]); for (let j = 1; j < 4; j++) ctx.lineTo(q[j][0], q[j][1]); ctx.closePath(); dot(b, r1); tip = b; if (e >= end) break; }
  return tip;
}
export function ink(ctx, M, pts, col, w, u = 1, o = {}) { if (u <= 0) return null; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = col; ctx.beginPath(); const tip = inkPath(ctx, M, pts, w, u, o.press); ctx.fill(); ctx.restore(); return tip; }
/** your capitals on the sheet, (x, y) = left end of the base line, cap = height, u = written so far. Returns the tip of the pen in sheet coordinates */
export function hwOn(ctx, M, str, x, y, cap, u = 1, o = {}) {
  const q = hwLayout(str), at = clamp(u) * q.tot, w = (o.w ?? .125) * cap; let tip = [x, y]; if (u <= 0) return tip; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = o.col || P.ink; ctx.beginPath();
  for (const s of q.S) { if (at <= s.c0) break; tip = inkPath(ctx, M, s.d.map((p) => [x + p[0] * cap, y + (p[1] - 1) * cap]), w, (at - s.c0) / s.l); }
  ctx.fill(); ctx.restore(); return tip;
}
const jog = (i, s) => Math.sin(i * 12.9898 + s * 78.233) * 43758.5453 % 1;
export const boxPts = (x, y, size, seed = 1) => { const s = size / 2, j = (i) => jog(i, seed) * size * .02, c = [[-s + j(1), -s + j(2)], [s + j(3), -s + j(4)], [s + j(5), s + j(6)], [-s + j(7), s + j(8)]].map((p) => [x + p[0], y + p[1]]); return [...c, c[0]]; };
export function boxOn(ctx, M, x, y, size, u = 1, o = {}) { if (u <= 0) return null; const p = boxPts(x, y, size, o.seed); if (o.fill) fill(ctx, poly(p.slice(0, 4).map((v) => M(v[0], v[1]))), o.fill); return ink(ctx, M, p, o.col || P.ink, o.w ?? size * .1, u, { a: o.a }); }
/** THE CHECK, flat on the sheet: the same stroke as K.check (down, press, out), u linear in ≈ .45 s. Returns the tip in sheet coordinates */
export function checkOn(ctx, M, x, y, size, u = 1, o = {}) {
  if (u <= 0) return null; const d = K.CHECK, k = o.k ?? 1, S = (p) => [x + p[0] * size * k, y + p[1] * size * k], q1 = E.sio(clamp(u / .34)), q2 = E.outC(clamp((u - .42) / .58)), w = d.w * size * k * (o.w ?? 1), arc = (a, b, v, h) => [lerp(a[0], b[0], v) + Math.sin(Math.PI * v) * h, lerp(a[1], b[1], v) + Math.sin(Math.PI * v) * h];
  const A = [], n = 10; for (let i = 0; i <= n; i++) A.push(S(arc(d.a, d.k, i / n * q1, -.012))); const B = []; if (q2 > 0) for (let i = 0; i <= 14; i++) B.push(S(arc(d.k, d.e, i / 14 * q2, .02)));
  const paint = (g, col, a) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); inkPath(ctx, M, A, w * g, 1, (v) => lerp(.72, 1.1, v)); if (B.length) inkPath(ctx, M, B, w * g, 1, (v) => lerp(1.1, .56, v ** .9)); ctx.fill(); ctx.restore(); };
  if (o.glow) { for (const [g, a] of [[4.2, .1], [2.9, .16], [1.9, .26]]) paint(g, o.glow, a * (o.glowA ?? 1)); } paint(1, o.col || P.ink, o.a ?? 1); return B.length ? B[B.length - 1] : A[A.length - 1];
}
/** a small stable number between 0 and 1 for thing i */
export const rnd = (i, s = 1) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------- clothes of the people of station 1 in low, warm light (keys start with a1). Nobody but you wears yellow ----------
const legs1 = (fill, lit, shade) => ({ fill, lit, shade, dark: shade });
Object.assign(K.WEAR, {
  a1ind: { m: { fill: '#2b3578', lit: '#e9b67c', shade: '#0e1442', dark: '#0a0f34', seam: '#121a50' }, hem: 41, leg: legs1('#1b2560', '#b98a6c', '#090e30') },
  a1plum: { m: { fill: '#543a7c', lit: '#f0b98e', shade: '#221544', dark: '#1a1036', seam: '#2c1c52' }, hem: 41, leg: legs1('#241d56', '#a97f74', '#0f0c30') },
  a1slate: { m: { fill: '#5468a0', lit: '#f6d7a4', shade: '#1f2a5c', dark: '#172048', seam: '#28346a' }, hem: 30, leg: legs1('#1c2558', '#a98d78', '#0a0f32') },
  a1rose: { m: { fill: '#8a5a86', lit: '#ffcfa6', shade: '#3a2350', dark: '#2a183e', seam: '#46295a' }, hem: 21, leg: legs1('#241d56', '#a97f74', '#0f0c30') },
});
export const DUSKY = { fill: '#6d4b72', lit: '#f7bd8c', shade: '#2c1c4c' };   // skin of the others in low sun
