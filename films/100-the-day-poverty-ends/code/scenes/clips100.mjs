// Film 100 · the four INTERVIEW CLIP slots C1 Lawson (ch. 1 FIND) · C2 Blumenstock (ch. 3 FLOOR) · C3 Rajan (ch. 4 LADDER) · C4 Mottley
// (ch. 3 revisited, WHO PAYS). Each clip is its own full-frame SHOT with the clip's row id ('C1' …), anchored on the clip slot of the timing
// file (kind 'clip', T.clip(id)); the provisional timing already carries the four slots (length from the quote).
// Picture: the clip frames FULL FRAME from $F100CLIPS/<id>/f00001.jpg … (30 fps, 1920×1080; default /tmp/claude-0/f100/clipframes/).
// FALLBACK (real clips may not arrive): a QUOTE CARD – night ground, the verified quote word by word, gold rule, SPEAKER, a lower third
// NAME · ROLE and the tag QUOTE · SOURCE top left. Switch: footage is used automatically as soon as frames exist; QUOTE_CARDS=1 forces cards.
// Over the footage: tag ORIGINAL FOOTAGE · SOURCE top left, lower third NAME · ROLE (everything at y < 850). The HUD hides under both modes.
// TILE (data/clips100.json "tile", C3 Rajan): the source is a split screen with the host and the VoxDev logo until 347.84 s, then Rajan
// alone with the logo top left: the picture shows only Rajan, 1:1 as a tile on the right half, the name and the tag on the night panel left.
// AUDIO ONLY (audio/clips.json "audio_only" + "env", C2 Blumenstock since 16.12.2026: his real voice from a podcast, no picture exists):
// the SPEAKER SHOT. The ground and the name card of the shot before stay, the tag AUDIO: SOURCE · DATE comes in top left, and his VOICE LINE
// carries the picture: a gold line (the shot before folds its 16:9 frame flat into it, scenes/c05.mjs) on which his real voice writes itself
// from left to right while it is heard (the loudness envelope of the cut, 100 Hz), with a voice light at the write head that swells with
// every syllable. Time runs along the line (slot start → left end, slot end → right end): the print is exactly the sentence heard.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import * as K from '../lib/f100_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, big, caps, capsW, GOLD, T, wrap, measure, maskLine, rise, halo, INK } = K;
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
const tagLine = (ctx, head, src, a, sep = '· ') => {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = GOLD.lit; ctx.fillRect(84, 56, 5, 20); ctx.restore();
  caps(ctx, head, 102, 74, a, { size: 19, col: GOLD.lit, spacing: .16 });
  caps(ctx, `${sep}${src.toUpperCase()}`, 102 + capsW(head, 19, .16) + 6, 74, a, { size: 19, col: P.cream, spacing: .16 });
};
const lowerThird = (ctx, info, lu) => {
  const x = 130, y = 778, kk = rise(lu);
  ctx.fillStyle = rgba(GOLD.lit, kk); ctx.fillRect(x - 26, y - 46, 5, 92 * kk);
  big(ctx, info.speaker, x, y, 52, lu);
  caps(ctx, info.role.toUpperCase(), x + 2, y + 44, span(lu, .2, 1), { size: 21, col: P.cream, spacing: .14 });
};
// quoteOf(Tm, id): the card's wording: the audio agent's transcript (when its speaker matches), else the timing file's quote (vo-v3 >>> CLIP)
export const quoteOf = (Tm, id) => CFG[id].quote || (Tm.clip(id) || {}).quote || '';
export function clipFull(ctx, t, Tm, id, o = {}) {
  const c = Tm.clip(id), info = CFG[id]; if (!c || !info) return;
  const k = frameAt(id, t, c), fr = k ? cache.get(fpath(id, k)) : null;
  if (!fr && isAudioOnly(id)) { ctx.save(); speakerShot(ctx, t, c, id, info, o.voice || {}); ctx.restore(); return; }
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
// ---------------------------------------------------------------- AUDIO ONLY: the speaker shot (see the header)
const CJ = {}; try { for (const c of JSON.parse(fs.readFileSync(new URL('../audio/clips.json', import.meta.url), 'utf8')).clips || []) CJ[c.id] = c; } catch {}
const ENV = new Map();
// envOf(id): the cut's loudness envelope (audio/clips.json "env": 10-ms RMS, 1 = loud speech, hundredths) → { hz, shape (≈60-ms triangle
//   smoothing: the drawn print, one calm lobe per syllable), light (fast rise, ~0.1-s fall: the voice light) } or null when not audio only
function envOf(id) {
  if (ENV.has(id)) return ENV.get(id);
  const c = CJ[id]; let e = null;
  if (c && c.audio_only && c.env) {
    const raw = String(c.env).trim().split(/\s+/).map((v) => +v / 100);
    const shape = raw.map((_, i) => { let s = 0, m = 0; for (let j = -5; j <= 5; j++) { const v = raw[i + j]; if (v != null) { const w = 6 - Math.abs(j); s += v * w; m += w; } } return s / m; });
    const light = []; let y = 0; for (const v of raw) { y += (v - y) * (v > y ? .5 : .09); light.push(y); }
    e = { hz: c.env_hz || 100, shape, light };
  }
  ENV.set(id, e); return e;
}
const envAt = (arr, hz, s) => { const x = clamp(s * hz, 0, arr.length - 1), i = Math.floor(x), j = Math.min(i + 1, arr.length - 1); return arr[i] + (arr[j] - arr[i]) * (x - i); };
export const isAudioOnly = (id) => !hasFootage(id) && !!envOf(id);
// voiceBase(ctx, L, y, len, a): the voice line itself (2 px of gold light); the carrier of the shot before ends in exactly this line
export function voiceBase(ctx, L, y, len, a = 1) { if (a <= 0) return; ctx.fillStyle = rgba(GOLD.lit, .75 * clamp(a)); ctx.fillRect(L, y - 1, len, 2); }
// voicePrint(ctx, t, c, e, [L, y, len], o): the line, the print of the voice heard so far (mirrored, gold; the last ~1.8 s bright, what was
//   said before settles to a deeper gold) and the voice light at the write head. o { amp (px at loud speech), base (line alpha), light }
function voicePrint(ctx, t, c, e, [L, y0, len], o = {}) {
  const dur = c.end - c.start, s = clamp(t - c.start, 0, dur), xh = L + len * s / dur, A = o.amp ?? 112;
  const amp = (x) => A * Math.pow(clamp(envAt(e.shape, e.hz, (x - L) / len * dur), 0, 1.3), .8);
  voiceBase(ctx, L, y0, len, o.base ?? 1);
  if (xh > L + 1.5) {
    const xs = []; for (let x = L; x < xh; x += 2) xs.push(x); xs.push(xh); const as = xs.map((x) => Math.max(1, amp(x)));
    ctx.save(); ctx.beginPath(); ctx.moveTo(L, y0);
    xs.forEach((x, i) => ctx.lineTo(x, y0 - as[i])); for (let i = xs.length - 1; i >= 0; i--) ctx.lineTo(xs[i], y0 + as[i]); ctx.closePath();
    const fresh = clamp(1 - 180 / (xh - L));
    ctx.fillStyle = K.lin(ctx, L, 0, xh, 0, [[0, rgba(mixHex(GOLD.base, GOLD.shade, .55), .8)], [fresh, rgba(GOLD.base, .92)], [1, rgba(GOLD.lit, 1)]]); ctx.fill();
    ctx.clip(); ctx.globalCompositeOperation = 'lighter';   // its light gathers on the line: brightest at the centre, falling off to the edges
    ctx.fillStyle = K.lin(ctx, 0, y0 - A, 0, y0 + A, [[0, rgba(GOLD.core, 0)], [.5, rgba(GOLD.core, .3)], [1, rgba(GOLD.core, 0)]]); ctx.fillRect(L, y0 - A - 2, xh - L + 1, 2 * A + 4);
    ctx.restore();
  }
  const on = clamp(o.light ?? 1); if (on <= 0) return;
  const l = envAt(e.light, e.hz, s), br = 1 + .07 * Math.sin(t * 2.3 + .4);   // the light never stands still, even in a pause
  halo(ctx, xh, y0, (44 + 118 * Math.min(1.2, l)) * br, (.28 + .52 * Math.min(1, l)) * on, GOLD.lit, GOLD.core);
  ctx.save(); ctx.globalAlpha *= on; ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(xh, y0, 3.2 + 2.6 * Math.min(1, l), 0, 7); ctx.fill(); ctx.restore();
}
// speakerShot(ctx, t, c, id, info, v): v { ground(ctx, t) (the shot before's ground), line [L, y, len], name [name, role, x, y] (the shot
//   before's name card, drawn identically from v.nameFrom on: the carrier draws it until then), t0 (start of the carrier into this shot: the
//   line takes over from it at t0 + .5 … .72), amp }. The tag comes in once the HUD has gone (clipCover); like the lower third of the footage
//   clips, name card and tag leave with his last words (the name sinks behind its baseline), so the pull out carries only his voice.
function speakerShot(ctx, t, c, id, info, v) {
  if (v.ground) v.ground(ctx, t); else K.ground(ctx, t, { glow: [960, 600, 1000, .38], stars: 50 });
  const t0 = v.t0 ?? c.start - .8, nu = 1 - span(t, c.end - .55, c.end - .05);
  voicePrint(ctx, t, c, envOf(id), v.line || [940, 536, 840], { amp: v.amp, base: span(t, t0 + .5, t0 + .72), light: span(t, c.start - .3, c.start + .1) * (1 - span(t, c.end - .1, c.end + .4)) });
  if (v.name && t >= (v.nameFrom ?? -Infinity)) K.nameCard(ctx, v.name[0], v.name[1], v.name[2], v.name[3], nu);
  tagLine(ctx, 'AUDIO:', info.src, span(t, c.start - .1, c.start + .6) * span(nu, 0, .5), '');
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
    draw(ctx, t) { clipFull(ctx, t, Tm, id, o); } };
}
