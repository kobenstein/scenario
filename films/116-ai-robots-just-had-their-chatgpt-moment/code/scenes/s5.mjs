// Station 5, the first chat, 5.01 to 5.17. It ends in a hard cut before the commercial break: three dark guards on one line.
import curve, { cornToBall } from '../lib/s5-curve.mjs';
import guest from '../lib/s5-guest.mjs';

export default (T) => [...guest(T, cornToBall), ...curve(T)];
