// Station 4, two clues that it is closer, 4.01 to 4.29. Every group of pictures stands in its own file, in the order in which they are seen.
import brain, { discToRoundabout } from '../lib/s4-brain.mjs';
import factory from '../lib/s4-factory.mjs';
import people, { pastToTower } from '../lib/s4-people.mjs';
import { pinToRing } from '../lib/s5-guest.mjs';
import tables, { ringsToBloom } from '../lib/s4-tables.mjs';

export default (T) => [...factory(T, discToRoundabout), ...brain(T, ringsToBloom), ...tables(T, pastToTower), ...people(T, pinToRing)];
