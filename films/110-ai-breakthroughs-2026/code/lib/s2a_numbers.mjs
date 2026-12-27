// The place numbers of part 2a in the stuff of their place, and the three keepsakes. Used again in 2.45, S.02 and by part 2b.
//   numbers[20](ctx, x, y, h)          x, y = the middle of the foot, h = height in px, 60 to 700
//   keepsakes.dice(ctx, x, y, h)       the same: it stands on (x, y)
import { die, height, ONE } from './s2a_die.mjs';

/** The die that came over to our side, standing on its spikes */
const dice = (ctx, x, y, h) => {
  const r = h / 2.55;
  die(ctx, x, y - r * height(ONE) * 1.28 * 0.94, r, { up: 24, spikes: 1, kind: 'ivory' });
};

export const numbers = {};
export const keepsakes = { dice };
