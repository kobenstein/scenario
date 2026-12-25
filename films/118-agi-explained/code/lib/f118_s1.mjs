// Film 118 · station 1 · own drawings (only for scenes/s1.mjs). Everything is a pure function of t, drawn with Canvas 2D over the kit of the film.
// Cameras are MAPPINGS (C.p(x, y), C.z), never ctx.scale, so grain and ink stay sharp from close by.
import * as K from './f118_kit.mjs';
const { P, E, seg, go, lerp, clamp, sway, breath, prng, check, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, solid, form, curve, curveOpen, limb, speck, speckR, glow, grad, gradR, rgba, mixc, type, textW, drop } = K;

// ---------- camera as a mapping ----------
export const cam = ([cx, cy, z = 1]) => ({ z, cx, cy, p: (x, y) => [(x - cx) * z + 960, (y - cy) * z + 540], X: (x) => (x - cx) * z + 960, Y: (y) => (y - cy) * z + 540, m: (pts) => pts.map((q) => [(q[0] - cx) * z + 960, (q[1] - cy) * z + 540, ...q.slice(2)]) });
// keys = [[time, [cx, cy, z], ease?], …]: rests on a key until the next move starts. Each entry: [t0, dur, state, ease]
export const camPath = (t, first, moves) => { let c = first; for (const [t0, d, to, e] of moves) { if (t <= t0) break; c = K.camMix(c, to, (e || E.sio)(seg(t, t0, t0 + d))); } return c; };
// position along moves: [[t0, dur, [x, y], ease?, bow?], …] with a bow (px sideways) for arcs
export const path = (t, first, moves) => { let c = first; for (const [t0, d, to, e, bow] of moves) { if (t <= t0) break; const u = (e || E.sio)(seg(t, t0, t0 + d)), b = (bow ?? 0) * Math.sin(Math.PI * u), dx = to[0] - c[0], dy = to[1] - c[1], l = Math.hypot(dx, dy) || 1; c = c.map((v, i) => lerp(v, to[i] ?? v, u)); if (b) { c[0] += -dy / l * b; c[1] += dx / l * b; } } return c; };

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
  if (o.light !== false) { const [lx, ly] = o.at || [860, 420]; const im = K.plate('woodlight', 4000, 2500, (c) => { c.translate(2000, 1250); speckR(c, 0, 0, 1500, 480, '#26111f', .95, { soft: .5, grain: .5 }); speckR(c, 0, 0, 40, 880, '#ffcf8a', .34, { soft: .42, grain: .5, top: .5 }); }); ctx.drawImage(im, Math.round(clamp(lx, -40, 1960)) - 2000, Math.round(clamp(ly, -130, 1210)) - 1250); }   // painted once at full size, moves with the lamp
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

// ---------- calendar leaves (1.05 / 1.06). LEAF = size of one leaf in wall coordinates; painted once per word and scale ----------
export const LEAF = { w: 640, h: 720, px: 706, py: 806 };
export function leafPlate(word, k, o = {}) {
  const w = LEAF.w * k, h = LEAF.h * k; return K.plate(['leaf', word, k, o.torn ? 1 : 0, o.bar ? 1 : 0].join('|'), w, h, (c) => {
    const r = prng(77), top = o.torn ? Array.from({ length: 41 }, (_, i) => [w * i / 40, (i % 2 ? 9 : 2) * k * (.7 + r() * .7)]) : [[0, 0], [w, 0]], sh = poly([...top, [w, h], [0, h]]);
    fill(c, sh, grad(c, 0, 0, w, h, '#fffbe6', [.5, '#f8edcb'], [1, '#e6d3a6'])); clipTo(c, sh, () => { K.fibreFill(c, rrect(0, 0, w, h)); speck(c, w * 1.05, h * 1.05, w * .4, h * .4, '#d3b57e', .5, { soft: .4, grain: .5, top: .7 });
      line(c, [[26 * k, 92 * k], [w - 26 * k, 92 * k]], P.ink, Math.max(1, 3 * k), { a: .8 }); line(c, [[26 * k, 100 * k], [w - 26 * k, 100 * k]], P.ink, Math.max(.6, 1.2 * k), { a: .6 }); line(c, [[26 * k, h - 40 * k], [w - 26 * k, h - 40 * k]], P.ink, Math.max(.6, 1.6 * k), { a: .5 });
      const sz = Math.min(216, 566 / textW(word, { size: 1 })) * k; type(c, word, w / 2, 92 * k + (h - 132 * k) / 2 + sz * .33, { size: sz, col: P.ink, align: 'center' });
      if (o.bar) { c.fillStyle = '#141d5a'; c.fillRect(0, 0, w, 26 * k); c.fillStyle = '#5f7ccf'; c.fillRect(0, 0, w, Math.max(1, 3 * k)); } line(c, [[0, h - 1], [w, h - 1]], '#a98553', Math.max(1, 2 * k), { a: .6 }); }); });
}

// the same, but as a mesh of triangles: for strong bends and turns (no gaps on the outer side). f as in bent(), strips from top to bottom
export function bentMesh(ctx, im, f, n = 16, o = {}) {
  const w = im.width, h = im.height, tri = (S0, S1, S2, D0, D1, D2) => { const a = [S1[0] - S0[0], S1[1] - S0[1]], b = [S2[0] - S0[0], S2[1] - S0[1]], d = a[0] * b[1] - b[0] * a[1]; if (Math.abs(d) < 1e-6) return; const C = [D1[0] - D0[0], D1[1] - D0[1]], D = [D2[0] - D0[0], D2[1] - D0[1]], m = [(C[0] * b[1] - D[0] * a[1]) / d, (C[1] * b[1] - D[1] * a[1]) / d, (D[0] * a[0] - C[0] * b[0]) / d, (D[1] * a[0] - C[1] * b[0]) / d]; const cx = (D0[0] + D1[0] + D2[0]) / 3, cy = (D0[1] + D1[1] + D2[1]) / 3, ex = (p) => { const l = Math.hypot(p[0] - cx, p[1] - cy) || 1; return [p[0] + (p[0] - cx) / l * 1.1, p[1] + (p[1] - cy) / l * 1.1]; }; ctx.save(); ctx.beginPath(); poly([ex(D0), ex(D1), ex(D2)])(ctx); ctx.clip(); ctx.transform(m[0], m[1], m[2], m[3], D0[0] - m[0] * S0[0] - m[2] * S0[1], D0[1] - m[1] * S0[0] - m[3] * S0[1]); ctx.drawImage(im, 0, 0); ctx.restore(); };
  let q = f(0); for (let i = 0; i < n; i++) { const r = f((i + 1) / n), y0 = h * i / n, y1 = h * (i + 1) / n; tri([0, y0], [w, y0], [0, y1], q.a, q.b, r.a); tri([w, y0], [w, y1], [0, y1], q.b, r.b, r.a); if (q.sh) { ctx.save(); ctx.globalAlpha *= Math.min(.9, Math.abs(q.sh)); fill(ctx, poly([q.a, q.b, r.b, r.a]), q.sh < 0 ? (o.dark || '#1a1440') : (o.light || '#fffbe6')); ctx.restore(); } q = r; }
}

// ---------- PAPERLAND: the page as a landscape. World: X to the right, Z up the page (away from us), Y up; rows lie every 110 units. R = relief 0 (flat sheet) … 1 (hills); the crest of the first hill is at Z = 0.
// One orbit camera from straight above (phi = 90°: the sheet as you know it) down to a man's eye: q = { x, h, z (the point we look at), D (distance), phi (degrees), cy (its place on the screen) } ----------
export const LD = { dz: 110, F: 1500, crest: 300 };
const bump = (x) => (Math.abs(x) >= 1 ? 0 : Math.cos(Math.PI * x / 2) ** 2);
const HILLS = [[0, 760, 300, .9], [1560, 800, 128, -1.6], [2950, 860, 150, 2.4], [4500, 1000, 150, -.7], [6300, 1200, 190, 1.7], [8600, 1500, 230, .3]];
export const landH = (X, Z, R = 1, B = 1) => { if (R <= 0) return 0; let h = 0; for (const [z, w, a0, p] of HILLS) { const a = z ? a0 * B : a0; const c = z + (z ? 130 : 46) * Math.sin(X * .00115 + p * 2) , d = (Z - c) / w; if (d > -1 && d < 1) h += a * bump(d) * (1 - .1 * Math.min(1.6, (X / 1900) ** 2) + (z ? .16 * Math.sin(X * .0016 + p) : 0)); } return h * R; };
export function landCam(q) { const a = q.phi * Math.PI / 180, s = Math.sin(a), c = Math.cos(a), cy = q.cy ?? 540, cx = q.cx ?? 960; return { q, s, c, p: (X, Y, Z) => { const dy = Y - q.h, dz = Z - q.z, d = Math.max(40, q.D - dy * s + dz * c), k = LD.F / d; return [cx + (X - q.x) * k, cy - (dy * c + dz * s) * k, k, d]; } }; }
export const landMix = (a, b, u) => { const o = {}; for (const k of ['x', 'h', 'z', 'phi', 'cy', 'cx', 'W', 'R']) o[k] = lerp(a[k] ?? { cy: 540, cx: 960, W: 1100, R: 0 }[k], b[k] ?? { cy: 540, cx: 960, W: 1100, R: 0 }[k], u); o.D = Math.exp(lerp(Math.log(a.D), Math.log(b.D), u)); return o; };
const RAMP = ['#4c4482', '#6a5a92', '#94799a', '#c09c91', '#dfc193', '#f3dfae', '#fcf0ca', '#fff9e4'], ramp = (v) => { const x = clamp(v) * (RAMP.length - 1), i = Math.min(RAMP.length - 2, x | 0); return mixc(RAMP[i], RAMP[i + 1], x - i); };
const EDGES = (() => { const o = []; for (let z = -2600; z < -900; z += 110) o.push(z); for (let z = -900; z < 800; z += 40) o.push(z); for (let z = 800; z < 4200; z += 85) o.push(z); for (let z = 4200; z < 10600; z += 220) o.push(z); return o; })();
const affine4 = (ctx, a, b, d, S) => ctx.transform((b[0] - a[0]) / S, (b[1] - a[1]) / S, (d[0] - a[0]) / S, (d[1] - a[1]) / S, a[0], a[1]);   // unit square S × S onto three corners TL, TR, BL
// o: { W (width of the sheet), R, cols: [X of the boxes], row(k, c) → { check, gold, bar (0…1 written), a }, things: [{ z, draw(C) }], haze (colour), far, light 0…1, words: { k: 'TEXT' } }
export function land(ctx, t, q, o = {}) {
  const C = landCam(q), R = q.R ?? 1, B = q.B ?? 1, W = (q.W ?? 1e6) / 2, NX = R > .01 ? 13 : 2, far = o.far ?? 10400, haze = o.haze || '#2b3a86', cols = o.cols || [-430], g0 = ctx.globalAlpha, goy = Math.round((q.z * C.s * LD.F / q.D) % 256), things = (o.things || []).slice().sort((a, b) => b.z - a.z), dz = LD.dz;
  let ti = 0; const lH = (X, Z) => landH(X, Z, R, B), HT = (z) => { const k = C.p(q.x, lH(q.x, z), z)[2], v = 1130 / k, a = Math.max(-W, q.x - v), b = Math.min(W, q.x + v); return Array.from({ length: NX }, (_, i) => { const x = a + (b - a) * i / (NX - 1); return C.p(x, lH(x, z), z); }); }, fl = Math.max(o.flat ?? 0, 1 - E.sio(clamp(R / .5)));
  const rowAt = (k) => { const z = k * dz; for (let c = 0; c < cols.length; c++) { const r = o.row ? o.row(k, c) : {}; const x = cols[c], out = W - Math.abs(x) - 60; if (!r || out < 0) continue; const P = (dx, dzz) => C.p(x + dx, lH(x + dx, z + dzz), z + dzz), S = 27, a = P(-S, S), b = P(S, S), d = P(-S, -S), e = P(S, -S), kk = a[2]; if (Math.max(a[0], b[0], e[0]) < -900 || a[0] > 2000 || Math.min(a[1], b[1]) > 1130 || d[1] < -40) continue; const px = Math.abs(d[1] - a[1]), al = clamp((px - .6) / 2.4) * (r.a ?? 1); if (al <= 0) continue; ctx.save(); ctx.globalAlpha = g0 * al;
      const hz = clamp((a[3] - 1900) / 6400) * .8, ink = mixc('#1a2150', haze, hz); if (r.gold > 0) { ctx.save(); ctx.globalAlpha *= r.gold; fill(ctx, poly([a, b, e, d]), mixc('#f7bb45', haze, hz * .6)); ctx.restore(); } if (px > 5) wire(ctx, poly([a, b, e, d]), ink, Math.max(.8, 5.2 * kk * Math.min(1, .35 + px / (54 * kk)))); else fill(ctx, poly([a, b, e, d]), rgba(ink, .55));
      const len = 330 + 440 * ((((k * 53 + c * 31) % 17) + 17) % 17) / 17, wd = o.words?.[k + ',' + c]; if (wd && px > 14) { ctx.save(); const A = P(62, 19), B = P(162, 19), D = P(62, -19); affine4(ctx, A, B, D, 100); ctx.scale(1, 100 / 38); hw(ctx, wd, 0, 38, 38, r.bar ?? 1, { col: ink }); ctx.restore(); } else { const x0 = 62, bu = (r.bar ?? 1) * clamp((W - x - 62) / len), n = R > .01 ? 5 : 1, up = [], lo = []; for (let i = 0; i <= n; i++) { const dx = x0 + len * bu * i / n; up.push(P(dx, 12)); lo.unshift(P(dx, -12)); } if (bu > 0) fill(ctx, poly([...up, ...lo]), ink); }
      if (r.check > 0 && px < 26) {   // far away a check is two strokes: its dry brush would cost much and nobody could see it
        const Q = (p) => [a[0] + (b[0] - a[0]) * (.5 + p[0]) + (d[0] - a[0]) * (.5 + p[1]), a[1] + (b[1] - a[1]) * (.5 + p[0]) + (d[1] - a[1]) * (.5 + p[1])], c = K.CHECK, u1 = clamp(r.check / .4), u2 = clamp((r.check - .4) / .6), A = Q(c.a), M = Q(c.k), E1 = Q(c.e), w = Math.max(.9, .155 * Math.sqrt(px * Math.abs(b[0] - a[0]))), cc = Q([0, 0]);
        if (r.glow > 0) glow(ctx, cc[0], cc[1], 1.35 * Math.abs(b[0] - a[0]), '#f2a93a', r.glow, { sy: clamp(px / Math.abs(b[0] - a[0]), .2, 1) });
        const pts = [A, [lerp(A[0], M[0], u1), lerp(A[1], M[1], u1)]]; if (u2 > 0) pts.push([lerp(M[0], E1[0], u2), lerp(M[1], E1[1], u2)]); line(ctx, pts, r.glow > 0 ? mixc(r.col || ink, '#c8791c', .5 * r.glow) : r.col || ink, w);
      } else if (r.check > 0) { ctx.save(); affine4(ctx, a, b, d, 100); if (r.glow > 0) glow(ctx, 50, 50, 130, '#f2a93a', r.glow); check(ctx, 50, 50, 100, r.check, { col: r.col || (hz > .02 ? ink : P.ink), glow: r.glow > 0 ? '#ffb648' : null, glowA: r.glow }); ctx.restore(); } ctx.restore(); } };
  // close to the camera a strip can be higher than a hand: it is split, so that light and grain change without steps
  const raw = EDGES.filter((z) => z <= far), zs = []; raw.forEach((z, i) => { if (i) { const z1 = raw[i - 1], a = C.p(q.x, lH(q.x, z1), z1), b = C.p(q.x, lH(q.x, z), z), d = Math.abs(a[1] - b[1]); if (a[3] > 60 && d > 40 && Math.min(a[1], b[1]) < 1160 && Math.max(a[1], b[1]) > -60) { const n = Math.min(9, Math.ceil(d / 26)); for (let j = 1; j < n; j++) zs.push(lerp(z1, z, j / n)); } } zs.push(z); });
  let up = HT(zs[zs.length - 1]), kNext = Math.floor(zs[zs.length - 1] / dz);
  for (let i = zs.length - 2; i >= 0; i--) { const z1 = zs[i + 1], z0 = zs[i], lo = HT(z0), ym = Math.min(...up.map((p) => p[1]), ...lo.map((p) => p[1])), yM = Math.max(...up.map((p) => p[1]), ...lo.map((p) => p[1])), vis = yM > -60 && ym < 1160 && lo[0][3] > 60;
    if (vis) { const zm = (z0 + z1) / 2, sl = (lH(q.x, zm + 30) - lH(q.x, zm - 30)) / 60, front = lo.some((p, j) => p[1] >= up[j][1] - .5), hz = clamp((lo[NX >> 1][3] - 1900) / 6400) * .82, tone = lerp(clamp(.6 + sl * .62 + .1 * clamp(lH(q.x, zm) / 300)), .8, fl), col = mixc(ramp(tone), haze, hz);
      if (front) { const sh = poly([...up, ...lo.slice().reverse().map((p) => [p[0], p[1] + .9])]); fill(ctx, sh, NX > 2 ? grad(ctx, up[0][0], 0, up[NX - 1][0], 0, mixc(ramp(tone * lerp(.8, 1, fl)), haze, hz), [.36, col], [.62, col], [1, mixc(ramp(tone * lerp(.72, 1, fl)), haze, hz)]) : col);
        const lv = Math.round(lerp(clamp(1.02 - tone) * .8 + .08, .16, fl) * 13); ctx.save(); ctx.globalAlpha = g0 * .42; ctx.translate(0, goy); fill(ctx, poly([...up, ...lo.slice().reverse()].map((p) => [p[0], p[1] - goy])), K.pat(mixc(ramp(Math.round(Math.max(0, tone - .42) * 18) / 18), haze, Math.round(hz * 12) / 12), lv)); ctx.restore(); } }
    while (kNext * dz - 29 >= z0) { rowAt(kNext); kNext--; }   // a row is written when the paper under its lower edge is there
    while (ti < things.length && things[ti].z >= z0) { ctx.save(); things[ti].draw(C); ctx.restore(); ti++; }
    up = lo; }
  while (ti < things.length) { ctx.save(); things[ti].draw(C); ctx.restore(); ti++; }
  return C;
}
// night sky over the paperland: yh = height of the horizon on the screen; glowA: the light behind the crest
export function landSky(ctx, t, yh, o = {}) {
  const d = yh - 640; K.flat(ctx, '#070a26'); K.bg(ctx, 'landsky', (x) => { x.fillStyle = grad(x, 0, -140, 0, 720, '#070a26', [.42, '#0c1a56'], [.72, '#21409a'], [.9, '#7a6aa6'], [1, '#e7b471']); x.fillRect(-240, -140, 2400, 1360); speck(x, 960, 700, 960, 330, '#f0b767', .5, { soft: .3, grain: .6, top: .62 }); speck(x, 960, -140, 960, 380, '#05071f', .8, { soft: .3, grain: .5 }); }, 0, d); if (d > 60) { ctx.fillStyle = '#070a26'; ctx.fillRect(-1920, -1080, 5760, 1080 - 138 + d); }
  K.stars(ctx, t, { a: o.starA ?? .9, dy: d * .3, dx: o.dx ?? 0, hide: (X, Y) => Y > yh - 60 }); glow(ctx, o.gx ?? 960, yh + 40, 1100, '#f5b45a', (o.glowA ?? .5) * (.92 + .08 * breath(t)), { sy: .5, hard: .35 });
}
// a flag on a pole. (x, y) = foot of the pole, H = length of the pole in px, o: { label, col: [light, base, dark], ink, un 0…1 (unfurled), a (lean), w (length of the cloth / H), dir }
export function flag(ctx, x, y, H, t, o = {}) {
  const a = o.a ?? 0, un = o.un ?? 1, dir = o.dir ?? 1, M = (px, py) => [x + (px * Math.cos(a) - py * Math.sin(a)) * H, y + (px * Math.sin(a) + py * Math.cos(a)) * H], top = M(0, -1), c = o.col || ['#ffe08a', '#f4b542', '#b46d26'], w = o.w ?? .86, hh = o.h ?? .3;
  if (un > .01) { const [tw, th] = o.tex || [w, hh], im = K.plate(['flag', o.label, c[1], tw, th].join('|'), 900, 900 * th / tw, (g, W, Q) => { g.fillStyle = grad(g, 0, 0, W, Q, c[0], [.5, c[1]], [1, c[2]]); g.fillRect(0, 0, W, Q); speck(g, W, Q, W * .3, 0, c[2], .5, { soft: .3, grain: .6 }); const sz = Math.min(Q * .62, W * .84 / textW(o.label, { size: 1 })); type(g, o.label, W / 2, Q / 2 + sz * .34, { size: sz, col: o.ink || P.ink, align: 'center' }); g.fillStyle = rgba(c[2], .6); g.fillRect(0, 0, 10, Q); });
    const n = o.n ?? 16, sag = 1 - un, f = (v) => { const wv = Math.sin(v * 6.2 - t * 5.4 + (o.ph ?? 0)) * .03 * v * un, wx = v * w * (un * .97 + .03) * dir, dr = sag * v * (1.1 - v * .2) * .7 + .05 * v * v; const A = M(wx, -.985 + dr + wv), B = M(wx - .02 * v * dir, -.985 + hh + dr * .92 + wv * 1.2); return { a: A, b: B, sh: Math.cos(v * 6.2 - t * 5.4 + (o.ph ?? 0)) * .16 * (.3 + v) }; };
    if (dir > 0) bent(ctx, im, f, n, { vertical: true, dark: c[2], light: '#fff6d2' }); else { const g = (v) => f(1 - v); bent(ctx, im, g, n, { vertical: true, dark: c[2], light: '#fff6d2' }); } }
  const b = M(0, .01), pw = Math.max(2.4, H * .016); line(ctx, [b, top], o.pole || '#4a2f2c', pw); line(ctx, [[b[0] - pw * .28, b[1]], [top[0] - pw * .28, top[1]]], '#ffd999', pw * .3, { a: .9 }); solid(ctx, circ(top[0], top[1], pw * 1.15), { fill: '#f0b04a', light: [-.5, -.8], lit: '#fff0c0', litW: pw * .7, shade: '#8a5224', shadeW: pw }); return { top, M };
}

// the tape with the word FULL (1.08): two ends on the screen, slack 0…1
export function tape(ctx, a, b, t, o = {}) {
  const im = K.plate('tapeFULL', 1300, 110, (g, W, Q) => { g.fillStyle = grad(g, 0, 0, 0, Q, '#2c3d92', [.4, '#1c2a70'], [1, '#111a4c']); g.fillRect(0, 0, W, Q); speck(g, 0, Q, 0, Q * .2, '#0a1036', .7, { soft: .3, grain: .6 }); g.fillStyle = '#f5bf52'; g.fillRect(0, 7, W, 3.4); g.fillRect(0, Q - 10, W, 3.4); for (let i = 0; i <= 52; i++) { const x = i * 25, l = i % 4 ? 9 : 17; if (Math.abs(x - W / 2) < 176) continue; g.globalAlpha = .8; g.fillRect(x - 1, 12, 2.2, l); g.fillRect(x - 1, Q - 12 - l, 2.2, l); } g.globalAlpha = 1; type(g, 'FULL', W / 2 + 9, 88, { size: 100, col: '#fff3c8', align: 'center', track: .1 }); });
  const sl = o.slack ?? .1, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, H = o.h ?? 98, f = (v) => { const s = Math.sin(Math.PI * v) * sl * 60 + Math.sin(v * 9 - t * 3) * 3 * sl, x = a[0] + dx * v + nx * s, y = a[1] + dy * v + ny * s; return { a: [x - nx * H / 2, y - ny * H / 2], b: [x + nx * H / 2, y + ny * H / 2], sh: Math.sin(v * 9 - t * 3) * .1 * sl }; };
  const sd = o.shadow ?? 26; ctx.save(); ctx.globalAlpha *= .3; const up = [], lo = []; for (let i = 0; i <= 12; i++) { const q = f(i / 12); up.push([q.a[0] + sd * .5, q.a[1] + sd]); lo.unshift([q.b[0] + sd * .5, q.b[1] + sd]); } fill(ctx, poly([...up, ...lo]), '#4a2a30'); ctx.restore(); bent(ctx, im, f, 18, { vertical: true, ov: 1.2 });
}

// ---------- small ink drawings for the lines of the page (units: −1 … 1), drawn stroke by stroke ----------
const arcP = (x, y, r, a0, a1, n = 14, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n); return [x + r * Math.cos(a), y + ry * Math.sin(a)]; }), PI = Math.PI;
const ICON = {
  wrench: [[[-.78, .62], [.18, -.3]], [[-.56, .84], [.4, -.08]], arcP(-.67, .73, .16, -.8, -PI - .8), arcP(.46, -.4, .44, 2.2, 5.1), arcP(.46, -.4, .44, 1.75, -.35), [[.62, -.82], [.36, -.46], [.52, -.26], [.88, -.56]]],
  bill: [[[-.55, -.9], [.55, -.9], [.55, .82], [.37, .66], [.18, .84], [0, .66], [-.18, .84], [-.37, .66], [-.55, .82], [-.55, -.9]], [[-.3, -.55], [.3, -.55]], [[-.3, -.22], [.05, -.22]], [[-.3, .1], [.3, .1]]],
  contract: [[[-.62, -.9], [.3, -.9], [.62, -.56], [.62, .9], [-.62, .9], [-.62, -.9]], [[-.36, -.4], [.36, -.4]], [[-.36, -.1], [.3, -.1]], [[-.4, .55], [-.26, .3], [-.16, .6], [-.02, .36], [.08, .58], [.4, .48]]],
  heart: [[[0, .72], [-.6, .16], [-.82, -.24], [-.62, -.62], [-.28, -.64], [0, -.32], [.28, -.64], [.62, -.62], [.82, -.24], [.6, .16], [0, .72]]],
  moon: [arcP(.0, .05, .72, -1.2, -5.2, 18), arcP(.42, -.2, .62, 4.35 - 2 * PI, 1.35 - 2 * PI, 12).reverse()],
  frame: [[[-.75, -.7], [.75, -.7], [.75, .7], [-.75, .7], [-.75, -.7]], arcP(0, -.14, .2, 0, 2 * PI, 12), arcP(0, .62, .44, PI, 2 * PI, 10)],
  note: [arcP(-.42, .56, .24, 0, 2 * PI, 12), [[-.18, .56], [-.18, -.72], [.62, -.86], [.62, .38]], arcP(.38, .4, .24, 0, 2 * PI, 12)],
  smile: [arcP(0, 0, .8, 0, 2 * PI, 22), [[-.3, -.34], [-.28, -.12]], [[.28, -.34], [.3, -.12]], arcP(0, .06, .44, .15, PI - .15)],
  hands: [[[-.95, .1], [-.5, -.28], [-.05, -.08], [.3, .2], [.1, .4], [-.2, .2]], [[.95, .1], [.5, -.28], [.05, -.22], [-.12, -.04]], [[.95, .5], [.5, .56], [.1, .4]], [[-.95, .5], [-.55, .5], [-.1, .66], [.2, .52]]],
  ring: [arcP(0, 0, .82, 0, 2 * PI, 24), arcP(0, 0, .36, 0, 2 * PI, 14), ...[.25, .75, 1.25, 1.75].map((k) => [[.36 * Math.cos(k * PI), .36 * Math.sin(k * PI)], [.82 * Math.cos(k * PI), .82 * Math.sin(k * PI)]])],
  star: [[[0, -.85], [.2, -.24], [.82, -.24], [.32, .14], [.5, .76], [0, .38], [-.5, .76], [-.32, .14], [-.82, -.24], [-.2, -.24], [0, -.85]]],
  ear: [[[-.3, .8], [-.1, .84], [.06, .6], [.1, .3], [.46, 0], [.5, -.5], [.12, -.84], [-.34, -.7], [-.5, -.3]], [[-.2, -.24], [-.06, -.5], [.2, -.36], [.12, -.06], [-.1, .1]]],
  leaf: [[[-.7, .75], [-.2, .2], [.7, -.75]], [[-.4, .42], [-.6, -.2], [-.1, -.72], [.7, -.75], [.72, 0], [.2, .52], [-.4, .42]]],
  kite: [[[0, -.9], [.55, -.2], [0, .5], [-.55, -.2], [0, -.9]], [[0, -.9], [0, .5]], [[-.55, -.2], [.55, -.2]], [[0, .5], [.2, .66], [-.1, .8], [.15, .95]]],
  cup: [[[-.6, -.4], [-.5, .6], [.3, .6], [.4, -.4], [-.6, -.4]], arcP(.44, .05, .26, -1.3, 1.5), [[-.3, -.6], [-.2, -.8]], [[.05, -.6], [.15, -.85]]],
};
export function icon(ctx, name, x, y, s, u = 1, o = {}) {
  if (u <= 0) return; const L = ICON[name], len = (p) => { let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return l; }, tot = L.reduce((a, p) => a + len(p), 0); let left = u * tot;
  for (const p of L) { if (left <= 0) break; const out = [p[0]]; for (let i = 1; i < p.length && left > 0; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]), k = Math.min(1, left / (d || 1)); out.push([lerp(p[i - 1][0], p[i][0], k), lerp(p[i - 1][1], p[i][1], k)]); left -= d; } line(ctx, out.map(([a, b]) => [x + a * s, y + b * s]), o.col || P.ink, o.w ?? s * .13); }
}
// a gold coin without any currency: ring and a dot row. sp = turn (−1 … 1 narrows it)
export function coin(ctx, x, y, r, sp = 1, o = {}) {
  const k = Math.max(.12, Math.abs(sp)); if (o.shadow !== false) drop(ctx, ell(x, y, r * k, r), r * .12, r * .2, o.shadow || '#6a4a30', .55, 3);
  solid(ctx, ell(x, y, r * k, r), { fill: '#f0ab36', light: [-.5, -.8], lit: '#fff0b8', litW: r * .4, shade: '#a8641f', shadeW: r * .6, rim: '#fff6d0', rimW: Math.max(1.2, r * .05) }); wire(ctx, ell(x, y, r * .72 * k, r * .72), '#a8641f', Math.max(1.2, r * .07), .8); wire(ctx, ell(x - r * .03, y - r * .03, r * .72 * k, r * .72), '#fff0b8', Math.max(.8, r * .035), .8);
}
// match, but B is seen through a SHAPE that both pictures share (a bubble, a bell, a moon), and the shape grows over the whole picture. outline(g) → shape function in B's coordinates, g = growth 1 … 14
export function through(ctx, u, QA, QB, dA, dB, outline, o = {}) {
  const [o0, o1] = o.open || [.2, .85], g = Math.exp(Math.log(o.max ?? 14) * E.in(seg(u, o0, o1)) * .55 + Math.log(o.max ?? 14) * .45 * seg(u, o0, o1));
  K.match(ctx, u, QA, QB, dA, (c) => { c.save(); if (u < o1) { c.beginPath(); outline(g)(c); c.clip(); } dB(c); c.restore(); if (u < o1 && o.edge) wire(c, outline(g), o.edge, 3, .8); }, { clip: false, ease: o.ease || E.ioC, open: [2, 3], fade: o.fade ?? .16 });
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
