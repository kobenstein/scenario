// Film 89 · the four INTERVIEW CLIP slots K1 Kulveit (after 1.08) · K4 Hinton (after 1.24) · K6 Brynjolfsson (after 4.05) · K5 Brynjolfsson
// (after 5.23). Each clip is its own full-frame SHOT with the clip's row id ('K1' …), anchored on the slot of audio/timing.json (T.clip(id): kind 'clip', or kind
// 'ersatz' = today a SILENT slot of the clip's length; the audio agent swaps in the real clip later, every time after it moves).
// Picture: the clip frames FULL FRAME from $F89CLIPS/<id>/f00001.jpg … (30 fps, 1920×1080, tools/clipframes.py: same trim as the sound, crop per clip; default /home/user/f89build/clipframes/) with
// the lower third NAME · ROLE and the tag ORIGINAL FOOTAGE · SOURCE. While the frames are missing (ERSATZ): the QUOTE CARD PLATE in final
// quality (the verbatim words line by line at reading pace + name card). Nothing else changes between the two variants.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import * as K from '../lib/f89_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, capsW, measure, wrap, rise, maskLine, GOLD, INK } = K;
const own = JSON.parse(fs.readFileSync(new URL('../data/clips89.json', import.meta.url), 'utf8'));
let aud = {}; try { aud = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8')); } catch {}
export const CLIP_IDS = ['K1', 'K4', 'K6', 'K5'];
// V2 (16.12.): J-cut. audio/clips_cfg.json 'pic_in' = the picture starts that many seconds after the clip's sound (K6: the host is on screen in the file until
// 3.083 s); the shot before holds, clipShot starts the clip shot at slot start + pic_in, the lower third and the HUD cover follow the picture start.
export const PIC_IN = (id) => Number((aud[id] && aud[id].pic_in) || 0);
// the audio agent's clip config wins for the wording once it is checked against the cut (same speaker only)
export const CFG = Object.fromEntries(CLIP_IDS.map((id) => [id, aud[id] && aud[id].speaker === own[id].speaker ? { ...own[id], quote: own[id].quote, cues: aud[id].cues || own[id].cues } : own[id]]));
const DIR = (process.env.F89CLIPS || '/home/user/f89build/clipframes/').replace(/\/?$/, '/');
const nF = new Map();
const count = (id) => { if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k) => `${DIR}${id}/f${String(k).padStart(5, '0')}.jpg`;
const frameAt = (id, t, c) => { const n = count(id); return n ? Math.max(1, Math.min(n, Math.floor((t - c.start) * 30 + 1e-6) + 1)) : 0; };
const cache = new Map();
export const hasFootage = (id) => count(id) > 0;
export async function prepareClipFrames(Tm, t) {
  for (const id of CLIP_IDS) {
    const c = Tm.clip(id); if (!c || t < c.start + PIC_IN(id) - 1.2 || t > c.end + 1.5) continue;
    const k = frameAt(id, t, c); if (!k) continue; const f = fpath(id, k); if (cache.has(f)) continue;
    if (cache.size > 24) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
export function clipCover(t, Tm) {
  let k = 0; for (const id of CLIP_IDS) { const c = Tm.clip(id); if (c && hasFootage(id)) { const p0 = c.start + PIC_IN(id); k = Math.max(k, span(t, p0 - .6, p0 - .1) * (1 - span(t, c.end + .15, c.end + .7))); } }
  return k;
}
// the quote card plate (ERSATZ, silent slot): words rise one after another over the slot at reading pace (all on screen 1.4 s before the
// end); the name card sits under the words; a quiet glow and dust keep the frame alive; a thin line shows the slot running.
function plate(ctx, t, c, info) {
  const t0 = c.start, t1 = c.end, dur = t1 - t0;
  K.ground(ctx, t, { glow: [960, 420, 1100, .42], stars: 40, seed: info.speaker.length });
  K.dust(ctx, 5, 60, 960, 470, 900, 380, t, .5);
  const size = 58, wmax = 1380, lines = wrap(info.quote, size, wmax), lh = size * 1.24, y0 = 330 - (lines.length - 4) * lh * .5;
  const words = info.quote.split(' '), N = words.length, a = t0 + .5, b = t1 - 1.4;
  K.T(ctx, '“', 960 - wmax / 2 - 30, y0 + 20, { size: 170, serif: true, col: GOLD.lit, a: .55 * span(t, t0 - .2, t0 + .5) });
  let n = 0;
  lines.forEach((ln, i) => {
    const ws = ln.split(' '), lw = measure(ln, size, true); let xx = 960 - lw / 2;
    for (const wd of ws) { const tw = lerp(a, b, n / Math.max(1, N - 1)), k = span(t, tw - .12, tw + .38); if (k > 0) maskLine(ctx, [[wd, 0]], xx, y0 + i * lh, size, rise(k), { glow: true }); xx += measure(wd + ' ', size, true); n++; }
  });
  const yb = y0 + lines.length * lh + 70, nu = span(t, t0 + .1, t0 + .9);
  if (nu > 0) {
    const kk = rise(nu); ctx.fillStyle = rgba(GOLD.lit, .85 * kk); ctx.fillRect(960 - 60 * kk, yb - 44, 120 * kk, 3);
    big(ctx, info.speaker, 960, yb + 14, 50, nu, { align: 'center' });
    caps(ctx, `${info.role} · ${info.date}`.toUpperCase(), 960, yb + 58, span(nu, .25, 1), { size: 20, col: GOLD.lit, align: 'center', spacing: .18 });
  }
  ctx.fillStyle = rgba(P.cream, .22); ctx.fillRect(760, 840, 400, 2); ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(760, 840, 400 * clamp((t - t0) / dur), 2);
}
export function clipFull(ctx, t, Tm, id) {
  const c = Tm.clip(id), info = CFG[id]; if (!c || !info) return;
  const k = frameAt(id, t, c), fr = k ? cache.get(fpath(id, k)) : null;
  ctx.save();
  ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (fr) { const s = Math.max(W / fr.width, H / fr.height); ctx.drawImage(fr, W / 2 - fr.width * s / 2, H / 2 - fr.height * s / 2, fr.width * s, fr.height * s); }
  else plate(ctx, t, c, info);
  if (fr) {
    const p0 = c.start + PIC_IN(id), lu = span(t, p0 + .25, p0 + 1.0) * (1 - span(t, c.end - .55, c.end - .05));
    if (lu > 0) {
      ctx.fillStyle = K.lin(ctx, 0, 600, 0, 880, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .62 * lu)]]); ctx.fillRect(-W, 600, W * 3, H);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, 150, [[0, rgba('#05070f', .62 * lu)], [1, rgba('#05070f', 0)]]); ctx.fillRect(-W, -H, W * 3, H + 160);
      const x = 130, y = 778, kk = rise(lu);
      ctx.fillStyle = rgba(GOLD.lit, kk); ctx.fillRect(x - 26, y - 46, 5, 92 * kk);
      big(ctx, info.speaker, x, y, 52, lu);
      caps(ctx, `${info.role} · ${info.date}`.toUpperCase(), x + 2, y + 44, span(lu, .2, 1), { size: 21, col: P.cream, spacing: .14 });
      const tg = span(lu, .3, 1);
      ctx.save(); ctx.globalAlpha *= tg; ctx.fillStyle = GOLD.lit; ctx.fillRect(84, 56, 5, 20); ctx.restore();
      caps(ctx, 'ORIGINAL FOOTAGE', 102, 74, tg, { size: 19, col: GOLD.lit, spacing: .16 });
      caps(ctx, `· ${info.src.toUpperCase()}`, 102 + capsW('ORIGINAL FOOTAGE', 19, .16) + 6, 74, tg, { size: 19, col: P.cream, spacing: .16 });
    }
  }
  ctx.restore();
}
// clipShot(Tm, R, id, nextId, o): the shot of clip id; out = PULL back into a 16:9 rect of the next shot (o.into = [x, y, w]).
export function clipShot(Tm, R, id, nextId, o = {}) {
  const c = Tm.clip(id); if (!c) return null;
  const lead = Math.max(.3, Math.min(.8, R[nextId] - c.end)), into = o.into || [720, 400, 480];
  return { id, clip: true, pre: -PIC_IN(id), out: { k: 'pull', lead, dur: lead + .5, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 10, win: [into[0], into[1], into[2], into[2] * 9 / 16] },
    draw(ctx, t) { clipFull(ctx, t, Tm, id); } };
}
