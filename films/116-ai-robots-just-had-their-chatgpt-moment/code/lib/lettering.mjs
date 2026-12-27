// Instrument Serif has no ≈ and no π, and this film needs both on almost every card. They are drawn here in its hand: thin where it is thin, the weight on the downstrokes.
// label() is type() for every line that holds one of them. Everything without them looks exactly the same as with type().
import { form, limb, P, spline, type, widthOf } from '../../../../bausatz/index.mjs';

const wave = (y) => limb(spline([[0.05, y + 0.035], [0.15, y - 0.03], [0.28, y + 0.005], [0.41, y + 0.04], [0.51, y - 0.025]], 14), [0.009, 0.024, 0.017, 0.024, 0.009], 24);
const OWN = {
  '≈': { width: 0.57, strokes: [wave(-0.335), wave(-0.19)] },
  π: {
    width: 0.54,
    strokes: [
      limb(spline([[0.025, -0.345], [0.09, -0.425], [0.24, -0.428], [0.5, -0.44]], 12), [0.006, 0.022, 0.021, 0.012], 20),
      limb(spline([[0.185, -0.42], [0.175, -0.2], [0.125, -0.04], [0.075, -0.004]], 10), [0.013, 0.016, 0.018, 0.021], 20),
      limb(spline([[0.375, -0.425], [0.36, -0.2], [0.375, -0.05], [0.425, -0.008], [0.49, -0.055]], 12), [0.018, 0.028, 0.027, 0.018, 0.005], 24),
    ],
  },
};
const pieces = (text, font) => (font === 'sans' ? [text] : text.split(/([≈π])/).filter(Boolean));
const pieceWidth = (ctx, piece, style) => (OWN[piece] ? OWN[piece].width * (style.size ?? 40) + (style.sp ?? 0) : widthOf(ctx, piece, style));

/** Width of a line in px, like widthOf() */
export const labelWidth = (ctx, text, style = {}) => pieces(text, style.font).reduce((sum, piece) => sum + pieceWidth(ctx, piece, style), 0);

/** One line like type(): x, y = baseline, { size, font, weight, sp, color, align, a }, and with ≈ and π in the serif */
export function label(ctx, text, x, y, { align = 'left', ...style } = {}) {
  const { size = 40, color = P.cream, a = 1 } = style;
  let at = x - { left: 0, center: 0.5, right: 1 }[align] * (labelWidth(ctx, text, style) - (style.sp ?? 0));
  for (const piece of pieces(text, style.font)) {
    if (OWN[piece]) {
      ctx.save();
      ctx.globalAlpha *= a;
      ctx.translate(at, y);
      ctx.scale(size, size);
      if (style.font === 'italic') ctx.transform(1, 0, -0.2, 1, 0, 0);
      for (const stroke of OWN[piece].strokes) form(ctx, stroke, color);
      ctx.restore();
    } else type(ctx, piece, at, y, style);
    at += pieceWidth(ctx, piece, style);
  }
}
