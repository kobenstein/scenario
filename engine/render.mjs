#!/usr/bin/env node
// engine/render.mjs · renders a scene file: contact sheets and video. One process per core, segments of one second, encoded where they are made, then joined without a second encode.
//   node engine/render.mjs scene.mjs --sheet 0,1,2.5 --cols 4 --scale .25 --samples 3 --out sheet.jpg
//   node engine/render.mjs scene.mjs --from 0 --to 12.4 --scale 1 --samples 10 --audio mix.wav --out film.mp4
// A scene file exports scene(t, g) and may export setup(g) (once per process), shaders (path of pixel shaders), Painter (another class with the interface of Gfx), shutter(t) and samples(t).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fork, spawn, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
const A = process.argv.slice(2), file = path.resolve(A[0]), opt = (k, d) => { const i = A.indexOf(`--${k}`); return i < 0 ? d : A[i + 1]; };
const fps = +opt('fps', 30), scale = +opt('scale', 1), samples = +opt('samples', 10), out = opt('out', 'out.mp4'), crf = opt('crf', '14'), preset = opt('preset', 'medium');
const open = async () => { const mod = await import(pathToFileURL(file)), { Gfx } = await import('./index.mjs'), g = new (mod.Painter || Gfx)({ scale, shaders: mod.shaders || null }); await mod.setup?.(g); return { mod, g }; };
const shut = (mod, t) => mod.shutter ? mod.shutter(t) : .5, many = (mod, t) => Math.round(samples * (mod.samples ? mod.samples(t) : 1));   // samples(t): fast passages may ask for a multiple

if (process.env.ENGINE_WORKER) {                                                       // ---------- worker: renders the segments it is given
  const { mod, g } = await open(); const enc = ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', `${g.w}x${g.h}`, '-r', `${fps}`, '-i', '-', '-c:v', 'libx264', '-preset', preset, '-crf', crf, '-threads', '1', '-g', `${fps}`, '-bf', '2', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', ...(opt('tune', 'grain') ? ['-tune', opt('tune', 'grain')] : [])];
  process.on('message', async (m) => { if (m.end) process.exit(0); const t0 = performance.now(), ff = spawn('ffmpeg', [...enc, m.out], { stdio: ['pipe', 'inherit', 'inherit'] }), done = new Promise((r, j) => ff.on('close', (c) => c ? j(new Error(`ffmpeg ${c}`)) : r()));
    for (let f = m.a; f < m.b; f++) { const t = f / fps, b = Buffer.from(g.frame(t, mod.scene, { samples: many(mod, t), fps, yuv: true, shutter: shut(mod, t), post: { seed: (f * 7919) % 1000 } })); if (!ff.stdin.write(b)) await new Promise((r) => ff.stdin.once('drain', r)); } ff.stdin.end(); await done; process.send({ i: m.i, ms: (performance.now() - t0) / (m.b - m.a) }); });
  process.send({ ready: 1 });
} else if (A.includes('--sheet')) {                                                    // ---------- contact sheet
  const { mod, g } = await open(), T = opt('sheet').includes(':') ? (() => { const [a, b, s] = opt('sheet').split(':').map(Number), r = []; for (let t = a; t <= b + 1e-6; t += s) r.push(+t.toFixed(3)); return r; })() : opt('sheet').split(',').map(Number), cols = Math.min(+opt('cols', 4), T.length), rows = Math.ceil(T.length / cols), W = g.w, H = g.h, big = Buffer.alloc(W * cols * H * rows * 3), t0 = performance.now();
  T.forEach((t, i) => { const b = g.frame(t, mod.scene, { samples: many(mod, t), fps, shutter: shut(mod, t) }), cx = i % cols, cy = Math.floor(i / cols); for (let r = 0; r < H; r++) b.copy(big, ((cy * H + r) * W * cols + cx * W) * 3, r * W * 3, (r + 1) * W * 3); });
  console.log(`${((performance.now() - t0) / T.length).toFixed(0)} ms per frame`, (g.core?.times?.() || []).map((x) => (x / T.length).toFixed(0)).join(' ')); const f = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W * cols}x${H * rows}`, '-i', '-', '-q:v', '2', out], { stdio: ['pipe', 'inherit', 'inherit'] }); f.stdin.end(big);
} else {                                                                               // ---------- video
  const a = Math.round(+opt('from', 0) * fps), b = Math.round(+opt('to', 5) * fps), seg = +opt('seg', fps), jobs = +opt('jobs', os.cpus().length), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'render-')), q = []; for (let f = a, i = 0; f < b; f += seg, i++) q.push({ i, a: f, b: Math.min(b, f + seg), out: path.join(dir, `${String(i).padStart(5, '0')}.mp4`) });
  const n = q.length, t0 = performance.now(); let left = n, sum = 0; const { loadCore } = await import('./index.mjs'), mod = await import(pathToFileURL(file)); loadCore(mod.shaders || null);
  await new Promise((res, rej) => { for (let j = 0; j < Math.min(jobs, n); j++) { const w = fork(fileURLToPath(import.meta.url), A, { env: { ...process.env, ENGINE_WORKER: '1' } }); w.on('message', (m) => { if (!m.ready) { left--; sum += m.ms; if (left % Math.max(1, Math.round(n / 12)) === 0) console.log(`${n - left}/${n} · ${m.ms.toFixed(0)} ms per frame · ${((performance.now() - t0) / 1000).toFixed(0)} s`); if (!left) res(); } const x = q.shift(); w.send(x || { end: 1 }); }); w.on('exit', (c) => c && rej(new Error(`worker ${c}`))); } });
  const list = path.join(dir, 'list.txt'); fs.writeFileSync(list, Array.from({ length: n }, (_, i) => `file '${String(i).padStart(5, '0')}.mp4'`).join('\n')); const au = opt('audio'), from = a / fps, dur = (b - a) / fps;
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-i', list, ...(au ? ['-ss', `${from}`, '-t', `${dur}`, '-i', au, '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '256k', '-shortest'] : []), '-c:v', 'copy', '-movflags', '+faststart', out], { stdio: 'inherit' }); fs.rmSync(dir, { recursive: true });
  console.log(`${out}: ${b - a} frames, ${(sum / n).toFixed(0)} ms per frame and core, ${((performance.now() - t0) / 1000).toFixed(0)} s in all`);
}
