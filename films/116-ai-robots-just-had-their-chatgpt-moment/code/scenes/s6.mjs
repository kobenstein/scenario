// Station 6, the skeptics, 6.01 to 6.30. It begins after the hard cut of a commercial break. Every group of pictures stands in its own file, in the order in which they are seen; a group gets the way into the next one from there.
import hype from '../lib/s6-hype.mjs';
import test, { tilesToPlates } from '../lib/s6-test.mjs';
import speed, { counterToTable } from '../lib/s6-speed.mjs';
import weight, { footToIron } from '../lib/s6-weight.mjs';
import last from '../lib/s6-last.mjs';

export default (T) => [...hype(T, tilesToPlates), ...test(T, counterToTable), ...speed(T, footToIron), ...weight(T), ...last(T)];
