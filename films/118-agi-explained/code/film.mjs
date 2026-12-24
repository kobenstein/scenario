// Film 118 "AGI, Explained in 20 Minutes" on the shared kit (bausatz/).
// Plan: docs/MOTION.md · build rules: docs/BAUBRIEF.md · what several stations draw: lib/f118_kit.mjs
// Row ids and start times: data/rows.json, written by bausatz/shotliste.py from audio/timing.json.
import { createFilm } from '../../../bausatz/index.mjs';

export const build = () => createFilm({
  dir: import.meta.url,
  chunks: ['s0', 's1', 's2', 's3', 's4', 's5', 's6'],
  // The five interview clips. Their frames lie outside the repository: CLIP_FRAMES=/tmp/f118/clipframes
  clips: {
    C7: { row: '1.11' },
    C1: { row: '1.15' },
    C4: { row: '2.11', crop: [63, 71, 1794, 1009] }, // cuts off a line of lettering at the top of the source
    A3: { row: '3.10' },
    C3: { row: '6.10' },
  },
});
