// Film 79 v2 clips (ORIGINAL FOOTAGE, cut on the iMac; audio/clips.json + audio/clips_cfg.json): C1 Russell · C2 Christiano · C4 Duvenaud ·
// C6 Musk · C3 Hinton (film order). Frames: $F79CLIPS/<id>/f00001.jpg … (30 fps, extracted from the cut once it exists; default
// /tmp/claude-0/f79v2/clips/). Missing frames → a placeholder plate with the transcript (or "cut pending"), so the timing already works.
// Lower third: NAME · ROLE · YEAR · ORIGINAL FOOTAGE (SOURCE). Quotes only as heard in the cut (audio/clips.json), never invented.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, rad, maskLine, rise, measure, glowText } from '../lib/f79_kit.mjs';
const HEARD = (() => { try { return Object.fromEntries(JSON.parse(fs.readFileSync(new URL('../audio/clips.json', import.meta.url), 'utf8')).clips.map((c) => [c.id, c.transcript || ''])); } catch { return {}; } })();
const q = (id) => (HEARD[id] ? `"${HEARD[id]}"` : 'QUOTE PENDING · THE CUT COMES FROM THE IMAC');
export const CLIPS = {
  C1: { name: 'Stuart Russell', role: 'Computer scientist, UC Berkeley', year: '2025', src: 'The Diary of a CEO', quote: q('C1') },
  C2: { name: 'Paul Christiano', role: 'AI safety researcher', year: '2026', src: 'The Hinton Lectures', quote: q('C2') },
  C3: { name: 'Geoffrey Hinton', role: 'Nobel laureate in physics', year: '2025', src: 'The Diary of a CEO', quote: q('C3') },
  C4: { name: 'David Duvenaud', role: 'Computer scientist, University of Toronto', year: '2025', src: '80,000 Hours', quote: q('C4') },
  C6: { name: 'Elon Musk', role: 'CEO, xAI', year: '2025', src: 'Grok 4 launch livestream', quote: q('C6') },
};
export const CLIP_RECT = { x: 320, y: 132, w: 1280, h: 720 };   // bottom at 852: the subtitle band below stays free; the name sits above the plate
const DIR = (process.env.F79CLIPS || '/tmp/claude-0/f79v2/clips/').replace(/\/?$/, '/');
const nF = new Map(); const count = (id) => { if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k) => `${DIR}${id}/f${String(k).padStart(5, '0')}.jpg`;
const cache = new Map();
const frameAt = (id, t, c) => { const n = count(id); return n ? Math.max(1, Math.min(n, Math.floor((t - c.start) * 30) + 1)) : 0; };
export async function prepareClipFrames(T, t) {
  for (const id of Object.keys(CLIPS)) {
    const c = T.clip(id); if (!c || t < c.start - 1 || t > c.end + 1) continue;
    const k = frameAt(id, t, c); if (!k) continue; const f = fpath(id, k); if (cache.has(f)) continue;
    if (cache.size > 40) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
export const hasFootage = (id) => count(id) > 0;
// m 0..1: 0 = the old screen's rect (from), 1 = the full plate
export function clipPlate(ctx, t, T, id, from, m) {
  const R = CLIP_RECT, c = T.clip(id) || { start: t, end: t + 1 }, info = CLIPS[id], e = sineIO(clamp(m));
  const x = lerp(from[0], R.x, e), y = lerp(from[1], R.y, e), w = lerp(from[2], R.w, e), h = lerp(from[3], R.h, e);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.shadowColor = rgba('#060a24', .6 * e); ctx.shadowBlur = 40 * e; ctx.shadowOffsetY = 12 * e; ctx.fillStyle = '#0d1438'; ctx.beginPath(); ctx.roundRect(x - 14 * e, y - 14 * e, w + 28 * e, h + 28 * e, 10); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.clip();
  const k = frameAt(id, t, c), fr = k ? cache.get(fpath(id, k)) : null;
  if (fr) { const s = Math.max(w / fr.width, h / fr.height); ctx.drawImage(fr, x + w / 2 - fr.width * s / 2, y + h / 2 - fr.height * s / 2, fr.width * s, fr.height * s); }
  else {
    ctx.fillStyle = rad(ctx, x + w / 2, y + h * .45, w * .7, [[0, '#26407e'], [1, '#0b1236']]); ctx.fillRect(x, y, w, h);
    if (e > .7) { ctx.globalAlpha = span(e, .7, 1); const sz = Math.max(26, 44 * w / R.w);
      const ln = []; for (const wd of info.quote.split(' ')) { if (!ln.length || (ln[ln.length - 1] + ' ' + wd).length > 44) ln.push(wd); else ln[ln.length - 1] += ' ' + wd; }
      ln.forEach((l, i) => glowText(ctx, l, x + w / 2, y + h * .48 + (i - (ln.length - 1) / 2) * sz * 1.2 - sz * .3 * (ln.length - 1), { size: sz, serif: true, align: 'center', col: P.cream }));
      glowText(ctx, `PLACEHOLDER · ${id} · ${info.name.toUpperCase()} · THE ORIGINAL FOOTAGE GOES HERE`, x + w / 2, y + h * .62, { size: 22, align: 'center', col: P.halo2, glow: false, spacing: .12 });
      ctx.fillStyle = rgba(P.halo2, .6); ctx.fillRect(x + w * .2, y + h * .7, w * .6 * clamp((t - c.start) / (c.end - c.start)), 3); ctx.globalAlpha = 1; }
  }
  ctx.restore();
  ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.stroke();
  const lu = span(t, c.start + .2, c.start + 1.1) * (1 - span(t, c.end - .5, c.end + .1)) * span(e, .85, 1);
  if (lu > 0) {
    const by = R.y - 30; maskLine(ctx, [[info.name, 0]], R.x, by, 46, rise(lu), { glow: true });
    maskLine(ctx, [[[info.role, info.year].join(' · ').toUpperCase(), 0]], R.x + measure(info.name, 46, true) + 28, by - 4, 22, rise(lu), { serif: false, weight: 600, col: P.halo2, glow: false });
    // seam fix (final pass): a long role + year ran into the ORIGINAL FOOTAGE tag (C4) -> the tag drops under the plate, right-aligned
    const roleTxt = [info.role, info.year].join(' · ').toUpperCase(), srcTxt = `ORIGINAL FOOTAGE (${info.src.toUpperCase()})`;
    const roleEnd = R.x + measure(info.name, 46, true) + 28 + measure(roleTxt, 22, false, 600) * 1.12, srcW = measure(srcTxt, 22, false, 600) * 1.12;
    const sy = roleEnd + 30 > R.x + R.w - srcW ? R.y + R.h + 50 : by - 4;
    maskLine(ctx, [[srcTxt, .45]], R.x + R.w, sy, 22, rise(span(lu, .15, 1)), { serif: false, weight: 600, align: 'right', col: '#ffe7a8', glow: false });
  }
  ctx.restore();
}
