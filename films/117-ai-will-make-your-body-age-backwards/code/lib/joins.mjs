import { windowToTube } from './b_fair.mjs';

// The ways across the borders between two build stations. joins['2.20'] is the `out` of shot 2.20 into the first shot of the next station.
// They live here because the station that is built second writes them, without touching the scenes of the other one.
// A border without an entry is a hard cut.
export const joins = {
  '2.15': { k: 'fn', lead: 0.45, dur: 1.2, fn: (ctx, u, before, after) => windowToTube(ctx, u, before, after, 1.08) },
};
