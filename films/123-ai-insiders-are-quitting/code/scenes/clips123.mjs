// Film 123 · original footage. Seven clips, one shot each, all set alike: the picture, darkened edges, plates with the speaker and with the source.
//
// HOOKING ON from another part
//   out: openInto([x, y, w])          carrier of the shot before: the footage grows out of a window in your picture.
//                                     x, y is the upper left corner of the window, w its width; the height follows (16:9)
//   setClipOut('4.04', [x, y, w])     the footage leaves into a window of the shot after it, here 4.04. Call it while your part is being built.
//                                     Without it the footage closes to a window in the middle, [640, 300, 640]
//
// A NEW CLIP
//   Enter it in audio/clips_cfg.json, add a line to CLIPS and put its frames into <frames>/<clip>/f00001.jpg …: 1920×1080, 30 per second, the first one at T.clip(id).start.
//   <frames> is $F123CLIPS or /home/user/f123prod/clipframes. The frames are not in the repo. Without them the clip shows the name of the speaker, so the rest can still be built.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Image } from '@napi-rs/canvas';
import { W, H, C, clamp, eio, eout, lin, mix, rgba, sky, text } from '../engine.mjs';

// row    script row the clip runs on
// cut    [x, y, w, h] the part of the frame that is shown (default: all of it)
// first  frame it begins with (default 1)
// name   what the plate says, if it is not just the speaker
// plate  width of the plate behind name and role (default 660)
// tall   an upright picture on the left, the lettering in its own column on the right
const CLIPS = {
  C2: { row: '3.18' },
  C4: { row: '4.03', cut: [50, 0, 1838, 1034] },                    // leaves out the label of the room, lower left
  C5: { row: '5.09', cut: [1302, 24, 598, 916], tall: true },       // his tile of a split screen with three people
  C10: { row: '6.21' },
  C8: { row: '7.06', name: 'Paul Christiano, with Dwarkesh Patel', plate: 860 },
  C6: { row: '8.28', cut: [50, 0, 1838, 1034], first: 8 },          // the frames before that show another camera
  C3: { row: '9.37' },
};
const CREDITS = JSON.parse(readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8'));

// ───────── frames ─────────
const FRAMES = process.env.F123CLIPS || '/home/user/f123prod/clipframes';

/** Number of frames in the folder of a clip. */
function countFrames(id) {
  const folder = join(FRAMES, id), count = existsSync(folder) ? readdirSync(folder).filter((file) => /^f\d{5}\.jpg$/.test(file)).length : 0;
  if (!count) console.warn(`clips123: no frames for ${id} in ${folder}, the film shows the speaker's name instead`);
  return count;
}

// Two pictures are kept, the one on the sheet and the one before, and refilled in turn: a fresh Image for every frame would pile up in memory.
const shelf = [{ file: '', picture: new Image() }, { file: '', picture: new Image() }];
const onShelf = (file) => shelf.find((place) => place.file === file)?.picture;

async function fetchFrame(file) {
  const known = shelf.findIndex((place) => place.file === file);
  if (known >= 0) return void shelf.push(...shelf.splice(known, 1));   // in use again: it moves to the end of the queue
  const { picture } = shelf.shift() ?? { picture: new Image() }, bytes = await readFile(file);   // none left while others are loading: take a new one
  await new Promise((resolve, reject) => {
    picture.onload = resolve;
    picture.onerror = () => reject(new Error(`clips123: ${file} is not a readable picture`));
    picture.src = bytes;
  });
  shelf.push({ file, picture });
}

// ───────── lettering ─────────
/** Darkens a strip right across the sheet and far beyond its sides: `from` at height y0, `to` at height y1. */
function shade(ctx, [y0, from], [y1, to], top, bottom) {
  const dusk = ctx.createLinearGradient(0, y0, 0, y1);
  dusk.addColorStop(0, rgba(C.ink, from));
  dusk.addColorStop(1, rgba(C.ink, to));
  ctx.fillStyle = dusk;
  ctx.fillRect(-W, top, 3 * W, bottom - top);
}

/** Dark plates over the running picture, so that cream lettering can be read on any footage. */
function underlay(ctx, width, u) {
  shade(ctx, [560, 0], [900, .7 * u], 560, H + 560);
  shade(ctx, [0, .65 * u], [170, 0], -H, 170);
  ctx.fillStyle = rgba(C.ink, .72 * u);
  for (const plate of [[84, 709, width, 138], [80, 58, 420, 86]]) {
    ctx.beginPath();
    ctx.roundRect(...plate, 8);
    ctx.fill();
  }
}

// Baselines of the three blocks: who speaks (his role stands 46 px below), the mark, the source.
const OVER_PICTURE = { who: [130, 775], mark: [100, 92], source: [100, 126] };
const OWN_COLUMN = { who: [1010, 480], mark: [1010, 330], source: [1010, 366] };

function credits(ctx, { name, speaker, role, year, source, tall }, u) {
  const place = tall ? OWN_COLUMN : OVER_PICTURE, [x, y] = place.who;
  ctx.fillStyle = rgba(C.amber, u);
  ctx.fillRect(x - 28, y - 48, 5, 104 * u);   // the stroke grows downwards
  text(ctx, name ?? speaker, x, y + mix(14, 0, u), { font: 'Instrument Serif', size: 58, alpha: u });
  text(ctx, `${role}, ${year}`, x, y + 46, { size: 25, alpha: u });
  text(ctx, 'ORIGINAL FOOTAGE', ...place.mark, { weight: 600, size: 22, spacing: 3, color: C.amber, alpha: u });
  text(ctx, source, ...place.source, { size: 21, alpha: u });
}

// ───────── carriers ─────────
/** Paints a whole sheet as if it hung in a window: with open = 0 inside [x, y, w], corners slightly rounded, with open = 1 over the full 1920×1080. */
function throughWindow(ctx, [x, y, w], open, alpha, paint) {
  const left = mix(x, 0, open), top = mix(y, 0, open), width = mix(w, W, open), scale = width / W;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.beginPath();
  ctx.roundRect(left, top, width, H * scale, mix(12, 0, open));
  ctx.clip();
  ctx.translate(left, top);
  ctx.scale(scale, scale);
  paint(ctx);
  ctx.restore();
}

function checkWindow(rect) {
  if (Array.isArray(rect) && rect.length === 3 && rect.every(Number.isFinite)) return rect;
  throw new Error(`clips123: a window is [x, y, width] in pixels, got ${JSON.stringify(rect)}`);
}

/** Into the footage: it appears in the window within the first sixth and opens up to the whole sheet. */
export function openInto(rect) {
  const pane = checkWindow(rect);
  return {
    k: 'fn', lead: .45, dur: .75,
    fn(ctx, u, drawBefore, drawClip) {
      drawBefore(ctx);
      throughWindow(ctx, pane, eio(u), clamp(6 * u), drawClip);
    },
  };
}

const exits = new Map();   // row of the shot after a clip → the window the footage leaves into

/** Out of the footage: tells which window of the next shot it shrinks into. */
export function setClipOut(nextRow, rect) {
  exits.set(nextRow, checkWindow(rect));
}

/** The way back: the next shot already lies there, the footage closes to its window and melts into it at the end. */
const closeInto = (rect) => ({
  k: 'fn', lead: .12, dur: .7,
  fn(ctx, u, drawClip, drawNext) {
    drawNext(ctx);
    throughWindow(ctx, rect, 1 - eio(u), 1 - lin(.7, 1, u), drawClip);
  },
});

// ───────── shots ─────────
function clipShot(T, id) {
  const { start } = T.clip(id), clip = { ...CREDITS[id], ...CLIPS[id] }, { row, cut = [0, 0, W, H], first = 1, plate = 660, tall } = clip;

  let count;   // looked up when the clip is needed for the first time
  function fileAt(t) {
    count ??= countFrames(id);
    const running = 1 + Math.floor(30 * (t - start) + 1e-6);   // the tiny bit keeps a frame that is due right now from coming one too late
    return count ? join(FRAMES, id, `f${String(clamp(running, first, count)).padStart(5, '0')}.jpg`) : '';
  }

  let told = false;
  function footage(ctx, t) {
    const file = fileAt(t), picture = file && onShelf(file);
    if (file && !picture && !told) {
      told = true;
      console.warn(`clips123: ${id} at ${t.toFixed(2)} s is not loaded. Call await film.prepare(t) before film.frame(t).`);
    }
    if (!picture) return text(ctx, `${id} · ${clip.speaker}`, W / 2, H / 2, { size: 60, align: 'center' });
    if (!tall) return ctx.drawImage(picture, ...cut, 0, 0, W, H);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(300, 90, 560, 797.94, 14);   // ends above the subtitles
    ctx.clip();
    ctx.drawImage(picture, ...cut, 300, 90, 560, 560 * cut[3] / cut[2]);
    ctx.restore();
  }

  return {
    id: row,
    clip: true,
    out: (next) => closeInto(exits.get(next.id) ?? [640, 300, 640]),
    async prepare(t) {
      const file = fileAt(t);
      if (file) await fetchFrame(file);
    },
    draw(ctx, t) {
      const u = eout(lin(start + .2, start + .9, t));
      ctx.fillStyle = C.ink;
      ctx.fillRect(-W, -H, 3 * W, 3 * H);
      if (tall) sky(ctx, t, { stars: .25 });
      footage(ctx, t);
      if (u === 0) return;   // the picture has a moment to itself
      if (!tall) underlay(ctx, plate, u);
      credits(ctx, clip, u);
    },
  };
}

export default (T) => Object.keys(CLIPS).map((id) => clipShot(T, id));
