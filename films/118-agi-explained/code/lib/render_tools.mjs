// Channel render tools (no pictures in here): the print finish (vignette + grain) and four generic camera carriers between two live shots.
import { W, H, rgba, clamp, sm, prng } from '../engine.mjs';
export const NIGHT = '#080b27';
export const PRINT = { grain: 12, floor: 3, vig: .5 };
export const lerp = (a, b, u) => a + (b - a) * u;
export const span = (t, a, b) => clamp((t - a) / (b - a));
export const smooth = (u) => sm(clamp(u));
export const quartIO = (x) => (x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2);
const P = { night0: NIGHT, halo0: '#ead295', core1: '#fef4bf' };
const stops = (g, s) => { for (const [o, c] of s) g.addColorStop(o, c); return g; };
export const lin = (ctx, x0, y0, x1, y1, s) => stops(ctx.createLinearGradient(x0, y0, x1, y1), s);
export const rad = (ctx, x, y, r, s) => stops(ctx.createRadialGradient(x, y, 0, x, y, r), s);

// ---------- finish ----------
let GRAIN = null;
export function prepareEditorial() {
  if (GRAIN) return;
  GRAIN = [];
  for (let k = 0; k < 3; k++) {
    const r = prng(97 + k * 31), cw = W >> 1, ch = H >> 1, coarse = new Float32Array(cw * ch);
    for (let i = 0; i < coarse.length; i++) coarse[i] = r() + r() - 1;
    const g = new Int8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g[y * W + x] = Math.round(clamp(.72 * coarse[(y >> 1) * cw + (x >> 1)] + .28 * (r() + r() - 1), -1, 1) * 127);
    GRAIN.push(g);
  }
}
// o.grain: amplitude (0..255 units) in the mid tones, o.floor: amplitude in the darks, o.vig: vignette strength
export function finish(ctx, t, o = {}) {
  prepareEditorial();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const v = o.vig ?? .55;
  if (v > 0) { ctx.fillStyle = rad(ctx, W / 2, H * .52, W * .72, [[.45, rgba(P.night0, 0)], [1, rgba(P.night0, v)]]); ctx.fillRect(0, 0, W, H); }
  ctx.restore();
  const id = ctx.getImageData(0, 0, W, H), d = id.data, N = GRAIN[Math.floor(t * (o.grainHz ?? 10) + 1e-6) % GRAIN.length];   // Film 13: 10 Hz = every 3rd frame (even cadence, calmer than 12 Hz)
  const amp = o.grain ?? 30, fl = o.floor ?? 7;
  for (let p = 0, i = 0; p < N.length; p++, i += 4) {
    const l = Math.max(d[i], d[i + 1], d[i + 2]) / 255, n = N[p] / 127 * (fl + amp * 4 * l * (1 - l));
    d[i] += n; d[i + 1] += n; d[i + 2] += n * .92;
  }
  ctx.putImageData(id, 0, 0);
}


// ---------- carriers ----------
// All take drawA / drawB = (ctx) => draws the full 1920×1080 shot; they wrap them in ctx.transform, so shots must never setTransform.
const inFrame = (ctx, m, fn) => { ctx.save(); ctx.transform(m.k, 0, 0, m.k, m.e, m.f); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); fn(ctx); ctx.restore(); };
// o.ease (portal / pull): easing of the move, default quartIO; sineIO halves the peak speed (a long push without a lurch, Film 81).
// portal: the camera pushes INTO the rect win = [x, y, w, h] of A (a screen, a document line, a plate); B lives inside it.
export function portal(ctx, u, win, drawA, drawB, o = {}) {
  const e = (o.ease || quartIO)(clamp(u)), cx = win[0] + win[2] / 2, cy = win[1] + win[3] / 2, zEnd = Math.max(W / win[2], H / win[3]) * 1.02, z = Math.pow(zEnd, e);
  const ox = lerp(cx, W / 2, e), oy = lerp(cy, H / 2, e), mA = { k: z, e: ox - cx * z, f: oy - cy * z };
  ctx.save(); ctx.transform(mA.k, 0, 0, mA.k, mA.e, mA.f); drawA(ctx); ctx.restore();
  const kB = lerp(Math.max(win[2] / W, win[3] / H) * z, 1, smooth(span(e, .6, 1)));
  ctx.save(); ctx.beginPath(); ctx.roundRect(mA.e + win[0] * z, mA.f + win[1] * z, win[2] * z, win[3] * z, (o.radius ?? 0) * z * (1 - e)); ctx.clip(); ctx.globalAlpha = smooth(span(u, o.fadeFrom ?? 0, o.fadeTo ?? .35));
  inFrame(ctx, { k: kB, e: ox - W / 2 * kB, f: oy - H / 2 * kB }, drawB); ctx.restore();
}
// pull: the reverse. The camera pulls BACK: all of A shrinks into the rect win of B (A was "inside" that object of B).
export function pull(ctx, u, win, drawA, drawB, o = {}) {
  const e = (o.ease || quartIO)(clamp(u)), cx = win[0] + win[2] / 2, cy = win[1] + win[3] / 2, z0 = Math.max(W / win[2], H / win[3]), z = Math.pow(z0, 1 - e);
  const ox = lerp(W / 2, cx, e), oy = lerp(H / 2, cy, e), mB = { k: z, e: ox - cx * z, f: oy - cy * z };
  ctx.save(); ctx.transform(mB.k, 0, 0, mB.k, mB.e, mB.f); drawB(ctx); ctx.restore();
  const kA = Math.min(win[2] / W, win[3] / H) * z;   // contain: kA = 1 at u = 0 for any window shape (Film 81 fix; max() jumped to 3× on tall windows)
  ctx.save(); ctx.globalAlpha = 1 - smooth(span(u, o.fadeFrom ?? .55, o.fadeTo ?? .95)); ctx.beginPath(); ctx.roundRect(ox - W / 2 * kA, oy - H / 2 * kA, W * kA, H * kA, (o.radius ?? 0) * e); ctx.clip();
  inFrame(ctx, { k: kA, e: ox - W / 2 * kA, f: oy - H / 2 * kA }, drawA); ctx.restore();
}
// iris: B opens inside a growing circle that starts as a ROUND object of A at (cx, cy, r0) (a keyhole, a dial, the machine disc, the globe)
export function iris(ctx, u, [cx, cy, r0], drawA, drawB, o = {}) {
  const e = quartIO(clamp(u)), R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02, r = Math.exp(lerp(Math.log(Math.max(4, r0)), Math.log(R), e));
  const zA = 1 + e * (o.pushA ?? .6); ctx.save(); ctx.transform(zA, 0, 0, zA, cx - cx * zA, cy - cy * zA); drawA(ctx); ctx.restore();
  const k = Math.exp(lerp(Math.log(clamp(r0 * 2.2 / H, .05, 1)), 0, e)), bx = lerp(cx, W / 2, e), by = lerp(cy, H / 2, e);
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); ctx.fillStyle = P.night0; ctx.fillRect(0, 0, W, H); inFrame(ctx, { k, e: bx - W / 2 * k, f: by - H / 2 * k }, drawB); ctx.restore();
  if (o.rim !== false && e < .98) { ctx.save(); ctx.strokeStyle = rgba(o.rim || '#fff2c4', .9 * (1 - e)); ctx.lineWidth = 4; ctx.shadowColor = rgba('#f2b632', .9); ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
}
// slide: a plate / paper of A (drawn by o.plate(ctx, u)) sweeps across the frame and wipes B in behind its trailing edge (dir -1 = right→left)
export function slide(ctx, u, drawA, drawB, o = {}) {
  const dir = o.dir ?? -1, e = quartIO(clamp(u)), x = dir < 0 ? lerp(W + 40, -40, e) : lerp(-40, W + 40, e);
  drawA(ctx); ctx.save(); ctx.beginPath(); if (dir < 0) ctx.rect(x, 0, W - x, H); else ctx.rect(0, 0, x, H); ctx.clip(); drawB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, x - 60, 0, x + 60, 0, [[0, rgba(P.halo0, 0)], [.5, rgba(P.core1, .35 * Math.sin(Math.PI * u))], [1, rgba(P.halo0, 0)]]); ctx.fillRect(x - 60, 0, 120, H); ctx.restore();
}
