// Lays the frame of the countdown over a finished film.
//   node tools/bar.mjs FILM.mp4 OUT.mp4             the whole film
//   node tools/bar.mjs FILM.mp4 OUT.mp4 --new 0=a.mp4,1058=b.mp4   and from these seconds on the pictures of another file, as long as it is
//   node tools/bar.mjs FILM.mp4 OUT.jpg --at 71,470 only these seconds, one below the other, to look at
// Between two changes one drawing is enough, so the bars become a list of pictures with a length each, and ffmpeg lays it over the film.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { canvas, H, W } from '../../../../bausatz/index.mjs';
import { bars, IN, moving, SHIFT, steps } from '../lib/bar.mjs';

const FPS = 30;
const [film, out, option, value] = process.argv.slice(2);
const at = option === '--at' && value;
const { places, duration, subscribe } = JSON.parse(fs.readFileSync(new URL('../audio/timing.json', import.meta.url)));
const END = 1179.6; // „So what else did we miss?“ has the whole picture again
/** How far the bars are in, 0..1, as an ffmpeg expression of t. The picture moves with them */
const ease = (from) => `(st(0,clip((t-${from})/${IN},0,1))*0+ld(0)*ld(0)*(3-2*ld(0)))`;
const list = steps(places, { between: [[555.25, 'Two AI headlines we left out on purpose'], [subscribe[0].start - 0.1, '20 down. The top 10 is next']], solved: 1060.3 });

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bar-'));
const draw = (t, name) => {
  const [picture, ctx] = canvas(W, H);
  bars(ctx, t, list, END);
  const file = path.join(dir, `${name}.png`);
  fs.writeFileSync(file, picture.toBuffer('image/png'));
  return file;
};
const moved = `[film]pad=${W}:${H + SHIFT}:0:${SHIFT}:0x070b26,crop=${W}:${H}:0:'${SHIFT}*(1-${ease(list[0].from)}*(1-${ease(END)}))'`;
const ffmpeg = (...options) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...options.map(String)], { stdio: 'inherit' });

if (at) {
  const files = at.split(',').map((t, i) => {
    const file = path.join(dir, `still-${i}.png`);
    ffmpeg('-ss', t, '-i', film, '-i', draw(Number(t), `bar-${i}`), '-filter_complex', `[0:v]setpts=PTS-STARTPTS+${t}/TB[film];${moved}[moved];[1:v]setpts=PTS+${t}/TB[bar];[moved][bar]overlay`, '-frames:v', 1, file);
    return file;
  });
  ffmpeg(...files.flatMap((file) => ['-i', file]), '-filter_complex', files.length > 1 ? `vstack=${files.length},scale=1280:-1` : 'scale=1280:-1', '-q:v', 3, out);
} else {
  const frames = Math.round(duration * FPS);
  const entries = [];
  for (let f = 0; f < frames; f++) {
    if (f && !moving(f / FPS, list, END) && !moving((f - 1) / FPS, list, END)) entries.at(-1).frames++;
    else entries.push({ file: draw(f / FPS, `f${f}`), frames: 1 });
  }
  const pictures = path.join(dir, 'list.txt');
  fs.writeFileSync(pictures, `${entries.map(({ file, frames: n }) => `file '${file}'\nduration ${n / FPS}`).join('\n')}\nfile '${entries.at(-1).file}'\n`);
  // the film in pieces, the new ones in place of the old
  const parts = option === '--new' ? value.split(',').map((part) => part.split('=')).map(([from, file]) => {
    const count = Number(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', file]));
    return { file, from: Math.round(from * FPS), to: Math.round(from * FPS) + count };
  }) : [];
  const kept = [...parts.map(({ to }) => to), 0].sort((a, b) => a - b).map((from) => ({ from, to: Math.min(frames, ...parts.map((part) => part.from).filter((start) => start >= from)) })).filter(({ from, to }) => to > from);
  const pieces = [...parts.map((part, i) => ({ ...part, input: i + 2 })), ...kept.map((piece, i) => ({ ...piece, input: 0, i }))].sort((a, b) => a.from - b.from);
  const old = kept.length > 1 ? `[0:v]setpts=N/(${FPS}*TB),split=${kept.length}${kept.map((_, i) => `[k${i}]`).join('')};` : `[0:v]setpts=N/(${FPS}*TB)[k0];`;
  const cut = pieces.map(({ input, i, from, to }, n) => (input ? `[${input}:v]setpts=N/(${FPS}*TB)[p${n}]` : `[k${i}]trim=start_frame=${from}:end_frame=${to},setpts=N/(${FPS}*TB)[p${n}]`)).join(';');
  const whole = `${old}${cut};${pieces.map((_, n) => `[p${n}]`).join('')}concat=n=${pieces.length}:v=1:a=0[film]`;
  ffmpeg('-i', film, '-f', 'concat', '-safe', 0, '-i', pictures, ...parts.flatMap(({ file }) => ['-i', file]), '-filter_complex', `${whole};[1:v]fps=${FPS},format=yuva420p[bar];[film][bar]overlay=eof_action=repeat`.replace('[film][bar]', `${moved}[moved];[moved][bar]`), '-an', '-r', FPS, '-frames:v', frames,
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', 14, '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', out);
}
fs.rmSync(dir, { recursive: true });
