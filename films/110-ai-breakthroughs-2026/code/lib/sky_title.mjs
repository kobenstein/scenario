// The title of the first picture, in the heavy letters of the thumbnail: 30 AI BREAKTHROUGHS, lit from below by the star.
//   skyWords(ctx, t, list, x, y, align)   the second line in the same letters. list as for words() of the kit: [{ w, t }], t = second at which the word is said
//   skyTitle(ctx, t, { a, count })    a 0..1 · count = second at which "thirty" is said and the number flares up
import { fileURLToPath } from 'node:url';
import { GlobalFonts } from '../../../../bausatz/node_modules/@napi-rs/canvas/index.js';
import { art, halo, lin, osc, rgba, s2, W, xo } from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';

const FACE = 'Anton';
if (!GlobalFonts.registerFromPath(fileURLToPath(new URL('./fonts/Anton.woff2', import.meta.url)), FACE)) throw new Error('font not found: Anton.woff2');

export const TITLE = { size: 198, base: 218, sp: 3 };
const TEXT = ['30', 'AI BREAKTHROUGHS'];
const GAP = 46; // between the number and the words
const PAD = 90;
const HIGH = 0.86 * TITLE.size; // of a capital letter

/** Left edge and width of the two parts */
let layout;
const measured = (ctx) => (layout ??= (() => {
  ctx.save();
  Object.assign(ctx, { font: `${TITLE.size}px ${FACE}`, letterSpacing: `${TITLE.sp}px` });
  const wide = TEXT.map((text) => ctx.measureText(text).width - TITLE.sp);
  ctx.restore();
  const left = (W - wide[0] - GAP - wide[1]) / 2;
  return [{ x: left, w: wide[0] }, { x: left + wide[0] + GAP, w: wide[1] }];
})());

/** A piece of text w wide, painted once: soft glow, dark edge against the sky, and a face that gets warmer towards the star */
const letters = (text, w, colours, { size = TITLE.size, sp = TITLE.sp, thick = 5 } = {}) => art(`sky title ${text} ${size} ${colours.join()}`, w + 2 * PAD, 0.86 * size + 2 * PAD, (c) => {
  const high = 0.86 * size;
  Object.assign(c, { font: `${size}px ${FACE}`, letterSpacing: `${sp}px`, textBaseline: 'alphabetic' });
  const write = () => c.fillText(text, PAD, PAD + high);
  for (const [blur, colour, alpha] of [[70, '#ff9d2e', 0.2], [16, '#ffb63a', 0.5]]) {
    Object.assign(c, { shadowBlur: blur * 2, shadowColor: rgba(colour, alpha), fillStyle: colours[1] });
    write();
  }
  Object.assign(c, { shadowBlur: 0, shadowColor: 'transparent' });
  c.save();
  c.translate(0, thick);
  c.fillStyle = '#8a4d12';
  write();
  c.restore();
  const face = c.createLinearGradient(0, PAD, 0, PAD + high);
  colours.forEach((colour, k) => face.addColorStop(k / (colours.length - 1), colour));
  c.fillStyle = face;
  write();
}, 1.5);

const CREAM = ['#fffef6', '#fffbe8', '#ffeec2'];
const NUMBER = ['#ffe373', '#ffcb3d', '#f5a81c'];

export function skyTitle(ctx, t, { a = 1, count = 2.1 } = {}) {
  const flare = Math.exp(-Math.max(0, t - count) * 1.6) * s2(lin(count - 0.12, count + 0.12, t));
  const top = TITLE.base - HIGH - PAD;
  measured(ctx).forEach(({ x, w }, i) => {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.drawImage(letters(TEXT[i], w, i ? CREAM : NUMBER), x - PAD, top, w + 2 * PAD, HIGH + 2 * PAD);
    if (!i && flare > 0.01) {
      ctx.globalAlpha *= flare;
      ctx.drawImage(letters(TEXT[i], w, ['#fffdf0', '#fff3bd', '#ffe27a']), x - PAD, top, w + 2 * PAD, HIGH + 2 * PAD);
    }
    ctx.restore();
  });
  const [number] = layout;
  halo(ctx, number.x + number.w / 2, TITLE.base - HIGH / 2, 300, GOLD.base, a * (0.1 + 0.55 * flare), { flat: 0.75, grain: 0 });
  halo(ctx, W / 2, TITLE.base + 30, 620, GOLD.base, a * (0.2 + osc(t, 0.04, 0, 3.4)), { flat: 0.16, grain: 0 });
}

const LINE = { size: 86, sp: 2.5 };
export function skyWords(ctx, t, list, x, y, align = 'left') {
  ctx.save();
  Object.assign(ctx, { font: `${LINE.size}px ${FACE}`, letterSpacing: `${LINE.sp}px` });
  const wide = list.map(({ w }) => ctx.measureText(w).width - LINE.sp);
  ctx.restore();
  const gap = 0.24 * LINE.size;
  const high = 0.86 * LINE.size;
  let left = align === 'right' ? x - wide.reduce((sum, w) => sum + w, gap * (list.length - 1)) : x;
  list.forEach(({ w, t: said }, i) => {
    const share = xo(lin(said - 0.1, said + 0.28, t));
    if (share > 0) {
      ctx.save();
      ctx.globalAlpha *= Math.min(1, share * 1.6);
      ctx.drawImage(letters(w, wide[i], CREAM, { ...LINE, thick: 3 }), left - PAD, y - high - PAD + 34 * (1 - share), wide[i] + 2 * PAD, high + 2 * PAD);
      ctx.restore();
    }
    left += wide[i] + gap;
  });
}
