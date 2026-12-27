// Part 4a, rows 4.01 to 4.24: places three and two. Every place has a file of its own with its things and its pictures, here they only come together.
import { apart, attic, dive } from '../lib/s4a_attic.mjs';
import { books, crumbles, intoWall, lozenges } from '../lib/s4a_books.mjs';
import { cellar, throughFire } from '../lib/s4a_cellar.mjs';
import { yardFromAbove } from '../lib/s4a_chalk.mjs';
import { comeDown, marbles, opens } from '../lib/s4a_marbles.mjs';
import { intoKeys, piano } from '../lib/s4a_piano.mjs';
import { prizeRide, springs } from '../lib/s4a_prize.mjs';
import { intoWater, puddles } from '../lib/s4a_puddle.mjs';
import { drawers, edgeAgain, golden, level, quote, spoken } from '../lib/s4a_quote.mjs';
import { ride, rideFast } from '../lib/s4a_stairs.mjs';
import { round, sunAt, terrace } from '../lib/s4a_terrace.mjs';
import { calls, upAndOver } from '../lib/s4a_why.mjs';
import { intoBooks, rollTarget, unroll } from '../lib/s4a_unroll.mjs';

export default (T) => [
  { id: '4.01', pre: T.G('Number three looks', 0, T.MR(6)) - T.MR(6), draw: cellar, out: throughFire(sunAt) }, // begins with the hard cut after the break
  { id: '4.02', draw: terrace, out: round(unroll, rollTarget), fast: (s) => [[s.w('volcano') - 0.1, s.w('volcano') + 0.8]] },
  { id: '4.03', draw: unroll, out: intoBooks, fast: (s) => [[s.r('4.04') + 2, s.r('4.04') + 2.6]] }, // with 4.04
  { id: '4.05', draw: books, out: intoWall },
  { id: '4.06', draw: lozenges, out: crumbles },
  { id: '4.07', draw: yardFromAbove, out: comeDown,fast: (s) => [[s.w('prime') - 1.7, s.w('prime') + 0.6], [s.w('seven') - 0.5, s.w('eleven') + 0.4]] },
  { id: '4.08', draw: marbles, fast: (s) => [[s.a - 0.5, s.a + 0.6], [s.r('4.09') + 0.25, s.r('4.09') + 0.8]], out: opens }, // with 4.09
  { id: '4.10', draw: ride, fast: rideFast, out: intoWater }, // one ride, runs through 4.11, 4.12 and 4.13
  { id: '4.14', draw: puddles, fast: (s) => [[s.a, s.e('4.14')]], out: intoKeys },
  { id: '4.15', draw: piano, fast: (s) => [[s.a, s.e('4.16')]], out: apart }, // with 4.16
  { id: '4.17', draw: attic, out: dive, fast: (s) => [[s.w('long') - 0.9, s.w('long') + 0.9], [s.w('someone else') - 0.5, s.w('first') + 0.7]] },
  { id: '4.18', draw: prizeRide, fast: (s) => [[s.r('4.19') - 0.4, s.r('4.19') + 0.8]], out: springs(spoken, level, golden) }, // with 4.19 and 4.20
  { id: '4.21', draw: quote, out: edgeAgain },
  { id: '4.22', draw: drawers, out: upAndOver },
  { id: '4.23', draw: calls, out: (next) => next.wayIn }, // with 4.24
];
