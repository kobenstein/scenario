import { createFilm } from '../../../bausatz/index.mjs';

// Solange nicht alle Stationen fertig sind, nennt CHUNKS=hook,s2 die vorhandenen
const ALL = ['hook', 's1a', 's1b', 's2', 's3', 's4a', 's4b', 's5a', 's5b', 's6', 's7', 'ss'];
// Echte Interviews, Bilder nur im privaten Repo. Der Satz davor geht mit openInto hinein, der danach nennt sein `screen`
// 2.5 s of the source before each clip: cut the frames from in - 2.5 s (audio/clips_cfg.json)
const LEAD = 75;
const clips = { C1: { row: '1.13', lead: LEAD }, C3: { row: '1.73', lead: LEAD }, C4: { row: '3.22', lead: LEAD }, C5: { row: '3.38', lead: LEAD }, C6: { row: '5.18', lead: LEAD }, C7: { row: '7.31', lead: LEAD } };

export const build = () => createFilm({ dir: import.meta.url, chunks: ALL, clips, typeGlides: true });
