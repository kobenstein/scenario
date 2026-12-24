// Film #117 "AI Will Make Your Body Age Backwards": all scenes on one timeline. Plan: docs/MOTION.md, one picture per sentence: docs/shots.md.
import { createFilm } from '../../../bausatz/index.mjs';

// The interviews with a real picture. C6 and C7 are heard only, so 2.35 and 5.32 are drawn like every other shot.
// The source of C4 cuts to its speaker after 0.33 s, so the picture waits on frame 13.
const clips = {
  C4: { row: '3.26', first: 13 },
  C3: { row: '3.39' },
  C14: { row: '6.14' },
};

export const build = () => createFilm({
  dir: import.meta.url,
  chunks: ['hook', 's1', 's2a', 's2b', 's3a', 's3b', 's4', 's5a', 's5b', 's6', 'end'],
  clips,
});
