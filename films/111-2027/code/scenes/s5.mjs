// Station 5 · One year that landed: KJ, his doctor, his parents, and the tower
import { cab, glassOpens, throughTheGlass } from '../lib/s5_cab.mjs';
import { steamfitter } from '../lib/s5_coach.mjs';
import { crib } from '../lib/s5_crib.mjs';
import { clipBecomesCursor, email } from '../lib/s5_cursor.mjs';
import { decade, wheelIsAYear } from '../lib/s5_decade.mjs';
import { capIsAnEgg, eggs } from '../lib/s5_eggs.mjs';
import { field } from '../lib/s5_field.mjs';
import { hardest, pastTheStand } from '../lib/s5_hardest.mjs';
import { dad, jerseyOpens } from '../lib/s5_jersey.mjs';
import { backOntoTheRunway, landing, underTheBelly } from '../lib/s5_landing.mjs';
import { legs } from '../lib/s5_legs.mjs';
import { betweenTwoHouses, nextdoor } from '../lib/s5_nextdoor.mjs';
import { bundleIsPipes, endsAreWindows, pipes, throughHisWindow, windows } from '../lib/s5_pipes.mjs';
import { quick } from '../lib/s5_quick.mjs';
import { strokeIsAPipe } from '../lib/s5_steam.mjs';
import { ampouleFliesOff, valves } from '../lib/s5_valves.mjs';
import { lampIsMedicine, walk } from '../lib/s5_walk.mjs';
import { paneCloses, yes } from '../lib/s5_yes.mjs';

export default () => [
  { id: '5.01', pre: 1.4, draw: crib, out: bundleIsPipes },
  { id: '5.02', draw: pipes, fast: quick.pipes, out: endsAreWindows },
  { id: '5.03', draw: windows, out: throughHisWindow },
  { id: '5.04', draw: dad, out: jerseyOpens },
  { id: '5.06', pre: 0.76, draw: email, fast: quick.email, fromClip: clipBecomesCursor, out: ampouleFliesOff },
  { id: '5.08', draw: valves, fast: quick.valves, out: wheelIsAYear },
  { id: '5.09', draw: decade, fast: quick.decade, out: backOntoTheRunway },
  { id: '5.12', draw: landing, out: underTheBelly },
  { id: '5.13', draw: legs, fast: quick.legs, out: capIsAnEgg },
  { id: '5.15', draw: eggs, fast: quick.eggs, out: pastTheStand },
  { id: '5.16', draw: hardest, fast: quick.hardest, out: throughTheGlass },
  { id: '5.17', draw: cab, fast: quick.cab, out: glassOpens },
  { id: '5.23', pre: 0.76, draw: yes, fast: quick.yes, fromClip: paneCloses, out: lampIsMedicine },
  { id: '5.25', draw: walk, fast: quick.walk, out: strokeIsAPipe },
  { id: '5.30', draw: steamfitter, fast: quick.steamfitter, out: betweenTwoHouses },
  { id: '5.32', draw: nextdoor, fast: quick.nextdoor },
  { id: '5.36', pre: 0.27, draw: field, fast: quick.field }, // with 5.37. The same place and the same flight of the camera as in 5.32, so there is no cut
];
