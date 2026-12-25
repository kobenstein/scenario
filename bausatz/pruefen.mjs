#!/usr/bin/env node
// Checks a film before anybody looks at it. Finds what the eye misses in stills and what ruins the film in motion:
//
//   node --expose-gc ../../../bausatz/pruefen.mjs [--film film.mjs --from 0 --to 120]
//
//   KANTE     a transition does not begin with exactly the old picture or does not end with exactly the new one: the film jumps for one frame
//   LEER      in the middle of a transition the picture is empty: nearly one flat colour, dark or bright
//   SCHRIFT   type that lies in the subtitles (below y 885), is cut by the edge of the picture, or never gets large enough to read
//   WORT      a picture hangs on a phrase that nobody says, or a scene file is missing
//
// Ends with code 1 if there is anything to repair. Last comes the TEMPO, for the eye to judge: how long the pictures stand, and which are gone (KURZ) before anybody has read them.
// pruefen.py does the second half on the rendered preview: jumps inside a shot, flashes, calm.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { canvas, H, W } from './base.mjs';
import { widthOf } from './type.mjs';

const BLOCK = 30; // px
const COLUMNS = W / BLOCK;
const ROWS = H / BLOCK;
const SUBTITLES = 885; // type above this line only
const SMALLEST = 26; // px on screen
const EVERY = 0.25; // seconds between two looks at the type
const SHORTEST = 1.5; // seconds a picture should stand between two transitions

/** Frees the pictures that nobody needs any more. The canvas library only lets go of them when the program pauses for a moment. */
const tidyUp = () => {
  globalThis.gc?.();
  return new Promise((done) => setImmediate(done));
};

/** Mean colour of every 30 × 30 px block. Film grain disappears in the mean, a jumping hand does not. */
export function blocks(picture) {
  const bytes = picture.data();
  const sums = new Float64Array(COLUMNS * ROWS * 3);
  for (let y = 0, i = 0; y < H; y++) {
    const row = Math.floor(y / BLOCK) * COLUMNS;
    for (let x = 0; x < W; x++, i += 4) {
      const cell = (row + Math.floor(x / BLOCK)) * 3;
      sums[cell] += bytes[i];
      sums[cell + 1] += bytes[i + 1];
      sums[cell + 2] += bytes[i + 2];
    }
  }
  return sums.map((sum) => sum / BLOCK ** 2);
}

/** How much every block changes from one picture to another, 0..255 */
const changes = (one, other) => Array.from({ length: one.length / 3 }, (_, cell) => Math.max(...[0, 1, 2].map((k) => Math.abs(one[cell * 3 + k] - other[cell * 3 + k]))));

/** Where two pictures differ: how many blocks, how much at most (0..255), and the middle of the differing part on screen. usual = how much every block changes anyway */
export function difference(one, other, least = 7, usual = null) {
  let count = 0;
  let most = 0;
  let x = 0;
  let y = 0;
  for (const [cell, change] of changes(one, other).entries()) {
    if (change < least || (usual && change < 2 * usual[cell] + 3)) continue;
    most = Math.max(most, change);
    count++;
    x += (cell % COLUMNS) * BLOCK + BLOCK / 2;
    y += Math.floor(cell / COLUMNS) * BLOCK + BLOCK / 2;
  }
  return { count, most, at: count ? [Math.round(x / count), Math.round(y / count)] : null };
}

/** How much there is to see: standard deviation of the brightness over all blocks */
function contrast(means) {
  const light = Array.from({ length: means.length / 3 }, (_, cell) => 0.2126 * means[cell * 3] + 0.7152 * means[cell * 3 + 1] + 0.0722 * means[cell * 3 + 2]);
  const mean = light.reduce((sum, value) => sum + value, 0) / light.length;
  return Math.sqrt(light.reduce((sum, value) => sum + (value - mean) ** 2, 0) / light.length);
}

const clock = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;

/** What jumps at this moment. Something fast also changes within a thousandth of a second, so only what changes much more than just before and just after counts. */
async function seam(look, moment) {
  const [before, after] = [await look(moment - 5e-4), await look(moment + 5e-4)];
  const first = difference(before, after);
  if (!first.count) return first;
  const [earlier, later] = [await look(moment - 1.5e-3), await look(moment + 1.5e-3)];
  const [coming, going] = [changes(earlier, before), changes(after, later)];
  return difference(before, after, 7, coming.map((change, cell) => Math.max(change, going[cell])));
}

/** Transitions between `from` and `to` (seconds) that jump or run empty */
export async function checkTransitions(film, from = 0, to = film.duration) {
  const found = [];
  const look = async (t) => {
    await film.prepare(t);
    return blocks(film.frame(t));
  };
  for (const shot of film.shots) {
    const way = film.transition(shot);
    if (!way || way.start < from || way.start >= to) continue;
    const name = `${shot.id} → ${way.to.id}`;
    for (const [moment, side] of [[way.start, 'Anfang'], [way.start + way.dur, 'Ende']]) {
      const { count, most, at } = await seam(look, moment);
      if (count) found.push(`KANTE    ${clock(moment)}  ${name}, ${side}: ${count} Felder springen, bis ${Math.round(most)} von 255, um x ${at[0]} y ${at[1]}`);
    }
    for (let u = 0.1; u < 0.95; u += 0.1) {
      const moment = way.start + u * way.dur;
      if (contrast(await look(moment)) < 2.5) {
        found.push(`LEER     ${clock(moment)}  ${name}: bei u = ${u.toFixed(1)} ist nichts zu sehen`);
        break;
      }
    }
    await tidyUp();
  }
  return found;
}

/** Type in the subtitles, cut by the edge, or too small to read */
export async function checkType(film, from = 0, to = film.duration) {
  const prototype = Object.getPrototypeOf(canvas(4, 4)[1]);
  const { fillText } = prototype;
  let seen = [];
  prototype.fillText = function record(text, x, y, ...rest) {
    if (this.canvas.width === W && this.canvas.height === H && this.globalAlpha > 0.3 && text.trim().length > 1) seen.push(place(this, text, x, y));
    return fillText.call(this, text, x, y, ...rest);
  };
  const lines = new Map();
  try {
    for (let t = from; t < Math.min(to, film.duration); t += EVERY) {
      if (film.shots.some((shot) => {
        const way = film.transition(shot);
        return way && t > way.start - 0.05 && t < way.start + way.dur + 0.05;
      })) continue;
      const shot = film.shots.findLast(({ a }) => t >= a);
      seen = [];
      await film.prepare(t);
      film.frame(t);
      if (Math.round(t / EVERY) % 8 === 0) await tidyUp();
      for (const { text, left, right, top, bottom, size } of seen) {
        const key = `${shot.id} ${text}`;
        const line = lines.get(key) ?? { id: shot.id, text, first: t, size: 0, low: 0, cut: 0, times: 0 };
        const onScreen = right > 0 && left < W && bottom > 0 && top < H;
        line.size = Math.max(line.size, size);
        line.low += onScreen && bottom > SUBTITLES;
        line.cut += onScreen && (left < 0 || right > W || top < 0);
        line.times++;
        lines.set(key, line);
      }
    }
  } finally {
    prototype.fillText = fillText;
  }
  return [...lines.values()].flatMap(({ id, text, first, size, low, cut, times }) => {
    const faults = [
      low > times / 3 && 'liegt in den Untertiteln',
      cut > times / 3 && 'ist am Bildrand abgeschnitten',
      size < SMALLEST && `ist mit ${Math.round(size)} px zu klein`,
    ].filter(Boolean);
    return faults.map((fault) => `SCHRIFT  ${clock(first)}  ${id}: „${text.slice(0, 50)}“ ${fault}`);
  });
}

/** The box of a line of type on screen */
function place(ctx, text, x, y) {
  const { a, b, c, d, e, f } = ctx.getTransform();
  const [, size, family] = /([\d.]+)px "?([^"]+)"?/.exec(ctx.font);
  const px = Number(size);
  const font = { 'Instrument Serif': 'serif', 'Instrument Serif Italic': 'italic' }[family] ?? 'sans';
  const width = widthOf(ctx, text, { size: px, font, weight: Number(/^\d+(?= )/.exec(ctx.font)?.[0] ?? 600), sp: parseFloat(ctx.letterSpacing) || 0 });
  const corners = [[x, y - 0.7 * px], [x + width, y - 0.7 * px], [x, y], [x + width, y]].map(([px0, py0]) => [a * px0 + c * py0 + e, b * px0 + d * py0 + f]);
  const across = corners.map((corner) => corner[0]);
  const down = corners.map((corner) => corner[1]);
  return { text, left: Math.min(...across), right: Math.max(...across), top: Math.min(...down), bottom: Math.max(...down), size: px * Math.hypot(c, d) };
}

/** How long each picture stands, and how much of that is free: from the landing of the way into it to the start of the way out. Real interviews do not count. */
export function tempo(film, from = 0, to = film.duration) {
  return film.shots.flatMap((shot, i) => {
    if (shot.a < from || shot.a >= to || shot.chunk === 'clips') return [];
    const into = film.transition(film.shots[i - 1]);
    const out = film.transition(shot);
    return [{ id: shot.id, start: shot.a, stands: shot.b - shot.a, free: (out ? out.start : shot.b) - (into ? into.start + into.dur : shot.a) }];
  });
}

const mean = (values) => (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1).replace('.', ',');

if (import.meta.main ?? process.argv[1] === new URL(import.meta.url).pathname) {
  const { values: options } = parseArgs({ options: { film: { type: 'string', default: 'film.mjs' }, from: { type: 'string', default: '0' }, to: { type: 'string' } } });
  const { build } = await import(pathToFileURL(path.resolve(options.film)).href);
  const film = await build();
  const range = [Number(options.from), Number(options.to ?? film.duration)];
  film.complete(...range);
  const found = [...await checkTransitions(film, ...range), ...await checkType(film, ...range)];
  found.push(...[...film.problems].map((problem) => `WORT     ${problem}`));
  found.forEach((line) => console.log(line));
  const ways = film.shots.filter((shot) => shot.a >= range[0] && shot.a < range[1] && film.transition(shot)).length;
  console.log(found.length ? `${found.length} Stellen zu reparieren` : `Alles in Ordnung: ${ways} Übergänge ohne Sprung, Schrift lesbar.`);
  const pictures = tempo(film, ...range);
  if (pictures.length) {
    console.log(`TEMPO    ${pictures.length} Bilder, im Mittel ${mean(pictures.map(({ stands }) => stands))} s, davon ${mean(pictures.map(({ free }) => free))} s ohne Übergang (unter 4 s im Mittel wird es hastig)`);
    pictures.filter(({ free }) => free < SHORTEST).forEach(({ id, start, free }) => console.log(`KURZ     ${clock(start)}  ${id}: nur ${Math.max(0, free).toFixed(1).replace('.', ',')} s ohne Übergang`));
  }
  process.exit(found.length ? 1 : 0);
}
