// f118 kit · things: paper, ink, box, THE CHECKMARK, chat bubble, tag, stamp, stopwatch, wall clock, phone, pen, key, mug, name card
import { P, W, H, clamp, prng, rgba, lerp, seg, E, go, spring, shake, sway, breath, flick, polar, mixc, grad, gradR, grainIn, pat, LV, poly, blob, circ, ell, rrect, join, xf, curve, form, fill, clipTo, solid, crescent, speck, speckR, wire, line, glow, halo, plate, type, textW, rise, source } from './core.mjs';
import { canvas } from '../../../../../bausatz/base.mjs';

// ---------- shadow a flat thing throws: soft, stippled, warm on wood, blue at night ----------
export function drop(ctx, shape, dx, dy, col = '#05071d', a = .5, n = 6) {
  ctx.save();
  const alpha = ctx.globalAlpha;
  const depth = (step) => a * (1 - (0.45 * step) / n); // how dark it is after `step` of n shifted copies
  for (let step = n; step >= 0; step--) { // from its far end to the thing itself: every copy is denser and lies on the ones before
    ctx.beginPath();
    shape(ctx, (dx * step) / n, (dy * step) / n);
    ctx.globalAlpha = alpha * (step === n ? depth(n) : 1 - (1 - depth(step)) / (1 - depth(step + 1)));
    ctx.fillStyle = step ? grainIn(ctx, col, (1 - (step - 0.3) / n) ** 0.8 * LV) : col;
    ctx.fill();
  }
  ctx.restore();
}

// ---------- paper ----------
let FIB = null;
const fibre = () => { if (FIB) return FIB; const [c, x] = canvas(512, 512), r = prng(77); x.lineCap = 'round'; for (let i = 0; i < 520; i++) { const px = r() * 512, py = r() * 512, l = 6 + r() * 20, a = r() * 6.28, b = a + (r() - .5) * 1.6; x.strokeStyle = r() < .55 ? `rgba(150,104,48,${(.05 + r() * .11).toFixed(3)})` : `rgba(255,255,246,${(.14 + r() * .25).toFixed(3)})`; x.lineWidth = .5 + r() * .8; for (const [ox, oy] of [[0, 0], [512, 0], [0, 512], [-512, 0], [0, -512]]) { x.beginPath(); x.moveTo(px + ox, py + oy); x.quadraticCurveTo(px + ox + Math.cos(a) * l * .5, py + oy + Math.sin(a) * l * .5, px + ox + (Math.cos(a) + Math.cos(b)) * l * .5, py + oy + (Math.sin(a) + Math.sin(b)) * l * .5); x.stroke(); } } FIB = canvas(8, 8)[1].createPattern(c, 'repeat'); return FIB; };
export function fibreFill(ctx, shape, a = 1) { ctx.save(); ctx.globalAlpha *= a; fill(ctx, shape, fibre()); ctx.restore(); }
// paper(ctx, x, y, w, h, o): a sheet, (x, y) = centre. o: { r (turn), light, fold: [0.5, …] (horizontal folds, share of h), foldV: […], ear (dog-ear size px), lift 0…1 (off the table: longer shadow),
// shadow: false | colour, col: [light, base, dark], lines: draws in local coordinates (0, 0) = top left corner → o.inside(ctx, w, h) }
export function paper(ctx, x, y, w, h, o = {}) {
  const [c0, c1, c2] = o.col || ['#fffbe2', '#f8ecc6', '#dcc595'], L = o.light || [-.5, -.85], ear = o.ear ?? 0, lift = o.lift ?? .15, S = Math.min(w, h); ctx.save(); ctx.translate(x, y); if (o.r) ctx.rotate(o.r); ctx.translate(-w / 2, -h / 2);
  const sh = poly(ear ? [[0, 0], [w - ear, 0], [w, ear], [w, h], [0, h]] : [[0, 0], [w, 0], [w, h], [0, h]]), d = Math.hypot(L[0], L[1]);
  if (o.shadow !== false) drop(ctx, sh, -L[0] / d * S * (.018 + lift * .09), -L[1] / d * S * (.018 + lift * .09), o.shadow || '#2a1420', .55);
  fill(ctx, sh, grad(ctx, w * (.5 + L[0] * .5), h * (.5 + L[1] * .5), w * (.5 - L[0] * .5), h * (.5 - L[1] * .5), c0, [.45, c1], [1, mixc(c1, c2, .55)]));
  clipTo(ctx, sh, () => {
    fill(ctx, sh, fibre()); speck(ctx, w * (.5 - L[0] * .62), h * (.5 - L[1] * .62), w * .5, h * .5, c2, .5, { soft: .4, grain: .42, top: .7 });
    for (const f of o.fold || []) { const y0 = h * f; speck(ctx, 0, y0, 0, y0 + S * .13, c2, .75, { soft: .55, grain: .5 }); speck(ctx, 0, y0, 0, y0 - S * .08, '#fffdf0', .7, { soft: .5, grain: .3 }); line(ctx, [[0, y0], [w, y0 + .5]], mixc(c2, '#8a6a42', .55), 1.6, { a: .6 }); line(ctx, [[0, y0 - 1.8], [w, y0 - 1.8]], '#fffdf2', 1.6, { a: .8 }); }
    for (const f of o.foldV || []) { const x0 = w * f; speck(ctx, x0, 0, x0 + S * .13, 0, c2, .7, { soft: .55, grain: .5 }); speck(ctx, x0, 0, x0 - S * .08, 0, '#fffdf0', .7, { soft: .5, grain: .3 }); line(ctx, [[x0, 0], [x0 + .5, h]], mixc(c2, '#8a6a42', .55), 1.6, { a: .6 }); line(ctx, [[x0 - 1.8, 0], [x0 - 1.8, h]], '#fffdf2', 1.6, { a: .8 }); }
    if (o.inside) { ctx.save(); o.inside(ctx, w, h); ctx.restore(); }
    line(ctx, [[0, h - .8], [w, h - .8]], '#9c7a4c', 2, { a: .5 }); line(ctx, [[w - .8, ear], [w - .8, h]], '#9c7a4c', 1.6, { a: .35 }); line(ctx, [[0, .8], [w - ear, .8]], '#ffffff', 1.6, { a: .7 });
  });
  if (ear) { const e = poly([[w - ear, 0], [w - ear * .96, ear * .96], [w, ear]]); drop(ctx, e, -ear * .1, ear * .14, '#6b4a30', .5, 3); solid(ctx, e, { fill: c1, light: [-.5, .5], shade: c2, shadeW: ear * .7, lit: '#ffffff', litW: ear * .25 }); }
  ctx.restore();
}

// ---------- ink ----------
const wob = (i, s) => Math.sin(i * 1.7 + s) * .6 + Math.sin(i * .61 + s * 2.3) * .4;
// a pen stroke along points with pressure: w = width, u = 0…1 drawn, o: { col, a, seed, taper: [start, end] }
export function stroke(ctx, pts, w, u = 1, o = {}) {
  if (u <= 0) return null; const N = o.n ?? 40, L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const tot = L[L.length - 1] || 1, at = (d) => { let i = 1; while (i < L.length - 1 && L[i] < d) i++; const k = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; };
  const m = Math.max(2, Math.ceil(N * u)), A = [], B = [], [t0, t1] = o.taper || [.5, .35], pr = o.press || ((v) => 1); let last = null;
  for (let i = 0; i <= m; i++) { const v = u * i / m, p = at(v * tot), q = at(Math.min(tot, v * tot + tot * .01)), r = at(Math.max(0, v * tot - tot * .01)), dx = q[0] - r[0], dy = q[1] - r[1], d = Math.hypot(dx, dy) || 1, k = w / 2 * pr(v) * (1 + .09 * wob(i, o.seed ?? 1)) * lerp(t0, 1, clamp(v / .06)) * lerp(t1, 1, clamp((1 - v) / .1)); A.push([p[0] - dy / d * k, p[1] + dx / d * k]); B.push([p[0] + dy / d * k, p[1] - dx / d * k]); last = p; }
  const e = last, sh = poly([...A, ...B.reverse()]); ctx.save(); ctx.globalAlpha *= o.a ?? 1; fill(ctx, sh, o.col || P.ink); if (u < 1 || t1 > .9) fill(ctx, circ(e[0], e[1], w * .46), o.col || P.ink); ctx.restore(); return last;
}
// a written line as an ink bar (a row whose words do not matter): x, y = left centre, w × h, u = written so far
export function inkBar(ctx, x, y, w, h, u = 1, o = {}) { if (u <= 0) return; const s = o.seed ?? 1, sk = o.skew ?? 0, x1 = x + w * u, pts = [[x + wob(1, s) * 1.2, y - h / 2 + wob(2, s)], [x1 + sk * .5, y - h / 2 + wob(3, s) * 1.2], [x1 - sk * .5 + (u < 1 ? h * .1 : 0), y + h / 2 + wob(4, s)], [x + sk * .5 * 0 + wob(5, s) * 1.2, y + h / 2 + wob(6, s) * 1.2]], sh = poly(pts); ctx.save(); ctx.globalAlpha *= o.a ?? 1; fill(ctx, sh, o.col || P.ink); clipTo(ctx, sh, () => { speck(ctx, x + w, y, x + w * .35, y, o.lit || '#33427f', .7, { soft: .3, grain: .6, top: .7 }); }); ctx.restore(); }
// the box: hand-drawn square, (x, y) = centre, size = side, u = drawn so far. o: { col, w (line width), fill, seed, lean [dx, dy per side] }
export function tickbox(ctx, x, y, size, u = 1, o = {}) {
  if (u <= 0) return; const s = size / 2, c = o.col || P.ink, w = o.w ?? size * .085, k = o.lean ?? 0, sd = o.seed ?? 1, j = (i) => wob(i, sd) * size * .008, C = [[-s + k * s + j(1), -s + j(2)], [s + k * s + j(3), -s + j(4)], [s - k * s + j(5), s + j(6)], [-s - k * s + j(7), s + j(8)]].map((p) => [x + p[0], y + p[1]]); ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (o.fill) fill(ctx, poly(C), o.fill); if (o.glow) halo(ctx, poly(C), o.glow, size * (o.glowW ?? .18), o.glowA ?? .8);
  if (u >= 1) { const q = (g) => C.map((p, i) => { const a = C[(i + 3) % 4], b = C[(i + 1) % 4], m = g * w / 2; const n = (e, f) => { const d = Math.hypot(f[0] - e[0], f[1] - e[1]); return [(f[0] - e[0]) / d, (f[1] - e[1]) / d]; }, u1 = n(p, a), u2 = n(p, b); return [p[0] - (u1[0] + u2[0]) * m, p[1] - (u1[1] + u2[1]) * m]; }); ctx.beginPath(); poly(q(1))(ctx); poly(q(-1))(ctx); ctx.fillStyle = c; ctx.fill('evenodd'); }
  else stroke(ctx, [...C, C[0]], w, u, { col: c, taper: [1, 1], n: 60, seed: sd }); ctx.restore();
}
// THE CHECKMARK, the gesture of this film: one stroke, pressure at the knee, fast way out. (x, y) = centre of the box, size = side of the box, u = 0…1 (≈ .45 s: down, press, out)
// o: { col, a, glow: colour, dry (dry brush at the exit) }  Returns the pen tip, so a pen can ride on it.
export const CHECK = { a: [-.29, -.03], k: [-.10, .18], e: [.31, -.28], w: .157 };
export function check(ctx, x, y, size, u = 1, o = {}) {
  if (u <= 0) return null; const S = (p) => [x + p[0] * size, y + p[1] * size], q1 = E.sio(clamp(u / .34)), hold = clamp((u - .34) / .1), q2 = E.outC(clamp((u - .42) / .58)), n1 = 14, n2 = 26, V = [], { a, k, e } = CHECK, w = CHECK.w * size * (o.w ?? 1);
  for (let i = 0; i <= n1; i++) { const v = i / n1; if (v > q1) break; const b = Math.sin(Math.PI * v) * .012; V.push([a[0] + (k[0] - a[0]) * v - b, a[1] + (k[1] - a[1]) * v + b, lerp(.74, 1.12, v ** 1.4)]); }
  if (q1 >= 1 && u > .34) { V[V.length - 1][2] = 1.12 + .1 * hold; for (let i = 1; i <= n2; i++) { const v = i / n2; if (v > q2) { if (V.length) { const z = q2; V.push([k[0] + (e[0] - k[0]) * z + Math.sin(Math.PI * z) * .02, k[1] + (e[1] - k[1]) * z + Math.sin(Math.PI * z) * .018, lerp(1.12, .6, z)]); } break; } V.push([k[0] + (e[0] - k[0]) * v + Math.sin(Math.PI * v) * .02, k[1] + (e[1] - k[1]) * v + Math.sin(Math.PI * v) * .018, lerp(1.12, .6, v ** .9)]); } }
  const m = V.length; if (m < 2) return S([a[0], a[1]]); const ki = Math.min(m - 1, n1), part = (i0, i1, x0, x1) => { const A = [], B = [], Q = V.slice(i0, i1 + 1).map((v) => [...v]), n = Q.length - 1, ext = (i, j, d) => { const dx = Q[i][0] - Q[j][0], dy = Q[i][1] - Q[j][1], l = Math.hypot(dx, dy) || 1; Q[i][0] += dx / l * d; Q[i][1] += dy / l * d; }; if (n > 1) { if (x0) ext(0, Math.min(2, n), x0); if (x1) ext(n, Math.max(0, n - 2), x1); }
    for (let i = 0; i <= n; i++) { const f = Q[Math.max(0, i - 1)], g = Q[Math.min(n, i + 1)], dx = g[0] - f[0], dy = g[1] - f[1], d = Math.hypot(dx, dy) || 1, r = Q[i][2] / 2 * w, c = S(Q[i]); A.push([c[0] - dy / d * r, c[1] + dx / d * r]); B.push([c[0] + dy / d * r, c[1] - dx / d * r]); } return poly([...B, ...A.reverse()]); };
  const mt = CHECK.w * .54 * hold, s1 = part(0, ki, 0, q1 >= 1 ? mt : 0), s2 = m > n1 + 2 ? part(ki, m - 1, mt, 0) : null, sh = (c, dx = 0, dy = 0) => { s1(c, dx, dy); if (s2) s2(c, dx, dy); };
  const col = o.col || P.ink; ctx.save(); ctx.globalAlpha *= o.a ?? 1; if (o.glow) halo(ctx, sh, o.glow, size * .16, .9 * (o.glowA ?? 1)); fill(ctx, sh, col);
  clipTo(ctx, sh, () => { const p = S([.2, -.16]), q = S([.33, -.3]); speck(ctx, q[0], q[1], p[0], p[1], o.lit || mixc(col, '#5468b0', .6), .7 * (o.dry ?? 1), { soft: .2, grain: .8, top: .8 }); const kn = S([-.1, .2]); speckR(ctx, kn[0], kn[1], 0, size * .14, o.dark || mixc(col, '#000010', .5), .7, { soft: .5, grain: .4 }); });
  ctx.restore(); const z = V[m - 1]; return S([z[0], z[1]]);
}

// ---------- chat ----------
// bubble(ctx, x, y, w, h, o): (x, y) = centre. o: { side: 1 (mine, tail right) | −1, m: material, light, bend (px: the bubble bends like a back), lean (shear), sq (squash −1…1), tail, inside(ctx) in local coordinates }
export const BUB = { you: { fill: '#f4b542', lit: '#ffe39a', shade: '#c67a2b', rim: '#fff3c8' }, other: { fill: '#3a4c9a', lit: '#8ba3ea', shade: '#1c275f', rim: '#c6d4ff' }, cream: { fill: '#f9edc9', lit: '#ffffff', shade: '#d9bf8b', rim: '#ffffff' }, cyan: { fill: '#2b9cc6', lit: '#a5edff', shade: '#0d5877', rim: '#e0faff' } };
export function bubble(ctx, x, y, w, h, o = {}) {
  const m = o.m || BUB.you, sd = o.side ?? 1, r = Math.min(o.r ?? h * .46, h / 2, w / 2), q = o.sq ?? 0, kx = 1 + q * .12, ky = 1 - q * .16, pts = [], T = o.tail ?? 1, arc = (cx, cy, a0) => { for (let i = 0; i <= 8; i++) { const a = a0 + i / 8 * Math.PI / 2; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } }, X = w / 2, Y = h / 2, side = (x0, y0, x1, y1, n = 8) => { for (let i = 1; i < n; i++) pts.push([lerp(x0, x1, i / n), lerp(y0, y1, i / n)]); };
  arc(-X + r, -Y + r, Math.PI); side(-X + r, -Y, X - r, -Y, 14); arc(X - r, -Y + r, -Math.PI / 2); side(X, -Y + r, X, Y - r, 5);
  if (T > 0) { const z = h * .3 * T; pts.push([X, Y - r * .7], [X + z * .1, Y - z * .3], [X + z * .62, Y + z * .42], [X + z * .1, Y + z * .36], [X - r * .55, Y]); } else arc(X - r, Y - r, 0); side(X - r, Y, -X + r, Y, 14); arc(-X + r, Y - r, Math.PI / 2); side(-X, Y - r, -X, -Y + r, 5);
  const tr = (p) => { let px = p[0] * kx * sd, py = p[1] * ky; if (o.bend) { const u = px / X, k = o.bend; py += k * (u * u - .34); px += -k * u * py / X * 1.3; } if (o.lean) px -= py * o.lean; return [px, py]; }; ctx.save(); ctx.translate(x, y); if (o.r0) ctx.rotate(o.r0); ctx.globalAlpha *= o.a ?? 1; const c = pts.map((p) => [...tr(p), 1]), sh = poly(c); if (o.shadow) drop(ctx, sh, h * .06, h * .1, o.shadow, .5, 4); form(ctx, c, { fill: m.fill, light: o.light || [-.4, -.9], lit: m.lit, litW: h * .22, litA: .8, shade: m.shade, shadeW: h * .34, shadeA: .8, rim: m.rim, rimW: Math.max(1.5, h * .016), rimA: .7 });
  if (o.inside) o.inside(ctx, tr); ctx.restore();
}
export function dots(ctx, x, y, r, t, col = P.cream, a = 1) { for (let i = 0; i < 3; i++) { const k = Math.max(0, Math.sin(t * 5.2 - i * .8)); ctx.save(); ctx.globalAlpha *= a * (.45 + .55 * k); fill(ctx, circ(x + (i - 1) * r * 3, y - k * r * 1.1, r), col); ctx.restore(); } }

// ---------- paper tag on a string: (x, y) = the hole, hangs down and swings. o: { a (angle), s, col, string: [x, y] anchor }
// flat: the same tag lying on something or held by a finger: (x, y) = its middle, the cut string curls from the hole (loose: 0…1 how far it has settled); side: hole on the left ----------
export function tag(ctx, x, y, label, o = {}) {
  const s = o.s ?? 1, sz = 54 * s, w = textW(label, { size: sz, font: 'sans', weight: 700, track: .06 }) + 92 * s, h = 104 * s, a = o.a ?? 0; if (o.string) { const [ax, ay] = o.string; line(ctx, [[ax, ay], [x, y]], o.cord || '#cdb58a', 3.4 * s, { a: .95 }); line(ctx, [[ax, ay], [x, y]], '#fff4d2', 1.1 * s, { a: .5 }); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); if (o.flat) ctx.translate(-w / 2, -h / 2); else ctx.translate(o.side ? -34 * s : -w / 2, o.side ? -h / 2 : -20 * s);
  const c = 26 * s, sh = o.side ? poly([[c, 0], [w, 0], [w, h], [c, h], [0, h - c], [0, c]]) : poly([[c, 0], [w - c, 0], [w, c], [w, h], [0, h], [0, c]]); if (o.shadow !== false) drop(ctx, sh, 5 * s, 9 * s, o.shadow || '#04061a', .5, 4);
  const cl = o.col || ['#fffbe2', '#f7e8bd', '#d3b57c']; solid(ctx, sh, { fill: cl[1], light: [-.5, -.8], lit: cl[0], litW: 26 * s, shade: cl[2], shadeW: 34 * s, inside: () => fill(ctx, sh, fibre()) });
  const hx = o.side ? 34 * s : w / 2, hy = o.side ? h / 2 : 20 * s; fill(ctx, circ(hx, hy, 10 * s), '#b98a4a'); fill(ctx, circ(hx, hy, 6 * s), o.hole || '#0b1036');
  if (o.flat && o.loose !== false) { const u = o.loose ?? 1, pt = [], dr = 1 - u; for (let i = 0; i <= 16; i++) { const v = i / 16; pt.push([hx + (6 + 62 * v + 10 * Math.sin(v * 5.2)) * s * (1 - .35 * dr), hy - (Math.sin(v * 3.3) * 40 + 30 * dr * v) * s - 2 * s]); } line(ctx, pt.map((p) => [p[0] + 3 * s, p[1] + 5 * s]), o.shadow || '#04061a', 3.6 * s, { a: .35 }); line(ctx, pt, o.cord || '#cdb58a', 3.6 * s, { a: .98 }); line(ctx, pt, '#fff4d2', 1.2 * s, { a: .5 }); }
  type(ctx, label, (o.side ? w / 2 + 14 * s : w / 2), h * (o.side ? .5 : .6) + sz * .36, { size: sz, font: 'sans', weight: 700, col: o.ink || P.ink, align: 'center', track: .06 }); ctx.restore(); return { w, h };
}

// ---------- stamp: tool seen from the side, foot at (x, y); u 0…1: comes down, presses (.4 – .55), lifts; or o.lift 0…1 = height by hand (in a fist: hand 'grip', item: (c, k) => stamp(c, ...k.P(0, 172), 1.1 * k.s, 0, { lift: 0 })). stampMark: what it leaves ----------
export function stamp(ctx, x, y, s, u = 0, o = {}) {
  const dn = o.lift != null ? -260 * o.lift : u < .4 ? -260 * (1 - E.in(u / .4)) : u < .55 ? 0 : -260 * E.sio((u - .55) / .45), sq = u > .4 && u < .55 ? 1 - .05 * Math.sin((u - .4) / .15 * Math.PI) : 1, Y = y + dn * s, L = o.light || [-.5, -.8], k = s; if (dn > -200) { ctx.save(); ctx.globalAlpha *= clamp(1 + dn / 260); fill(ctx, ell(x, y + 6 * k, 92 * k, 13 * k), rgba('#05071d', .5)); ctx.restore(); }
  solid(ctx, rrect(x - 84 * k, Y - 26 * k, 168 * k, 26 * k, 5 * k), { fill: '#1b2352', light: L, lit: '#4d62ac', litW: 10 * k, shade: '#080c2a', shadeW: 16 * k }); solid(ctx, rrect(x - 76 * k, Y - 62 * k * sq, 152 * k, 38 * k * sq, 8 * k), { fill: '#a56a35', light: L, lit: '#f0bb6d', litW: 18 * k, shade: '#5d3326', shadeW: 26 * k });
  solid(ctx, blob([[x - 20 * k, Y - 60 * k, 1], [x + 20 * k, Y - 60 * k, 1], [x + 15 * k, Y - 104 * k], [x + 24 * k, Y - 132 * k], [x + 38 * k, Y - 164 * k], [x + 24 * k, Y - 196 * k], [x, Y - 206 * k], [x - 24 * k, Y - 196 * k], [x - 38 * k, Y - 164 * k], [x - 24 * k, Y - 132 * k], [x - 15 * k, Y - 104 * k]], .95), { fill: '#b9783c', light: L, lit: '#ffd28a', litW: 26 * k, shade: '#5d3326', shadeW: 34 * k, rim: '#ffe6b4', rimW: 2 * k }); return { grip: [x, Y - 150 * k] };
}
export function stampMark(ctx, x, y, s, label, u = 1, o = {}) { if (u <= 0) return; const sz = 60 * s, w = textW(label, { size: sz, font: 'sans', weight: 800, track: .08 }) + 60 * s, h = 104 * s, c = o.col || P.ink, k = 1 + .12 * (1 - clamp(u * 3)); ctx.save(); ctx.translate(x, y); ctx.rotate(o.r ?? -.07); ctx.scale(k, k); ctx.globalAlpha *= clamp(u * 4) * (o.a ?? .92); const sh = rrect(-w / 2, -h / 2, w, h, 12 * s); wire(ctx, sh, c, 7 * s); wire(ctx, rrect(-w / 2 + 11 * s, -h / 2 + 11 * s, w - 22 * s, h - 22 * s, 6 * s), c, 2 * s, .7); type(ctx, label, 0, sz * .36, { size: sz, font: 'sans', weight: 800, col: c, align: 'center', track: .08 }); if (o.wear !== false) clipTo(ctx, sh, () => { ctx.fillStyle = pat(o.paper || '#f8ecc6', 1); ctx.globalAlpha *= .6; ctx.fillRect(-w, -h, 2 * w, 2 * h); }); ctx.restore(); }

// ---------- stopwatch: a disc of light with ink on it. (x, y, r) = the face. o: { text ('5:00'), textA, sec (hand, turns), segs: 0…5 minutes lit (float), ticks 0…1, crown 0…1 (pressed), ring (0…1 closed), face: [c0, c1, c2], ink, a, body: false } ----------
export function dial(ctx, x, y, r, t = 0, o = {}) {
  const c = o.face || ['#fffef0', '#fdeeb4', '#f3c35c'], ink = o.ink || P.ink, a = o.a ?? 1, tk = o.ticks ?? 1; ctx.save(); ctx.globalAlpha *= a;
  if (o.body !== false) { const b = o.bodyA ?? 1, cr = (o.crown ?? 0) * r * .035; ctx.save(); ctx.globalAlpha *= b; const B = { fill: '#b9772f', light: [-.5, -.8], lit: '#ffd98a', shade: '#5c3324', rim: '#fff0c0', rimW: 2 }; solid(ctx, rrect(x - r * .055, y - r * 1.2 + cr, r * .11, r * .16, r * .02), { ...B, litW: r * .03, shadeW: r * .05 }); solid(ctx, rrect(x - r * .11, y - r * 1.315 + cr, r * .22, r * .13, r * .035), { ...B, litW: r * .05, shadeW: r * .06 }); for (const s of [-1, 1]) { ctx.save(); ctx.translate(x, y); ctx.rotate(s * .62); solid(ctx, rrect(-r * .05, -r * 1.17, r * .1, r * .12, r * .02), { ...B, litW: r * .03, shadeW: r * .05 }); ctx.restore(); } solid(ctx, circ(x, y, r * 1.075), { ...B, litW: r * .07, shadeW: r * .09, rimW: 3 }); fill(ctx, circ(x, y, r * 1.012), '#4a2a24'); ctx.restore(); }
  const f = circ(x, y, r); fill(ctx, f, gradR(ctx, x - r * .18, y - r * .24, r * 1.25, c[0], [.5, c[1]], [1, c[2]])); clipTo(ctx, f, () => { speckR(ctx, x - r * .1, y - r * .16, r * 1.16, r * .5, c[2], .7, { soft: .35, grain: .5 }); if (o.inside) o.inside(ctx); });
  if (o.segs != null) for (let i = 0; i < 5; i++) { const u = clamp(o.segs - i); if (u <= 0) continue; const a0 = -Math.PI / 2 + i * Math.PI * 2 / 5 + .035, a1 = a0 + (Math.PI * 2 / 5 - .07) * u; ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * .9, a0, a1); ctx.arc(x, y, r * .8, a1, a0, true); ctx.closePath(); ctx.fillStyle = o.segCol || '#e08a26'; ctx.fill(); ctx.fillStyle = pat('#ffd277', 6); ctx.globalAlpha *= .7; ctx.fill(); ctx.restore(); }
  if (tk > 0) for (let i = 0; i < 60; i++) { const u = clamp(tk * 1.6 - i / 100); if (u <= 0) continue; const an = i / 60 * Math.PI * 2 - Math.PI / 2, big = i % 5 === 0, r0 = r * (o.segs != null ? .77 : .93), l = r * (big ? .085 : .042) * u; line(ctx, [polar(x, y, r0, an), polar(x, y, r0 - l, an)], ink, r * (big ? .014 : .0065), { cap: 'butt', a: big ? .95 : .7 }); }
  if (o.sec != null) { const an = o.sec * Math.PI * 2 - Math.PI / 2, tip = polar(x, y, r * .73, an), tl = polar(x, y, -r * .16, an), nx = -Math.sin(an), ny = Math.cos(an), k = r * .011; fill(ctx, poly([[tl[0] + nx * k * 1.9, tl[1] + ny * k * 1.9], [tip[0] + nx * k * .5, tip[1] + ny * k * .5], [tip[0] - nx * k * .5, tip[1] - ny * k * .5], [tl[0] - nx * k * 1.9, tl[1] - ny * k * 1.9]]), o.handCol || '#c5661c'); fill(ctx, circ(x, y, r * .035), o.handCol || '#c5661c'); fill(ctx, circ(x, y, r * .014), c[1]); }
  if (o.text) type(ctx, o.text, x, y + r * (o.textY ?? .47), { size: r * (o.textS ?? .36), col: ink, align: 'center', a: o.textA ?? 1 }); ctx.restore();
}
// wall clock: h and m are numbers (m may be a fraction). o: { face, ink, rim, a, sec, under(ctx): drawn on the face below ticks and hands }
export function clock(ctx, x, y, r, h, m, o = {}) {
  const L = o.light || [-.6, -.7], ink = o.ink || '#1a214e'; ctx.save(); ctx.globalAlpha *= o.a ?? 1; if (!o.faceless) { if (o.shadow !== false) drop(ctx, circ(x, y, r * 1.08), r * .16, r * .22, o.shadow || '#0b1036', .55, 5); solid(ctx, circ(x, y, r * 1.08), { fill: o.rim || '#26357c', light: L, lit: '#93a9ec', litW: r * .09, shade: '#0c1240', shadeW: r * .12, rim: '#dbe5ff', rimW: 2 });
  const f = circ(x, y, r * .95), c = o.face || ['#fffdf0', '#f6ead0', '#d9c6a0']; fill(ctx, f, gradR(ctx, x - r * .3, y - r * .35, r * 1.5, c[0], [.6, c[1]], [1, c[2]])); clipTo(ctx, f, () => { crescent(ctx, f, L[0], L[1], r * .2, '#8d7a78', .75); }); }
  if (o.under) o.under(ctx); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2, q = i % 3 === 0; line(ctx, [polar(x, y, r * .84, a), polar(x, y, r * (q ? .68 : .76), a)], ink, r * (q ? .05 : .026), { cap: 'butt' }); }
  const ha = ((h % 12) + m / 60) / 12 * Math.PI * 2 - Math.PI / 2, ma = m / 60 * Math.PI * 2 - Math.PI / 2, hand = (a, l, w) => { const n = [-Math.sin(a), Math.cos(a)], p = polar(x, y, -r * .12, a), q = polar(x, y, l, a); fill(ctx, poly([[p[0] + n[0] * w, p[1] + n[1] * w], [q[0] + n[0] * w * .55, q[1] + n[1] * w * .55], [q[0] - n[0] * w * .55, q[1] - n[1] * w * .55], [p[0] - n[0] * w, p[1] - n[1] * w]]), ink); }; hand(ha, r * .47, r * .04); hand(ma, r * .72, r * .03); if (o.sec != null) { const a = o.sec * Math.PI * 2 - Math.PI / 2; line(ctx, [polar(x, y, -r * .16, a), polar(x, y, r * .76, a)], '#d98a24', r * .014); } fill(ctx, circ(x, y, r * .05), o.sec != null ? '#d98a24' : ink); ctx.restore();
}

// ---------- phone: units like the hands (150 × 306), s = scale, (x, y) = centre. screen(ctx, w, h) draws in local units, (0, 0) = centre ----------
export function phone(ctx, x, y, s, o = {}, screen) {
  ctx.save(); ctx.translate(x, y); if (o.r) ctx.rotate(o.r); ctx.globalAlpha *= o.a ?? 1; const w = 150 * s, h = 306 * s, R = 23 * s, b = rrect(-w / 2, -h / 2, w, h, R); if (o.shadow) drop(ctx, b, 5 * s, 9 * s, o.shadow, .55, 5);
  solid(ctx, b, { fill: o.body || '#0a0f30', light: o.light || [-.5, -.8], lit: '#33468f', litW: 5 * s, rim: o.rim || '#8fabff', rimW: Math.max(1.2, 1.1 * s), rimA: .9 }); const sc = rrect(-w / 2 + 6.5 * s, -h / 2 + 6.5 * s, w - 13 * s, h - 13 * s, R - 6 * s); fill(ctx, sc, o.screen || '#101a4c'); if (screen) clipTo(ctx, sc, () => screen(ctx, w - 13 * s, h - 13 * s));
  if (o.notch !== false) fill(ctx, rrect(-16 * s, -h / 2 + 11 * s, 32 * s, 7.4 * s, 4 * s), '#05081f'); if (o.gloss) clipTo(ctx, sc, () => { ctx.save(); ctx.globalAlpha *= o.gloss; fill(ctx, poly([[-w * .1, -h / 2], [w * .32, -h / 2], [-w * .24, h / 2], [-w * .66, h / 2]]), '#ffffff'); ctx.restore(); }); ctx.restore();
}
// pen: tip at (x, y), a = direction from the tip up the shaft (default −52°, fits hand('pinch')), s as the hand
export function pen(ctx, x, y, s, a = -52 * Math.PI / 180, o = {}) { const M = (p) => xf(p, { x, y, s, r: a }), m = o.m || { fill: '#1c2a6c', lit: '#7e98ec', shade: '#090e2e', rim: '#c8d6ff' }; fill(ctx, poly(M([[0, 0], [22, -5.4], [22, 5.4]])), o.nib || '#e3b768'); fill(ctx, poly(M([[0, 0], [7, -1.8], [7, 1.8]])), P.ink); const b = curve(M([[20, -6, 1, 1], [34, -9.6], [70, -10.4], [330, -10.4], [348, -8.4], [352, 0], [348, 8.4], [330, 10.4], [70, 10.4], [34, 9.6], [20, 6, 1, 1]]).map((p, i) => [p[0], p[1], 1, i === 0 || i === 10 ? 1 : 0]), .9, 6); form(ctx, b, { fill: m.fill, light: o.light || [-.5, -.85], lit: m.lit, litW: 9 * s, shade: m.shade, shadeW: 12 * s, rim: m.rim, rimW: 1.6 * s, inside: () => { for (const [q, w, c] of [[252, 5, '#e3b768'], [262, 2, '#e3b768']]) line(ctx, M([[q, -11], [q, 11]]), c, w * s, { cap: 'butt' }); } }); line(ctx, M([[258, -13], [322, -13]]), '#e3b768', 4 * s); }
// key: bow held at (x, y), blade points along a. kind 'house' (metal) | 'car' (dark head)
export function key(ctx, x, y, s, a = 0, o = {}) {
  const M = (p) => xf(p, { x, y, s, r: a }), L = o.light || [-.5, -.85], met = { fill: '#c9b28a', light: L, lit: '#fff6da', litW: 9 * s, shade: '#6f5a48', shadeW: 12 * s, rim: '#ffffff', rimW: 1.4 * s }; const bl = M([[4, -9], [118, -9], [130, 0], [122, 7], [112, 7], [108, 13], [101, 7], [94, 7], [89, 15], [81, 7], [74, 7], [69, 12], [62, 7], [4, 9]]); solid(ctx, poly(bl), met); line(ctx, M([[18, -2], [116, -2]]), '#7d6750', 2.4 * s, { a: .7 });
  if (o.kind === 'car') { const h = curve(M([[-52, -20], [-20, -27], [18, -22], [34, -12], [34, 12], [18, 22], [-20, 27], [-52, 20], [-60, 0]]).map((p) => [p[0], p[1], 1]), 1, 7); form(ctx, h, { fill: '#141c4e', light: L, lit: '#5c74c4', litW: 13 * s, shade: '#05081f', shadeW: 18 * s, rim: '#a9bcff', rimW: 1.8 * s }); const b = M([[-14, 0]])[0]; solid(ctx, circ(b[0], b[1], 8 * s), { fill: '#24307a', light: L, lit: '#7e95e4', litW: 5 * s }); }
  else { const c = M([[-24, 0]])[0]; ctx.save(); ctx.beginPath(); circ(c[0], c[1], 34 * s)(ctx); circ(M([[-34, 0]])[0][0], M([[-34, 0]])[0][1], 11 * s)(ctx); ctx.clip('evenodd'); solid(ctx, circ(c[0], c[1], 34 * s), { ...met, litW: 14 * s, shadeW: 20 * s }); ctx.restore(); }
  if (o.ring !== false) { const c = M([[-62, 6]])[0]; wire(ctx, circ(c[0], c[1], 20 * s), '#6f5a48', 5 * s); wire(ctx, circ(c[0] - 1 * s, c[1] - 1 * s, 20 * s), '#f3dfae', 2.2 * s); }
}
// mug from above (kitchen table) with drifting steam
export function mugTop(ctx, x, y, r, t = 0, o = {}) { const L = o.light || [-.5, -.6]; drop(ctx, circ(x, y, r), r * .3, r * .36, o.shadow || '#2a1420', .6, 5); ctx.save(); ctx.translate(x, y); ctx.rotate(o.r ?? .5); solid(ctx, (c, dx = 0, dy = 0) => { c.roundRect(r * .82 + dx, -r * .2 + dy, r * .62, r * .4, r * .18); }, { fill: '#2c3b86', lit: '#8198e6', litW: r * .12, shade: '#121a4a', shadeW: r * .14 }); fill(ctx, rrect(r * .9, -r * .08, r * .36, r * .16, r * .07), '#5a3323'); ctx.restore(); solid(ctx, circ(x, y, r), { fill: '#33449a', light: L, lit: '#a5b9f6', litW: r * .22, shade: '#121a4a', shadeW: r * .3, rim: '#dfe8ff', rimW: 2 }); fill(ctx, circ(x, y, r * .8), '#141b4a'); solid(ctx, circ(x, y, r * .76), { fill: '#4a2618', light: [L[0] * -1, L[1] * -1], lit: '#a8662f', litW: r * .3, shade: '#1f1020', shadeW: r * .3 }); if (o.steam !== 0) for (let i = 0; i < 3; i++) { const u = ((t * .22 + i / 3) % 1), a = Math.sin(Math.PI * u) * .16 * (o.steam ?? 1); ctx.save(); ctx.globalAlpha *= a; wire(ctx, circ(x + sway(t, i) * r * .2, y - r * .2 * u, r * (.2 + .7 * u)), '#ffe9c0', r * .12); ctx.restore(); } }

// ---------- name card (lower left, over a clip or a picture): a paper strip slides in, name rises, role and date follow. o: { name, role, date, a, out (time it leaves) } ----------
export function nameCard(ctx, t, t0, o, x = 110, y = 742) {
  const u = go(t, t0, .55), v = o.out ? E.in(seg(t, o.out, o.out + .35)) : 0; if (u <= 0 || v >= 1) return; const sN = 64, sR = 31, sub = [o.role, o.date].filter(Boolean).join('  ·  '), w = Math.max(textW(o.name, { size: sN }), textW(sub, { size: sR, font: 'sans', weight: 600, track: .03 })) + 92, h = 142; ctx.save(); ctx.translate(x - (1 - u) * (w + x + 60) - v * (w + x + 60), y); ctx.rotate(-.012 * (1 - go(t, t0 + .1, .8)));
  paper(ctx, w / 2, h / 2, w, h, { lift: .3, shadow: '#04061a', light: [-.4, -.9] }); fill(ctx, rrect(0, 0, 9, h), o.bar || P.gold2); rise(ctx, t, o.name.split(' ').map((s, i) => [s, t0 + .16 + i * .07]), 44, 72, { size: sN, col: P.ink, gap: .22 }); if (sub) { const k = go(t, t0 + .34, .5); type(ctx, sub, 45, 114 + (1 - k) * 10, { size: sR, font: 'sans', weight: 600, col: '#6a5a55', a: k, track: .03 }); } ctx.restore();
}
