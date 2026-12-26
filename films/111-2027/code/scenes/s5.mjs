// Station 5 · One year that landed: KJ, his doctor, his parents, and the tower
import { crib } from '../lib/s5_crib.mjs';
import { clipBecomesCursor, email } from '../lib/s5_cursor.mjs';
import { decade, wheelIsAYear } from '../lib/s5_decade.mjs';
import { dad, jerseyOpens } from '../lib/s5_jersey.mjs';
import { backOntoTheRunway, landing } from '../lib/s5_landing.mjs';
import { bundleIsPipes, endsAreWindows, pipes, throughHisWindow, windows } from '../lib/s5_pipes.mjs';
import { ampouleFliesOff, valves } from '../lib/s5_valves.mjs';

export default () => [
  { id: '5.01', pre: 1.4, draw: crib, out: bundleIsPipes },
  { id: '5.02', draw: pipes, out: endsAreWindows },
  { id: '5.03', draw: windows, out: throughHisWindow },
  { id: '5.04', draw: dad, out: jerseyOpens },
  { id: '5.06', pre: 0.76, draw: email, fromClip: clipBecomesCursor, out: ampouleFliesOff },
  { id: '5.08', draw: valves, out: wheelIsAYear },
  { id: '5.09', draw: decade, out: backOntoTheRunway },
  { id: '5.12', draw: landing },
];
