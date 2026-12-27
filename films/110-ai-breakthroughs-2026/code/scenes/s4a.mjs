// Part 4a, rows 4.01 to 4.24: places three and two. Every place has a file of its own with its things and its pictures, here they only come together.
import { yardFromAbove } from '../lib/s4a_chalk.mjs';
import { marbles, opens } from '../lib/s4a_marbles.mjs';
import { ride, rideFast } from '../lib/s4a_stairs.mjs';

export default () => [
  { id: '4.07', draw: yardFromAbove, fast: (s) => [[s.w('prime') - 1.7, s.w('prime') + 0.6], [s.w('seven') - 0.5, s.w('eleven') + 0.4]] },
  { id: '4.08', draw: marbles, fast: (s) => [[s.a - 0.5, s.a + 0.6], [s.r('4.09') + 0.25, s.r('4.09') + 0.8]], out: opens }, // with 4.09
  { id: '4.10', draw: ride, fast: rideFast }, // one ride, runs through 4.11, 4.12 and 4.13
];
