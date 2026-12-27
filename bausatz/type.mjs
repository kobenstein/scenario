// Type. It belongs to the scene: painted on a wall, printed on paper, stamped on a crate. Serif capitals for the big words, small spaced Inter for labels.
// Every function takes the same style: { size, font: 'serif' | 'italic' | 'sans', weight, sp }. sp = letter spacing in px, the two serifs know only one weight.
import { canvas, clamp, lin, P } from './base.mjs';
import { xo } from './time.mjs';

const SERIFS = { serif: 'Instrument Serif', italic: 'Instrument Serif Italic' };
const face = (size, font, weight) => (font in SERIFS ? `${size}px "${SERIFS[font]}"` : `${weight} ${size}px "Inter"`);
/** How much of a line lies to the left of its x */
const BEFORE = { left: 0, center: 0.5, right: 1 };

const [probe, probeCtx] = canvas(64, 64);
function lookOf(sign, sample) {
  probeCtx.reset();
  probeCtx.font = sample;
  probeCtx.fillText(sign, 8, 48);
  return Buffer.from(probe.data());
}
/** face → the characters it has. Our font files know Latin letters, figures and the usual marks, no arrows and no ticks: such a character would be drawn as an empty box. */
const written = {};
function checkCharacters(text, font, weight) {
  const sample = face(40, font, weight);
  const known = (written[sample] ??= { box: lookOf('\u{10FFFF}', sample), signs: new Set() });
  for (const sign of text) {
    if (known.signs.has(sign)) continue;
    if (lookOf(sign, sample).equals(known.box)) throw new Error(`the font "${font}" has no character "${sign}" (in "${text}"): draw it as a shape or write it differently`);
    known.signs.add(sign);
  }
}

/** face → text → width in em. Measuring leaks a little memory in the library, so no text is measured twice. */
const measured = {};
/** Width of a line in px */
export function widthOf(ctx, text, { size = 40, font = 'serif', weight = 600, sp = 0 } = {}) {
  const sample = face(100, font, weight);
  const known = (measured[sample] ??= new Map());
  if (!known.has(text)) {
    ctx.save();
    Object.assign(ctx, { font: sample, letterSpacing: '0px' });
    known.set(text, ctx.measureText(text).width / 100);
    ctx.restore();
  }
  return size * known.get(text) + sp * text.length;
}

/** Slope that every line has at least, see letTypeGlide() */
let least = 0;
/**
 * From now on no line is quite level. The drawing library puts the foot of a level line on whole pixels, so on a thing that drifts or grows slowly the words tick up and down.
 * With a slope that nobody sees, half a pixel on a line of 800, they glide along with it. A film switches it on for all its pictures: createFilm({ typeGlides: true }).
 */
export const letTypeGlide = (on = true) => { least = on ? 0.0006 : 0; };

/** One line, y = its baseline. align: which end of the line stands at x. a = alpha, on top of what is already set. */
export function type(ctx, text, x, y, { color = P.cream, align = 'left', a = 1, ...style } = {}) {
  if (a < 0.004) return;
  const { size = 40, font = 'serif', weight = 600, sp = 0 } = style;
  checkCharacters(text, font, weight);
  const share = BEFORE[align] ?? 0;
  const before = share && share * (widthOf(ctx, text, style) - sp);
  ctx.save();
  const { b, d } = least ? ctx.getTransform() : {};
  if (d && Math.abs(b) < least) { // the line turns round its middle, so neither of its ends moves
    const slope = ((b < 0 ? -least : least) - b) / d;
    ctx.transform(1, slope, 0, 1, 0, -slope * (x - before + widthOf(ctx, text, style) / 2));
  }
  Object.assign(ctx, {
    font: face(size, font, weight), letterSpacing: `${sp}px`, textAlign: 'left', textBaseline: 'alphabetic', fillStyle: color, globalAlpha: ctx.globalAlpha * clamp(a),
  });
  ctx.fillText(text, x - before, y);
  ctx.restore();
}

/**
 * The words the voice says from one phrase to another, ready for words(): [{ w: how it is written, t: when it starts, e: when it ends }].
 * Everything becomes capitals. map writes single words differently, found by position or by what is said: { 0: '“I', 'percent,': '%' }
 */
export function spoken(T, from, to, after = -1, map = {}) {
  const written = (said, i) => map[i] ?? map[said] ?? said.toUpperCase().replace(/'/g, '’');
  return T.GW(from, to, after).map(({ w, s, e }, i) => ({ w: written(w, i), t: s, e }));
}

/**
 * A line that the voice builds: every word comes up from behind the baseline and stands when it is said. Returns the width of the whole line.
 * The line is laid out as a whole from the first frame, so no word moves when the next one comes.
 * gap = space between words in em · dur = seconds until a word stands · lead = how many seconds before the voice it starts · from: 1 = from below, −1 = from above ·
 * tint(i, share) → colour of word i · color, align, a as in type()
 */
export function words(ctx, t, list, x, y, { gap = 0.24, dur = 0.38, lead = 0.1, from = 1, tint = null, align = 'left', ...options } = {}) {
  const style = { size: 80, ...options };
  const { size, sp = 0 } = style;
  const starts = [0];
  for (const { w } of list) starts.push(starts.at(-1) + widthOf(ctx, w, style) + gap * size);
  const total = starts.at(-1) - gap * size - sp;
  const left = x - total * (BEFORE[align] ?? 0);
  for (const [i, { w, t: said }] of list.entries()) {
    const share = xo(lin(said - lead, said - lead + dur, t));
    if (share <= 0) continue;
    ctx.save();
    if (share < 0.999) { // on its way it is seen only above the baseline
      ctx.beginPath();
      ctx.rect(left + starts[i] - 0.3 * size, y - 1.02 * size, starts[i + 1] - starts[i] + (0.6 - gap) * size, 1.3 * size);
      ctx.clip();
    }
    type(ctx, w, left + starts[i], y + from * (1 - share) * 1.05 * size, tint ? { ...style, color: tint(i, share) } : style);
    ctx.restore();
  }
  return total;
}

/**
 * A line that somebody types between start and end. Afterwards the cursor blinks. Returns the x of the cursor.
 * cursor = its colour, null = none · cw = its width in em · the rest as in type()
 */
export function typed(ctx, t, text, x, y, start, end, { cursor = P.c3, cw = 0.09, ...options } = {}) {
  const style = { size: 60, weight: 500, color: P.ink, ...options };
  const { size, a = 1 } = style;
  const soFar = text.slice(0, Math.ceil(text.length * lin(start, end, t) - 0.001));
  if (soFar) type(ctx, soFar, x, y, style);
  const right = x + 0.06 * size + (soFar ? widthOf(ctx, soFar, style) : 0);
  if (!cursor) return right;
  const beat = Math.max(0, t - end) % 1.05;
  ctx.save();
  ctx.globalAlpha *= a * (1 - lin(0.46, 0.54, beat) + lin(0.97, 1.05, beat));
  ctx.fillStyle = cursor;
  ctx.fillRect(right, y - 0.78 * size, cw * size, 0.98 * size);
  ctx.restore();
  return right;
}
