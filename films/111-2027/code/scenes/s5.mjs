// Station 5 · One year that landed: KJ, his doctor, his parents, and the tower
import { crib } from '../lib/s5_crib.mjs';
import { dad, jerseyOpens } from '../lib/s5_jersey.mjs';
import { bundleIsPipes, endsAreWindows, pipes, throughHisWindow, windows } from '../lib/s5_pipes.mjs';

export default () => [
  { id: '5.01', pre: 1.4, draw: crib, out: bundleIsPipes },
  { id: '5.02', draw: pipes, out: endsAreWindows },
  { id: '5.03', draw: windows, out: throughHisWindow },
  { id: '5.04', draw: dad, out: jerseyOpens },
];
