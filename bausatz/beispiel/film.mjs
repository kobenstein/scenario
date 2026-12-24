// A film of twelve seconds that shows how everything fits together. Copy how it is built, never its pictures: lantern, house and map belong to this example.
//   cd bausatz/beispiel && node ../render.mjs --snap 1.5,6,10 && node --expose-gc ../render.mjs --out beispiel.mp4 --scale .5
import { createFilm } from '../index.mjs';

export const build = () => createFilm({ dir: import.meta.url, chunks: ['licht'] });
