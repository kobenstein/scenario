// The place numbers ten to four in the stuff of their place, for the wall of all thirty (S.02) and for whoever needs them again. s3_parts.mjs hands them on as `numbers`.
//   numbers[10](ctx, x, y, h)      x, y = the middle of the foot, h = height in px, 60 to 700. All of them are frozen pictures, painted once small and once large
import { art, blob, canvas, clamp, even, form, limb, mixHex, orb, prng, rrPts, sh, spline, trace, type } from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';

/** A picture of its own for every number: draw(c) paints it 1000 high, foot in the middle at (0, 0), `half` = how far it reaches to the sides */
const thing = (key, half, draw) => (ctx, x, y, h) => {
  const high = h > 260 ? 700 : 240;
  const k = high / 1000;
  const picture = art(`3 number ${key} ${high}`, (2 * half + 80) * k, 1100 * k, (c) => {
    c.scale(k, k);
    c.translate(half + 40, 1040);
    draw(c);
  });
  const size = h / 1000;
  ctx.drawImage(picture, x - (half + 40) * size, y - 1040 * size, (2 * half + 80) * size, 1100 * size);
};
const stroke = (c, points, width, colour, close = false) => {
  c.strokeStyle = colour;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.beginPath();
  trace(c, points, close);
  c.stroke();
};
const moved = (points, dx, dy) => points.map(([x, y]) => [x + dx, y + dy]);

/** Two ski tracks straight down the slope, and one that goes round */
const ten = thing('ten', 470, (c) => {
  form(c, rrPts(-450, -1000, 900, 1000, 120), '#a9bfe6', sh(-500, -1050, 200, -100, '#fff1d6', 0.9), sh(500, 40, 0, -400, '#5f7cc0', 0.7));
  const round = (rx, ry) => Array.from({ length: 60 }, (_, i) => [150 + rx * Math.cos((i / 60) * 2 * Math.PI), -500 + ry * Math.sin((i / 60) * 2 * Math.PI)]);
  const grooves = [[[[-310, -900], [-318, -500], [-300, -96]], false], [[[-224, -906], [-232, -500], [-214, -96]], false], [round(226, 404), true], [round(142, 318), true]];
  for (const [points, close] of grooves) {
    const line = close ? points : spline(points, 20);
    stroke(c, moved(line, 5, 5), 50, '#fff6e4', close);
    stroke(c, line, 48, '#3a58a8', close);
    stroke(c, moved(line, 7, 7), 34, '#7d97d3', close);
  }
});
/** The glass of the bathroom scale, its needle on the nine */
const nine = thing('nine', 510, (c) => {
  form(c, (q) => q.arc(0, -500, 500, 0, 7), '#24408f', sh(-500, -900, 100, -400, '#9fc0ff', 0.9), sh(500, 0, 100, -400, '#0e1a50', 0.8));
  form(c, (q) => q.arc(0, -500, 424, 0, 7), '#f2e6cf', sh(-400, -900, 200, -300, '#fffdf4', 0.9), sh(420, -80, 60, -420, '#c3a88f', 0.6));
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * 2 * Math.PI;
    const [from, to] = [i % 5 ? 378 : 352, 404];
    stroke(c, [[from * Math.cos(a), -500 + from * Math.sin(a)], [to * Math.cos(a), -500 + to * Math.sin(a)]], i % 5 ? 7 : 12, '#2a3570');
  }
  type(c, '9', 0, -250, { size: 640, align: 'center', color: '#16225e' });
  form(c, [[-13, -560], [13, -560], [4, -910], [-4, -910]], '#1c56c8', sh(-20, 0, 10, 0, '#8fc0ff', 0.8));
});
/** The middle of the dashed spiral that the machine drew on the water a week early */
const eight = thing('eight', 470, (c) => {
  form(c, (q) => q.arc(0, -500, 470, 0, 7), '#1c62b4', sh(-460, -900, 200, -300, '#58b4e0', 0.8), sh(460, -60, 0, -460, '#0a2468', 0.8));
  const line = even(Array.from({ length: 80 }, (_, i) => {
    const a = (i / 80) * 2 * Math.PI;
    return [Math.sin(2 * a) * 176 * (Math.cos(a) > 0 ? 1.12 : 0.96), -486 + 316 * Math.cos(a)];
  }), 260, 0.4);
  for (const [dx, colour] of [[9, '#06184f'], [0, '#e2faff']]) for (let i = 0; i < 260; i += 13) stroke(c, moved([...line, ...line].slice(i, i + 7), dx, 1.3 * dx), 58, colour);
});
/** The shell of the turtle from above */
const seven = thing('seven', 420, (c) => {
  const shell = [[0, -1000], [250, -930], [392, -700], [408, -440], [320, -160], [130, -20], [-130, -20], [-320, -160], [-408, -440], [-392, -700], [-250, -930]];
  form(c, (q) => blob(q, shell), '#2f6b58', sh(-420, -960, 0, -500, '#a9dfb0', 0.8), sh(420, 0, 60, -440, '#12382f', 0.8));
  c.save();
  c.beginPath();
  blob(c, shell);
  c.clip();
  const random = prng(7);
  for (let j = 0; j < 5; j++) for (let i = -2; i <= 2; i++) {
    const [x, y] = [i * 210 + (j % 2 ? 105 : 0), -920 + j * 212];
    const six = Array.from({ length: 6 }, (_, k) => [x + 112 * Math.sin((k / 6) * 2 * Math.PI), y + 122 * Math.cos((k / 6) * 2 * Math.PI)]);
    form(c, six, mixHex('#3f8269', '#5d9a72', random()), sh(x - 100, y - 100, x + 40, y + 20, '#c6ecb8', 0.6), sh(x + 110, y + 110, x + 10, y + 20, '#1d4c3f', 0.6));
  }
  c.restore();
  type(c, '7', 12, -196, { size: 860, align: 'center', color: '#12382f' });
  type(c, '7', 0, -210, { size: 860, align: 'center', color: '#f4f2cf' });
});
/** A crack in the wheel of the lock that has become a figure */
const CRACK = [[112, -322], [38, -262], [-52, -160], [-104, -46], [-104, 36], [-58, 100], [10, 116], [76, 86], [110, 20], [92, -48], [36, -88], [-30, -78], [-90, -26]];
const six = thing('six', 500, (c) => {
  form(c, (q) => {
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * 2 * Math.PI;
      const r = i % 4 < 2 ? 500 : 442;
      q[i ? 'lineTo' : 'moveTo'](r * Math.cos(a), -500 + r * Math.sin(a));
    }
    q.closePath();
  }, '#4a52a8', sh(-480, -940, 100, -400, '#b3b6f6', 0.85), sh(480, -40, 0, -460, '#1a1c58', 0.8));
  form(c, (q) => q.arc(0, -500, 372, 0, 7), '#3b4296', sh(-300, -800, 100, -400, '#8a90dc', 0.7), orb(180, -300, 420, '#1a1c58', 0.6));
  const random = prng(6);
  const line = spline(CRACK.map(([x, y]) => [x * 1.5, -400 + y * 1.5]), 46).map(([x, y]) => [x + 22 * (random() - 0.5), y + 22 * (random() - 0.5)]);
  stroke(c, moved(line, 7, 9), 74, '#12143f');
  stroke(c, line, 60, GOLD.deep);
  stroke(c, line, 46, GOLD.base);
  stroke(c, line, 20, GOLD.core);
});
/** Page five of a study */
const five = thing('five', 390, (c) => {
  form(c, [[-352, -984], [372, -984], [372, 14], [-352, 14]], '#2a1c4a');
  form(c, [[-370, -1000], [356, -1000], [356, 0], [-370, 0]], '#eadcc4', sh(-380, -1010, 200, -300, '#fffaf0', 0.9), sh(370, 10, 0, -420, '#a58fb8', 0.55));
  c.fillStyle = 'rgba(42,32,84,.42)';
  for (const [x, y] of [[-310, -930], [20, -930], [-310, -120], [20, -120]]) for (let i = 0; i < 4; i++) c.fillRect(x, y + i * 27, i === 3 ? 150 : 276, 11);
  type(c, '5', -6, -210, { size: 800, align: 'center', color: '#231a52' });
});
/** Knitted from rose wool, like the one on her blanket */
const WOOL = ['#7d4456', '#b06f78', '#dc9f9b', '#f7cdb8', '#fff0dc'];
const four = thing('four', 400, (c) => {
  const [cols, rows] = [20, 25];
  const [mask, q] = canvas(cols, rows);
  type(q, '4', cols / 2, rows - 0.2, { size: 34.4, font: 'sans', weight: 700, align: 'center', color: '#ffffff' });
  const bytes = mask.data();
  const there = (i, j) => bytes[4 * (j * cols + i) + 3] > 118;
  const random = prng(4);
  const each = (draw) => {
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (there(i, j)) draw((i - cols / 2 + 0.5) * 36, -1000 + (j + 0.5) * 40, i, j);
  };
  c.fillStyle = '#3a1830';
  c.beginPath();
  each((x, y) => c.rect(x - 14, y - 12, 48, 50));
  c.fill();
  each((x, y, i, j) => {
    const light = clamp(1.05 - 0.62 * (i / cols) - 0.3 * (j / rows) + 0.24 * (random() - 0.5), 0, 0.99);
    const at = Math.floor(light * 5);
    for (const side of [-1, 1]) {
      const thread = [[x + side * 16, y - 26], [x + side * 10, y - 2], [x, y + 20]];
      form(c, limb(moved(thread, 3, 5), [9, 10, 7], 8), WOOL[Math.max(0, at - 1)]);
      form(c, limb(thread, [9, 10, 7], 8), WOOL[side < 0 ? Math.min(4, at + 1) : at]);
    }
  });
});

export const numbers = { 10: ten, 9: nine, 8: eight, 7: seven, 6: six, 5: five, 4: four };
