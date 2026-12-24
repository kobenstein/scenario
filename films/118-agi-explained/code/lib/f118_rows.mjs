// Start of every row in seconds, and shots whose lead-in hangs on the voice instead of on a fixed number.
import fs from 'node:fs';

const rows = JSON.parse(fs.readFileSync(new URL('../data/rows.json', import.meta.url), 'utf8'));
/** R['3.18'] = when row 3.18 starts */
export const R = Object.fromEntries(rows.map(({ id, start }) => [id, start]));
/** pre may be a function here: pre: (R, T) => R['2.01'] − T.MR(1) starts the shot exactly on the ad break */
export const timed = (T, shots) => shots.map((shot) => (typeof shot.pre === 'function' ? { ...shot, pre: shot.pre(R, T) } : shot));
