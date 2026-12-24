// Film 116 engine: Canvas 2D (@napi-rs/canvas) core. Generic only (fonts, palette, maths, light, text, shapes, film runner); the pictures
// live in lib/kit.mjs (drawn for this film) and scenes/*.mjs. Everything is a pure function of the film time t (seconds). No Math.random.
import fs from 'node:fs';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';

export const W = 1920, H = 1080, SAFE = 860;   // nothing readable below y 860 (burned subtitles)
const FONTS = [process.env.F116FONTS, new URL('../../../stil/tests/shared/fonts/', import.meta.url).pathname, '/home/user/scenario/stil/tests/shared/fonts/']
  .find((d) => d && fs.existsSync(d + 'InstrumentSerif.woff2'));
GlobalFonts.registerFromPath(FONTS + 'InstrumentSerif.woff2', 'Instrument Serif');
GlobalFonts.registerFromPath(FONTS + 'InstrumentSerif-400-italic.woff2', 'Instrument Serif Italic');
for (const w of [400, 500, 600]) GlobalFonts.registerFromPath(FONTS + `Inter-${w}-normal.woff2`, 'Inter');

// ---------- palette (scenario-motion colour code) ----------
export const C = {
  night: '#080b27', ink: '#070918', indigo: '#0b0f2a', indigo2: '#141a4a', violet: '#3b2f6e', wall: '#121741', wall2: '#1b1a4f',
  amber: '#ffb35c', amberLt: '#ffd8a3', amberDk: '#c8742c', amberDeep: '#7a3b17', gold: '#ead295', goldCore: '#fef4bf',
  cyan: '#8fe6ff', cyanWhite: '#d8f7ff', cyanDeep: '#0a6f8c', cyanDim: '#3c8fae',
  cream: '#f3efe2', creamDk: '#cbbf9f', creamSh: '#a8987a', muted: '#a49fc4', mutedDk: '#6b6699',
  coat: '#f2b632', coatSh: '#b77d16', coatLt: '#ffd36a', sil: '#2c2a5e', silLt: '#3d3a78', silDk: '#1d1b45',
  robo: '#ece2c8', roboSh: '#bcab86', roboDk: '#8d7d5e', apron: '#d9b067', apronSh: '#a77f3c', joint: '#25224a',
};
export const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
export const mixHex = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), m = (s) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u); return '#' + ((1 << 24) + (m(16) << 16) + (m(8) << 8) + m(0)).toString(16).slice(1); };

// ---------- maths ----------
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lin = (a, b, t) => clamp((t - a) / (b - a));
export const mix = (a, b, x) => a + (b - a) * x;
export const sm = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const eio = (x) => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const qio = (x) => { x = clamp(x); return x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2; };
export const eout = (x) => 1 - Math.pow(1 - clamp(x), 3);
export const xout = (x) => { x = clamp(x); return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x); };   // expo-out landing
export const ein = (x) => clamp(x) ** 3;
export const sine = (x) => -(Math.cos(Math.PI * clamp(x)) - 1) / 2;
export const back = (x, c = 1.7) => { x = clamp(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const spring = (x, k = 7, d = 4.5) => { x = Math.max(0, x); return 1 - Math.exp(-d * x) * Math.cos(k * x); };   // x in seconds-ish
export function prng(seed) { let s = Math.floor(seed) % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
export const drift = (t, a = 1, ph = 0) => a * (Math.sin(t * 0.37 + ph) * 0.6 + Math.sin(t * 0.91 + ph * 1.7) * 0.3 + Math.sin(t * 1.73 + ph * 2.3) * 0.1);
// u in/out envelope: 0 before a, ramps up over ri, holds, ramps down over ro before b
export const env = (t, a, b, ri = .5, ro = .5) => sm(lin(a, a + ri, t)) * (1 - sm(lin(b - ro, b, t)));
export const pr = (t, a, d = .6, ease = eout) => ease(lin(a, a + d, t));   // progress of a move that starts at a and lasts d
// v2 (critic): an in-shot camera move first planned as pr(t, a, d, eio) re-timed as a slow sine glide of D s around the SAME midpoint
// (the 1-s eio pans of 1900 px peaked at ~190 px/frame = whip pans, forbidden by scenario-motion §5; D = 2 s gives ~50 px/frame)
export const glide = (t, a, d = 1, D = Math.max(1.8, d * 1.6)) => pr(t, a + d / 2 - D / 2, D, sine);
export const ease = { sm, eio, qio, eout, xout, ein, sine, back };

// ---------- canvas, images ----------
export function canvas(w = W, h = H) { const c = createCanvas(w, h); return [c, c.getContext('2d')]; }
const IMG = new Map();
export async function img(file) { if (!IMG.has(file)) IMG.set(file, await loadImage(fs.readFileSync(file))); return IMG.get(file); }

// ---------- light ----------
export function glow(ctx, cx, cy, r, a, hex = C.cyan, core = C.cyanWhite) {
  if (r <= 0 || a <= 0) return;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, rgba(core, a)); g.addColorStop(.22, rgba(hex, .55 * a)); g.addColorStop(1, rgba(hex, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
}
export function addGlow(ctx, cx, cy, r, a, hex = C.cyan, core = C.cyanWhite) {
  const op = ctx.globalCompositeOperation; ctx.globalCompositeOperation = 'lighter'; glow(ctx, cx, cy, r, a, hex, core); ctx.globalCompositeOperation = op;
}
// soft elliptical pool of light (lamp on a surface)
export function pool(ctx, cx, cy, rx, ry, a, hex = C.amber) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1, ry / rx); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, rgba(hex, .5 * a)); g.addColorStop(.5, rgba(hex, .18 * a)); g.addColorStop(1, rgba(hex, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore();
}
// glowing polyline up to fraction u
export function glowLine(ctx, pts, u = 1, { color = C.cyan, width = 4, glowW = 18, alpha = 1, head = true, dash = null } = {}) {
  if (u <= 0 || pts.length < 2 || alpha <= 0) return;
  const tot = []; let L = 0; for (let i = 1; i < pts.length; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); tot.push(L); }
  const want = L * clamp(u); const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) { if (tot[i - 1] <= want) out.push(pts[i]); else { const l0 = i > 1 ? tot[i - 2] : 0, f = (want - l0) / Math.max(1e-6, tot[i - 1] - l0); out.push([mix(pts[i - 1][0], pts[i][0], f), mix(pts[i - 1][1], pts[i][1], f)]); break; } }
  const path = () => { ctx.beginPath(); ctx.moveTo(out[0][0], out[0][1]); for (let i = 1; i < out.length; i++) ctx.lineTo(out[i][0], out[i][1]); };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = rgba(color, .16 * alpha); ctx.lineWidth = glowW; path(); ctx.stroke();
  ctx.strokeStyle = rgba(color, .32 * alpha); ctx.lineWidth = glowW * .42; path(); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over';
  ctx.strokeStyle = rgba(color === C.cyan ? C.cyanWhite : color === C.amber ? C.amberLt : color, alpha); ctx.lineWidth = width; path(); ctx.stroke();
  ctx.restore();
  if (head) { const p = out[out.length - 1]; addGlow(ctx, p[0], p[1], glowW * 2, .8 * alpha, color, color === C.cyan ? C.cyanWhite : '#fff3dd'); }
  return out[out.length - 1];
}

// ---------- text ----------
export function font(ctx, size, f = 'Inter', weight = 500) { ctx.font = `${f.startsWith('Instrument') ? '' : weight + ' '}${size}px "${f}"`; }
export function text(ctx, s, x, y, { size = 40, font: f = 'Inter', weight = 500, color = C.cream, align = 'left', alpha = 1, spacing = 0, base = 'alphabetic', glowA = 0 } = {}) {
  if (alpha <= 0 || !s) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base;
  font(ctx, size, f, weight); try { ctx.letterSpacing = (spacing || 0) + 'px'; } catch { }
  if (glowA > 0) { ctx.shadowColor = rgba(color === C.cream ? '#fff2c4' : color, glowA); ctx.shadowBlur = size * .35; }
  ctx.fillText(s, x, y); ctx.restore();
}
export function measure(ctx, s, size, f = 'Inter', weight = 500, spacing = 0) { ctx.save(); font(ctx, size, f, weight); try { ctx.letterSpacing = spacing + 'px'; } catch { } const w = ctx.measureText(s).width; ctx.restore(); return w; }
// small caps label (Inter 600, spaced) that slides up into place
export function cap(ctx, s, x, y, a = 1, { size = 28, color = C.cream, align = 'left', spacing } = {}) {
  if (a <= 0) return; text(ctx, s, x, y + (1 - a) * 14, { size, weight: 600, color, align, alpha: a, spacing: spacing ?? Math.round(size * .3) });
}
// big serif number/title
export function serif(ctx, s, x, y, a = 1, { size = 96, color = C.cream, align = 'left', glowA = .25, italic = false } = {}) {
  if (a <= 0) return; text(ctx, s, x, y + (1 - a) * 18, { size, font: italic ? 'Instrument Serif Italic' : 'Instrument Serif', color, align, alpha: a, glowA });
}

// ---------- shapes ----------
export function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2))); }
export function poly(ctx, pts, close = true) { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (close) ctx.closePath(); }
export function circle(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2); }
export function fillC(ctx, x, y, r, col) { circle(ctx, x, y, r); ctx.fillStyle = col; ctx.fill(); }
// capsule from (x1,y1) to (x2,y2) with radius r (limbs, fingers)
export function capsule(ctx, x1, y1, x2, y2, r) {
  const a = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.arc(x1, y1, r, a + Math.PI / 2, a - Math.PI / 2); ctx.arc(x2, y2, r, a - Math.PI / 2, a + Math.PI / 2); ctx.closePath();
}
export function line(ctx, x1, y1, x2, y2, col, w = 2, a = 1, dash = null) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
}
// hand-cut edge: jitter points along a polygon (static per seed)
export function rough(pts, amp = 2.5, seed = 1, step = 16) {
  const r = prng(seed * 977 + 13), out = [];
  for (let i = 0; i < pts.length; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / step));
    for (let k = 0; k < n; k++) { const u = k / n; out.push([mix(x0, x1, u) + (r() - .5) * amp, mix(y0, y1, u) + (r() - .5) * amp]); }
  }
  return out;
}
export const roughRect = (x, y, w, h, amp = 2.5, seed = 1) => rough([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], amp, seed);
// with(ctx, fn): save/restore wrapper; alpha multiplies (never absolute, REGELN §13.15)
export function withA(ctx, a, fn) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
export function at(ctx, x, y, s, rot, fn) { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (s !== 1) ctx.scale(s, s); fn(); ctx.restore(); }

// ---------- film runner ----------
// one master shot list; float(t) = camera breath over the composited picture (never two identical frames); finish = vignette + grain
export class Film {
  constructor(draw, duration, { finish = null, float = null } = {}) {
    this.draw = draw; this.duration = duration; this.finish = finish; this.float = float;
    [this.F, this.fx] = canvas(); [this.G, this.gx] = canvas();
  }
  frame(t) {
    const gx = this.gx; gx.save(); gx.setTransform(1, 0, 0, 1, 0, 0); gx.globalAlpha = 1; gx.globalCompositeOperation = 'source-over'; gx.fillStyle = C.night; gx.fillRect(0, 0, W, H);
    this.draw(gx, t); gx.restore();
    const fx = this.fx, f = this.float ? this.float(t) : { x: 0, y: 0, z: 1, r: 0 };
    fx.save(); fx.setTransform(1, 0, 0, 1, 0, 0); fx.globalAlpha = 1; fx.globalCompositeOperation = 'source-over'; fx.fillStyle = C.night; fx.fillRect(0, 0, W, H);
    fx.translate(W / 2 + f.x, H / 2 + f.y); fx.rotate(f.r || 0); fx.scale(f.z, f.z); fx.drawImage(this.G, -W / 2, -H / 2); fx.restore();
    if (this.finish) this.finish(fx, t);
    return this.F;
  }
}
