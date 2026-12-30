// Film #117 "AI Will Make Your Body Age Backwards": all scenes on one timeline. Plan: docs/MOTION.md, one picture per sentence: docs/shots.md.
import { createFilm } from '../../../bausatz/index.mjs';

// The interviews with a real picture. C4, C6 and C7 are heard only, so 2.18, 3.27 and 5.37 are drawn like every other shot.
const clips = {
  C3: { row: '3.40' },
  C14: { row: '6.12' },
};

export const build = () => createFilm({
  dir: import.meta.url,
  chunks: ['hook', 's1', 's2a', 's2b', 's3a', 's3b', 's3c', 's4a', 's4b', 's5a', 's5b', 's6', 's6b', 's7', 'end'],
  clips,
});
