// lib/solid.mjs · film 126 · lit forms for Canvas 2D: a small CPU ray caster (lib/solid/solid.c, WASM SIMD) behind a scene builder.
//   Why: robot, hands, rooms and city need the same light from every angle. Matte stipple shading only (no speculars, no textures from photos).
//
//   import { S, M } from './solid.mjs';
//   S.begin({ pos: [x, y, z], look: [x, y, z], fov: 30, roll: 0 }, { ambTop, ambBot, ao, fog: {...} });      // metres, y up, z towards the viewer. stip (default .7) scales all grain: visible at the second look, never at the first
//   const m = S.mat({ col: '#c9d4e6', stip: .5, rim: '#3f62c8', rimI: .4 });                                // materials are cached by content
//   S.dir({ dir: [..] (towards the light), col, i, size, shadow, gobo }); S.point({ pos, col, i, range, shadow }); S.spot({...});
//   S.box(M.at(x, y, z), [hx, hy, hz], m);  S.cap(a, b, ra, rb, m);  S.ell(mtx, [rx, ry, rz], m);  S.loft(mtx, { L, r: [[rx, rz, ox, oz], …] }, m);
//   S.group(k, () => {...})  smooth union of the round forms inside (k = blend radius, 0 = hard);  S.sub(…)  S.paint(…) inside a group: cut / recolour
//   S.glow({ pos, r, col, a, group })  light under the skin of materials with glow: true
//   S.render(ctx)            draws into the current ctx at device resolution, honouring the ctx transform, clip and alpha
//   S.project([x, y, z])     → [X, Y, px per metre, depth] in design space (1920×1080), to pin 2D things to 3D points
//   S.lines(ctx, { rad, col, a })   contour drawing of the last render (id edges), S.depthAt(X, Y) depth in metres of the last render
// RULES: pure function of t, build the whole scene every frame, never keep handles between frames.
import fs from 'node:fs';
import { createCanvas, ImageData } from '@napi-rs/canvas';

const wasm = new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync(new URL('./solid/solid.wasm', import.meta.url))), {}).exports;
const BUF = wasm.memory.buffer, F32 = (p, n) => new Float32Array(BUF, p, n), I32 = (p, n) => new Int32Array(BUF, p, n);
const PW = 48, MW = 40, LW = 48, SW = 12, MAXP = 4096, MAXM = 2048, MAXL = 24, MAXG = 32, NSEG = 8;
const pf = F32(wasm.p_prims(), MAXP * PW), pi = I32(wasm.p_prims(), MAXP * PW), mf = F32(wasm.p_mats(), MAXM * MW), mi = I32(wasm.p_mats(), MAXM * MW);
const lf = F32(wasm.p_lights(), MAXL * LW), li = I32(wasm.p_lights(), MAXL * LW), sf = F32(wasm.p_spots(), MAXG * SW), si = I32(wasm.p_spots(), MAXG * SW);
const spl = F32(wasm.p_splines(), 768 * NSEG * 16), env = F32(wasm.p_env(), 96), noise = F32(wasm.p_noise(), 512 * 512), stats = I32(wasm.p_stats(), 8);
const COL = wasm.p_color(), TBUF = wasm.p_t(), EDGE = wasm.p_edge(), TEX = wasm.p_tex(), texinfo = I32(wasm.p_texinfo(), 24 * 32);
export const memory = { BUF, COL, wasm, env };

// ---------- noise for the stipple: fine grain without low frequencies, 1.5–2 px cells ----------
{ let s = 4242; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, N = 512, w = new Float32Array(N * N), a = new Float32Array(N * N), b = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) w[i] = r() + r() + r() - 1.5;
  const blur = (src, dst, sig) => { const R = Math.ceil(sig * 3), k = []; let sum = 0; for (let i = -R; i <= R; i++) { const v = Math.exp(-i * i / (2 * sig * sig)); k.push(v); sum += v; } const tmp = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = 0; for (let i = -R; i <= R; i++) v += src[y * N + ((x + i) & 511)] * k[i + R]; tmp[y * N + x] = v / sum; } for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = 0; for (let i = -R; i <= R; i++) v += tmp[((y + i) & 511) * N + x] * k[i + R]; dst[y * N + x] = v / sum; } };
  blur(w, a, .5); blur(w, b, 1.5); let m2 = 0; for (let i = 0; i < N * N; i++) { a[i] -= b[i]; m2 += a[i] * a[i]; } const sd = Math.sqrt(m2 / (N * N));
  for (let i = 0; i < N * N; i++) noise[i] = Math.max(-1, Math.min(1, a[i] / sd * .42)); }

// ---------- colour ----------
const HEX = new Map();
export function linc(h) { // '#rrggbb' or [r, g, b] (already linear) -> linear rgb
  if (Array.isArray(h)) return h; let v = HEX.get(h); if (v) return v; const n = parseInt(h.slice(1), 16); v = [n >> 16, (n >> 8) & 255, n & 255].map((c) => { c /= 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }); HEX.set(h, v); return v;
}
const mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

// ---------- vectors, rigid transforms (local -> world), degrees ----------
export const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: (a) => Math.hypot(a[0], a[1], a[2]), norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  mix: (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u],
};
const D2R = Math.PI / 180;
export class M { // columns x, y, z (axes) and o (origin)
  constructor(x = [1, 0, 0], y = [0, 1, 0], z = [0, 0, 1], o = [0, 0, 0], ax = true) { this.x = x; this.y = y; this.z = z; this.o = o; this.axis = ax; }
  static at(x = 0, y = 0, z = 0) { return new M(undefined, undefined, undefined, [x, y, z]); }
  // frame at o whose y axis runs along dir; ref gives the z side
  static along(o, dir, ref = [0, 0, 1]) { const y = V.norm(dir); let x = V.cross(y, ref); if (V.len(x) < 1e-4) x = V.cross(y, [1, 0, 0]); x = V.norm(x); return new M(x, y, V.cross(x, y), o, false); }
  p(q) { return [this.o[0] + this.x[0] * q[0] + this.y[0] * q[1] + this.z[0] * q[2], this.o[1] + this.x[1] * q[0] + this.y[1] * q[1] + this.z[1] * q[2], this.o[2] + this.x[2] * q[0] + this.y[2] * q[1] + this.z[2] * q[2]]; }
  v(q) { return [this.x[0] * q[0] + this.y[0] * q[1] + this.z[0] * q[2], this.x[1] * q[0] + this.y[1] * q[1] + this.z[1] * q[2], this.x[2] * q[0] + this.y[2] * q[1] + this.z[2] * q[2]]; }
  inv(w) { const d = V.sub(w, this.o); return [V.dot(d, this.x), V.dot(d, this.y), V.dot(d, this.z)]; }
  t(x = 0, y = 0, z = 0) { return new M(this.x, this.y, this.z, this.p([x, y, z]), this.axis); }
  rx(a) { if (!a) return this; const c = Math.cos(a * D2R), s = Math.sin(a * D2R); return new M(this.x, V.add(V.mul(this.y, c), V.mul(this.z, s)), V.add(V.mul(this.y, -s), V.mul(this.z, c)), this.o, false); }
  ry(a) { if (!a) return this; const c = Math.cos(a * D2R), s = Math.sin(a * D2R); return new M(V.add(V.mul(this.x, c), V.mul(this.z, -s)), this.y, V.add(V.mul(this.x, s), V.mul(this.z, c)), this.o, false); }
  rz(a) { if (!a) return this; const c = Math.cos(a * D2R), s = Math.sin(a * D2R); return new M(V.add(V.mul(this.x, c), V.mul(this.y, s)), V.add(V.mul(this.x, -s), V.mul(this.y, c)), this.z, this.o, false); }
  mul(b) { return new M(this.v(b.x), this.v(b.y), this.v(b.z), this.p(b.o), this.axis && b.axis); }
  // glide from frame a to frame b: origins on a line, axes on the shortest arc (both frames right-handed)
  static mix(a, b, u) {
    const q = (m) => { const [a0, a1, a2] = m.x, [b0, b1, b2] = m.y, [c0, c1, c2] = m.z, tr = a0 + b1 + c2; let s; if (tr > 0) { s = Math.sqrt(tr + 1) * 2; return [(b2 - c1) / s, (c0 - a2) / s, (a1 - b0) / s, s / 4]; } if (a0 > b1 && a0 > c2) { s = Math.sqrt(1 + a0 - b1 - c2) * 2; return [s / 4, (b0 + a1) / s, (c0 + a2) / s, (b2 - c1) / s]; } if (b1 > c2) { s = Math.sqrt(1 + b1 - a0 - c2) * 2; return [(b0 + a1) / s, s / 4, (c1 + b2) / s, (c0 - a2) / s]; } s = Math.sqrt(1 + c2 - a0 - b1) * 2; return [(c0 + a2) / s, (c1 + b2) / s, s / 4, (a1 - b0) / s]; };
    const p = q(a); let r = q(b), d = p.reduce((v, x, i) => v + x * r[i], 0); if (d < 0) { r = r.map((x) => -x); d = -d; } const th = Math.acos(Math.min(1, d)), k0 = th < 1e-3 ? 1 - u : Math.sin((1 - u) * th) / Math.sin(th), k1 = th < 1e-3 ? u : Math.sin(u * th) / Math.sin(th); let [x, y, z, w] = p.map((v, i) => v * k0 + r[i] * k1); const l = Math.hypot(x, y, z, w); x /= l; y /= l; z /= l; w /= l;
    return new M([1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)], [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)], [2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)], V.mix(a.o, b.o, u), false);
  }
}

// natural / clamped cubic through the knots (uniform), coefficients for f in 0..1 per segment
const SPL = new Map();
function splineCoef(kn, clampA, clampB) {
  const n = kn.length - 1, h = new Array(n + 1).fill(0), out = [];
  for (let ch = 0; ch < 4; ch++) { const y = kn.map((k) => k[ch] ?? (ch === 1 ? k[0] : 0)), a = [], b = [], c = [], d = []; // slopes by a tridiagonal solve
    for (let i = 0; i <= n; i++) { if (i === 0) { a.push(0); if (clampA) { b.push(1); c.push(0); d.push(0); } else { b.push(2); c.push(1); d.push(3 * (y[1] - y[0])); } } else if (i === n) { c.push(0); if (clampB) { a.push(0); b.push(1); d.push(0); } else { a.push(1); b.push(2); d.push(3 * (y[n] - y[n - 1])); } } else { a.push(1); b.push(4); c.push(1); d.push(3 * (y[i + 1] - y[i - 1])); } }
    for (let i = 1; i <= n; i++) { const w = a[i] / b[i - 1]; b[i] -= w * c[i - 1]; d[i] -= w * d[i - 1]; } const m = new Array(n + 1); m[n] = d[n] / b[n]; for (let i = n - 1; i >= 0; i--) m[i] = (d[i] - c[i] * m[i + 1]) / b[i];
    out.push({ y, m }); }
  const R = []; for (let i = 0; i < n; i++) { const A = [], B = [], C = [], D = []; for (const { y, m } of out) { A.push(2 * (y[i] - y[i + 1]) + m[i] + m[i + 1]); B.push(3 * (y[i + 1] - y[i]) - 2 * m[i] - m[i + 1]); C.push(m[i]); D.push(y[i]); } R.push([...A, ...B, ...C, ...D]); }
  return R;
}

const OFF = {}; // one offscreen canvas + ImageData per frame size (never one per frame: the napi canvas leaks)
function offscreen(w, h, key = '') { const k = key + w + 'x' + h; if (!OFF[k]) { const c = createCanvas(w, h); OFF[k] = { c, x: c.getContext('2d'), id: new ImageData(w, h) }; } return OFF[k]; }

const AMB = { ambTop: '#33479c', ambBot: '#141b4d', ao: .85, aoR: .38, exposure: 1, rim: 1, stip: .7, side: [0, 0, 1], sideCol: '#2b3a86', sideI: 0 };
class Scene {
  np = 0; nm = 0; nl = 0; ns = 0; nspl = 0; grp = 0; curK = 0; curG = 0; op = 0; gate = 0; flags = 3; mats = new Map(); texs = new Map(); nt = 0; texTop = 0; frame = 0;
  // cam { pos, look, fov (vertical, degrees), roll (degrees), up, shift: [dx, dy] (design px, lens shift) }
  begin(cam, o = {}) {
    this.np = this.nl = this.ns = this.nspl = 0; this.grp = 0; this.curG = 0; this.curK = 0; this.op = 0; this.gate = 0; this.flags = 3;
    if (this.nm > MAXM / 2) { this.nm = 0; this.mats.clear(); }
    const q = { ...AMB, ...o }, F = V.norm(V.sub(cam.look, cam.pos)); let R = V.norm(V.cross(F, cam.up || [0, 1, 0])), U = V.cross(R, F);
    if (cam.roll) { const c = Math.cos(cam.roll * D2R), s = Math.sin(cam.roll * D2R), r2 = V.add(V.mul(R, c), V.mul(U, s)); U = V.add(V.mul(R, -s), V.mul(U, c)); R = r2; }
    this.cam = { ...cam, F, R, U, f: 540 / Math.tan((cam.fov ?? 30) * D2R / 2), sx: cam.shift?.[0] ?? 0, sy: cam.shift?.[1] ?? 0 };
    env.set(cam.pos, 0); env.set(R, 3); env.set(U, 6); env.set(F, 9);
    env[25] = q.exposure; env.set(mul(linc(q.ambTop), q.ambI ?? 1), 26); env.set(mul(linc(q.ambBot), q.ambI ?? 1), 29); env[42] = q.ao; env[43] = q.aoR; env[44] = q.rim; env[45] = q.stip; env.set(V.norm(q.side), 47); env[50] = q.sideI; env.set(linc(q.sideCol), 54);
    const g = q.fog; env[35] = g ? g.d ?? 0 : 0; env[36] = g?.start ?? 0; env.set(linc(g?.col ?? '#0b0f2a'), 32); env[51] = g?.y0 ?? 0; env[52] = g?.fall ?? 1; env[53] = g?.low ?? 0; if (g && !g.d && g.low) env[35] = 1e-6;
    this.setNoise(o.t ?? 0); return this;
  }
  setNoise(t, hz = 10) { const f = Math.floor(t * hz + 1e-6); env[40] = (f * 197) % 512; env[41] = (f * 331) % 512; }
  // ----- materials: { col, stip, emi (hex), emiI, wrap, rim (hex), rimI, rimP, unlit, glow, hollow, pat: {...}, tex, amb, shade (hex), shadeK, nofog }
  mat(o) {
    if (typeof o === 'number') return o; if (typeof o === 'string') o = { col: o }; const key = JSON.stringify(o); let i = this.mats.get(key); if (i != null) return i; if (this.nm >= MAXM) throw new Error('solid: too many materials'); i = this.nm++; this.mats.set(key, i); const b = i * MW;
    mf.set(linc(o.col ?? '#8090b0'), b); mf[b + 3] = o.stip ?? .55; mf.set(mul(linc(o.emi ?? '#000000'), o.emiI ?? 1), b + 4); mf[b + 7] = o.wrap ?? .18; mf.set(mul(linc(o.rim ?? '#4a6fe0'), o.rimI ?? 0), b + 8); mf[b + 11] = o.rimP ?? 2;
    mi[b + 12] = (o.unlit ? 1 : 0) | (o.glow ? 2 : 0) | (o.hollow ? 4 : 0) | (o.nofog ? 16 : 0);
    const P = o.pat, kinds = { tiles: 1, planks: 2, windows: 3, stripes: 4, blend: 5, panel: 6 }; mi[b + 13] = P ? kinds[P.k] : 0; mi[b + 14] = o.tex ?? -1; mi[b + 15] = (P?.faces ?? o.faces ?? []).reduce((s, f) => s | 1 << { l: 0, r: 1, b: 2, t: 3, bk: 4, f: 5 }[f], 0);
    const pp = P ? { tiles: [P.su, P.sv ?? P.su, (P.g ?? .004) / 2, P.ou ?? 0, P.ov ?? 0, P.tone ?? .12, P.bond ?? 0], planks: [P.su ?? 1.6, P.sv ?? .16, (P.g ?? .006) / 2, 0, 0, P.tone ?? .16], windows: [P.su, P.sv, P.wu, P.wv, P.lit ?? .3, P.seed ?? 0, P.e ?? 1], stripes: [P.per, P.duty ?? .5, P.ph ?? 0, P.axis === 'x' ? 1 : 0], blend: [P.y0, P.y1], panel: [P.iu, P.iv, P.lw ?? .004, P.rows ?? 1] }[P.k] : []; for (let k = 0; k < 8; k++) mf[b + 16 + k] = pp[k] ?? 0;
    mf.set(linc(P?.col ?? '#0b0f2a'), b + 24); mf[b + 27] = o.amb ?? 1; mf.set(o.tm ?? [0, 0, 0, 0], b + 28); mf.set(linc(o.shade ?? '#0b0f2a'), b + 32); mf[b + 35] = o.shadeK ?? 0; mf[b + 36] = o.texGlow ?? 0; mf[b + 37] = o.texI ?? 1; return i;
  }
  // upload a canvas as texture (rgba, with mips). Same name = same slot; pass fresh: true when its content changes every frame.
  tex(name, cv, fresh = false) {
    let T = this.texs.get(name); if (T && !fresh) return T.i; const w = cv.width, h = cv.height; if (!T) { let lv = 1, W = w, H = h, sz = w * h * 4; while (Math.max(W, H) > 2 && lv < 10) { W = Math.max(1, W >> 1); H = Math.max(1, H >> 1); sz += W * H * 4; lv++; } T = { i: this.nt++, off: this.texTop, lv }; this.texTop += sz; if (this.texTop > 48 * 1024 * 1024 || T.i > 23) throw new Error('solid: texture memory full'); this.texs.set(name, T); }
    const d = cv.getContext('2d').getImageData(0, 0, w, h).data, u = new Uint8Array(BUF, TEX + T.off, w * h * 4); u.set(d); const I = T.i * 32; texinfo[I] = w; texinfo[I + 1] = h; texinfo[I + 2] = T.lv; texinfo[I + 4] = T.off; let W = w, H = h, src = T.off;
    for (let l = 1; l < T.lv; l++) { const w2 = Math.max(1, W >> 1), h2 = Math.max(1, H >> 1), dst = src + W * H * 4, a = new Uint8Array(BUF, TEX + src, W * H * 4), b = new Uint8Array(BUF, TEX + dst, w2 * h2 * 4); for (let y = 0; y < h2; y++) for (let x = 0; x < w2; x++) { const x0 = Math.min(W - 1, x * 2), x1 = Math.min(W - 1, x * 2 + 1), y0 = Math.min(H - 1, y * 2), y1 = Math.min(H - 1, y * 2 + 1); for (let k = 0; k < 4; k++) b[(y * w2 + x) * 4 + k] = (a[(y0 * W + x0) * 4 + k] + a[(y0 * W + x1) * 4 + k] + a[(y1 * W + x0) * 4 + k] + a[(y1 * W + x1) * 4 + k] + 2) >> 2; } texinfo[I + 4 + l] = dst; W = w2; H = h2; src = dst; }
    return T.i;
  }
  // ----- lights. dir points TOWARDS the light. gobo: { c, u, v (unit axes), w, h (half sizes), nx, ny, bar } = a window the light comes through
  light(type, o) {
    if (this.nl >= MAXL) throw new Error('solid: too many lights'); const b = this.nl++ * LW; for (let k = 0; k < LW; k++) lf[b + k] = 0; li[b] = type; li[b + 1] = o.shadow === false ? 0 : 1; li[b + 2] = o.gobo ? 1 : 0; li[b + 3] = o.gate ?? -1;
    lf.set(o.pos ?? [0, 0, 0], b + 4); lf[b + 7] = o.range ?? 6; lf.set(V.norm(o.dir ?? [0, 1, 0]), b + 8); lf[b + 11] = o.size ?? .05; lf.set(mul(linc(o.col ?? '#ffffff'), o.i ?? 1), b + 12); lf[b + 15] = Math.cos((o.inner ?? 18) * D2R); if (o.zone) { lf.set(o.zone[0], b + 16); lf.set(o.zone[1], b + 20); } lf[b + 19] = Math.cos((o.outer ?? 26) * D2R); lf[b + 23] = o.stip ?? .5;
    const g = o.gobo; if (g) { lf.set(g.c, b + 24); lf[b + 27] = g.w; lf.set(g.u, b + 28); lf[b + 31] = g.h; lf.set(g.v, b + 32); lf[b + 35] = g.bar ?? .02; lf[b + 36] = g.nx ?? 1; lf[b + 37] = g.ny ?? 1; } lf[b + 38] = o.wrap ?? 0; lf[b + 39] = o.pw ?? 3; lf[b + 40] = o.maxd ?? 12; lf[b + 41] = o.soft ?? 0; return this;
  }
  dir(o) { return this.light(0, o); } point(o) { return this.light(1, o); } spot(o) { return this.light(2, o); }
  glow(o) { if (this.ns >= MAXG || (o.a ?? 1) <= 0) return this; const b = this.ns++ * SW; sf.set(o.pos, b); sf[b + 3] = o.r; sf.set(linc(o.col ?? '#ffb35c'), b + 4); sf[b + 7] = o.a ?? 1; si[b + 8] = o.group ?? -1; sf[b + 9] = o.core ?? 1; return this; }
  // ----- primitives
  prim(type, mtx, p, mat, c, r, op = this.op) {
    if (this.np >= MAXP) throw new Error('solid: too many primitives'); const b = this.np++ * PW; pi[b] = type; pi[b + 1] = this.curK > 0 || this.inGroup ? this.curG : ++this.grp + 1e5 | 0; pi[b + 2] = op; pi[b + 3] = this.mat(mat); pi[b + 4] = (op === 2 ? this.flags & ~2 : this.flags) | (mtx && mtx.axis ? 8 : 0); pf[b + 5] = this.curK; pi[b + 6] = 0; pi[b + 7] = this.gate;
    if (mtx) { const { x, y, z, o } = mtx; pf[b + 8] = x[0]; pf[b + 9] = x[1]; pf[b + 10] = x[2]; pf[b + 11] = -V.dot(x, o); pf[b + 12] = y[0]; pf[b + 13] = y[1]; pf[b + 14] = y[2]; pf[b + 15] = -V.dot(y, o); pf[b + 16] = z[0]; pf[b + 17] = z[1]; pf[b + 18] = z[2]; pf[b + 19] = -V.dot(z, o); }
    for (let k = 0; k < 16; k++) pf[b + 20 + k] = p[k] ?? 0; pf[b + 36] = c[0]; pf[b + 37] = c[1]; pf[b + 38] = c[2]; pf[b + 39] = r; return b;
  }
  group(k, fn) { const s = [this.curK, this.curG, this.inGroup]; this.curK = k; this.curG = ++this.grp; this.inGroup = true; const id = this.curG; fn(id); [this.curK, this.curG, this.inGroup] = s; return id; }
  sub(fn) { const o = this.op; this.op = 1; fn(); this.op = o; return this; }
  paint(fn) { const o = this.op; this.op = 2; fn(); this.op = o; return this; }
  // visibility: ghost(fn) = casts shadows but is not drawn, noShadow(fn), withGate(id, fn) = only lights with the same gate id reach it
  ghost(fn) { const f = this.flags; this.flags = 2; fn(); this.flags = f; return this; }
  noShadow(fn) { const f = this.flags; this.flags = f & ~2; fn(); this.flags = f; return this; }
  noAo(fn) { const f = this.flags; this.flags = f | 4; fn(); this.flags = f; return this; }
  withGate(g, fn) { const f = this.gate; this.gate = g; fn(); this.gate = f; return this; }
  // sharp box, exact (walls, doors, furniture); inside sub()/paint() it becomes an rbox. o.hole = [x, y, r]: a round opening through its z side, rays pass as if the box were not there
  box(m, h, mat, o) { if (this.op) return this.rbox(m, h, .0004, mat); const H = o?.hole, b = this.prim(3, m, [h[0], h[1], h[2], 0, H?.[0], H?.[1], H?.[2]], mat, m.o, Math.hypot(...h)); if (H && H[2] > 0) pi[b + 4] |= 32; return b; }
  rbox(m, h, r, mat, o = {}) { return this.prim(2, m, [h[0], h[1], h[2], r, o.disp ?? 0, o.freq ?? 9, o.seed ?? 1], mat, m.o, Math.hypot(...h) + (o.disp ?? 0)); }
  ell(m, r, mat) { return this.prim(1, m, [r[0], r[1], r[2], 1 / r[0], 1 / r[1], 1 / r[2]], mat, m.o, Math.max(...r)); }
  sph(c, r, mat) { return this.prim(0, null, [...c, r, 0, 0, 0, 0, 0, 1], mat, c, r); }
  cap(a, b, ra, rb, mat) { const d = V.sub(b, a), l2 = V.dot(d, d), l = Math.sqrt(l2), s = l > 1e-6 ? (rb - ra) / l : 0; return this.prim(0, null, [...a, ra, ...d, rb - ra, l2 > 1e-12 ? 1 / l2 : 0, 1 / Math.sqrt(1 + s * s)], mat, V.mix(a, b, .5), l / 2 + Math.max(ra, rb)); }
  cyl(m, r, hh, mat, round = .004) { return this.prim(4, m, [r, hh, round], mat, m.o, Math.hypot(r, hh)); }     // axis y, half height hh
  torus(m, R, r, mat) { return this.prim(5, m, [R, r], mat, m.o, R + r); }                                       // ring in the local xz plane
  arc(m, R, r, half, mat) { return this.prim(7, m, [R, r, Math.sin(half * D2R), Math.cos(half * D2R)], mat, m.o, R + r); } // arc in local xy, opening round +y
  // loft along local y from 0 to L: knots r = [[rx, rz, ox, oz], …] evenly spaced (2–9), top / bot = height of the domed end (0 = flat, edge rounded by round)
  loft(m, o, mat) {
    const kn = o.r.map((k) => (Array.isArray(k) ? k : [k, k])), n = kn.length - 1; if (n > NSEG) throw new Error('loft: at most 9 knots'); const top = o.top ?? 0, bot = o.bot ?? 0, key = JSON.stringify(kn) + (top > 0) + (bot > 0); let c = SPL.get(key); if (!c) { if (SPL.size > 5000) SPL.clear(); c = splineCoef(kn, bot > 0, top > 0); SPL.set(key, c); }
    if (this.nspl >= 768) throw new Error('solid: too many lofts'); const si0 = this.nspl++; for (let i = 0; i < n; i++) spl.set(c[i], (si0 * NSEG + i) * 16);
    let rm = 0, om = 0; for (const k of kn) { rm = Math.max(rm, Math.hypot(k[0], k[1] ?? k[0]) / (o.sq ? 1 : Math.SQRT2) * (o.sq ? 1 : 1), k[0], k[1] ?? k[0]); om = Math.max(om, Math.abs(k[2] ?? 0), Math.abs(k[3] ?? 0)); } rm = rm * 1.06 + om;
    const c0 = m.p([0, (o.L + top - bot) / 2, 0]), R = Math.hypot((o.L + top + bot) / 2, rm) + (o.disp ?? 0); const f = o.folds || {};
    const b = this.prim(6, m, [o.L, n, top, bot, o.round ?? 0, o.sq ? 1 : 0, f.a ?? 0, f.ph ?? 0, f.y0 ?? 0, f.y1 ?? o.L * .7, 0, o.disp ?? 0, o.freq ?? 9, o.seed ?? 1], mat, c0, R); pi[b + 6] = si0; return b;
  }
  // ----- output
  device(ctx) { const m = ctx.getTransform(), { f, sx, sy } = this.cam, det = m.a * m.d - m.b * m.c, ia = m.d / det, ib = -m.c / det, ic = -m.b / det, id = m.a / det, ie = -(ia * m.e + ib * m.f), jf = -(ic * m.e + id * m.f); // device px -> design px -> image plane
    env[12] = ia / f; env[13] = ib / f; env[14] = (ie - 960 - sx) / f; env[15] = -ic / f; env[16] = -id / f; env[17] = -(jf - 540 - sy) / f;
    env[18] = m.a * f; env[19] = -m.c * f; env[20] = m.a * (960 + sx) + m.c * (540 + sy) + m.e; env[21] = m.b * f; env[22] = -m.d * f; env[23] = m.b * (960 + sx) + m.d * (540 + sy) + m.f; env[24] = 1 / (Math.sqrt(Math.abs(det)) * f); return m; }
  // o: { rect: [x, y, w, h] design px to draw (default: whole frame), aa: false for speed }
  render(ctx, o = {}) {
    const W = ctx.canvas.width, H = ctx.canvas.height, m = this.device(ctx); env[37] = this.np; env[38] = this.nl; env[39] = this.ns; let x0 = 0, y0 = 0, x1 = W, y1 = H; if (W > 1920 || H > 1080) throw new Error('solid: canvas larger than 1920x1080');
    if (o.rect) { const [x, y, w, h] = o.rect, c = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b]) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]); x0 = Math.max(0, Math.floor(Math.min(...c.map((q) => q[0])))); x1 = Math.min(W, Math.ceil(Math.max(...c.map((q) => q[0])))); y0 = Math.max(0, Math.floor(Math.min(...c.map((q) => q[1])))); y1 = Math.min(H, Math.ceil(Math.max(...c.map((q) => q[1])))); }
    this.last = { W, H, x0, y0, x1, y1, m }; if (x1 <= x0 || y1 <= y0) return this;
    wasm.render(W, H, x0, y0, x1, y1, o.aa === false ? 0 : 1); this.blit(ctx, COL, o); return this;
  }
  blit(ctx, ptr, o = {}) { const { W, H, x0, y0, x1, y1 } = this.last, off = offscreen(W, H, o.key || ''); const src = new Uint8ClampedArray(BUF, ptr, W * H * 4), dst = off.id.data; if (x0 === 0 && x1 === W) dst.set(src.subarray(y0 * W * 4, y1 * W * 4), y0 * W * 4); else for (let y = y0; y < y1; y++) dst.set(src.subarray((y * W + x0) * 4, (y * W + x1) * 4), (y * W + x0) * 4);
    off.x.clearRect(0, 0, W, H); off.x.putImageData(off.id, 0, 0, x0, y0, x1 - x0, y1 - y0); if (o.tint) { off.x.save(); off.x.globalCompositeOperation = 'source-in'; off.x.fillStyle = o.tint; off.x.fillRect(0, 0, W, H); off.x.restore(); } if (ctx) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(off.c, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0); ctx.restore(); } return off.c; }
  // contour lines of the last render. o: { rad (line half width, design px), col, a, outer (silhouette only), glow (px blur) }
  lines(ctx, o = {}) {
    const L = this.last; if (!L || L.x1 <= L.x0) return; const k = L.W / 1920; wasm.edges(L.W, L.H, L.x0, L.y0, L.x1, L.y1, Math.max(.45, (o.rad ?? 1.4) * k), o.outer ? 1 : 0); const im = this.blit(null, EDGE, { key: 'e', tint: o.col ?? '#8fe6ff' });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha *= o.a ?? 1; if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.filter = `blur(${o.glow * k}px)`; ctx.globalAlpha *= .8; ctx.drawImage(im, 0, 0); ctx.restore(); } ctx.drawImage(im, 0, 0); ctx.restore();
  }
  project(p) { const { pos, F, R, U, f, sx, sy } = this.cam, d = V.sub(p, pos), z = V.dot(d, F); if (z < 1e-3) return null; return [960 + sx + V.dot(d, R) / z * f, 540 + sy - V.dot(d, U) / z * f, f / z, z]; }
  depthAt(X, Y) { const L = this.last, m = L.m, x = Math.round(m.a * X + m.c * Y + m.e), y = Math.round(m.b * X + m.d * Y + m.f); if (x < L.x0 || y < L.y0 || x >= L.x1 || y >= L.y1) return 1e9; return F32(TBUF, L.W * L.H)[y * L.W + x]; }
  seen(p, tol = .05) { const q = this.project(p); return q ? this.depthAt(q[0], q[1]) > V.len(V.sub(p, this.cam.pos)) - tol : false; } // is a 3D point in front of everything drawn?
  get stats() { return { prims: this.np, mats: this.nm, lights: this.nl, edgePx: stats[0], px: stats[1] }; }
}
export const S = new Scene();

// ---------- two-bone chain: elbow position for shoulder a, hand target b, lengths l1 l2, pole = a point the elbow bends towards ----------
export function ik2(a, b, l1, l2, pole) {
  let d = V.sub(b, a), L = V.len(d); const mx = (l1 + l2) * .999, mn = Math.abs(l1 - l2) * 1.001 + 1e-4; let B = b; if (L > mx) { B = V.add(a, V.mul(d, mx / L)); L = mx; d = V.sub(B, a); } else if (L < mn) { L = mn; }
  const u = V.norm(d), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); let q = V.sub(pole, a); q = V.sub(q, V.mul(u, V.dot(q, u))); if (V.len(q) < 1e-5) q = V.cross(u, [0, 0, 1]); q = V.norm(q); return { e: V.add(a, V.add(V.mul(u, x), V.mul(q, h))), b: B };
}
