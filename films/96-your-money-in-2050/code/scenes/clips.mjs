// Film 96 clip slots: C4b Tyler Cowen · C4a David Sacks · C2b Stoltenberg · C2c Stoltenberg (data/clips.json: name, role, date, src, quote, mode).
// mode 'footage': frames from $F96CLIPS/<id>/f00001.jpg … (30 fps, 1280×720; default /tmp/claude-0/f96/clipframes/); while they are missing a
// PLACEHOLDER plate (the verified quote, word by word). mode 'card' (clip unavailable): a styled QUOTE CARD in the same slot and rect.
// Lower third (above the plate, the HUD tag is empty during clips): NAME (serif) · ROLE (caps, own line, shrinks to fit: C4a is long)
// · right: ORIGINAL FOOTAGE (SOURCE · DATE)  /  for a card: QUOTE (SOURCE · DATE).
// clipPlate(ctx, t, T, id, from, m): from = [x, y, w, h] the rect of the scene object that becomes the plate (a name card, a disc),
// m 0..1 = how far it has opened into CLIP_RECT. Call it from the shot that holds the slot (row id = clip id).
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import { W, H, P, rgba, clamp, lerp, span, sineIO, rad, lin, T, big, caps, capsW, measure, wrap, rise, maskLine, INK } from '../lib/f87_kit.mjs';
export const CLIPS = (() => { const j = JSON.parse(fs.readFileSync(new URL('../data/clips.json', import.meta.url), 'utf8')); delete j._; return j; })();
export const CLIP_RECT = { x: 320, y: 126, w: 1280, h: 720 };   // bottom at 846: the subtitle band below stays free; the name sits above the plate
const DIR = (process.env.F96CLIPS || '/tmp/claude-0/f96/clipframes/').replace(/\/?$/, '/');
const nF = new Map(); const count = (id) => { if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k) => `${DIR}${id}/f${String(k).padStart(5, '0')}.jpg`;
const cache = new Map();
const frameAt = (id, t, c) => { const n = CLIPS[id].mode === 'card' ? 0 : count(id); return n ? Math.max(1, Math.min(n, Math.floor((t - c.start) * 30) + 1)) : 0; };
export async function prepareClipFrames(Tm, t) {
  for (const id of Object.keys(CLIPS)) {
    const c = Tm.clip(id); if (!c || t < c.start - 1 || t > c.end + 1) continue;
    const k = frameAt(id, t, c); if (!k) continue; const f = fpath(id, k); if (cache.has(f)) continue;
    if (cache.size > 40) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
export const hasFootage = (id) => CLIPS[id].mode !== 'card' && count(id) > 0;
export function clipPlate(ctx, t, Tm, id, from, m, fa = null) {   // fa: footage alpha override (vPlate passes m = 0, the plate already sits in its rect)
  const R = CLIP_RECT, c = Tm.clip(id) || { start: t, end: t + 1 }, info = CLIPS[id], e = sineIO(clamp(m)), card = info.mode === 'card';
  const x = lerp(from[0], R.x, e), y = lerp(from[1], R.y, e), w = lerp(from[2], R.w, e), h = lerp(from[3], R.h, e);
  ctx.save();
  ctx.fillStyle = rgba(P.night0, .55 * e); ctx.beginPath(); ctx.roundRect(x - 4, y + 10, w + 8, h + 14, 12); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.clip();
  const k = frameAt(id, t, c), fr = k ? cache.get(fpath(id, k)) : null;
  if (fr) { const s = Math.max(w / fr.width, h / fr.height); ctx.save(); ctx.globalAlpha *= fa ?? sineIO(clamp(m / .45)); ctx.drawImage(fr, x + w / 2 - fr.width * s / 2, y + h / 2 - fr.height * s / 2, fr.width * s, fr.height * s); ctx.restore(); }   // the footage fades in while the plate opens (no pop over the object it grows from)
  else {
    ctx.fillStyle = rad(ctx, x + w * .5, y + h * .42, w * .75, [[0, card ? '#1c2f74' : '#26407e'], [1, '#0b1236']]); ctx.fillRect(x, y, w, h);
    if (e > .7) {
      ctx.globalAlpha = span(e, .7, 1); const sz = Math.round(64 * w / R.w), q = info.quote ? `“${info.quote}”` : info.name, ln = wrap(q, sz, w * .78), n = q.split(' ').length;   // no verified wording → the speaker's name, never invented words
      let wi = 0; ln.forEach((l, i) => { const yy = y + h * .46 + (i - (ln.length - 1) / 2) * sz * 1.22; let xx = x + w / 2 - measure(l, sz, true) / 2; for (const wd of l.split(' ')) { const u = card ? span(t, c.start + .3 + wi * (c.end - c.start - 1.6) / n, c.start + .65 + wi * (c.end - c.start - 1.6) / n) : 1; if (u > 0) maskLine(ctx, [[wd, 0]], xx, yy, sz, rise(u), { glow: true }); xx += measure(wd + ' ', sz, true); wi++; } });
      if (!card) { T(ctx, `PLACEHOLDER · ${id} · THE ORIGINAL FOOTAGE GOES HERE`, x + w / 2, y + h * .8, { size: 20, weight: 600, align: 'center', col: P.halo2, spacing: .14 }); ctx.fillStyle = rgba(P.halo2, .6); ctx.fillRect(x + w * .2, y + h * .86, w * .6 * clamp((t - c.start) / (c.end - c.start)), 3); }
      ctx.globalAlpha = 1;
    }
  }
  ctx.restore();
  ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.stroke();
  const lu = span(t, c.start + .2, c.start + 1.1) * (1 - span(t, c.end - .5, c.end + .1)) * span(e, .85, 1);
  if (lu > 0) {
    const tag = `${card ? 'QUOTE' : 'ORIGINAL FOOTAGE'} (${[info.src, info.date].filter(Boolean).join(' · ').toUpperCase()})`, tw = capsW(tag, 18, .12);
    big(ctx, info.name, R.x, R.y - 46, 44, lu);
    caps(ctx, tag, R.x + R.w - tw, R.y - 50, span(lu, .2, 1), { size: 18, col: '#ffe7a8', spacing: .12 });
    const role = (info.role || '').toUpperCase(); let rs = 18; while (rs > 12 && capsW(role, rs, .1) > R.w) rs -= .5;
    caps(ctx, role, R.x, R.y - 14, span(lu, .1, 1), { size: rs, col: P.halo2, spacing: .1 });
  }
  ctx.restore();
}
