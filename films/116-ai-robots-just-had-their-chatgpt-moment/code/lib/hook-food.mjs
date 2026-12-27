// What he cooks with, seen from above: every piece lies in its own units (100 = about its length), so it can be small on a recipe card and large on the board.
import { even, form, limb, rgba, scaled, spline, type } from '../../../../bausatz/index.mjs';
import { capsule, lampFor, matter, oval, part, plank, put } from './matter.mjs';

const GREEN = matter('#4f9a7e', '#d9f2b4', '#1f4a5c', '#f6ffe0');
const PALE = matter('#efe6c8', '#fffdf0', '#a99cc0', '#ffffff');
const AMBER = matter('#e08a3a', '#ffd994', '#8a3f3a', '#fff0c8');
const PLUM = matter('#8a4f8a', '#f0b8c8', '#3a2058', '#ffe6e0');
const YOLK = matter('#efb93a', '#fff0a0', '#a86428', '#fffbe0');
const BROWN = matter('#b98a63', '#ffe6bd', '#5f3d56', '#fff6e0');
const lines = (c, colour, width, ...runs) => {
  c.save();
  c.strokeStyle = colour;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.beginPath();
  for (const [[x, y], ...rest] of runs) { c.moveTo(x, y); rest.forEach(([px, py]) => c.lineTo(px, py)); }
  c.stroke();
  c.restore();
};
const leaf = (c, at, base, angle, long, wide) => part(c, put(even([[0, 0, 1], [long * 0.35, -wide], [long, 0, 1], [long * 0.35, wide]], 30), base, angle), GREEN, at, { edge: 0.1 });

const KINDS = {
  leek(c, at) {
    for (const [angle, long, wide] of [[-0.24, 74, 9], [0.22, 78, 9], [0, 88, 11]]) leaf(c, at, [34, 0], angle, long, wide);
    part(c, limb([[-100, 0], [-60, 0], [0, 0], [46, 0]], [15, 12.5, 12, 14], 50), PALE, at, { edge: 0.12 });
    part(c, even([[10, -12.4], [44, -14, 1], [40, 0], [44, 14, 1], [10, 12.4], [22, 0]], 40), GREEN, at, { edge: 0.06 });
    lines(c, rgba('#8f9a70', 0.6), 1.2, [[-86, -5], [30, -5]], [[-88, 4], [34, 5]]);
    lines(c, '#d8c9a8', 1.6, [[-112, -6], [-122, -12]], [[-114, 0], [-126, 1]], [[-112, 6], [-121, 13]]);
  },
  mushroom(c, at) {
    part(c, even([[-13, 0], [-12, 30], [-18, 44], [0, 50], [18, 44], [12, 30], [13, 0]], 40), PALE, at, { edge: 0.1 });
    part(c, even([[-48, 6, 1], [-46, -22], [-22, -46], [0, -50], [22, -46], [46, -22], [48, 6, 1], [20, 12], [-20, 12]], 70), BROWN, at, { edge: 0.06 });
    for (const [x, y, r] of [[-20, -22, 6], [6, -32, 7], [24, -14, 5]]) form(c, oval([x, y], r, r * 0.7), rgba('#fff0d0', 0.6));
  },
  egg(c, at) { part(c, even([[0, -50], [30, -28], [38, 10], [22, 40], [0, 47], [-22, 40], [-38, 10], [-30, -28]], 70), PALE, at, { edge: 0.05, wrap: 0.36 }); },
  carrot(c, at) {
    for (const angle of [-0.45, 0, 0.4]) leaf(c, at, [-52, 0], Math.PI + angle, 40, 7);
    part(c, limb([[-50, 0], [-10, 0], [40, 1], [92, 2]], [19, 17, 11, 2], 50), AMBER, at, { edge: 0.1 });
    lines(c, rgba('#8a3f3a', 0.7), 1.8, [[-30, -15], [-26, -5]], [[-4, 15], [-1, 6]], [[18, -12], [21, -4]], [[44, 9], [46, 3]]);
  },
  tomato(c, at) {
    part(c, oval([0, 0], 48, 45, 0, 60), AMBER, at, { edge: 0.05, wrap: 0.36 });
    for (let i = 0; i < 5; i++) leaf(c, at, [0, 0], i * 1.257 + 0.3, 27, 5);
    part(c, oval([0, 0], 4.5), GREEN, at);
  },
  garlic(c, at) {
    part(c, even([[0, -54], [8, -36], [36, -16], [44, 16], [24, 40], [0, 43], [-24, 40], [-44, 16], [-36, -16], [-8, -36]], 80), PALE, at, { edge: 0.05 });
    lines(c, rgba('#8f7fb4', 0.75), 1.8, [[-3, -34], [-17, -6], [-16, 26], [-8, 40]], [[3, -34], [16, -6], [17, 26], [9, 40]]);
  },
  onion(c, at) {
    part(c, even([[0, -58], [7, -42], [40, -20], [47, 12], [26, 40], [0, 46], [-26, 40], [-47, 12], [-40, -20], [-7, -42]], 80), PLUM, at, { edge: 0.05 });
    for (const bow of [-30, -12, 10, 28]) lines(c, rgba('#f6c6d2', 0.6), 1.6, spline([[bow * 0.12, -44], [bow, -4], [bow * 0.5, 42]], 14));
  },
  pepper(c, at) {
    part(c, limb(spline([[0, -34], [3, -50], [14, -58]], 8), [6, 4.6, 5], 20), GREEN, at);
    part(c, even([[0, -36], [24, -44], [44, -24], [42, 14], [26, 48], [8, 40], [-10, 50], [-34, 38], [-44, 6], [-42, -26], [-22, -44]], 90), GREEN, at, { edge: 0.06 });
    lines(c, rgba('#1f4a5c', 0.7), 2.2, spline([[4, -30], [14, 0], [8, 38]], 12), spline([[-10, -32], [-20, 0], [-12, 42]], 12));
  },
  lemon(c, at) {
    part(c, even([[-56, 0], [-42, -12], [-20, -36], [16, -36], [42, -13], [56, 0], [42, 13], [16, 36], [-20, 36], [-42, 12]], 80), YOLK, at, { edge: 0.05 });
    for (const [x, y] of [[-18, -10], [4, 8], [18, -14], [-6, 20], [-28, 6], [26, 8]]) form(c, oval([x, y], 1.8), rgba('#a86428', 0.6));
  },
};
/**
 * One thing to cook with, straight from above. kind = leek | mushroom | egg | carrot | tomato | garlic | onion | pepper | lemon · w = px for 100 units (the leek is 215 long, all others about 100) · angle = turned · shadow = how high it lies, in px
 */
export function food(ctx, kind, x, y, w, { angle = 0, lamp = [x + 400, y - 700], shadow = 0.08 } = {}) {
  const size = w / 100;
  const at = lampFor(lamp, x, y, size, angle);
  const away = Math.hypot(...at) || 1;
  if (shadow) scaled(ctx, x, y, size, (c) => {
    const drop = 100 * shadow;
    const [dx, dy] = [(-at[0] / away) * drop, (-at[1] / away) * drop];
    const colour = rgba('#0d0f36', 0.5);
    if (kind === 'leek') form(c, capsule([-100 + dx, dy], [100 + dx, dy], 15, 15), colour);
    else if (kind === 'carrot') form(c, limb([[-50 + dx, dy], [40 + dx, dy], [92 + dx, dy]], [19, 12, 2], 30), colour);
    else form(c, oval([dx, dy], 47, 45), colour);
  }, angle);
  scaled(ctx, x, y, size, (c) => KINDS[kind](c, at), angle);
}

/** The mix of H.13 and H.14: [kind, where it is on the card in shares of the card, its size there, its angle, where it lies in the question mark on the board in px round the middle of the board, size, angle] */
export const MIX = [
  ['mushroom', [-0.36, -0.2], 0.1, 0.2, [-172, -178], 128, -0.5],
  ['carrot', [-0.2, 0.26], 0.13, -0.5, [-138, -290], 112, -0.8],
  ['egg', [-0.04, -0.24], 0.1, 0.4, [-32, -372], 122, 1.4],
  ['onion', [0.17, 0.2], 0.11, -0.2, [92, -358], 124, 0.7],
  ['tomato', [0.36, -0.22], 0.11, 0.3, [186, -272], 126, 0.2],
  ['pepper', [0.38, 0.22], 0.12, 0.5, [190, -148], 124, 0.5],
  ['garlic', [0.18, -0.08], 0.1, -0.4, [104, -58], 118, 1.2],
  ['leek', [-0.02, 0.03], 0.13, 0.12, [18, 106], 122, 1.62],
  ['lemon', [-0.37, 0.12], 0.11, 0.6, [16, 324], 126, 0.35],
];
const PAPER = matter('#f1e7d0', '#fffdf2', '#a99cc6', '#ffffff');
/** The recipe card: x, y = its middle, w = its width in px, it is 0.6 w high. things = false leaves the drawings out */
export function recipeCard(ctx, x, y, w, { angle = 0, lamp = [x + 400, y - 500], things = true, a = 1 } = {}) {
  const size = w / 100;
  const at = lampFor(lamp, x, y, size, angle);
  scaled(ctx, x, y, size, (c) => {
    part(c, plank(-50, -30, 100, 60, 2.4), PAPER, at, { edge: 0.02, wrap: 0.3, dark: 0.3 });
    c.globalAlpha *= a;
    type(c, 'RECIPE', -45, -20.6, { size: 9.4, color: '#2b2f74' });
    form(c, plank(-45, -18.6, 90, 0.6), rgba('#2b2f74', 0.5));
  }, angle);
  if (things) for (const [kind, [px, py], share, turn] of MIX) food(ctx, kind, ...put([[px * w, py * w * 0.6 + w * 0.035]], [x, y], angle)[0], share * w, { angle: turn + angle, lamp, shadow: 0 });
}
