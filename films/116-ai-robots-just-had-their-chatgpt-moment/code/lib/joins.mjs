// The ways from one station into the next. The last shot of a station uses its entry as `out`, whoever builds the second station writes it.
import { throughTheDisc } from './s1-measure.mjs';
import { numberToDrum } from './s3-factory.mjs';
import { popcornToSnow } from './s9-snow.mjs';

export const joins = {
  'H.30': throughTheDisc,
  '2.21': numberToDrum,
  '8.33': popcornToSnow,
};
