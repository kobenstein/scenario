// The ways from one station into the next. The last shot of a station uses its entry as `out`, whoever builds the second station writes it.
import { throughTheDisc } from './s1-measure.mjs';

export const joins = {
  'H.30': throughTheDisc,
};
