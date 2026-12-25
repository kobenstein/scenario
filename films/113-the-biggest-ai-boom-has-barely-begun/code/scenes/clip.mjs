// scenes/clip.mjs · film 113 · the one interview clip C1 (Sam Altman, Stanford GSB, 21 Oct 2026), full frame, original sound in the mix.
// Frames: $F113CLIPS/C1/f00001.jpg … (30 fps, 1920×1080, written by tools/clipframes.py; never in the repo). Without them a plain quote plate shows.
// The shot before opens into it with openInto([x, y, w]) (a screen in its picture), and the shot after it says where the picture shrinks to: setClipOut([x, y, w]).
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import { W, H, P, rgba, clamp, mix, lin, q4, xo, type } from '../lib/kit.mjs';
const DIR = (process.env.F113CLIPS || '/tmp/claude-0/f113/clipframes').replace(/\/?$/, '/') + 'C1/';
const N = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.jpg')).length : 0, cache = new Map();
const num = (t, c) => clamp(Math.floor((t - c.start) * 30 + 1e-6) + 1, 1, N);

let OUT = [640, 260, 640]; export const setClipOut = (rect) => { OUT = rect; };

const frame16 = (ctx, [x, y, w], e, r, draw) => {                                                   // the 16:9 picture between the rect (e = 0) and the full frame (e = 1)
  const h = w * 9 / 16, k = mix(w / W, 1, e), X = mix(x, 0, e), Y = mix(y, 0, e); ctx.save(); ctx.beginPath(); ctx.roundRect(X, Y, mix(w, W, e), mix(h, H, e), r * (1 - e)); ctx.clip(); ctx.translate(X, Y); ctx.scale(k, k); draw(ctx); ctx.restore();
};
export const openInto = (rect, r = 10) => ({ k: 'fn', lead: .5, dur: .8, fn: (ctx, u, dA, dB) => { dA(ctx); frame16(ctx, rect, q4(u), r, dB); } });
const closeTo = () => ({ k: 'fn', lead: .1, dur: .8, fn: (ctx, u, dA, dB) => { dB(ctx); if (u < 1) frame16(ctx, OUT, 1 - q4(u), 10, dA); } });

function draw(ctx, t, c) {
  const im = N && cache.get(num(t, c)), u = xo(lin(c.start + .35, c.start + 1.05, t));
  ctx.fillStyle = '#0a0c20'; ctx.fillRect(0, 0, W, H); if (im) ctx.drawImage(im, 0, 0, W, H); else type(ctx, 'C1 · Sam Altman', W / 2, H / 2, { size: 64, align: 'center' });
  const g = ctx.createLinearGradient(0, 560, 0, 900); g.addColorStop(0, rgba('#0a0c20', 0)); g.addColorStop(1, rgba('#0a0c20', .55 * u)); ctx.fillStyle = g; ctx.fillRect(0, 560, W, H - 560);
  // name plate above the subtitle band: grows from its gold edge
  ctx.save(); ctx.beginPath(); ctx.rect(88, 690, 800 * u, 176); ctx.clip(); ctx.fillStyle = rgba('#0a0c20', .8); ctx.beginPath(); ctx.roundRect(88, 690, 760, 176, 6); ctx.fill();
  type(ctx, 'Sam Altman', 126, 762, { size: 74 }); type(ctx, 'CEO, OpenAI · Stanford GSB · 21 October 2026', 128, 806, { size: 28, font: 'inter', weight: 500, color: '#d9d4c4' }); type(ctx, 'ORIGINAL FOOTAGE', 128, 846, { size: 22, font: 'inter', color: P.g2, sp: 3 }); ctx.restore();
  ctx.fillStyle = P.g2; ctx.fillRect(88, 690 + 88 * (1 - u), 6, 176 * u);
}
export default (T) => { const c = T.clip('C1'); return [{ id: 'C1', clip: true, print: { vignette: .12, grain: .03 }, draw: (ctx, t) => draw(ctx, t, c), out: closeTo,
  prepare: async (t) => { if (!N || t < c.start - 1 || t > c.end + 1) return; const n = num(t, c); if (cache.has(n)) return; if (cache.size > 8) cache.delete(cache.keys().next().value); cache.set(n, await loadImage(fs.readFileSync(`${DIR}f${String(n).padStart(5, '0')}.jpg`))); } }]; };
