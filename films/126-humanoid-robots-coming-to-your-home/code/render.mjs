#!/usr/bin/env node
// Render the film (or a range) straight into ffmpeg, or write stills. --scale draws natively at that size (previews are 4x faster at .5).
//   node render.mjs --out part.mp4 [--from 0] [--to 30] [--scale .5] [--crf 17]
// The full-size render only starts with proof that the code was written by the required model (tools/modell_sperre.py); previews (--scale below 1, or --vorschau) stay free.
//   node render.mjs --snap 1,5.5,12 | --every .5 --from 0 --to 10   --dir DIR [--scale .5] [--png 1]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const { build } = await import(process.env.FILM || './film.mjs');
const scale = Number(arg('scale', arg('snap') || arg('every') ? .5 : 1)), fps = 30, film = await build({ scale }), from = Number(arg('from', 0)), to = Math.min(Number(arg('to', film.duration)), film.duration);
if (arg('snap') || arg('every')) {
  const dir = arg('dir', '/home/user/f126/bau/snap'); fs.mkdirSync(dir, { recursive: true }); const list = arg('snap') ? arg('snap').split(',').map(Number) : Array.from({ length: Math.ceil((to - from) / Number(arg('every')) - 1e-6) }, (_, i) => from + i * Number(arg('every')));
  for (const s of list) { const t0 = Date.now(), c = film.frame(Math.round(s * fps) / fps), f = path.join(dir, `t${s.toFixed(2).padStart(7, '0')}.${arg('png') ? 'png' : 'jpg'}`); fs.writeFileSync(f, arg('png') ? c.toBuffer('image/png') : c.toBuffer('image/jpeg', 90)); if (arg('v')) console.log(f, Date.now() - t0, 'ms'); if (global.gc) global.gc(); }
  process.exit(0);
}
const { modellSperre } = await import('../../../tools/modell_sperre.mjs'); modellSperre(new URL(process.env.FILM || './film.mjs', import.meta.url).pathname, { vorschau: scale < 1 || process.argv.includes('--vorschau') });
const w = Math.round(1920 * scale), h = Math.round(1080 * scale), f0 = Math.round(from * fps), f1 = Math.round(to * fps), t0 = Date.now();
const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${w}x${h}`, '-r', String(fps), '-i', '-', '-c:v', 'libx264', '-crf', arg('crf', '17'), '-preset', arg('preset', 'medium'), '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', path.resolve(arg('out', 'out.mp4'))], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let f = f0; f < f1; f++) { const b = film.frame(f / fps).data(); if (!ff.stdin.write(Buffer.from(b))) await new Promise((r) => ff.stdin.once('drain', r)); if (global.gc && f % 60 === 0) global.gc(); if ((f - f0) % 60 === 59) console.log(`frame ${f + 1 - f0}/${f1 - f0}  ${((Date.now() - t0) / (f - f0 + 1)).toFixed(0)} ms/frame`); }
ff.stdin.end(); await new Promise((r) => ff.on('close', r)); console.log(`done ${f1 - f0} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
