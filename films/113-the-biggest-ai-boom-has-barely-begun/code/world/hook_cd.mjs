// world/hook_cd.mjs · film 113 · 0:12 to 0:28. The whole world counted: one sinking light becomes a disc of people, one fifth of it above the water.
import { createRequire } from 'node:module';
import { V, M, clamp, lerp, smooth, ease, curve, spring, wander, hash, lin, mixc, MAIN } from '../../../../engine/index.mjs';
import * as K from './crowd.mjs';
import * as T from './type.mjs';
import { appTile } from './hook_ab.mjs';
const require = createRequire(import.meta.url), { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const { R, LINE, CUTS } = K, D = Math.PI / 180, F0 = 1700;
// ---------- times on the voice ----------
export const W = { count: 12.67, whole: 13.04, about: 14.29, five: 14.99, dont: 16.84, use: 17.06, it: 17.31, four: 18.00, inn: 18.29, fiv: 18.48, bill: 19.37, people: 20.23, head: 21.38, ai: 22.06, came: 23.68, one: 24.28, in1: 24.57, fiv1: 24.68, other: 25.68, fou2: 25.89, still: 26.54, come: 26.96 };
// ---------- places the camera knows ----------
const nearest = (px, py) => { let b = 0, m = 1e9; for (let k = 0; k < K.COUNT; k++) { const d = (K.PX[k] - px) ** 2 + (K.PY[k] - py) ** 2; if (d < m) { m = d; b = k; } } return b; };
const P0 = nearest(.10, -.22), first = [K.X[P0] + .17, K.Y[P0] + .30];                      // the light that the sinking app turns into
const edge = (() => { let m = -9; for (let k = 0; k < K.COUNT; k++) if (K.FOUR.of[k] === 2 && Math.abs(K.PY[k] + .10) < .012) m = Math.max(m, K.X[k]); return [m - 1.35, K.rise(-.10)]; })();     // right edge of the N in "4 IN 5": lit people left, dark people right
// ---------- the camera: always level, it only travels. dist: metres in front of the stand (as powers), the rest follows ----------
const lg = Math.log, dist = curve([[12.3, lg(2.5)], [12.80, lg(2.9)], [13.35, lg(14)], [13.85, lg(120)], [14.25, lg(232)], [15.2, lg(243)], [17.9, lg(250)], [19.30, lg(243)], [19.72, lg(110)], [20.12, lg(17)], [20.52, lg(8.4)], [21.12, lg(7.7)], [21.52, lg(22)], [21.98, lg(98)], [22.5, lg(134)], [25.35, lg(146)], [25.90, lg(222)], [26.4, lg(247)], [27.2, lg(262)], [27.9, lg(265)]]);
const far1 = lg(236), seg = (t, a, b) => clamp((Math.exp(dist(t)) - a) / (b - a));
const up = curve([[20.9, 0], [22.6, 1], [25.3, 1], [26.25, 0]]);
export const lineAt = (t) => { const E = eye(t), y = K.rise(level(t)); return E.cy - F0 * (y - E.pos[1]) / (y * K.SLOPE - E.pos[2]); };                         // where the surface lies in the picture (px)
export function eye(t) {
  const d = Math.exp(dist(t)); let x, y;
  if (t < 16) { const u = seg(t, 2.5, 232); x = lerp(first[0], 0, u); y = lerp(first[1], 0, u); }
  else if (t < 21.12) { const u = seg(t, 7.7, 243); x = lerp(edge[0], 0, u); y = lerp(edge[1], 0, u); }
  else { const u = seg(t, 7.7, 134), a = up(t); x = lerp(edge[0], 0, u); y = lerp(edge[1], 0, u); y = lerp(y, 45.5, a * u); }
  return { pos: [x + .003 * d * wander(t * .5, 2), y + .002 * d * wander(t * .6, 4), y * K.SLOPE - d], cy: lerp(478, 548, a01(up(t))) - 43 * ease.inOut((t - 26.40) / 1.05), d };
}
const a01 = (x) => clamp(x);
// ---------- what the slices do ----------
const FALL = 26.36, LOW = -1.03, fall = (t) => ease.inOut((t - FALL) / 1.22);                 // "still to come": the water runs off until the whole disc stands free
const open = (t, b) => { const q = ease.back((t - (15.02 + .13 * (4 - b))) / .55, 1.3) * (1 - ease.inOut((t - 17.62) / .42)); return -2.7 * b * q; };
const level = (t) => lerp(1.62, LINE, ease.inOut((t - 14.02) / .95)) + .010 * Math.sin((t - 14.9) * 9) * Math.exp(-Math.max(0, t - 14.9) * 3.2) * smooth(14.6, 14.95, t) - (LINE - LOW) * fall(t);
const OFF = [0, 16.84, 17.02, 17.20, 17.38], ON2 = [0, 25.78, 25.92, 26.06, 26.20];
const GO = [0, 17.98, 18.27, 18.46], GO1 = [0, 24.26, 24.52, 24.66];
function state(t) {
  const lv = level(t), sh = [0, 1, 2, 3, 4].map((b) => open(t, b)), born = smooth(12.62, 13.25, t), out = smooth(21.42, 22.12, t), back = t > 25.2, sink = smooth(25.4, 25.7, t);
  const puls = back ? Math.exp(-(((t - 26.96) / .22) ** 2)) * .35 : 0;
  return { shift: (b) => sh[b], light(k) {
    const b = K.BAND[k], h = K.H1[k], py = K.PY[k] + sh[b] / R, above = clamp((py - lv) * 60 + .5);
    const deep = 1 - .42 * clamp((lv - py) / 1.5) * smooth(14.0, 14.8, t); let e = .92 * born * deep, w = .0; if (t > 13.95) { e = lerp(e, 1.22, above); w = 2 * above; }
    if (b && t > 16.8 && above < .5) { const o = ease.out((t - OFF[b] - .16 * h) / .16); e = lerp(e, 0, clamp(o)); }
    if (b && t > 17.9 && t < 26) { const L = K.FOUR.of[k]; if (L) { const x = (K.PX[k] + 1) * .10, o = clamp((t - GO[L] - .12 * h - .06 * (K.PY[k] + .5)) / .14), over = 1 + .5 * Math.exp(-Math.max(0, t - GO[L] - .15) * 6); e = Math.max(e, 1.35 * o * over * (1 - out)); w = 1 * o; void x; } }
    if (!b && t > 24.2 && t < 26.2) { const L = K.ONE.of[k]; if (L) { const o = clamp((t - GO1[L] - .10 * h) / .12) * (1 - sink); e = lerp(e, 0, o); } }
    if (b && back) { const o = clamp((t - ON2[b] - .18 * h - .10 * Math.abs(K.PX[k])) / .20), v = lerp(.95, 1.25, above); e = Math.max(e, o * (v * (.45 + .55 * deep) + puls)); w = lerp(3, 2, above); }
    return [e, w]; } };
}
// ---------- what lies behind and in front of the people ----------
// a sheet over the whole picture, level with the world, at depth d: x and y are picture coordinates of the level camera
const at = (g, cy, x, y, d) => { const C = g.cam.pos, f = g.cam.f; return [C[0] + (x - 960) / f * d, C[1] + (cy - y) / f * d, C[2] + d]; };
const sheet = (g, cy, m, x0, y0, x1, y1, d) => g.dyn(m, (G) => G.quad(at(g, cy, x0, y0, d), at(g, cy, x1, y0, d), at(g, cy, x1, y1, d), at(g, cy, x0, y1, d)), MAIN);
export const DEEP = { top: '#2554c4', low: '#060b2e' };
const soft = (g) => g.tex('cd.beam', () => { const c = createCanvas(128, 256), x = c.getContext('2d'), d = x.createImageData(128, 256); for (let j = 0; j < 256; j++) for (let i = 0; i < 128; i++) { const u = Math.sin(Math.PI * (i + .5) / 128) ** 2, v = 1 - j / 255; d.data.set([255, 255, 255, 255 * u * v * v * (1 - Math.exp(-j / 9))], 4 * (j * 128 + i)); } x.putImageData(d, 0, 0); return c; });
function backdrop(g, t, cy, line, glow) {
  const far = 900, low = 1300, q = Math.round(glow * 20) / 20;
  if (line > -400) { sheet(g, cy, { unlit: 1, emi: '#050820', hot: mixc('#0c1a56', '#2b3f9a', q), stip: .5, haze: 0 }, -1500, line - 620, 3400, line, far); sheet(g, cy, { unlit: 1, emi: '#050820', hot: '#050820', stip: 0, haze: 0 }, -1500, line - 3000, 3400, line - 619, far); }
  sheet(g, cy, { unlit: 1, emi: mixc(DEEP.top, '#2f66dc', q), hot: DEEP.low, stip: .5, haze: 0 }, -1500, Math.max(line, -30), 3400, low - 160, far); sheet(g, cy, { unlit: 1, emi: DEEP.low, hot: DEEP.low, stip: 0, haze: 0 }, -1500, low - 161, 3400, low + 1900, far);
  const b = soft(g), S = (i) => hash(i * 3.7 + 1), a = .20; for (let i = 0; i < 9; i++) { const x = -100 + 2100 * (i + .5 * S(i)) / 9 + 40 * wander(t * .4, i), w = 90 + 170 * S(i + 20), k = (x - 960) * .16, y0 = Math.max(line, -40), h = 620 + 300 * S(i + 40), al = Math.round(a * (.45 + .55 * S(i + 60)) * (.8 + .2 * wander(t * .8, i + 3)) * 50) / 50; g.dyn({ unlit: 1, blend: 2, tex: b.id, emi: '#3f7ce8', hot: '#2a55c0', alpha: al, stip: 0, haze: 0 }, (G) => G.quad(at(g, cy, x - w / 2, y0, far - 5), at(g, cy, x + w / 2, y0, far - 5), at(g, cy, x + k + w, y0 + h, far - 5), at(g, cy, x + k - w, y0 + h, far - 5)), MAIN); }
}
// the disc itself behind its people: five slices of a print, gold above the water
const slice = (g, b) => g.mesh(`cd.slice${b}`, (G) => { const a = b ? CUTS[b - 1] : .999, z = b < 4 ? CUTS[b] : -.999, n = 26, rows = []; for (let i = 0; i <= n; i++) { const py = lerp(a, z, i / n), y = K.rise(py), h = Math.sqrt(Math.max(1e-6, 1 - py * py)), r = []; for (let j = 0; j <= 48; j++) { const e = Math.sin((j / 48 - .5) * Math.PI); r.push([K.across(h * e, y), y, y * K.SLOPE + .75]); } rows.push(r); } G.grid(rows, { uv: (r, k) => [k / 48, r / n] }); });
const BLUE = [['#17307f', '#142c78'], ['#142c78', '#102364'], ['#102364', '#0c1a4e'], ['#0c1a4e', '#080f36']];
function disc(g, t, st, lv) {
  const s = st.shift; for (let b = 1; b < 5; b++) { if (t > 26.3) { strips(g, b, st, lv); continue; } const m = M.at(0, s(b), s(b) * K.SLOPE), w = t > 25.6 ? Math.round(10 * clamp((t - ON2[b]) / .35)) / 10 : 0, k = Math.round(10 * smooth(12.9, 14.0, t)) / 10; g.draw(slice(g, b), m, { unlit: 1, emi: mixc(mixc('#0a1440', BLUE[b - 1][0], k), '#5a4a5e', .55 * w), hot: mixc(mixc('#0a1440', BLUE[b - 1][1], k), '#4a3a56', .5 * w), stip: .8, haze: 0, twoSided: 2 }, MAIN); }
  const q = Math.round(20 * clamp((1.15 - lv) / .60)) / 20; g.draw(slice(g, 0), M.at(0, s(0), s(0) * K.SLOPE), { unlit: 1, emi: mixc('#17307f', '#ffd964', q), hot: mixc('#142c78', mixc('#f09a1e', sunAt(LINE), Math.round(20 * fall(t)) / 20), q), stip: .7, haze: 0, twoSided: 2 }, MAIN);
}
// the colour of the whole sun, from its upper to its lower edge
export const sunAt = (py) => mixc('#ffd964', '#ee951f', (1 - py) / 2);
// the other four in thin strips while the water runs off them
const NS = 22, strip = (g, b, i) => g.mesh(`cd.strip${b}.${i}`, (G) => { const rows = [], z = b < 4 ? CUTS[b] : -.9995; for (let q = 0; q <= 2; q++) { const py = lerp(CUTS[b - 1], z, (i + q / 2) / NS), y = K.rise(py), h = Math.sqrt(Math.max(0, 1 - py * py)), r = []; for (let j = 0; j <= 40; j++) r.push([K.across(h * Math.sin((j / 40 - .5) * Math.PI), y), y, y * K.SLOPE + .75]); rows.push(r); } G.grid(rows, { uv: (r, k) => [k / 40, r / 2] }); });
function strips(g, b, st, lv) { const s = st.shift(b), z = b < 4 ? CUTS[b] : -.9995; for (let i = 0; i < NS; i++) { const u = (i + .5) / NS, py = lerp(CUTS[b - 1], z, u), q = Math.round(12 * clamp((py + s / R - lv) * 40 + .5)) / 12, w = mixc(mixc(BLUE[b - 1][0], '#5a4a5e', .55), mixc(BLUE[b - 1][1], '#4a3a56', .5), u), c = mixc(w, sunAt(py), q); g.draw(strip(g, b, i), M.at(0, s, s * K.SLOPE), { unlit: 1, emi: c, hot: c, stip: 0, haze: 0, twoSided: 2 }, MAIN); } }
// the surface: where the fifth ends. A bright line across the whole picture, a little alive
const mist = (g) => g.tex('cd.mist', () => { const c = createCanvas(8, 128), x = c.getContext('2d'), d = x.createImageData(8, 128); for (let j = 0; j < 128; j++) { const u = (j + .5) / 64 - 1, v = Math.exp(-u * u * 7) - Math.exp(-7); for (let i = 0; i < 8; i++) d.data.set([255, 255, 255, 255 * Math.max(0, v)], 4 * (j * 8 + i)); } x.putImageData(d, 0, 0); return c; });
function surface(g, t, cy, line, a) { if (line < -60 || a <= 0) return; const n = 120, L = [], hi = [], lo = [], d = 60; let p = null; for (let i = 0; i <= n; i++) { const x = -1100 + 4120 * i / n, y = line + 2.2 * Math.sin(x * .011 + t * 2.1) + 1.4 * Math.sin(x * .023 - t * 2.9), q = at(g, cy, x, y, d); hi.push(at(g, cy, x, y - 46, d)); lo.push(at(g, cy, x, y + 46, d)); if (p) L.push([...p, ...q, 3.4 / 1700 * d, .92, .97, .86, a, 1.2]); p = q; }
  g.dyn({ unlit: 1, blend: 2, tex: mist(g).id, emi: [.12, .24, .50], hot: [.10, .24, .56], alpha: Math.round(a * 20) / 20, stip: 0, haze: 0, twoSided: 2 }, (G) => G.grid([hi, lo], { uv: (r, k) => [k / n, r] }), MAIN); g.lines(L, { flags: MAIN, haze: 0 }); }
// headlines: every ray of the risen fifth is a running strip of print
const RAYS = 33, LOOP = 300, PRINT = Array.from({ length: RAYS }, (_, i) => { const L = []; let r = 0, j = 0; while (r < LOOP - 14) { const big = hash(i * 17.3 + j * 3.1) > .80, len = big ? 8.5 : 4 + 13 * hash(i * 41.7 + j * 1.9); L.push([r, len, big ? 2 : hash(i * 5.1 + j * 7.7) > .42 ? 1 : 0]); r += len + (big ? 2.6 : hash(i + j * 9.1) > .7 ? 4.2 : 1.6); j++; } return L; });
function rays(g, t) {
  if (t < 21.2 || t > 25.95) return; const on = (i) => ease.outQ((t - (21.40 + .030 * Math.abs(i - 16) + .10 * hash(i + 3))) / .75) * (1 - ease.in((t - (25.36 + .10 * hash(i + 9))) / .42)), cy0 = K.rise(LINE) - .4, Z0 = 40;
  const P = (a, r, w) => [Math.sin(a) * r + Math.cos(a) * w, cy0 + Math.cos(a) * r - Math.sin(a) * w, Z0], out = [], bars = [], pics = [], st = Math.PI / RAYS, hw = Math.tan(st * .5) * .90;
  for (let i = 0; i < RAYS; i++) { const k = on(i); if (k <= .002) continue; const a = (i - 16) * st, r0 = 24, r1 = lerp(r0, 250, k); out.push([i, a, r0, r1]); const v = 24 + 12 * hash(i + 50), off = LOOP * hash(i + 77) + t * v; for (const [r, len, kind] of PRINT[i]) { const s = r0 + (r + off) % LOOP; if (s + len > r1 - 1) continue; (kind === 2 ? pics : bars).push([a, s, s + len, kind, i]); } }
  const near = -.12, B = (a, r, w, z = near) => { const o = P(a, r, w * r * hw); o[2] += z; return o; }, Q = (G, a, r0, r1, w0, w1, z) => G.quad(B(a, r1, w0, z), B(a, r1, w1, z), B(a, r0, w1, z), B(a, r0, w0, z));
  for (const odd of [0, 1]) g.dyn({ unlit: 1, emi: odd ? '#f7c65a' : '#fff0bc', hot: odd ? '#ea9f2c' : '#ffd978', stip: .6, haze: 0, twoSided: 2 }, (G) => { for (const [i, a, r0, r1] of out) if ((i & 1) === odd) Q(G, a, r0, r1, -1, 1, 0); }, MAIN);
  g.dyn({ unlit: 1, emi: '#263890', hot: '#1a2a74', stip: .3, haze: 0, twoSided: 2 }, (G) => { for (const [a, p, q, kind, i] of bars) if (kind) { Q(G, a, p, q, -.66, -.14); Q(G, a, lerp(q, p, .72 - .3 * hash(i + p | 0)), q, .14, .66); } else Q(G, a, p, q, -.46, .46); }, MAIN);
  g.dyn({ unlit: 1, emi: '#4a68d6', hot: '#1a2c7c', stip: .7, haze: 0, twoSided: 2 }, (G) => { for (const [a, p, q] of pics) Q(G, a, p, q, -.68, .68); }, MAIN);
}
// a few heads right before the lens: we sit among the four
const ROW = [[-930, 30, 1.02], [-735, -14, 1.10], [-560, 26, .96], [-392, -22, 1.12], [-214, 18, 1.00], [-20, -6, 1.06], [176, 24, .98], [352, -26, 1.14], [545, 20, .98], [728, -10, 1.08], [925, 28, 1.02]];
function front(g, t, cy) {
  const k = clamp((t - 21.72) / .95), q = ease.in((t - 25.22) / .55); if (k <= 0 || q >= 1) return; const d = 6.4; g.layer(1);
  ROW.forEach(([x, dy, s], i) => { const inn = 1 - ease.back(clamp(k * 1.3 - .3 * Math.abs(x) / 960), 1.1), y = 930 + dy + 420 * inn + 520 * q + 4 * wander(t * .6, i), p = at(g, cy, 960 + x + 5 * wander(t * .35, i + 5), y, d - .1 * (i & 1)); K.head(g, M.mul(M.at(...p), M.ry(.08 * wander(t * .4, i + 4) - x * .00025), M.scale(s * 1.55)), i, t, { you: i === 5 }); });
  g.layer(0);
}
// ---------- the sinking app: seen through the surface, then only a point of light ----------
export function sinking(g, t) {
  const u = clamp((t - 12.28) / .66), z = lerp(.80, 2.30, u * u), c = g.cam, sx = lerp(1060, 960, ease.out(u)), sy = lerp(1300, c.cy, ease.out(u)), k = (1 - u) ** 1.5; const O = V.add(V.add(V.mad(c.pos, c.F, z), V.mul(c.R, (sx - c.cx) / c.f * z)), V.mul(c.U, (c.cy - sy) / c.f * z));
  if (k > .01) appTile(g, M.mul(M.axes(c.R, c.U, c.F, O), M.rz(.5 + 1.3 * u), M.rx(.55 * Math.sin(u * 5)), M.ry(.4 + 1.1 * u), M.scale(.088 * k)), 0); return O;
}
// under the surface of the harbour: a sheet of deep water that climbs through the picture while the camera goes under
export function dive(g, t) {
  const u = clamp((t - 12.22) / .30); if (u <= 0) return; const c = g.cam, d = 1.3, P = (x, y, z = d) => V.add(V.add(V.mad(c.pos, c.F, z), V.mul(c.R, (x - c.cx) / c.f * z)), V.mul(c.U, (c.cy - y) / c.f * z)), e = u * u * (3 - 2 * u), top = lerp(1180, -90, e), n = 60, row = [], bot = [], amp = 34 * Math.sin(Math.PI * u) + 6;
  for (let i = 0; i <= n; i++) { const x = -80 + 2080 * i / n, y = top + amp * (.6 * Math.sin(x * .0042 + t * 9) + .4 * Math.sin(x * .0091 - t * 13)); row.push(P(x, y)); bot.push(P(x, 1240)); }
  g.dyn({ unlit: 1, emi: DEEP.top, hot: DEEP.low, stip: .7, haze: 0, twoSided: 2 }, (G) => G.grid([row, bot], { uv: (r, k) => [k / n, r] }), MAIN);
  const L = [], H = []; for (let i = 0; i < n; i++) { const a = V.mix(row[i], c.pos, .02), b = V.mix(row[i + 1], c.pos, .02); L.push([...a, ...b, 9 / c.f * d, .86, .96, 1, .95, 2]); H.push([...a, ...b, 70 / c.f * d, .10, .24, .55, 1, 60]); } if (u < 1) { g.lines(H, { add: true, flags: MAIN, haze: 0 }); g.lines(L, { flags: MAIN, haze: 0 }); }
}
function bubbles(g, t) { const u = t - 12.30; if (u <= 0 || u > 1.3) return; const c = g.cam, a = []; for (let i = 0; i < 46; i++) { const z = 1.2 + 5 * hash(i + 2), x = 960 + 900 * (hash(i * 3 + 1) - .5) + 24 * Math.sin(t * 7 + i), y = 1180 - (u * (700 + 700 * hash(i + 8))) - 200 * hash(i * 5) + 260, p = V.add(V.add(V.mad(c.pos, c.F, z), V.mul(c.R, (x - c.cx) / c.f * z)), V.mul(c.U, (c.cy - y) / c.f * z)); a.push([...p, (3 + 9 * hash(i + 30) ** 2) / c.f * z, .55, .78, 1, .55 * (1 - smooth(.7, 1.3, u)), .35, .8, 0, 0]); } g.dots(a, { flags: MAIN }); }
export { bubbles };
// ---------- small line of source ----------
function source(g, t, cy, s, x, y, a) { if (a <= .01) return; const e = g.tex(`src:${s}`, () => { const c = createCanvas(1900, 64), q = c.getContext('2d'); q.font = '500 40px Inter'; q.letterSpacing = '1px'; q.fillStyle = '#fff'; q.fillText(s, 4, 46); return c; }); const h = 32, w = e.w / e.h * h; sheet(g, cy, { unlit: 1, blend: 1, tex: e.id, emi: '#c9d6ff', hot: '#c9d6ff', alpha: Math.round(a * 20) / 20 * .85, stip: 0, haze: 0 }, x, y, x + w, y + h, 5); }
export function scene(t, g) {
  const E = eye(t), tq = Math.round(t * 30) / 30, Eq = eye(tq), cam = { pos: E.pos, f: F0, cy: E.cy }; g.camera({ pos: E.pos, f: F0, cy: E.cy, near: .12 });
  const st = state(t), sq = state(tq), lv = level(t), yl = K.rise(lv), zl = yl * K.SLOPE, line = E.cy - F0 * (yl - E.pos[1]) / (zl - E.pos[2]);
  g.env({ sun: [0, .72, .62], sunCol: '#ffe9a8', water: 0, hazeD: lerp(.13, .0001, ease.out((t - 12.75) / .70)), hazeCool: '#10298a', hazeWarm: '#10298a', stars: 0, zen: '#050820', mid: '#050820', hor: '#050820', disc: [0, -1, 0], discR: .001, glow1: [0, 0, 0, 1], glow2: [0, 0, 0, 1], glow3: [0, 0, 0, 1] });
  const glow = clamp((1.2 - lv) / .7) * smooth(13.9, 14.6, t); backdrop(g, t, E.cy, line, glow);
  if (glow > 0) { const fr = fall(t), c = [0, .30 * R * (1 - fr), 60], k = glow * (1 + .25 * fr + .10 * Math.exp(-(((t - 14.99) / .16) ** 2))); g.dots([[...c, R * 2.1, .42 * k, .20 * k, .04 * k, 1, 1, 0, 0]], { add: true, flags: MAIN }); }
  rays(g, t); disc(g, t, st, lv);
  const e2 = eye(t + .5 / 300); K.lights(g, t, { ...st, streak: V.sub(e2.pos, E.pos) }); K.bodies(g, t, { pos: Eq.pos, f: F0, cy: Eq.cy }, { ...st, light: sq.light });
  surface(g, t, E.cy, line, smooth(1.35, 1.1, lv)); front(g, t, E.cy);
  if (t < 12.90) sheet(g, E.cy, { unlit: 1, blend: 1, emi: DEEP.top, hot: DEEP.low, stip: .7, haze: 0, alpha: Math.round(40 * (1 - smooth(12.54, 12.88, t))) / 40 }, -80, -90, 2000, 1240, .72);
  if (t < 12.95) { g.layer(2); bubbles(g, t); const O = sinking(g, t), k = smooth(12.55, 12.80, t) * (1 - smooth(12.84, 12.95, t)); g.layer(0); g.dots([[...O, .5, .5 * k, .62 * k, .9 * k, 1, 1, 0, 0]], { add: true, flags: MAIN }); }
  if (t > 24.2 && t < 25.8) { const h = .335 * R, words = ['1', 'IN', '5'], gap = .19 * h, wd = words.map((w) => T.width(w) * h), all = wd[0] + wd[1] + wd[2] + 2 * gap; let x = -all / 2; words.forEach((w, i) => { const q = t - [24.26, 24.52, 24.66][i], a = clamp(q / .10) * (1 - smooth(25.42, 25.62, t)), y = K.rise(.555) - 1.6 * (1 - ease.back(clamp(q / .32), 1.8)); if (a > 0) T.line(g, w, M.at(0, y, y * K.SLOPE - 1.2), x, 0, h * 1.08, { top: '#15236c', low: '#0d1748', glow: 0, a, flags: MAIN, stip: .5 }); x += wd[i] + gap; }); }
  source(g, t, E.cy, 'Microsoft · working-age people using generative AI · June 2026', 72, 62, smooth(15.3, 15.6, t) * (1 - smooth(17.75, 17.95, t)));
  return { bloom: .46, bloomTh: .28, vig: .26, blur: [0, 1.6, 0, 0] };
}

// fast passages get more samples, so that every light draws one streak instead of ten dots
export const samples = (t) => (t > 12.8 && t < 14.15) || (t > 19.42 && t < 20.4) || (t > 21.2 && t < 22.2) || (t > 25.4 && t < 26.1) ? 2.4 : 1;
