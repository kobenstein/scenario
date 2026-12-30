// Things in close-up hands for station F: a candle clock carried by hand, two open palms as a bowl.
import { hand, handAt, makeThing, POSE, mixPose, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { LOOK } from '../../../../bausatz/index.mjs';

const WAX = ['#e9c98c', '#fff3cf', '#5a3f5c'];
const [LONG, THICK, GRIP, TILT] = [960, 200, 150, 14]; // units of the hand: how long and thick, how far below its middle it is held, degrees its top leans towards us
/** A candle to be held: its x axis points down, the wick is at the near end */
export const wax = makeThing({ long: LONG, hold: [GRIP, 0] }, (c, { tilt, turn, light, shade }) => turnedBody(c, space({ tilt, turn }), [[LONG / 2, THICK], [-LONG * 0.42, THICK * 0.98], [-LONG * 0.46, THICK * 1.05], [-LONG / 2, THICK * 0.95]], { colours: WAX, light, shade, end: ['#f6c878', '#fff6d6', '#c98a4a'] }));
const HOLD = { pose: POSE.bottle, yaw: 58, roll: 113, look: LOOK.yellow };
/** Your hand from the left with a candle: (x, y) = the palm, size as in hand(). Returns where the wick is */
export const carriedCandle = (ctx, x, y, size, options = {}) => { hand(ctx, x, y, size, { ...HOLD, holds: wax.held({ tilt: TILT }), elbow: [Math.min(x - 2.2 * size, -260), y - 1.05 * Math.max(size, 0.5 * x)], l: 0.2, r: 0.9, top: 0.7, ...options }); return wickAt(x, y, size, options); };
export function wickAt(x, y, size, options = {}) {
  const { grip } = handAt(x, y, size, { ...HOLD, ...options });
  const far = ((GRIP + LONG / 2) * Math.cos((TILT * Math.PI) / 180) * size) / 1000;
  return [grip.x - Math.cos(grip.angle) * far, grip.y - Math.sin(grip.angle) * far];
}
/** The palm that holds the candle whose wick is at (x, y) */
export function palmFor(x, y, size, options = {}) { const [wx, wy] = wickAt(0, 0, size, options); return [x - wx, y - wy]; }
/** The same candle on its own with its wick at (x, y), for a hand of `size` */
export const waxAt = (ctx, x, y, size, options = {}) => { const long = (LONG * size) / 1000; wax(ctx, x, y + (long / 2) * Math.cos((TILT * Math.PI) / 180), long, { roll: 90, tilt: TILT, l: 0.2, r: 0.9, top: 0.7, ...options }); };
/** Your two open hands side by side, the little fingers together: a bowl. (x, y) = its middle, wide = its width in px */
export function palms(ctx, x, y, wide, { t = 0, close = 0.5, l = 0.6, r = 0.6, top = 0.5, shade = 0.6, look = LOOK.yellow, only = null } = {}) {
  const size = wide * 0.98;
  const pose = mixPose(POSE.open, POSE.relaxed, close);
  for (const side of only ? [only] : ['left', 'right']) {
    const s = side === 'left' ? -1 : 1;
    hand(ctx, x + s * wide * 0.232, y + wide * 0.1, size, { side, pose, yaw: 6, pitch: 34, roll: -s * 1.5, look, t, l, r, top, shade });
  }
}
