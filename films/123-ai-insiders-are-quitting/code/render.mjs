#!/usr/bin/env node
// Film 123 · render. The pictures go straight from the canvas into ffmpeg, or become stills to look at. All times in seconds.
//
//   node render.mjs --out part.mp4 [--from 0] [--to 30] [--scale .5] [--jobs 4] [--fps 30] [--crf 18] [--preset medium]
//   node render.mjs --snap 1,5.5,12 [--dir snaps] [--scale .5]
//
// Everything below 1080p is a preview. At full size the model lock has to be open, see tools/modell_sperre.py.
// STRICT=1 is for the final render: any warning of the film ends it, so a makeshift (a clip without frames, a carrier that jumps) never gets into the master.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { setFlagsFromString } from 'node:v8';
import { runInNewContext } from 'node:vm';
import { createCanvas } from '@napi-rs/canvas';
import { modellSperre } from '../../../tools/modell_sperre.mjs';

const text = (fallback) => ({ type: 'string', ...(fallback !== undefined && { default: fallback }) });
const { values: options } = parseArgs({
  options: { out: text('out.mp4'), from: text('0'), to: text(), fps: text('30'), scale: text(), crf: text('18'), preset: text('medium'), jobs: text('1'), snap: text(), dir: text('snaps') },
});
const scale = Number(options.scale ?? (options.snap ? .5 : 1)), fps = Number(options.fps);
const entry = process.env.FILM ?? './film.mjs';
if (!options.snap) modellSperre(fileURLToPath(new URL(entry, import.meta.url)), { vorschau: scale < 1 });
if (process.env.STRICT) console.warn = (...words) => { throw new Error(words.join(' ')); };

const { build } = await import(entry), film = await build();
const size = [1920, 1080].map((side) => 2 * Math.round(side * scale / 2));   // video needs even sides
const small = createCanvas(...size), pen = small.getContext('2d');

// The memory of a canvas is given back only when JavaScript tidies up, and it does not know how much hangs on it.
setFlagsFromString('--expose-gc');
const tidyUp = runInNewContext('gc');

/** The picture at second t in the wanted size. */
async function pictureAt(t) {
  await film.prepare(t);
  const sheet = film.frame(t);
  if (scale === 1) return sheet;
  pen.drawImage(sheet, 0, 0, ...size);
  return small;
}

async function stills() {
  mkdirSync(options.dir, { recursive: true });
  for (const t of options.snap.split(',').map(Number)) {
    const file = join(options.dir, `t${t.toFixed(2).padStart(7, '0')}.jpg`);
    writeFileSync(file, await (await pictureAt(t)).encode('jpeg', 88));
    console.log(file);
  }
}

/** Frames first … end − 1 as one video. */
async function video(first, end) {
  // BT.709 with tags. Without them a player guesses, and the gold of the film is not the gold of the stills.
  const colours = ['-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
  const encoder = spawn('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', size.join('x'), '-r', String(fps), '-i', '-',
    '-c:v', 'libx264', '-crf', options.crf, '-preset', options.preset, '-tune', 'grain', '-pix_fmt', 'yuv420p', ...colours, resolve(options.out),
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = once(encoder, 'close'), started = Date.now(), pace = (n) => Math.round((Date.now() - started) / n);
  for (let number = first; number < end && encoder.exitCode === null; number++) {
    const pixels = Buffer.from((await pictureAt(number / fps)).data());
    if (!encoder.stdin.write(pixels)) await Promise.race([once(encoder.stdin, 'drain'), closed]);
    if (number % 30 === 0) tidyUp();
    const done = number + 1 - first;
    if (done % 150 === 0) console.log(`frame ${done}/${end - first}  ${pace(done)} ms/frame`);
  }
  encoder.stdin.end();
  const [code] = await closed;
  if (code !== 0) throw new Error(`ffmpeg stopped with code ${code}`);
  console.log(`${options.out}: ${end - first} frames, ${pace(end - first)} ms/frame`);
}

const run = (command, args) => new Promise((done, failed) => {
  spawn(command, args, { stdio: 'inherit' }).on('error', failed).on('close', (code) => (code === 0 ? done() : failed(new Error(`${command} stopped with code ${code}`))));
});

/** The same in pieces of at most 20 s, several at a time. Short pieces also keep the memory small. */
async function videoInPieces(first, end, jobs) {
  const folder = mkdtempSync(join(tmpdir(), 'f123-')), length = Math.min(20 * fps, Math.ceil((end - first) / jobs)), pieces = [];
  for (let from = first; from < end; from += length) pieces.push({ file: join(folder, `${String(from).padStart(6, '0')}.mp4`), from, to: Math.min(end, from + length) });
  const waiting = [...pieces], same = ['fps', 'crf', 'preset'].flatMap((name) => [`--${name}`, options[name]]);
  const worker = async () => {
    for (let piece = waiting.shift(); piece; piece = waiting.shift()) {
      await run(process.execPath, [fileURLToPath(import.meta.url), '--from', String(piece.from / fps), '--to', String(piece.to / fps), '--scale', String(scale), ...same, '--out', piece.file]);
    }
  };
  await Promise.all(Array.from({ length: jobs }, worker));
  const list = join(folder, 'pieces.txt');
  writeFileSync(list, pieces.map(({ file }) => `file '${file}'\n`).join(''));
  await run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', resolve(options.out)]);
  rmSync(folder, { recursive: true });
  console.log(`${options.out}: ${end - first} frames from ${pieces.length} pieces`);
}

if (options.snap) await stills();
else {
  const frame = (seconds) => Math.round(Math.min(Number(seconds), film.duration) * fps), jobs = Number(options.jobs);
  const range = [frame(options.from), frame(options.to ?? film.duration)];
  await (jobs > 1 ? videoInPieces(...range, jobs) : video(...range));
}
