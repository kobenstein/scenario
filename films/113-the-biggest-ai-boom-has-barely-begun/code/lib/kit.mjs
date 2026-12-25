// lib/kit.mjs · film 113 · the drawing kit: flat editorial shapes, every shadow is stippled grain, one light per picture.
// Craft and code come from film 123 (Jakob 24.12.2026: the best style, use it here too), its sections 1–6 and 9; its motifs were taken out. Everything film 113 invents lives in lib/props*.mjs.
// ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// Everything is a pure function of t; every function multiplies the alpha it finds.
//   import { form, sh, orb, personS, words, … } from '../lib/kit.mjs';
//   form(ctx, path, '#1b2560', sh(x0, 0, x0 + 90, 0, '#ffd97e', .9), orb(cx, cy, 300, '#0c1238', .6));   // = flat colour + stippled light from the left + stippled shade
// §1  P colours (night/indigo = world, g*/amber = people and money, c* = the machine, cream/paper = type)
// §2  q4 camera · xo landing · xi exit · s2 soft · bk/spring/ring overshoot, knock · at/kf keyframes · glide = one camera path through all keys · osc = life in a hold
// §3  sh / orb / orbIn = shading steps for form() · halo = light · aura = grain that follows an outline · plate = big graded picture (once, in memo) · scaled = draw a thing at any size
// §4  form, blob, spline, limb · resample + morph (outline A → B, both outlines in the same turning direction) · soft = blurred layer · art = frozen sprite
// §5  stage / orbitStage = metre world with floor · layer(ctx, cam, depth, fn) = parallax layers
// §6  type · spoken + words = a line built word by word on the voice · typed = key by key · pixels = art painted pixel by pixel
// §9  personF (front/back), personS (profile), personT (turns on the spot), box, lantern, castShadow, LOOK. A look can carry clothes: short: 1 (jacket length), arms: sleeves in another colour,
//     over(c, view, o) = apron or dungarees on the body, hat(c, o) = on the head (all of lib/props.mjs, WHO)
// RULES
//   · A cached canvas is painted once, then freeze()d and never touched again (plate/soft/art/pixels do that). Otherwise memory grows until the render dies.
//   · Scale things with scaled(), layer() or S.on(), not with bare ctx.scale: only then the grain stays 1:1. (A bare ctx.scale for a squeeze of a few frames is fine.)
//   · Do not fade a drawing made of several parts with globalAlpha (its inside shows through). Let it grow, or lay darkness over it; flatLook(colour) gives a one-colour silhouette.
//   · film.mjs calls draw(ctx, t, s): wrap functions that have an optional third parameter: draw: (ctx, t) => fn(ctx, t).
//   · personS walks without sliding when ph = distance / (STRIDE * height). Seats: y of the seat = feet − .265 × height.
import { W, H, rgba, clamp, lin, mix, canvas, prng, freeze } from '../engine.mjs';
export { W, H, rgba, clamp, lin, mix, prng, canvas, freeze };

// ═════ 1 · PALETTE ═════
export const P = {
  ink: '#070a22', night: '#0a1136', navy: '#0e1a50', ultra: '#16307f', blue: '#2450b8', sky: '#4f7be0', violet: '#3b2f6e', lilac: '#7468b4', mist: '#a49fc4',
  g0: '#fffbe2', g1: '#feeaa8', g2: '#f6cf62', g3: '#d79f38', g4: '#8f6126', g5: '#4a3019', amber: '#ffb35c', amberDeep: '#7a3b17',
  c0: '#ecfcff', c1: '#8fe6ff', c2: '#37bde0', c3: '#0f7f9f', c4: '#0a4a66', c5: '#07263f',
  cream: '#f3efe2', paper: '#efe6cf', coat: '#f0b02c', coatLit: '#ffe391', coatDark: '#9a5d17', card: '#b98b5d', cardLit: '#e6bd87', cardDark: '#5d3c28',
  skin: '#c58a5f', skinDark: '#6d4336', hair: '#101642', cloth: '#18204f', clothLit: '#3d55a8',
};

// ═════ 2 · TIME: eases, keyframes, living holds ═════
export const q4 = (x) => { x = clamp(x); return x < .5 ? 8 * x ** 4 : 1 - 8 * (1 - x) ** 4; };              // camera moves (quart in-out)
export const s2 = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };                                      // soft in-out
export const xo = (x) => { x = clamp(x); return x >= 1 ? 1 : 1 - 2 ** (-10 * x); };                            // landings (expo out)
export const xi = (x) => { x = clamp(x); return x <= 0 ? 0 : 2 ** (10 * x - 10); };                            // exits (expo in)
export const c3o = (x) => 1 - (1 - clamp(x)) ** 3;
export const c3i = (x) => clamp(x) ** 3;
export const bk = (x, s = 1.5) => { x = clamp(x); return 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2; };      // small overshoot (locks, levers, stamps)
export const spring = (t, f = 2.4, d = 5) => (t <= 0 ? 0 : 1 - Math.exp(-d * t) * Math.cos(2 * Math.PI * f * t)); // t in seconds after the trigger
export const ring = (t, f = 3, d = 4) => (t <= 0 ? 0 : Math.exp(-d * t) * Math.sin(2 * Math.PI * f * t));         // a knock that dies away (0 before the trigger)
export const at = (t, t0, d = .6, e = xo) => e(lin(t0, t0 + d, t));                                              // progress of a move that starts at t0
export const osc = (t, a = 1, ph = 0, f = 1) => a * (Math.sin(t * .53 * f + ph) * .6 + Math.sin(t * 1.17 * f + ph * 1.7) * .28 + Math.sin(t * 2.1 * f + ph * 2.3) * .12); // never still
const each = (a, b, u) => (Array.isArray(a) ? a.map((v, i) => mix(v, b[i], u)) : mix(a, b, u));
// kf(t, [[t0, v0], [t1, v1, ease = q4], …]): value (number or array) between keys, every segment with its own ease
export function kf(t, keys) { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return each(keys[i - 1][1], keys[i][1], (keys[i][2] || q4)(lin(keys[i - 1][0], keys[i][0], t))); return keys[keys.length - 1][1]; }
// glide(t, [[t0, v0], [t1, v1], …]): one unbroken camera path through all keys (monotone cubic: no stop at a key, no overshoot)
export function glide(t, keys) {
  const n = keys.length; if (Array.isArray(keys[0][1])) return keys[0][1].map((_, i) => glide(t, keys.map((k) => [k[0], k[1][i]])));
  if (t <= keys[0][0]) return keys[0][1]; if (t >= keys[n - 1][0]) return keys[n - 1][1];
  const h = [], d = [], m = []; for (let i = 0; i < n - 1; i++) { h[i] = keys[i + 1][0] - keys[i][0]; d[i] = (keys[i + 1][1] - keys[i][1]) / h[i]; }
  m[0] = 0; m[n - 1] = 0; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i]);
  let i = 0; while (t > keys[i + 1][0]) i++; const u = (t - keys[i][0]) / h[i], u2 = u * u, u3 = u2 * u;
  return keys[i][1] * (2 * u3 - 3 * u2 + 1) + h[i] * m[i] * (u3 - 2 * u2 + u) + keys[i + 1][1] * (3 * u2 - 2 * u3) + h[i] * m[i + 1] * (u3 - u2);
}

// ═════ 3 · GRAIN: plates, ramps, halos (all cached) ═════
const mem = new Map(); export const memo = (k, f) => { let v = mem.get(k); if (v === undefined) { v = f(); mem.set(k, v); } return v; };
const NS = 1024, NZ = new Uint8Array(NS * NS), NC = new Uint8Array(NS * NS);
{ const r = prng(4711); for (let i = 0; i < NZ.length; i++) NZ[i] = r() * 256;
  for (let y = 0; y < NS; y++) for (let x = 0; x < NS; x++) { const v = (NZ[y * NS + x] + NZ[y * NS + ((x + 1) & 1023)] + NZ[((y + 1) & 1023) * NS + x] + NZ[((y + 1) & 1023) * NS + ((x + 1) & 1023)]) / 1020; NC[y * NS + x] = 255 * clamp((v - .5) * 1.75 + .5); } }
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mixHex = (a, b, u) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(mix(v, q[i], clamp(u))).toString(16).padStart(2, '0')).join(''); };
function lut(stops, n = 1024) { const L = new Uint8ClampedArray(n * 4); for (let i = 0; i < n; i++) { const u = i / (n - 1); let k = 0; while (k < stops.length - 2 && u > stops[k + 1][0]) k++; const [p0, c0, a0 = 1] = stops[k], [p1, c1, a1 = 1] = stops[k + 1], w = clamp((u - p0) / (p1 - p0 || 1)), A = hex(c0), B = hex(c1); for (let j = 0; j < 3; j++) L[i * 4 + j] = mix(A[j], B[j], w); L[i * 4 + 3] = 255 * mix(a0, a1, w); } return L; }
// plate(w, h, f, stops, {grain}) → frozen canvas. f(x, y) → 0..1 (px), stops [[pos, hex, alpha = 1], …]. Grain only where the value changes colour. Build once, inside memo().
export function plate(w, h, f, stops, { grain = .15, step = 6, seed = 0, coarse = true } = {}) {
  w = Math.round(w); h = Math.round(h); const [c, x] = canvas(w, h), im = x.createImageData(w, h), d = im.data, L = lut(stops), N = coarse ? NC : NZ;
  const gw = Math.ceil(w / step) + 2, gh = Math.ceil(h / step) + 2, G = new Float32Array(gw * gh); for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) G[j * gw + i] = clamp(f(i * step, j * step));
  for (let y = 0; y < h; y++) { const gy = y / step, j = gy | 0, fy = gy - j, r0 = j * gw, r1 = r0 + gw, ny = ((y + seed * 131) & 1023) * NS;
    for (let X = 0; X < w; X++) { const gx = X / step, i = gx | 0, fx = gx - i, v = (G[r0 + i] * (1 - fx) + G[r0 + i + 1] * fx) * (1 - fy) + (G[r1 + i] * (1 - fx) + G[r1 + i + 1] * fx) * fy;
      const n = N[ny + ((X + seed * 57) & 1023)] / 255 - .5, k = clamp(v + n * grain * Math.min(1, 6 * v * (1 - v) + .12)) * 1023 | 0, o = (y * w + X) * 4; d[o] = L[k * 4]; d[o + 1] = L[k * 4 + 1]; d[o + 2] = L[k * 4 + 2]; d[o + 3] = L[k * 4 + 3]; } }
  x.putImageData(im, 0, 0); return freeze(c);
}
// U = screen px per local unit. scaled() keeps it right, so the grain stays 1:1 on screen however small or large a thing is drawn
let U = 1; export const unit = () => U;
export function scaled(ctx, x, y, s, fn, rot = 0, flip = false) { const u0 = U; U *= Math.abs(s); ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(flip ? -s : s, s); fn(ctx); ctx.restore(); U = u0; }
const LENS = [48, 96, 192, 384, 768, 1400];
// grain sprites are made per colour, and a colour that moves with time makes a new one in every frame: only the ones used last are kept, 400 MB in all
const grain = new Map(); let grainSize = 0;
const lately = (k, f) => { let v = grain.get(k); if (v) grain.delete(k); else { v = f(); grainSize += v.width * v.height * 4; } grain.set(k, v); for (const [old, c] of grain) { if (grainSize < 4e8 || old === k) break; grain.delete(old); grainSize -= c.width * c.height * 4; } return v; };
// ramp sprite: one colour, dense at the left edge, breaking up into stipple towards the right edge
const ramp = (col, len, hard) => lately(`ramp${col}|${len}|${hard}`, () => { const h = len < 200 ? 512 : 1024, [c, x] = canvas(len, h), im = x.createImageData(len, h), d = im.data, C = hex(col);
  for (let X = 0; X < len; X++) { const u = X / (len - 1), p = (1 - u) ** 1.25 * 1.12 - .06; for (let y = 0; y < h; y++) { const n = NC[(y & 1023) * NS + ((X + len * 3) & 1023)] / 255, o = (y * len + X) * 4; d[o] = C[0]; d[o + 1] = C[1]; d[o + 2] = C[2]; d[o + 3] = 255 * clamp(.5 + (p - n) * hard) * clamp((1 - u) * 6); } }
  x.putImageData(im, 0, 0); return freeze(c); });
// sh(x0, y0, x1, y1, colour, a): a shading step for form(): full colour at (x0, y0), gone in grain at (x1, y1); covers the whole clip on the dense side
export const sh = (x0, y0, x1, y1, col, a = 1, hard = 2.2) => (ctx) => {
  if (a <= 0) return; const L = Math.hypot(x1 - x0, y1 - y0) || 1, len = LENS.find((l) => l >= L * U * .8) || 1400, r = ramp(col, len, hard), th = r.height / U;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x0, y0); ctx.rotate(Math.atan2(y1 - y0, x1 - x0)); const [ax, ay, bx, by] = seen(ctx);
  if (ax < .6 / U) { ctx.fillStyle = col; ctx.fillRect(ax, ay, .6 / U - ax, by - ay); }
  const i0 = Math.floor(ay / th), i1 = Math.ceil(by / th);      // a sheet seen almost from its edge spans millions of tiles in its own space and is less than a line on the screen
  if (bx > 0 && ax < L && i1 - i0 < 400) for (let i = i0; i < i1; i++) ctx.drawImage(r, 0, i * th, L, th + .5 / U); ctx.restore();
};
// seen(ctx): the part of the current user space that is on the canvas, [x0, y0, x1, y1]
export const seen = (ctx) => { const m = ctx.getTransform(), D = m.a * m.d - m.b * m.c || 1e-9, { width: w, height: h } = ctx.canvas, X = [], Y = []; for (const [p, q] of [[-2, -2], [w + 2, -2], [-2, h + 2], [w + 2, h + 2]]) { X.push((m.d * (p - m.e) - m.c * (q - m.f)) / D); Y.push((m.a * (q - m.f) - m.b * (p - m.e)) / D); } return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
// orb(x, y, r, colour, a): radial shading step for form(): full colour in the middle, gone in grain at r. orbIn(…): the other way round (dark rim)
const radial = (col, S, inv, pow) => lately(`rad${col}|${S}|${inv}|${pow}`, () => { const [c, x] = canvas(S, S), im = x.createImageData(S, S), d = im.data, C = hex(col), R = S / 2;
  for (let y = 0; y < S; y++) for (let X = 0; X < S; X++) { const q = Math.hypot(X + .5 - R, y + .5 - R) / R, u = inv ? clamp(1 - q) : q, p = clamp(1 - u) ** pow * 1.1 - .05, n = NC[((y + 77) & 1023) * NS + ((X + S) & 1023)] / 255, o = (y * S + X) * 4; d[o] = C[0]; d[o + 1] = C[1]; d[o + 2] = C[2]; d[o + 3] = 255 * clamp(.5 + (p - n) * 2) * (inv ? 1 : clamp((1 - q) * 8)) * clamp(p * 5); }
  x.putImageData(im, 0, 0); return freeze(c); });
const SZ = [128, 256, 512, 1024]; const pick = (r) => SZ.find((s) => s >= r * U * 1.5) || 1024;
export const orb = (x, y, r, col, a = 1, pow = 1.6) => (ctx) => { if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(radial(col, pick(r), 0, pow), x - r, y - r, 2 * r, 2 * r); ctx.restore(); };
export const orbIn = (x, y, r, col, a = 1, pow = 1.6) => (ctx) => { if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(radial(col, pick(r), 1, pow), x - r, y - r, 2 * r, 2 * r); ctx.restore(); };
// aura(ctx, pts, reach, colour, a): grain that follows a convex outline (clockwise points) outwards: full at the edge, gone at `reach`. Draw it before the shape itself
export function aura(ctx, pts, reach, col, a = 1) {
  if (a <= 0 || reach <= .5) return; const n = pts.length, len = LENS.find((l) => l >= reach * U * .8) || 1400, r = ramp(col, len, 2.2), disc = radial(col, pick(reach), 0, 1.25), N = pts.map((p, i) => { const q = pts[(i + 1) % n]; return Math.atan2(-(q[0] - p[0]), q[1] - p[1]); }); ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) { const [x, y] = pts[i], [X, Y] = pts[(i + 1) % n], L = Math.hypot(X - x, Y - y); if (L < .01) continue; const h = Math.min(r.height, L * U), o = (i * 197) % Math.max(1, r.height - h); ctx.save(); ctx.translate(x, y); ctx.rotate(N[i]); ctx.drawImage(r, 0, o, len, h, 0, -.3 / U, reach, L + .6 / U); ctx.restore();
    let d = N[(i + 1) % n] - N[i]; d -= 2 * Math.PI * Math.round(d / (2 * Math.PI)); if (d < .02) continue; ctx.save(); ctx.beginPath(); ctx.moveTo(X, Y); ctx.arc(X, Y, reach, N[i], N[i] + d); ctx.closePath(); ctx.clip(); ctx.drawImage(disc, X - reach, Y - reach, 2 * reach, 2 * reach); ctx.restore(); }
  ctx.restore();
}
// halo: light on everything behind it (screen). Smooth core + grain edge. flat = squash in y (light on a floor)
const smooth = (col) => memo('smooth' + col, () => { const S = 256, [c, x] = canvas(S, S), im = x.createImageData(S, S), d = im.data, C = hex(col); for (let y = 0; y < S; y++) for (let X = 0; X < S; X++) { const q = Math.hypot(X + .5 - S / 2, y + .5 - S / 2) / (S / 2), o = (y * S + X) * 4, p = clamp(1 - q); d[o] = C[0]; d[o + 1] = C[1]; d[o + 2] = C[2]; d[o + 3] = 255 * p * p * (3 - 2 * p) * (.35 + .65 * p) + (NZ[(y * 7 + X * 3) & 1048575] / 255 - .5) * 2 * (p > 0 ? 1 : 0); } x.putImageData(im, 0, 0); return freeze(c); });
export function halo(ctx, x, y, r, col = P.g2, a = 1, { flat = 1, grain = .35, op = 'screen', rot = 0 } = {}) {
  if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalCompositeOperation = op; ctx.globalAlpha *= a; ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(1, flat);
  ctx.drawImage(smooth(col), -r, -r, 2 * r, 2 * r); if (grain) { ctx.globalAlpha *= grain; ctx.drawImage(radial(col, pick(r), 0, 1.6), -r, -r, 2 * r, 2 * r); } ctx.restore();
}

// ═════ 4 · SHAPES ═════
// form(ctx, path, base, ...steps): fills a path (fn(ctx) after beginPath, Path2D, or point list) and runs shading steps (sh, orb, orbIn, or any fn(ctx)) clipped inside it
export function form(ctx, path, base, ...steps) {
  ctx.save(); if (Array.isArray(path)) { ctx.beginPath(); trace(ctx, path); } else if (typeof path === 'function') { ctx.beginPath(); path(ctx); }
  const p2 = path && typeof path === 'object' && !Array.isArray(path) ? path : null; if (base) { ctx.fillStyle = base; p2 ? ctx.fill(p2) : ctx.fill(); }
  if (steps.length) { p2 ? ctx.clip(p2) : ctx.clip(); for (const s of steps) if (s) s(ctx); } ctx.restore();
}
export function trace(ctx, pts, close = true) { ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); if (close) ctx.closePath(); }
// blob: smooth closed (or open) curve through points. A point [x, y, 1] is a hard corner
export function blob(ctx, pts, { close = true, k = .5, move = true } = {}) {
  const n = pts.length, g = (i) => (close ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)]); if (move) ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (close ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2), a = p1[2] ? 0 : k / 3, b = p2[2] ? 0 : k / 3; ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) * a, p1[1] + (p2[1] - p0[1]) * a, p2[0] - (p3[0] - p1[0]) * b, p2[1] - (p3[1] - p1[1]) * b, p2[0], p2[1]); }
  if (close) ctx.closePath();
}
// spline(pts, n): points along a smooth open curve · limb(pts, radii): outline of a tapered, bent limb (arm, leg, tail, rope with body)
export function spline(pts, n = 24) { const out = [], m = pts.length - 1; for (let i = 0; i <= n; i++) { const u = i / n * m, k = Math.min(m - 1, u | 0), f = u - k, p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(m, k + 2)], c = (a, b, c2, d) => .5 * (2 * b + (c2 - a) * f + (2 * a - 5 * b + 4 * c2 - d) * f * f + (3 * b - a - 3 * c2 + d) * f * f * f); out.push([c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])]); } return out; }
export function limb(pts, radii, n = 18) {
  const s = spline(pts, n), L = [], R = [], rad = (i) => { const u = i / n * (radii.length - 1), k = Math.min(radii.length - 2, u | 0); return mix(radii[k], radii[k + 1], s2(u - k)); };
  for (let i = 0; i <= n; i++) { const a = s[Math.max(0, i - 1)], b = s[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, r = rad(i); L.push([s[i][0] + nx * r, s[i][1] + ny * r]); R.unshift([s[i][0] - nx * r, s[i][1] - ny * r]); }
  const cap = (p, q, c) => { const a0 = Math.atan2(p[1] - c[1], p[0] - c[0]), r = Math.hypot(p[0] - c[0], p[1] - c[1]), o = []; for (let i = 1; i < 17; i++) { const a = a0 - Math.PI * i / 17; o.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); } return o; };
  return [...L, ...cap(L[n], R[0], s[n]), ...R, ...cap(R[n], L[0], s[0])];
}
// resample(pts, n) + morph(A, B, u): turns one closed outline into another (transitions). Both get the same number of points, start = the topmost-left point
export function resample(pts, n = 160) { const P2 = [...pts, pts[0]], D = [0]; for (let i = 1; i < P2.length; i++) D.push(D[i - 1] + Math.hypot(P2[i][0] - P2[i - 1][0], P2[i][1] - P2[i - 1][1])); const T = D[D.length - 1], out = []; let k = 0; for (let i = 0; i < n; i++) { const s = T * i / n; while (D[k + 1] < s) k++; const f = (s - D[k]) / (D[k + 1] - D[k] || 1); out.push([mix(P2[k][0], P2[k + 1][0], f), mix(P2[k][1], P2[k + 1][1], f)]); } return out; }
export function morph(A, B, u) { return A.map((p, i) => [mix(p[0], B[i][0], u), mix(p[1], B[i][1], u)]); }
// even(points of a blob, n): the same smooth closed curve as blob() draws, as n even points that start at the top and turn clockwise: two such outlines always morph() cleanly
export function even(pts, n = 120, k = .5) {
  const m = pts.length, g = (i) => pts[(i + m) % m], o = []; for (let i = 0; i < m; i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2), a = p1[2] ? 0 : k / 3, b = p2[2] ? 0 : k / 3, c1 = [p1[0] + (p2[0] - p0[0]) * a, p1[1] + (p2[1] - p0[1]) * a], c2 = [p2[0] - (p3[0] - p1[0]) * b, p2[1] - (p3[1] - p1[1]) * b]; for (let j = 0; j < 8; j++) { const u = j / 8, v = 1 - u; o.push([v ** 3 * p1[0] + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u ** 3 * p2[0], v ** 3 * p1[1] + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u ** 3 * p2[1]]); } }
  let ar = 0; o.forEach((p, i) => { const q = o[(i + 1) % o.length]; ar += p[0] * q[1] - q[0] * p[1]; }); if (ar < 0) o.reverse(); let top = 0; o.forEach((p, i) => { if (p[1] < o[top][1] - 1e-6) top = i; }); return resample([...o.slice(top), ...o.slice(0, top)], n);
}
export const circlePts = (x, y, r, n = 160, a0 = -Math.PI / 2) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(a0 + i / n * 2 * Math.PI), y + r * Math.sin(a0 + i / n * 2 * Math.PI)]);
export function rrPts(x, y, w, h, r, n = 160) { const o = [], a = (cx, cy, s) => { for (let i = 0; i <= 10; i++) { const q = s + i / 10 * Math.PI / 2; o.push([cx + r * Math.cos(q), cy + r * Math.sin(q)]); } }; o.push([x + w / 2, y]); a(x + w - r, y + r, -Math.PI / 2); a(x + w - r, y + h - r, 0); a(x + r, y + h - r, Math.PI / 2); a(x + r, y + r, Math.PI); return resample(o, n); }
// soft(key, w, h, draw, blur): out-of-focus layer (foreground, far background). Painted once, small, blurred, frozen. Draw it with drawImage at any size
export const soft = (key, w, h, draw, blur = 12, k = 3) => memo('soft' + key, () => { const sw = Math.ceil(w / k), sh2 = Math.ceil(h / k), [a, ax] = canvas(sw, sh2), [b, bx] = canvas(sw, sh2); ax.scale(1 / k, 1 / k); draw(ax); bx.filter = `blur(${blur / k}px)`; bx.drawImage(a, 0, 0); return freeze(b); });
// art(key, w, h, draw): any expensive, unchanging drawing as a frozen sprite
export const art = (key, w, h, draw, k = 1) => memo('art' + key, () => { const [c, x] = canvas(Math.ceil(w * k), Math.ceil(h * k)); x.scale(k, k); draw(x); return freeze(c); });

// ═════ 5 · CAMERA ═════
// stage({x, h, d, yh, f, cx}): a camera at (x, h) metres, d metres in front of the plane Z = 0, looking straight ahead; yh = screen height of the horizon (move it to tilt
// without falling lines), f = focal length in px. World: X right, Y up, Z away from us. k(Z) px per metre · X(x, Z) · Y(y, Z) · on(ctx, x, Z, fn, y): origin at that spot, scaled to metres
// rot + pivot [X, Z]: the camera has walked around the pivot; S.fl(X, Z) = a floor point after that turn (use it for everything that lies on the ground)
export function stage({ x = 0, h = 1.5, d = 16, yh = 620, f = 1700, cx = W / 2, rot = 0, pivot = [0, 0] } = {}) {
  const k = (Z = 0) => f / Math.max(.05, Z + d), S = { x, h, d, yh, f, k, rot, X: (X, Z = 0) => cx + (X - x) * k(Z), Y: (Y, Z = 0) => yh + (h - Y) * k(Z) }, cr = Math.cos(rot), sr = Math.sin(rot); S.pt = (X, Y, Z) => [S.X(X, Z), S.Y(Y, Z)];
  S.turn = (X, Z) => { const u = X - pivot[0], v = Z - pivot[1]; return [pivot[0] + u * cr - v * sr, pivot[1] + u * sr + v * cr]; }; S.fl = (X, Z) => { const [X2, z] = S.turn(X, Z), Z2 = Math.max(.35 - d, z); return [S.X(X2, Z2), S.Y(0, Z2)]; };
  S.on = (ctx, X, Z, fn, Y = 0) => { const s = k(Z); scaled(ctx, S.X(X, Z), S.Y(Y, Z), s, (c) => fn(c, s)); }; return S;
}
// orbitStage({at: [X, Z], px: [x, y], k, tilt, rot}): the same camera, given by what you want to see: the floor spot `at` sits at screen point px with k px per metre;
// tilt = how steep we look down (.15 eye level … 1 nearly from above). All values interpolate cleanly (k: interpolate Math.log)
export function orbitStage({ at: A = [0, 0], px = [960, 800], k = 200, tilt = .2, rot = 0, f = 1700 } = {}) { const D = f / k; return stage({ x: A[0] - (px[0] - W / 2) / k, h: tilt * D, d: D - A[1], yh: px[1] - tilt * f, f, rot, pivot: A }); }
// layer(ctx, cam, depth, fn): flat multiplane camera for pictures without a floor. cam {x, y, z, r}: x/y in px, z zoom, r roll; depth 1 = moves with the camera, .3 = far, 1.6 = foreground
export function layer(ctx, cam, depth, fn) { const z = 1 + ((cam.z ?? 1) - 1) * (.35 + .65 * depth); const u0 = U; U *= z; ctx.save(); ctx.translate(W / 2, H / 2); if (cam.r) ctx.rotate(cam.r); ctx.scale(z, z); ctx.translate(-W / 2 - (cam.x || 0) * depth, -H / 2 - (cam.y || 0) * depth); fn(ctx); ctx.restore(); U = u0; }

// ═════ 6 · TYPE (alpha always multiplied) ═════
const FW = new Map(); const fnt = (size, font, weight) => (font === 'serif' ? `${size}px "Instrument Serif"` : font === 'italic' ? `${size}px "Instrument Serif Italic"` : `${weight} ${size}px "Inter"`);
export function widthOf(ctx, s, { size = 40, font = 'serif', weight = 600, sp = 0 } = {}) { const k = `${font}|${weight}|${s}`; let w = FW.get(k); if (w === undefined) { ctx.save(); ctx.letterSpacing = '0px'; ctx.font = fnt(100, font, weight); w = ctx.measureText(s).width / 100; ctx.restore(); FW.set(k, w); } return w * size + sp * s.length; }
export function type(ctx, s, x, y, { size = 40, font = 'serif', weight = 600, color = P.cream, align = 'left', a = 1, sp = 0 } = {}) {
  if (a <= .003) return; const w = align === 'left' ? 0 : widthOf(ctx, s, { size, font, weight, sp }) - sp; ctx.save(); ctx.globalAlpha *= clamp(a); ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.font = fnt(size, font, weight);
  if (sp) ctx.letterSpacing = sp + 'px'; ctx.translate(align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, y); ctx.rotate(6e-4); ctx.fillText(s, 0, 0); ctx.restore();   // this invisible turn (1 px over 1700) stops Skia from snapping baselines to whole pixels: slow type glides instead of ticking
}
// spoken(T, from, to, after, map): [{w, t, e}] with the display form of every spoken word (default: upper case, straight from the voice). map: {index or spoken word: 'DISPLAY'}
export const spoken = (T, from, to, after = -1, map = {}) => T.GW(from, to, after).map((q, i) => ({ w: map[i] ?? map[q.w] ?? q.w.toUpperCase().replace(/'/g, '’'), t: q.s, e: q.e }));
// words(ctx, t, list, x, y, o): one line of type that is built word by word on the voice. Every word rises from behind the baseline and is fully there on its own time.
// list = [{w, t}], o = type options + {gap: space width in em, dur, lead: seconds before the word, from: 1 rises from below, −1 falls from above, tint(i, u) → colour}. Returns the line width
export function words(ctx, t, list, x, y, { size = 80, font = 'serif', weight = 600, color = P.cream, align = 'left', a = 1, sp = 0, gap = .24, dur = .38, lead = .10, from = 1, tint = null } = {}) {
  const wd = list.map((q) => widthOf(ctx, q.w, { size, font, weight, sp }) - sp), g = gap * size + sp, w = wd.reduce((p, q) => p + q, 0) + g * (list.length - 1); let X = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  list.forEach((q, i) => { const u = xo(lin(q.t - lead, q.t - lead + dur, t)); if (u > 0) { ctx.save(); if (u < .999) { ctx.beginPath(); ctx.rect(X - size * .3, y - size * 1.02, wd[i] + size * .6, size * 1.3); ctx.clip(); } type(ctx, q.w, X, y + from * (1 - u) * size * 1.05, { size, font, weight, sp, color: tint ? tint(i, u) : color, a }); ctx.restore(); } X += wd[i] + g; });
  return w;
}
// typed(ctx, t, s, x, y, t0, t1, o): a line typed key by key between t0 and t1 with a cursor bar. o.cursor: colour (null = none), o.blink: starts to blink after t1. Returns the x of the cursor
export function typed(ctx, t, s, x, y, t0, t1, { size = 60, font = 'serif', weight = 500, color = P.ink, sp = 0, a = 1, cursor = P.c3, cw = .09 } = {}) {
  const n = t < t0 ? 0 : Math.min(s.length, Math.floor(s.length * lin(t0, t1, t) + .999)), S2 = s.slice(0, n), w = n ? widthOf(ctx, S2, { size, font, weight, sp }) : 0; type(ctx, S2, x, y, { size, font, weight, color, sp, a });
  if (cursor) { const b = t < t1 ? 1 : clamp(.5 + 2.4 * Math.cos((t - t1) * 2 * Math.PI * .95)); ctx.save(); ctx.globalAlpha *= a * b; ctx.fillStyle = cursor; ctx.fillRect(x + w + size * .06, y - size * .78, size * cw, size * .98); ctx.restore(); } return x + w + size * .06;
}

// paint a sprite pixel by pixel (only for cached art): fn(x, y, n) → [r, g, b, a 0..1]; n = grain −.5…+.5
export const pixels = (key, w, h, fn) => memo('px' + key, () => { const [c, x] = canvas(w, h), im = x.createImageData(w, h), d = im.data; for (let y = 0; y < h; y++) for (let X = 0; X < w; X++) { const v = fn(X, y, NC[(y & 1023) * NS + (X & 1023)] / 255 - .5); if (!v) continue; const o = (y * w + X) * 4; d[o] = v[0]; d[o + 1] = v[1]; d[o + 2] = v[2]; d[o + 3] = 255 * v[3]; } x.putImageData(im, 0, 0); return freeze(c); });

// ═════ 9 · PEOPLE: silhouettes with posture and volume, no faces. Local units: 1000 = body height, feet at y = 0 ═════
export const LOOK = {
  coat: { coat: ['#eba524', '#ffeaa2', '#8a4a12'], legs: ['#1a2352', '#5a78d0', '#0b1030'], shoe: '#0d1233', hair: '#121844', skin: ['#b9805a', '#f2c48e', '#6a4032'] },
  you: { coat: ['#e4702f', '#ffd2a6', '#7a3417'], legs: ['#1a2352', '#5a78d0', '#0b1030'], shoe: '#0d1233', hair: '#121844', skin: ['#b9805a', '#f2c48e', '#6a4032'] },
  indigo: { coat: ['#1b2560', '#ffd97e', '#0c1238'], legs: ['#111842', '#c99a4a', '#090d28'], shoe: '#080b22', hair: '#0b1030', skin: ['#6a4536', '#ffd99a', '#38242c'] },
  plum: { coat: ['#3a2c66', '#ffd97e', '#1b1440'], legs: ['#141b48', '#c99a4a', '#0a0e2c'], shoe: '#080b22', hair: '#0d0f2e', skin: ['#7a5140', '#ffd99a', '#3c2730'] },
  slate: { coat: ['#2c4380', '#ffe0a0', '#131f4c'], legs: ['#111842', '#c99a4a', '#090d28'], shoe: '#080b22', hair: '#1a1230', skin: ['#8a5c45', '#ffd99a', '#43292c'] },
};
// flat silhouette in one colour (shadows, far crowds): person(…, {look: flatLook('#0a1136')})
export const flatLook = (c) => memo('flat' + c, () => ({ coat: [c, c, c], legs: [c, c, c], shoe: c, hair: c, skin: [c, c, c], flat: true, card: c }));
// cardboard box, front view, top edge at y = 0, centred. items: plant, paper, pens. open: flaps
export function box(ctx, x, y, w, h, { items = 1, fill = 1, open = .24, look = null, l = 1, r = 1, tilt = 0, t = 0, shade = .55 } = {}) {
  const f = look?.flat ? look.card : null, A = f || P.card, n = f ? null : 1; ctx.save(); ctx.translate(x, y); if (tilt) ctx.rotate(tilt); const d = h * open, hw = w / 2;
  form(ctx, [[-hw, 0], [hw, 0], [hw * .84, -d], [-hw * .84, -d]], f || '#3d2618', n && sh(0, -d, 0, d * .4, '#7d5637', .9));
  if (items && !f && fill > .01) { ctx.save(); if (fill < 1) { ctx.beginPath(); ctx.rect(-w, -h * 2, 2 * w, 2 * h + 2); ctx.clip(); ctx.translate(0, (1 - fill) * h * .8); } const g = (a, b) => (c) => blob(c, [[a, 4, 1], [a + (b - a) * .35 - 9, -h * .42], [b, -h * (.62 + .06 * Math.sin(t * .9 + b))], [a + (b - a) * .55 + 11, -h * .30]]); for (const [a, b] of [[-w * .20, -w * .40], [-w * .19, -w * .29], [-w * .18, -w * .16], [-w * .17, -w * .05], [-w * .16, -w * .47]]) form(ctx, g(a, b), '#1f4a4c', sh(b - 14, -h * .6, b + 20, -h * .2, '#7fb58d', .8));
    form(ctx, [[w * .07, 4], [w * .02, -h * .46], [w * .30, -h * .52], [w * .34, 4]], P.cream, sh(w * .34, 0, w * .1, 0, '#a89f94', .7)); form(ctx, [[w * .20, 4], [w * .20, -h * .36], [w * .41, -h * .38], [w * .40, 4]], '#d9cfb8', sh(w * .42, 0, w * .24, 0, '#8c7f78', .7)); for (const q of [.30, .37]) form(ctx, [[w * q, 4], [w * (q + .06), -h * .66], [w * (q + .085), -h * .65], [w * (q + .035), 4]], '#141b48'); ctx.restore(); }
  if (items && f) { form(ctx, (c) => blob(c, [[-w * .42, 2], [-w * .46, -h * .5], [-w * .2, -h * .66], [-w * .02, -h * .4], [0, 2]]), f); form(ctx, [[w * .04, 4], [w * .02, -h * .5], [w * .38, -h * .5], [w * .40, 4]], f); }
  form(ctx, [[-hw, 0], [hw, 0], [hw * .97, h], [-hw * .97, h]], A, n && sh(0, -h * .1, 0, h * 1.25, P.cardDark, shade), n && l ? sh(-hw, 0, -hw + w * .16, 0, P.cardLit, l) : null, n && r ? sh(hw, 0, hw - w * .16, 0, P.cardLit, r) : null);
  if (n) { ctx.fillStyle = rgba('#e9cf9f', .55); ctx.fillRect(-w * .045, 0, w * .09, h * .34); ctx.fillStyle = '#4a2f20'; ctx.beginPath(); ctx.roundRect(-w * .11, h * .46, w * .22, h * .13, h * .06); ctx.fill(); ctx.fillStyle = rgba('#fff0c4', .55); ctx.fillRect(-hw, 0, w, h * .018); }
  ctx.restore();
}
// head: every view from one shape. origin = middle of the head; turn = −1 (profile left) … 0 (front) … 1 (profile right), so a head can really turn; nod −1…1 (down/up); back = seen from behind
const HEAD = {
  face: [[[0, -62], [36, -46], [45, -8], [41, 12], [31, 42], [0, 60], [-31, 42], [-41, 12], [-45, -8], [-36, -46]], [[8, -62], [44, -46], [47, -16], [60, 4], [49, 21], [41, 53], [6, 50], [-14, 28], [-20, -4], [-16, -46]]],
  short: [[[-51, 16], [-60, -26], [-44, -66], [-6, -84], [36, -74], [59, -34], [52, 10], [45, -8], [30, -36], [4, -26], [-20, -34], [-40, -10]], [[-40, 36], [-68, -6], [-60, -56], [-16, -88], [34, -78], [57, -48], [51, -34], [40, -38], [24, -36], [7, -18], [2, 8], [-12, 18]]],
  bob: [[[-58, 44], [-68, -10], [-50, -64], [-6, -86], [42, -74], [66, -18], [58, 44], [42, 50], [40, -30], [2, -34], [-36, -32], [-40, 50]], [[-46, 62], [-80, 0], [-64, -58], [-14, -90], [36, -80], [58, -46], [52, -32], [40, -36], [22, -34], [8, -6], [10, 44], [-18, 60]]],
  curl: [[[-60, 6], [-76, -30], [-58, -72], [-22, -96], [24, -98], [62, -72], [78, -28], [60, 8], [46, -10], [16, -38], [-20, -40], [-42, -10]], [[-46, 30], [-82, -6], [-76, -60], [-30, -100], [26, -98], [60, -72], [64, -42], [50, -34], [26, -38], [8, -18], [2, 8], [-16, 18]]],
};
const BACKHAIR = [[0, -88], [32, -83], [54, -60], [61, -22], [56, 8], [44, 30], [35, 62], [0, 68], [-35, 62], [-44, 30], [-56, 8], [-61, -22], [-54, -60], [-32, -83]];
function headF(ctx, look, hair, turn, nod, { l, r, hood = 0, back = 0 }) {
  const sg = turn < 0 ? -1 : 1, q = Math.min(1, Math.abs(turn)), K = look.skin, f = look.flat, hc = look.hair, hl = f ? hc : mixHex(hc, look.coat[1], .6), kind = HEAD[hair] ? hair : 'short', dy = -nod * 8, face = HEAD.face, tilt = -nod * .16 * q;
  const P2 = (S, k = 1) => S[0].map((p, i) => { const u = sg > 0 ? p : S[0][i]; return [mix(u[0], S[1][i][0], q) * sg, mix(u[1], S[1][i][1], q) + dy * k * (1 - q)]; });
  ctx.save(); ctx.rotate(tilt * sg);
  if (hood > 0) form(ctx, (c) => blob(c, [[-8 * q * sg, -104], [62, -82], [82, -14], [74, 52], [42, 90], [-42, 90], [-74, 52], [-82, -14], [-62, -82]]), look.coat[2], !f && l && sh(-84, 0, -40, 0, look.coat[1], l), !f && r && sh(84, 0, 40, 0, look.coat[1], r));
  if (back > 0 && back < 1) {          // turning away: the hair closes over the cheek (lost profile), the ears come round
    const F = P2(face), e = s2(back), M = morph(even(P2(HEAD[kind], .4)), even(BACKHAIR), e); for (const s of [-1, 1]) if (e > .5) form(ctx, (c) => c.ellipse(s * mix(40, 57, e), 4, 10 * (2 * e - 1), 17, s * .15, 0, 7), K[0], !f && (s < 0 ? l : r) && sh(s * 68, 0, s * 52, 0, K[1], s < 0 ? l : r));
    form(ctx, (c) => blob(c, F), K[0], !f && sh(0, -66, 0, 34, K[2], .8, 1.3), !f && l && sh(-48 + 8 * q * sg, 0, -20, 0, K[1], l * .9), !f && r && sh(48 + 14 * q * sg, 0, 20, 0, K[1], r * .9));
    form(ctx, M, hc, !f && sh(0, 74, 0, 10, mixHex(hc, '#000010', .5), .8 * e), !f && l && sh(-65, 0, -34, 0, hl, l), !f && r && sh(65, 0, 34, 0, hl, r), !f && sh(0, -92, 0, -58, hl, .42 * Math.max(l, r))); }
  else if (back) { if (nod > 0) { ctx.translate(0, 11 * nod); ctx.scale(1 + .015 * nod, 1 - .07 * nod); } for (const s of [-1, 1]) form(ctx, (c) => c.ellipse(s * 57, 4, 10, 17, s * .15, 0, 7), K[0], !f && sh(0, 24, 0, -14, K[2], .8), !f && (s < 0 ? l : r) && sh(s * 68, 0, s * 52, 0, K[1], s < 0 ? l : r));
    form(ctx, (c) => blob(c, BACKHAIR), hc, !f && sh(0, 74, 0, 10, mixHex(hc, '#000010', .5), .8), !f && l && sh(-63, 0, -34, 0, hl, l), !f && r && sh(63, 0, 34, 0, hl, r), !f && sh(0, -92, 0, -56, hl, .35 * Math.max(l, r))); }
  else { const F = P2(face); form(ctx, (c) => blob(c, F), K[0], !f && sh(0, -66, 0, 34, K[2], .8, 1.3), !f && l && sh(-48 + 8 * q * sg, 0, -20, 0, K[1], l * .9), !f && r && sh(48 + 14 * q * sg, 0, 20, 0, K[1], r * .9)); }
  if (hair === 'bun') form(ctx, (c) => c.ellipse(-sg * q * 58, -98 + q * 26, 32, 28, 0, 0, 7), hc, !f && l && sh(-34 - sg * q * 58, -110, -sg * q * 58, -96, hl, l), !f && r && sh(34 - sg * q * 58, -110, 4 - sg * q * 58, -96, hl, r));
  if (hood < 1 && !back) form(ctx, (c) => blob(c, P2(HEAD[kind], .4)), hc, !f && l && sh(-68, -10, -34, 0, hl, l), !f && r && sh(68, -10, 34, 0, hl, r), !f && sh(0, -92, 0, -60, hl, .5 * Math.max(l, r)));
  if (hood > 0) { const o = 26 * q * sg; form(ctx, (c) => { blob(c, [[-10 * q * sg, -110], [64, -86], [86, -14], [76, 54], [44, 94], [-44, 94], [-76, 54], [-86, -14], [-64, -86]]); if (!back) blob(c, [[o, -66], [-34 + o, -48], [-46 + o, -4], [-36 + o, 44], [o, 68], [36 + o, 44], [46 + o, -4], [34 + o, -48]]); }, look.coat[0], !f && sh(0, -110, 0, 110, look.coat[2], .45), !f && l && sh(-88, 0, -50, 0, look.coat[1], l), !f && r && sh(88, 0, 50, 0, look.coat[1], r)); }
  if (look.hat) look.hat(ctx, { turn, q, sg, back, l, r, flat: f });
  ctx.restore();
}
// ── shared parts ──
const legShape = (c, look, pts, rad, { l, r, dk = [0, -330, 0, -170] }) => { const o = limb(pts, rad), f = look.flat, x = pts[2][0]; form(c, o, look.legs[0], !f && l && sh(x - 48, 0, x - 26, 0, look.legs[1], l * .7), !f && r && sh(x + 48, 0, x + 26, 0, look.legs[1], r * .7), !f && sh(...dk, look.legs[2], .9)); };
// a small loose fist, +x = where the arm points. The thumb lies on the inner side of a hanging hand and on top of a hand that reaches out
const handShape = (c, look, X, Y, a = 0, s = 1, k = 1) => {
  const K = look.skin, f = look.flat, v = clamp(s * Math.abs(Math.sin(a)) - 1.7 * Math.cos(a), -1, 1); c.save(); c.translate(X, Y); c.rotate(a); c.scale(k, k);
  form(c, (q) => blob(q, [[-21, -14], [0, -20], [20, -17], [29, -6], [27, 8], [16, 18], [-4, 20], [-21, 13]]), K[0], !f && sh(-20 * s, 0, 20 * s, 0, K[1], .7), !f && sh(30, 0, 8, 0, K[2], .55), !f && sh(0, -22 * v, 0, 10 * v, K[2], .35));
  form(c, (q) => blob(q, [[-14, 6 * v], [-4, 19 * v], [11, 24 * v], [19, 19 * v], [14, 10 * v], [2, 5 * v]]), K[0], !f && sh(0, 26 * v, 0, 8 * v, K[1], .8), !f && sh(20, 0, 4, 0, K[2], .3)); c.restore();
};
// hand lantern (amber): the light a person carries. origin = handle
export function lantern(ctx, x, y, s, t, { glow = 1 } = {}) { scaled(ctx, x, y, s, (c) => { c.strokeStyle = '#2a1c18'; c.lineWidth = 7; c.beginPath(); c.arc(0, 26, 24, Math.PI, 0); c.stroke(); if (glow) halo(c, 0, 74, 420 * glow, P.amber, .75 + .05 * Math.sin(t * 5.1) + .04 * Math.sin(t * 8.3)); form(c, (q) => q.roundRect(-30, 30, 60, 84, 10), P.g1, sh(0, 120, 0, 40, P.amber, .8)); form(c, (q) => { q.roundRect(-36, 20, 72, 14, 4); q.roundRect(-38, 110, 76, 16, 4); q.rect(-32, 30, 6, 84); q.rect(26, 30, 6, 84); }, '#2a1c18'); halo(c, 0, 74, 60, P.g0, .9, { grain: 0 }); }); }
// personF: seen from the front (walks towards us, stands, sits) or from behind (back: 1). ph = walk cycle (1 = two steps), amp = how much of the walk (0 stands), sit 0..1,
// arms: 'box' | 'phone' | 'down' | 'pocket' | 'lamp' (right hand holds a lantern out) | 'reach' (right arm up) | 'up' (both arms, raise 0 hanging … 1 over the head, [left, right] of the screen) | 'none' (the scene draws them), turn/nod = head, wind = flare of the coat, l/r = rim light on the
// left/right edge 0..1, shade = depth of the front shadow, hood 0|1, items = things in the box, raise 0..1 = how high lamp / reach go
export function personF(ctx, x, y, h, { t = 0, ph = 0, amp = 0, sit = 0, arms = 'box', turn = 0, nod = 0, wind = 0, look = LOOK.coat, hair = 'short', l = 1, r = 1, shade = .55, hood = 0, back = 0, items = 1, boxW = 262, lean = 0, raise = .6, hold = 1, noBox = 0, away = 1, short = look.short ?? 0 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const w = 2 * Math.PI * ph, f = look.flat, K = look.coat, br = 3 * Math.sin(t * 1.9), by = amp * (7 - 15 * Math.abs(Math.sin(w))) + sit * 214 - br * .6, sx = -11 * amp * Math.sin(w) + lean, rot = .012 * amp * Math.sin(w), rim = (s) => (s < 0 ? l : r);
    const leg = (i) => { const s = i ? 1 : -1, W2 = w + i * Math.PI, d = amp * Math.cos(W2) * (back ? -1 : 1), li = amp * Math.max(0, -Math.sin(W2)), fx = s * mix(45, 74, sit) + sx * .2 + s * li * 5, fy = 28 * d - 62 * li + sit * 40, z = 1 + .1 * d + .08 * sit;
      const hip = [s * mix(46, 60, sit) + sx * .8, mix(-470, -300, sit) + by * (1 - sit)], kn = [s * mix(49, 84, sit) + s * li * 9, mix(-262, -226, sit) + 10 * d - 48 * li];
      legShape(c, look, [hip, kn, [fx, fy - 40]], [58, mix(45, 50, sit), 31], { l, r, dk: [0, mix(-330, -120, sit), 0, mix(-170, -40, sit)] });
      form(c, (q) => blob(q, [[fx - 22 * z, fy - 48 * z], [fx + 22 * z, fy - 48 * z], [fx + 35 * z, fy - 16 * z], [fx + 33 * z, fy + 3], [fx, fy + 7], [fx - 33 * z, fy + 3], [fx - 35 * z, fy - 16 * z]]), look.shoe, !f && l && sh(fx - 36, 0, fx - 18, 0, K[1], l * .55), !f && r && sh(fx + 36, 0, fx + 18, 0, K[1], r * .55)); };
    const rear = (Math.cos(w) > 0 ? 1 : 0) ^ (back ? 1 : 0); leg(rear); leg(1 - rear);
    c.save(); c.translate(sx, by); c.rotate(rot);
    const hl = 13 * amp * Math.sin(w - .7) - 46 * wind + 2.5 * Math.sin(t * 1.3), hr = 13 * amp * Math.sin(w - .7) - 20 * wind + 2.5 * Math.sin(t * 1.3 + 1), hy = mix(mix(-292, -452, sit), -446, short), hm = mix(mix(172, 196, sit), 116, short), hq = [mix(mix(140, 152, sit), 114, short), mix(mix(-420, -510, sit), -520, short)], up = amp * 8 * Math.cos(2 * w - .6);
    if (hood < 1 && !back) form(c, (q) => blob(q, [[-94, -792], [-86, -846], [-40, -872], [40, -872], [86, -846], [94, -792], [0, -760]]), K[2], !f && l && sh(-96, -840, -50, -820, K[1], l * .9), !f && r && sh(96, -840, 50, -820, K[1], r * .9));
    // the coat; seated it spreads over the thighs
    form(c, (q) => blob(q, [[-44, -842], [-108, -806], [-124, -716], [-118, -572 + sit * 20], [-hq[0] + hl * .4, hq[1]], [-hm + hl, hy - up, 1], [-90 + hl, hy + 14 + sit * 20 - up * .4], [hl * .5, hy + 6 - sit * 16], [90 + hr, hy + 14 + sit * 20 + up * .4], [hm + hr, hy + up, 1], [hq[0] + hr * .4, hq[1]], [118, -572 + sit * 20], [124, -716], [108, -806], [44, -842]]),
      K[0], !f && orb(0, -560, 330, K[2], shade), !f && sh(0, hy + 20, 0, hy - 190, K[2], shade * .75), !f && l && sh(-hm + hl - 4, -560, -hm + 62 + hl * .5, -560, K[1], l), !f && r && sh(hm + hr + 4, -560, hm - 62 + hr * .5, -560, K[1], r));
    if (sit > 0 && !f) for (const s of [-1, 1]) form(c, (q) => q.ellipse(s * 86, -446, 66 * sit, 46 * sit, s * .12, 0, 7), K[0], sh(0, -394, 0, -452, K[2], shade), sh(0, -496, 0, -462, K[1], .75), orbIn(s * 86, -446, 70, K[2], .5));   // knees under the coat, foreshortened thighs
    if (!f) { c.save(); c.globalAlpha *= .8; c.strokeStyle = K[2]; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(4, back ? -640 : -800); c.quadraticCurveTo(10, -560, 6 + hl * .3, hy + 4 - sit * 40); c.stroke(); if (!back && short < .5) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 42, hy - 132 + sit * 40); c.lineTo(s * 98 + hl * .2, hy - 122 + sit * 40); c.stroke(); } c.restore(); }
    if (look.over) look.over(c, back ? 'B' : 'F', { l, r, hem: hy, sit, flat: f, hl, hr });
    const hd = () => { form(c, (q) => { q.moveTo(-21, -880); q.lineTo(21, -880); q.lineTo(30, -826); q.lineTo(-30, -826); }, look.skin[2]); if (!f && hood < 1 && !back) form(c, (q) => blob(q, [[-34, -846, 1], [0, -800], [34, -846, 1], [22, -836], [0, -822], [-22, -836]]), look.legs[0]);
      c.save(); c.translate(turn * 6, -922 + amp * 3 * Math.sin(2 * w - .5)); c.rotate(-rot * 1.4 + .012 * Math.sin(t * .8)); headF(c, look, hair, turn, nod, { l, r, hood, back: back ? away : 0 }); c.restore();
      if (hood < 1 && back) form(c, (q) => blob(q, [[-92, -830], [0, -850], [92, -830], [84, -756], [36, -690], [0, -672], [-36, -690], [-84, -756]]), K[0], !f && sh(0, -676, 0, -800, K[2], .8), !f && l && sh(-94, 0, -50, 0, K[1], l), !f && r && sh(94, 0, 50, 0, K[1], r));   // hood hanging down the back
      else if (hood < 1) for (const s of [-1, 1]) form(c, (q) => blob(q, [[s * 30, -850], [s * 74, -838], [s * 88, -796], [s * 60, -762], [s * 14, -756], [s * 34, -800]]), K[0], !f && sh(0, -760, 0, -850, K[2], .6), !f && rim(s) && sh(s * 92, -810, s * 50, -806, K[1], rim(s))); };
    const A = look.arms || K, arm = (s, el, ha, cuff = 33, sho = [98, -768]) => form(c, limb([[s * sho[0], sho[1]], el, ha], [47, 45, cuff]), A[0], !f && sh(s * 40, -640, s * 160, -640, A[2], shade * .9), !f && rim(s) && sh(s * 206, el[1], s * 140, el[1] + 10, A[1], rim(s)));
    const bb = -9 * amp * Math.abs(Math.sin(w - .35)), hand = (X, Y, a, s) => handShape(c, look, X, Y, a, s), down = (s) => { const sw = amp * 30 * Math.sin(w) * s; arm(s, [s * 138, -606], [s * 134, -466 + sw * .5], 31); hand(s * 134, -440 + sw * .5, Math.PI / 2, s); };
    if (arms === 'box') { const q = boxW / 2, v = hold, B = () => { if (!noBox) box(c, 0, -694 + bb, boxW, boxW * .66, { items, look: f ? look : null, l: l * .7, r: r * .7, t, shade: shade + .1 }); for (const s of [-1, 1]) hand(s * mix(134, q - 18, v), mix(-440, -534 + bb, v), s * mix(Math.PI / 2, -.35, v), s); }; if (back) B(); hd(); for (const s of [-1, 1]) arm(s, [s * mix(138, q + 30, v), mix(-606, -622 + bb * .4, v)], [s * mix(134, q - 6, v), mix(-466, -546 + bb, v)], mix(31, 33, v)); if (!back) B(); }
    else if (arms === 'phone') { hd(); if (!f) { c.save(); c.globalAlpha *= .9; halo(c, 0, -850, 190, P.c1, .50, { grain: .15 }); halo(c, 0, -720, 210, P.c1, .55, { grain: .15 }); c.restore(); } for (const s of [-1, 1]) arm(s, [s * 146, -604], [s * 58, -650], 30); form(c, (q) => q.roundRect(-38, -758, 76, 138, 13), f ? K[0] : '#dfe6f2', !f && sh(0, -600, 0, -740, '#7f8fc0', .85), !f && sh(44, 0, 20, 0, '#ffe3a6', .6 * r)); if (!f) { c.fillStyle = '#1a2358'; c.beginPath(); c.arc(-20, -738, 8, 0, 7); c.fill(); } for (const s of [-1, 1]) handShape(c, look, s * 40, -652, s * -1.15, s, .92); }
    else if (arms === 'pocket') { for (const s of [-1, 1]) arm(s, [s * 158, -606], [s * 108, -478], 36); hd(); }
    else if (arms === 'lamp') { down(-1); const el = mix(-600, -742, raise), hx = mix(196, 236, raise), hy2 = mix(-560, -880, raise); hd(); arm(1, [184, el], [hx, hy2], 30); hand(hx + 4, hy2 - 22, -Math.PI / 2, 1); lantern(c, hx + 6, hy2 - 26, .95, t); }
    else if (arms === 'reach') { down(-1); const el = [mix(170, 158, raise), mix(-640, -900, raise)], ha = [mix(210, 176, raise), mix(-560, -1060, raise)]; hd(); arm(1, el, ha, 28); hand(ha[0] + 2, ha[1] - 26, -Math.PI / 2, 1); }
    else if (arms === 'none') hd();
    else if (arms === 'up') { const hi = Array.isArray(raise) ? raise : [raise, raise]; hd(); [-1, 1].forEach((s, i) => { const q = clamp(hi[i]); if (q <= 0) { down(s); return; } const a = mix(.24, 2.62, q), b = mix(-.03, 3.24, q) + .25 * Math.sin(Math.PI * q), el = [s * (98 + 167 * Math.sin(a)), -768 + 167 * Math.cos(a)], ha = [el[0] + s * 140 * Math.sin(b), el[1] + 140 * Math.cos(b)]; const c0 = [(s * 98 + ha[0]) / 2, (-768 + ha[1]) / 2], g = Math.atan2(ha[1] + 768, ha[0] - s * 98) - s * Math.PI / 2, nx = Math.cos(g), ny = Math.sin(g), v = s2(q * 3); form(c, limb([[s * 98, -768], el, ha], [47, 45, 30]), A[0], !f && sh(c0[0] - nx * 62, c0[1] - ny * 62, c0[0] + nx * 10, c0[1] + ny * 10, A[2], shade * 1.1), !f && rim(s) && sh(c0[0] + nx * 58, c0[1] + ny * 58, c0[0] - nx * 4, c0[1] - ny * 4, A[1], rim(s) * v), !f && v < 1 && rim(s) && sh(s * 206, el[1], s * 140, el[1] + 10, A[1], rim(s) * (1 - v))); hand(ha[0] + s * 26 * Math.sin(b), ha[1] + 26 * Math.cos(b), Math.atan2(Math.cos(b), s * Math.sin(b)), s); }); }
    else { down(-1); down(1); hd(); }
    c.restore();
  });
}

// ── side view ──
export const STRIDE = .60;                                   // one walk cycle (two steps) covers this × body height: ph = distance / (STRIDE * h), then the feet do not slide
const footPath = (p) => { const S = 180; if (p < .6) { const u = p / .6; return [mix(S, -S, u), u < .12 ? (1 - u / .12) * 8 : u > .72 ? 58 * ((u - .72) / .28) ** 1.6 : 0, u < .16 ? -.34 * (1 - u / .16) : u > .7 ? .85 * ((u - .7) / .3) ** 1.3 : 0]; } const q = (p - .6) / .4, e = s2(q); return [mix(-S, S, e), mix(58, 8, q) + 44 * Math.sin(Math.PI * q) * (1 - q * .4), mix(.85, -.34, Math.min(1, q * 1.25))]; };
const ik = (hx, hy, ax, ay, L1, L2, dir) => { const dx = ax - hx, dy = ay - hy, D = Math.min(Math.hypot(dx, dy), L1 + L2 - 1), a = Math.atan2(dy, dx), b = Math.acos(clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)); return [hx + Math.cos(a - b * dir) * L1, hy + Math.sin(a - b * dir) * L1]; };
// personS: side view, faces right (flip: true faces left). ph/amp = walk (see STRIDE), sit 0..1 (thighs level, seat at y = −265), arms: 'box' | 'down' | 'desk' | 'pull' | 'open' (shrug),
// look back: turn 1 (ahead) … 0 (to us) … −1 (behind him). l/r = rim light on his left/right side of the SCREEN before flipping
export function personS(ctx, x, y, h, { t = 0, ph = 0, amp = 0, sit = 0, arms = 'box', turn = 1, nod = 0, look = LOOK.coat, hair = 'short', l = 1, r = .4, shade = .5, hood = 0, items = 1, lean = 0, wind = 0, flip = false, act = 0, boxH = 158, fill = 1, tip = 0, front = 0, bow = 0, dip = 0, low = 0, hold = 1, noBox = 0, away = 0, rest = null, short = look.short ?? 0 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => { const M0 = rest && c.getTransform();
    const f = look.flat, K = look.coat, w = 2 * Math.PI * ph, br = 3 * Math.sin(t * 1.8), bob = amp * (6 - 13 * Math.abs(Math.cos(w))), hip = [mix(0, -30, sit), mix(-502, -292, sit) + bob + (1 - sit) * 8 * amp + dip], D2 = sit * 214 + dip, ho = 1 - hold, lx = 26 * low, ly = 196 * low;
    const pose = (i) => { const p = ((ph + i * .5) % 1 + 1) % 1, [fx, fy, fr] = footPath(p), a = [mix(mix(i ? 16 : -14, 0, amp), 0, sit), 0]; return { fx: mix(mix(a[0] + (i ? 22 : -26) * (1 - amp), 176 + i * 26, sit), fx, amp), fy: mix(0, -fy, amp), fr: fr * amp }; };
    const leg = (i, far) => { const { fx, fy, fr } = pose(i), ax = fx - 6 + Math.sin(fr) * 34, ay = fy - 46 - Math.max(0, fr) * 12, kn = ik(hip[0], hip[1], ax, ay, 238, 224, 1), L2 = far && !f ? { ...look, legs: [mixHex(look.legs[0], look.legs[2], .7), look.legs[1], look.legs[2]] } : look;
      legShape(c, L2, [[hip[0], hip[1] + 20], kn, [ax, ay]], [66, 47, 31], { l: 0, r: 0, dk: [0, -400, 0, -170] }); if (!f && l && sit < .5) form(c, limb([[hip[0], hip[1] + 20], kn, [ax, ay]], [66, 47, 31]), null, sh(Math.min(kn[0], ax) - 50, 0, Math.min(kn[0], ax) - 18, 0, look.legs[1], l * (far ? .3 : .6)));
      c.save(); c.translate(ax, ay + 46 - 4); c.rotate(fr); form(c, (q) => blob(q, [[-30, -44, 1], [20, -46], [44, -26], [78, -16], [84, 0], [70, 5, 1], [-34, 5, 1], [-38, -14]]), look.shoe, !f && l && sh(-40, -20, 0, -20, K[1], l * .5), !f && sh(40, -50, 40, -18, look.legs[1], .35)); c.restore(); return kn; };
    const kf0 = leg(1, true), kn0 = leg(0, false);
    c.save(); c.translate(lean * -40 + hip[0], bob + D2 - br * .5); c.rotate(lean * .10 + .010 * amp * Math.sin(2 * w));
    const fr = Math.max(kf0[0], kn0[0]) - hip[0], bk2 = Math.min(kf0[0], kn0[0]) - hip[0], sw = 10 * Math.sin(w * 2 - .8) * amp + 3 * Math.sin(t * 1.4), hy = mix(mix(-288, -452, sit), -442, short), fx = mix(mix(104 + Math.max(0, fr - 40) * .55 * amp, 226, sit), 82 + 70 * sit, short), bx = mix(mix(-126 + Math.min(0, bk2 + 20) * .7 * amp - wind * 90, -104, sit), -94, short), A = look.arms || K;
    const farArm = () => { if (arms === 'box') form(c, limb([[10 - 10 * ho, -764], [mix(60, -6, ho) + lx * .6, -622 + ly * .42], [mix(176, 22, ho) + lx, mix(-566, -486, ho) + ly]], [42, 40, 30]), A[2]); else if (arms === 'down') { const a = Math.sin(w) * amp; form(c, limb([[0, -764], [-6 + a * 70, -616], [22 + a * 128, -486 - Math.abs(a) * 26]], [42, 38, 28]), A[2]); handShape(c, look, 26 + a * 142, -462 - Math.abs(a) * 30, 1.3 - a * .5, 1); } else if (arms === 'open') { form(c, limb([[14, -764], [120, -660], [mix(190, 268, act), mix(-592, -752, act)]], [42, 38, 27]), A[2]); handShape(c, look, mix(212, 288, act), mix(-592, -776, act), -1.0 * act, 1, 1); } else if (arms === 'desk') form(c, limb([[14, -764], [80, -626], [230, -590]], [42, 38, 27]), A[2]); };
    if (bow) {      // he bends from the hip: the skirt of the coat hangs on, the upper body turns forward
      form(c, (q) => blob(q, [[-46, -556], [-92, -452], [bx + sw, hy, 1], [-20, hy + 16], [fx + sw * .6, hy + 4, 1], [90, -440], [74, -556]]), K[0], !f && sh(120, -460, -40, -480, K[2], shade * (1 - front)), !f && sh(0, hy + 26, 0, hy - 170, K[2], shade * .7), !f && l && sh(Math.min(bx, -100) - 4, -560, -46, -560, K[1], l), !f && r && sh(Math.max(fx, 100) + 6, -560, 52, -560, K[1], r)); c.translate(0, -474); c.rotate(bow); c.translate(0, 474); }
    farArm();
    if (hood < 1) form(c, (q) => blob(q, [[-30, -862], [-78, -850], [-98, -800], [-84, -742], [-40, -724], [0, -770]]), K[0], !f && sh(0, -730, 0, -850, K[2], .75), !f && l && sh(-100, 0, -58, 0, K[1], l));
    form(c, (q) => blob(q, bow ? [[-34, -842], [-80, -790], [-88, -690], [-80, -590], [-92, -490], [-44, -436], [44, -436], [88, -490], [78, -590], [76, -700], [58, -790], [26, -842]] : [[-34, -842], [-80, -790], [-88, -690], [-78, -590], [-96, mix(-460, -520, sit)], [bx + sw, hy, 1], [mix(-20, 60, sit), hy + 16 - sit * 14], [fx + sw * .6, hy + 4 - sit * 6, 1], [mix(88 + Math.max(0, fr - 60) * .6 * amp, 178, sit), mix(-440, -536, sit)], [78, -590], [76, -700], [58, -790], [26, -842]]), K[0], !f && sh(120, -560, -40, -580, K[2], shade * (1 - front)), !f && front > 0 && sh(-136, -520, 46, -560, K[2], shade * front), !f && sh(0, hy + 26, 0, hy - 170, K[2], shade * .7), !f && l && sh(Math.min(bx, -100) - 4, -560, -46, -560, K[1], l), !f && r && sh(Math.max(fx, 100) + 6, -560, 52, -560, K[1], r));
    if (look.over) look.over(c, 'S', { l, r, hem: hy, sit, flat: f, fx, bx, sw });
    form(c, (q) => { q.moveTo(-24, -880); q.lineTo(20, -880); q.lineTo(28, -826); q.lineTo(-34, -826); }, look.skin[2]);
    c.save(); c.translate(mix(-4, 12, (turn + 1) / 2), -922 + amp * 3 * Math.sin(2 * w - .5)); c.rotate(lean * -.06 + .012 * Math.sin(t * .8) - bow * .35); headF(c, look, hair, turn, nod, { l, r, hood, back: away }); c.restore();
    if (hood < 1) form(c, (q) => blob(q, [[-34, -852], [34, -846], [58, -806], [40, -770], [-8, -764], [-52, -790]]), K[0], !f && sh(40, -764, -10, -846, K[2], .6), !f && l && sh(-56, 0, -20, 0, K[1], l * .8));
    const near = (el, ha, cuff = 31) => { const o = limb([[-10, -762], el, ha], [50, 46, cuff]), m = Math.min(...o.map((q) => q[0])); form(c, o, A[0], !f && sh(m + 150, el[1], m + 40, el[1] - 20, A[2], shade * .9 * (1 - front * .8)), !f && front > 0 && sh(m - 10, el[1] - 60, m + 70, el[1], A[2], shade * .8 * front), !f && l && sh(m - 4, 0, m + 34, 0, A[1], l)); };
    if (arms === 'box') { const b = -8 * amp * Math.abs(Math.cos(w - .4)), bw = 206; c.save(); c.translate(0, b); c.save(); c.translate(150 + lx, -552 + ly); c.rotate(tip - bow); c.translate(-150, 552); if (rest) { c.setTransform(M0); box(c, rest[0], rest[1], bw, boxH, { items, fill, look: f ? look : null, l: 0, r: r * .8, t, shade: shade + .12 }); } else if (!noBox) box(c, 196, -562 - boxH + 26, bw, boxH, { items, fill, open: .24 + Math.max(0, tip) * .55, look: f ? look : null, l: 0, r: r * .8, t, shade: shade + .12 }); c.restore(); near([mix(18, -12, ho) + lx * .5, -606 - 6 * ho + ly * .45], [mix(150, 8, ho) + lx, mix(-552, -480, ho) + ly]); handShape(c, look, mix(172, 12, ho) + lx, mix(-548, -456, ho) + ly, mix(.1, 1.3, ho) - bow * .6, 1); c.restore(); }
    else if (arms === 'down') { const a = -Math.sin(w) * amp; near([-12 + a * 74, -612], [8 + a * 132, -480 - Math.abs(a) * 26]); handShape(c, look, 12 + a * 146, -456 - Math.abs(a) * 30, 1.3 - a * .5, 1); }
    else if (arms === 'pull') { near([66, -640], [170, -676], 30); handShape(c, look, 190, -680, 0, 1); }
    else if (arms === 'open') { const u = act; const el = [mix(60, 86, u), mix(-624, -640, u)], ha = [mix(186, 204, u), mix(-578, -742, u)]; near(el, ha, 28); if (!f && r) form(c, limb([[-10, -762], el, ha], [50, 46, 28]), null, sh(ha[0] + 34, ha[1] + 8, el[0] - 6, el[1] + 26, K[1], .85 * r), sh(ha[0] - 60, ha[1] - 60, ha[0] + 10, ha[1] + 20, K[0], .5)); handShape(c, look, mix(212, 222, u), mix(-580, -768, u), -1.1 * u, 1, 1.1); }
    else if (arms === 'desk') { near([46, -618], [208, -582], 29); handShape(c, look, 232, -580, .05, 1); }
    c.restore();
  }, 0, flip);
}
// personT: the same person while turning on the spot. u 0 = profile (side 1 faces right, −1 left) … 1 = front view, or back view with back: 1. The arms hang; both ends match
// personS({arms: 'down'}) and personF({arms: 'down', back}), so a figure can stop, turn and go on without a cut. The head leads. sit 0..1 sinks meanwhile
// back view only: phone 0..1 = the right hand comes up with a phone (its lit edge towards him; screen(c, up) draws something else in its place, origin = its middle, 64 × 140), look2 −1…1 = he looks to the left / right (lost profile)
export function personT(ctx, x, y, h, { t = 0, u = 0, side = 1, back = 0, sit = 0, look = LOOK.coat, hair = 'short', l = 1, r = .4, shade = .55, nod = 0, head = null, legs = 1, phone = 0, look2 = 0, screen = null, short = look.short ?? 0 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const f = look.flat, K = look.coat, e = s2(u), m = (a, b) => mix(a, b, e), dy = sit * 214 - 1.5 * Math.sin(t * 1.85), ns = (back ? 1 : -1) * side, X = (P2, k = side) => P2.map((p) => [p[0] * k, ...p.slice(1)]), M = (A, B, n = 90) => morph(even(A, n), even(B, n), e), hy = mix(mix(-290, back ? -484 : -452, sit), -444, short), A = look.arms || K, n1 = (v, w) => mix(v, w, short);
    if (legs) for (const near of [0, 1]) { const s = near ? ns : -ns, a = near ? -40 : 38, hp = [m(0, s * mix(46, 60, sit)), m(-482, mix(-470, -300, sit)) + dy * (1 - e) * .5], kn = [m(4 * side, s * mix(49, 84, sit)), m(-256, mix(-262, -226, sit))], an = [m((a - 6) * side, s * mix(45, 74, sit)), m(-46, -40)];
      legShape(c, look, [hp, kn, an], [m(66, 58), m(47, 45), 31], { l: l * e, r: r * e, dk: [0, -400, 0, -170] }); const fx = s * mix(45, 74, sit); form(c, M(X([[-30, -44, 1], [20, -46], [44, -26], [78, -16], [84, 0], [70, 5, 1], [-34, 5, 1], [-38, -14]]).map((p) => [p[0] + (a - 6) * side, p[1] - 4, p[2]]), [[fx - 22, -48], [fx + 22, -48], [fx + 35, -16], [fx + 33, 3], [fx, 7], [fx - 33, 3], [fx - 35, -16]], 48), look.shoe); }
    c.translate(0, dy); const arm = (near, a = 1) => { const s = near ? ns : -ns, pq = s > 0 ? s2(phone) * e : 0, lap = back ? s2(sit) * e : 0, hx = mix(m((near ? 12 : 26) * side, mix(134, 118, lap) * s), 178, pq), hy2 = mix(m(-456, mix(-440, -540, lap)), -706, pq), o = limb([[m((near ? -10 : 0) * side, 98 * s), -766], [mix(m((near ? -12 : -6) * side, 138 * s), 166, pq), mix(m(-613, -606), -590, pq)], [mix(m((near ? 8 : 22) * side, mix(134, 120, lap) * s), 176, pq), mix(m(-481, mix(-466, -556, lap)), -682, pq)]], [m(near ? 50 : 42, 47), m(near ? 46 : 38, 45), 31]), x0 = Math.min(...o.map((q) => q[0])), x1 = Math.max(...o.map((q) => q[0])); c.save(); c.globalAlpha *= a; form(c, o, near ? A[0] : mixHex(A[2], A[0], e), !f && sh(s < 0 ? x1 + 20 : x0 - 20, -640, s < 0 ? x1 - 80 : x0 + 80, -640, A[2], shade * .9), !f && l && s < 0 && sh(x0 - 4, 0, x0 + 40, 0, A[1], l * (near ? 1 : e)), !f && r && s > 0 && sh(x1 + 4, 0, x1 - 40, 0, A[1], r * (near ? 1 : e))); if (mix(1 - lap, 1, pq) > .02) handShape(c, look, hx, hy2, mix(Math.PI / 2, -Math.PI / 2, pq), s, mix(1 - lap, 1, pq)); c.restore(); };
    // the phone lies on his lap, hidden by his back, and comes out beside his shoulder; the hand is drawn over it
    if (back && phone > 0 && !f) { const pq = s2(phone) * e, lap = s2(sit) * e; c.save(); c.translate(mix(mix(134, 118, lap), 178, pq) + 2, mix(mix(-440, -540, lap), -706, pq) - 62); c.rotate(.10); halo(c, -30, -6, 170 * pq, P.c1, .75 * pq, { grain: .15 }); if (screen) screen(c, pq); else { form(c, (q) => q.roundRect(-33, -70, 64, 140, 14), '#141a48', sh(40, 0, -4, 0, '#e9a95c', .6 * r)); form(c, (q) => q.roundRect(-37, -70, 7, 140, 4), '#dff8ff'); c.fillStyle = '#0a0d2c'; c.beginPath(); c.roundRect(-14, -58, 24, 30, 8); c.fill(); c.fillStyle = '#e9c37e'; c.beginPath(); c.arc(-2, -50, 4, 0, 7); c.arc(-2, -37, 4, 0, 7); c.fill(); } c.restore(); }
    if (e < 1) arm(0); const O = M(X([[-34, -842], [-80, -790], [-88, -690], [-78, -590], [-96, mix(-460, -520, sit)], [n1(-126, -94), hy, 1], [-20, hy + 16], [n1(104, 82), hy + 4, 1], [88, -440 - 30 * short], [78, -590], [76, -700], [58, -790], [26, -842]]), [[-44, -842], [-108, -806], [-124, -716], [-118, -572], [n1(-140, -114), n1(mix(-420, -545, sit), -520)], [n1(-172, -116), hy, 1], [-90, hy + 14], [0, hy + 6], [90, hy + 14], [n1(172, 116), hy, 1], [n1(140, 114), n1(mix(-420, -545, sit), -520)], [118, -572], [124, -716], [108, -806], [44, -842]], 120), xa = Math.min(...O.map((q) => q[0])), xb = Math.max(...O.map((q) => q[0]));
    if (!back) form(c, (q) => blob(q, [[-94, -792], [-86, -846], [-40, -872], [40, -872], [86, -846], [94, -792], [0, -760]].map((p) => [p[0] * e + (1 - e) * -20 * side, p[1]])), K[2]);
    if (!back && e < 1) form(c, ((q) => blob(q, X([[-30, -862], [-78, -850], [-98, -800], [-84, -742], [-40, -724], [0, -770]].map((p) => [mix(p[0], p[0] * .4, e), p[1]])))), K[0], !f && sh(0, -730, 0, -850, K[2], .75), !f && (side > 0 ? l : r) && sh(-100 * side, 0, -58 * side, 0, K[1], side > 0 ? l : r));
    form(c, O, K[0], !f && orb(0, -560, 330, K[2], shade * e), !f && sh(120 * side, -560, -40 * side, -580, K[2], shade * (1 - e)), !f && sh(0, hy + 24, 0, hy - 180, K[2], shade * .72), !f && l && sh(xa - 4, -560, xa + 58, -560, K[1], l), !f && r && sh(xb + 4, -560, xb - 58, -560, K[1], r)); if (!f && e > .7) { c.save(); c.globalAlpha *= .8 * s2(lin(.7, 1, e)); c.strokeStyle = K[2]; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(4, back ? -640 : -800); c.quadraticCurveTo(10, -560, 6, hy + 4 - sit * 40); c.stroke(); if (!back) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 42, hy - 132 + sit * 40); c.lineTo(s * 98, hy - 122 + sit * 40); c.stroke(); } c.restore(); }
    if (look.over) { c.save(); c.translate(side * (1 - e) * 62, 0); c.scale(mix(.34, 1, e), 1); look.over(c, back ? 'B' : 'F', { l, r, hem: hy, sit, flat: f, hl: 0, hr: 0 }); c.restore(); }
    if (e > .5) arm(0, s2(lin(.5, 1, e)));
    form(c, (q) => { q.moveTo(m(-24 * side, -21), -880); q.lineTo(m(20 * side, 21), -880); q.lineTo(m(28 * side, 30), -826); q.lineTo(m(-34 * side, -30), -826); }, look.skin[2]); arm(1);
    const he = head ?? s2(lin(0, .82, u)); c.save(); c.translate(mix(12 * side, 0, he), -922); c.rotate(.012 * Math.sin(t * .8)); const w2 = back ? s2(Math.abs(look2)) : 0; headF(c, look, hair, w2 > 0 && he >= .98 ? Math.sign(look2) : back ? side : side * (1 - he), nod, { l, r, back: back ? Math.max(.001, he - .34 * w2) : 0 }); c.restore();
    if (back) form(c, M(X([[-34, -862], [-80, -848], [-98, -800], [-84, -744], [-40, -726], [36, -770], [52, -806], [30, -848]]), [[-92, -830], [0, -850], [92, -830], [84, -756], [36, -690], [0, -672], [-36, -690], [-84, -756]], 60), K[0], !f && sh(0, -676, 0, -830, K[2], .75), !f && l && sh(-98, 0, -50, 0, K[1], l), !f && r && sh(98, 0, 50, 0, K[1], r));
    else for (const s of [-1, 1]) form(c, M(X([[-34, -852], [34, -846], [58, -806], [40, -770], [-8, -764], [-52, -790]]), [[s * 30, -850], [s * 74, -838], [s * 88, -796], [s * 60, -762], [s * 14, -756], [s * 34, -800]], 40), K[0], !f && sh(0, -760, 0, -850, K[2], .6), !f && (s < 0 ? l : r) && sh(s * 92, -810, s * 50, -806, K[1], s < 0 ? l : r));
  });
}
// castShadow(ctx, S, X, Z, {h, light: [x, y, z], a, step, squeeze, tip}): the long shadow of a standing person with a box, thrown over the floor by the light (metres). squeeze 0..1 thins it to a
// line. tip: [x, y] on screen = where the top of the head lands: then the figure keeps its proportions (true perspective blows the head up; from a low camera it stops reading as a person)
// fig (with tip): fn(c) draws the figure itself, 1000 units high, feet at 0, in flatLook(dark): the shadow walks, turns and carries exactly what its owner does
const SHB = [[-.165, .285, 1], [-.122, .45], [-.128, .53, 1], [-.182, .53, 1], [-.182, .70, 1], [-.205, .79], [-.168, .765], [-.150, .845], [-.128, .758], [-.112, .795], [-.080, .815], [-.036, .832], [-.024, .850], [-.050, .885], [-.056, .935], [-.040, .980], [0, 1], [.040, .980], [.056, .935], [.050, .885], [.024, .850], [.036, .832], [.080, .815], [.116, .79], [.124, .715], [.182, .70, 1], [.182, .53, 1], [.128, .53, 1], [.122, .45], [.165, .285, 1], [0, .27]];
export function castShadow(ctx, S, X, Z, { h = 1.75, light = [0, 3.75, 5.2], a = 1, step = 0, squeeze = 0, col = '#141233', tip: tp = null, fig = null } = {}) {
  if (a <= 0) return; const [lx, ly, lz] = light, foot = S.fl(X, Z), kh = h * S.k(Z); if (tp && fig) { const n = Math.hypot(X - lx, Z - lz) || 1, sg = Z - lz < 0 ? 1 : -1, q = S.fl(X - (Z - lz) / n * sg * .2, Z + (X - lx) / n * sg * .2), w = kh * (1 - squeeze) / (.2 * S.k(Z)) / 1000; ctx.save(); ctx.globalAlpha *= a; ctx.transform((q[0] - foot[0]) * w, (q[1] - foot[1]) * w, -(tp[0] - foot[0]) / 1000, -(tp[1] - foot[1]) / 1000, foot[0], foot[1]); fig(ctx); ctx.restore(); return; } const ax = tp ? [tp[0] - foot[0], tp[1] - foot[1]] : null, L = tp ? Math.hypot(...ax) || 1 : 1;
  const P3 = tp ? (px, py, k = 1) => { const w = px * k * kh * (1 - squeeze) * (1 + .5 * py); return [foot[0] + ax[0] * py + ax[1] / L * w, foot[1] + ax[1] * py - ax[0] / L * w]; } : (px, py, k = 1) => { const T = ly / (ly - py * h), zz = lz + T * (Z - lz), zn = Math.max(zz, .5 - S.d - 6), T2 = (zn - lz) / (Z - lz); return S.fl(lx + T2 * (X + px * h * k * (1 - squeeze) - lx), zn); };
  const s1 = .05 * Math.cos(step), tip = P3(0, .82); ctx.save(); ctx.globalAlpha *= a;
  for (const [k, al] of [[tp ? 1.13 : 1.22, .34], [1, .74]]) { const body = (c) => blob(c, SHB.map(([x, y, n]) => [...P3(x, y, k), n])); ctx.save(); ctx.globalAlpha *= al; for (const q of [-1, 1]) form(ctx, [P3(q * .10, .30, k), P3(q * .018, .30, k), P3(q * .02, .012 - q * s1 * .2, k), P3(q * .088, .012 - q * s1 * .2, k)], col); form(ctx, body, null, (c) => { c.fillStyle = col; c.globalAlpha *= tp ? .92 : .8; c.fillRect(-2000, -2000, 6000, 6000); }, sh(...foot, ...tip, col, .8)); ctx.restore(); }
  ctx.restore();
}
