// engine/index.mjs · The Good Takeoff picture engine (Opus 5.6). Author in JavaScript, light in native code (native/core.cc).
// A film writes scene(t, g): a pure function of time that sets camera, sky and lights and draws forms. Everything else (edges, motion blur, light, grain) is the engine's work.
//   const g = new Gfx({ scale: .5 });                         design space is always 1920x1080, metres in the world (x right, y up, z into the picture)
//   g.frame(t, scene, { samples: 12, post: {...} })            -> Buffer rgb24, or yuv420p BT.709 with { yuv: true }
// No scenes and no motifs in here: a film brings its own shapes. See README.md.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { Geo } from './geo.mjs';
export * from './math.mjs';
export { Geo } from './geo.mjs';
import { V, I34, clamp } from './math.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), require = createRequire(import.meta.url);

// ---------- native part: compiled once per machine and source state, kept in the cache folder ----------
export function loadCore(shaders) {
  const dir = path.join(here, 'native'), files = ['simd.h', 'core.cc'].map((f) => path.join(dir, f)); if (shaders) files.push(shaders);
  const cpu = fs.readFileSync('/proc/cpuinfo', 'utf8').match(/flags\s*:.*/)?.[0] ?? '', key = crypto.createHash('sha1').update(files.map((f) => fs.readFileSync(f)).join('\0') + cpu).digest('hex').slice(0, 12);
  const out = path.join(process.env.ENGINE_CACHE || path.join(process.env.HOME || '/tmp', '.cache', 'takeoff-engine'), `core-${key}.node`);
  if (!fs.existsSync(out)) { fs.mkdirSync(path.dirname(out), { recursive: true }); const inc = path.join(path.dirname(process.execPath), '..', 'include', 'node'), tmp = `${out}.${process.pid}`;
    execFileSync('g++', ['-O3', '-march=native', '-ffast-math', '-fno-math-errno', '-shared', '-fPIC', '-std=c++17', '-Wno-psabi', `-I${inc}`, `-I${dir}`, ...(shaders ? [`-DFILM_SHADERS="${shaders}"`, '-DFILM_PATTERNS'] : []), '-o', tmp, files[1]], { stdio: 'inherit' }); fs.renameSync(tmp, out); }
  return require(out);
}

// ---------- colour: '#rrggbb' or [r, g, b] linear ----------
const HEX = new Map();
export function lin(c) { if (typeof c !== 'string') return c; let v = HEX.get(c); if (!v) { const n = parseInt(c.slice(1), 16); v = [n >> 16, (n >> 8) & 255, n & 255].map((x) => { x /= 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); HEX.set(c, v); } return v; }
export const gain = (c, k) => lin(c).map((x) => x * k);
export const mixc = (a, b, u) => { a = lin(a); b = lin(b); return [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * u); };

// ---------- tables shared with core.cc ----------
const MAT = { dark: [0, 3, '#0a1030'], mid: [3, 3, '#1b2a66'], lit: [6, 3, '#e8b24a'], hot: [9, 3, '#fff3b8'], emi: [12, 3, [0, 0, 0]], trans: [15, 1, 0], amb0: [16, 1, .1], amb1: [17, 1, .8], side: [18, 1, .3], key: [19, 1, 1], wrap: [20, 1, .15], stip: [21, 1, .7], stipA: [22, 1, .55], haze: [23, 1, 1], rim: [24, 1, 0], rimP: [25, 1, 3], transK: [26, 1, 0], twoSided: [27, 1, 1], unlit: [28, 1, 0], noShadow: [29, 1, 0], ax: [30, 1, 0], ay: [31, 1, 0], tex: [32, 1, -1], texMode: [33, 1, 0], blend: [34, 1, 0], alpha: [35, 1, 1], pattern: [36, 1, 0], pp: [37, 8, [0, 0, 0, 0, 0, 0, 0, 0]], id: [45, 1, 0], ptK: [46, 1, 1], shade: [47, 1, 1], aoY: [48, 1, 0], aoK: [49, 1, 0] };
const ENV = { sun: [0, 3, [0, .08, 1]], sunCol: [3, 3, '#ffe9a8'], glowDir: [6, 3, [0, .1, .99]], hazeD: [9, 1, .004], hazeK: [10, 1, 3], hazeCool: [11, 3, '#16255c'], hazeWarm: [14, 3, '#8a6a4a'], zen: [17, 3, '#070a24'], mid: [20, 3, '#101b4c'], hor: [23, 3, '#26397f'], skyH: [26, 2, [1.6, 2.6]], disc: [28, 3, [0, -.1, .995]], discR: [31, 1, .2], disc0: [32, 3, '#fff0a6'], disc1: [35, 3, '#f7b733'], glow1: [38, 4, [.55, .33, .07, 16]], glow2: [42, 4, [.16, .10, .05, 5]], glow3: [46, 4, [.03, .035, .07, 1.8]], stars: [50, 1, 1], time: [51, 1, 0], water: [52, 1, 1], wDeep: [53, 3, '#0a1238'], wLight: [56, 3, '#2a469e'], wGold: [59, 3, '#ffe58a'], wAmp: [62, 1, 1], wScale: [63, 1, 1], wRefl: [64, 1, 1], wGlit: [65, 1, 5], skyGrain: [66, 1, .5], cloud: [67, 4, [0, 1, .5, .01]], shBias: [72, 1, .05], shSoft: [73, 1, .12], wGrain: [74, 1, .5], cloudCool: [76, 3, '#1a2a66'], cloudWarm: [79, 3, '#d79a4a'], free: [96, 64, new Array(64).fill(0)] };
const POST = ['bloom', 'bloomTh', 'shafts', 'shaftLen', 'shX', 'shY', 'shCol:3', 'expo', 'vig', 'grain', 'blur:4', 'lift:3', 'fade', 'fadeCol:3', 'sat', 'contrast', 'seed', 'wide'];
const POSTD = { bloom: .34, bloomTh: .22, shafts: 0, shaftLen: .9, shX: 960, shY: 600, shCol: [1, .72, .32], expo: 1, vig: .22, grain: .05, blur: [0, 0, 0, 0], lift: [.0022, .0028, .012], fade: 0, fadeCol: [0, 0, 0], sat: 1, contrast: 1, seed: 0, wide: .7 };
const pack = (tab, n, o) => { const f = new Float32Array(n); for (const k in o) if (!tab[k]) throw new Error(`unknown setting "${k}"`); for (const k in tab) { const [i, c, d] = tab[k]; let v = o[k] ?? d; if (typeof v === 'string') v = lin(v); if (c === 1) f[i] = v; else for (let j = 0; j < c; j++) f[i + j] = v[j] ?? 0; } return f; };
export const SHADOW = 1, MIRROR = 2, MAIN = 4, ALL = 7, LINE = 8, DOT = 16;

export class Gfx {
  constructor({ scale = 1, shaders = null, verts = 1 << 20 } = {}) {
    this.w = Math.round(1920 * scale / 2) * 2; this.h = Math.round(1080 * scale / 2) * 2; this.scale = scale; this.core = loadCore(shaders); this.core.init(this.w, this.h, scale); this.verts = verts; this.moments = [];
    this.items = new Float64Array(18 * 6000); this.nItems = 0; this.mats = new Map(); this.meshes = new Map(); this.texs = new Map(); this.layerNo = 0; this.nLayers = 1;
    this.lightsA = new Float32Array(8 * 16); this.ringsA = new Float32Array(6 * 64); this.wakesA = new Float32Array(8 * 8); this.cam = null; this.t = 0;
  }
  // materials are cached by content: g.mat({ ... }) in the scene is free after the first call
  mat(o) { const k = JSON.stringify(o); let id = this.mats.get(k); if (id === undefined) { id = this.mats.size; this.mats.set(k, id); this.core.mat(id, pack(MAT, 64, o)); if (id > 6000) throw new Error('too many materials: do not put moving numbers into a material'); } return id; }
  // a mesh that never changes: built once, then only moved. fn(geo) builds it
  mesh(name, fn) { let id = this.meshes.get(name); if (id === undefined) { const q = new Geo(1 << 17); fn(q); id = this.core.mesh(q.v.subarray(0, q.nv * 8), q.i.subarray(0, q.ni)); this.meshes.set(name, id); } return id; }
  tex(name, make, { colour = false } = {}) { let e = this.texs.get(name); if (!e) { const c = make(), id = this.texs.size; this.core.tex(id, c.width, c.height, colour ? 4 : 1, Buffer.from(c.data().buffer)); e = { id, w: c.width, h: c.height, ...(c.meta || {}) }; this.texs.set(name, e); } return e; }
  // ---- one sample
  begin(t) { this.t = t; this.geo.reset(); this.nItems = 0; this.nLights = 0; this.nRings = 0; this.nWakes = 0; this.layerNo = 0; this.nLayers = 1; this.sh = null; }
  camera({ pos, look, yaw = 0, pitch = 0, roll = 0, f = 1700, cx = 960, cy = 540, near = .15 }) {
    let F = look ? V.norm(V.sub(look, pos)) : [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)]; let R = V.norm(V.cross([0, 1, 0], F)), U = V.cross(F, R);
    if (roll) { const c = Math.cos(roll), s = Math.sin(roll), R2 = V.add(V.mul(R, c), V.mul(U, s)); U = V.sub(V.mul(U, c), V.mul(R, s)); R = R2; }
    this.cam = { R, U, F, pos, f, cx, cy, near }; const c = this.camA = new Float32Array(18); c.set([...R, ...U, ...F, ...pos, f, cx, cy, near]); return this.cam; }
  project(p) { const c = this.cam, d = V.sub(p, c.pos), z = V.dot(d, c.F); return [c.cx + c.f * V.dot(d, c.R) / z, c.cy - c.f * V.dot(d, c.U) / z, c.f / z, z]; }
  projectDir(d) { const c = this.cam, z = V.dot(d, c.F); return [c.cx + c.f * V.dot(d, c.R) / z, c.cy - c.f * V.dot(d, c.U) / z, z]; }
  env(o) { this.envO = o; this.envA = pack(ENV, 160, { time: this.t, ...o }); this.envNow = { ...Object.fromEntries(Object.entries(ENV).map(([k, v]) => [k, v[2]])), ...o }; }
  shadowBox(c, r) { this.sh = { c, r }; }                       // shadows are computed inside this ball
  light(p, col, r, i = 1) { this.lightsA.set([...p, ...lin(col), r, i], 8 * this.nLights++); }
  ring(x, z, age, strength = .05, speed = .9, width = .16) { if (age > 0 && age < 9 && this.nRings < 64) this.ringsA.set([x, z, age, strength, speed, width], 6 * this.nRings++); }
  wake(x, z, dx, dz, len = 9, strength = .06, width = .8) { this.wakesA.set([x, z, dx, dz, 1, len, strength, width], 8 * this.nWakes++); }
  layer(n) { this.layerNo = n; this.nLayers = Math.max(this.nLayers, n + 1); }
  item(mesh, mat, flags, M, i0 = 0, i1 = 0) { const o = 18 * this.nItems++, a = this.items; a[o] = mesh; a[o + 1] = mat; a[o + 2] = flags; a[o + 3] = this.layerNo; const m = M || I34; for (let k = 0; k < 12; k++) a[o + 4 + k] = m[k]; a[o + 16] = i0; a[o + 17] = i1; }
  draw(mesh, M, mat, flags = ALL) { this.item(mesh, typeof mat === 'number' ? mat : this.mat(mat), flags, M); }
  dyn(mat, fn, flags = ALL, M = null) { const a = this.geo.ni; fn(this.geo); if (this.geo.ni > a) this.item(-1, typeof mat === 'number' ? mat : this.mat(mat), flags, M, a, this.geo.ni); }
  // lines and light points. list: [ax,ay,az, bx,by,bz, width m, r,g,b linear, alpha, soft px] / [x,y,z, radius m, r,g,b, alpha, glow 0..1, min px, stretch y, 0]
  lines(list, { add = false, haze = 1, flags = MIRROR | MAIN } = {}) { this.thin(list, LINE, add, haze, flags); }
  dots(list, { add = false, haze = 0, flags = MIRROR | MAIN } = {}) { this.thin(list, DOT, add, haze, flags); }
  // the same as dots(), for very many: a = Float32Array with 12 numbers per point, already in the order of dots()
  dotField(a, n, { add = false, haze = 0, flags = MAIN } = {}) { if (!n) return; const G = this.geo, first = Math.ceil(G.nv * 8 / 12); G.v.set(a.subarray(0, n * 12), first * 12); G.nv = Math.ceil((first + n) * 12 / 8); this.item(-1, this.mat({ blend: add ? 2 : 1, haze }), flags | DOT, null, first, first + n); }
  thin(list, kind, add, haze, flags) { if (!list.length) return; const G = this.geo; let a = Math.ceil(G.nv * 8 / 12); const v = G.v; let o = a * 12; for (const q of list) { for (let k = 0; k < 12; k++) v[o + k] = q[k] ?? 0; o += 12; } G.nv = Math.ceil(o / 8); this.item(-1, this.mat({ blend: add ? 2 : 1, haze }), flags | kind, null, a, a + list.length); }
  // ---- a moment: everything the scene has set and drawn at one point in time
  moment(k, t, scene) {
    const K = this.moments[k] ??= { geo: new Geo(this.verts), items: new Float64Array(this.items.length), lightsA: new Float32Array(this.lightsA.length), ringsA: new Float32Array(this.ringsA.length), wakesA: new Float32Array(this.wakesA.length) };
    for (const q of ['geo', 'items', 'lightsA', 'ringsA', 'wakesA']) this[q] = K[q];
    this.begin(t); K.P = scene(t, this); const S = V.norm(this.envNow.sun), sh = new Float32Array(11); if (this.sh) { const U = V.norm(V.cross([0, 1, 0], S)), T = V.cross(S, U); sh.set([...U, ...T, ...this.sh.c, 1000 / this.sh.r]); }
    return Object.assign(K, { cam: this.camA, env: this.envA, sh, nItems: this.nItems, nLights: this.nLights, nRings: this.nRings, nWakes: this.nWakes, nLayers: this.nLayers }); }
  // two moments can be blended when they consist of the same parts
  sameParts(A, B) {
    if (A.geo.nv !== B.geo.nv || A.geo.ni !== B.geo.ni || ['nItems', 'nLights', 'nRings', 'nWakes', 'nLayers'].some((q) => A[q] !== B[q])) return false;
    for (let i = 0; i < A.nItems; i++) for (const k of [0, 2, 3, 16, 17]) if (A.items[18 * i + k] !== B.items[18 * i + k]) return false;
    return Buffer.compare(Buffer.from(A.geo.i.buffer, 0, A.geo.ni * 4), Buffer.from(B.geo.i.buffer, 0, B.geo.ni * 4)) === 0; }
  blend(A, B, u) {
    const M = this.mix ??= { geo: { v: new Float32Array(this.verts * 8) }, items: new Float64Array(this.items.length), lightsA: new Float32Array(this.lightsA.length), ringsA: new Float32Array(this.ringsA.length), wakesA: new Float32Array(this.wakesA.length), cam: new Float32Array(18), env: new Float32Array(160) };
    const l = (d, a, b, n) => { for (let k = 0; k < n; k++) d[k] = a[k] + (b[k] - a[k]) * u; }; this.core.lerp(M.geo.v, A.geo.v, B.geo.v, A.geo.nv * 8, u); l(M.items, A.items, B.items, 18 * A.nItems); if (u >= .5) for (let i = 0; i < A.nItems; i++) M.items[18 * i + 1] = B.items[18 * i + 1]; else for (let i = 0; i < A.nItems; i++) M.items[18 * i + 1] = A.items[18 * i + 1];
    l(M.lightsA, A.lightsA, B.lightsA, 8 * A.nLights); l(M.ringsA, A.ringsA, B.ringsA, 6 * A.nRings); l(M.wakesA, A.wakesA, B.wakesA, 8 * A.nWakes); l(M.cam, A.cam, B.cam, 18); l(M.env, A.env, B.env, 160); M.geo.i = A.geo.i;
    for (const q of ['sh', 'nItems', 'nLights', 'nRings', 'nWakes', 'nLayers']) M[q] = A[q]; return M; }
  // how far the far background moves over the picture between two cameras (px): decides how often water and sky are worked out afresh
  drift(a, b) {
    const ray = (c, x, y) => [0, 1, 2].map((k) => c[6 + k] + c[k] * (x - c[13]) / c[12] - c[3 + k] * (y - c[14]) / c[12]); let m = 0;
    for (const [x, y] of [[300, 300], [1620, 300], [960, 1000]]) { let d = ray(a, x, y); if (y > 900 && d[1] < -.02 && a[10] > .1) { const s = -a[10] / d[1]; d = [0, 1, 2].map((k) => a[9 + k] + d[k] * s - b[9 + k]); }
      const p = [0, 3, 6].map((o) => d[0] * b[o] + d[1] * b[o + 1] + d[2] * b[o + 2]); m = Math.max(m, Math.hypot(b[13] + b[12] * p[0] / p[2] - x, b[14] - b[12] * p[1] / p[2] - y)); }
    return m; }
  flush(K, i, n, reuse) {
    const c = K.cam, cx = c[13], cy = c[14]; c[13] += halton(i + 1, 2) - .5; c[14] += halton(i + 1, 3) - .5; this.core.arena(K.geo.v, K.geo.i); this.core.env(K.env);
    this.core.render(c, K.sh, K.items, K.nItems, K.lightsA, K.nLights, K.ringsA, K.nRings, K.wakesA, K.nWakes, i, n, K.nLayers, reuse); c[13] = cx; c[14] = cy; }
  // ---- one frame: samples over the open shutter, each with its own sub-pixel offset. The scene is asked at both ends of the shutter; in between every point moves on a straight line
  frame(t, scene, { samples = 8, shutter = .5, fps = 30, yuv = false, post = {} } = {}) {
    const at = (i) => t + ((i + .5) / samples - .5) * shutter / fps; let P = null;
    if (samples > 1) { const A = this.moment(0, at(0), scene), B = this.moment(1, at(samples - 1), scene); P = B.P;
      if (this.sameParts(A, B)) { const reuse = Math.max(1, Math.min(Math.round(samples / 3.5), Math.floor(samples / Math.max(1, this.drift(A.cam, B.cam))))); for (let i = 0; i < samples; i++) this.flush(this.blend(A, B, i / (samples - 1)), i, samples, reuse); }
      else for (let i = 0; i < samples; i++) this.flush(this.moment(0, at(i), scene), i, samples, 1); }
    else { const A = this.moment(0, at(0), scene); P = A.P; this.flush(A, 0, 1, 1); }
    const o = { ...POSTD, seed: 0, ...(P || {}), ...post }, a = new Float32Array(48); let k = 0; for (const n of POST) { const [key, c] = n.split(':'); if (c) for (let j = 0; j < +c; j++) a[k++] = o[key][j]; else a[k++] = o[key]; }
    if (o.shafts > 0 && !post.shX) { const s = this.projectDir(this.envNow.disc); a[4] = s[0]; a[5] = s[1]; } return this.core.post(a, this.nLayers, yuv ? 1 : 0); }
}
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
