// Film 126, "Humanoid Robots Coming to Your Home in 2027". Render and check it with ../../../bausatz/, see its README.
import { createFilm } from '../../../bausatz/index.mjs';

/** The real clips: the row each one plays in, crop = what we show of the source */
const CLIPS = {
  C5: { row: 'H.23' },
  C4: { row: '1.58' },
  C7: { row: '2.10', named: [6.85] }, // until then the broadcaster's own tag says who she is, and its first subtitle reaches up to ours
  C3: { row: '4.17' },
  C2: { row: '4.47' },
  C8: { row: '4.63' },
  C1: { row: '4.82' },
};

export const build = () => createFilm({
  dir: import.meta.url,
  chunks: ['hook', 'hook2', 's1a', 's1b', 's2a', 's2b', 's3', 's4a', 's4b', 's5a', 's5b'],
  clips: CLIPS,
});
