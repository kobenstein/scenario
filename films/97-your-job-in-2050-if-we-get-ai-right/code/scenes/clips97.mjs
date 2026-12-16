// Film 97 · the four INTERVIEW CLIPS (real footage, full frame, like #95): C3 Juliet Schor (c03) · C1 Daron Acemoglu (c06) ·
// C6 Duncan Crabtree-Ireland (c06) · C5 Michael Sandel (c08). Each clip is its own SHOT with the clip's row id ('C3' …), anchored on the clip
// slot of audio/timing.json (kind 'clip', T.clip(id)); the clip's sound sits in the mix (audio/rerun.sh CLIPDIR), its words in the subtitles.
// Picture: the clip frames FULL FRAME from $F97CLIPS/<id>/f00001.jpg … (30 fps, extracted by tools/final.sh with the same trim as the sound;
// default /tmp/claude-0/f97/clipframes/): 16:9 sources as 1920×1080; a VERTICAL source (C1, a 1080×1920 phone video) keeps its own size and
// gets b00001.jpg … (a tiny blurred copy) for the fill: PIC.crop below picks the part shown (above its own burned-in captions) as a plate at
// full film height, centred on the night ground over that soft fill, its sides feathered; the type then sits in the left margin.
// While the frames are missing: a PLACEHOLDER plate (night ground, speaker name, progress line).
// Over the footage, house style: a small tag top left ORIGINAL FOOTAGE · SOURCE (where the HUD tag sits; the HUD hides during a clip) and a
// lower third NAME · ROLE bottom left, above the subtitle band (everything at y < 850). Speaker data: audio/clips_cfg.json (speaker, role, src;
// owned by the audio agent), FALLBACK below if a key is missing. Per-clip picture notes: PIC below.
// Carriers: openFn(rect) = the clip opens out of a 16:9 rect of the shot before (a name plate, a screen); out of the clip a PULL into a rect of
// the shot after (clipShot's out, timed so it starts exactly when the clip ends and lands on the next row).
import fs from 'node:fs';
import { loadImage, createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f97_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, smooth, sineIO, quartIO, big, caps, capsW, measure, GOLD, INK } = K;
export const CLIP_IDS = ['C3', 'C1', 'C6', 'C5'];
const FALLBACK = {
  C3: { speaker: 'Juliet Schor', role: 'Economist and sociologist, Boston College', src: 'No Small Endeavor podcast · Jun 2025' },
  C1: { speaker: 'Daron Acemoglu', role: 'Economist, MIT · Nobel Prize in Economics 2024', src: 'MIT Stone Center · Jun 2026' },
  C6: { speaker: 'Duncan Crabtree-Ireland', role: 'National Executive Director & Chief Negotiator, SAG-AFTRA', src: 'Speech at the AFL-CIO convention · Jun 2026' },
  C5: { speaker: 'Michael Sandel', role: 'Political philosopher, Harvard', src: 'LSE School of Public Policy · Sep 2020' },
};
const readCfg = () => { try { return JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8')); } catch { return {}; } };
const RAW = readCfg();
export const CFG = Object.fromEntries(CLIP_IDS.map((id) => [id, { ...FALLBACK[id], ...(RAW[id] && RAW[id].speaker ? RAW[id] : {}) }]));
// picture notes per real cut (16 Dec 2026; the cut itself = audio/clips_cfg.json in/out, the same for sound and picture):
//   crop [x, y, w, h] of a vertical source: the part shown. C1 = a 1080×1920 phone video with its own burned-in captions in a box at
//        y 1245–1360 for the whole clip: keep x 82–997, y 0–1220 (3:4, head and chest, the captions never show; ours are burned in below).
//   in   s into the cut where the PICTURE starts: C6 frames 1–7 are a wide stage shot (AFL-CIO stage, audience) before the camera cuts
//        to him on frame 8. The sound runs from 0; the shot before holds on .23 s longer (clipShot pre), the opening carrier shows frame 8.
//   lowerThird false / tagX: C5 carries LSE's own lower third (PROFESSOR MICHAEL SANDEL, HARVARD, 0.13–5.3 s, red LSE box x 54–195,
//        bar y 870–1012) and LSE's logo top left (x 50–197, y 45–190): no second name card (D.01–D.03 named him just before), our tag starts
//        right of the logo; the subtitles step up above LSE's bar while it shows (audio/clips_cfg.json C5 sub_raise_until, subs.py).
export const PIC = { C1: { crop: [82, 0, 915, 1220] }, C6: { in: 7 / 30 }, C5: { lowerThird: false, tagX: 232, barTop: 866, barOut: [4.3, 5.3] } };
// the lifted subtitles (audio/clips.json sub_raise_until, set by audio/clips_cfg.json): from the slot start until the first cue at its normal
// place, a soft shade sits behind them (readable over a white shirt) and ends at the top edge of the footage's own bar (PIC barTop)
const readClips = () => { try { return Object.fromEntries(JSON.parse(fs.readFileSync(new URL('../audio/clips.json', import.meta.url), 'utf8')).clips.map((c) => [c.id, c])); } catch { return {}; } };
const CLJ = readClips();
const liftEnd = (id) => { const c = CLJ[id], u = c && c.sub_raise_until; if (!u) return 0; const nx = (c.cues || []).map((q) => q[0]).filter((x) => x >= u); return nx.length ? Math.min(...nx) : u; };
const pic = (id) => PIC[id] || {};
const kMin = (id) => Math.round((pic(id).in || 0) * 30) + 1;   // the first frame the picture shows
const DIR = (process.env.F97CLIPS || '/tmp/claude-0/f97/clipframes/').replace(/\/?$/, '/');
const nF = new Map();
const count = (id) => { if (!nF.has(id)) { let n = 0; try { n = fs.readdirSync(DIR + id).filter((f) => /^f\d{5}\.jpg$/.test(f)).length; } catch {} nF.set(id, n); } return nF.get(id); };
const fpath = (id, k, p = 'f') => `${DIR}${id}/${p}${String(k).padStart(5, '0')}.jpg`;
const frameAt = (id, t, c) => { const n = count(id); return n ? Math.max(Math.min(kMin(id), n), Math.min(n, Math.floor((t - c.start) * 30 + 1e-6) + 1)) : 0; };
const cache = new Map();
export const hasFootage = (id) => count(id) > 0;
// film.prepare(t): load the frame each clip needs at t (±1 s around its slot) before the synchronous draw (+ the blurred fill of a vertical clip)
export async function prepareClipFrames(Tm, t) {
  for (const id of CLIP_IDS) {
    const c = Tm.clip(id); if (!c || t < c.start - 1.2 || t > c.end + 1.5) continue;
    const k = frameAt(id, t, c); if (!k) continue;
    for (const f of [fpath(id, k), ...(pic(id).crop ? [fpath(id, k, 'b')] : [])]) {
      if (cache.has(f) || !fs.existsSync(f)) continue;
      if (cache.size > 24) cache.delete(cache.keys().next().value);
      cache.set(f, await loadImage(fs.readFileSync(f)));
    }
  }
}
// a vertical clip as a plate: crop [x, y, w, h] of the source at full film height, centred; the sides feathered into whatever is behind
// (one offscreen canvas, made once and reused)
let PLC = null;
const FEATHER = 64;
function plate(ctx, fr, crop, x, y, w, h) {
  if (!PLC || PLC.width !== w || PLC.height !== h) PLC = createCanvas(w, h);
  const o = PLC.getContext('2d');
  o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, w, h); o.drawImage(fr, crop[0], crop[1], crop[2], crop[3], 0, 0, w, h);
  o.globalCompositeOperation = 'destination-in';
  const g = o.createLinearGradient(0, 0, w, 0), f = FEATHER / w;
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(f, 'rgba(0,0,0,1)'); g.addColorStop(1 - f, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  o.fillStyle = g; o.fillRect(0, 0, w, h); o.globalCompositeOperation = 'source-over';
  ctx.drawImage(PLC, x, y);
}
// the plate rect of a vertical clip on screen: [x, y, w, h] (full height, centred)
export const plateRect = (id) => { const c = pic(id).crop; if (!c) return null; const w = Math.round(c[2] * H / c[3]); return [Math.round((W - w) / 2), 0, w, H]; };
// clip visibility 0..1 around the slots (the HUD hides while a clip runs)
export function clipCover(t, Tm) {
  let k = 0; for (const id of CLIP_IDS) { const c = Tm.clip(id); if (c) k = Math.max(k, span(t, c.start - .6, c.start - .1) * (1 - span(t, c.end + .15, c.end + .7))); }
  return k;
}
// the full-frame picture of clip id at t (footage or placeholder) + its tag and lower third
export function clipFull(ctx, t, Tm, id) {
  const c = Tm.clip(id), info = CFG[id], pc = pic(id); if (!c || !info) return;
  const k = frameAt(id, t, c), fr = k ? cache.get(fpath(id, k)) : null, vert = !!(fr && pc.crop && fr.height > fr.width);
  ctx.save();
  ctx.fillStyle = '#05070f'; ctx.fillRect(-W, -H, W * 3, H * 3);
  if (vert) {   // a vertical source: night ground, the same footage blurred and sunk into it, the plate in the middle at full height
    K.ground(ctx, t, { glow: [960, 500, 1150, .42], stars: 0 });
    const fb = cache.get(fpath(id, k, 'b')), [cx, cy, cw, ch] = pc.crop;
    if (fb) {
      const q = fb.width / fr.width, s = Math.max(W / cw, H / ch) * 1.04;   // cover the frame with the plate's own picture
      ctx.save(); ctx.globalAlpha *= .4; ctx.drawImage(fb, cx * q, cy * q, cw * q, ch * q, W / 2 - cw * s / 2, H / 2 - ch * s / 2, cw * s, ch * s); ctx.restore();   // *= : inside a carrier (openFn fade-in, pull fade-out) the fill must fade with the plate
      ctx.fillStyle = rgba(P.night0, .42); ctx.fillRect(-W, -H, W * 3, H * 3);
    }
    const [px, py, pw, ph] = plateRect(id);
    ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(px + 30, py, pw - 60, ph);   // a dark bed under the feathered edges (a soft shadow line between plate and fill)
    plate(ctx, fr, pc.crop, px, py, pw, ph);
  } else if (fr) { const s = Math.max(W / fr.width, H / fr.height); ctx.drawImage(fr, W / 2 - fr.width * s / 2, H / 2 - fr.height * s / 2, fr.width * s, fr.height * s); }
  else {   // placeholder plate: same layout, so the timing and the overlays can be checked before the footage exists
    K.ground(ctx, t, { glow: [960, 470, 1000, .45], stars: 30 });
    big(ctx, info.speaker, 960, 470, 96, 1, { align: 'center' });
    caps(ctx, `PLACEHOLDER · ${id} · THE ORIGINAL FOOTAGE GOES HERE`, 960, 540, 1, { size: 22, col: GOLD.lit, align: 'center', spacing: .16 });
    ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(560, 580, 800 * clamp((t - c.start) / (c.end - c.start)), 3);
  }
  // pulling out (clipShot's pull starts at c.end = last word + .25 s): the footage sinks into the night as the last word ends, so a bright
  // picture (C5) does not flash away in the fast first half of the pull (smooth.py LURCH)
  const sink = .6 * smooth(span(t, c.end - .3, c.end + .35));
  if (sink > 0) { ctx.fillStyle = rgba('#05070f', sink); ctx.fillRect(-W, -H, W * 3, H * 3); }
  const le = liftEnd(id);
  if (le && fr && pc.barTop) {   // lifted subtitles: a soft shade behind them, down to the top edge of the footage's own bar
    const a = span(t, c.start, c.start + .35) * (1 - span(t, c.start + le - .3, c.start + le + .1));
    if (a > 0) {
      ctx.fillStyle = K.lin(ctx, 0, pc.barTop - 190, 0, pc.barTop, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .5 * a)]]); ctx.fillRect(-W, pc.barTop - 190, W * 3, 190);
      const g = pc.barOut ? span(t, c.start + pc.barOut[0], c.start + pc.barOut[1]) : 0;   // once the bar has gone, the shade gets a soft lower edge
      if (g > 0) { ctx.fillStyle = K.lin(ctx, 0, pc.barTop, 0, pc.barTop + 150, [[0, rgba('#05070f', .5 * a * g)], [1, rgba('#05070f', 0)]]); ctx.fillRect(-W, pc.barTop, W * 3, 150); }
    }
  }
  // a soft shade under the lower third (keeps the cream type readable on any footage) and under the tag
  const c0 = c.start + (pc.in || 0), lu = span(t, c0 + .25, c0 + 1.0) * (1 - span(t, c.end - .55, c.end - .05));
  if (lu > 0) {
    const lt = pc.lowerThird !== false;
    if (lt) { ctx.fillStyle = K.lin(ctx, 0, 600, 0, 880, [[0, rgba('#05070f', 0)], [1, rgba('#05070f', .62 * lu)]]); ctx.fillRect(-W, 600, W * 3, H); }   // runs on to the bottom (no edge under the subtitles)
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, 150, [[0, rgba('#05070f', .62 * lu)], [1, rgba('#05070f', 0)]]); ctx.fillRect(-W, -H, W * 3, H + 160);
    const tg = span(lu, .3, 1), tx = pc.tagX ?? 104, src = info.src.toUpperCase();
    if (vert) {   // the type stays in the left margin of the plate: role and source on their own lines
      const x = 110, y = 750, roles = String(info.role).toUpperCase().split(' · '), kk = K.rise(lu);
      ctx.fillStyle = rgba(GOLD.lit, kk); ctx.fillRect(x - 26, y - 46, 5, (92 + 28 * (roles.length - 1)) * kk);
      big(ctx, info.speaker, x, y, 52, lu);
      roles.forEach((r, i) => caps(ctx, r, x + 2, y + 44 + 28 * i, span(lu, .2 + .1 * i, 1), { size: 20, col: P.cream, spacing: .14 }));
      ctx.save(); ctx.globalAlpha *= tg; ctx.fillStyle = GOLD.lit; ctx.fillRect(tx - 20, 54, 6, 54); ctx.restore();
      caps(ctx, 'ORIGINAL FOOTAGE', tx, 75, tg, { size: 22, col: GOLD.lit, spacing: .16 });
      caps(ctx, src, tx, 105, span(lu, .4, 1), { size: 20, col: P.cream, spacing: .16 });
    } else {
      // lower third: gold rule, NAME (serif), ROLE (caps)
      if (lt) K.lowerThird(ctx, info.speaker, info.role, lu);
      // tag top left (the HUD tag's place): ORIGINAL FOOTAGE · SOURCE
      ctx.save(); ctx.globalAlpha *= tg; ctx.fillStyle = GOLD.lit; ctx.fillRect(tx - 20, 54, 6, 24); ctx.restore();
      caps(ctx, 'ORIGINAL FOOTAGE', tx, 75, tg, { size: 22, col: GOLD.lit, spacing: .16 });
      caps(ctx, `· ${src}`, tx + capsW('ORIGINAL FOOTAGE', 22, .16) + 6, 75, tg, { size: 22, col: P.cream, spacing: .16 });
    }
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
    ctx.transform(rw / W, 0, 0, rh / H, rx, ry); dB(ctx);
    const v = .65 * (1 - smooth(span(u, .5, 1)));   // the footage lights up as it lands: a bright clip would flash open over the night picture (smooth.py LURCH)
    if (v > 0) { ctx.fillStyle = rgba('#05070f', v); ctx.fillRect(0, 0, W, H); }
    ctx.restore();
    if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .85 * (1 - e)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 10 * (1 - e)); ctx.stroke(); ctx.restore(); }
  };
}
// clipShot(Tm, R, id, nextId, o): the shot of clip id. o.into = [x, y, w] 16:9 rect of the next shot the clip pulls back into (default centre).
// The pull starts when the clip ends (lead = next row - clip end) and finishes .3 s after the next row starts: no frozen frame, no empty frame.
export function clipShot(Tm, R, id, nextId, o = {}) {
  const c = Tm.clip(id); if (!c) throw new Error(`clip ${id} not in the timing file (audio/rerun.sh writes it)`);
  const lead = Math.max(.3, R[nextId] - c.end), into = o.into || [720, 400, 480];
  return { id, clip: true, pre: -(pic(id).in || 0),   // a picture in-point (C6): the shot before holds on while the clip's sound already runs
    out: { k: 'pull', lead, dur: lead + .3, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 10, win: [into[0], into[1], into[2], into[2] * 9 / 16] },
    draw(ctx, t) { clipFull(ctx, t, Tm, id); } };
}
// cont(shot, id, R, Tm): the same shot again from row id on (after a clip interrupted it); the helpers keep the original shot's start, so
// phrase lookups and fades written against the first part still work.
export function cont(shot, id, R, Tm, o = {}) {
  const a0 = R[shot.id];
  return { ...shot, id, ...o, draw(ctx, t, s) { shot.draw(ctx, t, { ...s, a: a0, w: (ph, nth = 0) => Tm.G(ph, nth, a0 - 1.5), we: (ph, nth = 0) => Tm.GE(ph, nth, a0 - 1.5) }); } };
}
