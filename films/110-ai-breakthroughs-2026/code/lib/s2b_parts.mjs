// What the pictures of part 2b (2.31 to 2.56) share. The things live in one file per place, lib/s2b_*.mjs.
// The camera that may stand anywhere, bent pictures, arms, ways and lamps come from the parts before: metres, X right, Y up, Z towards us.
import { canvas, clamp, form, freeze, H, mix, q4, rgba, s2, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { way as plainWay } from './s1b_kit.mjs';

export {
  ALL, arm, block, box, camera, contact, dim, flatOn, grow, hull, inside, lamp, laid, mid, motes, placed, shaft, turnBy,
} from './s1b_kit.mjs';
export { between, during, gloom, handArm, onQuad, onWallQuad, quadMap, shadowOn, spreading, swelling, through } from './s4b_parts.mjs';
export { numbers } from './s2b_numbers.mjs';

// ── pages: a picture that is cut or moved as a whole is painted on one of these first ──
const PAGES = Array.from({ length: 5 }, () => canvas());
/** Paints draw(ctx) on page number i and returns it, ready for drawImage. Valid until the same number is used again, so never twice in one frame */
export function page(i, draw) {
  const [picture, ctx] = PAGES[i];
  ctx.reset();
  draw(ctx);
  return freeze(picture);
}
/** A way into the next shot with hard seams of 0.05 s: nobody turns into a ghost. draw(ctx, u, { before, after, t, s, next, start, end }) */
export const way = (lead, dur, draw, soft = 0.05) => plainWay(lead, dur, draw, soft);

/** Seconds of the words of one row: when(s, '2.33') → (phrase, nth) => second. Works from any shot, also inside a way */
export const heard = (s, row) => (phrase, nth = 0) => s.T.G(phrase, nth, s.r(row) - 0.05);
export const ended = (s, row) => (phrase, nth = 0) => s.T.GE(phrase, nth, s.r(row) - 0.05);

/** A thing drawn in its own units between four numbers: runs draw with 0, 0 at (x, y), k px per unit */
export const put = (ctx, x, y, k, draw, turn = 0, flip = false) => scaled(ctx, x, y, k, draw, turn, flip);

/** Type or any drawing that lies on a surface in the room: painted flat once, then bent. from = its upper left corner in metres, across and down = its two sides in metres */
export const veil = (ctx, a, colour) => { if (a > 0.004) form(ctx, [[-80, -80], [W + 80, -80], [W + 80, H + 80], [-80, H + 80]], rgba(colour, Math.round(clamp(a) * 200) / 200)); };

/** A beat that starts softly and lands: 0 before a, 1 after b */
export const ramp = (a, b, t) => s2(clamp((t - a) / (b - a)));
export const ride = (a, b, t) => q4(clamp((t - a) / (b - a)));
/** Lit from one side, dark on the other: the two steps every body gets. x0 … x1 = its width, from −1 = light from the left, 1 = from the right */
export const sides = (x0, x1, from, lit, dark, a = 0.8, deep = 0.55) => {
  const [near, far] = from < 0 ? [x0, x1] : [x1, x0];
  return [sh(far, 0, mix(far, near, deep), 0, dark, a), sh(near, 0, mix(near, far, deep * 0.8), 0, lit, a)];
};
