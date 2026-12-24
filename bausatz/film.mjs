// The film: one timeline of shots, each hanging on a row of the shot list. A film builds itself with a few lines:
//
//   // films/NN-title/code/film.mjs
//   import { createFilm } from '../../../bausatz/index.mjs';
//   export const build = () => createFilm({ dir: import.meta.url, chunks: ['hook', 's1', 's2'] });
//
//   // films/NN-title/code/scenes/hook.mjs
//   export default (T) => [
//     { id: 'H.01', draw(ctx, t, s) { … }, out: { k: 'fn', lead: .4, dur: 1.3, fn(ctx, u, before, after, t, s) { … } } },
//     { id: 'H.02', draw(ctx, t, s) { … } },
//   ];
//
// A shot runs from the start of its row to the start of the next shot, so it may cover several rows.
//   id    row it starts on · pre = seconds it starts before that row
//   draw  paints the whole picture, 1920 × 1080, as a pure function of t (seconds of the film)
//   out   the way into the next shot. Without it: a hard cut. { k: 'fn', fn, lead = .4, dur = .9 }: from `lead` seconds before the next shot on, for `dur` seconds, fn paints both.
//         u runs 0 → 1, before(ctx) and after(ctx) paint the two shots. At u = 0 the picture has to be exactly `before`, at u = 1 exactly `after`, or it jumps.
//         out may also be a function (next, s) that returns such an object.
//   s     helpers of the shot: a and b = its start and end, r(id) and e(id) = start and end of a row, w(phrase, nth) and we(phrase, nth) = start and end of spoken words from this shot on
import fs from 'node:fs';
import { canvas, grain, H, vignette, W } from './base.mjs';
import { cameraFloat } from './camera.mjs';
import { interviewClips } from './clips.mjs';
import { timing } from './timing.mjs';

const readJson = (url) => JSON.parse(fs.readFileSync(url, 'utf8'));

/**
 * dir      import.meta.url of the film, next to data/rows.json ([{ id, start, dur, text }], one row per sentence) and audio/timing.json
 * chunks   names of the files in scenes/. CHUNKS=hook,s1 in the environment builds only some of them
 * clips    { C2: { row: '3.18' } }, see clips.mjs. Their frames lie in the folder CLIP_FRAMES (environment)
 * finish   what lies over every finished picture
 *
 * Returns { duration, T, shots, problems, prepare(t), frame(t) }. Call prepare(t) before frame(t). frame returns the same canvas every time.
 */
export async function createFilm({
  dir, chunks, clips = {}, background = '#0b0f2a', float = cameraFloat,
  finish = (ctx, t) => {
    vignette(ctx, 0.32);
    grain(ctx, t, 0.05);
  },
}) {
  const rows = new Map(readJson(new URL('data/rows.json', dir)).map((row) => [row.id, row]));
  const T = timing(new URL('audio/timing.json', dir));
  const problems = new Set();
  const report = (problem) => {
    if (problems.has(problem)) return;
    problems.add(problem);
    console.warn(`[film] ${problem}`);
  };
  const row = (id) => {
    if (!rows.has(id)) throw new Error(`row ${id} is not in data/rows.json`);
    return rows.get(id);
  };

  // ── collect the shots ──
  const shots = [];
  for (const chunk of process.env.CHUNKS?.split(',') ?? chunks) {
    const file = new URL(`scenes/${chunk}.mjs`, dir);
    if (fs.existsSync(file)) {
      const scenes = await import(file.href);
      shots.push(...scenes.default(T).map((shot) => ({ ...shot, chunk })));
    } else {
      report(`scenes/${chunk}.mjs is missing`);
    }
  }
  const real = interviewClips({
    T,
    slots: clips,
    about: Object.keys(clips).length ? readJson(new URL('audio/clips_cfg.json', dir)) : {},
    folder: process.env.CLIP_FRAMES ?? '',
  });
  real.missing.forEach((id) => report(`no frames of clip ${id} in CLIP_FRAMES`));
  shots.push(...real.shots.map((shot) => ({ ...shot, chunk: 'clips' })));
  if (!shots.length) throw new Error('the film has no shots');

  // ── put them in order ──
  const [opening] = rows.keys();
  for (const shot of shots) shot.a = shot.id === opening ? 0 : row(shot.id).start - (shot.pre ?? 0);
  shots.sort((one, other) => one.a - other.a);
  shots.forEach((shot, i) => {
    shot.next = shots[i + 1] ?? null;
    shot.b = shot.next?.a ?? T.duration;
    if (shot.b <= shot.a) report(`${shot.id} (${shot.chunk}) and ${shot.next?.id} (${shot.next?.chunk}) start at the same time`);
    shot.s = helpers(shot);
  });

  function helpers({ id, a, b }) {
    const heard = (search, phrase, nth, instead) => {
      try {
        return search(phrase, nth, a - 1.5);
      } catch (error) {
        report(`${id}: ${error.message}`);
        return a + instead * (b - a);
      }
    };
    return {
      id, a, b, T,
      r: (rowId) => row(rowId).start,
      e: (rowId) => row(rowId).start + row(rowId).dur,
      w: (phrase, nth) => heard(T.G, phrase, nth, 0.35),
      we: (phrase, nth) => heard(T.GE, phrase, nth, 0.6),
    };
  }

  // ── draw ──
  const [picture, ctx] = canvas(); // without camera breath and finish
  const [finished, out] = canvas();
  const paint = (target, shot, t) => {
    target.save();
    shot.draw(target, t, shot.s);
    target.restore();
  };
  /** The way from `shot` into the next one, if there is one: { from, to, start, dur, fn } */
  function transition(shot) {
    const to = shot?.next;
    const way = to && (typeof shot.out === 'function' ? shot.out(to, shot.s) : shot.out);
    if (!way || way.k !== 'fn') return null;
    return { from: shot, to, start: to.a - (way.lead ?? 0.4), dur: way.dur ?? 0.9, fn: way.fn };
  }
  const isLive = (way, t) => way && t >= way.start && t < way.start + way.dur;

  function frame(t) {
    const index = Math.max(0, shots.findLastIndex((shot) => t >= shot.a));
    const way = [transition(shots[index]), transition(shots[index - 1])].find((candidate) => isLive(candidate, t));
    ctx.save();
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, W, H);
    if (way) way.fn(ctx, (t - way.start) / way.dur, (c) => paint(c, way.from, t), (c) => paint(c, way.to, t), t, way.from.s);
    else paint(ctx, shots[index], t);
    ctx.restore();

    const { x, y, z, r } = float(t);
    out.save();
    out.fillStyle = background;
    out.fillRect(0, 0, W, H);
    out.translate(W / 2 + x, H / 2 + y);
    out.rotate(r);
    out.scale(z, z);
    out.drawImage(picture, -W / 2, -H / 2);
    out.restore();
    finish(out, t);
    return finished;
  }

  return { duration: T.duration, T, rows, shots, problems, transition, prepare: real.prepare, frame };
}
