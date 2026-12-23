// Film 123 · the seven interview clips (C2 C4 C5 C10 C8 C6 C3), full frame, original sound in the mix. Frames: $F123CLIPS/<id>/f00001.jpg …
// (30 fps, 1920×1080, cut by audio/clips_cfg.json; never in the repo). C5 comes from a three-way split screen: only Narayanan's tile is shown,
// as a tall panel with the quote beside it. C6: the source cuts to the speaker after 7 frames, the picture waits for that cut.
// The tag, the name and the role stay above y 850 (subtitle band).
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import { W, H, C, rgba, clamp, mix, lin, eio, eout, text, sky } from '../engine.mjs';
const CFG = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8'));
const DIR = (process.env.F123CLIPS || '/home/user/f123prod/clipframes').replace(/\/?$/, '/');
const ROW = { C2: '3.18', C4: '4.03', C5: '5.09', C10: '6.21', C8: '7.06', C6: '8.28', C3: '9.37' };
const FIRST = { C6: 8 }, TILE = [1302, 24, 598, 916];   // C5: Narayanan's tile without the burned name label
const cache = new Map(), count = new Map();
const total = (id) => { if (!count.has(id)) count.set(id, fs.existsSync(DIR + id) ? fs.readdirSync(DIR + id).filter((f) => f.endsWith('.jpg')).length : 0); return count.get(id); };
const file = (id, t, c) => `${DIR}${id}/f${String(clamp(Math.floor((t - c.start) * 30 + 1e-6) + 1, FIRST[id] || 1, total(id))).padStart(5, '0')}.jpg`;
export async function prepareClipFrames(T, t) {
  for (const id of Object.keys(ROW)) {
    const c = T.clip(id); if (!c || !total(id) || t < c.start - 1.5 || t > c.end + 1.5) continue;
    const f = file(id, t, c); if (cache.has(f)) continue;
    if (cache.size > 12) cache.delete(cache.keys().next().value);
    cache.set(f, await loadImage(fs.readFileSync(f)));
  }
}
function draw(ctx, t, T, id) {
  const c = T.clip(id), info = CFG[id], im = total(id) ? cache.get(file(id, t, c)) : null;
  ctx.fillStyle = C.ink; ctx.fillRect(-W, -H, 3 * W, 3 * H);
  const u = eout(lin(c.start + .2, c.start + .9, t)); let x = 130;
  if (id === 'C5') {
    sky(ctx, t, { stars: .25 }); x = 1010;
    if (im) { ctx.save(); ctx.beginPath(); ctx.roundRect(300, 90, 560, 858 * .93, 14); ctx.clip(); ctx.drawImage(im, ...TILE, 300, 90, 560, 560 * TILE[3] / TILE[2]); ctx.restore(); }
  } else if (im && (id === 'C4' || id === 'C6')) ctx.drawImage(im, 50, 0, 1838, 1034, 0, 0, W, H);   // crops the burned room label at the bottom left
  else if (im) ctx.drawImage(im, 0, 0, W, H);
  if (!im) text(ctx, `${id} · ${info.speaker}`, W / 2, H / 2, { size: 60, align: 'center' });
  if (id !== 'C5') { const g = ctx.createLinearGradient(0, 560, 0, 900); g.addColorStop(0, rgba(C.ink, 0)); g.addColorStop(1, rgba(C.ink, .7 * u)); ctx.fillStyle = g; ctx.fillRect(-W, 560, 3 * W, H);
    const k = ctx.createLinearGradient(0, 0, 0, 170); k.addColorStop(0, rgba(C.ink, .65 * u)); k.addColorStop(1, rgba(C.ink, 0)); ctx.fillStyle = k; ctx.fillRect(-W, -H, 3 * W, H + 170); }
  const y = id === 'C5' ? 480 : 775, name = id === 'C8' ? 'Paul Christiano, with Dwarkesh Patel' : info.speaker;
  if (id !== 'C5') { ctx.fillStyle = rgba(C.ink, .72 * u); ctx.beginPath(); ctx.roundRect(x - 46, y - 66, id === 'C8' ? 860 : 660, 138, 8); ctx.fill(); ctx.beginPath(); ctx.roundRect(80, 58, 420, 86, 8); ctx.fill(); }
  ctx.fillStyle = rgba(C.amber, u); ctx.fillRect(x - 28, y - 48, 5, 104 * u);
  text(ctx, name, x, y + (1 - u) * 14, { size: 58, font: 'Instrument Serif', alpha: u });
  text(ctx, `${info.role}, ${info.year}`, x, y + 46, { size: 25, weight: 500, alpha: u });
  text(ctx, 'ORIGINAL FOOTAGE', id === 'C5' ? x : 100, id === 'C5' ? 330 : 92, { size: 22, weight: 600, color: C.amber, spacing: 3, alpha: u });
  text(ctx, info.src, id === 'C5' ? x : 100, id === 'C5' ? 366 : 126, { size: 21, alpha: u });
}
// carrier INTO a clip: the 16:9 rect [x, y, w] of shot A (a screen, a window, a frame) opens to the full picture
export const openInto = ([x, y, w]) => ({ k: 'fn', lead: .45, dur: .75, fn(ctx, u, dA, dB) {
  const e = eio(clamp(u)), h = w * 9 / 16, k = mix(w / W, 1, e); dA(ctx);
  ctx.save(); ctx.globalAlpha *= clamp(u * 6); ctx.beginPath(); ctx.roundRect(mix(x, 0, e), mix(y, 0, e), mix(w, W, e), mix(h, H, e), 12 * (1 - e)); ctx.clip();
  ctx.translate(mix(x, 0, e), mix(y, 0, e)); ctx.scale(k, k); dB(ctx); ctx.restore(); } });
// carrier OUT of a clip into the rect [x, y, w] of the next shot. A scene may set its own rect: export const CLIP_OUT = { '3.19': [x, y, w] } is read below.
const OUT = {}; export const setClipOut = (row, rect) => { OUT[row] = rect; };
const closeTo = (next) => { const [x, y, w] = OUT[next.id] || [640, 300, 640], h = w * 9 / 16; return { k: 'fn', lead: .12, dur: .7, fn(ctx, u, dA, dB) {
  const e = eio(clamp(u)), k = mix(1, w / W, e); dB(ctx);
  ctx.save(); ctx.globalAlpha *= 1 - lin(.7, 1, u); ctx.beginPath(); ctx.roundRect(mix(0, x, e), mix(0, y, e), mix(W, w, e), mix(H, h, e), 12 * e); ctx.clip();
  ctx.translate(mix(0, x, e), mix(0, y, e)); ctx.scale(k, k); dA(ctx); ctx.restore(); } }; };
export default (T, R) => Object.entries(ROW).filter(([id]) => T.clip(id)).map(([id, row]) => ({ id: row, clip: true, out: closeTo, draw: (ctx, t) => draw(ctx, t, T, id) }));
