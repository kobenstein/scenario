// The place numbers of part 1a in the stuff of their place, and its three keepsakes. Used again in 1.62, 2.45 and S.02.
//   numbers[29](ctx, x, y, h)            x, y = the middle of the foot, h = height in px, 60 to 700
//   keepsakes.record(ctx, x, y, h)       the same: it stands on (x, y). record, parrot, stone
// 29 air bubbles · 28 torn out of the newspaper · 27 the number plate · 26 the slip on its thread · 25 scratched with a pencil
import { art, blob, circlePts, even, form, limb, prng, scaled, sh, spline, type } from '../../../../bausatz/index.mjs';
import { bubbles29 } from './s1a_coast.mjs';
import { airBubble } from './s1a_deep.mjs';
import { parrot } from './s1a_parrots.mjs';
import { recordFace } from './s1a_records.mjs';
import { NUMBER, numberPlate } from './s1a_street.mjs';
import { onStone, stone } from './stone.mjs';

/** Paints a thing once small and once large, then only copies it. draw(c) has its foot at 0, 0 and is 1000 units high, wide = its width */
const copied = (key, wide, draw) => (ctx, x, y, h) => {
  const high = h > 260 ? 720 : 280;
  const picture = art(`1a number ${key} ${high}`, (wide + 160) * high / 1000, 1160 * high / 1000, (c) => {
    c.scale(high / 1000, high / 1000);
    c.translate((wide + 160) / 2, 1080);
    draw(c);
  }, 1.1);
  const k = h / 1000;
  ctx.drawImage(picture, x - ((wide + 160) / 2) * k, y - 1080 * k, (wide + 160) * k, 1160 * k);
};
/** A piece of paper with a torn edge */
const scrap = (seed, wide, high) => {
  const random = prng(seed);
  return even([[-wide / 2, 0], [-wide / 2 + 14, -high * 0.5], [-wide / 2 - 6, -high], [0, -high + 16], [wide / 2, -high], [wide / 2 - 18, -high * 0.45], [wide / 2 + 4, 0], [0, -14]], 90, 0.18).map(([x, y]) => [x + 16 * (random() - 0.5), y + 16 * (random() - 0.5)]);
};

const bubbles = (c) => {
  type(c, '29', 0, 0, { size: 1428, align: 'center', color: '#a9e6ee', a: 0.42 }); // foam between them, so that it can be read when it is small
  for (const [x, y, r] of bubbles29()) airBubble(c, x * 1000, y * 1000, Math.max(9, r * 1000), { rim: '#f2feff' });
};
const printed = (c) => {
  const paper = scrap(28, 1180, 1000);
  form(c, paper.map(([x, y]) => [x + 16, y + 20]), 'rgba(24,44,44,0.4)');
  form(c, paper, '#ece7d8', sh(-500, -1000, 100, -500, '#ffffff', 0.7), sh(600, 60, 200, -400, '#9aa79e', 0.6));
  form(c, limb([[-520, -900], [520, -905]], [5, 5], 8), '#2c3334');
  form(c, limb([[-520, -92], [520, -96]], [3, 3], 8), '#2c3334');
  type(c, '28', 0, -170, { size: 940, align: 'center', color: '#2c3334' });
  c.save();
  c.globalCompositeOperation = 'source-atop'; // it is printed: small light dots eat into the ink
  for (let y = -860; y < -130; y += 26) for (let x = -500 + ((y / 26) % 2 ? 13 : 0); x < 500; x += 26) form(c, circlePts(x, y, 2 + 5 * Math.max(0, (x + y + 900) / 1000), 8), 'rgba(236,231,216,0.8)');
  c.restore();
};
const plated = (c) => {
  const k = 1000 / NUMBER.h;
  c.scale(k, k);
  c.translate(-NUMBER.x, -NUMBER.y - NUMBER.h / 2);
  numberPlate(c);
};
const tagged = (c) => {
  const [paper, card] = ['rgba(20,22,16,0.4)', '#f6ead0'];
  form(c, [[-700, -480], [-540, -930], [760, -960], [800, 30], [-560, 40]], paper);
  form(c, (q) => blob(q, [[-740, -500, 1], [-580, -960, 1], [740, -1000, 1], [770, 0, 1], [-600, 0, 1]]), card, sh(-600, -1000, 200, -300, '#ffffff', 0.7), sh(800, 100, 300, -400, '#c9a98a', 0.65));
  form(c, circlePts(-590, -490, 52, 40), '#6b2f42', sh(-640, -540, -580, -480, '#d79aa8', 0.6));
  form(c, limb([[-590, -490], [-700, -640], [-800, -720], [-830, -900]], [11, 12, 12, 9], 40), '#6b2f42');
  type(c, '26', 120, -130, { size: 1050, align: 'center', color: '#3b2333' });
};
const scratched = (c) => {
  const paper = scrap(25, 1240, 1000);
  form(c, paper.map(([x, y]) => [x + 16, y + 20]), 'rgba(80,70,120,0.4)');
  form(c, paper, '#f6efe2', sh(-560, -1000, 200, -300, '#ffffff', 0.7), sh(640, 80, 200, -500, '#b9add6', 0.7));
  const random = prng(250);
  const strokes = [
    spline([[-470, -640], [-400, -830], [-220, -840], [-140, -690], [-250, -470], [-480, -150]], 26).concat(spline([[-480, -150], [-280, -160], [-80, -170]], 10)),
    spline([[100, -820], [270, -826], [450, -840]], 10),
    spline([[100, -820], [86, -670], [80, -530]], 10).concat(spline([[80, -530], [250, -600], [430, -480], [430, -290], [280, -150], [70, -210]], 26)),
  ];
  for (const stroke of strokes) for (let i = 0; i < 6; i++) { // back and forth, as one does with a pencil
    const [dx, dy] = [34 * (random() - 0.5), 34 * (random() - 0.5)];
    form(c, limb(stroke.map(([x, y]) => [x + dx + 9 * (random() - 0.5), y + dy + 9 * (random() - 0.5)]), [13, 21, 16, 20, 12], 110), 'rgba(58,50,84,0.55)');
  }
};
export const numbers = {
  29: copied('bubbles', 1700, bubbles),
  28: copied('printed', 1240, printed),
  27: copied('plate', (NUMBER.w * 1000) / NUMBER.h, plated),
  26: copied('tag', 1700, tagged),
  25: copied('pencil', 1320, scratched),
};

export const keepsakes = {
  /** One of the five recordings, on its edge, the golden stretch in it */
  record: copied('record', 1000, (c) => scaled(c, 0, -500, 0.98, (q) => recordFace(q, 0))),
  /** One of the parrots from the cable, looking to the right */
  parrot: copied('parrot', 620, (c) => scaled(c, 0, -170, 0.83, (q) => parrot(q, 0, { jaw: 0.35 }))),
  /** The stone with its worn lines, leaning towards us */
  stone: copied('stone', 1560, (c) => {
    const [wide, up] = [1500, 82];
    const put = onStone(0, -505, wide, { up });
    form(c, (q) => q.ellipse(40, -20, 640, 44, 0, 0, 6.29), 'rgba(20,18,14,0.4)');
    stone(c, 0, put([0, 0])[1] - 40, wide, { up, worn: 1, gold: 1 });
  }),
};
