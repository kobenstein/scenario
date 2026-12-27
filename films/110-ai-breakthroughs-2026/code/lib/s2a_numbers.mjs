// The place numbers of part 2a in the stuff of their place, and the three keepsakes. Used again in 2.45, S.02 and by part 2b.
//   numbers[20](ctx, x, y, h)          x, y = the middle of the foot, h = height in px, 60 to 700
//   keepsakes.dice(ctx, x, y, h)       the same: it stands on (x, y). dice, bottle, plaster
import { art, form, limb, memo, prng, sh, type } from '../../../../bausatz/index.mjs';
import { die, height, ONE } from './s2a_die.mjs';
import { smooth } from './s2a_bottle.mjs';
import { folded, gum } from './s2a_mouth.mjs';
import { disc } from './s2a_plaster.mjs';

/** The die that came over to our side, standing on its spikes */
const dice = (ctx, x, y, h) => {
  const r = h / 2.55;
  die(ctx, x, y - r * height(ONE) * 1.28 * 0.94, r, { up: 24, spikes: 1, kind: 'ivory' });
};

/** A number cut out of some stuff: painted large and small once, side = colour of its thickness, face(c, w, h) paints over the digits only */
const CAP = 0.7; // height of a digit against its type size
function cut(ctx, key, text, x, y, h, colour, side, face) {
  const high = h > 260 ? 700 : 240;
  const [w, tall] = [high * 1.3, high * 1.2];
  const picture = memo(`2a number ${key} ${high}`, () => art(`2a number ${key} ${high}`, w, tall, (c) => {
    const foot = high * 1.08;
    const size = high / CAP;
    for (let i = 9; i > 0; i--) type(c, text, w / 2 + i * high * 0.005, foot + i * high * 0.004, { size, align: 'center', color: side });
    const front = art(`2a face ${key} ${high}`, w, tall, (q) => {
      type(q, text, w / 2, foot, { size, align: 'center', color: colour });
      q.globalCompositeOperation = 'source-atop';
      face(q, w, tall, high);
    });
    c.drawImage(front, 0, 0, w, tall);
  }));
  const k = h / high;
  ctx.drawImage(picture, x - (w * k) / 2, y - high * 1.08 * k, w * k, tall * k);
}
/** Ivory with the edges of a die */
const twenty = (ctx, x, y, h) => cut(ctx, 'twenty', '20', x, y, h, '#e8dcc0', '#5a4636', (c, w, tall, high) => {
  sh(0, 0, w * 0.5, tall * 0.6, '#fffdf0', 0.9)(c);
  sh(w, tall, w * 0.4, tall * 0.5, '#a8805a', 0.65)(c);
  const random = prng(171);
  for (let i = 0; i < 26; i++) {
    const [a, b] = [random() * w, random() * tall];
    const s = high * 0.24;
    form(c, [[a, b], [a + s, b + s * 0.3], [a + s * 0.3, b + s]], i % 2 ? '#f6eed6' : '#d3bf98', sh(a, b, a + s, b + s, '#ffffff', 0.4));
  }
});
/** Chewing gum, folded */
const nineteen = (ctx, x, y, h) => gum(ctx, folded(x - 0.13 * h, y - 0.06 * h, h * 0.95, 1), h * 0.15);
/** Knitted out of a clear thread */
const eighteen = (ctx, x, y, h) => cut(ctx, 'eighteen', '18', x, y, h, '#0f4a50', '#0a2c38', (c, w, tall, high) => {
  const step = high * 0.052;
  for (let row = 0; row * step < tall + step; row++) for (let i = 0; i * step < w + step; i++) {
    const [a, b] = [i * step, row * step];
    for (const side of [-1, 1]) form(c, limb([[a + side * step * 0.46, b - step * 0.6], [a + side * step * 0.3, b - step * 0.1], [a, b + step * 0.36]], [step * 0.2, step * 0.23, step * 0.17], 8), side < 0 ? '#c9fff0' : '#7fd0bc');
  }
  sh(w, tall, w * 0.4, tall * 0.4, '#0d3c44', 0.6)(c);
});
/** The plate on the door in the corridor */
const seventeen = (ctx, x, y, h) => {
  const w = h * 1.02;
  form(ctx, (c) => c.roundRect(x - w / 2 + h * 0.02, y - h + h * 0.02, w, h, h * 0.08), '#081430');
  form(ctx, (c) => c.roundRect(x - w / 2, y - h, w, h, h * 0.08), '#1c4068', sh(x - w / 2, y - h, x, y - h * 0.4, '#8fc0bc', 0.6), sh(x + w / 2, y, x, y - h * 0.4, '#0f2144', 0.7));
  form(ctx, (c) => c.roundRect(x - w / 2 + h * 0.05, y - h * 0.95, w - h * 0.1, h * 0.9, h * 0.05), '#15305a', sh(x + w / 2, y - h, x, y - h * 0.3, '#33607c', 0.6));
  type(ctx, '17', x, y - h * 0.18, { size: h * 0.92, align: 'center', color: '#e6f8ea' });
  for (const [a, b] of [[-0.4, 0.88], [0.4, 0.88], [-0.4, 0.12], [0.4, 0.12]]) form(ctx, (c) => c.arc(x + a * h, y - b * h, h * 0.018, 0, 7), '#c9d6da');
};
/** The round plaster made of tape */
const sixteen = (ctx, x, y, h) => disc(ctx, x, y - h / 2, h / 2, { u: 1 });

export const numbers = { 20: twenty, 19: nineteen, 18: eighteen, 17: seventeen, 16: sixteen };
export const keepsakes = { dice, bottle: (ctx, x, y, h) => smooth(ctx, x, y, h), plaster: sixteen };
