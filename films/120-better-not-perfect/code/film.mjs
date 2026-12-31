// Film 120 "The Future of AI Is Better, Not Perfect" on the shared kit (bausatz/).
// Plan: docs/MOTION.md · build rules: docs/BAUBRIEF.md · what several stations draw: lib/f120_teile.mjs
// Row ids and start times: data/rows.json, written by bausatz/shotliste.py from audio/timing.json.
import { createFilm } from '../../../bausatz/index.mjs';

export const build = () => createFilm({
  dir: import.meta.url,
  chunks: ['hook', 's1', 's2', 's3', 's4', 's5', 's6', 's7'],
  typeGlides: true,
  // The five interview clips. Their frames lie outside the repository: bash audio/clip_frames.sh <clips> $CLIP_FRAMES
  clips: {
    C6: { row: '2.08', named: [4.1] }, // before that the source cuts to the interviewer
    C1: { row: '2.26' },
    C7: { row: '4.08', named: [[3.2, 6.33], [7.7]] }, // wide shot of both first, then the interviewer from 6.33 to 7.57
    C4: { row: '4.22' },
    C2: { row: '6.18' }, // a square picture, set into its drawn stage by audio/clip_stage.mjs
  },
});
