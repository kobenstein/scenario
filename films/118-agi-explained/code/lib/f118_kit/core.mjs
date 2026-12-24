// f118 kit · core: palette, eases, stipple grain, shapes, volume, light, type. Read ../f118_kit.mjs for the overview of all exports.
import { W, H, rgba, clamp, prng, canvas } from '../../../../../bausatz/base.mjs';
import { freeze } from '../../../../../bausatz/light.mjs';
export { W, H, rgba, clamp, prng };

// ---------- palette (stil/STIL-editorial-nacht.md, measured on the key picture) ----------
export const P = {
  night: '#080b27', night1: '#0a1334', night2: '#0e112c', indigo: '#0a184a', indigo1: '#0c1f5c', indigo2: '#151f4b',
  blue: '#193f8c', blue1: '#33497a', blue2: '#394773',
  core: '#fefde2', core1: '#fef4bf', gold: '#fbdc7c', gold1: '#f5bf52', gold2: '#e39a35', umber: '#9e6a34', umber1: '#5d3a2a', umber2: '#33223a',
  halo: '#ead295', halo1: '#dec688', shadow: '#9e7d54', shadow1: '#a28f7b',
  coat: '#f2b632', coatLit: '#ffd766', coatDim: '#c9812a', coatDark: '#8c5224',
  skin: '#e7a25a', skinLit: '#ffdfae', skinDim: '#a75a30', skinDark: '#6a3324',   // the same as SKIN.you in hands.mjs: "you" have one skin
  cream: '#fefcde', paper: '#fbf0cf', paper1: '#eddcae', paper2: '#cdb487', ink: '#141a45', ink1: '#1f2a63',
  cyan: '#8fe6ff', cyanW: '#d8f7ff', cyanM: '#3db4dc', cyanD: '#0a6f8c', cyanN: '#0b3357', mute: '#a49fc4', dusk: '#3b2f6e',
};

// ---------- time ----------
export const lerp = (a, b, u) => a + (b - a) * u;
export const seg = (t, a, b) => clamp((t - a) / (b - a));                       // 0…1 between two times
export const E = {
  out: (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x)), outQ: (x) => 1 - (1 - x) ** 4, outC: (x) => 1 - (1 - x) ** 3,
  in: (x) => x ** 3, inQ: (x) => x ** 4, io: (x) => (x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2),
  ioC: (x) => (x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2), sio: (x) => -(Math.cos(Math.PI * x) - 1) / 2, sm: (x) => x * x * (3 - 2 * x),
  back: (x, s = 1.4) => 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2,
};
export const go = (t, t0, d, ease = E.out) => ease(seg(t, t0, t0 + d));           // eased move: starts at t0, takes d seconds
export const spring = (t, t0, { f = 2.6, d = 7 } = {}) => { const x = t - t0; if (x <= 0) return 0; const w = f * 2 * Math.PI; return 1 - Math.exp(-d * x) * (Math.cos(w * x) + d / w * Math.sin(w * x)); };
export const shake = (t, t0, { f = 5, d = 7, a = 1 } = {}) => { const x = t - t0; return x <= 0 ? 0 : a * Math.exp(-d * x) * Math.sin(f * 2 * Math.PI * x); };   // ring-down after a hit
export const sway = (t, p = 0, s = 1) => .55 * Math.sin(t * .61 * s + p) + .3 * Math.sin(t * 1.13 * s + p * 1.7 + 1) + .15 * Math.sin(t * 2.07 * s + p * 2.3 + 2);   // never still, −1…1
export const breath = (t, p = 0) => .5 + .5 * Math.sin(t * 1.55 + p);
export const flick = (t, p = 0) => .5 + .22 * Math.sin(t * 7.1 + p) + .16 * Math.sin(t * 12.7 + p * 2.1) + .12 * Math.sin(t * 23.3 + p * 3.3);   // candle / bulb flicker 0…1
export const polar = (x, y, r, a) => [x + r * Math.cos(a), y + r * Math.sin(a)];
export function ik(ax, ay, bx, by, l1, l2, bend = 1) {   // two-bone joint: returns the elbow / knee between a and b (b is clamped to the reach)
  let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1e-6; const m = (l1 + l2) * .999; if (d > m) { dx *= m / d; dy *= m / d; d = m; }
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), b = Math.atan2(dy, dx) + a * bend;
  return { j: [ax + l1 * Math.cos(b), ay + l1 * Math.sin(b)], e: [ax + dx, ay + dy] };
}

// ---------- colour ----------
const hx = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mixc = (a, b, u) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * clamp(u)).toString(16).padStart(2, '0')).join(''); };
export const grad = (ctx, x0, y0, x1, y1, ...s) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); s.forEach((c, i) => (Array.isArray(c) ? g.addColorStop(c[0], c[1]) : g.addColorStop(s.length < 2 ? 0 : i / (s.length - 1), c))); return g; };
export const gradR = (ctx, x, y, r, ...s) => { const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(.01, r)); s.forEach((c, i) => (Array.isArray(c) ? g.addColorStop(c[0], c[1]) : g.addColorStop(s.length < 2 ? 0 : i / (s.length - 1), c))); return g; };

// ---------- stipple: one organic noise tile, thresholded at LV nested densities. Same pixels in every level, so bands never show ----------
const TN = 256; export const LV = 14;
const mkNoise = (TN, sd) => {
  const r = prng(sd), n = TN * TN, w = new Float32Array(n); for (let i = 0; i < n; i++) w[i] = r() - .5;
  const blur = (src, s) => { const R = Math.ceil(s * 3), k = []; let S = 0; for (let i = -R; i <= R; i++) { k.push(Math.exp(-i * i / (2 * s * s))); S += k[k.length - 1]; } const a = new Float32Array(n), b = new Float32Array(n);
    for (let y = 0; y < TN; y++) for (let x = 0; x < TN; x++) { let v = 0; for (let i = -R; i <= R; i++) v += k[i + R] * src[y * TN + ((x + i + TN) % TN)]; a[y * TN + x] = v / S; }
    for (let y = 0; y < TN; y++) for (let x = 0; x < TN; x++) { let v = 0; for (let i = -R; i <= R; i++) v += k[i + R] * a[((y + i + TN) % TN) * TN + x]; b[y * TN + x] = v / S; } return b; };
  const a = blur(w, .6), b = blur(w, 1.35), d = new Float32Array(n); for (let i = 0; i < n; i++) d[i] = a[i] - b[i];
  const idx = Array.from({ length: n }, (_, i) => i).sort((p, q) => d[p] - d[q]), u = new Float32Array(n); idx.forEach((p, i) => { u[p] = (i + .5) / n; }); return u;
}, NOISE = mkNoise(TN, 4711);
export const noiseAt = (x, y) => NOISE[(((y | 0) % TN + TN) % TN) * TN + (((x | 0) % TN + TN) % TN)];
const PATS = new Map(), [, PCTX] = canvas(8, 8), TMP = {}, qz = (v) => Math.min(255, Math.round(v / 6) * 6), qc = (c) => { const q = hx(c); return (qz(q[0]) << 16) | (qz(q[1]) << 8) | qz(q[2]); };   // colours are rounded a little, so that animated colours do not make a new pattern in every frame
// (a pattern made straight from ImageData loses its pixels at the next garbage collection, so it goes through a canvas)
const tile = (n, c, alpha) => { const [cv, x] = TMP[n] = TMP[n] || canvas(n, n), im = x.createImageData(n, n), r = c >> 16, g = (c >> 8) & 255, b = c & 255; for (let j = 0, k = 0; j < n * n; j++, k += 4) { im.data[k] = r; im.data[k + 1] = g; im.data[k + 2] = b; im.data[k + 3] = Math.round(255 * alpha(j)); } x.putImageData(im, 0, 0); return PCTX.createPattern(cv, 'repeat'); };
export function pat(col, i) {   // cached pattern of colour col at density level i (0 = few grains … LV - 1 = almost solid)
  i = Math.max(0, Math.min(LV - 1, i | 0)); const c = qc(col), k = c * 32 + i; let p = PATS.get(k); if (!p) { const d = (i + .6) / LV; p = tile(TN, c, (j) => clamp((d - NOISE[j]) * 4.5 + .5)); PATS.set(k, p); } return p;
}
// grain of n nested bands (density falls from the edge inwards) as it looks inside band b = 1…n: one thin fill instead of n big ones
const T1 = 128, COV = (() => { const N1 = mkNoise(T1, 815); return Array.from({ length: LV }, (_, i) => Float32Array.from(N1, (v) => clamp(((i + .6) / LV - v) * 4.5 + .5))); })(), ACC = new Map();
export function patBand(col, b, n, top = .8, g = .6) {
  const c = qc(col), k = c + '|' + b + '|' + n + '|' + Math.round(top * 20) + '|' + Math.round(g * 10); let p = ACC.get(k);
  if (!p) { const L = []; for (let i = b; i <= n; i++) L.push(COV[Math.max(0, Math.min(LV - 1, Math.round((1 - (i - .5) / n) * top * LV)))]); p = tile(T1, c, (j) => { let q = 1; for (const v of L) q *= 1 - g * v[j]; return 1 - q; }); ACC.set(k, p); } return p;
}

// ---------- shapes: a shape is a function (ctx, dx = 0, dy = 0) that adds its outline to the current path ----------
export const poly = (pts) => { const f = (c, dx = 0, dy = 0) => { pts.forEach((p, i) => (i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy))); c.closePath(); }; f.pts = pts; return f; };
// smooth closed curve through points (Catmull-Rom); [x, y, 1] = corner; k = roundness
export const blob = (pts, k = 1) => {
  const n = pts.length, q = [];
  for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n], a = p1[2] ? 0 : k / 6, b = p2[2] ? 0 : k / 6; q.push([p1[0] + (p2[0] - p0[0]) * a, p1[1] + (p2[1] - p0[1]) * a, p2[0] - (p3[0] - p1[0]) * b, p2[1] - (p3[1] - p1[1]) * b, p2[0], p2[1]]); }
  const f = (c, dx = 0, dy = 0) => { c.moveTo(pts[0][0] + dx, pts[0][1] + dy); for (const s of q) c.bezierCurveTo(s[0] + dx, s[1] + dy, s[2] + dx, s[3] + dy, s[4] + dx, s[5] + dy); c.closePath(); }; f.pts = pts; return f;
};
export const circ = (x, y, r) => (c, dx = 0, dy = 0) => { c.moveTo(x + r + dx, y + dy); c.arc(x + dx, y + dy, r, 0, Math.PI * 2); c.closePath(); };
export const ell = (x, y, rx, ry, rot = 0) => (c, dx = 0, dy = 0) => { c.moveTo(x + rx * Math.cos(rot) + dx, y + rx * Math.sin(rot) + dy); c.ellipse(x + dx, y + dy, Math.max(.01, rx), Math.max(.01, ry), rot, 0, Math.PI * 2); c.closePath(); };
export const rrect = (x, y, w, h, r = 0) => (c, dx = 0, dy = 0) => c.roundRect(x + dx, y + dy, w, h, Math.max(0, Math.min(r, w / 2, h / 2)));
export const join = (...s) => (c, dx = 0, dy = 0) => s.forEach((f) => f && f(c, dx, dy));
// svg path data (M L H V C S Q Z, absolute) drawn with a placement m = { x, y, s, r, flip }
export function svg(d, m = {}) {
  const tk = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g), { x = 0, y = 0, s = 1, r = 0, flip = 1 } = m, cs = Math.cos(r), sn = Math.sin(r), out = []; let i = 0, cmd = '', cx = 0, cy = 0, lx = 0, ly = 0;
  const M = (px, py) => { px *= s * flip; py *= s; return [x + px * cs - py * sn, y + px * sn + py * cs]; }, num = () => +tk[i++];
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
    if (cmd === 'Z' || cmd === 'z') { out.push(['Z']); continue; }
    if (cmd === 'M' || cmd === 'L') { cx = num(); cy = num(); out.push([cmd, ...M(cx, cy)]); if (cmd === 'M') cmd = 'L'; lx = cx; ly = cy; }
    else if (cmd === 'H') { cx = num(); out.push(['L', ...M(cx, cy)]); lx = cx; ly = cy; } else if (cmd === 'V') { cy = num(); out.push(['L', ...M(cx, cy)]); lx = cx; ly = cy; }
    else if (cmd === 'C') { const a = num(), b = num(), e = num(), f = num(); cx = num(); cy = num(); out.push(['C', ...M(a, b), ...M(e, f), ...M(cx, cy)]); lx = e; ly = f; }
    else if (cmd === 'S') { const a = 2 * cx - lx, b = 2 * cy - ly, e = num(), f = num(); cx = num(); cy = num(); out.push(['C', ...M(a, b), ...M(e, f), ...M(cx, cy)]); lx = e; ly = f; }
    else if (cmd === 'Q') { const a = num(), b = num(); cx = num(); cy = num(); out.push(['Q', ...M(a, b), ...M(cx, cy)]); lx = a; ly = b; } else throw new Error('svg: ' + cmd);
  }
  return (c, dx = 0, dy = 0) => { for (const o of out) { if (o[0] === 'M') c.moveTo(o[1] + dx, o[2] + dy); else if (o[0] === 'L') c.lineTo(o[1] + dx, o[2] + dy); else if (o[0] === 'C') c.bezierCurveTo(o[1] + dx, o[2] + dy, o[3] + dx, o[4] + dy, o[5] + dx, o[6] + dy); else if (o[0] === 'Q') c.quadraticCurveTo(o[1] + dx, o[2] + dy, o[3] + dx, o[4] + dy); else c.closePath(); } };
}
// centre line through the joints as a smooth curve: n samples per bone, [x, y, radius] each (radius eased between the joints)
export function spine(J, R, n = 9, k = 1) {
  const S = [], m = J.length;
  for (let i = 0; i < m - 1; i++) { const p0 = J[Math.max(0, i - 1)], p1 = J[i], p2 = J[i + 1], p3 = J[Math.min(m - 1, i + 2)];
    for (let j = 0; j < n + (i === m - 2 ? 1 : 0); j++) { const u = j / n, v = u * u, w = v * u, h = (a, b, c, d) => .5 * k * ((-a + c) * u + (2 * a - 5 * b + 4 * c - d) * v + (-a + 3 * b - 3 * c + d) * w) + (k < 1 ? (1 - k) * (c - b) * u : 0) + b;
      const e = u * u * (3 - 2 * u); S.push([h(p0[0], p1[0], p2[0], p3[0]), h(p0[1], p1[1], p2[1], p3[1]), R[i] + (R[i + 1] - R[i]) * e]); } }
  return S;
}
// cuts loops out of an offset line: where it crosses itself the part in between goes, the crossing becomes the corner (the crease of a bent thumb)
export const unloop = (A) => { for (let i = 0; i < A.length - 3; i++) for (let j = A.length - 2; j > i + 1; j--) { const a = A[i], b = A[i + 1], c = A[j], d = A[j + 1], x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = d[0] - c[0], y2 = d[1] - c[1], q = x1 * y2 - y1 * x2; if (Math.abs(q) < 1e-9) continue; const u = ((c[0] - a[0]) * y2 - (c[1] - a[1]) * x2) / q, v = ((c[0] - a[0]) * y1 - (c[1] - a[1]) * x1) / q; if (u >= 0 && u <= 1 && v >= 0 && v <= 1) { A.splice(i + 1, j - i, [a[0] + x1 * u, a[1] + y1 * u, a.length > 2 ? lerp(a[2], b[2], u) : undefined]); break; } } return A; };
// limb: a tapered, bent, solid form (finger, arm, leg, sleeve) around a joint chain. capA / capB: 1 = round end, 0 = flat cut, .5 = flatter
export function limb(J, R, { n = 9, k = 1, capA = 1, capB = 1 } = {}) {
  const S = spine(J, R, n, k), L = [], Q = [], m = S.length, nrm = (i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(m - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  S.forEach((p, i) => { const [nx, ny] = nrm(i); L.push([p[0] + nx * p[2], p[1] + ny * p[2]]); Q.push([p[0] - nx * p[2], p[1] - ny * p[2]]); });
  const cap = (i, dir, sq) => { const [nx, ny] = nrm(i), p = S[i], o = [], K = 7; for (let j = 1; j < K; j++) { const a = Math.PI * j / K, c = Math.cos(a), s = Math.sin(a) * sq; o.push([p[0] + (nx * c * dir + ny * s * dir) * p[2], p[1] + (ny * c * dir - nx * s * dir) * p[2]]); } return o; };
  unloop(L); unloop(Q); const pts = [...L, ...cap(m - 1, 1, capB), ...Q.reverse(), ...cap(0, -1, capA)]; const f = poly(pts); f.spine = S; return f;
}
export const xf = (pts, { x = 0, y = 0, s = 1, r = 0, flip = 1 } = {}) => { const c = Math.cos(r), n = Math.sin(r); return pts.map(([a, b, k]) => { a *= s * flip; b *= s; return k ? [x + a * c - b * n, y + a * n + b * c, k] : [x + a * c - b * n, y + a * n + b * c]; }); };

// ---------- painting ----------
export function fill(ctx, shape, style, rule) { ctx.beginPath(); shape(ctx); ctx.fillStyle = style; ctx.fill(rule || 'nonzero'); }
export function clipTo(ctx, shape, fn, rule) { ctx.save(); ctx.beginPath(); shape(ctx); ctx.clip(rule || 'nonzero'); fn(ctx); ctx.restore(); }
export function line(ctx, pts, col, w, { a = 1, cap = 'round', close = false, dash } = {}) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = cap; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); if (close) ctx.closePath(); ctx.stroke(); ctx.restore(); }
export function wire(ctx, shape, col, w, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); shape(ctx); ctx.stroke(); ctx.restore(); }
const BIG = (c) => c.rect(-6000, -6000, 14000, 14000);
// stippled crescent along the inside edge of a shape, on the side the vector (vx, vy) points to; call inside clipTo(shape). n = steps
export function crescent(ctx, shape, vx, vy, w, col, a = 1, { n = w > 40 ? 9 : 6, top = .8, pow = 1.25, soft = .55, grain = .62 } = {}) {
  if (a <= 0 || w <= .4) return; const d = Math.hypot(vx, vy) || 1, g0 = ctx.globalAlpha, o = (i) => w * (i / n) ** pow; vx /= d; vy /= d; ctx.save();
  if (soft > 0) { const ns = Math.min(n, w > 40 ? 6 : 4), q = (i) => w * (i / ns) ** pow; ctx.fillStyle = col; for (let i = ns; i >= 1; i--) { ctx.beginPath(); BIG(ctx); shape(ctx, -vx * q(i), -vy * q(i)); ctx.globalAlpha = g0 * a * soft * 2 / (ns + 1) * (1 - (i - .5) / ns) * 1.25; ctx.fill('evenodd'); } }
  if (grain > 0) { ctx.globalAlpha = g0 * a; for (let i = 1; i <= n; i++) { ctx.beginPath(); shape(ctx, -vx * o(i), -vy * o(i)); shape(ctx, -vx * o(i - 1), -vy * o(i - 1)); ctx.fillStyle = patBand(col, i, n, top, grain); ctx.fill('evenodd'); } }
  ctx.restore();
}
// the workhorse. o: { fill, light: [x, y] towards the light, lit, litW, litA, shade, shadeW, shadeA, rim, rimW, rimA, top }
export function solid(ctx, shape, o = {}) {
  fill(ctx, shape, o.fill ?? P.indigo2); let [lx, ly] = o.light || [-.6, -.8]; if (o.light && o.light[2] === 'p') { const q = o.at || (shape.pts ? shape.pts.reduce((a, p) => [a[0] + p[0] / shape.pts.length, a[1] + p[1] / shape.pts.length], [0, 0]) : [0, 0]); [lx, ly] = lightDir(o.light, q[0], q[1]); }
  if (!(o.shade || o.lit || o.rim || o.inside)) return;
  clipTo(ctx, shape, () => {
    if (o.shade) crescent(ctx, shape, -lx, -ly, o.shadeW ?? 40, o.shade, o.shadeA ?? 1, { n: o.n, top: o.top ?? .85, soft: o.soft, grain: o.grain });
    if (o.lit) crescent(ctx, shape, lx, ly, o.litW ?? 26, o.lit, o.litA ?? 1, { n: o.n, top: o.top ?? .85, soft: o.soft, grain: o.grain });
    if (o.inside) o.inside(ctx);
    if (o.rim) { ctx.save(); ctx.globalAlpha *= o.rimA ?? 1; ctx.beginPath(); BIG(ctx); const d = Math.hypot(lx, ly) || 1, q = o.rimW ?? 3; shape(ctx, -lx / d * q, -ly / d * q); ctx.fillStyle = o.rim; ctx.fill('evenodd'); ctx.restore(); }
  });
}
// form: a closed contour [x, y, w] modelled by light along its own normals: shade where it turns away, light where it faces it. w = 0…1 fades all modelling out where the part grows
// out of another part (finger out of palm). o: { fill, light, lit, litW, litA, shade, shadeW, shadeA, line, lineW, lineA, rim, rimW, rimA, inside, grain, soft }
export const curve = (pts, k = 1, m = 8) => { const n = pts.length, o = []; for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n], a = p1[3] ? 0 : k / 6, b = p2[3] ? 0 : k / 6, c1 = [p1[0] + (p2[0] - p0[0]) * a, p1[1] + (p2[1] - p0[1]) * a], c2 = [p2[0] - (p3[0] - p1[0]) * b, p2[1] - (p3[1] - p1[1]) * b], w1 = p1[2] ?? 1, w2 = p2[2] ?? 1;
  for (let j = 0; j < m; j++) { const u = j / m, v = 1 - u, A = v * v * v, B = 3 * v * v * u, C = 3 * v * u * u, D = u * u * u; o.push([A * p1[0] + B * c1[0] + C * c2[0] + D * p2[0], A * p1[1] + B * c1[1] + C * c2[1] + D * p2[1], w1 + (w2 - w1) * u * u * (3 - 2 * u)]); } } return o; };   // [x, y, weight, corner] → dense contour
export const lightDir = (L, x, y) => { const l = L || [-.5, -.85], dx = l[2] === 'p' ? l[0] - x : l[0], dy = l[2] === 'p' ? l[1] - y : l[1], d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d]; };   // direction to the light at (x, y); light = [dx, dy] or a point light [x, y, 'p']
export function form(ctx, pts, o = {}) {
  const n = pts.length, sh = poly(pts); if (o.fill !== null) fill(ctx, sh, o.fill); let A = 0; for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; A += p[0] * q[1] - q[0] * p[1]; } const sg = A > 0 ? 1 : -1, LT = o.light || [-.5, -.85], pl = LT[2] === 'p', ul = Math.hypot(LT[0], LT[1]) || 1, lx = LT[0] / ul, ly = LT[1] / ul;
  const N = pts.map((p, i) => { let tx = 0, ty = 0; for (let j = 1; j <= 2; j++) { const a = pts[(i - j + n) % n], b = pts[(i + j) % n]; tx += b[0] - a[0]; ty += b[1] - a[1]; } const d = Math.hypot(tx, ty) || 1; return [sg * ty / d, -sg * tx / d]; }), D = N.map((v, i) => { if (!pl) return v[0] * lx + v[1] * ly; const dx = LT[0] - pts[i][0], dy = LT[1] - pts[i][1], d = Math.hypot(dx, dy) || 1; return (v[0] * dx + v[1] * dy) / d; }), g0 = ctx.globalAlpha;
  const off = (wf) => { pts.forEach((p, i) => { const w = wf(i), x = p[0] - N[i][0] * w, y = p[1] - N[i][1] * w; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); }, ring = (wf) => { ctx.beginPath(); off(() => -3); off(wf); };
  const band = (col, W, a, amt) => { if (!col || a <= 0 || W < .5) return; const m = W > 30 ? 7 : 5, wd = (j, m) => (j ? (i) => W * (j / m) ** 1.2 * amt[i] - (1 - amt[i]) * 2 : () => -3), sf = o.soft ?? .5, gr = o.grain ?? .6;
    if (sf > 0) { const ms = W > 60 ? 6 : 4; ctx.fillStyle = col; for (let j = ms; j >= 1; j--) { ring(wd(j, ms)); ctx.globalAlpha = g0 * a * sf * 2 / (ms + 1) * (1 - (j - .5) / ms) * 1.3; ctx.fill('evenodd'); } }
    if (gr > 0) { ctx.globalAlpha = g0 * a; for (let j = 1; j <= m; j++) { ctx.beginPath(); off(wd(j - 1, m)); off(wd(j, m)); ctx.fillStyle = patBand(col, j, m, .85, gr); ctx.fill('evenodd'); } } ctx.globalAlpha = g0; };
  clipTo(ctx, sh, () => { const wt = (i) => pts[i][2] ?? 1, dn = D.map((d, i) => clamp(-d * 1.15 + .12) * wt(i)), up = D.map((d, i) => clamp(d * 1.15 - .05) * wt(i));
    band(o.shade, o.shadeW ?? 30, o.shadeA ?? 1, dn); band(o.lit, o.litW ?? 18, o.litA ?? 1, up); if (o.inside) { ctx.save(); o.inside(ctx); ctx.restore(); }
    if (o.line) { ctx.globalAlpha = g0 * (o.lineA ?? .7); const lw = o.lineW ?? 2.4; ring((i) => (lw * (.25 + .75 * clamp(-D[i] + .35)) + 3) * wt(i) - 3); ctx.fillStyle = o.line; ctx.fill('evenodd'); ctx.globalAlpha = g0; }
    if (o.rim) { ctx.globalAlpha = g0 * (o.rimA ?? .9); const rw = o.rimW ?? 3; ring((i) => (rw * clamp(D[i] * 1.6 - .25) + 3) * wt(i) - 3); ctx.fillStyle = o.rim; ctx.fill('evenodd'); ctx.globalAlpha = g0; } });
  return sh;
}
// stippled linear fade inside the current clip: dense at (x0, y0), gone at (x1, y1)
export function speck(ctx, x0, y0, x1, y1, col, a = 1, { top = .8, wide = 3000, soft = .6, grain = .6 } = {}) {
  if (a <= 0) return; const L = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L, n = L < 70 ? 6 : L < 170 ? 9 : LV - 1, g0 = ctx.globalAlpha, ax = Math.abs(uy) < 1e-4 ? 1 : Math.abs(ux) < 1e-4 ? 2 : 0; ctx.save();
  const strip = (p, q) => { if (ax === 1) ctx.fillRect(Math.min(x0 + ux * p, x0 + ux * q), y0 - wide, q - p, 2 * wide); else if (ax === 2) ctx.fillRect(x0 - wide, Math.min(y0 + uy * p, y0 + uy * q), 2 * wide, q - p); else { const a0 = x0 + ux * p, b0 = y0 + uy * p, a1 = x0 + ux * q, b1 = y0 + uy * q, w = uy * wide, h = ux * wide; ctx.beginPath(); ctx.moveTo(a0 - w, b0 + h); ctx.lineTo(a1 - w, b1 + h); ctx.lineTo(a1 + w, b1 - h); ctx.lineTo(a0 + w, b0 - h); ctx.closePath(); ctx.fill(); } };
  if (soft > 0) { ctx.globalAlpha = g0 * a * soft; ctx.fillStyle = grad(ctx, x0, y0, x1, y1, rgba(col, 1), [.5, rgba(col, .42)], [1, rgba(col, 0)]); strip(-wide, L); }
  if (grain > 0) { ctx.globalAlpha = g0 * a * grain; for (let i = 0; i < n; i++) { ctx.fillStyle = pat(col, Math.round((1 - (i + .5) / n) * top * LV)); strip(i ? L * i / n : -wide, L * (i + 1) / n); } }   // edge to edge: an overlap adds up to a stripe per band in additive light (lamp cone)
  ctx.restore();
}
// stippled radial fade: dense at r0, gone at r1 (r0 > r1 = dense outside). sy squashes it to an ellipse
export function speckR(ctx, x, y, r0, r1, col, a = 1, { top = .8, sy = 1, soft = .6, grain = .6 } = {}) {
  if (a <= 0) return; const n = LV - 1, g0 = ctx.globalAlpha, T2 = Math.PI * 2, out = r0 > r1, R = Math.max(r0, r1); ctx.save(); ctx.translate(x, y); if (sy !== 1) ctx.scale(1, sy);
  if (soft > 0) { ctx.globalAlpha = g0 * a * soft; const g = ctx.createRadialGradient(0, 0, Math.min(r0, r1), 0, 0, R); if (out) { g.addColorStop(0, rgba(col, 0)); g.addColorStop(.5, rgba(col, .42)); g.addColorStop(1, rgba(col, 1)); } else { g.addColorStop(0, rgba(col, 1)); g.addColorStop(.5, rgba(col, .42)); g.addColorStop(1, rgba(col, 0)); } ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, T2); ctx.fill(); }
  if (grain > 0 && R > 70 && R < 760) { const sz = Math.round(70 * Math.exp(Math.round(Math.log(R / 70) / .11) * .11)), lo = Math.round(Math.min(r0, r1) / R * 20) / 20, c = qc(col), pl = plate(['sr', c, sz, lo, out, Math.round(top * 20)].join('|'), 2 * sz, 2 * sz, (g) => { const m = 2 * sz, im = g.createImageData(m, m); for (let j = 0, k = 0; j < m; j++) for (let i = 0; i < m; i++, k += 4) { const q = Math.hypot(i - sz, j - sz) / sz; if (q >= 1 || (out && q < lo)) continue; const d = top * (out ? (q - lo) / (1 - lo || 1) : 1 - Math.max(0, q - lo) / (1 - lo || 1)); im.data[k] = c >> 16; im.data[k + 1] = (c >> 8) & 255; im.data[k + 2] = c & 255; im.data[k + 3] = Math.round(255 * clamp((d - NOISE[(j % TN) * TN + (i % TN)]) * 4.5 + .5) * clamp(d * 14)); } g.putImageData(im, 0, 0); }); ctx.globalAlpha = g0 * a * grain; ctx.scale(R / sz, R / sz); ctx.drawImage(pl, -sz, -sz); }
  else if (grain > 0) { ctx.globalAlpha = g0 * a * grain; for (let i = 0; i < n; i++) { const p = r0 + (r1 - r0) * i / n, q = r0 + (r1 - r0) * (i + 1) / n, hi = Math.max(p, q), lo = !out && i === 0 ? 0 : Math.min(p, q); ctx.beginPath(); ctx.moveTo(hi + .3, 0); ctx.arc(0, 0, hi + .3, 0, T2); ctx.closePath(); if (lo > .5) { ctx.moveTo(lo, 0); ctx.arc(0, 0, lo, 0, -T2, true); ctx.closePath(); } ctx.fillStyle = pat(col, Math.round((1 - (i + .5) / n) * top * LV)); ctx.fill('evenodd'); } }
  ctx.restore();
}
// soft light: additive radial glow, optional stippled dust in it
export function glow(ctx, x, y, r, col, a = 1, { core = null, sy = 1, dust = 0, op = 'lighter', hard = .25 } = {}) {
  if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalCompositeOperation = op; ctx.globalAlpha *= a; ctx.translate(x, y); if (sy !== 1) ctx.scale(1, sy);
  ctx.fillStyle = gradR(ctx, 0, 0, r, [0, rgba(core || col, 1)], [hard, rgba(col, .5)], [.6, rgba(col, .14)], [1, rgba(col, 0)]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  if (dust > 0) speckR(ctx, 0, 0, r * .1, r * .82, col, dust, { top: .42, soft: 0, grain: 1 }); ctx.restore();
}
// halo along a contour (outside glow): nested stippled strokes plus a soft one
export function halo(ctx, shape, col, w, a = 1, { n = 8, soft = .5, top = .5 } = {}) {
  if (a <= 0) return; const g0 = ctx.globalAlpha; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round'; ctx.beginPath(); shape(ctx);
  for (let i = n; i >= 1; i--) { ctx.lineWidth = 2 * w * (i / n) ** 1.7; if (soft) { ctx.globalAlpha = g0 * a * soft * .2 * (1 - (i - 1) / n); ctx.strokeStyle = col; ctx.stroke(); }
    ctx.globalAlpha = g0 * a * .3; ctx.strokeStyle = pat(col, Math.round((1 - (i - .5) / n) * top * LV)); ctx.stroke(); } ctx.restore();
}
// plates: paint something rich ONCE on its own canvas and reuse it: plate('key', w, h, (ctx, w, h) => {…}) → canvas for ctx.drawImage
const PLATES = new Map();
export function plate(key, w, h, paint) { let c = PLATES.get(key); if (!c) { const [cv, x] = canvas(Math.ceil(w), Math.ceil(h)); paint(x, w, h); c = freeze(cv); PLATES.set(key, c); } return c; }

// soft disc of grain without any rings (big glows). Cached as one plate per colour and size: keep R constant, move only x, y, a. o: { pow (falloff), top (density in the middle), hole 0…1, sy, base (plate radius, when R moves) }
export function stipple(ctx, x, y, R, col, a = 1, { pow = 1.6, top = .6, hole = 0, sy = 1, base } = {}) {
  if (a <= .002 || R < 2) return; const R0 = base ?? Math.ceil(R / 80) * 80, n = 2 * R0, c = plate(['st', col, R0, pow, top, hole].join('|'), n, n, (g) => {
    const im = g.createImageData(n, n), q = hx(col); for (let j = 0, i = 0; j < n; j++) for (let k = 0; k < n; k++, i += 4) { const r = Math.hypot(k - R0, j - R0) / R0; if (r >= 1 || r < hole) continue; const d = top * (1 - r) ** pow; im.data[i] = q[0]; im.data[i + 1] = q[1]; im.data[i + 2] = q[2]; im.data[i + 3] = Math.round(255 * clamp((d - NOISE[(j % TN) * TN + (k % TN)]) * 4.5 + .5) * clamp(d * 14)); } g.putImageData(im, 0, 0); });
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(R / R0, R / R0 * sy); ctx.drawImage(c, -R0, -R0); ctx.restore();
}
// perspective map of the unit square onto four corners [TL, TR, BR, BL]: returns (u, v) => [x, y]
export function persp([a, b, c, d]) { const sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], x1 = b[0] - c[0], x2 = d[0] - c[0], y1 = b[1] - c[1], y2 = d[1] - c[1], D = x1 * y2 - x2 * y1 || 1e-6, g = (sx * y2 - x2 * sy) / D, h = (x1 * sy - sx * y1) / D, A = b[0] - a[0] + g * b[0], B = d[0] - a[0] + h * d[0], F = b[1] - a[1] + g * b[1], G = d[1] - a[1] + h * d[1]; return (u, v) => { const w = g * u + h * v + 1; return [(A * u + B * v + a[0]) / w, (F * u + G * v + a[1]) / w]; }; }

// ---------- type (Instrument Serif for numbers and titles, Inter for labels) ----------
const WID = new Map(), WG = (w) => (w >= 550 ? 600 : w >= 450 ? 500 : 400), fnt = (o) => (o.font === 'sans' ? `${WG(o.weight ?? 600)} ${o.size}px Inter` : `${o.size}px "Instrument Serif${o.italic ? ' Italic' : ''}"`);
const [, MX] = canvas(8, 8);
export function textW(s, o) { const q = { size: 100, font: o.font, weight: o.weight, italic: o.italic }, k = fnt(q) + '|' + (o.track ?? 0) + '|' + s; let w = WID.get(k); if (w == null) { MX.font = fnt(q); w = MX.measureText(s).width / 100 + (o.track ?? 0) * s.length; WID.set(k, w); } return w * o.size; }   // track in em
// one line of type. o: { size, font: 'serif' | 'sans', weight, italic, col, align, a, track (em), glow (colour), glowR }
export function type(ctx, s, x, y, o = {}) {
  const q = { size: 60, font: 'serif', col: P.cream, align: 'left', a: 1, track: 0, ...o }; if (q.a <= 0 || !s) return 0; const w = textW(s, q), x0 = q.align === 'center' ? x - (w - q.track * q.size) / 2 : q.align === 'right' ? x - w + q.track * q.size : x;
  ctx.save(); ctx.globalAlpha *= q.a; ctx.font = fnt(q); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = (q.track * q.size).toFixed(2) + 'px'; ctx.fillStyle = q.col;
  if (q.glow) { ctx.shadowColor = q.glow; ctx.shadowBlur = q.glowR ?? q.size * .35; } ctx.fillText(s, x0, y); ctx.restore(); return w;
}
// masked word rise: every word slides up from behind its own base line at its time. words = [['ALMOST', 32.55], …]; o as in type + { dur, out, gap, lead }
export function rise(ctx, t, words, x, y, o = {}) {
  const q = { size: 60, font: 'serif', dur: .55, gap: .26, track: 0, ...o, col: o.col || P.cream }, ws = words.map(([s]) => textW(s, q)), tot = ws.reduce((a, b) => a + b, 0) + q.gap * q.size * (words.length - 1), asc = q.size * (q.asc ?? .95), desc = q.size * (q.desc ?? .3); let px = q.align === 'center' ? x - tot / 2 : q.align === 'right' ? x - tot : x;
  words.forEach(([s, t0, col], i) => { const u = go(t, t0, q.dur, E.out), v = q.out != null ? E.in(seg(t, q.out + i * .03, q.out + i * .03 + .3)) : 0; if (u > 0 && v < 1) { ctx.save(); ctx.beginPath(); ctx.rect(px - q.size * .12, y - asc, ws[i] + q.size * .24, asc + desc); ctx.clip(); type(ctx, s, px, y + (1 - u) * (asc + desc) - v * (asc + desc), { ...q, align: 'left', col: col || q.col }); ctx.restore(); } px += ws[i] + q.gap * q.size; });
  return { w: tot, x0: q.align === 'center' ? x - tot / 2 : q.align === 'right' ? x - tot : x };
}
// small source line (min 22 px), e.g. source(ctx, t, t0, 'PNAS, 2026', x, y)
export function source(ctx, t, t0, s, x, y, o = {}) { const u = go(t, t0, .6) * (o.a ?? 1), size = o.size ?? 24; if (u <= 0) return; const w = textW(s, { size, font: 'sans', weight: 500, track: .08 }), x0 = o.align === 'center' ? x - w / 2 - 14 : o.align === 'right' ? x - w - 28 : x;
  ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = o.tick || P.gold1; ctx.fillRect(x0, y - size * .72, 4, size * .86 * u); ctx.restore(); type(ctx, s, x0 + 18, y + (1 - u) * 8, { size, font: 'sans', weight: 500, col: o.col || P.halo1, track: .08, a: u }); }
