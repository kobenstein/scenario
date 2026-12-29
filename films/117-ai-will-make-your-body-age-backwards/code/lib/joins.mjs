import { windowToTube } from './b_fair.mjs';
import { EIGHTLINE } from './c_land.mjs';
import { between } from './e_kit.mjs';
import { shotOf } from './d_kit.mjs';
import { doorState, scarfToRope } from './d_door.mjs';
import { lightsToCrowd, plainState } from './d_plain.mjs';
import { ropeToCord } from './f_first.mjs';
import { shadowsToKit } from './f_rumor.mjs';

// The ways across the borders between two build stations. joins['2.20'] is the `out` of shot 2.20 into the first shot of the next station.
// They live here because the station that is built second writes them, without touching the scenes of the other one.
// A border without an entry is a hard cut.
export const joins = {
  '2.15': { k: 'fn', lead: 0.45, dur: 1.2, fn: (ctx, u, before, after) => windowToTube(ctx, u, before, after, 1.08) },
  '4.21': { k: 'fn', lead: 0.35, dur: 1.3, fn: between((ctx, u, before, after, t, s) => lightsToCrowd(ctx, t, u, before, after, EIGHTLINE, plainState(t, s.r('4.22'), s.w))) },
  '5.23': { k: 'fn', lead: 0.6, dur: 1.2, fn: between((ctx, u, before, after, t, s) => scarfToRope(ctx, t, u, after, doorState(t, s), shotOf(s, '5.24', '5.26'))) },
  '6.15': { k: 'fn', lead: 0.35, dur: 1.2, fn: between(shadowsToKit) },
  'S.38': { k: 'fn', lead: 0.55, dur: 0.95, fn: between(ropeToCord) },
};
