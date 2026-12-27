// The shared things of the film, each big and small, below it the call that makes it.
//   node sheets/dinge.mjs          (from code/, with DISABLE_SYSTEM_FONTS_LOAD=1) writes docs/dinge.jpg
import fs from 'node:fs';
import path from 'node:path';
import { canvas, H, personF, stage, type, W } from '../../../../bausatz/index.mjs';
import { behindCouch, clipboard, doctor, fromCouch, page } from '../lib/clinic.mjs';
import { crumbs, lump, lumpFoot, windings } from '../lib/coal.mjs';
import { field, folder, heaven, TOP } from '../lib/files.mjs';
import { crowd, FOUR, GOLD, WHO } from '../lib/look.mjs';
import { bow, line } from '../lib/line.mjs';
import { cheer, joy, lot, parking, walker } from '../lib/parking.mjs';
import { path as slabs, slab, stone } from '../lib/path.mjs';
import { scan, sheet } from '../lib/scan.mjs';
import { star, starPts } from '../lib/star.mjs';

const fill = (c, colour) => {
  c.fillStyle = colour;
  c.fillRect(0, 0, W, H);
};
const NIGHT = '#0a1040';
const people = (list, size, y) => (c) => {
  fill(c, '#5d6695');
  list.forEach(([name, who], i) => {
    const [x, foot] = [((i % 8) + 0.5) * (W / 8), y + Math.floor(i / 8) * (size + 78)];
    personF(c, x, foot, size, { ...who, t: 1 });
    type(c, name, x, foot + 38, { size: 27, font: 'sans', weight: 600, align: 'center', color: '#f4f0e4' });
  });
};
const cast = Object.entries(WHO);
const land = stage({ h: 2.6, d: 5.2, yh: 300, f: 1400 });
const roads = stage({ h: 2.3, d: 4.6, yh: 330, f: 1500 });
const oval = (round, share) => [960 + 700 * share * Math.cos(round * 2 * Math.PI), 540 + 430 * share * Math.sin(round * 2 * Math.PI)];

/** [title, file, big picture, small pictures, calls]. Every picture is painted as 1920 × 1080 */
const THINGS = [
  ['The scan', 'scan.mjs', (c) => {
    fill(c, NIGHT);
    scan(c, 960, 500, 1240, { glow: 0.4, label: 1 });
  }, [(c) => {
    fill(c, NIGHT);
    scan(c, 960, 540, 1300, { gold: 1 });
  }, (c) => {
    fill(c, NIGHT);
    scan(c, 960, 540, 1300, { yours: true });
  }, (c) => {
    fill(c, NIGHT);
    sheet(c, 520, 540, 680, {});
    sheet(c, 1400, 540, 680, { back: true });
  }], ['scan(ctx, x, y, w, { glow: .4, label: 1 })   from 26 px to 2600 px and above', 'small: { gold: 1 } only from 4.27 on · { yours: true } your own · sheet(ctx, x, y, w, { back: true })']],

  ['The files', 'files.mjs', (c) => {
    heaven(c, land.yh);
    field(c, land, 0, { each: (column, row) => (column === 1 && row === 3 ? { gold: 1, beam: 1, open: 0.2 } : null), lines: [{ z: 8 }] });
  }, [(c) => {
    fill(c, NIGHT);
    folder(c, 960, 930, 900, { text: 'YOU', tab: '#f0b02c' });
  }, (c) => {
    fill(c, '#04061f');
    folder(c, 960, 860, 800, { gold: 1, beam: 0.7, open: 0.7 });
  }, (c) => {
    heaven(c, land.yh, 'day');
    field(c, land, 0, { mood: 'day' });
  }], ['heaven(ctx, S.yh); field(ctx, S, t, { each: (column, row) => ({ gold: 1, beam: 1, open: .2 }), lines: [{ z: 8 }] })', 'small: folder(ctx, x, y, w, { text: \'YOU\', tab: \'#f0b02c\' }) · { gold: 1, beam: .7, open: .7 } · field with { mood: \'day\' }']],

  ['The line', 'line.mjs', (c) => {
    fill(c, NIGHT);
    line(c, [[160, 260], [1760, 260]], { t: 1 });
    line(c, bow([160, 380], [1760, 380], 170), { t: 1 });
    line(c, starPts(960, 850, 190).map(({ x, y }) => [x, y]).slice(0, 22), { t: 1, from: 0, to: 0.8 });
  }, [(c) => {
    fill(c, NIGHT);
    line(c, [[60, 540], [1860, 540]], { t: 1, w: 16 });
  }], ['line(ctx, [[x, y], [x, y]], { t, w: 4 }) · line(ctx, bow(a, b, 170), { t }) · line(ctx, points, { t, from: 0, to: write })', 'its light on things below: lit(ctx, a, b, { reach: 240, behind: 1 }), drawn first']],

  ['The star', 'star.mjs', (c) => {
    fill(c, NIGHT);
    star(c, 960, 590, 480, { t: 1, gap: [180, 136] });
    scan(c, 960, 590, 340);
  }, [(c) => {
    fill(c, NIGHT);
    star(c, 960, 600, 520, { t: 1, middle: 1 });
  }], ['star(ctx, x, y, r, { t, gap: [halfWide, halfHigh], run: u })   29 lights, the middle stays empty', 'small: { middle: 1 }, only from S.09 on · starPts(x, y, r) = { x, y, size } of the 29']],

  ['The clinic', 'clinic.mjs', (c) => {
    behindCouch(c, 1);
    doctor(c, 330, 1478, 1360, { t: 1, arms: 'carry', load: clipboard, loadW: 236, sheet: { settle: 1 } });
  }, [(c) => fromCouch(c, 1, {}), (c) => {
    fill(c, '#4c4a50');
    page(c, 960, 540, 760, { t: 1, settle: 0 });
  }, (c) => {
    fill(c, '#4c4a50');
    doctor(c, 960, 1800, 1700, { t: 1, sheet: null });
  }], ['behindCouch(ctx, t, { on: 1, crinkle: 1 }); doctor(ctx, x, y, h, { t, sheet: { settle: 1 }, arms: \'carry\', load: clipboard, loadW: 236 })', 'small: fromCouch(ctx, t, {}) · page(ctx, x, y, w, { t, settle: 0 }) · doctor with { sheet: null }']],

  ['The parking lot', 'parking.mjs', (c) => parking(c, 1.4, { at: [900, 668], leaps: [1.1] }), [(c) => {
    lot(c, 'O');
  }, (c) => {
    fill(c, '#a5707c');
    walker(c, 960, 560, 560, { t: 1, calling: 1 });
  }, (c) => {
    fill(c, '#c98a80');
    cheer(c, [960, 960], 760, { ...joy(1.4, [1.1]), t: 1.4, gap: 1 });
  }], ['parking(ctx, t, { who: WHO.you, at: [x, y], leaps: [seconds], high: 1, gap: 0 })', 'small: lot(ctx, \'O\') without its O · walker(ctx, x, y, size, { t, calling: 1 }) · cheer(ctx, foot, long, { ...joy(t, leaps), t, gap: 1 })']],

  ['The path', 'path.mjs', (c) => {
    fill(c, '#1c2a77');
    slabs(c, roads, { lit: (n) => (n === 27 ? 1 : 0) });
  }, [(c) => {
    fill(c, '#1c2a77');
    slab(c, stage({ h: 2.2, d: 2.6, yh: -140, f: 1500 }), 0, 0, 30, { crack: 1 });
  }, (c) => {
    fill(c, '#1c2a77');
    stone(c, '30', 960, 940, 820, { crack: 1 });
  }], ['path(ctx, S, { lit: (number) => 0..1, crack, open, up: false })   30 in front, 1 at the far end', 'small: slab(ctx, S, x, z, 30, { crack: 1 }) · stone(ctx, \'30\', x, y, h, { crack: 1 })']],

  ['The burned book', 'coal.mjs', (c) => {
    fill(c, '#191430');
    crumbs(c, 960, 800, 700, { count: 40 });
    lump(c, 960, 800 - lumpFoot(1400, { roll: 0.5 }), 1400, { roll: 0.5 });
  }, [(c) => {
    fill(c, '#191430');
    lump(c, 960, 540, 1100, { open: 1, letters: 1 });
  }, (c) => {
    fill(c, '#191430');
    windings(c, oval, { turns: 9, width: 14, letters: 1, letterSize: 26 });
  }], ['lump(ctx, x, y, w, { roll: .5, light: -2.5, colour, power: .85 })   on the ground: y = ground - lumpFoot(w, { roll })', 'small: { open: 1, letters: 1 } · windings(ctx, (round, share) => [x, y], { turns: 9, width: 14, letters: 1 })']],

  ['People 1', 'look.mjs', people(cast.slice(0, 16), 400, 455), [], ['personF(ctx, x, y, h, { ...WHO.name, t })   feet at (x, y). Nobody but you wears yellow, nobody wears orange', 'hands up close: hand(ctx, x, y, size, { look: WHO.name.look })']],
  ['People 2', 'look.mjs', people([...cast.slice(16), ...FOUR.map((who, i) => [`FOUR[${i}]`, who]), ...Array.from({ length: 16 }, (_, i) => [`crowd(${i})`, crowd(i)])].slice(0, 32), 190, 215), [], ['{ ...WHO.name, t } · the four with a scan of their own: FOUR[0] to FOUR[3], their gown GOWN', 'everybody else: { ...crowd(i), t }, always the same person for the same number']],
];

const CELL = { w: 1200, h: 660, left: 30, top: 62, big: 836 };
const SMALL = { x: 860, w: 280 };
const rows = Math.ceil(THINGS.length / 2);
const [img, ctx] = canvas(2 * CELL.w, rows * CELL.h + 20);
ctx.fillStyle = '#12131c';
ctx.fillRect(0, 0, img.width, img.height);
/** One picture of 1920 × 1080, w px wide on the sheet */
function put(draw, x, y, w) {
  const [picture, c] = canvas(W, H);
  draw(c);
  ctx.drawImage(picture, x, y, w, (w * H) / W);
}
THINGS.forEach(([title, file, big, small, calls], i) => {
  const [x, y] = [(i % 2) * CELL.w + CELL.left, Math.floor(i / 2) * CELL.h];
  const style = { font: 'sans', weight: 600 };
  type(ctx, title, x, y + 46, { ...style, size: 32, color: GOLD.light });
  type(ctx, `lib/${file}`, x + 1140, y + 46, { ...style, size: 22, align: 'right', color: '#97a0c4' });
  const alone = !small.length;
  put(big, x, y + CELL.top, alone ? 940 : CELL.big);
  small.forEach((draw, k) => put(draw, x + SMALL.x, y + CELL.top + k * 164, SMALL.w));
  calls.forEach((text, k) => type(ctx, text, x, y + CELL.top + (alone ? 556 : 502) + k * 30, { ...style, weight: 500, size: 19, color: '#dfe3f2' }));
});
const out = path.join(import.meta.dirname, '../docs/dinge.jpg');
fs.writeFileSync(out, img.toBuffer('image/jpeg', 80));
console.log(`${out}: ${img.width} × ${img.height}, ${Math.round(fs.statSync(out).size / 1024)} KB`);
