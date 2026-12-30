// Station 10, one number and the end, 10.01 to the last frame. It begins after the hard cut of a commercial break. Every group of pictures stands in its own file, in the order in which they are seen; a group gets the way into the next one from there.
import { calmed } from '../lib/s1.mjs';
import watch from '../lib/s10-watch.mjs';
import checks, { intoThePhone } from '../lib/s10-checks.mjs';
import land, { ontoTheLand } from '../lib/s10-land.mjs';
import measure, { ontoTheSoup } from '../lib/s10-measure.mjs';
import someYear, { intoTheMorning } from '../lib/s10-someyear.mjs';
import hand, { underTheTable } from '../lib/s10-hand.mjs';
import street, { ontoTheStreet } from '../lib/s10-street.mjs';

export default (T) => [...watch(T, intoThePhone), ...checks(T, ontoTheLand), ...land(T, ontoTheSoup), ...measure(T, intoTheMorning), ...someYear(T, underTheTable), ...hand(T, ontoTheStreet), ...street(T)].map(calmed);
