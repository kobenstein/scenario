// 15:16–17:36 · Your line. The small yeses that wait for you, a year as slow as any other, midnight, a toy kitchen, and nine years that land in yours.
import { bus } from '../lib/s6_bus.mjs';
import { kitchen } from '../lib/s6_kitchen.mjs';
import { intoTheDrawing } from '../lib/s6_ways.mjs';

export default () => [
  { id: 'S.01', pre: 1.4, draw: kitchen, out: { k: 'fn', lead: 0.36, dur: 1.36, fn: intoTheDrawing } }, // with S.02. The picture changes exactly at the ad break, not at the first word
  { id: 'S.03', draw: bus },
];
