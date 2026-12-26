// Sets the three small interview clips into their drawn frames and saves the full pictures for the film.
//   CLIP_FRAMES=/tmp/… node audio/clip_stage.mjs C1 C5 C8          every picture
//   CLIP_FRAMES=/tmp/… node audio/clip_stage.mjs C1 --every 15     only every 15th, to look at
// Reads <CLIP_FRAMES>/raw/<id>/f%05d.jpg from audio/clip_frames.sh, writes <CLIP_FRAMES>/<id>/f%05d.jpg. Neither goes into the repository.
// A stage is a function (ctx, t, tile) of the part that draws around the clip: it paints the whole picture at film time t and puts the picture `tile` into its frame.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { canvas, loadImage, timing } from '../../../../bausatz/index.mjs';

const STAGES = { C1: ['s1a', 'stageC1'], C5: ['s3', 'stageC5'], C8: ['s4b', 'stageC8'] };
const RATE = 30;

const { values: { every }, positionals: wanted } = parseArgs({ allowPositionals: true, options: { every: { type: 'string', default: '1' } } });
const frames = process.env.CLIP_FRAMES;
if (!frames) throw new Error('CLIP_FRAMES is not set');
const T = timing(new URL('timing.json', import.meta.url));

for (const id of wanted.length ? wanted : Object.keys(STAGES)) {
  const [part, name] = STAGES[id];
  const { [name]: stage } = await import(`../lib/${part}_parts.mjs`);
  const tiles = fs.readdirSync(path.join(frames, 'raw', id)).filter((file) => /^f\d+\.jpg$/.test(file)).sort();
  const target = path.join(frames, id);
  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(target, { recursive: true });
  const [picture, ctx] = canvas();
  for (const [i, file] of tiles.entries()) {
    if (i % Number(every)) continue;
    const tile = await loadImage(fs.readFileSync(path.join(frames, 'raw', id, file)));
    ctx.reset();
    stage(ctx, T.clip(id).start + i / RATE, tile);
    fs.writeFileSync(path.join(target, file), await picture.encode('jpeg', 95));
    if (i % 60 === 0) globalThis.gc?.();
  }
  console.log(`${id}: ${fs.readdirSync(target).length} pictures`);
}
