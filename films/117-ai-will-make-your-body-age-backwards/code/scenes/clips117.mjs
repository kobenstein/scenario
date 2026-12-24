// Film 117 · the five CLIP slots C7 Zhavoronkov (ch. 2) · C4 Harvard Medical School (ch. 3) · C3 Yamanaka (ch. 3) · C6 Zhavoronkov (ch. 5) · C14 Kaeberlein (close). Taken over from film 105.
// Each clip is its own full-frame SHOT with the clip's row id, anchored on the slot of audio/timing.json (T.clip(id)); its length is the slot's
// (placeholder: the estimated length, silent; with the real clip: the cut's own length, and every shot after it moves).
// Picture: the clip frames FULL FRAME from $F117CLIPS/<id>/f00001.jpg … (30 fps, extracted by tools/clipframes.py from clips/<id>.mp4 with the
// trim of the timing file; default /tmp/claude-0/f117/clipframes/) + the lower third of the script: ORIGINAL FOOTAGE · NAME · SOURCE · DATE.
// While the slot is a placeholder (or the frames are missing): a clean QUOTE PLATE (the words line by line at reading pace, the name card,
// CLIP SLOT · … in the lower third). Nothing else changes between the two.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import * as K from '../lib/f117_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, big, caps, capsW, measure, wrap, rise, maskLine, GOLD, INK } = K;
let CFG = {}; try { CFG = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8')); } catch {}
export const CLIP_IDS = ['C7', 'C4', 'C3', 'C6', 'C14'];
const DIR = (process.env.F117CLIPS || '/tmp/claude-0/f117/clipframes/').replace(/\/?$/, '/');
const nF = new Map();
const count = (id) => { if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k) => `${DIR}${id}/f${String(k).padStart(5, '0')}.jpg`;
// AUDIO_ONLY: slots whose source picture is only a podcast still (C7, C6 = BioCentury title card): never shown full frame; the chunk around
// the slot draws its own voice plate (C7: scenes/c06.mjs, shot 2.34 runs through the slot · C6: scenes/c13.mjs, shot 5.28 runs through the
// slot), so clips117 neither draws nor counts it
export const AUDIO_ONLY = new Set(['C7', 'C6']);
const real = (Tm, id) => { const c = Tm.clip(id); return !AUDIO_ONLY.has(id) && !!c && !c.placeholder && count(id) > 0; };
const frameAt = (Tm, id, t, c) => { if (!real(Tm, id)) return 0; const n = count(id); return Math.max(1, Math.min(n, Math.floor((t - c.start) * 30 + 1e-6) + 1)); };
const cache = new Map();
export const hasFootage = (Tm, id) => real(Tm, id);
export async function prepareClipFrames(Tm, t) {
  for (const id of CLIP_IDS) {
    const c = Tm.clip(id); if (!c || t < c.start - 1.2 || t > c.end + 1.5) continue;
    const k = frameAt(Tm, id, t, c); if (!k) continue; const f = fpath(id, k); if (cache.has(f)) continue;
    if (cache.size > 24) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
// how much a clip with real footage covers the frame at t (the HUD hides under it)
export function clipCover(t, Tm) {
  let k = 0; for (const id of CLIP_IDS) { const c = Tm.clip(id); if (c && real(Tm, id)) k = Math.max(k, span(t, c.start - .6, c.start - .1) * (1 - span(t, c.end + .15, c.end + .7))); }
  return k;
}
const info = (id) => { const c = CFG[id] || {}; return { speaker: c.speaker || id, role: c.role || '', quote: c.transcript || '', lower: c.lower_third || `ORIGINAL FOOTAGE · ${(c.speaker || id).toUpperCase()}` }; };
// the quote plate (placeholder): the words rise one after another over the slot (all on screen 1.4 s before the end), the name card under them
function plate(ctx, t, c, I) {
  const t0 = c.start, t1 = c.end, dur = t1 - t0;
  K.ground(ctx, t, { glow: [960, 450, 1100, .42], stars: 50, seed: I.speaker.length });
  K.dust(ctx, 5, 60, 960, 450, 900, 360, t, .5);
  const words = I.quote.split(' '), N = words.length, size = N > 34 ? 50 : N > 24 ? 56 : 62, wmax = 1500, lines = wrap(I.quote, size, wmax), lh = size * 1.24;
  const y0 = 372 - (lines.length - 3) * lh * .5, a = t0 + .4, b = Math.max(a + .5, t1 - 1.4);
  K.T(ctx, '“', 960 - Math.min(wmax, measure(lines[0], size, true)) / 2 - 46, y0 + 14, { size: 150, serif: true, col: GOLD.lit, a: .55 * span(t, t0 - .2, t0 + .5) });
  let n = 0;
  lines.forEach((ln, i) => { const lw = measure(ln, size, true); let xx = 960 - lw / 2;
    for (const wd of ln.split(' ')) { const tw = lerp(a, b, n / Math.max(1, N - 1)), k = span(t, tw - .12, tw + .38); if (k > 0) maskLine(ctx, [[wd, 0]], xx, y0 + i * lh, size, rise(k), { glow: true }); xx += measure(wd + ' ', size, true); n++; } });
  const yb = Math.min(700, y0 + lines.length * lh + 70), nu = span(t, t0 + .1, t0 + .9);
  if (nu > 0) { const kk = rise(nu); ctx.fillStyle = rgba(GOLD.lit, .85 * kk); ctx.fillRect(960 - 60 * kk, yb - 44, 120 * kk, 3);
    big(ctx, I.speaker, 960, yb + 14, 50, nu, { align: 'center' });
    caps(ctx, I.lower.replace(/^ORIGINAL FOOTAGE · /, 'CLIP SLOT · '), 960, yb + 58, span(nu, .25, 1), { size: 19, col: GOLD.lit, align: 'center', spacing: .14 }); }
  ctx.fillStyle = rgba(P.cream, .22); ctx.fillRect(760, 812, 400, 2); ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(760, 812, 400 * clamp((t - t0) / dur), 2);
}
export function clipFull(ctx, t, Tm, id, o = {}) {   // o.scrim: strength of the dark scrim under the lower third (1; bright footage like C4's white studio needs more)
  const c = Tm.clip(id), I = { ...info(id), ...(o.lower ? { lower: o.lower } : {}) }; if (!c) return;   // o.lower: the builder's checked lower third (overrides clips_cfg)
  const k = frameAt(Tm, id, t, c), fr = k ? cache.get(fpath(id, k)) : null;
  ctx.save(); ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (fr) { const s = Math.max(W / fr.width, H / fr.height); ctx.drawImage(fr, W / 2 - fr.width * s / 2, H / 2 - fr.height * s / 2, fr.width * s, fr.height * s); }
  else plate(ctx, t, c, I);
  if (fr) {   // lower third of the script: ORIGINAL FOOTAGE (gold) · NAME · SOURCE · DATE (cream), bottom left above the subtitles
    const lu = span(t, c.start + .25, c.start + 1.0) * (1 - span(t, c.end - .55, c.end - .05));
    if (lu > 0) {
      ctx.fillStyle = K.lin(ctx, 0, 560, 0, 860, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', Math.min(.92, .6 * (o.scrim ?? 1)) * lu)]]); ctx.fillRect(-W, 560, W * 3, H);
      const x = 120, y = 772, kk = rise(lu), parts = I.lower.split(' · ').filter((q) => q.toUpperCase() !== I.speaker.toUpperCase()), head = parts.shift();   // the name stands big above: not twice
      // a soft elliptical scrim behind name + caps line, so the lower third stays legible over busy footage (busy footage)
      const tw = 10 + capsW(head, 20, .16) + capsW('· ' + parts.join(' · '), 20, .14), cx = x + tw * .4, cy = y + 10, ry = 125, rx = tw * .6 + 260;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(rx / ry, 1);
      const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, ry);
      sg.addColorStop(0, rgba('#05070f', Math.min(.9, .42 * (o.scrim ?? 1)) * lu)); sg.addColorStop(.55, rgba('#05070f', Math.min(.8, .32 * (o.scrim ?? 1)) * lu)); sg.addColorStop(1, rgba('#05070f', 0));
      ctx.fillStyle = sg; ctx.fillRect(-ry, -ry, ry * 2, ry * 2); ctx.restore();
      ctx.fillStyle = rgba(GOLD.lit, kk); ctx.fillRect(x - 26, y - 46, 5, 96 * kk);
      big(ctx, I.speaker, x, y, 52, lu);
      caps(ctx, head, x + 2, y + 44, span(lu, .2, 1), { size: 20, col: GOLD.lit, spacing: .16 });
      caps(ctx, '· ' + parts.join(' · '), x + 10 + capsW(head, 20, .16), y + 44, span(lu, .3, 1), { size: 20, col: P.cream, spacing: .14 });
    }
  }
  ctx.restore();
}
// the shot of clip id; out = PULL back into a rect of the next shot (o.into = [x, y, w], 16:9)
export function clipShot(Tm, R, id, nextId, o = {}) {
  const c = Tm.clip(id); if (!c) return null;
  const lead = Math.max(.3, Math.min(.8, (R[nextId] ?? c.end + .6) - c.end)), into = o.into || [720, 360, 480];
  return { id, clip: true, out: { k: 'pull', lead, dur: lead + .55, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 12, win: [into[0], into[1], into[2], into[2] * 9 / 16] },
    draw(ctx, t) { clipFull(ctx, t, Tm, id, o); } };
}
// the clip shots. Entry: the shot BEFORE the clip ends with a PORTAL into an object (name card frame, lab window, the folded promise note,
// the envelope) – that out is set in its chunk, by its builder. Exit: the clip PULLS back into `into` = [x, y, w] (16:9) of the shot AFTER
// it, which must draw a matching frame/object there at its start (the builder of that chunk sets the rect here). No dissolve, ever.
export default async function clips117(Tm, R) {
  return [
    // C7: AUDIO_ONLY, drawn by c06 (voice plate inside shot 2.34, no clip shot, no cut)
    clipShot(Tm, R, 'C4', '3.26', { into: [800, 200, 500], scrim: 1.9 }),   // B2 c08 S26: 3.26 MICE, NOT PEOPLE: the lab window F1 (white studio footage: stronger scrim)
    clipShot(Tm, R, 'C3', '3.38', { into: [1050, 330, 400] }),    // B2 c09: C3 pulls back into the opened promise note (S38 folds it shut: NEVER NEEDED); lower third bottom LEFT, the footage's Nobel logo sits bottom RIGHT
    // C6: AUDIO_ONLY, drawn by c13 (voice plate inside shot 5.28; its voice line flattens into the time axis of 5.32, c14: a matched cut)
    clipShot(Tm, R, 'C14', '6.14', { into: [760, 260, 400], lower: 'ORIGINAL FOOTAGE · MATT KAEBERLEIN · OPTISPAN PODCAST · 11 MARCH 2025' }),   // critic c12–c16: same wording as the HUD tag 6.06 and clips-kandidaten (Optispan, 11.3.2025)   // B3 c15: pulls back into the window of ONE envelope (6.14 ONE BODY); role/source/date checked in skript/clips-kandidaten.json (Optispan channel, 11.3.2025)
  ];
}
