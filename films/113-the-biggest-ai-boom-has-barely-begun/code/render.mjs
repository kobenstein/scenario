// render.mjs · film 113 · stills, contact sheets, previews and the final picture (no sound).
//   node render.mjs --snap 12.4,H.05,H.05+1.2 [--out snaps] [--scenes sH] [--blur]      single 1080p frames as PNG; a time is seconds or a sentence id, plus an offset
//   node render.mjs --sheet a.jpg --from H.01 --to H.09 [--every .5] [--cols 5] [--w 480]  contact sheet with times and sentence ids (JPG); --at 1.2,1.6,H.03+.2 for chosen moments
//   node render.mjs --from 0 --to 30 --out p.mp4 [--scale .5] [--jobs 4] [--blur]        part of the film (scale < 1 = preview)
//   STRICT=1 node render.mjs --out film.mp4 --blur --jobs 4                             the whole film: every warning is an error, only with a valid model record
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import v8 from 'node:v8';
import vm from 'node:vm';
import { modellSperre } from '../../../tools/modell_sperre.mjs';
import { W, H, FPS, canvas } from './engine.mjs';
import { build } from './film.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), A = process.argv.slice(2);
const opt = (k, d) => { const i = A.indexOf('--' + k); return i < 0 ? d : A[i + 1]; }, has = (k) => A.includes('--' + k);
// native canvases are freed only when JS collects, and one blurred transition can use 300 MB per frame: collect whenever half a gigabyte has piled up
v8.setFlagsFromString('--expose_gc'); const gc = vm.runInNewContext('gc'), rss = process.memoryUsage.rss; let swept = rss();
const sweep = () => { if (rss() > swept + 5e8) { gc(); swept = rss(); } };
const scale = +opt('scale', 1), blur = has('blur'), scenes = opt('scenes')?.split(',');
const film = await build(scenes ? { scenes } : {});
const { R, E } = film.T;
const when = (s) => { const m = String(s).trim().match(/^(.+?)([+-][\d.]+)?$/), base = R[m[1]] ?? +m[1]; if (!Number.isFinite(base)) throw new Error('unknown moment: ' + s); return base + (m[2] ? +m[2] : 0); };   // '1.12' is a sentence if there is one with that id, else seconds: write 1.120 for the time
const shotAt = (t) => { const { s, A: tr } = film.live(t); return tr ? `${tr.id}>${tr.next.id}` : s.id; };
const still = async (t) => { await film.prepare(t); return film.frame(t, { blur }); };
const list = (s) => s.split(',').filter(Boolean).map(when);

if (has('snap')) {
  const dir = opt('out', path.join(HERE, 'snaps')); fs.mkdirSync(dir, { recursive: true });
  for (const t of list(opt('snap'))) { const f = path.join(dir, `${t.toFixed(2).padStart(7, '0')}.png`); fs.writeFileSync(f, (await still(t)).toBuffer('image/png')); console.log(f, shotAt(t)); }
} else if (has('sheet')) {
  const at = has('at') ? list(opt('at')) : []; if (!at.length) for (let t = when(opt('from', 0)), b = when(opt('to', film.duration)), d = +opt('every', .5); t < b - 1e-6; t += d) at.push(t);
  const cw = +opt('w', 480), ch = Math.round(cw * H / W), cols = Math.min(+opt('cols', 5), at.length), rows = Math.ceil(at.length / cols), [c, x] = canvas(cols * cw, rows * (ch + 26));
  x.fillStyle = '#0b0d1e'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.font = '600 17px Inter'; x.textBaseline = 'middle';
  for (const [i, t] of at.entries()) { const X = (i % cols) * cw, Y = Math.floor(i / cols) * (ch + 26); x.drawImage(await still(t), X, Y + 26, cw - 4, ch - 2); x.fillStyle = '#ffd97e'; x.fillText(`${t.toFixed(2)}  ${shotAt(t)}`, X + 6, Y + 14); sweep(); await new Promise(setImmediate); }
  fs.writeFileSync(opt('sheet'), c.toBuffer('image/jpeg', 88)); console.log(opt('sheet'), `${at.length} frames`);
} else {
  const out = path.resolve(opt('out', 'film.mp4')), f0 = Math.round(when(opt('from', 0)) * FPS), f1 = Math.round(when(opt('to', film.duration)) * FPS), jobs = +opt('jobs', 1), worker = has('worker');
  if (!worker) modellSperre(path.join(HERE, 'film.mjs'), { vorschau: scale < 1 || has('vorschau') });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (jobs > 1) await shards(out, f0, f1, jobs); else await part(out, f0, f1);
}

async function part(out, f0, f1) {
  const w = Math.round(W * scale / 2) * 2, h = Math.round(H * scale / 2) * 2, [c, x] = canvas(w, h);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${w}x${h}`, '-r', `${FPS}`, '-i', '-', '-c:v', 'libx264', '-preset', scale < 1 ? 'veryfast' : 'medium', '-crf', scale < 1 ? '23' : '15', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((r, j) => ff.on('close', (code, sig) => (code === 0 ? r() : j(new Error(`ffmpeg ${sig ?? code}`))))), t0 = Date.now();
  for (let f = f0; f < f1; f++) {
    const im = await still(f / FPS); x.reset(); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, w, h); const px = Buffer.from(x.getImageData(0, 0, w, h).data.buffer);
    if (!ff.stdin.write(px)) await new Promise((r) => ff.stdin.once('drain', r));
    sweep();
    if ((f - f0) % 150 === 149) console.log(`${path.basename(out)} ${f - f0 + 1}/${f1 - f0} · ${((Date.now() - t0) / (f - f0 + 1)).toFixed(0)} ms per frame · ${(process.memoryUsage().rss / 1e9).toFixed(1)} GB`);
  }
  ff.stdin.end(); await done; console.log('ok', out, ((Date.now() - t0) / 1000).toFixed(0) + ' s');
}

// several processes, each a run of the film; the parts are joined without encoding again. Parts are short: the slow stretches spread evenly over the processes, and no process lives long
// enough to fill the memory. A part that dies is rendered once more, a second time it stops the render.
async function shards(out, f0, f1, jobs) {
  const n = Math.max(jobs, Math.ceil((f1 - f0) / 300)), dir = fs.mkdtempSync(out + '.parts-'), files = [], todo = [];
  for (let i = 0; i < n; i++) { const a = f0 + Math.round((f1 - f0) * i / n), b = f0 + Math.round((f1 - f0) * (i + 1) / n), file = path.join(dir, `${String(i).padStart(3, '0')}.mp4`); files.push(file); todo.push([a, b, file]); }
  const rest = ['scenes', 'scale'].flatMap((k) => (has(k) ? ['--' + k, opt(k)] : [])).concat(blur ? ['--blur'] : []);
  const run = ([a, b, file]) => new Promise((r, j) => spawn(process.execPath, [fileURLToPath(import.meta.url), '--worker', '--from', `${a / FPS}`, '--to', `${b / FPS}`, '--out', file, ...rest], { stdio: 'inherit' }).on('close', (code, sig) => (code === 0 ? r() : j(new Error(`part ${file} failed (${sig ?? code})`)))));
  await Promise.all(Array.from({ length: jobs }, async () => { while (todo.length) { const job = todo.shift(); await run(job).catch((e) => (console.error(e.message, '· once more'), run(job))); } }));
  const txt = path.join(dir, 'list.txt'); fs.writeFileSync(txt, files.map((f) => `file '${f}'`).join('\n'));
  await new Promise((r, j) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', txt, '-c', 'copy', '-movflags', '+faststart', out], { stdio: 'inherit' }).on('close', (code, sig) => (code === 0 ? r() : j(new Error(`concat ${sig ?? code}`)))));
  fs.rmSync(dir, { recursive: true }); console.log('ok', out, `${n} parts`);
}
