// The place numbers of part 2b in the stuff of their place, readable from 60 to 700 px. Used again in S.02.
//   numbers[15](ctx, x, y, h)     x, y = the middle of the foot, h = height in px
// 15 printed on the cardboard box · 14 lit in the dome on the roof of the car · 13 on the flask
import { art, blob, circlePts, form, halo, limb, orb, prng, rgba, scaled, sh, type } from '../../../../bausatz/index.mjs';

/** Paints a thing once small and once large, then only copies it. draw(c) has its foot at 0, 0 and is 1000 units high, wide = its width */
const copied = (key, wide, draw) => (ctx, x, y, h) => {
  const high = h > 260 ? 720 : 280;
  const picture = art(`2b number ${key} ${high}`, ((wide + 160) * high) / 1000, (1160 * high) / 1000, (c) => {
    c.scale(high / 1000, high / 1000);
    c.translate((wide + 160) / 2, 1080);
    draw(c);
  }, 1.1);
  const k = h / 1000;
  ctx.drawImage(picture, x - ((wide + 160) / 2) * k, y - 1080 * k, (wide + 160) * k, 1160 * k);
};

export const CARD = { base: '#a9764a', lit: '#f0c48c', dark: '#4a2c2a', ink: '#2a1a2a' };
/** The number as it is printed on the box: ink that did not take everywhere. size = its type size, middle of its foot at (x, y) */
export function boxPrint(c, x, y, size, colour = CARD.ink) {
  type(c, '15', x, y, { size, align: 'center', color: colour });
  c.save();
  c.globalAlpha *= 0.5;
  const random = prng(1515);
  for (let i = 0; i < 90; i++) {
    const [a, b, r] = [random() - 0.5, random(), random()];
    form(c, circlePts(x + a * size * 0.72, y - b * size * 0.7, size * (0.003 + 0.007 * r), 7), CARD.base);
  }
  c.restore();
}
const carton = (c) => {
  form(c, [[-560, 14], [-548, -1000], [530, -986], [575, 30]], 'rgba(10,14,22,0.45)');
  form(c, [[-590, 0], [-578, -1000], [540, -990], [556, 0]], CARD.base, sh(-600, -1000, 60, -420, CARD.lit, 0.85), sh(600, 40, 120, -420, CARD.dark, 0.7));
  for (let i = 0; i < 27; i++) form(c, limb([[-570 + i * 42, -990], [-574 + i * 42, -6]], [2, 2], 4), rgba(CARD.dark, 0.16)); // the waves inside the cardboard
  form(c, [[-578, -1000], [540, -990], [536, -946], [-574, -954]], '#c89562', sh(-580, 0, 300, 0, '#ffe2ae', 0.6));
  boxPrint(c, -14, -160, 1060);
};

/** The half round dome on the roof, 200 wide, 128 high, its foot at 0, 0. on 0..1 = how much the number in it is lit, size = type size of the number */
export function dome(c, on = 1, text = '14', size = 112) {
  form(c, (q) => q.roundRect(-112, -18, 224, 20, 8), '#111736', sh(-112, -18, 60, 0, '#6f7fc4', 0.6));
  const shell = [[-98, -16, 1], [-96, -66], [-62, -112], [0, -128], [62, -112], [96, -66], [98, -16, 1]];
  form(c, (q) => blob(q, shell), '#1c2a5c', sh(-110, -110, 20, -40, '#8ea6ea', 0.55), sh(110, 0, 10, -60, '#0a0f2c', 0.8), orb(0, -52, 118, '#3a55a8', 0.5 * on));
  if (on > 0) {
    halo(c, 0, -58, 118, '#ffb765', 0.42 * on, { grain: 0.2 });
    type(c, text, 0, -22, { size, align: 'center', color: '#ffe9c4', a: on });
  }
  form(c, limb([[-78, -60], [-56, -96], [-22, -114]], [2, 5, 2], 20), 'rgba(220,234,255,0.75)');
}
const domed = (c) => scaled(c, 0, 0, 7.7, (q) => dome(q, 1, '14', 138));

export const GLASS = { deep: '#0e2a34', base: '#1f5560', lit: '#c9f6ec', juice: '#5a3a8c', juiceLit: '#b59be6', juiceDark: '#241650' };
/** A flask with the number on its belly, 1000 high, 760 wide, foot at 0, 0. slosh = px the liquid stands higher on the left, lit 0..1 = the lamp from the left */
export function flask(c, { slosh = 0, lit = 1, number = '13' } = {}) {
  const body = (q) => blob(q, [[-92, -992, 1], [-86, -640], [-130, -560], [-372, -96], [-330, -6], [0, 0], [330, -6], [372, -96], [130, -560], [86, -640], [92, -992, 1]], { k: 0.36 });
  form(c, body, 'rgba(120,190,200,0.24)', sh(-380, -400, -60, -300, 'rgba(210,250,245,0.5)', 0.8 * lit));
  c.save();
  c.beginPath();
  body(c);
  c.clip();
  form(c, [[-420, -430 - slosh], [420, -430 + slosh], [420, 40], [-420, 40]], GLASS.juice, sh(-400, -260, 60, -120, GLASS.juiceLit, 0.75 * lit), sh(420, 0, 60, -160, GLASS.juiceDark, 0.9));
  form(c, (q) => q.ellipse(0, -430, 200, 24 + Math.abs(slosh) * 0.3, slosh / 210, 0, 6.29), GLASS.juiceLit, sh(200, 0, -120, 0, GLASS.juice, 0.8));
  c.restore();
  form(c, limb([[-96, -940], [-94, -650], [-150, -540], [-352, -130], [-338, -60]], [9, 9, 12, 16, 6], 60), 'rgba(226,255,250,0.8)');
  form(c, limb([[100, -940], [98, -640], [150, -540], [360, -120]], [4, 5, 6, 7], 50), 'rgba(226,255,250,0.35)');
  form(c, (q) => q.roundRect(-122, -1010, 244, 34, 17), '#7fb6bc', sh(-120, 0, 60, 0, '#f2fffb', 0.9 * lit));
  if (number) type(c, number, 0, -92, { size: 410, align: 'center', color: '#f1ead6' });
}
const flasked = (c) => {
  // for the row of numbers the digits have to be larger than on the shelf
  flask(c, { number: null });
  type(c, '13', 10, -52, { size: 620, align: 'center', color: '#1c1140' });
  type(c, '13', 0, -60, { size: 620, align: 'center', color: '#f6efda' });
};

export const numbers = { 15: copied('box', 1180, carton), 14: copied('dome', 1720, domed), 13: copied('flask', 800, flasked) };
