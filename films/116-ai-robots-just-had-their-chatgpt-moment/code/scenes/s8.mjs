// Station 8: the same job title, another fate. 8.01 to 8.33.
import cooks from '../lib/s8-cooks.mjs';
import coop, { boxesToNests } from '../lib/s8-coop.mjs';
import jungle from '../lib/s8-jungle.mjs';
import line, { fishToSheet } from '../lib/s8-line.mjs';
import pan from '../lib/s8-pan.mjs';
import sampler, { hatToCloth, houseToStitch } from '../lib/s8-sampler.mjs';
import work, { threadsToPlan } from '../lib/s8-work.mjs';

export default (T) => [
  ...cooks(T, fishToSheet), ...line(T, boxesToNests), ...coop(T, houseToStitch), // two people with one job
  ...sampler(T, hatToCloth), ...jungle(T, threadsToPlan), //                        LEARN A TRADE, its front and its back
  ...work(), ...pan(), //                                                          whoever is called, and what comes after the slow start
];
