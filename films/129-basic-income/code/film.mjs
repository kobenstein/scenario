// Film 129 · I Asked 3 AIs to Make Basic Income Work. The plan of its pictures: docs/MOTION.md, the pictures themselves: scenes/
//   node ../../../bausatz/render.mjs --snap H.02,H.12 --scale .5 --sheet /tmp/bogen.jpg
//   CLIP_FRAMES=/tmp/claude-0/f129/clipframes node --expose-gc ../../../bausatz/render.mjs --out film.mp4 --jobs 4
import { createFilm } from '../../../bausatz/index.mjs';

export const build = () => createFilm({
  dir: import.meta.url,
  chunks: ['hook', 's1', 's2', 's3a', 's3b', 's4', 's5a', 's5b', 's5c', 's5d', 's6', 's7', 'sa', 'sb'],
  typeGlides: true,
  clips: { G1: { row: '3.02', named: [0, 6.1] }, C3: { row: '3.21', leave: 0.8 }, C2: { row: '3.73', name: 'right', leave: 0.8 }, C1: { row: '3.93', leave: 0.8 } },
});
