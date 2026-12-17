// Film 102 "The Earth in 2050 If We Get AI Right" · kit on top of lib/f103_kit.mjs (→ f95_kit → base_kit → f10_editorial).
// Leitbild = THE EARTH (thumbnail A): a per-pixel orthographic globe from Natural Earth land (data/land.json, public domain), the hill
// with you in the yellow coat; the clock of the middle = the brass apothecary scale; the valley 2050 (and its today variant); maps
// from data/countries.json; charts, cards and icons in the channel palette (no red; leaf green only for living nature).
// Rules: every function is a pure function of t; no canvas / pattern is created per frame (offscreen canvases are cached by key);
// shots never call setTransform (carriers wrap them in ctx.transform).
import fs from 'node:fs';
import { createCanvas, Path2D } from '@napi-rs/canvas';
import * as B from './f103_kit.mjs';
export * from './f103_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, halo, stars, dust, T, big, caps,
  capsW, measure, wrap, rise, maskLine, INK, PAPER, CYAN, GOLD, AMBER, NIGHT, STEEL, du, person, lab, back } = B;

// ======================================================================= palette additions
export const LEAF = { core: '#e9f5b8', lit: '#b7d36a', base: '#7fae49', shade: '#41763b', deep: '#1f3f2c' };   // living nature only
export const ASH = { core: '#e4e2dc', lit: '#b9b6ae', base: '#8d8a83', shade: '#5a5a5f', deep: '#2c2d3a' };     // burned / taken
export const SEA = { core: '#bfe0ff', lit: '#5d9cf0', base: '#2f6fd6', shade: '#163f96', deep: '#0b2366' };
export const DRY = { lit: '#d9b27a', base: '#b08850', shade: '#6e5536' };                                        // dry ground, water stress
export const VIOLET2 = { core: '#efe6ff', lit: '#c7b5f2', base: '#9a86d8', shade: '#5a4b9a', deep: '#2a2560' };   // WAY 2 (steady)
export const NOW = (t) => t;   // marker for readability

const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const sstep = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };

// ======================================================================= textures (built once per process)
const LANDJ = JSON.parse(fs.readFileSync(new URL('../data/land.json', import.meta.url), 'utf8'));
export const SHAPES = JSON.parse(fs.readFileSync(new URL('../data/countries.json', import.meta.url), 'utf8')).shapes;
const TW = 2048, TH = 1024, NW = 1024, NH = 512;
let TEX = null;
function hash2(x, y, s) { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function vnoise(x, y, s, px) {   // periodic in x with period px
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(((xi % px) + px) % px, yi, s), b = hash2((((xi + 1) % px) + px) % px, yi, s), c = hash2(((xi % px) + px) % px, yi + 1, s), d = hash2((((xi + 1) % px) + px) % px, yi + 1, s);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}
function fbm(x, y, s, oct, px) { let v = 0, a = .5, f = 1, n = 0; for (let i = 0; i < oct; i++) { v += a * vnoise(x * f, y * f, s + i * 17, px * f); n += a; a *= .5; f *= 2; } return v / n; }
export function textures() {
  if (TEX) return TEX;
  const c = createCanvas(TW, TH), x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, TW, TH); x.fillStyle = '#fff'; x.beginPath();
  for (const r of LANDJ.rings) { for (let i = 0; i < r.length; i += 2) { const X = (r[i] + 180) / 360 * TW, Y = (90 - r[i + 1]) / 180 * TH; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.closePath(); }
  x.fill('evenodd');
  const d = x.getImageData(0, 0, TW, TH).data, land = new Uint8Array(TW * TH);
  for (let i = 0; i < TW * TH; i++) land[i] = d[i * 4];
  // shallow-water glow: a blurred copy of the land
  const c2 = createCanvas(TW / 4, TH / 4), x2 = c2.getContext('2d'); x2.filter = 'blur(3px)'; x2.drawImage(c, 0, 0, TW / 4, TH / 4);
  const d2 = x2.getImageData(0, 0, TW / 4, TH / 4).data, shallow = new Uint8Array((TW / 4) * (TH / 4));
  for (let i = 0; i < shallow.length; i++) shallow[i] = d2[i * 4];
  // noise (land tone, dryness) and clouds, periodic in longitude
  const noise = new Uint8Array(NW * NH), cloud = new Uint8Array(NW * NH);
  for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) {
    const lat = 90 - (j + .5) / NH * 180;
    noise[j * NW + i] = 255 * fbm(i / 64, j / 64, 11, 4, NW / 64);
    const band = .55 + .45 * Math.cos((Math.abs(lat) - 52) / 18) * (Math.abs(lat) < 75 ? 1 : .3) + .25 * Math.exp(-(((lat - 5) / 9) ** 2));
    const f = fbm(i / 40 + 3 * fbm(i / 160, j / 160, 5, 2, NW / 160), j / 22, 29, 5, NW / 40);
    cloud[j * NW + i] = 255 * clamp((f * band - .46) * 3.2);
  }
  TEX = { land, shallow, noise, cloud };
  return TEX;
}

// ======================================================================= THE EARTH (per-pixel orthographic globe)
const GEO = new Map(), GCAN = new Map();
function geo(N, tilt) {
  const key = N + ':' + tilt.toFixed(3); if (GEO.has(key)) return GEO.get(key);
  const ct = Math.cos(tilt), st = Math.sin(tilt), idx = [], X = [], Y = [], Z = [], lat = [], lonR = [], al = [];
  const r0 = N / 2;
  for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
    const nx = (px + .5 - r0) / r0, ny = -(py + .5 - r0) / r0, rr = nx * nx + ny * ny; if (rr > 1.0) continue;
    const nz = Math.sqrt(Math.max(0, 1 - rr)), yw = ny * ct + nz * st, zw = -ny * st + nz * ct;
    idx.push(py * N + px); X.push(nx); Y.push(ny); Z.push(nz); lat.push(Math.asin(clamp(yw, -1, 1))); lonR.push(Math.atan2(nx, zw)); al.push(clamp((1 - Math.sqrt(rr)) * r0 * 1.4));
  }
  const g = { N, n: idx.length, idx: Int32Array.from(idx), X: Float32Array.from(X), Y: Float32Array.from(Y), Z: Float32Array.from(Z), lat: Float32Array.from(lat), lonR: Float32Array.from(lonR), al: Float32Array.from(al) };
  GEO.set(key, g); return g;
}
const C_OCEAN_D = rgb('#0d2668'), C_OCEAN_L = rgb('#2c6bd2'), C_OCEAN_H = rgb('#6aa6f2'), C_SHALLOW = rgb('#4f9be0');
const C_LAND_G = rgb('#4e8442'), C_LAND_L = rgb('#86ad4e'), C_LAND_Y = rgb('#b8c463'), C_LAND_D = rgb('#c9b46a'), C_ICE = rgb('#eef0e2'), C_NIGHT = rgb('#0a1540');
const C_HAZE = rgb('#8a8476'), C_RIM = rgb('#fff1c6'), C_RIMB = rgb('#4a7ee0'), C_CYAN = rgb('#8fe6ff'), C_GREEN = rgb('#78c450');
// earth(ctx, cx, cy, R, t, o): o { lon (centre longitude °, default -78), tilt (rad, .32), spin (°/s), N (texture res; default 2R capped 900),
//   slot (cache slot when two globes share a frame), light [x, y, z] (view space, x right, y up), hazeL / hazeR (0..1 grey smog on the
//   left / right half), greenL / greenR (0..1 extra life), clouds (0..1), cloudLon (° drift), bite { x, y, r } (view units of R: the machine
//   eats a round bite, cyan edge), glow (atmosphere 0..1), a (alpha), dim (0..1 darkens), ring (0..1, the cyan machine orbit), ringSpeed }
export function earth(ctx, cx, cy, R, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || R < 2) return;
  const tex = textures(), N = Math.max(48, Math.min(o.N ?? 780, Math.round(R * 2 / 2) * 2)), g = geo(N, o.tilt ?? .32);
  const ckey = N + ':' + (o.slot ?? 0); let cv = GCAN.get(ckey);
  if (!cv) { const c = createCanvas(N, N); cv = { c, x: c.getContext('2d'), img: null }; cv.img = cv.x.createImageData(N, N); GCAN.set(ckey, cv); }
  const D = cv.img.data; D.fill(0);
  const lon0 = (o.lon ?? -78) + (o.spin ?? 1.2) * t, cl0 = (o.cloudLon ?? 0) + t * 2.2;
  const L = o.light || [-.62, .5, .6], ll = Math.hypot(...L), Lx = L[0] / ll, Ly = L[1] / ll, Lz = L[2] / ll, Hx = Lx, Hy = Ly, Hz = Lz + 1, hl = Math.hypot(Hx, Hy, Hz);
  const hzL = o.hazeL ?? o.haze ?? 0, hzR = o.hazeR ?? o.haze ?? 0, grL = o.greenL ?? o.green ?? 0, grR = o.greenR ?? o.green ?? 0, cloudA = o.clouds ?? .8, dim = o.dim ?? 0;
  const bite = o.bite, glowIn = o.rimIn ?? 1;
  const { land, shallow, noise, cloud } = tex;
  for (let k = 0; k < g.n; k++) {
    const X = g.X[k], Y = g.Y[k], Z = g.Z[k];
    let alpha = g.al[k], edge = 0;
    if (bite && bite.r > 0) { const dd = Math.hypot(X - bite.x, Y - bite.y) - bite.r; if (dd <= 0) continue; alpha *= clamp(dd * R); edge = Math.exp(-dd * 16) * (bite.e ?? 1); }
    const lat = g.lat[k], lonD = g.lonR[k] * 57.29578 + lon0;
    let u = ((lonD + 180) / 360) % 1; if (u < 0) u += 1;
    const v = (90 - lat * 57.29578) / 180, ti = Math.min(TH - 1, (v * TH) | 0) * TW + Math.min(TW - 1, (u * TW) | 0);
    const ni = Math.min(NH - 1, (v * NH) | 0) * NW + Math.min(NW - 1, (u * NW) | 0);
    const lm = land[ti] / 255, nz = noise[ni] / 255, alat = Math.abs(lat * 57.29578);
    const ndl = X * Lx + Y * Ly + Z * Lz, sh = sstep(-.18, .62, ndl);
    // surface colour
    let r, gg, b;
    const sx = sstep(-.08, .08, X), hz = lerp(hzL, hzR, sx), gr = lerp(grL, grR, sx);
    // ocean
    const shw = shallow[Math.min(TH / 4 - 1, (v * TH / 4) | 0) * (TW / 4) + Math.min(TW / 4 - 1, (u * TW / 4) | 0)] / 255;
    let or = lerp(C_OCEAN_D[0], C_OCEAN_L[0], sh), og = lerp(C_OCEAN_D[1], C_OCEAN_L[1], sh), ob = lerp(C_OCEAN_D[2], C_OCEAN_L[2], sh);
    const sw = shw * .35 * sh; or = lerp(or, C_SHALLOW[0], sw); og = lerp(og, C_SHALLOW[1], sw); ob = lerp(ob, C_SHALLOW[2], sw);
    const spec = Math.pow(Math.max(0, (X * Hx + Y * Hy + Z * Hz) / hl), 60) * .55; or += spec * (C_OCEAN_H[0] + 40); og += spec * (C_OCEAN_H[1] + 30); ob += spec * C_OCEAN_H[2];
    // land: green → yellow-green by noise, dry belts toward sand, ice at the poles
    const dryK = clamp(Math.exp(-(((alat - 24) / 9) ** 2)) * (.4 + .9 * nz) - .25) * (1 - gr * .8);
    const tone = sstep(.47, .53, nz), hi = sstep(.62, .68, nz);   // flat poster tones: dark green, light green, yellow-green
    let lr = lerp(lerp(C_LAND_G[0], C_LAND_L[0], tone), C_LAND_Y[0], hi), lg = lerp(lerp(C_LAND_G[1], C_LAND_L[1], tone), C_LAND_Y[1], hi), lb = lerp(lerp(C_LAND_G[2], C_LAND_L[2], tone), C_LAND_Y[2], hi);
    lr = lerp(lr, C_LAND_D[0], dryK); lg = lerp(lg, C_LAND_D[1], dryK); lb = lerp(lb, C_LAND_D[2], dryK);
    if (gr > 0) { lr = lerp(lr, C_GREEN[0], gr * .55); lg = lerp(lg, C_GREEN[1], gr * .55); lb = lerp(lb, C_GREEN[2], gr * .55); }
    const ice = sstep(62, 70, alat) * (lat < 0 ? 1 : .8); lr = lerp(lr, C_ICE[0], ice); lg = lerp(lg, C_ICE[1], ice); lb = lerp(lb, C_ICE[2], ice);
    const lsh = .32 + .78 * sh; lr *= lsh; lg *= lsh; lb *= lsh;
    r = lerp(or, lr, lm); gg = lerp(og, lg, lm); b = lerp(ob, lb, lm);
    // clouds
    let cu = (((lonD - cl0 + 180) / 360) % 1); if (cu < 0) cu += 1;
    const ca = cloud[Math.min(NH - 1, (v * NH) | 0) * NW + Math.min(NW - 1, (cu * NW) | 0)] / 255 * cloudA * (1 - hz * .4);
    if (ca > 0) { const cs = 70 + 185 * (.25 + .75 * sh); r = lerp(r, cs, ca * .85); gg = lerp(gg, cs, ca * .85); b = lerp(b, cs * 1.02, ca * .85); }
    // haze: the grey Earth (smog veil, life drained)
    if (hz > 0) { const k2 = hz * .72, lum = (r + gg + b) / 3; r = lerp(r, lerp(lum, C_HAZE[0], .6) * (.55 + .45 * sh), k2); gg = lerp(gg, lerp(lum, C_HAZE[1], .6) * (.55 + .45 * sh), k2); b = lerp(b, lerp(lum, C_HAZE[2], .6) * (.55 + .45 * sh), k2); }
    // night side
    const nk = (1 - sh) * .55; r = lerp(r, C_NIGHT[0], nk); gg = lerp(gg, C_NIGHT[1], nk); b = lerp(b, C_NIGHT[2], nk);
    // rim light: cream-gold on the lit limb, blue elsewhere
    const fr = Math.pow(1 - Z, 2.6) * glowIn, lit = clamp(ndl + .35);
    r += fr * (C_RIM[0] * lit * .9 + C_RIMB[0] * (1 - lit) * .5); gg += fr * (C_RIM[1] * lit * .9 + C_RIMB[1] * (1 - lit) * .5); b += fr * (C_RIM[2] * lit * .8 + C_RIMB[2] * (1 - lit) * .6);
    if (edge > 0) { r = lerp(r, C_CYAN[0], edge * .85); gg = lerp(gg, C_CYAN[1], edge * .85); b = lerp(b, C_CYAN[2], edge * .85); }
    if (dim > 0) { r *= 1 - dim; gg *= 1 - dim; b *= 1 - dim; }
    const p = g.idx[k] * 4; D[p] = r; D[p + 1] = gg; D[p + 2] = b; D[p + 3] = 255 * alpha;
  }
  cv.x.putImageData(cv.img, 0, 0);
  ctx.save(); ctx.globalAlpha *= a;
  const gl = o.glow ?? 1;
  if (gl > 0) atmosphere(ctx, cx, cy, R, gl, Math.atan2(-Ly, Lx), o.atmo ?? 1);
  const ring = o.ring ?? 0;
  if (ring > 0) orbit(ctx, cx, cy, R, t, ring, o, true);
  ctx.imageSmoothingEnabled = true; ctx.drawImage(cv.c, cx - R, cy - R, R * 2, R * 2);
  if (gl > 0) {   // the crisp lit limb
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const a0 = Math.atan2(-Ly, Lx);
    for (let i = 0; i < 2; i++) { ctx.strokeStyle = rgba('#fff6d8', [.55, .18][i] * gl); ctx.lineWidth = R * [.005, .014][i]; ctx.beginPath(); ctx.arc(cx, cy, R * (1 - [.002, .005][i]), a0 - 1.2, a0 + 1.2); ctx.stroke(); }
    ctx.restore();
  }
  if (ring > 0) orbit(ctx, cx, cy, R, t, ring, o, false);
  ctx.restore();
}
// atmosphere(): concentric arcs outside the limb (no gradient rings): blue all round, cream-gold on the lit side (angle a0), fading by angle
export function atmosphere(ctx, cx, cy, R, gl, a0, k = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'butt';
  const n = 22;
  for (let i = 0; i < n; i++) {
    const f = i / (n - 1), rr = R * (1.002 + .22 * f * k), lw = R * .22 * k / (n - 1) * 1.01, fall = (1 - f) ** 2.4;
    ctx.strokeStyle = rgba('#3d6fd8', .13 * fall * gl); ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke();
    const ex = cx + Math.cos(a0) * rr, ey = cy + Math.sin(a0) * rr;
    ctx.strokeStyle = lin(ctx, ex, ey, cx, cy, [[0, rgba('#fff0c4', .3 * fall * gl)], [.35, rgba('#f3dca0', .13 * fall * gl)], [.75, rgba('#f3dca0', 0)], [1, rgba('#f3dca0', 0)]]);
    ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke();
  }
  ctx.restore();
}
// the machine's orbit: a cyan ellipse round the Earth (back half behind, front half in front), dots run along it at ringSpeed
export function orbit(ctx, cx, cy, R, t, u, o = {}, backHalf = false) {
  const rx = R * (o.ringR ?? 1.28), ry = R * (o.ringRy ?? .3), rot = o.ringRot ?? -.22, sp = o.ringSpeed ?? .08, ph = o.ringPh ?? 0, draw = clamp(u);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  const a0 = backHalf ? Math.PI : 0, a1 = backHalf ? Math.PI * 2 : Math.PI, end = lerp(a0, a1, backHalf ? clamp(draw * 2 - 1) : clamp(draw * 2));
  if (end > a0) {
    ctx.globalCompositeOperation = 'lighter';
    for (const [lw, al] of [[R * .05, .08], [R * .018, .25], [R * .006, .9]]) { ctx.strokeStyle = rgba(CYAN.body, al * (backHalf ? .45 : 1)); ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, a0, end); ctx.stroke(); }
    const n = 7;
    for (let i = 0; i < n; i++) {
      let q = ((ph + t * sp + i / n) % 1) * Math.PI * 2; if (q < a0 || q > end) continue;
      const x = Math.cos(q) * rx, y = Math.sin(q) * ry, s = Math.max(2, R * .009) * (backHalf ? .7 : 1);
      ctx.fillStyle = rad(ctx, x, y, s * 4, [[0, rgba(CYAN.body, .5)], [1, rgba(CYAN.body, 0)]]); ctx.beginPath(); ctx.arc(x, y, s * 4, 0, 7); ctx.fill();
      ctx.fillStyle = CYAN.core; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
    }
  }
  ctx.restore();
}

// ======================================================================= the hill and you (thumbnail A)
// hill(ctx, t, o): the dark hill from the lower left; o { x (summit x, 560), y (summit y, 800), rim (0..1 gold rim from the Earth), w (1) }
// returns the summit [x, y]
export function hill(ctx, t, o = {}) {
  const sx = o.x ?? 560, sy = o.y ?? 800, k = o.w ?? 1, rim = o.rim ?? 1;
  const p = new Path2D();
  p.moveTo(-200, sy + 70 * k); p.bezierCurveTo(sx - 420 * k, sy + 40 * k, sx - 180 * k, sy - 6, sx, sy); p.bezierCurveTo(sx + 260 * k, sy + 6, sx + 700 * k, sy + 110 * k, sx + 1500 * k, sy + 330 * k);
  p.lineTo(sx + 1500 * k, H + 200); p.lineTo(-200, H + 200); p.closePath();
  const p2 = new Path2D(); p2.moveTo(sx + 300 * k, H + 200); p2.bezierCurveTo(sx + 600 * k, sy + 150 * k, sx + 1000 * k, sy + 130 * k, W + 300, sy + 150 * k); p2.lineTo(W + 300, H + 200); p2.closePath();
  ctx.fillStyle = lin(ctx, 0, sy - 40, 0, H, [[0, '#0d143c'], [1, '#05071a']]); ctx.fill(p2);
  ctx.fillStyle = lin(ctx, 0, sy - 20, 0, H, [[0, '#0a1035'], [.45, '#070b26'], [1, '#04061a']]); ctx.fill(p);
  if (rim > 0) {   // light from the Earth catches the ridge
    ctx.save(); ctx.clip(p); ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = lin(ctx, sx - 500 * k, 0, sx + 900 * k, 0, [[0, rgba(P.halo0, .05 * rim)], [.35, rgba(P.halo0, .6 * rim)], [.6, rgba(P.halo0, .35 * rim)], [1, rgba(P.halo0, .05 * rim)]]); ctx.lineWidth = 4; ctx.stroke(p);
    ctx.fillStyle = rad(ctx, sx + 120, sy + 20, 560 * k, [[0, rgba('#6f86d8', .2 * rim)], [1, rgba('#6f86d8', 0)]]); ctx.fillRect(sx - 600, sy - 50, 1400, 600);
    ctx.restore();
  }
  return [sx, sy];
}
// leitbild(ctx, t, o): the full thumbnail-A picture. o { cam {x, y, z}, earth {cx, cy, R, ...earth options}, you (0..1), pose, hillY, stars,
//   year (0..1: 2050 in serif beside the Earth), figH }
export function leitbild102(ctx, t, o = {}) {
  const cam = o.cam || {}, z = cam.z ?? 1;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#070a26'], [.55, '#0c1850'], [1, '#14246a']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  B.view(ctx, { x: cam.x ?? 0, y: cam.y ?? 0, z }, .15, () => stars(ctx, 102, 150, t, [-100, -60, W + 200, H * .9], .9));
  const E = o.earth || {};
  B.view(ctx, { x: cam.x ?? 0, y: cam.y ?? 0, z }, .55, () => {
    const ecx = E.cx ?? 1300, ecy = E.cy ?? 470, eR = E.R ?? 560;
    ctx.fillStyle = rad(ctx, ecx - 200, ecy - 120, 1100, [[0, rgba('#2a4fb0', .35)], [1, rgba('#2a4fb0', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, ecx - eR * .62, ecy - eR * .5, eR * 1.25, [[0, rgba('#e9c97e', .2 * (E.a ?? 1))], [.5, rgba('#e9c97e', .07 * (E.a ?? 1))], [1, rgba('#e9c97e', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
    earth(ctx, E.cx ?? 1300, E.cy ?? 470, E.R ?? 560, t, E);
  });
  B.view(ctx, { x: cam.x ?? 0, y: cam.y ?? 0, z }, 1, () => {
    const [hx, hy] = hill(ctx, t, { x: o.hillX ?? 560, y: o.hillY ?? 800, rim: 1 });
    const yu = o.you ?? 1; if (yu > 0) { ctx.save(); ctx.globalAlpha *= clamp(yu * 2); du(ctx, hx, hy + 2, o.figH ?? 120, { pose: o.pose || 'look', dir: o.dir ?? 1, light: -1, back: .75, look: o.look ?? .8, ...(o.fig || {}) }); ctx.restore(); }
    if (o.after) o.after(ctx, hx, hy);
  });
}

// ======================================================================= ICONS (flat, editorial; s = scale, (x, y) = foot / centre as noted)
// wind turbine: (x, y) = foot, h = height; blades turn at o.spin rad/s
export function turbine(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || '#e9e4d0', hub = [x, y - h], L = h * .46, q = (o.ph ?? 0) + t * (o.spin ?? 1.1);
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(x - h * .022, y); ctx.lineTo(x - h * .01, y - h); ctx.lineTo(x + h * .01, y - h); ctx.lineTo(x + h * .022, y); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 3; i++) { const b = q + i * 2.094; ctx.save(); ctx.translate(hub[0], hub[1]); ctx.rotate(b); ctx.beginPath(); ctx.moveTo(0, -h * .018); ctx.quadraticCurveTo(L * .5, -h * .035, L, 0); ctx.quadraticCurveTo(L * .5, h * .01, 0, h * .018); ctx.fill(); ctx.restore(); }
  ctx.beginPath(); ctx.arc(hub[0], hub[1], h * .025, 0, 7); ctx.fill(); ctx.restore();
}
// house: (x, y) = centre of the ground line; w = width. o { lit 0..1 (window), snow 0..1, col, roof }
export function house(ctx, x, y, w, t, o = {}) {
  const h = w * .62, col = o.col || '#141c48', lit = o.lit ?? .8, a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.fillStyle = o.roof || mixHex(col, '#000000', .25); ctx.beginPath(); ctx.moveTo(x - w * .6, y - h); ctx.lineTo(x, y - h - w * .42); ctx.lineTo(x + w * .6, y - h); ctx.closePath(); ctx.fill();
  if (o.snow) { ctx.strokeStyle = rgba('#eef2ff', .85 * o.snow); ctx.lineWidth = w * .06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - w * .58, y - h - 1); ctx.lineTo(x, y - h - w * .41); ctx.lineTo(x + w * .58, y - h - 1); ctx.stroke(); }
  if (lit > 0) { const wx = x - w * .2, wy = y - h * .62, ww = w * .22, wh = h * .3; halo(ctx, wx + ww / 2, wy + wh / 2, w * .5, .35 * lit, AMBER.base, AMBER.core); ctx.fillStyle = mixHex('#2a2240', AMBER.lit, lit); ctx.fillRect(wx, wy, ww, wh); ctx.fillStyle = mixHex('#2a2240', AMBER.base, lit * .8); ctx.fillRect(x + w * .12, y - h * .55, w * .16, h * .55); }
  ctx.restore();
}
// data centre as a small icon block (charts, maps): (x, y) = centre bottom; w width. o { col 'cyan'|'steel', slits 0..1, solar 0..1, a }
export function dcIcon(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .34, cold = o.steel ?? 0;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = mixHex('#1d2a66', '#4b5678', cold); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, w * .03); ctx.fill();
  ctx.fillStyle = mixHex('#2a3a80', '#6c7896', cold); ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 2 + w * .08, y - h - w * .1); ctx.lineTo(x + w / 2 + w * .08, y - h - w * .1); ctx.lineTo(x + w / 2, y - h); ctx.closePath(); ctx.fill();
  if ((o.solar ?? 0) > 0) { ctx.fillStyle = rgba('#3c5fb8', o.solar); for (let i = 0; i < 6; i++) { const u = i / 6; ctx.beginPath(); ctx.moveTo(x - w / 2 + w * (u + .015) + w * .02, y - h - w * .015); ctx.lineTo(x - w / 2 + w * (u + .155) + w * .02, y - h - w * .015); ctx.lineTo(x - w / 2 + w * (u + .155) + w * .07, y - h - w * .085); ctx.lineTo(x - w / 2 + w * (u + .015) + w * .07, y - h - w * .085); ctx.closePath(); ctx.fill(); } }
  const sl = o.slits ?? 1; if (sl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(cold ? '#e6eefc' : CYAN.body, (.55 + .25 * Math.sin(t * 2 + i + x * .01)) * sl); ctx.fillRect(x - w * .42, y - h * (.75 - i * .24), w * .84, Math.max(1.5, h * .06)); } ctx.restore(); }
  ctx.restore();
}
// gas plant: (x, y) = centre bottom, s = scale (1 ≈ 120 px tall). o { smoke 0..1, a, burn 0..1 (stack glow) }
export function gasPlant(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const body = o.col || ASH.shade;
  ctx.fillStyle = mixHex(body, '#1a1d36', .35); ctx.fillRect(x - 46 * s, y - 52 * s, 92 * s, 52 * s);
  ctx.fillStyle = mixHex(body, '#1a1d36', .1); ctx.fillRect(x - 46 * s, y - 52 * s, 92 * s, 7 * s);
  for (const dx of [-24, 18]) { ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(x + (dx - 7) * s, y - 52 * s); ctx.lineTo(x + (dx - 5) * s, y - 122 * s); ctx.lineTo(x + (dx + 5) * s, y - 122 * s); ctx.lineTo(x + (dx + 7) * s, y - 52 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba(ASH.lit, .6); ctx.fillRect(x + (dx - 5) * s, y - 112 * s, 10 * s, 4 * s); }
  if (o.burn) { halo(ctx, x - 24 * s, y - 124 * s, 30 * s, .5 * o.burn, AMBER.base, AMBER.core); }
  ctx.fillStyle = rgba(AMBER.lit, .7); for (let i = 0; i < 4; i++) ctx.fillRect(x - 36 * s + i * 20 * s, y - 32 * s, 9 * s, 9 * s);
  const sm = o.smoke ?? 1; if (sm > 0) for (const dx of [-24, 18]) smoke(ctx, x + dx * s, y - 124 * s, s, t, sm, dx);
  ctx.restore();
}
// smoke from a stack top (x, y): puffs rise and drift right, grow and fade (ash). Deterministic in t.
export function smoke(ctx, x, y, s, t, a = 1, seed = 0) {
  if (a <= 0) return; ctx.save();
  for (let i = 0; i < 7; i++) { const ph = ((t * .32 + i / 7 + seed * .013) % 1 + 1) % 1, r = (8 + 26 * ph) * s, px = x + (ph * 70 + 10 * Math.sin(ph * 5 + i)) * s, py = y - ph * 120 * s;
    ctx.fillStyle = rgba(mixHex(ASH.lit, ASH.shade, ph), a * .5 * Math.sin(Math.PI * Math.min(1, ph * 1.2))); ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill(); }
  ctx.restore();
}
// water drop: (x, y) = centre, r = radius. o { col, fill 0..1 (level), a, dry (0..1 cracked amber) }
export function drop(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const p = new Path2D(); p.moveTo(x, y - r * 1.7); p.bezierCurveTo(x + r * .35, y - r * 1.05, x + r, y - r * .5, x + r, y + r * .1); p.arc(x, y + r * .1, r, 0, Math.PI); p.bezierCurveTo(x - r, y - r * .5, x - r * .35, y - r * 1.05, x, y - r * 1.7); p.closePath();
  const col = o.col || SEA.lit;
  ctx.fillStyle = lin(ctx, x - r, y - r, x + r, y + r, [[0, mixHex(col, '#ffffff', .35)], [1, mixHex(col, SEA.deep, .4)]]); ctx.fill(p);
  if (o.dry) { ctx.fillStyle = rgba(DRY.base, o.dry * .85); ctx.fill(p); ctx.strokeStyle = rgba(DRY.shade, o.dry); ctx.lineWidth = Math.max(1, r * .05); ctx.beginPath(); ctx.moveTo(x - r * .5, y); ctx.lineTo(x - r * .1, y + r * .2); ctx.lineTo(x + r * .2, y - r * .3); ctx.moveTo(x - r * .1, y + r * .2); ctx.lineTo(x, y + r * .8); ctx.stroke(); }
  ctx.fillStyle = rgba('#ffffff', .55); ctx.beginPath(); ctx.ellipse(x - r * .38, y - r * .15, r * .14, r * .3, .4, 0, 7); ctx.fill();
  ctx.restore();
}
// sign held up by a person: a small plate on a stick with a crossed-out building (today) or a building with a tick (2050)
export function signCard(ctx, x, y, s, mode = 'no', a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#c9b98c'; ctx.fillRect(x - 1.5 * s, y, 3 * s, 34 * s);
  ctx.fillStyle = mode === 'no' ? '#e9e2cc' : '#fff3d0'; ctx.fillRect(x - 17 * s, y - 22 * s, 34 * s, 24 * s);
  ctx.fillStyle = '#3a4470'; ctx.fillRect(x - 10 * s, y - 13 * s, 20 * s, 9 * s);
  if (mode === 'no') { ctx.strokeStyle = '#4a4f66'; ctx.lineWidth = 2.6 * s; ctx.beginPath(); ctx.moveTo(x - 13 * s, y - 19 * s); ctx.lineTo(x + 13 * s, y - 1 * s); ctx.stroke(); }
  else { ctx.strokeStyle = GOLD.shade; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 7 * s, y - 9 * s); ctx.lineTo(x - 2 * s, y - 4 * s); ctx.lineTo(x + 9 * s, y - 17 * s); ctx.stroke(); }
  ctx.restore();
}
// a crowd of small people (person()), optional signs. o { n, h, gap, signs 'no'|'yes'|null, u (rise 0..1), seed, look }
export function crowd(ctx, x, y, t, o = {}) {
  const n = o.n ?? 9, h = o.h ?? 60, gap = o.gap ?? h * .5, r = prng(o.seed ?? 7), u = o.u ?? 1; if (u <= 0) return;
  for (let i = 0; i < n; i++) {
    const k = clamp(u * 1.6 - i / n * .6); if (k <= 0) { r(); r(); r(); continue; }
    const hh = h * (.86 + r() * .2), xx = x + (i - (n - 1) / 2) * gap + (r() - .5) * gap * .4, sg = r() < .62;
    ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - expoOut(k)) * 20);
    const hand = person(ctx, xx, y, hh, { pose: sg && o.signs ? 'reach' : 'stand', dir: i % 2 ? 1 : -1, long: i % 3 === 0, look: .15 + .05 * Math.sin(t * .7 + i), light: 1, armR: sg && o.signs ? [2.7, 2.9] : undefined });
    if (sg && o.signs) signCard(ctx, xx + (i % 2 ? 1 : -1) * hh * .12, y - hh * 1.32 + Math.sin(t * 1.6 + i) * 2, hh / 70, o.signs, k);
    ctx.restore();
  }
}

// ======================================================================= THE VALLEY 2050 (and today)
// Design space 1920×1080, horizon y 520. Depth planes (B.view): sky 0, far ridge .3, mid hills .55, river .7, fields .8, highway + building
// .9, houses 1, porch 1.3. Exposed anchors: VAL (positions in plane coordinates) for labels / carriers.
export const VAL = { hor: 520, bld: [1060, 1700, 706, 74], road: (x) => 770 - (x + 100) * .032, river: (x) => 612 + 18 * Math.sin(x * .004 + .6) - x * .012, houses: [[590, 812, 62], [688, 804, 50], [800, 816, 58], [905, 808, 46], [1000, 800, 40]], porch: [250, 860], door: [262, 664, 116, 196] };
// valley(ctx, t, o): o { cam {x, y, z, fx, fy}, today 0..1 (0 = 2050), sweep (x of the time-sweep line; with 0 < today < 1 the left of it
//   (already swept) is today, the right is still 2050), air 0..1 (haze lifts), river 0..1 (the river fills from the left), snow 0..1, heat 0..1 (the amber heat line),
//   loop 0..1 (cooling loop shows), door 0..1 (porch door opens), you { x, y, h, walk, pose, a }, crowd 0..1 (today's protest), welcome 0..1
//   (2050 crowd with yes signs), label 0..1 (A.I. DATA CENTER pin), turbines 0..1 (count grows), build 0..1 (2050 building drawn), extra(ctx, z) }
export function valley(ctx, t, o = {}) {
  const sw = o.sweep;
  if (sw == null || (o.today ?? 0) <= 0 || (o.today ?? 0) >= 1) { valleyOne(ctx, t, o, (o.today ?? 0) >= 1 ? 1 : 0); return; }
  valleyOne(ctx, t, o, 0);
  ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, sw + W, H * 3); ctx.clip(); valleyOne(ctx, t, o, 1); ctx.restore();   // the swept side (left of the line) is today
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, sw - 40, 0, sw + 40, 0, [[0, rgba(P.halo0, 0)], [.5, rgba(P.core1, .55)], [1, rgba(P.halo0, 0)]]); ctx.fillRect(sw - 40, -H, 80, H * 3); ctx.restore();
}
function valleyOne(ctx, t, o, today) {
  const cam = o.cam || {}, V = (d, fn) => B.view(ctx, cam, d, fn), air = o.air ?? 1, snow = o.snow ?? 0, td = today;
  // sky
  ctx.fillStyle = td ? lin(ctx, 0, 0, 0, 560, [[0, '#121838'], [.55, '#2d3354'], [1, '#6c6a6a']]) : lin(ctx, 0, 0, 0, 560, [[0, '#0b1338'], [.42, '#2a2560'], [.75, '#6a4a78'], [1, '#e8b06a']]);
  ctx.fillRect(-W, -H, W * 3, H * 3);
  V(0, () => {
    if (!td) { stars(ctx, 51, 60, t, [0, 0, W, 300], .5 * (1 - snow)); halo(ctx, 1260, 548, 900, .5, '#f2c35a', '#fff3c8'); halo(ctx, 1260, 540, 260, .6, '#ffe7a3', '#fffbe8'); }
    else { ctx.fillStyle = lin(ctx, 0, 260, 0, 560, [[0, rgba('#8d8a83', 0)], [1, rgba('#8d8a83', .35)]]); ctx.fillRect(-W, 260, W * 3, 300); halo(ctx, 1300, 540, 600, .18, '#b9b6ae', '#e4e2dc'); }
  });
  // far ridge with turbines
  V(.3, () => {
    const ridge = (x) => 488 + 26 * Math.sin(x * .006 + 1.2) + 14 * Math.sin(x * .017);
    ctx.fillStyle = td ? '#3a3d58' : '#3b2f6e'; ctx.beginPath(); ctx.moveTo(-400, 560); for (let x = -400; x <= 2400; x += 40) ctx.lineTo(x, ridge(x)); ctx.lineTo(2400, 560); ctx.closePath(); ctx.fill();
    if (!td) { const n = Math.round(9 * (o.turbines ?? 1)); for (let i = 0; i < n; i++) { const x = 760 + i * 118 + (i % 2) * 30; turbine(ctx, x, ridge(x) + 4, 64 + (i % 3) * 10, t, { ph: i * 1.7, col: '#e9e0cf', a: .85 }); } }
    if (air < 1) { ctx.fillStyle = rgba('#9a93a0', .55 * (1 - air)); ctx.fillRect(-400, 380, 2800, 200); }
  });
  // mid hills + trees
  V(.55, () => {
    const hl = (x) => 548 + 22 * Math.sin(x * .004 + .4) + 10 * Math.sin(x * .013 + 2);
    ctx.fillStyle = td ? '#262a46' : '#232456'; ctx.beginPath(); ctx.moveTo(-500, 700); for (let x = -500; x <= 2500; x += 40) ctx.lineTo(x, hl(x)); ctx.lineTo(2500, 700); ctx.closePath(); ctx.fill();
    const r = prng(9); ctx.fillStyle = td ? '#1e2236' : '#1b2f45';
    for (let i = 0; i < 40; i++) { const x = -300 + r() * 2500, y = hl(x) + 6 + r() * 20, s = 8 + r() * 12; ctx.beginPath(); ctx.ellipse(x, y - s * .6, s * .7, s, 0, 0, 7); ctx.fill(); }
    if (air < 1) { ctx.fillStyle = rgba('#9a93a0', .4 * (1 - air)); ctx.fillRect(-500, 470, 3000, 260); }
  });
  // river
  V(.7, () => {
    const rv = VAL.river, fill = o.river ?? 1, wq = td ? .5 : 1;
    ctx.fillStyle = td ? '#24283e' : '#1c2c48'; ctx.fillRect(-600, 560, 3200, 400);
    const xe = lerp(-600, 2600, fill), top = (x) => rv(x) - (5 + (x + 600) * .006) * wq, bot = (x) => rv(x) + (6 + (x + 600) * .009) * wq;
    if (fill > 0) {
      ctx.beginPath(); ctx.moveTo(-600, top(-600)); for (let x = -600; x <= xe; x += 30) ctx.lineTo(x, top(x)); for (let x = xe; x >= -600; x -= 30) ctx.lineTo(x, bot(x)); ctx.closePath();
      ctx.fillStyle = td ? lin(ctx, 0, 560, 0, 680, [[0, '#4a5068'], [1, '#2c3150']]) : lin(ctx, 0, 560, 0, 680, [[0, '#e9c48a'], [.3, '#86a8d2'], [1, '#3a5c9c']]); ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(td ? '#9aa0b8' : '#fff1cc', .45); ctx.lineWidth = 1.5;
      for (let i = 0; i < 26; i++) { const x = -500 + ((i * 131 + t * 18) % 3000); if (x > xe) continue; const y = rv(x) + ((i * 37) % 13) - 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26 + (i % 4) * 8, y); ctx.stroke(); }
      ctx.restore();
      if (fill < 1) halo(ctx, xe, rv(xe), 60, .5, '#fff1cc', '#ffffff');
    }
  });
  // fields between river and road
  V(.8, () => {
    ctx.fillStyle = td ? '#1c2036' : lin(ctx, 0, 640, 0, 800, [[0, '#1d3446'], [1, '#14223e']]); ctx.beginPath(); ctx.moveTo(-600, 668); for (let x = -600; x <= 2600; x += 40) ctx.lineTo(x, 660 + 6 * Math.sin(x * .01)); ctx.lineTo(2600, 1200); ctx.lineTo(-600, 1200); ctx.closePath(); ctx.fill();
    if (snow > 0) { ctx.fillStyle = rgba("#dfe6ff", .3 * snow); ctx.beginPath(); ctx.moveTo(-600, 668); for (let x = -600; x <= 2600; x += 40) ctx.lineTo(x, 660 + 6 * Math.sin(x * .01)); ctx.lineTo(2600, 1200); ctx.lineTo(-600, 1200); ctx.closePath(); ctx.fill(); }
  });
  // highway, building (2050 / today), gas plant + fence + crowd (today)
  V(.9, () => {
    const rd = VAL.road, [bx0, bx1, by, bh] = VAL.bld;
    if (td) { gasPlant(ctx, 1800, by + 4, 1.1, t, { smoke: 1 }); }
    // building
    const bt = (x) => by - bh - (x - bx0) * .004, depth = 26;
    ctx.fillStyle = td ? '#56607e' : '#1b2453'; ctx.beginPath(); ctx.moveTo(bx0, by); ctx.lineTo(bx1, by - (bx1 - bx0) * .004); ctx.lineTo(bx1, bt(bx1)); ctx.lineTo(bx0, bt(bx0)); ctx.closePath(); ctx.fill();
    ctx.fillStyle = td ? '#7a84a0' : '#2b3a7c'; ctx.beginPath(); ctx.moveTo(bx0, bt(bx0)); ctx.lineTo(bx1, bt(bx1)); ctx.lineTo(bx1 - 40, bt(bx1) - depth); ctx.lineTo(bx0 + 30, bt(bx0) - depth); ctx.closePath(); ctx.fill();
    if (!td) {   // solar roof
      for (let i = 0; i < 24; i++) { const u0 = i / 24, xa = lerp(bx0 + 36, bx1 - 36, u0), xb = xa + (bx1 - bx0 - 72) / 24 - 4, ya = bt(xa) - 6, yb = bt(xb) - 6;
        ctx.fillStyle = '#2d4fa8'; ctx.beginPath(); ctx.moveTo(xa, ya); ctx.lineTo(xb, yb); ctx.lineTo(xb - 10, yb - depth + 10); ctx.lineTo(xa - 10, ya - depth + 10); ctx.closePath(); ctx.fill();
        const gl = Math.max(0, Math.sin(t * .8 - i * .35)) ** 6; if (gl > .05) { ctx.fillStyle = rgba('#ffe7a3', .7 * gl); ctx.fill(); } }
      if (snow > 0) { ctx.strokeStyle = rgba('#eef2ff', .9 * snow); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx0 + 30, bt(bx0) - depth); ctx.lineTo(bx1 - 40, bt(bx1) - depth); ctx.stroke(); }
      const lp = o.loop ?? 0; if (lp > 0) {   // the closed cooling loop on the roof: a cyan ring of pipe, light running round it
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lx0 = bx0 + 120, lx1 = bx1 - 160, ly0 = bt(lx0) - depth * .5 - 4;
        ctx.strokeStyle = rgba(CYAN.body, .85 * lp); ctx.lineWidth = 4; ctx.setLineDash([22, 12]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.ellipse((lx0 + lx1) / 2, ly0 - 2, (lx1 - lx0) / 2 * sineIO(lp), 12, -.004, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        ctx.restore();
      }
    } else {   // evaporation plume (white steam) from the roof
      for (let i = 0; i < 3; i++) { const cx = bx0 + 180 + i * 200; for (let j = 0; j < 5; j++) { const ph = ((t * .25 + j / 5 + i * .3) % 1), r = 14 + 40 * ph; ctx.fillStyle = rgba('#e8ecf4', .32 * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.arc(cx + ph * 50, bt(cx) - depth - 20 - ph * 150, r, 0, 7); ctx.fill(); } }
    }
    // slits
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i++) { const yy = by - bh * (.72 - i * .22); ctx.strokeStyle = td ? rgba('#e6eefc', .45) : rgba(CYAN.body, .55 + .15 * Math.sin(t * 1.3 + i)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx0 + 20, yy); ctx.lineTo(bx1 - 20, yy - (bx1 - bx0 - 40) * .004); ctx.stroke(); }
    ctx.restore();
    // heat line: from the building's left end along the road to the houses (amber)
    const ht = o.heat ?? 0; if (ht > 0 && !td) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const x0 = bx0, x1 = lerp(bx0, 140, sineIO(ht)), yy = (x) => rd(x) + 20;
      for (const [lw, al] of [[14, .12], [5, .4], [2, .95]]) { ctx.strokeStyle = rgba(AMBER.base, al); ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, by); ctx.lineTo(x0 - 20, yy(x0 - 20)); ctx.lineTo(x1, yy(x1)); ctx.stroke(); }
      for (let i = 0; i < 9; i++) { const ph = ((t * .35 + i / 9) % 1), x = lerp(x0, 140, ph); if (x < x1) continue; ctx.fillStyle = rgba(AMBER.core, .9); ctx.beginPath(); ctx.arc(x, yy(x), 3.5, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    // highway
    ctx.fillStyle = td ? '#1a1c30' : '#151a3c'; ctx.beginPath(); ctx.moveTo(-600, rd(-600) - 14); ctx.lineTo(2600, rd(2600) - 12); ctx.lineTo(2600, rd(2600) + 14); ctx.lineTo(-600, rd(-600) + 18); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.setLineDash([18, 22]); ctx.beginPath(); ctx.moveTo(-600, rd(-600) + 2); ctx.lineTo(2600, rd(2600) + 1); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 4; i++) { const x = -500 + ((i * 760 + t * (i % 2 ? 90 : -70)) % 3000 + 3000) % 3000; halo(ctx, x, rd(x) + (i % 2 ? -5 : 7), 18, .5, i % 2 ? '#ffffff' : AMBER.base, '#ffffff'); }
    if (td) {   // fence + protest
      ctx.strokeStyle = rgba('#8d93ad', .6); ctx.lineWidth = 2; for (let x = bx0 - 40; x <= bx1 + 60; x += 34) { ctx.beginPath(); ctx.moveTo(x, by + 22); ctx.lineTo(x, by - 22); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(bx0 - 40, by - 16); ctx.lineTo(bx1 + 60, by - 18); ctx.moveTo(bx0 - 40, by); ctx.lineTo(bx1 + 60, by - 2); ctx.stroke();
    }
    if (o.label) { const lx = (bx0 + bx1) / 2, ly = bt(lx) - 46; ctx.strokeStyle = rgba(P.cream, .7 * o.label); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, bt(lx) - 30); ctx.lineTo(lx, ly - 60 * sineIO(o.label)); ctx.stroke(); }
  });
  // houses + crowds
  V(1, () => {
    VAL.houses.forEach(([x, y, w], i) => house(ctx, x, y, w, t, { lit: td ? .5 : .9, snow, col: td ? '#1c2038' : '#141c48' }));
    if (td && (o.crowd ?? 0) > 0) crowd(ctx, 1290, 860, t, { n: 13, h: 70, gap: 46, signs: 'no', u: o.crowd, seed: 4 });
    if (!td && (o.welcome ?? 0) > 0) crowd(ctx, 1290, 860, t, { n: 13, h: 70, gap: 46, signs: 'yes', u: o.welcome, seed: 4 });
  });
  // snow
  if (snow > 0) { ctx.save(); ctx.fillStyle = '#eef2ff'; const r = prng(77); for (let i = 0; i < 160; i++) { const x0 = r() * 2200 - 140, sp = 30 + r() * 50, ph = r() * 1000, y = ((ph + t * sp) % 1180) - 60, x = x0 + 18 * Math.sin(t * .7 + i); ctx.globalAlpha = snow * (.4 + .5 * r()); ctx.beginPath(); ctx.arc(x, y, 1.2 + r() * 2.2, 0, 7); ctx.fill(); } ctx.restore(); }
  // porch (foreground)
  V(1.3, () => porch(ctx, t, o));
  if (o.extra) o.extra(ctx);
}
// your porch, lower left: a wall with a door (opens with o.door), a step, a lamp; you step out (o.you)
function porch(ctx, t, o) {
  const [dx, dy, dw, dh] = VAL.door, fl = VAL.porch[1], dr = o.door ?? 0;
  // foreground meadow and bushes (in front of the road, right of the porch)
  ctx.fillStyle = lin(ctx, 0, 820, 0, 1080, [[0, '#0f1a38'], [1, '#080c22']]); ctx.beginPath(); ctx.moveTo(-300, 900); for (let x = -300; x <= 2600; x += 60) ctx.lineTo(x, 884 + 10 * Math.sin(x * .007 + 1)); ctx.lineTo(2600, 1300); ctx.lineTo(-300, 1300); ctx.closePath(); ctx.fill();
  const r = prng(31); ctx.fillStyle = '#0b1430'; for (let i = 0; i < 9; i++) { const x = 1500 + i * 70 + r() * 40, s = 30 + r() * 40; ctx.beginPath(); ctx.ellipse(x, 900 - s * .5, s * .8, s * .9, 0, 0, 7); ctx.fill(); }
  // the house corner: wall, roof line, door, lamp, porch floor and step, two posts
  ctx.fillStyle = '#0c1032'; ctx.fillRect(-300, 470, dx + dw + 300 + 64, fl - 470);
  ctx.fillStyle = '#080b26'; ctx.beginPath(); ctx.moveTo(-300, 440); ctx.lineTo(dx + dw + 150, 470); ctx.lineTo(dx + dw + 150, 488); ctx.lineTo(-300, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#3a4488', .45); ctx.fillRect(-300, 468, dx + dw + 450, 3);
  ctx.fillStyle = '#131a48'; ctx.fillRect(dx - 24, dy - 24, dw + 48, dh + 24);
  if (dr > 0) { ctx.fillStyle = lin(ctx, dx, dy, dx, dy + dh, [[0, '#ffd89a'], [1, '#f2a85a']]); ctx.fillRect(dx, dy, dw, dh); halo(ctx, dx + dw / 2, dy + dh * .6, 330, .45 * dr, AMBER.base, AMBER.core);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, fl, 0, fl + 140, [[0, rgba(AMBER.base, .22 * dr)], [1, rgba(AMBER.base, 0)]]); ctx.beginPath(); ctx.moveTo(dx, fl); ctx.lineTo(dx + dw, fl); ctx.lineTo(dx + dw + 240, fl + 140); ctx.lineTo(dx - 30, fl + 140); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#1a1f4e'; ctx.fillRect(dx, dy, dw * (1 - sineIO(dr)) + 1, dh);   // the door leaf swings in
  for (const px of [dx + dw + 120, dx + dw + 142]) { ctx.fillStyle = '#0a0d28'; ctx.fillRect(px, 486, 9, fl - 486); }
  ctx.fillStyle = '#0a0d26'; ctx.fillRect(-300, fl, dx + dw + 470, 26); ctx.fillStyle = rgba('#3a4488', .55); ctx.fillRect(-300, fl, dx + dw + 470, 3);
  ctx.fillStyle = '#090c22'; ctx.fillRect(-300, fl + 26, dx + dw + 500, 30);
  halo(ctx, dx + dw + 40, dy + 22, 80, .5, AMBER.base, AMBER.core); ctx.fillStyle = AMBER.lit; ctx.beginPath(); ctx.arc(dx + dw + 40, dy + 22, 7, 0, 7); ctx.fill();
  const y = o.you; if (y && (y.a ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= clamp((y.a ?? 1) * 2); du(ctx, y.x ?? dx + dw / 2, y.y ?? fl, y.h ?? 150, { pose: y.pose || 'stand', view: y.view, walk: y.walk, dir: y.dir ?? 1, light: 1, back: .55, look: y.look ?? .2 }); ctx.restore(); }
}

// ======================================================================= THE SCALE (old brass apothecary balance: the clock of the middle)
// springTilt(t, ev, o): the beam's tilt as a damped spring of target changes. ev = [[time, target k], …] (k > 0: TAKES / left pan down,
//   1 = full tilt). Pure function of t. o { zeta (.3), period (1.25 s) }
export function springTilt(t, ev, o = {}) {
  const z = o.zeta ?? .3, w = 2 * Math.PI / (o.period ?? 1.25), wd = w * Math.sqrt(1 - z * z); let k = 0, prev = 0;
  for (const [t0, tgt] of ev) { const d = tgt - prev; prev = tgt; const tau = t - t0; if (tau <= 0) continue; k += d * (1 - Math.exp(-z * w * tau) * (Math.cos(wd * tau) + z * w / wd * Math.sin(wd * tau))); }
  return k;
}
const BR = { hi: '#fff3cf', lit: '#f0cf82', base: '#d3a456', shade: '#8f6630', deep: '#3e2a18' };
// geometry of the scale at tilt k: pivot, beam ends, pan centres (surface). o { x, y (floor), s, tilt, maxA (.3 rad) }
export function scaleGeom(o) {
  const s = o.s ?? 1, x = o.x ?? W / 2, y = o.y ?? 900, a = -(o.tilt ?? 0) * (o.maxA ?? .3), piv = [x, y - 600 * s], Lb = 380 * s, chain = 270 * s;
  const eL = [piv[0] - Math.cos(a) * Lb, piv[1] - Math.sin(a) * Lb], eR = [piv[0] + Math.cos(a) * Lb, piv[1] + Math.sin(a) * Lb];
  return { s, a, piv, eL, eR, pL: [eL[0], eL[1] + chain], pR: [eR[0], eR[1] + chain], Lb, chain };
}
// scale102(ctx, t, o): o { x, y, s, tilt, u (build 0..1: column rises, beam lands), pans { L: fn(ctx, x, y, s), R: fn }, glowL, glowR,
//   labL, labR (0..1 TAKES / GIVES BACK), drop (0..1 pans + chains fall away), needle (0..1 beam → gold needle), a, col (beam colour override) }
export function scale102(ctx, t, o = {}) {
  const a0 = o.a ?? 1, u = o.u ?? 1; if (a0 <= 0 || u <= 0) return; const G = scaleGeom(o), { s, a, piv } = G, x = o.x ?? W / 2, y = o.y ?? 900;
  const rise = sineIO(span(u, 0, .7)), land = expoOut(span(u, .55, 1));
  ctx.save(); ctx.globalAlpha *= a0;
  // base + column (rises from the floor)
  ctx.save(); ctx.beginPath(); ctx.rect(x - 400 * s, y - 760 * s * rise, 800 * s, 760 * s * rise + 10); ctx.clip();
  const brass = (x0, x1) => lin(ctx, x0, 0, x1, 0, [[0, BR.lit], [.35, BR.base], [.75, BR.shade], [1, BR.deep]]);
  ctx.fillStyle = brass(x - 190 * s, x + 190 * s); ctx.beginPath(); ctx.roundRect(x - 190 * s, y - 30 * s, 380 * s, 30 * s, 6 * s); ctx.fill();
  ctx.fillStyle = brass(x - 150 * s, x + 150 * s); ctx.beginPath(); ctx.roundRect(x - 150 * s, y - 56 * s, 300 * s, 28 * s, 6 * s); ctx.fill();
  ctx.fillStyle = brass(x - 70 * s, x + 70 * s); ctx.beginPath(); ctx.moveTo(x - 70 * s, y - 56 * s); ctx.quadraticCurveTo(x - 30 * s, y - 90 * s, x - 20 * s, y - 130 * s); ctx.lineTo(x + 20 * s, y - 130 * s); ctx.quadraticCurveTo(x + 30 * s, y - 90 * s, x + 70 * s, y - 56 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = brass(x - 20 * s, x + 20 * s); ctx.beginPath(); ctx.moveTo(x - 20 * s, y - 130 * s); ctx.lineTo(x - 13 * s, piv[1] + 30 * s); ctx.lineTo(x + 13 * s, piv[1] + 30 * s); ctx.lineTo(x + 20 * s, y - 130 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(BR.deep, .5); ctx.lineWidth = 1.5 * s; for (const dx of [-7, 0, 7]) { ctx.beginPath(); ctx.moveTo(x + dx * s, y - 140 * s); ctx.lineTo(x + dx * .7 * s, piv[1] + 40 * s); ctx.stroke(); }
  for (const yy of [y - 135 * s, piv[1] + 36 * s]) { ctx.fillStyle = brass(x - 26 * s, x + 26 * s); ctx.beginPath(); ctx.roundRect(x - 26 * s, yy - 6 * s, 52 * s, 12 * s, 4 * s); ctx.fill(); }
  // the pointer's arc scale above the pivot
  ctx.strokeStyle = rgba(BR.lit, .8); ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.arc(piv[0], piv[1], 120 * s, -Math.PI / 2 - .42, -Math.PI / 2 + .42); ctx.stroke();
  for (let i = -4; i <= 4; i++) { const q = -Math.PI / 2 + i * .1; ctx.lineWidth = (i ? 2 : 3.5) * s; ctx.beginPath(); ctx.moveTo(piv[0] + Math.cos(q) * 112 * s, piv[1] + Math.sin(q) * 112 * s); ctx.lineTo(piv[0] + Math.cos(q) * (i ? 126 : 132) * s, piv[1] + Math.sin(q) * (i ? 126 : 132) * s); ctx.stroke(); }
  ctx.restore();
  if (land <= 0) { ctx.restore(); return G; }
  const drop = clamp(o.drop ?? 0), nd = clamp(o.needle ?? 0), dy = 900 * s * drop * drop;
  // chains + pans (fall away with o.drop)
  ctx.save(); ctx.globalAlpha *= land * (1 - clamp(drop * 1.4));
  for (const [e, p, side] of [[G.eL, G.pL, 'L'], [G.eR, G.pR, 'R']]) {
    const px = p[0] + (side === 'L' ? -1 : 1) * 30 * s * drop, py = p[1] + dy, rx = 130 * s;
    ctx.strokeStyle = rgba(BR.lit, .85); ctx.lineWidth = 2.2 * s;
    for (const k of [-1, 0, 1]) { ctx.setLineDash([6 * s, 4 * s]); ctx.beginPath(); ctx.moveTo(e[0], e[1] + dy * .5); ctx.lineTo(px + k * rx * .9, py - 2 * s); ctx.stroke(); }
    ctx.setLineDash([]);
    const glow = side === 'L' ? (o.glowL ?? 0) : (o.glowR ?? 0); if (glow > 0) halo(ctx, px, py - 30 * s, 220 * s, .45 * glow, side === 'L' ? ASH.lit : GOLD.lit, side === 'L' ? ASH.core : GOLD.core);
    // contents sit on the pan surface
    ctx.fillStyle = BR.shade; ctx.beginPath(); ctx.ellipse(px, py, rx, 12 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = BR.hi; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.ellipse(px, py, rx, 12 * s, 0, Math.PI, Math.PI * 2); ctx.stroke();
    const fn = o.pans && o.pans[side]; if (fn) { ctx.save(); fn(ctx, px, py + 4 * s, s); ctx.restore(); }
    ctx.fillStyle = lin(ctx, px - rx, 0, px + rx, 0, [[0, BR.lit], [.4, BR.base], [1, BR.deep]]); ctx.beginPath(); ctx.ellipse(px, py, rx, 50 * s, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = BR.hi; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.ellipse(px, py, rx, 12 * s, 0, 0, Math.PI); ctx.stroke();
    const lb = side === 'L' ? (o.labL ?? 0) : (o.labR ?? 0); if (lb > 0) lab(ctx, side === 'L' ? 'TAKES' : 'GIVES BACK', px, py + 100 * s, lb, { size: 30 * Math.min(1.2, s * 1.1), col: side === 'L' ? STEEL.lit : GOLD.lit });
  }
  ctx.restore();
  // the beam (→ needle)
  ctx.save(); ctx.globalAlpha *= land; ctx.translate(piv[0], piv[1]); ctx.rotate(a + (o.needleRot ?? 0) * nd);
  const Lb = G.Lb * (1 + .12 * nd), th = lerp(14, 4, nd) * s, mid = lerp(14, 52, nd) * s;
  ctx.fillStyle = nd > 0 ? lin(ctx, 0, -mid, 0, mid, [[0, mixHex(BR.lit, GOLD.core, nd)], [.5, mixHex(BR.base, GOLD.lit, nd)], [1, mixHex(BR.shade, GOLD.shade, nd)]]) : lin(ctx, 0, -th, 0, th, [[0, BR.hi], [.4, BR.base], [1, BR.deep]]);
  ctx.beginPath(); ctx.moveTo(-Lb, -th / 2); ctx.quadraticCurveTo(-Lb * .4, -th / 2, 0, -mid / 2); ctx.quadraticCurveTo(Lb * .4, -th / 2, Lb, -th / 2); ctx.lineTo(Lb + 26 * s * nd, 0); ctx.lineTo(Lb, th / 2); ctx.quadraticCurveTo(Lb * .4, th / 2, 0, mid / 2); ctx.quadraticCurveTo(-Lb * .4, th / 2, -Lb, th / 2); ctx.closePath(); ctx.fill();
  if (nd > 0) { ctx.globalCompositeOperation = 'lighter'; halo(ctx, Lb, 0, 70 * s * nd, .7 * nd, GOLD.lit, GOLD.core); ctx.globalCompositeOperation = 'source-over'; }
  ctx.fillStyle = BR.lit; for (const sx of [-1, 1]) { ctx.globalAlpha *= 1 - nd; ctx.beginPath(); ctx.arc(sx * Lb, 0, 11 * s, 0, 7); ctx.fill(); ctx.globalAlpha /= Math.max(.001, 1 - nd); }
  // the pointer (perpendicular to the beam), fades into the needle
  ctx.strokeStyle = rgba(BR.hi, 1 - nd); ctx.lineWidth = 4 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -118 * s); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = lin(ctx, piv[0] - 22 * s, 0, piv[0] + 22 * s, 0, [[0, BR.hi], [1, BR.shade]]); ctx.beginPath(); ctx.arc(piv[0], piv[1], 20 * s, 0, 7); ctx.fill();
  ctx.restore();
  return G;
}
// WEIGHTS: the things that land in the pans (and fly in from the graphics). kind: 'gas' 'japan' 'dry' 'eff' 'phone' 'geo' 'sky' 'disc'.
// (x, y) = bottom centre on the pan surface, s = scale (1 ≈ 90 px wide)
export function weight(ctx, kind, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  if (kind === 'gas') { for (let i = -1; i <= 1; i++) gasPlant(ctx, x + i * 34 * s, y - (i ? 0 : 6) * s, .42 * s, t, { smoke: .7 }); }
  else if (kind === 'japan') { ctx.fillStyle = lin(ctx, 0, y - 70 * s, 0, y, [[0, ASH.lit], [1, ASH.shade]]); ctx.beginPath(); ctx.roundRect(x - 44 * s, y - 70 * s, 88 * s, 70 * s, 6 * s); ctx.fill(); mapShape(ctx, 'JPN', [x - 34 * s, y - 64 * s, 68 * s, 58 * s], { fill: rgba('#1a1d36', .8), pad: 0 }); }
  else if (kind === 'dry') { drop(ctx, x, y - 34 * s, 26 * s, t, { dry: .9 }); }
  else if (kind === 'eff') { ctx.fillStyle = lin(ctx, 0, y - 26 * s, 0, y, [[0, GOLD.core], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(x - 22 * s, y - 26 * s, 44 * s, 26 * s, 4 * s); ctx.fill(); caps(ctx, '÷33', x, y - 7 * s, 1, { size: 13 * s, col: '#3a2810', align: 'center', spacing: .04 }); }
  else if (kind === 'phone') { ctx.fillStyle = '#1b2350'; ctx.beginPath(); ctx.roundRect(x - 18 * s, y - 66 * s, 36 * s, 66 * s, 6 * s); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, .9); ctx.beginPath(); ctx.roundRect(x - 13 * s, y - 56 * s, 26 * s, 16 * s, 4 * s); ctx.fill(); halo(ctx, x, y - 40 * s, 50 * s, .35, GOLD.lit, GOLD.core); }
  else if (kind === 'geo') { ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(x - 22 * s, y); ctx.lineTo(x, y - 70 * s); ctx.lineTo(x + 22 * s, y); ctx.moveTo(x - 14 * s, y - 24 * s); ctx.lineTo(x + 14 * s, y - 24 * s); ctx.moveTo(x - 8 * s, y - 46 * s); ctx.lineTo(x + 8 * s, y - 46 * s); ctx.stroke(); halo(ctx, x, y - 4 * s, 40 * s, .5, AMBER.base, AMBER.core); for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; ctx.fillStyle = rgba('#fff4e0', .5 * (1 - ph)); ctx.beginPath(); ctx.arc(x + 4 * s + ph * 10 * s, y - 74 * s - ph * 40 * s, (5 + ph * 10) * s, 0, 7); ctx.fill(); } }
  else if (kind === 'sky') { const r = prng(3); for (let i = 0; i < 5; i++) { const hh = (30 + r() * 40) * s, ww = 16 * s; ctx.fillStyle = '#1e2758'; ctx.fillRect(x - 46 * s + i * 19 * s, y - hh, ww, hh); for (let j = 0; j < 4; j++) { ctx.fillStyle = rgba(GOLD.lit, .9 * ((i + j) % 3 ? 1 : .4)); ctx.fillRect(x - 43 * s + i * 19 * s, y - hh + 6 * s + j * 9 * s, 4 * s, 4 * s); ctx.fillRect(x - 37 * s + i * 19 * s, y - hh + 6 * s + j * 9 * s, 4 * s, 4 * s); } } }
  else if (kind === 'disc') { B.machine(ctx, x, y - 26 * s, 26 * s, t, { pupil: false }); }
  ctx.restore();
}

// ======================================================================= MAPS (Natural Earth, equirectangular with cos(lat) at the centre)
const PATHS = new Map();
function shapePath(id) {
  if (PATHS.has(id)) return PATHS.get(id);
  const sh = SHAPES[id]; if (!sh) throw new Error('no shape ' + id);
  const p = new Path2D(); let bb = [1e9, 1e9, -1e9, -1e9];
  for (const r of sh.rings) { for (let i = 0; i < r.length; i += 2) { const X = r[i], Y = -r[i + 1]; i ? p.lineTo(X, Y) : p.moveTo(X, Y); bb = [Math.min(bb[0], X), Math.min(bb[1], Y), Math.max(bb[2], X), Math.max(bb[3], Y)]; } p.closePath(); }
  const v = { p, bb }; PATHS.set(id, v); return v;
}
let LANDP = null;
function landPath() { if (LANDP) return LANDP; LANDP = new Path2D(); for (const r of LANDJ.rings) { for (let i = 0; i < r.length; i += 2) { const X = r[i], Y = -r[i + 1]; i ? LANDP.lineTo(X, Y) : LANDP.moveTo(X, Y); } LANDP.closePath(); } return LANDP; }
// a map frame: view = { lon0, lon1, lat0, lat1 } fitted into rect [x, y, w, h] (keeps aspect with cos(latc)); returns { k, ox, oy, P(lon, lat) → [x, y] }
export function mapFrame(view, rect) {
  const latc = (view.lat0 + view.lat1) / 2, cx = Math.cos(latc * Math.PI / 180), dw = (view.lon1 - view.lon0) * cx, dh = view.lat1 - view.lat0;
  const k = Math.min(rect[2] / dw, rect[3] / dh), ox = rect[0] + (rect[2] - dw * k) / 2 - view.lon0 * cx * k, oy = rect[1] + (rect[3] - dh * k) / 2 + view.lat1 * k;
  return { k, cx, ox, oy, P: (lon, lat) => [ox + lon * cx * k, oy - lat * k] };
}
// draw land (all) and/or shapes in a map frame. o { land (fill colour or null), landA, shapes: [[id, fill, stroke, a]], lw }
export function mapDraw(ctx, F, o = {}) {
  // #89 fix 16.12.: multiply with the inherited alpha (it was set absolutely, so a fading panel's map popped in and out in one frame)
  ctx.save(); const ga = ctx.globalAlpha; ctx.translate(F.ox, F.oy); ctx.scale(F.cx * F.k, F.k);
  if (o.land) { ctx.globalAlpha = ga * (o.landA ?? 1); ctx.fillStyle = o.land; ctx.fill(landPath(), 'evenodd'); ctx.globalAlpha = ga; }
  for (const [id, fill, stroke, a] of o.shapes || []) { const { p } = shapePath(id); ctx.globalAlpha = ga * (a ?? 1); if (fill) { ctx.fillStyle = fill; ctx.fill(p, 'evenodd'); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = (o.lw ?? 1.6) / F.k; ctx.stroke(p); } }
  ctx.restore();
}
// one shape fitted into a rect (icons: the Japan block, Ireland, …)
export function mapShape(ctx, id, rect, o = {}) {
  const { p, bb } = shapePath(id), latc = -(bb[1] + bb[3]) / 2, cx = Math.cos(latc * Math.PI / 180), dw = (bb[2] - bb[0]) * cx, dh = bb[3] - bb[1], pad = o.pad ?? 0;
  const k = Math.min((rect[2] - pad * 2) / dw, (rect[3] - pad * 2) / dh), ox = rect[0] + (rect[2] - dw * k) / 2 - bb[0] * cx * k, oy = rect[1] + (rect[3] - dh * k) / 2 - bb[1] * k;
  ctx.save(); ctx.translate(ox, oy); ctx.scale(cx * k, k); if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(p, 'evenodd'); } if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = (o.lw ?? 2) / k; ctx.stroke(p); } ctx.restore();
  return { k, cx, ox, oy, P: (lon, lat) => [ox + lon * cx * k, oy - lat * k] };
}
// a pin with a label on a map point
export function pin(ctx, x, y, label, u, t, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), col = o.col || GOLD.lit, h = (o.h ?? 46) * e;
  ctx.save(); halo(ctx, x, y, 40, .55 * e, col, GOLD.core); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(col, .9); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke();
  if (label) caps(ctx, label, x + (o.dx ?? 0), y - h - 14, span(u, .3, 1), { size: o.size ?? 24, col: P.cream, align: o.align || 'center', spacing: .18 });
  ctx.restore();
}
