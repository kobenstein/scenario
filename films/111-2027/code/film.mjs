// Film 111 · AI Insiders: 2027 Will Feel Like 10 Years. The plan of its pictures: docs/MOTION.md, the pictures themselves: scenes/
//   node ../../../bausatz/render.mjs --snap H.02,H.12 --scale .5 --sheet /tmp/bogen.jpg
//   CLIP_FRAMES=/tmp/clips node --expose-gc ../../../bausatz/render.mjs --out film.mp4 --jobs 4
import { cameraFloat, createFilm } from '../../../bausatz/index.mjs';

export const build = () => createFilm({
  dir: import.meta.url,
  chunks: ['hook', 's1', 's2', 's3', 's4', 's5', 's6'],
  typeGlides: true,
  moments: 11, // the pans of stations 5 and 6 are so quick that five would leave single edges standing
  // the breath of the kit, but it always leans to the same side: at the moment it stood quite level, the slope of all words would flip
  float: (t) => ({ ...cameraFloat(t), r: 0.0012 + 0.0006 * Math.sin(t * 0.27 + 2) }),
  // C1 is only a slide in the original, so station 1 draws it (row 1.35) and only its sound is real.
  // The labels keep clear of Dr. Weber, of Makary's head and of the helmet in C4 (left edge 1120: right of it follows the logo of the company)
  clips: {
    C2: { row: '2.12', name: 'right', source: 'right' },
    C3: { row: '2.36', source: 'right' },
    C4: { row: '3.11', source: 1120 },
    C6: { row: '4.03' },
    C7: { row: '5.05' },
    C8: { row: '5.22' },
  },
});
