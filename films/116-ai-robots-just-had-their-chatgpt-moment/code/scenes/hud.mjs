// Film 116 · global overlay drawn after the master picture: the "SCENARIO · 2030s" insert for the whole scenario block (9.01–9.20).
// Times come from the row anchors (R), so the insert follows any re-timing after audio/rerun.sh.
import { insert } from '../lib/kit.mjs';
export function drawHud(ctx, t, T, R) {
  if (R['9.01'] != null && R['9.21'] != null) insert(ctx, t, R['9.01'] + .3, R['9.21'], 'SCENARIO · 2030s');
}
