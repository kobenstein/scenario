import { createFilm } from '../../../bausatz/index.mjs';

// Solange nicht alle Stationen fertig sind, nennt CHUNKS=hook,s2 die vorhandenen
const ALL = ['hook', 's1a', 's1b', 's2', 's3', 's4a', 's4b', 's5a', 's5b', 's6', 's7', 'ss'];
export const build = () => createFilm({ dir: import.meta.url, chunks: ALL, typeGlides: true });
