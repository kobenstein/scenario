// Film 100 · the four INTERVIEW CLIP slots C1 Lawson (ch. 1 FIND) · C2 Blumenstock (ch. 3 FLOOR) · C3 Rajan (ch. 4 LADDER) · C4 Mottley
// (ch. 3 revisited, WHO PAYS). Each clip is its own full-frame SHOT with the clip's row id ('C1' …), anchored on the clip slot of the timing
// file (kind 'clip', T.clip(id)); the provisional timing already carries the four slots (length from the quote).
// Picture: the clip frames FULL FRAME from $F100CLIPS/<id>/f00001.jpg … (30 fps, 1920×1080; default /tmp/claude-0/f100/clipframes/).
// FALLBACK (real clips may not arrive): a QUOTE CARD – night ground, the verified quote word by word, gold rule, SPEAKER, a lower third
// NAME · ROLE and the tag QUOTE · SOURCE top left. Switch: footage is used automatically as soon as frames exist; QUOTE_CARDS=1 forces cards.
// Over the footage: tag ORIGINAL FOOTAGE · SOURCE top left, lower third NAME · ROLE (everything at y < 850). The HUD hides under both modes.
// TILE (data/clips100.json "tile", C3 Rajan): the source is a split screen with the host and the VoxDev logo until 347.84 s, then Rajan
// alone with the logo top left: the picture shows only Rajan, 1:1 as a tile on the right half, the name and the tag on the night panel left.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import * as K from '../lib/f100_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, big, caps, capsW, GOLD, T, wrap, measure, maskLine, rise, INK } = K;
const own = JSON.parse(fs.readFileSync(new URL('../data/clips100.json', import.meta.url), 'utf8'));
let aud = {}; try { aud = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8')); } catch {}
export const CLIP_IDS = ['C1', 'C2', 'C3', 'C4'];
const merged = (id) => (aud[id] && aud[id].speaker === own[id].speaker ? { ...own[id], role: aud[id].role || own[id].role, quote: aud[id].transcript || '' } : { ...own[id] });
export const CFG = Object.fromEntries(CLIP_IDS.map((id) => [id, merged(id)]));
const DIR = (process.env.F100CLIPS || '/tmp/claude-0/f100/clipframes/').replace(/\/?$/, '/');
const FORCE_CARDS = process.env.QUOTE_CARDS === '1';
const nF = new Map();
const count = (id) => { if (FORCE_CARDS) return 0; if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k) => `${DIR}${id}/f${String(k).padStart(5, '0')}.jpg`;
const frameAt = (id, t, c) => { const n = count(id); return n ? Math.max(1, Math.min(n, Math.floor((t - c.start) * 30 + 1e-6) + 1)) : 0; };
const cache = new Map();
// tileOf(info, k): the source window [sx, sy, sw, sh] for clip frame k when the clip is shown as a TILE (data/clips100.json "tile"), else null
const tileOf = (info, k) => { if (!info.tile || !k) return null; for (const p of info.tile) if (p.to_frame == null || k <= p.to_frame) return p.src; return null; };
export const hasFootage = (id) => count(id) > 0;
export async function prepareClipFrames(Tm, t) {
  for (const id of CLIP_IDS) {
    const c = Tm.clip(id); if (!c || t < c.start - 1.2 || t > c.end + 1.5) continue;
    const k = frameAt(id, t, c); if (!k) continue; const f = fpath(id, k); if (cache.has(f)) continue;
    if (cache.size > 24) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
// clipCover(t, Tm): 0..1, how much a clip shot owns the frame (footage OR quote card) – the HUD fades out under it
export function clipCover(t, Tm) {
  let k = 0; for (const id of CLIP_IDS) { const c = Tm.clip(id); if (c) k = Math.max(k, span(t, c.start - .6, c.start - .1) * (1 - span(t, c.end + .15, c.end + .7))); }
  return k;
}
// quoteCard(ctx, t, o): the verified quote, word by word (serif), a gold rule, SPEAKER, role · source. o { x, y (first baseline), w, u, quote, name, src, size }
export function quoteCard(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0 || !o.quote) return; const size = o.size ?? 62, w = o.w ?? 1300, x = o.x ?? W / 2, y0 = o.y ?? 380;
  const lines = wrap(o.quote, size, w); ctx.save();
  T(ctx, '“', x - w / 2 - size * .2, y0 + size * .25, { size: size * 2.2, serif: true, col: GOLD.lit, a: .7 * clamp(u * 3) });
  let n = 0; const N = o.quote.split(' ').length;
  lines.forEach((ln, i) => { const lw = measure(ln, size, true); let xx = x - lw / 2;
    for (const wd of ln.split(' ')) { const k = span(u, .7 * n / N, .7 * n / N + .12); if (k > 0) maskLine(ctx, [[wd, 0]], xx, y0 + i * size * 1.22, size, rise(k), { glow: true }); xx += measure(wd + ' ', size, true); n++; } });
  const yb = y0 + lines.length * size * 1.22 + 10;
  ctx.fillStyle = rgba(GOLD.lit, .7 * span(u, .5, .9)); ctx.fillRect(x - 40, yb - 4, 80 * sineIO(span(u, .5, .9)), 2);
  caps(ctx, o.name, x, yb + 40, span(u, .55, .95), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
  if (o.src) caps(ctx, o.src, x, yb + 76, span(u, .65, 1), { size: 17, col: INK.sub, align: 'center', spacing: .16 });
  ctx.restore();
}
const tagLine = (ctx, head, src, a) => {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = GOLD.lit; ctx.fillRect(84, 56, 5, 20); ctx.restore();
  caps(ctx, head, 102, 74, a, { size: 19, col: GOLD.lit, spacing: .16 });
  caps(ctx, `· ${src.toUpperCase()}`, 102 + capsW(head, 19, .16) + 6, 74, a, { size: 19, col: P.cream, spacing: .16 });
};
const lowerThird = (ctx, info, lu) => {
  const x = 130, y = 778, kk = rise(lu);
  ctx.fillStyle = rgba(GOLD.lit, kk); ctx.fillRect(x - 26, y - 46, 5, 92 * kk);
  big(ctx, info.speaker, x, y, 52, lu);
  caps(ctx, info.role.toUpperCase(), x + 2, y + 44, span(lu, .2, 1), { size: 21, col: P.cream, spacing: .14 });
};
// quoteOf(Tm, id): the card's wording: the audio agent's transcript (when its speaker matches), else the timing file's quote (vo-v3 >>> CLIP)
export const quoteOf = (Tm, id) => CFG[id].quote || (Tm.clip(id) || {}).quote || '';
export function clipFull(ctx, t, Tm, id) {
  const c = Tm.clip(id), info = CFG[id]; if (!c || !info) return;
  const k = frameAt(id, t, c), fr = k ? cache.get(fpath(id, k)) : null;
  const lu = span(t, c.start + .25, c.start + 1.0) * (1 - span(t, c.end - .55, c.end - .05));
  ctx.save();
  ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (fr) {
    const tl = tileOf(info, k);
    if (tl) {   // TILE (C3): only the speaker's part of the source, 1:1 on the right half; the left half is the night panel (name, tag)
      K.ground(ctx, t, { glow: [470, 480, 860, .38], stars: 26, seed: 11 });
      const [sx, sy, sw, sh] = tl, f = fr.width / W, dw = sw * H / sh;
      ctx.drawImage(fr, sx * f, sy * f, sw * f, sh * f, W - dw, 0, dw, H);
      ctx.fillStyle = rgba(GOLD.lit, .5); ctx.fillRect(W - dw - 1, 0, 2, H);   // a hairline of gold light on the seam
    } else { const s = Math.max(W / fr.width, H / fr.height); ctx.drawImage(fr, W / 2 - fr.width * s / 2, H / 2 - fr.height * s / 2, fr.width * s, fr.height * s); }
    if (lu > 0) {
      ctx.fillStyle = K.lin(ctx, 0, 600, 0, 880, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .62 * lu)]]); ctx.fillRect(-W, 600, W * 3, H);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, 150, [[0, rgba('#05070f', .62 * lu)], [1, rgba('#05070f', 0)]]); ctx.fillRect(-W, -H, W * 3, H + 160);
      lowerThird(ctx, info, lu); tagLine(ctx, 'ORIGINAL FOOTAGE', info.src, span(lu, .3, 1));
    }
  } else {   // FALLBACK: the quote card (verified wording), speaker + role lower third, QUOTE · source tag
    K.ground(ctx, t, { glow: [960, 420, 1000, .45], stars: 30 });
    const u = span(t, c.start - .3, c.end - .6);
    quoteCard(ctx, t, { x: 980, y: 360, w: 1380, u: clamp(u * 1.25), quote: quoteOf(Tm, id), name: info.speaker.toUpperCase(), src: info.src.toUpperCase(), size: 60 });
    if (lu > 0) { lowerThird(ctx, info, lu); tagLine(ctx, 'QUOTE', info.src, span(lu, .3, 1)); }
    ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(1060, 790, 700 * clamp((t - c.start) / (c.end - c.start)), 2);
  }
  ctx.restore();
}
// openFn(rect): carrier INTO a clip shot. rect = [x, y, w] of shot A (16:9 kept): the clip opens out of it to full frame; A stays live behind.
export function openFn([x, y, w]) {
  const h = w * 9 / 16;
  return (ctx, u, dA, dB) => {
    const e = quartIO(clamp(u)), rx = lerp(x, 0, e), ry = lerp(y, 0, e), rw = lerp(w, W, e), rh = lerp(h, H, e);
    dA(ctx);
    ctx.save(); ctx.globalAlpha = clamp(u * 5); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 10 * (1 - e)); ctx.clip();
    ctx.transform(rw / W, 0, 0, rh / H, rx, ry); dB(ctx); ctx.restore();
    if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .85 * (1 - e)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 10 * (1 - e)); ctx.stroke(); ctx.restore(); }
  };
}
// clipShot(Tm, R, id, nextId, o): the shot of clip id (pre: it starts .4 s before the slot so the openFn of the shot before can run);
// out = PULL back into a 16:9 rect of the next shot (o.into = [x, y, w], a screen / phone / plate of the next picture).
export function clipShot(Tm, R, id, nextId, o = {}) {
  const c = Tm.clip(id); if (!c) return null;
  const lead = Math.max(.3, (R[nextId] ?? c.end + .5) - c.end), into = o.into || [720, 400, 480];
  return { id, clip: true, pre: o.pre ?? .4, out: { k: 'pull', lead, dur: lead + .3, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 10, win: [into[0], into[1], into[2], into[2] * 9 / 16] },
    draw(ctx, t) { clipFull(ctx, t, Tm, id); } };
}
