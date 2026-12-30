// A hand that writes with the ballpoint of the clipboard.
import { form, LOOK, soft } from './kit.mjs';
import { hand, handAt, POSE } from '../../../../../bausatz/hands.mjs';
import { ballpoint } from './clipboard.mjs';

/**
 * writingHand(ctx, x, y, size, options): the tip of the pen touches x, y, the hand lies to the right below it. size = length of the hand in px (420 beside a clipboard that is 980 wide).
 * lift 0..1 = pen off the paper, between two words · t = seconds, the hand makes the small strokes of writing by itself while moving 0..1 · look = coat and skin, LOOK.yellow = you · elbow = [dx, dy] from the hand
 * l, r, top, shade as in hand() · pen: false = the hand without a pen, on its way back
 */
export function writingHand(ctx, x, y, size, { t = 0, lift = 0, moving = 0, look = LOOK.yellow, elbow = [2.6, 2.3], l = 0.9, r = 0.25, top = 0.3, shade = 0.75, pen = true } = {}) {
  const small = 0.02 * size * moving;
  const tip = [x + small * Math.sin(t * 23), y + small * Math.sin(t * 31 + 1) - 0.1 * size * lift];
  const how = { look, pose: POSE.fine, yaw: 118, pitch: -12, roll: -46, l, r, top, shade };
  const own = handAt(0, 0, size, how);
  const pinch = [(own.index[0] + own.thumb[0]) / 2, (own.index[1] + own.thumb[1]) / 2];
  const lean = -0.62; // the pen leans back into the hand
  const held = [tip[0] + 0.36 * size * Math.cos(lean), tip[1] + 0.36 * size * Math.sin(lean)];
  const palm = [held[0] - pinch[0], held[1] - pinch[1]];
  const options = { ...how, elbow: [palm[0] + elbow[0] * size, palm[1] + elbow[1] * size] };
  const shadow = soft('129 writing shadow', 500, 420, (c) => form(c, (q) => q.ellipse(250, 210, 190, 130, 0.5, 0, 7), '#1a1030'), 30);
  ctx.save();
  ctx.globalAlpha *= 0.45;
  ctx.drawImage(shadow, palm[0] - 0.28 * size, palm[1] - 0.22 * size + 0.1 * size * lift, 1.05 * size, 0.88 * size);
  ctx.restore();
  hand(ctx, ...palm, size, { ...options, only: 'behind' });
  if (pen) ballpoint(ctx, ...tip, 0.98 * size, lean);
  hand(ctx, ...palm, size, { ...options, only: 'before' });
  return palm;
}
