// engine.mjs · film 126 · frame runner, timing, easing, type, print finish. Canvas 2D (@napi-rs/canvas) plus the ray caster in lib/solid.mjs.
// Everything is a pure function of t (seconds of film time). No Math.random, no Date, no state between frames.
//
// FRAME ORDER   scene.draw(ctx, t, h) paints the picture → print finish (vignette, paper, grain) → everything registered with h.over(fn)
//               (type, labels) goes on top, so grain never touches type.
// SCENE FILE    export default (T) => [{ id: 'H.01', a: 0, b: 5.11, draw(ctx, t, h) {…}, out: { k: 'fn', lead: .3, dur: .8 } }, …]
//               a/b = seconds; T = timing helper: T.w('H.01', 'froze') start of a word in a row, T.e(…) its end, T.row('H.01') → { s, e, next }.
// PREVIEW       frame size follows film.scale (render.mjs --scale .5 draws natively at half size, 4x faster).
import fs from 'node:fs';
import { createCanvas, GlobalFonts, ImageData } from '@napi-rs/canvas';
import { S, memory } from './lib/solid.mjs';

export const W = 1920, H = 1080, FPS = 30, SAFE = 885; // SAFE: no type below this line (subtitles)
const FONTS = new URL('../../../stil/tests/shared/fonts/', import.meta.url).pathname;
GlobalFonts.registerFromPath(FONTS + 'InstrumentSerif.woff2', 'Instrument Serif'); GlobalFonts.registerFromPath(FONTS + 'InstrumentSerif-400-italic.woff2', 'Instrument Serif Italic');
for (const w of [400, 500, 600]) GlobalFonts.registerFromPath(FONTS + `Inter-${w}-normal.woff2`, 'Inter');

// ---------- palette ----------
export const C = {
  ink: '#070918', night: '#0a1030', deep: '#0b1240', indigo: '#152058', blue: '#22327c', mid: '#33479c', haze: '#4f63ad', violet: '#3b2f6e',
  amber: '#ffb35c', gold: '#ffd38a', amberDeep: '#7a3b17', cyan: '#8fe6ff', cyanWhite: '#d8f7ff', cyanDeep: '#0a6f8c',
  cream: '#f3efe2', paper: '#e9e2cf', muted: '#a49fc4', coat: '#f2b632', type: '#fefcde', day: '#fff1d6',
};
export const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`; };
export const mixHex = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) + (((q >> s) & 255) - ((p >> s) & 255)) * u); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };

// ---------- math, easing ----------
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const v3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
export const E = {
  io: (x) => (x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2),                 // camera: quart in-out
  io2: (x) => x * x * (3 - 2 * x), io3: (x) => x * x * x * (x * (6 * x - 15) + 10), // soft glides
  out: (x) => (x >= 1 ? 1 : (1 - 2 ** (-10 * x)) / (1 - 2 ** -10)),               // landings: expo out
  out5: (x) => 1 - (1 - x) ** 5, out3: (x) => 1 - (1 - x) ** 3, in3: (x) => x ** 3, in5: (x) => x ** 5, lin: (x) => x,
  sine: (x) => .5 - .5 * Math.cos(Math.PI * x),
  back: (x) => { const c = 1.35; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; },
};
export const seg = (t, a, b, e = E.io2) => e(clamp((t - a) / (b - a)));                // 0 → 1 between a and b
export const pulse = (t, a, up, hold, down) => (t < a ? 0 : t < a + up ? E.out3((t - a) / up) : t < a + up + hold ? 1 : 1 - E.io2(clamp((t - a - up - hold) / down)));
export const spring = (t, a, f = 2.2, d = 5.5) => (t < a ? 0 : 1 - Math.exp(-d * (t - a)) * Math.cos(2 * Math.PI * f * (t - a)));   // 0 → 1 with overshoot
export const kf = (t, keys, e = E.io) => { // keys [[t, value | [values]], …], eased between neighbours; a key may carry its own easing as third item
  if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const u = (keys[i][2] || e)((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])), a = keys[i - 1][1], b = keys[i][1]; return Array.isArray(a) ? a.map((v, k) => lerp(v, b[k], u)) : lerp(a, b, u); } return keys[keys.length - 1][1]; };
// a curve through keys that never stops in between (monotone cubic): for camera flights. keys [[t, value | [values]], …]
export const mono = (t, K) => { const n = K.length, A = Array.isArray(K[0][1]), one = (g) => { if (t <= K[0][0]) return g(0); if (t >= K[n - 1][0]) return g(n - 1); let i = 0; while (t > K[i + 1][0]) i++; const h = (k) => K[k + 1][0] - K[k][0], d = (k) => (g(k + 1) - g(k)) / h(k), m = (k) => { if (k === 0) return d(0); if (k === n - 1) return d(n - 2); const a = d(k - 1), b = d(k); if (a * b <= 0) return 0; const w1 = 2 * h(k) + h(k - 1), w2 = h(k) + 2 * h(k - 1); return (w1 + w2) / (w1 / a + w2 / b); }; const H = h(i), u = (t - K[i][0]) / H, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * g(i) + (u3 - 2 * u2 + u) * H * m(i) + (3 * u2 - 2 * u3) * g(i + 1) + (u3 - u2) * H * m(i + 1); }; return A ? K[0][1].map((_, c) => one((k) => K[k][1][c])) : one((k) => K[k][1]); };
export const rnd = (seed) => { let s = (Math.floor(seed * 7919) % 2147483646) + 1; for (let i = 0; i < 3; i++) s = (s * 16807) % 2147483647; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
export const drift = (t, a = 1, ph = 0) => a * (Math.sin(t * .53 + ph) * .6 + Math.sin(t * 1.13 + ph * 1.7) * .3 + Math.sin(t * 2.07 + ph * 2.3) * .1); // never at rest
// a smooth path through points (Catmull-Rom, centripetal feel): u 0..1
export function path3(P, u) { const n = P.length - 1, x = clamp(u) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, p = (k) => P[Math.max(0, Math.min(n, k))], a = p(i - 1), b = p(i), c = p(i + 1), d = p(i + 2); return b.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f)); }

// ---------- timing ----------
export function timing(file) {
  const J = JSON.parse(fs.readFileSync(file, 'utf8')), rows = JSON.parse(fs.readFileSync(new URL('./data/rows.json', import.meta.url), 'utf8')), n = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const R = new Map(); rows.forEach((r, i) => { const nx = rows[i + 1]?.start ?? J.duration, ws = J.words.filter((w) => w.s >= r.start - .02 && w.s < nx - .02); R.set(r.id, { id: r.id, s: r.start, e: ws.length ? ws[ws.length - 1].e : r.start + r.dur, next: nx, ws, text: r.text }); });
  const find = (id, word, k = 1) => { const r = R.get(id); if (!r) throw new Error('no row ' + id); let c = 0; for (const w of r.ws) if (n(w.w).startsWith(n(word)) && ++c === k) return w; throw new Error(`row ${id}: word "${word}" (${k}) not found in "${r.text}"`); };
  return { duration: J.duration, clips: J.clips, rows, row: (id) => R.get(id), w: (id, word, k) => find(id, word, k).s, e: (id, word, k) => find(id, word, k).e };
}

// ---------- type ----------
const SERIF = 'Instrument Serif', SERIFI = 'Instrument Serif Italic', INTER = 'Inter';
// o: { size, font: 'serif' | 'serifi' | 'inter', w (weight), track (em), align, col, a, p (reveal 0..1, line slides up out of its own baseline), glow }
export function type(ctx, str, x, y, o = {}) {
  const size = o.size ?? 40, p = o.p ?? 1, a = o.a ?? 1; if (p <= 0 || a <= 0) return; const fam = o.font === 'serif' ? SERIF : o.font === 'serifi' ? SERIFI : INTER, tr = (o.track ?? (fam === INTER ? .02 : 0)) * size;
  ctx.save(); ctx.font = `${fam === INTER ? o.w ?? 600 : 400} ${size}px "${fam}"`; ctx.letterSpacing = tr + 'px'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = o.align ?? 'left'; const dx = tr * (o.align === 'center' ? .5 : o.align === 'right' ? 1 : 0); // tracking adds a tail after the last letter
  if (p < 1) { ctx.beginPath(); ctx.rect(-4000, y - size * 1.02, 9000, size * 1.32); ctx.clip(); }
  ctx.globalAlpha *= a * Math.min(1, p * 3); ctx.fillStyle = o.col ?? C.cream; const yy = y + (1 - p) * size * 1.15; if (o.glow) { ctx.save(); ctx.shadowColor = o.glow; ctx.shadowBlur = size * .4; ctx.fillText(str, x + dx, yy); ctx.restore(); } ctx.fillText(str, x + dx, yy); ctx.restore();
}
const MW = new Map(); // widths are cached (measureText leaks in the napi canvas)
export function width(ctx, str, o = {}) { const size = o.size ?? 40, fam = o.font === 'serif' ? SERIF : o.font === 'serifi' ? SERIFI : INTER, key = fam + (o.w ?? 600) + str; let w = MW.get(key); if (w == null) { ctx.save(); ctx.font = `${fam === INTER ? o.w ?? 600 : 400} 100px "${fam}"`; ctx.letterSpacing = '0px'; w = ctx.measureText(str).width; ctx.restore(); MW.set(key, w); } return w * size / 100 + (o.track ?? (fam === INTER ? .02 : 0)) * size * (str.length - 1); }
// digits that roll in like a counter wheel and land one after another: str of digits, t0 = start, land = seconds until the last one sits
export function rollNumber(ctx, str, x, y, t, t0, land, o = {}) {
  const size = o.size ?? 300, w = size * (o.adv ?? .45), a = (o.a ?? 1) * clamp((t - t0) / .12); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x - size * .1, y - size * .80, w * str.length + size * .3, size * .98); ctx.clip(); ctx.font = `400 ${size}px "${SERIF}"`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = o.col ?? C.type;
  // fast digits get their own shutter (1/60 s): 40 thin pictures instead of a few ghosts
  [...str].forEach((ch, i) => { const d = land * (.62 + .38 * (i + 1) / str.length), pos = (q) => ((o.turns ?? 1) * 10 + +ch) * E.out5(clamp((q - t0 - i * .05) / d)), sp = Math.abs(pos(t + 1 / 120) - pos(t - 1 / 120)), n = sp > .02 ? Math.min(40, 6 + Math.ceil(sp * 60)) : 1, base0 = ctx.globalAlpha; ctx.save(); if (n > 1) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = base0 / n; ctx.fillStyle = mixHex(o.col ?? C.type, '#ffdf90', .4); }
    for (let j = 0; j < n; j++) { const v = pos(n > 1 ? t + ((j + .5) / n - .5) / 60 : t), base = Math.floor(v), f = v - base; for (const k of [0, 1]) ctx.fillText(String((base + k) % 10), x + w * (i + .5), y + (k - f) * size * .92); } ctx.restore(); }); ctx.restore();
}

// ---------- print finish ----------
const OUT = new Map();
export function finish(ctx, t, o = {}) { // o: { vig, vr, grain, floor, mott, vx, vy }
  const cv = ctx.canvas, w = cv.width, h = cv.height, key = w + 'x' + h; let id = OUT.get(key); if (!id) { id = new ImageData(w, h); OUT.set(key, id); } S.setNoise(t, 15);
  const u = new Uint8ClampedArray(memory.BUF, memory.COL, w * h * 4); u.set(cv.data()); memory.wasm.finish(w, h, o.grain ?? 3.2, o.floor ?? .9, o.vig ?? .34, o.vr ?? .34, o.mott ?? .012, o.vx ?? .5, o.vy ?? .46); id.data.set(u); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.putImageData(id, 0, 0); ctx.restore(); // (napi: putImageData follows the transform)
}

// ---------- film ----------
export class Film {
  constructor(shots, duration, { scale = 1, dark } = {}) { this.list = shots.sort((a, b) => a.a - b.a); this.duration = duration; this.scale = scale; this.dark = dark; this.h = {}; for (const s of this.list) s.h ??= this.hooks(); }
  hooks() { const h = { overs: [], fin: {}, over(fn, o) { h.overs.push(o?.blur ? Object.assign(fn, { blur: true }) : fn); }, finish(o) { Object.assign(h.fin, o); }, reset() { h.overs.length = 0; h.fin = {}; } }; return h; }
  canvas() { const w = Math.round(W * this.scale), h = Math.round(H * this.scale); if (!this.cv || this.cv.width !== w) { this.cv = createCanvas(w, h); this.ctx = this.cv.getContext('2d'); } return this.ctx; }
  at(t) { return this.list.find((s) => t >= s.a - 1e-6 && t < s.b - 1e-6); }
  // motion blur: this.blur (Map frame number -> number of exposures, written by tools/blur.py) averages n pictures inside half a frame (180 degree shutter)
  frame(t) {
    const x = this.canvas(), k = this.scale, s = this.at(t), n = s ? this.blur?.get(Math.round(t * FPS)) ?? 1 : 1, clear = () => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.fillStyle = C.ink; x.fillRect(0, 0, this.cv.width, this.cv.height); x.setTransform(k, 0, 0, k, 0, 0); }; clear();
    if (!s) return this.cv; const h = s.h, over = (which) => { for (const fn of h.overs) { if (which !== undefined && !!fn.blur !== which) continue; x.save(); fn(x); x.restore(); } };   // text lies over grain and vignette, in calm and in blurred frames alike; over(fn, { blur: true }) = text on something that moves fast
    if (n <= 1) { h.reset(); x.save(); s.draw(x, t, h); x.restore(); finish(x, t, h.fin); over(); return this.cv; }
    const N = this.cv.width * this.cv.height * 4, A = this.acc?.length === N ? this.acc.fill(0) : (this.acc = new Uint16Array(N));
    const mid = n >> 1; for (let q = 0; q < n; q++) { const i = q === n - 1 ? mid : q < mid ? q : q + 1, ti = Math.min(s.b - 1e-4, Math.max(s.a, t + ((i + .5) / n - .5) * .5 / FPS)); if (q) clear(); h.reset(); x.save(); s.draw(x, ti, h); x.restore(); x.setTransform(k, 0, 0, k, 0, 0); over(true); const d = this.cv.data(); for (let j = 0; j < N; j++) A[j] += d[j]; }
    const id = this.im?.width === this.cv.width ? this.im : (this.im = new ImageData(this.cv.width, this.cv.height)), o = id.data, r = n >> 1; for (let j = 0; j < N; j++) o[j] = ((A[j] + r) / n) | 0; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.putImageData(id, 0, 0); x.setTransform(k, 0, 0, k, 0, 0); finish(x, t, h.fin); over(false); return this.cv;   // the middle exposure comes last: its text goes on top, sharp
  }
}
