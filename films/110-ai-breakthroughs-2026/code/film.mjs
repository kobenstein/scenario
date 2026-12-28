// Film 110 · The 30 Biggest AI Breakthroughs of 2026
import { createFilm } from '../../../bausatz/index.mjs';

// The ten parts in film order. The kit loads them with import(`./scenes/${part}.mjs`), and tools/modell_sperre.py needs exactly this line to find and check them.
const PARTS = ['hook', 's1a', 's1b', 's2a', 's2b', 's2c', 's3', 's4a', 's4b', 's5'];

// C7 is missing on purpose: Martin Bridson is only heard, row 4.21 is a drawn picture. C1, C5 and C8 are framed cards, see audio/clip_stage.mjs.
const CLIPS = { C1: { row: '1.10' }, C4: { row: '2.42' }, C2: { row: '2.70' }, C5: { row: '3.23' }, C6: { row: '3.42' }, C8: { row: '4.44' } };

export const build = () => createFilm({ dir: import.meta.url, chunks: PARTS, clips: CLIPS, typeGlides: true });
