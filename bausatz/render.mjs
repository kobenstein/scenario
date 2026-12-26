#!/usr/bin/env node
// Turns a film into video, or into stills to look at. Run it in the folder of the film's film.mjs:
//
//   node --expose-gc ../../../bausatz/render.mjs --out film.mp4 --jobs 4               whole film, 1080p, on 4 cores. Needs proof of the model, see tools/modell_sperre.py
//   node --expose-gc ../../../bausatz/render.mjs --out test.mp4 --from 60 --to 90 --scale .5     preview of a part (seconds)
//   node ../../../bausatz/render.mjs --snap 1,5.5,H.06 --dir snaps --scale .4           stills at seconds or in the middle of rows, --snap all = every row
//                                                       --sheet sheet.jpg --cols 3      puts them on one sheet as well
//
// A preview is everything smaller than 1080p, every still, and everything that runs with --vorschau. CHUNKS=hook,s1 builds only these scene files.
// --blur gives everything quick (transitions, the `fast` seconds of a shot) motion blur. It is for the final render: such a frame takes five times as long.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { modellSperre } from '../tools/modell_sperre.mjs';
import { canvas, H, loadImage, W } from './base.mjs';
import { type } from './type.mjs';

const { values: options } = parseArgs({
  options: {
    film: { type: 'string', default: 'film.mjs' },
    out: { type: 'string', default: 'out.mp4' },
    from: { type: 'string', default: '0' },
    to: { type: 'string' },
    fps: { type: 'string', default: '30' },
    scale: { type: 'string' },
    crf: { type: 'string', default: '18' },
    preset: { type: 'string', default: 'medium' },
    jobs: { type: 'string', default: '1' },
    snap: { type: 'string' },
    dir: { type: 'string', default: 'snaps' },
    sheet: { type: 'string' },
    cols: { type: 'string', default: '3' },
    blur: { type: 'boolean', default: false },
    vorschau: { type: 'boolean', default: false },
  },
});
const scale = Number(options.scale ?? (options.snap ? 0.5 : 1));
const preview = options.vorschau || Boolean(options.snap) || scale < 1;
const source = path.resolve(options.film);
modellSperre(source, { vorschau: preview });

const FAULTY = 3; // exit code: the pictures are there, but the film has problems
const SEE_ABOVE = 'There are problems in the film, see above.';

const { build } = await import(pathToFileURL(source).href);
const film = await build();

const fps = Number(options.fps);
const first = Math.round(Number(options.from) * fps);
const end = Math.round(Math.min(Number(options.to ?? film.duration), film.duration) * fps);
if (!options.snap && !film.complete(first / fps, end / fps) && !preview) stop('The film is not complete, so there is no final render.');
// Video needs even side lengths
const size = [W, H].map((side) => Math.round((side * scale) / 2) * 2);
const [scaledPicture, ctx] = canvas(...size);
const { blur } = options;
async function pictureAt(t) {
  await film.prepare(t, { blur });
  const full = film.frame(t, { blur });
  if (scale === 1) return full;
  ctx.drawImage(full, 0, 0, ...size);
  return scaledPicture;
}

let faulty = false;
if (options.snap) await stills();
else if (Number(options.jobs) > 1) faulty = await videoInParts(Number(options.jobs));
else await video();
if (faulty || film.problems.size) stop(SEE_ABOVE);

function stop(message) {
  console.error(message);
  process.exit(FAULTY);
}

async function stills() {
  fs.mkdirSync(options.dir, { recursive: true });
  const built = new Set(film.shots.map((shot) => shot.chunk));
  const last = Math.max(...film.shots.map((shot) => shot.b));
  const rows = [...film.rows.values()];
  const wanted = options.snap === 'all' ? rows.filter(({ start }) => start >= film.shots[0].a && start < last).map(({ id }) => id) : options.snap.split(',');
  const files = [];
  for (const name of wanted) {
    const row = film.rows.get(name);
    const t = row ? row.start + row.dur / 2 : Number(name);
    if (!Number.isFinite(t)) throw new Error(`--snap ${name}: neither seconds nor a row of data/rows.json`);
    film.complete(t, t);
    const file = path.join(options.dir, `${row ? `${name}-` : ''}t${t.toFixed(2).padStart(7, '0')}.jpg`);
    fs.writeFileSync(file, await (await pictureAt(t)).encode('jpeg', 88));
    files.push(file);
  }
  if (options.sheet) await sheet(files);
  console.log(`${files.length} stills from ${[...built].join(', ')} in ${options.dir}${options.sheet ? `, all on ${options.sheet}` : ''}`);
}

/** All stills on one picture, 1920 px wide, each with its row and time */
async function sheet(files) {
  const across = Math.min(Number(options.cols), files.length);
  const width = Math.floor(W / across);
  const height = Math.round((width * H) / W);
  const [page, pageCtx] = canvas(across * width, Math.ceil(files.length / across) * height);
  for (const [i, file] of files.entries()) {
    const x = (i % across) * width;
    const y = Math.floor(i / across) * height;
    pageCtx.drawImage(await loadImage(fs.readFileSync(file)), x, y, width, height);
    pageCtx.fillStyle = 'rgba(0,0,0,.7)';
    pageCtx.fillRect(x, y, 170, 30);
    type(pageCtx, path.basename(file, '.jpg').replace(/t0*(\d)/, '$1'), x + 8, y + 22, { size: 20, font: 'sans', color: '#ffff66' });
  }
  fs.writeFileSync(options.sheet, await page.encode('jpeg', 88));
}

async function video() {
  // BT.709 with tags: without them players guess the colours, and the gold of the film is not the gold of the stills
  const colours = ['-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
  const encoder = spawn('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', size.join('x'), '-r', String(fps), '-i', '-',
    '-c:v', 'libx264', '-crf', options.crf, '-preset', options.preset, '-tune', 'grain', '-pix_fmt', 'yuv420p', ...colours, path.resolve(options.out),
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = once(encoder, 'close');
  const started = Date.now();
  for (let number = first; number < end; number++) {
    const pixels = Buffer.from((await pictureAt(number / fps)).data());
    if (!encoder.stdin.write(pixels)) await Promise.race([once(encoder.stdin, 'drain'), closed]);
    if (encoder.exitCode !== null) break;
    if (number % 90 === 0) globalThis.gc?.(); // the canvas library frees its memory late
    const done = number + 1 - first;
    if (done % 150 === 0) console.log(`${done} of ${end - first} pictures, ${Math.round((Date.now() - started) / done)} ms each`);
  }
  encoder.stdin.end();
  const [code] = await closed;
  if (code !== 0) throw new Error(`ffmpeg stopped with code ${code}`);
  console.log(`${options.out}: ${end - first} pictures in ${Math.round((Date.now() - started) / 1000)} s`);
}

/** The film in parts of at most half a minute, `jobs` of them at the same time. Short parts also keep the memory small. Returns whether a part reported problems. */
async function videoInParts(jobs) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'bausatz-'));
  const length = Math.min(30 * fps, Math.ceil((end - first) / jobs));
  const parts = Array.from({ length: Math.ceil((end - first) / length) }, (_, i) => ({
    file: path.join(folder, `${String(i).padStart(4, '0')}.mp4`), from: first + i * length, to: Math.min(end, first + (i + 1) * length),
  }));
  const waiting = [...parts];
  let faulty = false;
  const said = new Set([SEE_ABOVE, ...[...film.problems].map((problem) => `[film] ${problem}`)]); // every part reports the same problems, we want to read them once
  const run = (command, given) => new Promise((done, failed) => {
    const child = spawn(command, given, { stdio: ['ignore', 'ignore', 'pipe'] });
    createInterface({ input: child.stderr }).on('line', (line) => {
      if (!said.has(line)) console.error(line);
      said.add(line);
    });
    child.on('error', failed).on('close', (code) => {
      if (code === FAULTY) faulty = true;
      else if (code !== 0) return failed(new Error(`${path.basename(command)} stopped with code ${code}`));
      return done();
    });
  });
  const worker = async () => {
    for (let part = waiting.shift(); part; part = waiting.shift()) {
      await run(process.execPath, [
        '--expose-gc', fileURLToPath(import.meta.url), '--film', source, '--out', part.file, '--from', String(part.from / fps), '--to', String(part.to / fps),
        '--fps', options.fps, '--scale', String(scale), '--crf', options.crf, '--preset', options.preset, ...['blur', 'vorschau'].filter((name) => options[name]).map((name) => `--${name}`),
      ]);
      console.log(`${parts.length - waiting.length} of ${parts.length} parts taken, done up to ${Math.round(part.to / fps)} s`);
    }
  };
  await Promise.all(Array.from({ length: jobs }, worker));
  const list = path.join(folder, 'parts.txt');
  fs.writeFileSync(list, parts.map(({ file }) => `file '${file}'\n`).join(''));
  await run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', path.resolve(options.out)]);
  fs.rmSync(folder, { recursive: true });
  console.log(`${options.out}: ${end - first} pictures`);
  return faulty;
}
