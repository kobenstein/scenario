import { lin, s2 } from '../../../../bausatz/index.mjs';

const SHARE = 0.16; // of the transition, at either end
/** A transition that begins with exactly the old picture and ends with exactly the new one: at either end the real picture lies over it for a few frames. tail = false: fn itself ends exactly on the new one, because something still falls into place in the last frames */
export const seamless = (fn, { tail = true } = {}) => (ctx, u, before, after, t, s) => {
  fn(ctx, u, before, after, t, s);
  const [page, there] = u < 0.5 ? [before, 1 - s2(lin(0, SHARE, u))] : [after, s2(lin(1 - SHARE, 1, u))];
  if (u <= 0 || u >= 1 || there <= 0 || (u >= 0.5 && !tail)) return;
  ctx.save();
  ctx.globalAlpha *= there;
  page(ctx);
  ctx.restore();
};
