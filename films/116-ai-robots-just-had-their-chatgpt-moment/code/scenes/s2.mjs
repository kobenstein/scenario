// Station 2, 2.01 to 2.21: the library. What your body knows without a word, what the chatbots had to read, and why there was nothing like it for hands. The clip 2.18 comes from scenes/clips.mjs.
import { joins } from '../lib/joins.mjs';
import { calmed } from '../lib/s1.mjs';
import { body } from '../lib/s2-body.mjs';
import { footToTable, library } from '../lib/s2-library.mjs';
import { lightToSock, trails } from '../lib/s2-trails.mjs';

const last = joins['2.21']; // stays as station 3 made it
export default () => [
  ...body(footToTable),
  ...library(lightToSock),
  ...trails(last),
].map((shot) => (shot.out === last ? shot : calmed(shot)));
