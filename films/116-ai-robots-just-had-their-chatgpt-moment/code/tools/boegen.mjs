// Contact sheets from a rendered preview, for builders and critics. Run it in code/:
//   node tools/boegen.mjs vorschau.mp4 --start 66.1 --out /tmp/claude-0/f116/s1                    one picture every half second, and every transition as a strip of 12
//   node tools/boegen.mjs vorschau.mp4 --start 66.1 --out … --at 78.2,81 --span 1.2           only strips at these seconds
// --start = second of the film at which the preview begins. CHUNKS=s1 in the environment keeps it to one part.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { canvas, loadImage, type } from '../../../../bausatz/index.mjs';
import { build } from '../film.mjs';

const { values: { start, out, at, span, every }, positionals: [video] } = parseArgs({
  allowPositionals: true,
  options: { start: { type: 'string', default: '0' }, out: { type: 'string', default: '.' }, at: { type: 'string' }, span: { type: 'string', default: '1.2' }, every: { type: 'string', default: '0.5' } },
});
const [ACROSS, DOWN, WIDE, HIGH] = [4, 6, 480, 270];
const RATE = 30;
const begin = Number(start);
const length = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]));
const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'boegen-'));
execFileSync('ffmpeg', ['-v', 'error', '-i', video, '-vf', `fps=${RATE},scale=${WIDE}:${HIGH}`, '-q:v', '4', path.join(folder, '%06d.jpg')]);
const frames = fs.readdirSync(folder).length;

const film = await build();
const shotAt = (t) => film.shots.findLast((shot) => t >= shot.a) ?? film.shots[0];

/** pictures = [[second of the film, label], …], 24 on a sheet */
async function sheets(name, pictures) {
  const files = [];
  for (let from = 0; from < pictures.length; from += ACROSS * DOWN) {
    const group = pictures.slice(from, from + ACROSS * DOWN);
    const [page, ctx] = canvas(ACROSS * WIDE, Math.ceil(group.length / ACROSS) * HIGH);
    for (const [i, [t, label]] of group.entries()) {
      const number = Math.min(frames, Math.max(1, Math.round((t - begin) * RATE) + 1));
      const [x, y] = [(i % ACROSS) * WIDE, Math.floor(i / ACROSS) * HIGH];
      ctx.drawImage(await loadImage(fs.readFileSync(path.join(folder, `${String(number).padStart(6, '0')}.jpg`))), x, y);
      ctx.fillStyle = 'rgba(0,0,0,.72)';
      ctx.fillRect(x, y, 26 + label.length * 10.5, 26);
      type(ctx, label, x + 8, y + 19, { size: 18, font: 'sans', weight: 600, color: '#ffff66' });
    }
    const file = path.join(out, `${name}-${String(files.length + 1).padStart(2, '0')}.jpg`);
    fs.writeFileSync(file, await page.encode('jpeg', 86));
    files.push(file);
  }
  return files;
}

const strip = (from, dur, label) => Array.from({ length: 12 }, (_, i) => [from + (i / 11) * dur, `${label} ${(from + (i / 11) * dur).toFixed(2)}`]);
const inside = (t) => t >= begin - 0.01 && t <= begin + length;
fs.mkdirSync(out, { recursive: true });
if (at) {
  console.log((await sheets('stelle', at.split(',').flatMap((t) => strip(Number(t), Number(span), shotAt(Number(t)).id)))).join('\n'));
} else {
  const halves = [];
  for (let t = begin; t < begin + length; t += Number(every)) halves.push([t, `${shotAt(t).id} ${t.toFixed(1)}`]);
  const ways = film.shots.map((shot) => film.transition(shot)).filter((way) => way && inside(way.start) && inside(way.start + way.dur));
  // a little before and after, so that a jump at either end can be seen
  const strips = ways.flatMap(({ from, to, start: first, dur }) => strip(first - 0.07, dur + 0.14, `${from.id} to ${to.id}`));
  console.log([...await sheets('bogen', halves), ...await sheets('wege', strips)].join('\n'));
}
fs.rmSync(folder, { recursive: true });
