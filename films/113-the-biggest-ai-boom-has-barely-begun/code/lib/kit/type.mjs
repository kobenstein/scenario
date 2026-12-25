// lib/kit/type.mjs · words on the picture, set on the voice. Fonts: 'serif' and 'italic' = Instrument Serif, 'inter' = Inter in a weight. sp = extra px between the letters.
import { clamp } from '../../engine.mjs';
import { P } from './grain.mjs';
import { at } from './time.mjs';

const SERIF = { serif: '"Instrument Serif"', italic: '"Instrument Serif Italic"' };
const css = (size, font, weight) => (SERIF[font] ? `${size}px ${SERIF[font]}` : `${weight} ${size}px "Inter"`);

// widthOf: how wide a line will be. Measured once at 100 px, then only multiplied
const measured = new Map();
export function widthOf(ctx, text, { size = 40, font = 'serif', weight = 600, sp = 0 } = {}) {
  const key = [font, weight, text].join('|');
  if (!measured.has(key)) { ctx.save(); ctx.font = css(100, font, weight); ctx.letterSpacing = '0px'; measured.set(key, ctx.measureText(text).width / 100); ctx.restore(); }
  return measured.get(key) * size + text.length * sp;
}
// type: one line, (x, y) = its left end, middle or right end on the baseline
const ANCHOR = { left: 0, center: .5, right: 1 }, LOOSE = 6e-4;      // LOOSE: 1 px over 1700. Without this turn Skia snaps the baseline to whole pixels and slow type ticks instead of gliding
export function type(ctx, text, x, y, { size = 40, font = 'serif', weight = 600, color = P.cream, align = 'left', a = 1, sp = 0 } = {}) {
  if (a <= .003) return;
  const share = ANCHOR[align], shift = share && share * (widthOf(ctx, text, { size, font, weight, sp }) - sp);
  ctx.save(); ctx.translate(x - shift, y); ctx.rotate(LOOSE);
  Object.assign(ctx, { font: css(size, font, weight), fillStyle: color, textAlign: 'left', textBaseline: 'alphabetic' });
  if (sp) ctx.letterSpacing = `${sp}px`;
  ctx.globalAlpha *= clamp(a); ctx.fillText(text, 0, 0); ctx.restore();
}
// spoken(T, from, to, after, show): the words of a phrase just as they are said → [{w, t, e}] for words(), in capitals. show = {place in the phrase or spoken word: 'written like this'}
export const spoken = (T, from, to, after = -1, show = {}) => T.GW(from, to, after).map(({ w, s, e }, i) => ({ w: show[i] ?? show[w] ?? w.toUpperCase().replaceAll("'", '’'), t: s, e }));
// words(ctx, t, [{w, t}], x, y, options of type + {gap in em, dur, tint(i, u) → colour}): a line that is built by the voice. Every word rises from behind the baseline and stands when it is heard. Returns the width of the line
const EARLY = .10;
export function words(ctx, t, list, x, y, { size = 80, font = 'serif', weight = 600, color = P.cream, align = 'left', sp = 0, gap = .24, dur = .38, tint = null } = {}) {
  const style = { size, font, weight, sp }, wide = list.map(({ w }) => widthOf(ctx, w, style) - sp), space = size * gap + sp, line = wide.reduce((sum, w) => sum + space + w, -space);
  let left = x - ANCHOR[align] * line;
  list.forEach(({ w, t: said }, i) => {
    const u = at(t, said - EARLY, dur);
    if (u > 0) {
      ctx.save();
      if (u < .999) { ctx.beginPath(); ctx.rect(left - .3 * size, y - 1.02 * size, wide[i] + .6 * size, 1.3 * size); ctx.clip(); }      // the slit it rises from
      type(ctx, w, left, y + 1.05 * size * (1 - u), { ...style, color: tint ? tint(i, u) : color });
      ctx.restore();
    }
    left += wide[i] + space;
  });
  return line;
}
