// Type. It belongs to the scene: painted on a wall, printed on paper, stamped on a crate. Serif capitals for the big words, small spaced Inter for labels.
import { clamp, lin, P } from './base.mjs';
import { xo } from './time.mjs';

const css = (size, font, weight) => ({
  serif: `${size}px "Instrument Serif"`,
  italic: `${size}px "Instrument Serif Italic"`,
}[font] ?? `${weight} ${size}px "Inter"`);

// Measuring leaks a little memory in the library, so every text is measured once at 100 px
const widths = new Map();
/** Width of a text in px. font: 'serif' | 'italic' | 'sans', sp = letter spacing in px */
export function widthOf(ctx, text, { size = 40, font = 'serif', weight = 600, sp = 0 } = {}) {
  const key = `${font} ${weight} ${text}`;
  if (!widths.has(key)) {
    ctx.save();
    ctx.letterSpacing = '0px';
    ctx.font = css(100, font, weight);
    widths.set(key, ctx.measureText(text).width / 100);
    ctx.restore();
  }
  return widths.get(key) * size + sp * text.length;
}

/** One line of type with its baseline at y. a = alpha, multiplied with what is already set */
export function type(ctx, text, x, y, { size = 40, font = 'serif', weight = 600, color = P.cream, align = 'left', a = 1, sp = 0 } = {}) {
  if (a <= 0.003) return;
  const back = { center: 0.5, right: 1 }[align] ?? 0;
  const left = back ? x - back * (widthOf(ctx, text, { size, font, weight, sp }) - sp) : x;
  ctx.save();
  ctx.globalAlpha *= clamp(a);
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = css(size, font, weight);
  if (sp) ctx.letterSpacing = `${sp}px`;
  ctx.fillText(text, left, y);
  ctx.restore();
}

/**
 * The words the voice says between two phrases, ready for words(): [{ w: display form, t: start, e: end }].
 * map changes the display form, by position or by spoken word: { 0: '“I', 'percent,': '%' }
 */
export const spoken = (T, from, to, after = -1, map = {}) => T.GW(from, to, after).map((word, i) => ({
  w: map[i] ?? map[word.w] ?? word.w.toUpperCase().replaceAll("'", '’'),
  t: word.s,
  e: word.e,
}));

/**
 * A line that is built on the voice: every word rises from behind the baseline and is fully there at its own time. Returns the width of the line.
 * gap = space in em, dur = seconds per word, lead = seconds before the word, from: 1 rises, −1 falls, tint(i, progress) → colour of a word.
 */
export function words(ctx, t, list, x, y, {
  size = 80, font = 'serif', weight = 600, color = P.cream, align = 'left', a = 1, sp = 0, gap = 0.24, dur = 0.38, lead = 0.1, from = 1, tint = null,
} = {}) {
  const look = { size, font, weight, sp };
  const wide = list.map(({ w }) => widthOf(ctx, w, look) - sp);
  const space = gap * size + sp;
  const total = wide.reduce((sum, width) => sum + width, 0) + space * (list.length - 1);
  let left = x - total * ({ center: 0.5, right: 1 }[align] ?? 0);
  list.forEach((word, i) => {
    const arrived = xo(lin(word.t - lead, word.t - lead + dur, t));
    if (arrived > 0) {
      ctx.save();
      if (arrived < 0.999) {
        ctx.beginPath();
        ctx.rect(left - size * 0.3, y - size * 1.02, wide[i] + size * 0.6, size * 1.3);
        ctx.clip();
      }
      type(ctx, word.w, left, y + from * (1 - arrived) * size * 1.05, { ...look, color: tint ? tint(i, arrived) : color, a });
      ctx.restore();
    }
    left += wide[i] + space;
  });
  return total;
}

/** A line typed key by key between start and end, with a cursor bar that blinks afterwards (cursor: null = none). Returns the x of the cursor. */
export function typed(ctx, t, text, x, y, start, end, { size = 60, font = 'serif', weight = 500, color = P.ink, sp = 0, a = 1, cursor = P.c3, cw = 0.09 } = {}) {
  const count = t < start ? 0 : Math.min(text.length, Math.floor(text.length * lin(start, end, t) + 0.999));
  const visible = text.slice(0, count);
  const look = { size, font, weight, sp };
  type(ctx, visible, x, y, { ...look, color, a });
  const right = x + (count ? widthOf(ctx, visible, look) : 0) + size * 0.06;
  if (cursor) {
    const lit = t < end ? 1 : clamp(0.5 + 2.4 * Math.cos((t - end) * 2 * Math.PI * 0.95));
    ctx.save();
    ctx.globalAlpha *= a * lit;
    ctx.fillStyle = cursor;
    ctx.fillRect(right, y - size * 0.78, size * cw, size * 0.98);
    ctx.restore();
  }
  return right;
}
