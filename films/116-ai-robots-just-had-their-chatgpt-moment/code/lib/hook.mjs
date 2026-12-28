// Sets and things of the hook that later stations use again: the drawers from above.
import { art, circlePts, even, form, halo, orb, orbIn, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { CHINA, cupTop, GOLD, IRON } from './kitchen.mjs';
import { matter, oval, part, plank, put } from './matter.mjs';
import { disc, rod, slab } from './hook-parts.mjs';

// ── all drawers of a kitchen, exactly from above ──
const STEEL = matter('#a9b4e8', '#ffffff', '#3a4488', '#ffffff');
const WOODEN = matter('#c98f4e', '#ffe0a0', '#6a3c3c', '#fff2cc');
const LILAC = matter('#7a6fc0', '#d9d2ff', '#39347e', '#ffffff');
const COPPER = matter('#c0693c', '#ffcf94', '#5a2f3c', '#fff0d0');
const SAGE = matter('#6f8f86', '#d7ecc9', '#2f4a5a', '#ffffff');
const CREAM = CHINA;
const COLOURS = [GOLD, CREAM, COPPER, LILAC, SAGE];

const spoon = (c, x, y, l, a, light, at, head = 0.24, thick = 0.035) => {
  const [dx, dy] = [Math.cos(a), Math.sin(a)];
  rod(c, [x - dx * l * 0.5, y - dy * l * 0.5], [x + dx * l * 0.3, y + dy * l * 0.3], thick * l, thick * l * 0.7, light, at);
  slab(c, oval([x + dx * l * 0.4, y + dy * l * 0.4], head * l * 0.62, head * l * 0.4, a), light, at);
  form(c, oval([x + dx * l * 0.4, y + dy * l * 0.4], head * l * 0.44, head * l * 0.27, a), light.dark, sh(x + dx * l * 0.5, y - l, x, y + 20, light.lit, 0.35));
};
const fork = (c, x, y, l, a, light, at) => {
  slab(c, put([[-0.5, -0.03], [0.14, -0.018], [0.22, -0.075, 1], [0.5, -0.075, 1], [0.5, -0.045, 1], [0.32, -0.045, 1], [0.32, -0.015, 1], [0.5, -0.015, 1], [0.5, 0.015, 1], [0.32, 0.015, 1], [0.32, 0.045, 1], [0.5, 0.045, 1], [0.5, 0.075, 1], [0.22, 0.075, 1], [0.14, 0.018], [-0.5, 0.03]], [x, y], a, l), light, at);
};
const knife = (c, x, y, l, a, light, at, grip = WOODEN) => {
  slab(c, put(even([[-0.06, -0.045, 1], [0.36, -0.045], [0.5, 0.02, 1], [0.44, 0.045], [-0.06, 0.045, 1]], 40), [x, y], a, l), light, at);
  rod(c, put([[-0.48, 0]], [x, y], a, l)[0], put([[-0.1, 0]], [x, y], a, l)[0], 0.04 * l, 0.036 * l, grip, at);
};
const wall = (c, x, y, w, h, light, at) => part(c, plank(x, y, w, h, 2), light, at, { edge: 0.2 });

/** What lies in a drawer: name → draw(ctx, width, height of the tray, lamp, material of the tray). The middle of the tray is the origin */
const TRAYS = {
  cutlery(c, w, h, at, wood) {
    const lanes = w > 500 ? 7 : 4;
    const lane = w / lanes;
    for (let i = 0; i < lanes; i++) {
      const x = -w / 2 + (i + 0.5) * lane;
      if (i) wall(c, x - lane / 2 - 4, -h / 2, 8, h, wood, at);
      for (let k = 0; k < 3; k++) {
        const [px, py, a] = [x + (k - 1) * lane * 0.2, (k - 1) * 7, -Math.PI / 2 + 0.02 * (k - 1)];
        if (i % 4 === 0) fork(c, px, py, h * 0.86, a, i > 3 ? GOLD : STEEL, at);
        else if (i % 4 === 1) knife(c, px, py, h * 0.88, a, STEEL, at, i > 3 ? COPPER : STEEL);
        else if (i % 4 === 2) spoon(c, px, py, h * 0.86, a, STEEL, at);
        else spoon(c, px, py - 34, h * 0.6, a, GOLD, at, 0.26);
      }
    }
  },
  spices(c, w, h, at) {
    for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) {
      const [x, y] = [(i - 1.5) * w * 0.235, (row - 1) * h * 0.31];
      const light = COLOURS[(i * 2 + row * 3) % 5];
      disc(c, x, y, 40, light, at);
      disc(c, x, y, 27, { ...light, ground: light.dark }, [-at[0], -at[1]], { shade: 0.5 });
      if ((i + row) % 2) form(c, plank(x - 18, y - 5, 36, 10, 2), CREAM.ground);
    }
  },
  sieve(c, w, h, at) {
    const [x, y, r] = [-w * 0.12, 4, h * 0.4];
    rod(c, [x + r, y - 6], [x + r + w * 0.36, y - 34], 11, 13, WOODEN, at);
    disc(c, x, y, r, STEEL, at);
    form(c, oval([x, y], r * 0.88), '#1b2464', orb(x + 30, y - 40, r, '#8c86cc', 0.6));
    c.save();
    c.beginPath();
    c.arc(x, y, r * 0.88, 0, 7);
    c.clip();
    c.strokeStyle = rgba('#e9ecff', 0.55);
    c.lineWidth = 2;
    c.beginPath();
    for (let d = -r; d < r; d += 13) { c.moveTo(x + d, y - r); c.lineTo(x + d, y + r); c.moveTo(x - r, y + d); c.lineTo(x + r, y + d); }
    c.stroke();
    c.restore();
  },
  lids(c, w, h, at) {
    for (const [x, y, r, light] of [[-w * 0.31, 6, h * 0.42, STEEL], [w * 0.36, h * 0.1, h * 0.36, COPPER], [w * 0.06, 0, h * 0.42, IRON]]) {
      disc(c, x, y, r, light, at, { edge: 0.03 });
      form(c, circlePts(x, y, r * 0.86, 70), null, orb(x + r * 0.35, y - r * 0.4, r * 0.7, light.lit, 0.5));
      form(c, (q) => { q.arc(x, y, r * 0.88, 0, 7); q.arc(x, y, r * 0.845, 7, 0, true); }, rgba(light.dark, 0.8));
      disc(c, x, y, r * 0.17, GOLD, at);
    }
  },
  bowls(c, w, h, at) {
    [CREAM, LILAC, CREAM, COPPER].forEach((light, i) => {
      const r = h * (0.44 - 0.085 * i);
      disc(c, 0, 0, r, light, at, { edge: 0.04 });
      form(c, oval([0, 0], r * 0.93), light.dark, orb(-at[0] * 0.1, r * 0.5, r * 1.2, light.ground, 0.8));
    });
  },
  spoons(c, w, h, at) {
    const many = w > 500 ? 8 : 5;
    for (let i = 0; i < many; i++) {
      const x = (i - (many - 1) / 2) * (w * 0.88 / many);
      const a = -Math.PI / 2 + 0.05 * Math.sin(i * 2.1);
      if (i % 3 === 1) { // a spatula
        rod(c, [x, h * 0.42], [x, -h * 0.1], 8, 7, WOODEN, at);
        slab(c, plank(x - 27, -h * 0.44, 54, h * 0.36, 12), i % 2 ? COPPER : WOODEN, at);
        for (const d of [-12, 0, 12]) form(c, plank(x + d - 2.4, -h * 0.37, 4.8, h * 0.2, 2), WOODEN.dark);
      } else if (i % 4 === 3) { // a whisk
        rod(c, [x, h * 0.42], [x, h * 0.02], 10, 8, IRON, at);
        for (const wide of [30, 18, 6]) form(c, (q) => { q.ellipse(x, -h * 0.2, wide, h * 0.23, 0, 0, 7); q.ellipse(x, -h * 0.2, Math.max(1, wide - 3), h * 0.23 - 3, 0, 7, 0, true); }, STEEL.lit);
      } else spoon(c, x, 0, h * 0.86, a, WOODEN, at, 0.27, 0.03);
    }
  },
  towels(c, w, h, at) {
    [[LILAC, 0], [CREAM, 1], [COPPER, 2]].forEach(([light, i]) => {
      const x = (i - 1) * w * 0.31;
      slab(c, plank(x - w * 0.14, -h * 0.42, w * 0.28, h * 0.84, 10), light, at, { edge: 0.02, wrap: 0.3 });
      for (const y of [-0.3, -0.24, 0.24, 0.3]) form(c, plank(x - w * 0.14, y * h, w * 0.28, 5), i === 1 ? LILAC.ground : rgba('#fff3d8', 0.7));
      form(c, plank(x - w * 0.14, -3, w * 0.28, 4), rgba(light.dark, 0.7));
    });
  },
  knives(c, w, h, at, wood) {
    wall(c, -w * 0.06, -h / 2, 14, h, wood, at);
    [0.86, 0.72, 0.92, 0.66, 0.8].forEach((l, i) => knife(c, (l - 0.9) * w * 0.3, (i - 2) * h * 0.185, w * l, Math.PI, STEEL, at, i % 2 ? COPPER : WOODEN));
  },
  rolls(c, w, h, at) {
    [[STEEL, -0.29], [CREAM, 0], [GOLD, 0.29]].forEach(([light, y], i) => {
      const l = w * (0.86 - 0.08 * i);
      rod(c, [-l / 2 + 30, y * h], [l / 2 - 30, y * h], h * 0.12, h * 0.12, light, [0, -900], { wrap: 0.5 });
      for (const side of [-1, 1]) form(c, oval([side * (l / 2 - 26), y * h], 12, h * 0.085), light.dark);
      if (i === 1) form(c, plank(-l * 0.2, y * h + h * 0.08, l * 0.5, 12), rgba('#fffaf0', 0.8));
    });
  },
  cups(c, w, h, at) {
    for (let i = 0; i < 6; i++) cupTop(c, ((i % 3) - 1) * w * 0.31, (i < 3 ? -1 : 1) * h * 0.235, h * 0.18, { angle: 0.6 + (i % 2) * 1.8, coffee: 0, lamp: at, light: [CREAM, LILAC, COPPER, CREAM, SAGE, CREAM][i] });
  },
  cutters(c, w, h, at) {
    const star = Array.from({ length: 10 }, (_, i) => [Math.cos(i * 0.628 - 1.57) * (i % 2 ? 0.45 : 1), Math.sin(i * 0.628 - 1.57) * (i % 2 ? 0.45 : 1), 1]);
    const heart = even([[0, 0.9, 1], [-0.95, -0.1], [-0.55, -0.8], [0, -0.35, 1], [0.55, -0.8], [0.95, -0.1]], 50);
    const tree = [[0, -1], [0.7, 0.1], [0.34, 0.1], [0.9, 0.8], [-0.9, 0.8], [-0.34, 0.1], [-0.7, 0.1]];
    const drop = circlePts(0, 0, 0.9, 40);
    [[star, -0.29, -0.2, 62], [heart, 0.05, -0.22, 58], [drop, 0.33, -0.18, 58], [tree, -0.26, 0.24, 56], [drop, 0.06, 0.24, 44], [star, 0.32, 0.25, 50]].forEach(([shape, x, y, r], i) => {
      const outer = put(shape, [x * w, y * h], 0.3 * Math.sin(i * 2.4), r);
      const inner = put(shape, [x * w, y * h], 0.3 * Math.sin(i * 2.4), r - 9);
      form(c, outer.map(([px, py]) => [px + 6, py + 9]), rgba('#070a26', 0.5));
      part(c, outer, i % 2 ? COPPER : GOLD, at, { edge: 0.05 });
      form(c, inner, '#262c70');
    });
  },
  odds(c, w, h, at) {
    disc(c, -w * 0.27, -h * 0.12, 62, WOODEN, at);
    for (let i = 0; i < 5; i++) form(c, (q) => { q.ellipse(-w * 0.27, -h * 0.12, 58, 14 + i * 9, 0.6, 0, 7); q.ellipse(-w * 0.27, -h * 0.12, 56, 12 + i * 9, 0.6, 7, 0, true); }, rgba(WOODEN.dark, 0.8));
    for (const [x, y, a] of [[0.05, -0.28, 0.3], [0.09, -0.1, 0.5]]) { rod(c, put([[-34, 0]], [x * w, y * h], a)[0], put([[34, 0]], [x * w, y * h], a)[0], 13, 13, IRON, at); rod(c, put([[14, 0]], [x * w, y * h], a)[0], put([[34, 0]], [x * w, y * h], a)[0], 13, 13, GOLD, at); }
    disc(c, w * 0.32, -h * 0.2, 46, CREAM, at);
    form(c, oval([w * 0.32, -h * 0.2], 24), '#262c70');
    rod(c, [-w * 0.36, h * 0.32], [-w * 0.02, h * 0.26], 15, 14, COPPER, at);
    rod(c, [-w * 0.02, h * 0.26], [w * 0.2, h * 0.22], 5, 4, STEEL, at);
    for (let i = 0; i < 4; i++) rod(c, [w * (0.26 + 0.05 * i), h * 0.38], [w * (0.24 + 0.055 * i), h * 0.08], 4, 4, WOODEN, at);
  },
  boxes(c, w, h, at) {
    [[-0.3, -0.21, 0.3, 0.42, COPPER], [0.04, -0.21, 0.32, 0.42, SAGE], [0.34, -0.1, 0.22, 0.64, LILAC], [-0.3, 0.25, 0.3, 0.36, CREAM], [0.04, 0.25, 0.32, 0.36, GOLD]].forEach(([x, y, a, b, light]) => {
      slab(c, plank((x - a / 2) * w, (y - b / 2) * h, a * w, b * h, 5), light, at, { edge: 0.03, wrap: 0.3 });
      form(c, plank((x - a * 0.32) * w, (y - b * 0.16) * h, a * 0.64 * w, b * 0.32 * h, 3), rgba('#fff6e0', 0.75));
      form(c, plank((x - a * 0.22) * w, (y - b * 0.03) * h, a * 0.44 * w, 5, 2), light.dark);
    });
  },
  // things that nobody looks for in a kitchen
  socks(c, w, h, at) {
    const shape = even([[-26, -118, 1], [26, -118, 1], [27, -20], [34, 26], [78, 58], [88, 92], [62, 112], [16, 102], [-20, 66], [-29, 10]], 60);
    const many = w > 500 ? 5 : 2;
    for (let i = 0; i < many; i++) {
      const [x, a, light, band] = [(i - (many - 1) / 2) * (w * 0.92 / many) - 22, 0.1 * Math.sin(i * 2.3), [LILAC, CREAM, COPPER, SAGE, CREAM][i], [CREAM, COPPER, CREAM, CREAM, LILAC][i]];
      for (const [dx, dy, turn] of [[16, -8, 0.13], [-6, 6, 0]]) { // always a pair
        const outline = put(shape, [x + dx, dy], a + turn, h / 262);
        slab(c, outline, light, at, { edge: 0.02, wrap: 0.34 });
        form(c, outline, null, (q) => {
          for (const y of [-112, -86, -60]) form(q, put(plank(-40, y, 80, 13), [x + dx, dy], a + turn, h / 262), rgba(band.ground, 0.95));
          form(q, put(oval([80, 88], 26, 34, 0.5), [x + dx, dy], a + turn, h / 262), rgba(band.ground, 0.95));
        });
      }
    }
  },
  bulbs(c, w, h, at) {
    for (let i = 0; i < 6; i++) {
      const [x, y, a] = [((i % 3) - 1) * w * 0.31, (i < 3 ? -1 : 1) * h * 0.24, [1.2, 1.9, 1.5, -1.7, -1.3, -1.9][i]];
      const [from, to] = [put([[10, 0]], [x, y], a, h / 262)[0], put([[58, 0]], [x, y], a, h / 262)[0]];
      rod(c, from, to, 0.074 * h, 0.05 * h, STEEL, at);
      for (const d of [30, 41, 52]) form(c, put(plank(d, -17, 4, 34, 1), [x, y], a, h / 262), STEEL.dark);
      disc(c, x, y, h * 0.165, [CREAM, GOLD, CREAM, CREAM, CREAM, GOLD][i], at, { edge: 0.03 });
      form(c, oval([x + h * 0.05, y - h * 0.06], h * 0.034, h * 0.054, 0.8), rgba('#ffffff', 0.85));
    }
  },
  yarn(c, w, h, at) {
    [[-0.24, -0.16, 0.27, COPPER], [0.23, -0.2, 0.23, LILAC], [0.02, 0.23, 0.25, SAGE]].forEach(([px, py, size, light], n) => {
      const [x, y, r] = [px * w, py * h, size * h];
      disc(c, x, y, r, light, at, { edge: 0.02 });
      form(c, oval([x, y], r), null, (q) => {
        for (let k = 0; k < 3; k++) for (let i = -4; i <= 4; i++) {
          const middle = put([[i * r * 0.17, 0]], [x, y], n + k * 1.1)[0];
          form(q, (p) => { p.ellipse(...middle, r * 0.2, r * 1.02, n + k * 1.1, -0.5, 0.55); p.ellipse(...middle, r * 0.2 - 3, r * 1.02, n + k * 1.1, 0.55, -0.5, true); }, rgba(k === 1 ? light.lit : light.dark, 0.6));
        }
      });
    });
    for (const [x, y, a] of [[0.34, 0.2, -0.9], [0.3, 0.24, -1.25]]) rod(c, put([[-h * 0.24, 0]], [x * w, y * h], a)[0], put([[h * 0.24, 0]], [x * w, y * h], a)[0], 5, 4, CREAM, at);
  },
  keys(c, w, h, at) {
    [[-0.32, -0.16, 1.5, GOLD], [-0.1, -0.12, 1.75, STEEL], [0.13, -0.18, 1.4, COPPER], [0.35, -0.13, 1.65, GOLD]].forEach(([px, py, a, light], i) => {
      const [x, y, s] = [px * w, py * h, h / 262];
      rod(c, [x, y], put([[128, 0]], [x, y], a, s)[0], 9, 8, light, at);
      for (const d of [92, 112]) slab(c, put(plank(d, 0, 12, 30 - 8 * (i % 2), 1), [x, y], a, s), light, at);
      disc(c, x, y, 34 * s, light, at);
      form(c, oval([x, y], 18 * s), '#212c6e');
    });
  },
  jars(c, w, h, at) {
    for (let i = 0; i < 6; i++) {
      const [x, y, r] = [((i % 3) - 1) * w * 0.31, (i < 3 ? -1 : 1) * h * 0.235, h * 0.2];
      disc(c, x, y, r, [GOLD, STEEL, COPPER, STEEL, GOLD, LILAC][i], at);
      disc(c, x, y, r * 0.72, [GOLD, STEEL, COPPER, STEEL, GOLD, LILAC][i], [-at[0], -at[1]], { edge: 0.02 });
    }
  },
};

/** Which drawers there are, row by row: [what lies in it, how many units it is wide]. Every row is six units wide */
export const DRAWERS = {
  yours: [
    [['towels', 1], ['rolls', 2], ['cups', 1], ['cutters', 1], ['boxes', 1]],
    [['spices', 1], ['lids', 2], ['bowls', 1], ['knives', 1], ['jars', 1]],
    [['cutlery', 2], ['sieve', 1], ['spices', 1], ['spoons', 2]],
    [['cups', 1], ['odds', 1], ['towels', 1], ['rolls', 2], ['bowls', 1]],
  ],
  strange: [
    [['odds', 1], ['cups', 1], ['spoons', 2], ['jars', 1], ['towels', 1]],
    [['cutters', 1], ['yarn', 1], ['socks', 2], ['bulbs', 1], ['bowls', 1]],
    [['rolls', 2], ['keys', 1], ['odds', 1], ['cups', 1], ['sieve', 1]],
    [['spices', 1], ['bowls', 1], ['lids', 2], ['boxes', 1], ['cutters', 1]],
  ],
};
const CELL = { unit: 424, row: 336, gap: 22 };
/** Middle and size of a drawer in the grid, whose own middle is the origin. In px of the picture at k = 1 */
export function drawerSpot(house, row, i) {
  const before = DRAWERS[house][row].slice(0, i).reduce((sum, [, units]) => sum + units, 0);
  const units = DRAWERS[house][row][i][1];
  return { x: (before + units / 2 - 3) * CELL.unit, y: (row - 1.5) * CELL.row, w: units * CELL.unit - CELL.gap, h: CELL.row - CELL.gap };
}
const WALLS = { yours: matter('#6a4a6e', '#ffd196', '#2f2558', '#ffe9bd'), strange: matter('#46559c', '#b9c8fb', '#1a2358', '#eef2ff') };

const LAMP = [500, -900]; // the one lamp over the drawers
/** One open drawer as a kept picture: walls, floor, what lies in it. night = seen without its light */
function tray(house, row, i, night) {
  const [kind] = DRAWERS[house][row][i];
  const { w, h } = drawerSpot(house, row, i);
  return art(`tray ${house} ${row} ${i} ${night}`, w + 40, h + 40, (c) => {
    c.translate(w / 2 + 20, h / 2 + 20);
    const wood = WALLS[house];
    part(c, plank(-w / 2, -h / 2, w, h, 9), wood, LAMP, { edge: 0.015, wrap: 0.25 });
    const [iw, ih] = [w - 32, h - 34];
    form(c, plank(-iw / 2, -ih / 2, iw, ih, 5), house === 'yours' ? '#33296a' : '#212c6e', sh(iw * 0.4, -ih / 2 - 30, iw * 0.1, -ih / 2 + 90, '#0a0e34', 0.95), sh(iw / 2 + 20, 0, iw / 2 - 60, 0, '#0a0e34', 0.8), sh(-iw / 2, ih / 2, 0, -ih / 2, '#8d6ab0', house === 'yours' ? 0.35 : 0.15));
    TRAYS[kind](c, iw - 14, ih - 12, LAMP, wood);
    if (night) {
      c.globalCompositeOperation = 'source-atop';
      c.fillStyle = rgba('#0b1450', 0.74);
      c.fillRect(-w, -h, 2 * w, 2 * h);
    }
  }, 1.5);
}
/**
 * All drawers of a kitchen exactly from above, as a grid of trays. x, y = where its middle lies, k = size (1 = a drawer is about 400 px wide), rot = turned by so much.
 * house = 'yours' | 'strange' (other things in other places) · light(row, i) 0..1 = how far this drawer has come out into the lamplight · over(ctx) = what lies on top, in the same units
 */
export function drawersAbove(ctx, { house = 'yours', x = 960, y = 540, k = 1, rot = -0.1, light = () => 0, over = null } = {}) {
  form(ctx, plank(-300, -300, 2520, 1680), '#070b2c');
  scaled(ctx, x, y, k, (c) => {
    const later = [];
    DRAWERS[house].forEach((row, r) => row.forEach((_, i) => {
      const lit = light(r, i);
      if (lit > 0.01) later.push([r, i, lit]);
      else one(c, house, r, i, 0);
    }));
    later.forEach(([r, i, lit]) => one(c, house, r, i, lit));
    over?.(c);
  }, rot);
}
function one(c, house, r, i, lit) {
  const { x, y, w, h } = drawerSpot(house, r, i);
  const rise = 1 + 0.06 * lit;
  const [dw, dh] = [(w + 40) * rise, (h + 40) * rise];
  if (lit > 0) form(c, plank(x - w / 2 - 30, y - h / 2 - 10, w + 60, h + 84, 30), null, orbIn(x, y + 40, w * 0.62, '#040718', 0.9 * lit));
  if (lit < 1) c.drawImage(tray(house, r, i, true), x - dw / 2, y - dh / 2, dw, dh);
  if (lit > 0) {
    c.save();
    c.globalAlpha *= lit;
    c.drawImage(tray(house, r, i, false), x - dw / 2, y - dh / 2, dw, dh);
    c.restore();
    halo(c, x + w * 0.1, y - h * 0.1, w * 0.62, '#ffb35c', 0.32 * lit, { grain: 0.3 });
  }
}

// ── the other sets that come back, each in its own file ──
export { cat, FLAT, strangeFlat } from './hook-flat.mjs'; //            H.11, 10.22: the stranger's flat, cut open along its length
export { NEVER, neverLine, neverTable, TOPS_OF } from './hook-never.mjs'; // H.12, 6.30, 10.25: “Never.” on the table top with the cup as its full stop
export { applePeel, bandOf } from './hook-peel.mjs'; //                 H.16, 3.x, 10.08: the apple peeled in one band with the timecode on it
export { LESSON, lesson, onScreen, pot } from './hook-lesson.mjs'; //      H.20 to H.22, 9.16, 10.24: the robot in front of the television, the golden bow into his arm
