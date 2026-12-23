// Film 113 · the one CLIP slot C1 Sam Altman, Stanford GSB, 21 Oct 2026 (station 2, after 2.79; in: P2.37 portal into the phone screen, out: pull into the TUE tile of P3.01).
// Each clip is its own full-frame SHOT with the clip's row id, anchored on the slot of audio/timing.json (T.clip(id)); its length is the slot's
// (placeholder: the estimated length, silent; with the real clip: the cut's own length, and every shot after it moves).
// Picture: the clip frames FULL FRAME from $F113CLIPS/<id>/f00001.jpg … (30 fps, extracted by tools/clipframes.py from clips/<id>.mp4 with the
// trim of the timing file; default /tmp/claude-0/f113/clipframes/) + the lower third of the script: ORIGINAL FOOTAGE · NAME · SOURCE · DATE.
// While the slot is a placeholder (or the frames are missing): a clean QUOTE PLATE (the words line by line at reading pace, the name card,
// CLIP SLOT · … in the lower third). Nothing else changes between the two.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import { execFileSync } from 'node:child_process';
import * as K from '../lib/f113_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, big, caps, capsW, measure, wrap, rise, maskLine, GOLD, INK } = K;
let CFG = {}; try { CFG = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8')); } catch {}
export const CLIP_IDS = ['C1'];
const DIR = (process.env.F113CLIPS || '/tmp/claude-0/f113/clipframes/').replace(/\/?$/, '/');
const nF = new Map();
const count = (id) => { if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k) => `${DIR}${id}/f${String(k).padStart(5, '0')}.jpg`;
// footage = frames exist (extracted from clips/<id>.mp4 by tools/clipframes.py, or here once by ensureFrames when only the mp4 is there)
const real = (Tm, id) => !!Tm.clip(id) && count(id) > 0;
const CLIPDIR = new URL('../../clips/', import.meta.url).pathname;
const tried = new Set();
function ensureFrames(Tm, id) {   // clips/C1.mp4 present but no frames yet: extract the slot length from cfg.in at 30 fps (centre crop to 16:9)
  if (tried.has(id) || count(id) > 0) return; tried.add(id);
  const c = Tm.clip(id), f = CLIPDIR + ((CFG[id] || {}).file || id + '.mp4'); if (!c || !fs.existsSync(f)) return;
  fs.mkdirSync(DIR + id, { recursive: true });
  try { execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String((CFG[id] || {}).in || 0), '-i', f, '-an', '-vf', 'fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1', '-q:v', '3', '-frames:v', String(Math.round((c.end - c.start) * 30)), DIR + id + '/f%05d.jpg']); } catch (e) { console.warn('[clips] ffmpeg failed for ' + f); }
  nF.delete(id);
}
const frameAt = (Tm, id, t, c) => { if (!real(Tm, id)) return 0; const n = count(id); return Math.max(1, Math.min(n, Math.floor((t - c.start) * 30 + 1e-6) + 1)); };
const cache = new Map();
export const hasFootage = (Tm, id) => real(Tm, id);
export async function prepareClipFrames(Tm, t) {
  for (const id of CLIP_IDS) {
    const c = Tm.clip(id); if (!c || t < c.start - 1.2 || t > c.end + 1.5) continue;
    ensureFrames(Tm, id);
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
// the lower third of the script (MOTION §15): line 1 NAME · ROLE, line 2 ORIGINAL FOOTAGE · SOURCE, DATE
const LOWER = { C1: ['SAM ALTMAN · CEO, OPENAI', 'ORIGINAL FOOTAGE · STANFORD GSB, OCT 2026'] };
const info = (id) => { const c = CFG[id] || {}; return { speaker: c.speaker || id, role: c.role || '', quote: c.transcript || '', lines: LOWER[id] || [(c.speaker || id).toUpperCase(), 'ORIGINAL FOOTAGE'] }; };
// the dark placeholder card (no footage yet): a 16:9 screen in the night, the slot clock running along its bottom edge, the quote faint inside
function card(ctx, t, c, I, id) {
  K.night(ctx, t, { glow: [960, 420, 1000, .3], stars: 30, seed: 11 });
  const x = 360, y = 150, w = 1200, h = 675, u = clamp((t - c.start) / (c.end - c.start));
  ctx.fillStyle = '#04060c'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = rgba(P.cream, .14); ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = rgba(GOLD.lit, .5); ctx.fillRect(x, y + h - 3, w * u, 3);
  caps(ctx, `CLIP SLOT ${id} · ${(c.end - c.start).toFixed(0)} S · FOOTAGE PENDING`, 960, y + 70, 1, { size: 18, col: INK.sub, align: 'center', spacing: .16 });
  const lines = wrap(I.quote, 40, 960).slice(0, 5);
  lines.forEach((ln, i) => big(ctx, ln, 960, y + 230 + i * 54, 40, span(t, c.start + .2 + i * .25, c.start + .9 + i * .25), { align: 'center', col: rgba(P.cream, .34) }));
}
// the lower third: gold bar, NAME · ROLE (cream), ORIGINAL FOOTAGE · SOURCE (gold caps), bottom left over a soft scrim
function lowerThird(ctx, t, c, I) {
  const lu = span(t, c.start + .25, c.start + 1.0) * (1 - span(t, c.end - .55, c.end - .05)); if (lu <= 0) return;
  ctx.fillStyle = K.lin(ctx, 0, 600, 0, 960, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .65 * lu)]]); ctx.fillRect(-W, 600, W * 3, H);
  const x = 140, y = 840, kk = rise(lu), tw = Math.max(capsW(I.lines[0], 56, .08), capsW(I.lines[1], 30, .14));   // R2: name 56 px, source 30 px (phone-readable)
  ctx.save(); ctx.translate(x + tw * .45, y + 10); ctx.scale((tw * .6 + 240) / 120, 1.3);
  const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, 120); sg.addColorStop(0, rgba('#05070f', .45 * lu)); sg.addColorStop(1, rgba('#05070f', 0));
  ctx.fillStyle = sg; ctx.fillRect(-120, -120, 240, 240); ctx.restore();
  ctx.fillStyle = rgba(GOLD.lit, kk); ctx.fillRect(x - 30, y - 54, 7, 120 * kk);
  caps(ctx, I.lines[0], x, y, lu, { size: 56, col: P.cream, spacing: .08 });
  caps(ctx, I.lines[1], x + 2, y + 54, span(lu, .25, 1), { size: 30, col: GOLD.lit, spacing: .14 });
}
export function clipFull(ctx, t, Tm, id) {
  const c = Tm.clip(id), I = info(id); if (!c) return;
  const k = frameAt(Tm, id, t, c), fr = k ? cache.get(fpath(id, k)) : null;
  ctx.save(); ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (fr) { const s = Math.max(W / fr.width, H / fr.height); ctx.drawImage(fr, W / 2 - fr.width * s / 2, H / 2 - fr.height * s / 2, fr.width * s, fr.height * s); }
  else card(ctx, t, c, I, id);
  lowerThird(ctx, t, c, I);
  ctx.restore();
}
// the shot of clip id; out = PULL back into a rect of the next shot (o.into = [x, y, w], 16:9)
export function clipShot(Tm, R, id, nextId, o = {}) {
  const c = Tm.clip(id); if (!c) return null;
  const lead = Math.max(.3, Math.min(.8, (R[nextId] ?? c.end + .6) - c.end)), into = o.into || [720, 360, 480];
  return { id, clip: true, out: { k: 'pull', lead, dur: lead + .55, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 12, win: [into[0], into[1], into[2], into[2] * 9 / 16] },
    draw(ctx, t) { clipFull(ctx, t, Tm, id); } };
}
export default async function clips113(Tm, R) {
  return [
    clipShot(Tm, R, 'C1', '2.80', { into: [884, 452, 152] }),   // the TUE tile of P3.01 (P3 sets the exact rect when it builds P3.01)
  ];
}
