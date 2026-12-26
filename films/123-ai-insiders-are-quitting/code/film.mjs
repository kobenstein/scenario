// Film 123 · timeline. Reads the script and the voice, lines up the shots of all parts and paints the one that is running.
//
// ───────── A PART · scenes/s<part>.mjs ─────────
//
//   import { W, H, C, rgba, lin, eio } from '../engine.mjs';
//   export default (T, R) => {
//     const knock = T.G('knocks', 0, R['4.02']);          // a spoken word: the first "knocks" from row 4.02 on
//     return [
//       { id: '4.01', draw: (ctx, t, s) => { … }, out: { k: 'fn', lead: .5, dur: 1.2, fn: (ctx, u, drawA, drawB, t, s) => { … } } },
//       { id: '4.02', pre: .2, draw: (ctx, t, s) => { … } },
//     ];
//   };
//
//   T   the voice as a clock: T.G('spoken words') and more, explained in lib/timing.mjs
//   R   start of every script row in seconds: R['4.02']. The rows stand in data/rows.json and docs/shots.md
//
// SHOT      id       the row it begins with. It runs until the next shot begins; rows in between are beats inside it and need no shot
//           draw     draw(ctx, t, s) paints the whole 1920×1080 sheet at second t of the film. Same t, same picture, whatever was painted before
//           pre      seconds it begins before its row (default 0)
//           out      carrier into the next shot. Without one the picture cuts
//           prepare  only if draw needs something from disk (footage): async prepare(t) loads it
//
// CARRIER   { k: 'fn', fn, lead, dur }: one element of picture A turns into one of picture B
//           lead     seconds it starts before the next shot begins (default .4)
//           dur      its length in seconds (default .9)
//           fn       fn(ctx, u, drawA, drawB, t, s) paints the whole sheet while u runs evenly from 0 to 1, so ease it yourself.
//                    drawA(ctx) and drawB(ctx) paint the two shots, here or with any other pen; both go on moving. s belongs to shot A
//           out may also be a function (next, s) => carrier that is told the next shot. It is asked once, when all parts are loaded
//
// HELPERS   s.a  s.b                               begin and end of the shot
//           s.r('4.02')  s.e('4.02')               start and end of a row
//           s.w('words', nth)  s.we('words', nth)  start and end of spoken words, looked for from 1.5 s before the shot on
//
// Rows, words and footage that do not exist stop the film with a message that says what is there instead.
// ORIGINAL FOOTAGE lies in scenes/clips123.mjs; neighbours hook on to it with openInto() and setClipOut(), explained there.
// CAMERA BREATH, VIGNETTE and GRAIN are put on the finished sheet by engine.mjs. Leave them out of a shot.
//
// ───────── RUNNING IT ─────────
//   node render.mjs --snap 12.5,13 --dir /tmp/x --scale .4             single frames
//   CHUNKS=s4,clips123 node render.mjs …                               only these parts (names or paths as seen from scenes/, without .mjs)
//   const film = await build(); await film.prepare(t); film.frame(t)   the canvas at second t
//   film.list                                                          the shots in order, each with a, b, next, chunk (its part), out (complete carrier or null)
import { existsSync, readFileSync } from 'node:fs';
import { Film, grain, lin, vignette } from './engine.mjs';
import { timing } from './lib/timing.mjs';

const PARTS = ['clips123', 'sH', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10'];
const near = (path) => new URL(path, import.meta.url);

/** The camera is never at rest: a breathing push, a slow drift along a bent path, a trace of tilt. The push always hides the drift, so the edge of the sheet stays outside. */
export function cameraFloat(t) {
  const { sin, cos } = Math;
  return {
    x: 12 * cos(.43 * t + .4 * sin(.17 * t)),
    y: 7 * sin(.37 * t),
    z: 1.03 + .008 * sin(.31 * t + .7) + .003 * sin(.83 * t),
    r: .0018 * sin(.27 * t + 2),
  };
}

/** One number per script row, looked up by row id. An id the script does not have is an error: undefined would turn into NaN and an empty picture later on. */
function byRow(rows, number) {
  return new Proxy(Object.fromEntries(rows.map((row) => [row.id, number(row)])), {
    get(known, id) {
      if (id in known || typeof id !== 'string' || !/^\w+\.\d+$/.test(id)) return known[id];
      const [part] = id.split('.'), own = Object.keys(known).filter((row) => row.startsWith(`${part}.`));
      throw new Error(`film: there is no row ${id} in the script.${own.length ? ` Part ${part} goes from ${own[0]} to ${own.at(-1)}.` : ''}`);
    },
  });
}

/** Loads the parts and brings their shots into order. Each shot learns its part (chunk), when it begins (a) and ends (b), and who follows (next). */
async function lineUp(T, R) {
  const chosen = process.env.CHUNKS?.split(/[\s,]+/).filter(Boolean) ?? [], shots = [];
  for (const chunk of chosen.length ? chosen : PARTS) {
    const file = near(`scenes/${chunk}.mjs`);
    if (!existsSync(file)) {
      if (chosen.length) console.warn(`film: CHUNKS asks for ${chunk}, but there is no ${file.pathname}`);
      continue;   // a part nobody has built yet
    }
    const { default: part } = await import(file.href);
    if (typeof part !== 'function') throw new Error(`film: ${chunk} has no "export default (T, R) => [shots]"`);
    for (const shot of await part(T, R)) {
      if (!(shot.id in R)) throw new Error(`film: ${chunk} has a shot "${shot.id}", but the script has no such row`);
      if (typeof shot.draw !== 'function') throw new Error(`film: shot ${shot.id} in ${chunk} has no draw function`);
      const opening = shot.id === 'H.01';   // the first picture stands before the voice sets in
      shots.push(Object.assign(shot, { chunk, a: opening ? 0 : R[shot.id] - (shot.pre ?? 0) }));
    }
  }
  if (!shots.length) throw new Error(`film: no shots found${chosen.length ? ` for CHUNKS=${chosen}` : ''}`);
  shots.sort((one, other) => one.a - other.a);
  for (const [i, shot] of shots.entries()) {
    shot.next = shots[i + 1] ?? null;
    shot.b = shot.next?.a ?? T.duration;
  }
  return shots;
}

/** Settles how each shot hands over to the next one: shot.out becomes a complete carrier or null for a cut. Returns the carriers with their windows [from, to) in seconds. */
function hangCarriers(shots, helpers) {
  const carriers = [];
  for (const A of shots) {
    const B = A.next, wish = B && typeof A.out === 'function' ? A.out(B, helpers.get(A)) : A.out;
    A.out = null;
    if (!B || !wish || wish.k === 'cut') continue;
    if (wish.k !== 'fn' || typeof wish.fn !== 'function') throw new Error(`film: the carrier of shot ${A.id} has to be { k: 'fn', fn, lead, dur }, its k is "${wish.k}"`);
    const { lead = .4, dur = .9 } = wish, from = B.a - lead, to = from + dur, alone = Math.max(A.a, carriers.at(-1)?.to ?? 0);
    if (from < alone) console.warn(`film: carrier ${A.id} → ${B.id} begins ${(alone - from).toFixed(2)} s before shot ${A.id} stands alone, the picture will jump`);
    if (to < B.a) console.warn(`film: carrier ${A.id} → ${B.id} is over ${(B.a - to).toFixed(2)} s before ${B.id} begins, ${A.id} will come back for a moment`);
    A.out = { ...wish, lead, dur };
    carriers.push({ A, B, from, to });
  }
  return carriers;
}

export async function build() {
  const rows = JSON.parse(readFileSync(near('data/rows.json'), 'utf8')), starts = byRow(rows, (row) => row.start), ends = byRow(rows, (row) => row.start + row.dur);
  const T = timing(near('audio/timing.json')), shots = await lineUp(T, starts);

  const helpers = new Map();
  for (const shot of shots) {
    const { id, a, b } = shot, early = a - 1.5;
    helpers.set(shot, {
      id, a, b, T, R: starts,
      r: (row) => starts[row],
      e: (row) => ends[row],
      w: (phrase, nth) => T.G(phrase, nth, early),
      we: (phrase, nth) => T.GE(phrase, nth, early),
    });
  }
  const carriers = hangCarriers(shots, helpers);

  /** What is to be seen at second t: a carrier with its two shots, otherwise one shot. */
  function onStage(t) {
    const carrier = carriers.findLast(({ from, to }) => from <= t && t < to);
    return { carrier, shot: carrier?.A ?? shots.findLast(({ a }) => a <= t) ?? shots[0] };
  }

  function paint(ctx, t) {
    const { carrier, shot } = onStage(t);
    const painter = (one) => (pen = ctx) => {
      pen.save();   // whatever a shot does to the pen, the carrier gets it back as it was
      one.draw(pen, t, helpers.get(one));
      pen.restore();
    };
    try {
      if (!carrier) return painter(shot)();
      const { fn, dur } = shot.out;
      fn(ctx, lin(0, dur, t - carrier.from), painter(shot), painter(carrier.B), t, helpers.get(shot));
    } catch (cause) {
      throw new Error(`film: ${t.toFixed(3)} s, ${carrier ? `carrier ${shot.id} → ${carrier.B.id}` : `shot ${shot.id}`} in ${shot.chunk}: ${cause.message}`, { cause });
    }
  }

  /** Loads from disk what the picture at second t shows. To be awaited before frame(t). */
  async function prepare(t) {
    const { carrier, shot } = onStage(t);
    await shot.prepare?.(t);
    await carrier?.B.prepare?.(t);
  }

  function finish(ctx, t) {
    vignette(ctx, .32);
    grain(ctx, t, .05);
  }

  const film = new Film({ duration: T.duration, paint, breath: cameraFloat, finish });
  return Object.assign(film, { T, R: starts, list: shots, prepare });
}
