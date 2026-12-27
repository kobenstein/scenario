// Film 116 · AI Robots Just Had Their ChatGPT Moment.   CHUNKS=hook,s1 builds only some parts, the interview clips always come along.
import { createFilm } from '../../../bausatz/index.mjs';
import { prepareClips } from './lib/footage.mjs';

if (process.env.CHUNKS && !process.env.CHUNKS.split(',').includes('clips')) process.env.CHUNKS += ',clips';

export const build = async () => {
  const film = await createFilm({
    dir: import.meta.url,
    chunks: ['hook', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 'clips'],
  });
  return { ...film, prepare: (t) => prepareClips(film.T, t) };
};
