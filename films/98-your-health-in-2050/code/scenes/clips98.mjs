// Film 98 · the three INTERVIEW CLIPS (real footage, the person speaks): C1 Demis Hassabis (c01, LEAD) · C2 Devi Shetty (c04, B1) ·
// C3 Tedros Adhanom Ghebreyesus (c08, B3). (Q1 Binagwaho is NOT a clip: a written quote, quoteCard98, read by the narrator, c06.)
// Each clip is its own SHOT with the clip's row id ('C1' …), anchored on the clip slot of audio/timing.json (kind 'clip', T.clip(id)); the
// clip's sound sits in the mix (audio agent), its words in the subtitles. The slots are PLACEHOLDERS today (7 / 9 / 8 s) and change length when
// the real cuts arrive: never write a clip's seconds into a shot, always T.clip(id) / the next row.
// Picture: the clip frames FULL FRAME from $F98CLIPS/<id>/f00001.jpg … (30 fps, 1920×1080, extracted by tools/final.sh with the same trim as the
// sound; default /tmp/claude-0/f98/clipframes/). While they are missing: a PLACEHOLDER plate (night ground, speaker name, progress line).
// Over the footage, house style (kit: footageTag, lowerThird): a small tag top left ORIGINAL FOOTAGE · SOURCE (where the HUD tag sits; the HUD hides
// during a clip) and a lower third NAME · ROLE bottom left, above the subtitle band (everything at y < 850). Speaker data: META below (the
// on-screen wording, checked against skript/faktencheck.md), falling back to audio/clips_cfg.json.
// Carriers: openFn(rect) = the clip opens out of a 16:9 rect of the shot before (a name card / a frame); out of the clip a PULL into a rect of
// the shot after (clipShot's out, timed so it starts exactly when the clip ends and lands on the next row).
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import * as K from '../lib/f98_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, big, caps, capsW, measure, GOLD, INK } = K;
export const CFG = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8'));
export const CLIP_IDS = ['C1', 'C2', 'C3'];
// on-screen wording (faktencheck: the Cleo Abram interview is 7 Apr 2026; Shetty founded Narayana Health and is its chairman)
export const META = {
  C1: { speaker: 'Demis Hassabis', role: 'CEO, Isomorphic Labs', src: 'Cleo Abram · Apr 2026' },
  C2: { speaker: 'Devi Shetty', role: 'Founder & Chairman, Narayana Health', src: 'MyGov India · Sept 2025' },
  C3: { speaker: 'Tedros Adhanom Ghebreyesus', role: 'Director-General, WHO', src: 'WHO · 20 May 2025' },
};
const info = (id) => ({ ...(CFG[id] || {}), ...(META[id] || {}) });
const DIR = (process.env.F98CLIPS || '/tmp/claude-0/f98/clipframes/').replace(/\/?$/, '/');
const nF = new Map();
const count = (id) => { if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k) => `${DIR}${id}/f${String(k).padStart(5, '0')}.jpg`;
const frameAt = (id, t, c) => { const n = count(id); return n ? Math.max(1, Math.min(n, Math.floor((t - c.start) * 30 + 1e-6) + 1)) : 0; };
const cache = new Map();
export const hasFootage = (id) => count(id) > 0;
// film.prepare(t): load the frame each clip needs at t (±1 s around its slot) before the synchronous draw
export async function prepareClipFrames(Tm, t) {
  for (const id of CLIP_IDS) {
    const c = Tm.clip(id); if (!c || t < c.start - 1.2 || t > c.end + 1.5) continue;
    const k = frameAt(id, t, c); if (!k) continue; const f = fpath(id, k); if (cache.has(f)) continue;
    if (cache.size > 24) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
// clip visibility 0..1 around the slots (the HUD hides while a clip runs)
export function clipCover(t, Tm) {
  let k = 0; for (const id of CLIP_IDS) { const c = Tm.clip(id); if (c) k = Math.max(k, span(t, c.start - .6, c.start - .1) * (1 - span(t, c.end + .15, c.end + .7))); }
  return k;
}
// the full-frame picture of clip id at t (footage or placeholder) + its tag and lower third
export function clipFull(ctx, t, Tm, id) {
  const c = Tm.clip(id), m = info(id); if (!c || !m.speaker) return;
  const k = frameAt(id, t, c), fr = k ? cache.get(fpath(id, k)) : null;
  ctx.save();
  ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (fr) { const s = Math.max(W / fr.width, H / fr.height); ctx.drawImage(fr, W / 2 - fr.width * s / 2, H / 2 - fr.height * s / 2, fr.width * s, fr.height * s); }
  else {   // placeholder plate: same layout, so the timing and the overlays can be checked before the footage exists
    K.ground(ctx, t, { glow: [960, 470, 1000, .45], stars: 30 });
    big(ctx, m.speaker, 960, 470, 96, 1, { align: 'center' });
    caps(ctx, `PLACEHOLDER · ${id} · THE ORIGINAL FOOTAGE GOES HERE`, 960, 540, 1, { size: 22, col: GOLD.lit, align: 'center', spacing: .16 });
    ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(560, 580, 800 * clamp((t - c.start) / (c.end - c.start)), 3);
  }
  // a soft shade under the lower third (keeps the cream type readable on any footage) and under the tag
  const lu = span(t, c.start + .25, c.start + 1.0) * (1 - span(t, c.end - .55, c.end - .05));
  if (lu > 0) {
    ctx.fillStyle = K.lin(ctx, 0, 600, 0, 880, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .62 * lu)]]); ctx.fillRect(-W, 600, W * 3, H);   // runs on to the bottom (no edge under the subtitles)
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, 150, [[0, rgba('#05070f', .62 * lu)], [1, rgba('#05070f', 0)]]); ctx.fillRect(-W, -H, W * 3, H + 160);
    K.lowerThird(ctx, m.speaker, m.role, lu);
    K.footageTag(ctx, m.src, span(lu, .3, 1));
  }
  ctx.restore();
}
// openFn(rect): carrier INTO a clip shot. rect = [x, y, w] of shot A (16:9 is kept): the clip picture opens out of it to full frame; A stays live behind.
export function openFn([x, y, w]) {
  const h = w * 9 / 16;
  return (ctx, u, dA, dB) => {
    const e = quartIO(clamp(u)), rx = lerp(x, 0, e), ry = lerp(y, 0, e), rw = lerp(w, W, e), rh = lerp(h, H, e);
    dA(ctx);
    ctx.save(); ctx.fillStyle = rgba(P.night0, .45 * Math.sin(Math.PI * clamp(u))); ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = clamp(u * 5); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 10 * (1 - e)); ctx.clip();
    ctx.transform(rw / W, 0, 0, rh / H, rx, ry); dB(ctx); ctx.restore();
    if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .85 * (1 - e)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 10 * (1 - e)); ctx.stroke(); ctx.restore(); }
  };
}
// clipShot(Tm, R, id, nextId, o): the shot of clip id. o.into = [x, y, w] 16:9 rect of the next shot the clip pulls back into (default centre).
// The pull starts when the clip ends (lead = next row - clip end) and finishes .3 s after the next row starts: no frozen frame, no empty frame.
export function clipShot(Tm, R, id, nextId, o = {}) {
  const c = Tm.clip(id); if (!c) throw new Error(`clip ${id} not in the timing file (audio/rerun.sh writes it)`);
  const lead = Math.max(.3, R[nextId] - c.end), into = o.into || [720, 400, 480];
  return { id, clip: true, out: { k: 'pull', lead, dur: lead + .3, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 10, win: [into[0], into[1], into[2], into[2] * 9 / 16] },
    draw(ctx, t) { clipFull(ctx, t, Tm, id); } };
}
// cont(shot, id, R, Tm): the same shot again from row id on (after a clip interrupted it); the helpers keep the original shot's start, so
// phrase lookups and fades written against the first part still work.
export function cont(shot, id, R, Tm, o = {}) {
  const a0 = R[shot.id];
  return { ...shot, id, ...o, draw(ctx, t, s) { shot.draw(ctx, t, { ...s, a: a0, w: (ph, nth = 0) => Tm.G(ph, nth, a0 - 1.5), we: (ph, nth = 0) => Tm.GE(ph, nth, a0 - 1.5) }); } };
}
