// film.mjs · puts the pictures of film 113 "The Biggest AI Boom Has Barely Begun" on one time line and paints any moment of it.
//
// The scenes (scenes/*.mjs) hand over shots. A shot is one picture for one sentence of the script or for a few of them:
//   id        'H.02', the first sentence it shows. It stands until the next shot begins
//   draw      (ctx, t, s) paints it as it looks at second t of the film. Nothing is remembered between two calls, because any frame may be asked for first
//   pre       how many seconds before its sentence it begins
//   out       how it turns into the next picture: { k: 'cut' }, or { k: 'fn', lead, dur, fn(ctx, u, mine, next, t, s) }. fn begins `lead` seconds before the change and lasts `dur`; u climbs evenly from 0 to 1;
//             mine(ctx) and next(ctx) paint the two pictures. A form becomes another form, nobody dissolves anything. A function (nextShot, s) => out works too
//   fast      (s) => [[from, to], …]: here something is so quick that sharp frames would stutter, so the render mixes five moments of a frame into motion blur. Every out.fn gets that anyway, and data/quick.json lists what was measured on top
//   prepare   async (t), runs before a frame that needs it (pictures of a film clip) · print: options for the paper finish of the whole frame
// The third argument s knows when things are said: s.a and s.b, where the shot begins and ends · s.r(id), s.e(id), begin and end of a sentence · s.w('a phrase', nth), s.we('a phrase', nth), when a phrase starts and when it is over · s.T, the whole voice
//
// With STRICT=1, as in every real render, the first mistake stops everything. Otherwise a broken scene only leaves a line on the console, so the others can still be worked on.
import fs from 'node:fs';
import { H, W, canvas, clamp, finish } from './engine.mjs';
import { timing } from './lib/timing.mjs';

export const SCENES = (process.env.SCENES || 'clip sH s1 s2a s2b s2c s3a s3b sS').split(/[ ,]+/);
const HOME = new URL('./', import.meta.url), FRAME = 1 / 30, SHUTTER = .55 * FRAME, NIGHT = '#070a22';
const MEASURED = JSON.parse(fs.readFileSync(new URL('./data/quick.json', HOME), 'utf8')).windows;      // [from, to, moments], see `fast` above

const problems = new Set();
function complain(text) {
  if (process.env.STRICT === '1') throw new Error(text);
  if (!problems.has(text)) console.warn(`[film] ${text}`);
  problems.add(text);
}

// A hand-held calm: the picture always drifts a little. It lies over everything, also over the changes, so two pictures that meet drift as one
export function breath(t) {
  const wave = (size, speed, shift) => size * Math.sin(speed * t + shift);
  return { x: 11 * Math.cos(.41 * t + wave(.5, .15, 0)), y: wave(6.5, .35, 1.2), z: 1.028 + wave(.009, .29, .4) + wave(.003, .81, 1), r: wave(.0017, .25, 1.6) };
}

async function gather(names, voice) {
  const found = [];
  for (const name of names) {
    const file = new URL(`./scenes/${name}.mjs`, HOME); let shots = [];      // written this way, tools/modell_sperre.py finds the scenes too
    if (!fs.existsSync(file)) { if (process.env.STRICT === '1') complain(`there is no scene ${name}`); continue; }
    try { const scene = await import(file.href); shots = await scene.default(voice, voice.R); } catch (problem) { complain(`scene ${name} cannot be loaded: ${problem.message}`); }
    for (const shot of shots) if (voice.R[shot.id] === undefined) complain(`scene ${name} has a picture for ${shot.id}, but no such sentence exists`); else found.push({ ...shot, file: name });
  }
  return found.sort((one, other) => voice.R[one.id] - voice.R[other.id]);
}

// what a shot gets to know about the voice. Phrases are looked for from shortly before its own begin; a phrase that nobody says is a mistake
function helpers(shot, voice) {
  const { a, b, id } = shot, spot = (share) => a + share * (b - a);
  const sentence = (list) => (row) => { if (list[row] === undefined) throw new Error(`no sentence ${row}`); return list[row]; };
  const heard = (edge, otherwise) => (phrase, nth = 0) => { try { return voice[edge](phrase, nth, a - 1.5); } catch (problem) { complain(`${id}: ${problem.message}`); return otherwise; } };
  return { a, b, id, T: voice, r: sentence(voice.R), e: sentence(voice.E), w: heard('G', spot(.35)), we: heard('GE', spot(.6)) };
}

export async function build({ scenes = SCENES, missing = true } = {}) {
  const T = timing(new URL('audio/timing.json', HOME).pathname), shots = await gather(scenes, T);
  if (missing && !(shots.length && T.R[shots[0].id] <= 1)) shots.unshift({ id: 'H.01', file: 'film', draw: (ctx) => blank(ctx, 'H.01') });      // a preview of a later station still begins at second 0
  for (const shot of shots) shot.a = shot.id === 'H.01' ? 0 : T.R[shot.id] - (shot.pre ?? 0);
  for (const [i, shot] of shots.entries()) {
    shot.next = shots[i + 1] ?? null; shot.b = shot.next?.a ?? T.duration;
    if (shot.b <= shot.a) complain(`${shot.id} is over before it begins, because of ${shot.next?.id}`);
  }
  for (const shot of shots) {
    shot.h = helpers(shot, T); shot.fastAt = (shot.fast?.(shot.h) ?? []).filter(Boolean);
    const out = shot.next && (typeof shot.out === 'function' ? shot.out(shot.next, shot.h) : shot.out); if (out?.k !== 'fn') continue;
    const { lead = .4, dur = .9 } = out, t0 = shot.b - lead; shot.tr = { ...out, dur, t0, t1: t0 + dur };
  }
  for (const { id, tr, next } of shots) if (tr && next.tr && next.tr.t0 < tr.t1 - 1e-6) complain(`${id} is still turning into ${next.id} when ${next.id} already turns into ${next.next.id}`);

  // s = the picture that stands at second t · A = the one that is just turning into its successor, if there is one
  const live = (t) => {
    const on = shots.findIndex(({ a, b }) => a <= t && t < b), i = on < 0 && t >= shots[0].a ? shots.length - 1 : Math.max(0, on);
    return { s: shots[i], A: [shots[i], shots[i - 1]].find((shot) => shot?.tr && shot.tr.t0 <= t && t < shot.tr.t1) };
  };
  const picture = (ctx, shot, t) => {
    ctx.save();
    try { shot.draw(ctx, t, shot.h); } catch (problem) { complain(`${shot.id} (scene ${shot.file}) fails at second ${t.toFixed(2)}: ${problem.stack.split('\n', 2).join(' ')}`); }
    ctx.restore();
  };

  // Three sheets: one moment, the sum of several, the finished frame. Each is emptied with reset(): a sheet that is only painted over keeps every picture that was ever taken from it, 8 MB a frame
  const [now, nowPen] = canvas(W, H), [sum, sumPen] = canvas(W, H), [done, donePen] = canvas(W, H);
  // And a fourth for a picture that takes part in a turn: it is finished there, then laid into the frame in one go. Painted layer by layer through a stencil, each layer would leave a trace along the edge, together a bright hairline
  const [page, pagePen] = canvas(W, H);
  const asOnePiece = (shot, t) => (ctx) => {
    if (ctx !== nowPen) return picture(ctx, shot, t);      // the turn has a sheet of its own for this one
    pagePen.reset(); pagePen.setTransform(ctx.getTransform()); picture(pagePen, shot, t);
    ctx.save(); ctx.resetTransform(); ctx.drawImage(page, 0, 0); ctx.restore();
  };
  const paint = (t) => {
    const { s: shot, A: leaving } = live(t); nowPen.reset(); nowPen.fillStyle = NIGHT; nowPen.fillRect(0, 0, W, H); nowPen.save();
    if (leaving) { const { fn, t0, dur } = leaving.tr; fn(nowPen, clamp((t - t0) / dur), asOnePiece(leaving, t), asOnePiece(leaving.next, t), t, leaving.h); } else picture(nowPen, shot, t);
    nowPen.restore();
  };
  const breathing = (ctx, t, a = 1) => {
    const { x, y, z, r } = breath(t), [mx, my] = [W / 2, H / 2];
    ctx.save(); ctx.globalAlpha = a; ctx.translate(mx + x, my + y); ctx.rotate(r); ctx.scale(z, z); ctx.drawImage(now, -mx, -my); ctx.restore();
  };

  const film = {
    T, shots, live, problems, duration: T.duration,
    transition: ({ tr, next }) => (tr ? { to: next, start: tr.t0, dur: tr.dur } : null),      // bausatz/pruefen.mjs asks for this
    // how many moments a blurred frame at second t is mixed from
    moments(t) {
      const { s: shot, A: leaving } = live(t), quick = MEASURED.find(([from, to]) => from < t && t < to)?.[2] ?? 1;
      return Math.max(quick, leaving || shot.fastAt.some(([from, to]) => from - FRAME < t && t < to + FRAME) ? 5 : 1);
    },
    async prepare(t) { for (const shot of shots) if (shot.prepare && shot.a - 1.5 < t && t < shot.b + 1.5) await shot.prepare(t); },
    // the whole frame at second t. blur: true lets the shutter stand open for a good half of the frame wherever something is quick
    frame(t, { blur = false } = {}) {
      const n = blur ? film.moments(t) : 1; donePen.reset();
      if (n > 1) {
        sumPen.reset();
        for (let i = 0; i < n; i++) { const during = Math.max(0, t + SHUTTER * ((i + .5) / n - .5)); paint(during); breathing(sumPen, during, 1 / (i + 1)); }      // 1, 1/2, 1/3 …: in the end all moments count the same
        donePen.drawImage(sum, 0, 0);
      } else { paint(t); breathing(donePen, t); }
      finish(donePen, t, live(t).s.print ?? {}); return done;
    },
  };
  return film;
}

function blank(ctx, id) { ctx.fillStyle = '#0e1a50'; ctx.fillRect(0, 0, W, H); Object.assign(ctx, { fillStyle: '#4f7be0', font: '600 60px Inter', textAlign: 'center' }); ctx.fillText(`${id} has no picture yet`, W / 2, H / 2); }
