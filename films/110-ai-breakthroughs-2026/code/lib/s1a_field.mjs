// Row 1.24: the field of files at first light. One line after the other runs out over it, and where one has passed, a folder stands open by the breadth of a finger.
import { clamp, form, glide, H, halo, lin, memo, mix, q4, rgba, s2, stage, trace, W } from '../../../../bausatz/index.mjs';
import { field, folderAt, heaven, placeOf, TOP } from './files.mjs';
import { box, still } from './s1a_parts.mjs';
import { line } from './line.mjs';
import { filmLine } from './s1a_pump.mjs';

/** What stands on the tabs: [column, row, word] */
const NAMES = [[-1, 3, 'ROCKS'], [0, 2, 'WHALES'], [1, 3, 'LUNGS'], [0, 5, 'STONES'], [-1, 5, 'SLEEP'], [1, 5, 'STARS'], [0, 4, 'WATER']];
const MORE = ['LETTERS', 'SEEDS', 'STORMS', 'BIRDS', 'COINS', 'TEETH', 'SOIL', 'SONGS', 'ICE', 'SHIPS', 'MOTHS', 'BONES', 'MAPS', 'BEES', 'RUST', 'SALT', 'SMOKE', 'WOOL', 'GLASS', 'MUD', 'TREES', 'CORAL', 'BREAD'];
const wordAt = (column, row) => NAMES.find(([c, r]) => c === column && r === row)?.[2] ?? MORE[(((row * 7 + column * 5) % 23) + 23) % 23];
/** when = { start, second, almost, everything, end } */
const starts = memo('1a line starts', () => Array.from({ length: 44 }, (_, i) => 3.6 * (1 - 0.9 ** i)));
const linesAt = (t, when) => starts.map((late, i) => { const age = t - when.start - 0.15 - late * 0.8; return age <= 0 ? null : { z: 0.5 + 1.5 * age + 1.25 * age ** 2, i }; }).filter((one) => one && one.z < 70);
export const camera = (t, when) => {
  const [h, d, yh] = glide(t, [[when.start, [1.52, 1.75, 372]], [when.everything + 0.6, [2.02, 1.98, 316]]]);
  return stage({ x: 0.03 * Math.sin(t * 0.6), h, d, yh, f: 1500, cx: 960 });
};
const openAt = (z, t, when) => { // the first line that has passed this row opens it, later ones let it shiver
  const first = linesAt(t, when)[0];
  return first ? s2(lin(0, 0.9, first.z - z)) : 0;
};
export function manyLines(ctx, t, when, { stones = 0, without = false } = {}) {
  const S = camera(t, when);
  heaven(ctx, S.yh, 'dawn', 700);
  halo(ctx, 700, S.yh, 760, '#ffdca0', 0.55, { flat: 0.45 });
  const lines = linesAt(t, when);
  field(ctx, S, t, {
    mood: 'dawn', lamp: 700, shade: 0.55, reach: 60,
    lines: lines.filter((_, i) => i < 8 || i % 2 === 0).map(({ z, i }) => ({ z, w: 4, on: 0.8, alive: i % 3 ? 0.4 : 1 })),
    each: (column, row) => {
      const text = wordAt(column, row);
      if (row > 16) return { text };
      const open = openAt(row * 0.42, t, when);
      if (without && column === 0 && row === 5) return { text, open: 0 };
      const main = (row * 3 + column) % 2 === 0 || NAMES.some(([c, r]) => c === column && r === row);
      return { text, open: main ? 0.085 * open * (1 + 0.12 * Math.sin(t * 6 + row + column * 2)) : 0, gold: main ? 0.75 * open : 0 };
    },
  });
  if (stones > 0) folderAt(ctx, S, 0, 5, { mood: 'dawn', text: 'STONES', open: mix(0.085, 0.95, stones), gold: 0.8 });
  // far out they are so many that they are only a shimmer
  const crowdOf = s2(lin(when.second, when.everything + 0.3, t));
  for (let i = 0; i < 26; i++) {
    const u = ((i * 0.618 + t * 0.12) % 1) ** 2;
    const y = S.yh + 6 + 120 * u;
    form(ctx, box(700 + ((i * 337) % 900) - 700, y, 260 + ((i * 91) % 420), 1.2 + 2 * u), rgba('#8fe9ff', 0.55 * crowdOf * (1 - u * 0.5)));
  }
}
/** Middle of the open folder STONES on the screen and px per metre there */
export const stonesAt = (t, when) => { const S = camera(t, when); const { x, y, z } = placeOf(0, 5); return { p: S.pt(x, y + 0.34, z), k: S.k(z), top: S.pt(x, y + TOP, z) }; };

/** 1.23 ⇒ 1.24: the film of light leaves the cylinder as a line. It widens across the whole picture and runs up over it, and behind it lies the field in first light */
export function filmToField(ctx, u, { before, after, t }) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const [[x0, y0], [x1]] = filmLine(t);
  const wide = q4(lin(0, 0.42, u));
  const up = s2(lin(0.3, 0.97, u));
  const y = mix(y0, -40, up);
  before(ctx);
  if (up > 0 || wide >= 1) {
    const picture = still(0, after);
    ctx.save();
    ctx.beginPath();
    const low = mix(y0, H + 60, s2(lin(0.3, 0.62, u)));
    trace(ctx, [[-60, y], [W + 60, y], [W + 60, low], [-60, low]]);
    ctx.clip();
    const drop = 130 * (1 - q4(lin(0.3, 1, u)));
    ctx.drawImage(picture, 0, drop);
    if (drop > 1) ctx.drawImage(picture, 0, 0, picture.width, 4, 0, 0, W, drop + 2);
    ctx.restore();
  }
  halo(ctx, 960, y, 700, '#8fe9ff', 0.4 * clamp(wide) * (1 - up), { flat: 0.12 });
  line(ctx, [[mix(x0, -60, wide), y], [mix(x1, W + 60, wide), y]], { t, w: 5 });
}
