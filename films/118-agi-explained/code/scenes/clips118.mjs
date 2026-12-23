// Film 118 · the five interview clips, full frame, one shot per clip row. Frames: $F118CLIPS/<id>/f00001.jpg … (30 fps, 1920×1080, default
// /tmp/f118/clipframes/, written by tools/clipframes.sh from audio/clips_cfg.json). Lower third = name, role, source, above y 850.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import { W, H, rgba, text, C } from '../engine.mjs';
import { span, smooth, lin } from '../lib/render_tools.mjs';
export const CLIPS = {
  C7: { row: '1.11', name: 'Greg Brockman', role: 'CO-FOUNDER AND PRESIDENT, OPENAI', src: 'A16Z · SEPTEMBER 2026' },
  C1: { row: '1.15', name: 'Shane Legg', role: 'CO-FOUNDER AND CHIEF AGI SCIENTIST, GOOGLE DEEPMIND', src: 'THE STRAITS TIMES · DECEMBER 2026' },
  C4: { row: '2.11', name: 'François Chollet', role: 'CREATOR OF THE ARC-AGI GAMES', src: 'SNORKEL AI · OCTOBER 2026' },
  A3: { row: '3.10', name: 'Koray Kavukcuoglu', role: 'CHIEF AI ARCHITECT, GOOGLE', src: 'GOOGLE DEEPMIND' },
  C3: { row: '6.10', name: 'Koray Kavukcuoglu', role: 'CHIEF AI ARCHITECT, GOOGLE', src: 'GOOGLE DEEPMIND' },
};
const DIR = (process.env.F118CLIPS || '/tmp/f118/clipframes/').replace(/\/?$/, '/'), N = new Map(), cache = new Map();
const count = (id) => { if (!N.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).length; } catch {} N.set(id, n); } return N.get(id); };
const file = (id, t, c) => `${DIR}${id}/f${String(Math.max(1, Math.min(count(id), Math.floor((t - c.start) * 30 + 1e-6) + 1))).padStart(5, '0')}.jpg`;
export async function prepareClipFrames(T, t) {
  for (const id of Object.keys(CLIPS)) {
    const c = T.clip(id); if (!c || !count(id) || t < c.start - 1.5 || t > c.end + 1.5) continue;
    const f = file(id, t, c); if (cache.has(f)) continue;
    if (cache.size > 24) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
function draw(ctx, t, T, id) {
  const c = T.clip(id), q = CLIPS[id], im = count(id) ? cache.get(file(id, t, c)) : null;
  ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (im) ctx.drawImage(im, 0, 0, W, H);
  const u = smooth(span(t, c.start + .25, c.start + .9)) * (1 - smooth(span(t, c.end - .5, c.end - .05))); if (u <= 0) return;
  ctx.fillStyle = lin(ctx, 0, 560, 0, 900, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .7 * u)]]); ctx.fillRect(-W, 560, W * 3, H);
  const y = 772 + 16 * (1 - u); ctx.fillStyle = rgba(C.amber, u); ctx.fillRect(110, 728, 5, 100 * u);
  text(ctx, q.name, 136, y, { size: 56, font: 'Instrument Serif', alpha: u });
  text(ctx, q.role, 138, y + 32, { size: 20, weight: 600, alpha: u, spacing: 3 });
  text(ctx, q.src, 138, y + 58, { size: 16, weight: 500, color: C.muted, alpha: u, spacing: 3 });
}
export default async (T, R) => Object.entries(CLIPS).map(([id, q]) => ({ id: q.row, draw: (ctx, t) => draw(ctx, t, T, id), out: { k: 'cut' } }));
