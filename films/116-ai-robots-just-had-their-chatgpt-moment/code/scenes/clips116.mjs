// Film 116 · the interview clip slots C1 C3 C13 C5 C8, one shot per clip row. Same row, two states, decided by audio/timing.json:
//   slot kind 'clip' with a file (real clip)  -> full-frame original footage, lower third (name · role · source · ORIGINAL FOOTAGE) above y 850
//   slot kind 'ersatz' or a placeholder clip  -> quote card (the narrator reads the quote; spoken words turn from muted to cream)
// Frames: $F116CLIPS/<id>/f00001.jpg … (30 fps, 1920×1080; default /tmp/f116v/clipframes), written by tools/clipframes.sh from timing.json slots.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import { W, H, C, rgba, text, clamp, sm, serif, measure, rr } from '../engine.mjs';
import { quoteCard } from '../lib/kit2.mjs';
import { span, smooth, linG as lg } from '../lib/render_tools.mjs';
const DIR = (process.env.F116CLIPS || '/tmp/f116v/clipframes/').replace(/\/?$/, '/');
const IDS = ['C1', 'C3', 'C13', 'C5', 'C8'];
const N = new Map(), cache = new Map();
const count = (id) => { if (!N.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => f.endsWith('.jpg')).length; } catch { } N.set(id, n); } return N.get(id); };
const slotOf = (TM, id) => (TM.slots || []).find((s) => s.id === id);
export const isReal = (TM, id) => { const s = slotOf(TM, id); return !!(s && s.kind === 'clip' && !s.placeholder && count(id) > 0); };
const file = (id, t, sl) => `${DIR}${id}/f${String(Math.max(1, Math.min(count(id), Math.floor((t - sl.start) * 30 + 1e-6) + 1))).padStart(5, '0')}.jpg`;
export async function prepareClipFrames(T, TM, t) {
  for (const id of IDS) {
    const sl = slotOf(TM, id); if (!sl || !isReal(TM, id) || t < sl.start - 1 || t > sl.end + 1) continue;
    const f = file(id, t, sl); if (cache.has(f)) continue;
    if (cache.size > 30) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
const srcLine = (q) => (q.lower_third || '').replace(/\s*·\s*ORIGINAL FOOTAGE\s*$/i, '').replace(/Π1/g, 'π1') + (q.year ? ` · ${q.year}` : '');
// clips_cfg per clip: lt_pos 'top' = name block top left (C1: the footage's own PROMPT box sits bottom left);
// lt_bg 'band' (default, full-width dark band to the frame edge) | 'box' (soft dark panel behind the text only: bright or busy footage, C1 kitchen, C3 slide)
//       | 'none' (the text already sits on the film's dark ground: C5 tile layout); lt_wrap = 'ORIGINAL FOOTAGE' on its own line (narrow free area).
function lowerThird(ctx, t, a, b, q) {
  const u = smooth(span(t, a + .25, a + .9)) * (1 - smooth(span(t, b - .5, b - .05))); if (u <= 0) return;
  const parts = (q.lower_third || '').split('·').map((x) => x.trim()), name = q.speaker || parts[0], role = (q.role || parts[1] || '').replace(/\s*\(.*?\)/g, '').toUpperCase().replace(/Π1/g, 'π1');
  const s0 = (q.src || q.source || '').toUpperCase().replace(/Π1/g, 'π1'), src = q.lt_wrap ? [s0, 'ORIGINAL FOOTAGE'] : [`${s0} · ORIGINAL FOOTAGE`];
  const top = q.lt_pos === 'top', y0 = top ? 168 : 742 - (src.length - 1) * 30, bg = q.lt_bg || (q.lt_box ? 'box' : 'band');   // y0 = name baseline
  ctx.save();
  if (bg === 'box') {
    const w = Math.max(measure(ctx, name, 60, 'Instrument Serif', 400), measure(ctx, role, 24, 'Inter', 600, 4), ...src.map((s) => measure(ctx, s, 22, 'Inter', 500, 4)));
    ctx.fillStyle = rgba('#05070f', .66 * u); ctx.shadowColor = rgba('#05070f', .7 * u); ctx.shadowBlur = 48;
    rr(ctx, 88, y0 - 78, w + 84, 178 + (src.length - 1) * 30, 14); ctx.fill();
  } else if (bg === 'band' && top) { ctx.fillStyle = lg(ctx, 0, 0, 0, 330, [[0, rgba('#05070f', .72 * u)], [1, rgba('#05070f', 0)]]); ctx.fillRect(-W, 0, W * 3, 330); }
  else if (bg === 'band') { ctx.fillStyle = lg(ctx, 0, 560, 0, H, [[0, rgba('#05070f', 0)], [.58, rgba('#05070f', .72 * u)], [1, rgba('#05070f', .5 * u)]]); ctx.fillRect(-W, 560, W * 3, H - 560); }   // runs to the frame edge: no hard line at y 860
  ctx.restore();
  const y = y0 + 14 * (1 - u); ctx.fillStyle = rgba(C.amber, u); ctx.fillRect(110, y0 - 52, 5, (130 + (src.length - 1) * 30) * u);
  text(ctx, name, 136, y, { size: 60, font: 'Instrument Serif', alpha: u });
  text(ctx, role, 138, y + 40, { size: 24, weight: 600, alpha: u, spacing: 4 });
  src.forEach((s, i) => text(ctx, s, 138, y + 74 + i * 30, { size: 22, weight: 500, color: C.muted, alpha: u, spacing: 4 }));
}
export default async (T, R, X) => {
  const TM = X.TM, out = [];
  for (const id of IDS) {
    if (R[id] == null) continue;
    const q = X.CFG[id] || {}, real = isReal(TM, id);
    out.push({
      id, clip: real, out: { k: 'cut' },
      draw: (ctx, t, s) => {
        const sl = slotOf(TM, id);
        ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
        if (real) { const im = cache.get(file(id, t, sl)); if (im) ctx.drawImage(im, 0, 0, W, H); lowerThird(ctx, t, s.a, sl.end, q); return; }
        // quote card: night paper, the quote, the source; spoken share from the VO words inside the slot
        const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#090c2a'); g.addColorStop(1, '#1a1850'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 3, H * 3);
        const ws = T.words.filter((w) => w.s >= s.a - .05 && w.e <= (sl ? sl.end : s.b) + .05), done = ws.filter((w) => w.s <= t).length;
        const a = smooth(span(t, s.a - .05, s.a + .5));
        quoteCard(ctx, t, { a, quote: q.transcript || '', src: srcLine(q), prog: ws.length ? done / ws.length : 1, size: 76, y0: 390, maxW: 1400 });
      },
    });
  }
  return out;
};
