// The hook, H.01 to H.30: why this matters, in thirty pictures. Every group of pictures stands in its own file, in the order in which they are seen.
import kitchen from '../lib/hook-kitchen.mjs';
import evenings, { panToLid } from '../lib/hook-evenings.mjs';
import coffee from '../lib/hook-coffee.mjs';
import house from '../lib/hook-house.mjs';
import mind from '../lib/hook-mind.mjs';
import now from '../lib/hook-now.mjs';
import proof from '../lib/hook-proof.mjs';
import sure from '../lib/hook-sure.mjs';
import wave from '../lib/hook-wave.mjs';

export default (T) => [{ ...kitchen, out: panToLid }, ...evenings, ...wave, ...sure, ...house, ...proof, ...coffee, ...mind, ...now];
