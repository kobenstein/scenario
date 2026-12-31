// Clip C3 is only 640 × 360: it runs inside the little screen of the robot on wheels, about 1240 px wide.
// Reads every single picture from CLIP_FRAMES/C3-source, draws the screen round it and writes it to CLIP_FRAMES/C3. Running it twice does no harm.
// First run: the originals are copied from C3 to C3-source.   CLIP_FRAMES=/path node audio/frame_c3.mjs
import fs from 'node:fs';
import path from 'node:path';
import { canvas, loadImage } from '../../../../bausatz/index.mjs';
import { screenFrame } from '../lib/s4a_parts.mjs';

if (!process.env.CLIP_FRAMES) throw new Error('CLIP_FRAMES is not set');
const [target, source] = ['C3', 'C3-source'].map((name) => path.join(process.env.CLIP_FRAMES, name));
const pictures = (folder) => fs.readdirSync(folder).filter((name) => name.endsWith('.jpg')).sort();
if (!fs.existsSync(source)) {
  const half = `${source}-unfinished`;
  fs.cpSync(target, half, { recursive: true });
  fs.renameSync(half, source); // only a complete copy counts as the originals
}
if (pictures(source).length !== pictures(target).length) throw new Error('C3 and C3-source hold different numbers of pictures');
for (const [i, name] of pictures(source).entries()) {
  const [page, ctx] = canvas();
  screenFrame(ctx, await loadImage(path.join(source, name)));
  fs.writeFileSync(path.join(target, name), page.encodeSync('jpeg', 92));
  if (i % 100 === 0) console.log(`${i} ${name}`);
}
console.log(`${pictures(source).length} pictures framed`);
