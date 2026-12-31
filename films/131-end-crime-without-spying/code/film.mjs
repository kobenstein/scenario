// Film 131 · I Asked 3 AIs to End Crime Without Spying. The plan of its pictures: docs/MOTION.md, the pictures themselves: scenes/
//   node ../../../bausatz/render.mjs --snap H.02,H.12 --scale .5 --sheet /tmp/bogen.jpg
//   CLIP_FRAMES=/tmp/f131/clipframes node --expose-gc ../../../bausatz/render.mjs --out film.mp4 --jobs 4
// C5 has no picture of its own (a podcast): scenes/s7.mjs draws row 7.26
import { createFilm } from '../../../bausatz/index.mjs';

export const build = () => createFilm({
  dir: import.meta.url,
  chunks: ['hook', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'],
  typeGlides: true,
  clips: { C1: { row: '1.12' }, C2: { row: '2.13' }, C3: { row: '3.17' }, C4: { row: '6.25' } },
});
