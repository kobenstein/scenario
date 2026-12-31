// Every place, thing and animal of your home on one sheet, with the call that makes it: node sheets/home.mjs writes docs/home.jpg
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import { canvas, freeze, loadImage, P, personF, type, W, H } from '../../../../bausatz/index.mjs';
import * as home from '../lib/home.mjs';
import { giant } from '../lib/robot.mjs';
import { WHO } from '../lib/look.mjs';

const T = 1.2;
/** who = figures that show where to stand: 'giant', 'you', 'behind' (between back and front) or 'sits' (after front) */
const stand = (ctx, { at }, who, options) => {
  for (const name of who.split(' ')) {
    if (name === 'you') personF(ctx, at.you.x, at.you.y, at.you.h, { t: T, ...WHO.you, r: P.g1, ...options });
    else { const { x, y, h } = name === 'behind' ? at.behind : at.giant; giant(ctx, x, y, h, { t: T, l: 0.4, r: 1, shade: 0.75, ...options }); }
  }
};
const place = (name, options = {}, who = '', { front = '', act = {} } = {}) => ({ name, options, draw: (ctx) => {
  const scene = home[name](options);
  scene.back(ctx, T);
  if (who) stand(ctx, scene, who, act);
  scene.front?.(ctx, T);
  if (front) stand(ctx, scene, front, { sit: 1, ...act });
} });
const back = { act: { back: 1 } };
const thing = (name, options, draw, hint = '') => ({ name, options, hint, draw: (ctx) => { ctx.fillStyle = '#1a2566'; ctx.fillRect(0, 0, W, H); draw(ctx, options); } });
const LOW = 0.62; // height of a strip against the other pictures
const strip = (name, list, draw) => ({ name, options: {}, hint: ' ', wide: true, draw: (ctx, width) => {
  ctx.fillStyle = '#1a2566';
  ctx.fillRect(0, 0, width, H);
  list.forEach((one, i) => { const x = (i + 0.5) * (width / list.length); draw(ctx, one, x); type(ctx, String(one), x, 1035, { size: 100, font: 'sans', align: 'center', color: P.mist }); });
} });

const ROWS = [
  ['Your front door from outside', [place('frontDoor', { number: '2027' }, 'giant'), place('frontDoor', { view: 'middle' }), place('frontDoor', { view: 'door' }), place('frontDoor', { view: 'mat', open: 0.3 }), place('frontDoor', { rung: 1.4, press: 1 }),
    ...[0, 0.12, 0.35, 0.65, 1].map((open) => place('frontDoor', { view: 'middle', open })),
    ...['dawn', 'day', 'night', 'cold'].map((light) => place('frontDoor', { light })), place('frontDoor', { open: 1, glow: 'cyan', light: 'night' }),
    place('frontDoor', { view: 'bell' }), place('frontDoor', { view: 'bell', press: 1, rung: 0.9 }), place('frontDoor', { view: 'bell', light: 'dawn' }), place('frontDoor', { light: 'dawn', open: 1 }), place('frontDoor', { open: 0.65, number: '2027' }, 'giant')]],
  ['The door from above, and one of a hundred', [place('doorAbove', { open: 0 }), place('doorAbove', { open: 0.7 }), place('doorAbove', { open: -0.7 }), place('doorAbove', { view: 'mat' }), place('doorWall', {})]],
  ['Your hall, the door from inside', [place('hall', {}), place('hall', { open: 1, chain: 0 }, 'you', back), place('hall', { view: 'door' }), place('hall', { view: 'door', ray: 1 }), place('hall', { view: 'door', open: 0.3, handle: 1 }),
    ...[1, 0.35, 0].map((chain) => place('hall', { view: 'gap', chain, open: chain ? 0.3 : 0 })), place('hall', { view: 'hooks' }), place('hall', { light: 'dawn' }),
    place('hall', { light: 'day' }), place('hall', { light: 'evening' }), place('hall', { light: 'cold' }), place('hall', { rim: 1 }), place('hall', { open: 1, chain: 0, glow: 'moon' })]],
  ['Your bathroom', [place('bath', {}, 'giant'), place('bath', { curtain: 1 }), place('bath', { light: 'day' }), place('bath', { light: 'evening' }), place('bath', { light: 'cold' }),
    place('bath', { view: 'floor' }, 'giant you', back), place('bath', { view: 'floor', light: 'cold' }), place('bath', { view: 'tub' }), place('bath', { view: 'shelf' }), place('tubAbove', {})]],
  ['Upstairs', [place('corridor', {}), place('corridor', { view: 'near' }), place('corridor', { view: 'near', open: 0.6 }), place('corridor', { light: 'dawn' }), place('stairway', {}),
    place('stairway', { view: 'foot' }), place('stairway', { light: 'night' }), place('stairway', { light: 'dawn' }), place('stairway', { light: 'day' }), place('corridor', { glow: 'moon', open: 0.3 })]],
  ['Your house from outside', [place('homeStreet', {}, 'giant you'), place('homeStreet', { view: 'gate' }), place('homeStreet', { light: 'dawn', window: 0 }), place('homeStreet', { light: 'evening' }), place('homeStreet', { light: 'cold' }),
    place('homeValley', {}), place('homeValley', { light: 'evening' }), place('homeValley', { light: 'dawn', window: 0 }), place('homeValley', { zoom: 2.2, x: -300 }), place('homeStreet', { view: 'gate', light: 'day', window: 0 }),
    place('homeAbove', {}, 'giant you', back), place('homeAbove', { light: 'dawn', window: 0 }), place('homeAbove', { light: 'cold' }), thing('house', { from: 'front', light: 'evening' }, (c, o) => home.house(c, 960, 980, 860, o)), thing('house', { from: 'corner', light: 'dawn', window: 0 }, (c, o) => home.house(c, 1050, 980, 860, o))]],
  ['Your sofa', [place('lounge', {}, 'behind', { front: 'you' }), place('lounge', { lamp: 1 }, '', { front: 'giant you' }), place('lounge', { light: 'night' }), place('lounge', { view: 'back' }, 'giant you', { act: { back: 1, sit: 1, yaw: 180 } }), place('lounge', { view: 'under' }),
    place('kerb', {}), place('lounge', { light: 'dawn' }), place('lounge', { light: 'day' }), thing('sofa', { from: 'front', worn: 1 }, (c, o) => home.sofa(c, 960, 760, 270, o)), thing('sofa', { from: 'back' }, (c, o) => home.sofa(c, 960, 760, 270, o))]],
  ['Things', [thing('bell', { press: 0 }, (c, o) => home.bell(c, 960, 540, 380, o)), thing('bell', { press: 1, glow: 1 }, (c, o) => home.bell(c, 960, 540, 380, o)), thing('peephole', {}, (c, o) => home.peephole(c, 960, 540, 380, o)),
    thing('smallDoor', { open: 0.4 }, (c, o) => home.smallDoor(c, 960, 960, 820, o)), thing('floorLamp', { on: 1 }, (c, o) => home.floorLamp(c, 960, 960, 230, o))]],
  ['The cat', [strip('cat  pose', ['sit', 'sleep', 'above'], (c, pose, x) => home.cat(c, x, 880, pose === 'sit' ? 800 : pose === 'sleep' ? 1100 : 1000, { pose, t: T, r: P.g1 })), strip('cat  pose: leap, u', [0, 0.2, 0.35, 0.5, 0.65, 0.8, 0.9, 1], (c, u, x) => home.cat(c, x, 880, 830, { pose: 'leap', u, r: P.g1 }))]],
  ['The dog', [strip('dog  pose', ['stand', 'sit', 'up', 'skid', 'sleep'], (c, pose, x) => home.dog(c, x, 880, pose === 'up' ? 560 : 800, { pose, t: T, wag: 1, r: P.g1 })), strip('dog  pose: run, ph (1 = one stride = DOG_STRIDE heights)', [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875], (c, ph, x) => home.dog(c, x, 880, 760, { pose: 'run', ph, r: P.g1 }))]],
];

const [ACROSS, GAP, TEXT, TITLE] = [5, 12, 40, 54];
const wide = (W - GAP * (ACROSS + 1)) / ACROSS;
const high = (wide * 9) / 16;
const isWide = (row) => row[1].some((cell) => cell.wide);
const cellHigh = (row) => high * (isWide(row) ? LOW : 1);
const rowHigh = (row) => TITLE + (isWide(row) ? row[1].length : Math.ceil(row[1].length / ACROSS)) * (cellHigh(row) + TEXT + GAP);

/** One row as a picture of its own. The rooms of all rows together do not fit into memory. */
function paintRow(row) {
  const [sheet, ctx] = canvas(W, rowHigh(row));
  ctx.fillStyle = P.ink;
  ctx.fillRect(0, 0, W, sheet.height);
  ctx.imageSmoothingQuality = 'high';
  type(ctx, row[0], GAP, 36, { size: 30, color: P.g2 });
  const wideRow = isWide(row);
  const tall = cellHigh(row);
  const width = wideRow ? W - 2 * GAP : wide;
  const [picture, c] = canvas(Math.round((width * H) / tall), H);
  const steps = [2, 4].map((share) => canvas(Math.round(picture.width / share), H / share)); // smaller in steps, otherwise the grain turns to noise
  row[1].forEach((cell, i) => {
    const [across, down] = wideRow ? [0, i] : [i % ACROSS, Math.floor(i / ACROSS)];
    const [x, top] = [GAP + across * (wide + GAP), TITLE + down * (tall + TEXT + GAP)];
    c.reset();
    cell.draw(c, picture.width);
    let last = freeze(picture);
    if (wideRow) steps.length = 1;
    for (const [smaller, s] of steps) {
      s.reset();
      s.imageSmoothingQuality = 'high';
      s.drawImage(last, 0, 0, smaller.width, smaller.height);
      last = freeze(smaller);
    }
    ctx.drawImage(last, x, top, width, tall);
    sheet.data(); // draws now, so that the picture can be used again
    type(ctx, cell.name, x, top + tall + 17, { size: 16, font: 'sans', weight: 600, color: P.g1 });
    const options = Object.entries(cell.options).map(([name, value]) => `${name}: ${typeof value === 'string' ? `'${value}'` : value}`).join(', ');
    type(ctx, cell.hint || (options ? `{ ${options} }` : 'as it is'), x, top + tall + 34, { size: 14, font: 'sans', color: P.mist });
  });
  return sheet;
}

const [, self, one, target] = process.argv;
if (one !== undefined) fs.writeFileSync(target, await paintRow(ROWS[one]).encode('png'));
else {
  const folder = fs.mkdtempSync(`${os.tmpdir()}/home-`);
  const [sheet, ctx] = canvas(W, ROWS.reduce((sum, row) => sum + rowHigh(row), 0));
  let y = 0;
  for (const [i, row] of ROWS.entries()) {
    execFileSync(process.execPath, [self, String(i), `${folder}/${i}.png`], { stdio: 'inherit' });
    ctx.drawImage(await loadImage(`${folder}/${i}.png`), 0, y);
    y += rowHigh(row);
  }
  fs.writeFileSync(new URL('../docs/home.jpg', import.meta.url), await sheet.encode('jpeg', 66));
  fs.rmSync(folder, { recursive: true });
}
