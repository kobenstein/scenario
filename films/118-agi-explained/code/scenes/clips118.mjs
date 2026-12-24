// Film 118 · the five interview clips, full frame, one shot per clip row. Frames: $F118CLIPS/<id>/f00001.jpg … (30 fps, 1920×1080, default
// /tmp/f118/clipframes/, written by tools/clipframes.sh from audio/clips_cfg.json). Lower third = name, role, source, above y 850.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import { W, H, rgba, text, C } from '../engine.mjs';
import { span, smooth, lin } from '../lib/render_tools.mjs';
export const CLIPS = {
  C7: { row: '1.11', name: 'Greg Brockman', role: 'CO-FOUNDER AND PRESIDENT, OPENAI', src: 'A16Z · SEPTEMBER 2026' },
  C1: { row: '1.15', name: 'Shane Legg', role: 'CO-FOUNDER AND CHIEF AGI SCIENTIST, GOOGLE DEEPMIND', src: 'THE STRAITS TIMES · DECEMBER 2026' },
  C4: { row: '2.11', name: 'François Chollet', role: 'CREATOR OF THE ARC-AGI GAMES', src: 'SNORKEL AI · OCTOBER 2026', zoom: 1.07 },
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
  const z = q.zoom || 1; if (im) ctx.drawImage(im, W * (1 - z) / 2, H * (1 - z), W * z, H * z);   // zoom grows from the bottom edge: crops lettering cut off at the top
  const u = smooth(span(t, c.start + .25, c.start + .9)) * (1 - smooth(span(t, c.end - .5, c.end - .05))); if (u <= 0) return;
  ctx.fillStyle = lin(ctx, 0, 520, 0, 860, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .7 * u)]]); ctx.fillRect(-W, 520, W * 3, H);
  const y = 744 + 16 * (1 - u); ctx.fillStyle = rgba(C.amber, u); ctx.fillRect(108, 690, 6, 132 * u);
  text(ctx, q.name, 136, y, { size: 68, font: 'Instrument Serif', alpha: u });
  text(ctx, q.role, 138, y + 40, { size: 28, weight: 600, alpha: u, spacing: 2 });
  text(ctx, q.src, 138, y + 74, { size: 22, weight: 500, alpha: .8 * u, spacing: 2 });
}
export default async (T, R) => Object.entries(CLIPS).map(([id, q]) => ({ id: q.row, draw: (ctx, t) => draw(ctx, t, T, id), out: { k: 'cut' } }));
