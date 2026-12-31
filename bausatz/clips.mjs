// Real interview clips: full picture, original sound, name of the speaker and source. The only pictures of a film that are not drawn.
//
// Their frames never go into the repository. Cut them once to numbered JPEGs, 1920 × 1080, 30 per second, first frame = first frame of the slot in the timing file:
//   ffmpeg -ss IN -to OUT -i C2.mp4 -vf "fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" -q:v 2 <frames>/C2/f%05d.jpg
import fs from 'node:fs';
import path from 'node:path';
import { clamp, H, lin, loadImage, mix, P, rgba, W } from './base.mjs';
import { q4, xo } from './time.mjs';
import { type, widthOf } from './type.mjs';

const RATE = 30;
const KEEP = 12; // decoded frames
const NEAR = 3; // seconds before and after the clip in which a transition may still show it

/**
 * The shots for all clips of a film, prepare(t) that loads the frame for t, and missing(from, to).
 * slots = { C2: { row: '3.18', crop: [x, y, w, h], first: 1, name: 'right', source: 'right' } }. row = row of the shot list, crop = cut out of the source (to lose a burnt-in label),
 *   lead = frames in the folder that lie before the clip (cut from IN - lead / 30): the picture then already moves while the transition flies in, without them it stands still,
 *   first = first frame that may be seen, name and source = where the two labels stand when a face is on the left (see caption),
 *   leave = seconds before the next row at which the picture closes (0.12). The pause after a clip shows a frozen picture, 0.8 hides it,
 *   named = [from, to] in seconds after the start of the clip: the name stands only then (the source cuts to the interviewer, or shows both). Several windows: [[from, to], …]
 * about = { C2: { speaker, role, year, src } } from audio/clips_cfg.json, folder = where the frames are
 */
export function interviewClips({ T, slots, about, folder }) {
  const loaded = new Map();
  const counted = new Map();
  const count = (id) => {
    if (!counted.has(id)) {
      const place = path.join(folder, id);
      counted.set(id, fs.existsSync(place) ? fs.readdirSync(place).filter((name) => /^f\d+\.jpg$/.test(name)).length : 0);
    }
    return counted.get(id);
  };
  const frameAt = (id, t) => {
    const number = clamp(Math.floor((t - T.clip(id).start) * RATE + 1e-6) + 1 + (slots[id].lead ?? 0), slots[id].first ?? 1, count(id));
    return path.join(folder, id, `f${String(number).padStart(5, '0')}.jpg`);
  };

  async function prepare(t) {
    for (const id of Object.keys(slots)) {
      const { start, end } = T.clip(id);
      if (!count(id) || t < start - NEAR || t > end + NEAR) continue;
      const file = frameAt(id, t);
      if (loaded.has(file)) continue;
      if (loaded.size >= KEEP) loaded.delete(loaded.keys().next().value);
      loaded.set(file, await loadImage(fs.readFileSync(file)));
    }
  }

  const shots = Object.entries(slots).map(([id, { row, crop = [0, 0, W, H], leave, ...places }]) => ({
    id: row,
    clip: id,
    out: leave == null ? closeInto : (next) => ({ ...closeInto(next), lead: leave, dur: leave + 0.05 }),
    draw(ctx, t) {
      const picture = count(id) ? loaded.get(frameAt(id, t)) : null;
      ctx.fillStyle = P.ink;
      ctx.fillRect(-W, -H, 3 * W, 3 * H);
      if (picture) ctx.drawImage(picture, ...crop, 0, 0, W, H);
      else type(ctx, `${id} · ${about[id].speaker} (frames missing)`, W / 2, H / 2, { size: 60, align: 'center' });
      const since = t - T.clip(id).start;
      const shown = xo(lin(0.2, 0.9, since));
      const windows = !places.named ? null : Array.isArray(places.named[0]) ? places.named : [places.named];
      const named = windows ? Math.max(0, ...windows.map(([from, to = 1e9]) => xo(lin(from, from + 0.4, since)) * (1 - lin(to - 0.2, to, since)))) : shown;
      caption(ctx, about[id], places, shown, named);
    },
  }));
  /** The clips without frames that would be seen between two seconds of the film */
  const missing = (from, to) => Object.keys(slots).filter((id) => !count(id) && T.clip(id).start - NEAR < to && T.clip(id).end + NEAR > from);
  return { shots, prepare, missing };
}

/**
 * Name, role and year at the bottom, source at the top. All of it stays above the subtitles (y 885).
 * Both boxes stand on the left. Where a face or a hand is there: name and source = 'right', or the left edge of the box in px.
 */
function caption(ctx, { speaker, role, year, src }, places, shown, named = shown) {
  const name = { size: 58 };
  const label = { size: 27, font: 'sans', weight: 500 };
  const tag = { size: 26, font: 'sans', weight: 600, sp: 3 };
  const line = `${role}, ${year}`;
  /** Dark box behind the type. Returns its left edge */
  const box = (place, margin, y, width, height, a = shown) => {
    const x = place === 'right' ? W - margin - width : place ?? margin;
    ctx.fillStyle = rgba(P.ink, 0.72 * a);
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, 8);
    ctx.fill();
    return x;
  };
  const below = box(places.name, 84, 706, Math.max(widthOf(ctx, speaker, name), widthOf(ctx, line, label)) + 92, 142, named);
  ctx.fillStyle = rgba(P.amber, named);
  ctx.fillRect(below + 18, 725, 5, 104 * named);
  type(ctx, speaker, below + 46, 773 + (1 - named) * 14, { ...name, a: named });
  type(ctx, line, below + 46, 820, { ...label, a: named });
  const above = box(places.source, 80, 54, Math.max(widthOf(ctx, 'ORIGINAL FOOTAGE', tag), widthOf(ctx, src, label)) + 44, 98);
  type(ctx, 'ORIGINAL FOOTAGE', above + 22, 94, { ...tag, color: P.amber, a: shown });
  type(ctx, src, above + 22, 134, { ...label, a: shown });
}

/** The full picture `share` of the way into a 16:9 rectangle [x, y, width] */
function framed(ctx, [x, y, width], share, alpha, draw) {
  const size = mix(1, width / W, share);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.beginPath();
  ctx.roundRect(x * share, y * share, W * size, H * size, 12 * share);
  ctx.clip();
  ctx.translate(x * share, y * share);
  ctx.scale(size, size);
  draw(ctx);
  ctx.restore();
}

/** Way into a clip: a 16:9 screen, window or frame [x, y, width] in the shot before it opens to the full picture. Use as `out` of that shot. */
export const openInto = (rect) => ({
  k: 'fn',
  lead: 0.45,
  dur: 0.75,
  fn(ctx, u, before, clip) {
    before(ctx);
    framed(ctx, rect, 1 - q4(u), clamp(u * 6), clip);
  },
});

/** Way out of a clip: the picture closes into the 16:9 rectangle that the next shot names as `screen: [x, y, width]`. A shot that needs another way brings its own as `fromClip`. */
export const closeInto = (next) => next.fromClip ?? ({
  k: 'fn',
  lead: 0.12,
  dur: 0.7,
  fn(ctx, u, clip, after) {
    after(ctx);
    framed(ctx, next.screen ?? [640, 300, 640], q4(u), 1 - lin(0.7, 1, u), clip);
  },
});
