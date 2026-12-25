// engine.mjs · film 113 · the small runtime under every picture: numbers, canvases, fonts, and the finish (vignette + grain) over the finished frame.
// Drawing lives in lib/kit.mjs, the timeline in film.mjs. Everything is a pure function of t: no Math.random, no Date.
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

export const W = 1920, H = 1080, FPS = 30;
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lin = (a, b, v) => (a === b ? (v >= b ? 1 : 0) : clamp((v - a) / (b - a)));          // 0..1 between two times or values
export const mix = (a, b, u) => a + (b - a) * u;
export const rgba = (hex, a = 1) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
// A canvas that is painted again for every frame keeps a copy of each picture ever read from it (8 MB for a full frame) until reset().
// So clearRect over the whole canvas resets it and puts the drawing state back; the number of open save()s stays the same.
const STATE = ['globalAlpha', 'globalCompositeOperation', 'filter', 'fillStyle', 'strokeStyle', 'lineWidth', 'lineCap', 'lineJoin', 'imageSmoothingEnabled', 'imageSmoothingQuality'];
export const canvas = (w = W, h = H) => {
  const c = createCanvas(Math.max(1, Math.round(w)), Math.max(1, Math.round(h))), x = c.getContext('2d'), save = x.save.bind(x), restore = x.restore.bind(x), clear = x.clearRect.bind(x); let open = 0;
  x.save = () => { open++; save(); }; x.restore = () => { if (open) open--; restore(); };
  x.clearRect = (a, b, p, q) => {
    const m = x.getTransform(); if (m.b || m.c || m.a * a + m.e > 0 || m.d * b + m.f > 0 || m.a * (a + p) + m.e < c.width || m.d * (b + q) + m.f < c.height) return clear(a, b, p, q);
    const was = STATE.map((k) => x[k]); x.reset(); for (let i = 0; i < open; i++) save(); STATE.forEach((k, i) => { x[k] = was[i]; }); x.setTransform(m);
  };
  return [c, x];
};
export const prng = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };

// ---------- fonts ----------
const FONTS = process.env.FONTS || fileURLToPath(new URL('../../../stil/tests/shared/fonts/', import.meta.url));
for (const [file, name] of [['InstrumentSerif.woff2', 'Instrument Serif'], ['InstrumentSerif-400-italic.woff2', 'Instrument Serif Italic'], ['Inter-400-normal.woff2', 'Inter'], ['Inter-500-normal.woff2', 'Inter'], ['Inter-600-normal.woff2', 'Inter']]) {
  if (!fs.existsSync(FONTS + file) || !GlobalFonts.registerFromPath(FONTS + file, name)) throw new Error('font missing: ' + FONTS + file);
}

// a canvas that is painted once and then only drawn: without this call every drawImage of it copies its pixels and memory grows until the render dies
export const freeze = (c) => { c.encodeSync('jpeg', 1); return c; };

// ---------- finish: one vignette and one film grain over the whole picture, the grain jumps to a new place 24 times a second ----------
const G = 540;
const GRAIN = (() => { const [c, x] = canvas(G, G), r = prng(113), im = x.createImageData(G, G), d = im.data; for (let i = 0; i < d.length; i += 4) { const v = 128 + (r() + r() + r() - 1.5) * 118; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } x.putImageData(im, 0, 0); return freeze(c); })();
const VIGNETTE = (() => { const [c, x] = canvas(W, H), g = x.createRadialGradient(W / 2, H * .48, H * .42, W / 2, H * .48, H * 1.12); g.addColorStop(0, 'rgba(6,8,26,0)'); g.addColorStop(.55, 'rgba(6,8,26,.22)'); g.addColorStop(1, 'rgba(6,8,26,1)'); x.fillStyle = g; x.fillRect(0, 0, W, H); return freeze(c); })();
export function finish(ctx, t, { vignette = .34, grain = .075 } = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (vignette > 0) { ctx.globalAlpha = vignette; ctx.drawImage(VIGNETTE, 0, 0); }
  if (grain > 0) { const f = Math.floor(t * 24 + 1e-6), ox = (f * 211) % G, oy = (f * 367) % G; ctx.globalAlpha = grain; ctx.globalCompositeOperation = 'overlay'; for (let x = -ox; x < W; x += G) for (let y = -oy; y < H; y += G) ctx.drawImage(GRAIN, x, y); }
  ctx.restore();
}
