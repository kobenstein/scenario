// Channel render tools (from film 118, generic, no pictures): the print finish (vignette + grain) and four camera carriers between two live shots.
import { W, H, rgba, clamp, sm, prng } from '../engine.mjs';
export const NIGHT = '#080b27';
// v2 (critic): grain re-cut for the encoder. v1 switched one of 3 fields at 10 Hz: 2 of 3 frames were identical up to the camera breath, so
// 24 % of all frames read near-static (calm.py) and x264 at 3.2 Mbit/s kept only ~35 % of the grain amplitude. Now the 3 fields cycle every
// frame (30 Hz): no two neighbouring frames are alike, and frame n reuses n-3's field, which x264 (3 refs) predicts almost for free, so
// ~60 % of the grain survives at a LOWER bitrate. Peak amplitude floor 4 + grain 11 = 15/255 at l = .5, the §1 limit (overlay alpha <= .06).
// warm (extra grain share in warm mid-tones) stays 0: the test value .5 pushed the peak to 22/255 on the amber apron and shadow sides.
// dance stays 1 (fields fully independent): tests at master settings with a partly static field (dance .4–.9) made x264 skip the small
// frame-to-frame change: 23–100 % near-static frames in holds and in the dark end card; only dance 1 keeps every frame alive (0–2 %).
export const PRINT = { grain: 11, floor: 4, vig: .5, warm: 0, dance: 1 };
export const lerp = (a, b, u) => a + (b - a) * u;
export const span = (t, a, b) => clamp((t - a) / (b - a));
export const smooth = (u) => sm(clamp(u));
export const quartIO = (x) => (x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2);
export const sineIO = (x) => .5 - .5 * Math.cos(Math.PI * clamp(x));   // v2: default carrier ease (peak speed 1.57x the mean instead of 4x)
const P = { night0: NIGHT, halo0: '#ead295', core1: '#fef4bf' };
const stops = (g, s) => { for (const [o, c] of s) g.addColorStop(o, c); return g; };
export const linG = (ctx, x0, y0, x1, y1, s) => stops(ctx.createLinearGradient(x0, y0, x1, y1), s);
export const radG = (ctx, x, y, r, s) => stops(ctx.createRadialGradient(x, y, 0, x, y, r), s);

// ---------- finish ----------
// grain fields: field(seed) = 2x2-px coarse noise (72 %) + 1-px fine noise (28 %), in [-1, 1]. v2: a frame's field = a·STATIC + b·FIELD_k
// with b = o.dance (share that changes from frame to frame) and a = sqrt(1 - b²), so the texture keeps its strength while only part of it
// dances: like a print (paper/riso texture stays put) with a living grain on top. dance 1 = v1 (fields fully independent).
const GR = new Map();
function field(seed) {
  const r = prng(seed), cw = W >> 1, ch = H >> 1, coarse = new Float32Array(cw * ch), f = new Float32Array(W * H);
  for (let i = 0; i < coarse.length; i++) coarse[i] = r() + r() - 1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) f[y * W + x] = .72 * coarse[(y >> 1) * cw + (x >> 1)] + .28 * (r() + r() - 1);
  return f;
}
export function prepareEditorial(nf = 3, dance = 1) {
  const key = nf + ':' + dance; if (GR.has(key)) return GR.get(key);
  const st = dance < 1 ? field(7) : null, a = Math.sqrt(Math.max(0, 1 - dance * dance)), out = [];
  for (let k = 0; k < nf; k++) {
    const f = field(97 + k * 31), g = new Int8Array(W * H);
    for (let i = 0; i < g.length; i++) g[i] = Math.round(clamp(st ? a * st[i] + dance * f[i] : f[i], -1, 1) * 127);
    out.push(g);
  }
  GR.set(key, out); return out;
}
// o.grain: amplitude (0..255 units) in the mid tones, o.floor: amplitude in the darks, o.vig: vignette strength, o.warm: extra grain share in
// warm mid-tones, o.hz / o.fields: field cadence (v2 default 30 Hz over 3 fields = a new field every frame)
export function finish(ctx, t, o = {}) {
  const nf = o.fields ?? 3, hz = o.hz ?? 30, GRAIN = prepareEditorial(nf, o.dance ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const v = o.vig ?? .55;
  if (v > 0) { ctx.fillStyle = radG(ctx, W / 2, H * .52, W * .72, [[.45, rgba(P.night0, 0)], [1, rgba(P.night0, v)]]); ctx.fillRect(0, 0, W, H); }
  ctx.restore();
  const id = ctx.getImageData(0, 0, W, H), d = id.data, N = GRAIN[Math.floor(t * hz + 1e-6) % nf];
  const amp = o.grain ?? 30, fl = o.floor ?? 7, wm = o.warm ?? 0, wk = wm / 150;
  for (let p = 0, i = 0; p < N.length; p++, i += 4) {
    const r = d[i], b = d[i + 2], mx = r > d[i + 1] ? (r > b ? r : b) : (d[i + 1] > b ? d[i + 1] : b), l = mx / 255;
    let w = (r - b) * wk; w = w < 0 ? 0 : w > wm ? wm : w;
    const n = N[p] / 127 * (fl + amp * 4 * l * (1 - l) * (1 + w));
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
  const e = (o.ease || quartIO)(clamp(u)), R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02, r = Math.exp(lerp(Math.log(Math.max(4, r0)), Math.log(R), e));
  const zA = 1 + e * (o.pushA ?? .6); ctx.save(); ctx.transform(zA, 0, 0, zA, cx - cx * zA, cy - cy * zA); drawA(ctx); ctx.restore();
  const k = Math.exp(lerp(Math.log(clamp(r0 * 2.2 / H, .05, 1)), 0, e)), bx = lerp(cx, W / 2, e), by = lerp(cy, H / 2, e);
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); ctx.fillStyle = P.night0; ctx.fillRect(0, 0, W, H); inFrame(ctx, { k, e: bx - W / 2 * k, f: by - H / 2 * k }, drawB); ctx.restore();
  if (o.rim !== false && e < .98) { ctx.save(); ctx.strokeStyle = rgba(o.rim || '#fff2c4', .9 * (1 - e)); ctx.lineWidth = 4; ctx.shadowColor = rgba('#f2b632', .9); ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
}
// slide: a plate / paper of A (drawn by o.plate(ctx, u)) sweeps across the frame and wipes B in behind its trailing edge (dir -1 = right→left)
export function slide(ctx, u, drawA, drawB, o = {}) {
  const dir = o.dir ?? -1, e = (o.ease || quartIO)(clamp(u)), x = dir < 0 ? lerp(W + 40, -40, e) : lerp(-40, W + 40, e);
  drawA(ctx); ctx.save(); ctx.beginPath(); if (dir < 0) ctx.rect(x, 0, W - x, H); else ctx.rect(0, 0, x, H); ctx.clip(); drawB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = linG(ctx, x - 60, 0, x + 60, 0, [[0, rgba(P.halo0, 0)], [.5, rgba(P.core1, .35 * Math.sin(Math.PI * u))], [1, rgba(P.halo0, 0)]]); ctx.fillRect(x - 60, 0, 120, H); ctx.restore();
}
// seam: a horizontal element of A (counter edge, floor line, time strip at screen y = yA) splits open like a seam; B opens behind it and its
// own matching line sits at yB when the band is fully open. The two glowing edges are the element of A carried outward.
export function seam(ctx, u, yA, yB, drawA, drawB, o = {}) {
  const e = (o.ease || quartIO)(clamp(u)), y = lerp(yA, yB, e), h = lerp(0, 2 * H + 80, e), top = y - h * Math.max(.05, Math.min(.95, y / H)), bot = top + h;
  drawA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, top, W, h); ctx.clip(); drawB(ctx); ctx.restore();
  const a = Math.sin(Math.PI * clamp(u)) * (o.alpha ?? .9), col = o.col || P.core1;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const yy of [top, bot]) { ctx.fillStyle = linG(ctx, 0, yy - 40, 0, yy + 40, [[0, rgba(P.halo0, 0)], [.5, rgba(col, .45 * a)], [1, rgba(P.halo0, 0)]]); ctx.fillRect(0, yy - 40, W, 80); ctx.fillStyle = rgba(col, .8 * a); ctx.fillRect(0, yy - 1.5, W, 3); }
  ctx.restore();
}
