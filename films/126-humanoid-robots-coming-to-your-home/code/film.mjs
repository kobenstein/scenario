// Film 126, "Humanoid Robots Coming to Your Home in 2027". Render and check it with ../../../bausatz/, see its README.
import { readFileSync } from 'node:fs';
import { cameraFloat, createFilm, lin, mix, s2 } from '../../../bausatz/index.mjs';

/** The real clips: the row each one plays in, crop = what we show of the source, lead = pictures in the folder before the clip begins (HANDLES in audio/clip_handles.py) */
const CLIPS = {
  C5: { row: 'H.23', named: [[0.2, 3.3], [4.63]] }, // between the two cuts the reporter asks: his name must not stand under her face
  C4: { row: '1.58', lead: 5 },
  C7: { row: '2.10', lead: 30, named: [6.85] }, // until then the broadcaster's own tag says who she is, and its first subtitle reaches up to ours
  C3: { row: '4.17' },
  C2: { row: '4.47', lead: 30, named: [4.85] }, // she is the voice in the robot: her name must not stand beside her sister's face, it comes with the robot after the second cut
  C8: { row: '4.63', lead: 5, named: [0, 5.8] }, // Chifuyu is the voice in the robot; after the cut we see the visitor from behind
  C1: { row: '4.82', first: 4, name: 620, named: [3.6, 6.7] }, // the source flashes three foreign frames; his name only while he sits in the picture
};

/** While the last door opens (HOME_FROM in scenes/s5b.mjs) the breath of the camera runs out, level and unscaled: YouTube lays its cards over the calm wall, and nothing may wander under them */
const LAST_DOOR = JSON.parse(readFileSync(new URL('./data/rows.json', import.meta.url))).find(({ id }) => id === '5.61').start + 1.7;
const breath = (t) => {
  const [{ z, x, y, r }, rest] = [cameraFloat(t), s2(lin(LAST_DOOR + 0.1, LAST_DOOR + 1.3, t))];
  return { z: mix(z, 1, rest), x: x * (1 - rest), y: y * (1 - rest), r: r * (1 - rest) };
};

export const build = () => createFilm({
  dir: import.meta.url,
  chunks: ['hook', 'hook2', 's1a', 's1b', 's2a', 's2b', 's3', 's4a', 's4b', 's5a', 's5b'],
  clips: CLIPS,
  float: breath,
  typeGlides: true, // words stand between whole pixels: else they tick on slow camera moves
});
