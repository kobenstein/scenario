// The hook, H.01 to H.30: why this matters, in thirty pictures. Every group of pictures stands in its own file, in the order in which they are seen.
import kitchen from '../lib/hook-kitchen.mjs';
import evenings, { panToLid } from '../lib/hook-evenings.mjs';
import sure from '../lib/hook-sure.mjs';
import wave from '../lib/hook-wave.mjs';

export default (T) => [{ ...kitchen, out: panToLid }, ...evenings, ...wave, ...sure];
