// Film 110 · the INTERVIEW CLIP slots: C3 Gommers (script clip, place 10; ERSATZ quote card while there is no clip file) and the extra
// clips C1 Beguš (29) · C2 Brownstein (21) · C4 Mawakana (16) · C5 Buzzard (7) · C6 Mary (4) · C7 Bridson (2) · C8 Goenka (1), which exist only with a clip file. Each clip is its own full-frame SHOT with the clip's row id ('C1' …), anchored on the clip slot of
// audio/timing.json (kind 'clip', T.clip(id)). While the audio agent uses the ERSATZ take (the narrator reads the quote), there is no clip
// slot: the row C3e exists and its shot is a quote card (quoteShot in scenes/common.mjs); the extra clips then have no rows at all.
// Picture: the clip frames from $F110CLIPS/<id>/f00001.jpg … (30 fps; default /tmp/f110/pic/clipframes/; tools/clipframes.py writes them
// from the same trim as the clip's sound): FULL FRAME (1920×1080: the whole source frame or a crop on the speaker's tile), or, when
// clips_cfg has `card` (a portrait tile of a podcast call, 900 px high), that tile as a framed CARD on the night ground, right of centre.
// clips_cfg picture 'audio' (C7: the speaker is never on screen in the source) = no frames: a QUOTE CARD with the speaker's original sound,
// tag ORIGINAL AUDIO · SOURCE and the clip's waveform ($F110CLIPS/<id>/wave.json) filling as he speaks.
// While frames are missing for a picture clip: the quote card plate (night ground, the verified quote, progress line).
// Over the footage: tag ORIGINAL FOOTAGE · SOURCE top left, lower third NAME · ROLE (everything at y < 850).
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import * as K from '../lib/f110_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, big, caps, capsW, GOLD } = K;
const own = JSON.parse(fs.readFileSync(new URL('../data/clips110.json', import.meta.url), 'utf8'));
let aud = {}; try { aud = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8')); } catch {}
for (const k of Object.keys(aud)) if (!own[k] || typeof aud[k] !== 'object' || aud[k].speaker !== own[k].speaker) delete aud[k];
export const CLIP_IDS = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8'];
export const CFG = Object.fromEntries(CLIP_IDS.filter((id) => own[id]).map((id) => [id, aud[id] && aud[id].speaker === own[id].speaker ? { ...own[id], ...aud[id], quote: aud[id].transcript || own[id].quote } : own[id]]));
const DIR = (process.env.F110CLIPS || '/tmp/f110/pic/clipframes/').replace(/\/?$/, '/');
const nF = new Map();
const count = (id) => { if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k) => `${DIR}${id}/f${String(k).padStart(5, '0')}.jpg`;
const frameAt = (id, t, c) => { const n = count(id); return n ? Math.max(1, Math.min(n, Math.floor((t - c.start) * 30 + 1e-6) + 1)) : 0; };
const cache = new Map();
const waves = new Map();
const waveOf = (id) => { if (!waves.has(id)) { let w = null; try { w = JSON.parse(fs.readFileSync(DIR + id + '/wave.json', 'utf8')); } catch {} waves.set(id, w); } return waves.get(id); };
// the tag top left: gold bar, LABEL (gold) · SOURCE (cream)
function tag(ctx, label, src, u) {
  if (u <= 0) return;
  const tw = capsW(label, 19, .16) + 6 + capsW(`· ${src.toUpperCase()}`, 19, .16);   // a soft dark pill under the tag: it reads on a bright wall too
  ctx.save(); ctx.globalAlpha *= u * .55; ctx.fillStyle = '#05070f'; ctx.beginPath(); ctx.roundRect(70, 46, tw + 50, 40, 8); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = GOLD.lit; ctx.fillRect(84, 56, 5, 20); ctx.restore();
  caps(ctx, label, 102, 74, u, { size: 19, col: GOLD.lit, spacing: .16 });
  caps(ctx, `· ${src.toUpperCase()}`, 102 + capsW(label, 19, .16) + 6, 74, u, { size: 19, col: P.cream, spacing: .16 });
}
export const hasFootage = (id) => count(id) > 0;
export async function prepareClipFrames(Tm, t) {
  for (const id of CLIP_IDS) {
    const c = Tm.clip(id); if (!c || t < c.start - 1.2 || t > c.end + 1.5) continue;
    const k = frameAt(id, t, c); if (!k) continue; const f = fpath(id, k); if (cache.has(f)) continue;
    if (cache.size > 24) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
export function clipCover(t, Tm) {
  let k = 0; for (const id of CLIP_IDS) { const c = Tm.clip(id); if (c && hasFootage(id)) k = Math.max(k, span(t, c.start - .6, c.start - .1) * (1 - span(t, c.end + .15, c.end + .7))); }
  return k;
}
export function clipFull(ctx, t, Tm, id) {
  const c = Tm.clip(id), info = CFG[id]; if (!c || !info) return;
  const k = frameAt(id, t, c), fr = k ? cache.get(fpath(id, k)) : null;
  ctx.save();
  ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (fr && info.card) {   // a portrait tile of a call: framed card on the night ground, right of centre (the lower third sits left of it)
    K.ground(ctx, t, { glow: [1210, 500, 950, .5], stars: 40 });
    const ch = 900, cw = fr.width / fr.height * ch, cx = 1210 - cw / 2, cy = 92;
    ctx.save(); ctx.shadowColor = 'rgba(2,4,12,.6)'; ctx.shadowBlur = 46; ctx.shadowOffsetY = 12; ctx.fillStyle = '#05070f';
    ctx.beginPath(); ctx.roundRect(cx, cy, cw, ch, 16); ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.roundRect(cx, cy, cw, ch, 16); ctx.clip(); ctx.drawImage(fr, cx, cy, cw, ch); ctx.restore();
    ctx.save(); ctx.strokeStyle = rgba(P.cream, .38); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(cx, cy, cw, ch, 16); ctx.stroke(); ctx.restore();
  }
  else if (fr) { const s = Math.max(W / fr.width, H / fr.height); ctx.drawImage(fr, W / 2 - fr.width * s / 2, H / 2 - fr.height * s / 2, fr.width * s, fr.height * s); }
  else if (info.picture === 'audio') {   // the speaker is never on screen in the source: quote card + his original sound
    K.ground(ctx, t, { glow: [960, 430, 1000, .45], stars: 30 });
    const u = span(t, c.start - .3, c.start + .6), p = clamp((t - c.start) / (c.end - c.start));
    K.qcard(ctx, t, { x: 960, y: 300, w: 1260, u, quote: info.quote, name: info.speaker.toUpperCase(), src: info.role.toUpperCase(), size: 60 });
    const wv = waveOf(id), env = wv && wv.env, N = env ? env.length : 0, x0 = 600, x1 = 1320, yc = 790, wu = span(t, c.start - .1, c.start + .7);
    if (N && wu > 0) {
      const pitch = (x1 - x0) / N, bw = Math.max(2, pitch * .5);
      ctx.save(); ctx.globalAlpha *= wu;
      for (let i = 0; i < N; i++) {
        const on = (i + .5) / N <= p, hh = 4 + 64 * env[i] * (on ? 1 : .8);
        ctx.fillStyle = on ? rgba(GOLD.lit, .95) : rgba(P.cream, .22);
        ctx.beginPath(); ctx.roundRect(x0 + i * pitch + (pitch - bw) / 2, yc - hh / 2, bw, hh, bw / 2); ctx.fill();
      }
      ctx.restore();
    }
    tag(ctx, 'ORIGINAL AUDIO', info.src, span(t, c.start + .1, c.start + .8) * (1 - span(t, c.end - .4, c.end + .1)));
  }
  else {   // no footage: the clip slot shows a quote card (verified wording) or the speaker plate
    K.ground(ctx, t, { glow: [960, 470, 1000, .45], stars: 30 });
    const u = span(t, c.start - .3, c.start + .6);
    if (info.quote) K.qcard(ctx, t, { x: 960, y: 400, w: 1400, u, quote: info.quote, name: info.speaker.toUpperCase(), src: `${info.role} · ${info.src}`.toUpperCase(), size: 64 });
    else { big(ctx, info.speaker, 960, 450, 96, u, { align: 'center' }); caps(ctx, `${info.role} · ${info.src}`.toUpperCase(), 960, 520, u, { size: 22, col: GOLD.lit, align: 'center', spacing: .16 });
      caps(ctx, 'ORIGINAL FOOTAGE GOES HERE', 960, 600, u, { size: 18, col: K.INK.sub, align: 'center', spacing: .2 }); }
    ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(660, 700, 600 * clamp((t - c.start) / (c.end - c.start)), 2);
  }
  if (fr) {
    const lu = span(t, c.start + .25, c.start + 1.0) * (1 - span(t, c.end - .55, c.end - .05));
    if (lu > 0) {
      ctx.fillStyle = K.lin(ctx, 0, 600, 0, 880, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .62 * lu)]]); ctx.fillRect(-W, 600, W * 3, H);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, 150, [[0, rgba('#05070f', .62 * lu)], [1, rgba('#05070f', 0)]]); ctx.fillRect(-W, -H, W * 3, H + 160);
      const x = (130), y = 800, kk = K.rise(lu);   // podcast cards: the empty right panel, off the episode title
      ctx.fillStyle = rgba(GOLD.lit, kk); ctx.fillRect(x - 26, y - 46, 5, 92 * kk);
      big(ctx, info.speaker, x, y, 52, lu);
      caps(ctx, info.role.toUpperCase(), x + 2, y + 44, span(lu, .2, 1), { size: 21, col: P.cream, spacing: .14 });
      tag(ctx, 'ORIGINAL FOOTAGE', info.src, span(lu, .3, 1));
    }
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
// clipShot(Tm, R, id, nextId, o): the shot of clip id; out = PULL back into a 16:9 rect of the next shot (o.into = [x, y, w]).
export function clipShot(Tm, R, id, nextId, o = {}) {
  const c = Tm.clip(id); if (!c) return null;
  const lead = Math.max(.3, R[nextId] - c.end), into = o.into || [720, 400, 480];
  return { id, clip: true, out: { k: 'pull', lead, dur: lead + .3, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 10, win: [into[0], into[1], into[2], into[2] * 9 / 16] },
    draw(ctx, t) { clipFull(ctx, t, Tm, id); } };
}

// the clip shots of this film (only for slots that are real clips in the timing file): the lead-in shot before each opens into it
// (out: toClip(rect) in the scenes), the clip pulls back into a 16:9 rect of the next shot (the next row in data/rows.json that is there)
const ROWS = JSON.parse(fs.readFileSync(new URL('../data/rows.json', import.meta.url), 'utf8')).map((r) => r.id);
const nextOf = (id, R) => { for (let i = ROWS.indexOf(id) + 1; i < ROWS.length; i++) if (R[ROWS[i]] != null) return ROWS[i]; return null; };
export default function (Tm, R) { return CLIP_IDS.map((id) => { const n = nextOf(id, R); return Tm.clip(id) && n ? clipShot(Tm, R, id, n, { into: [720, 400, 480] }) : null; }).filter(Boolean); }
