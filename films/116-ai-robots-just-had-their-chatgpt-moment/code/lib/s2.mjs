// What the pictures of station 2 share: a camera that never quite stands still, and the way to find a spot again that it has moved.
import { H, lin, W } from '../../../../bausatz/index.mjs';

const nearer = (t, s, amount) => 1 + amount * lin(s.a - 0.5, s.b + 0.5, t);
/** The shot with a slow way in, amount 0.03 = 3 % nearer at its end. middle = what it goes towards */
export const creeping = (amount, draw, middle = [W / 2, H / 2]) => (ctx, t, s) => {
  const k = nearer(t, s, amount);
  ctx.save();
  ctx.translate(...middle);
  ctx.scale(k, k);
  ctx.translate(-middle[0], -middle[1]);
  draw(ctx, t, s);
  ctx.restore();
};
/** Where a spot [x, y, r, flat] of such a shot is at t. spot = the spot or a function of (t, s) */
export const crept = (amount, spot, middle = [W / 2, H / 2]) => (t, s) => {
  const k = nearer(t, s, amount);
  const [x, y, r, ...more] = typeof spot === 'function' ? spot(t, s) : spot;
  return [middle[0] + k * (x - middle[0]), middle[1] + k * (y - middle[1]), r * k, ...more];
};
