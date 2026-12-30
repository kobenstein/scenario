// The ways across the borders between two build parts. joins['2.28'] is the `out` of shot 2.28 into the first shot of the next part.
// They live here because the part that is built second writes them, without touching the scenes of the other one.
// A border without an entry is a hard cut. That is right for the five ad breaks and for the clips.
import { bk, halo, lin, mix, ring, s2 } from '../../../../bausatz/index.mjs';
import { darkness } from './hook2_parts.mjs';
import { stillThere } from './hook_parts.mjs';

/** Where your phone is: in H.09, arm up and arm down, and in H.11 */
const [UP, DOWN, THERE] = [[1451, 648], [1462, 813], [664, 878]];
const placed = (ctx, at, zoom, from, draw) => {
  ctx.save();
  ctx.translate(...at);
  ctx.scale(zoom, zoom);
  ctx.translate(-from[0], -from[1]);
  draw(ctx);
  ctx.restore();
};

export const joins = {
  /** Your arm sinks, and with it the light in the window. What is left is the phone in your hand, and the camera goes with it to his heel */
  'H.10': {
    k: 'fn', lead: 0.5, dur: 1.15,
    fn(ctx, u, before, after, t, s) {
      const sink = s2(lin(0, 0.4, u));
      const waved = t - s.w('wave') + 0.12;
      const from = [mix(UP[0], DOWN[0], sink), mix(UP[1], DOWN[1], sink)];
      const way = s2(lin(0.22, 0.86, u));
      const at = [mix(from[0], THERE[0], way), mix(from[1], THERE[1], way) - 70 * Math.sin(Math.PI * way)];
      const dark = s2(lin(0.08, 0.46, u)) * (1 - s2(lin(0.6, 0.96, u)));
      const on = s2(lin(0.26, 0.42, u));
      if (u < 0.58) placed(ctx, at, 1 + 2.4 * s2(lin(0.16, 0.8, u)), from, (c) => stillThere(c, t, { wave: bk(lin(0, 0.42, waved), 1.4) * (1 - sink), sway: ring(waved - 0.3, 1.9, 1.6) * (1 - sink), near: s2(lin(s.a, s.b + 1, t)), glow: 1 - sink }));
      if (u > 0.48) {
        ctx.save();
        ctx.globalAlpha *= lin(0.48, 0.58, u); // both lie in the dark, only the phone is to be seen
        placed(ctx, at, mix(1.5, 1, s2(lin(0.48, 1, u))), THERE, after);
        ctx.restore();
      }
      darkness(ctx, on > 0 ? [[...at, mix(60, 330, on), 0.75 * on]] : [], { dark: 0.96 * dark });
      const glow = on * (1 - s2(lin(0.72, 1, u)));
      halo(ctx, ...at, 90 + 270 * glow, '#ffe9b0', glow, { grain: 0.2 });
    },
  },
};
