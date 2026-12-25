// What the pictures of the archive share, rows H.05 to H.09: one world, one camera, the people in it and the sheet of film.
//   eye(VIEW.tabs), ride(t, [[second, VIEW.x], …])     the camera and its one unbroken way
//   person(ctx, S, 'you', { x, z, dark, tint, … })     somebody between the rows, in clothes for the night
//   turned(ctx, filmBack(), x, y, [w, h], angle)       the sheet turned about its upright middle · cornersOf(x, y, w, angle) its corners
import { art, canvas, clamp, glide, memo, mixHex, personF, stage } from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { SHEET, sheet } from './scan.mjs';

// ── the camera ──
export const F = 1400;
export const VIEW = {
  folder: { x: 0.3, h: 1.45, d: 2.6, yh: 250 }, // one folder and you
  land: { x: 0.3, h: 2.6, d: 5.2, yh: 300 }, // rows up to the horizon
  tabs: { x: 0.3, h: 1.12, d: 1.9, yh: 330 }, // down between the rows
  window: { x: 0.95, h: 1.45, d: 0.6, yh: 461 }, // where the scan hangs: two people look into it
  over: { x: 0.95, h: 3, d: 4.8, yh: 268 }, // back and up, the field behind you
  far: { x: 1.12, h: 3.3, d: 5.4, yh: 250 }, // and a little further while the lights go on
  past: { x: 2.5, h: 2.3, d: 0.6, yh: 80 }, // over your heads
  book: { x: 3.24, h: 0.5, d: -1.7, yh: -60 }, // on the ground before the golden folder
};
export const eye = ({ x, h, d, yh }, shake = 0) => stage({ x, h, d, yh: yh + shake, f: F });
/** One unbroken ride through views: [[second, view], …]. depth = metres behind row 0 of the thing it heads for */
export const ride = (t, keys, depth = 0) => {
  const [x, h, far, yh] = glide(t, keys.map(([time, view]) => [time, [view.x, view.h, Math.log(view.d + depth), view.yh]]));
  return { x, h, d: Math.exp(far) - depth, yh };
};

// ── people ──
export const YOU = { x: 1.1, z: 1.05, h: 1.72 };
/** The same clothes at night. dark 0..1 · tint = colour of the light that falls on them */
export const dressed = (who, dark, tint = '') => {
  const step = Math.round(clamp(dark) * 14);
  return memo(`archive look ${who} ${step} ${tint}`, () => {
    const { look, hair } = WHO[who];
    const night = (colour, share = 0.9) => mixHex(colour, '#141d5c', (share * step) / 14);
    const cloth = ([base, light, deep]) => [night(base), tint || night(light, 0.6), night(deep)];
    return { look: { ...look, coat: cloth(look.coat), skin: cloth(look.skin), legs: cloth(look.legs), shoe: night(look.shoe), hair: night(look.hair, 0.4) }, hair };
  });
};
const LARGE = 1560;
/**
 * Somebody in the archive, seen from the front. tilt = radians the whole person leans to the side, from the hip · worn(ctx, foot y, tall) = what else hangs on them
 * still = a name for this pose: as long as they are large, they are a picture that only moves and leans. All other options as for personF()
 */
export function person(ctx, S, who, { x, z, h = YOU.h, dark = 0.4, tint, tilt = 0, worn, still, t = 0, ...pose }) {
  const [px, py] = S.pt(x, 0, z);
  const tall = h * S.k(z);
  const figure = (c, y, size, moment) => {
    personF(c, 0, y, size, { ...dressed(who, dark, tint), ...pose, t: moment });
    worn?.(c, y, size);
  };
  ctx.save();
  ctx.translate(px, py - 0.46 * tall);
  ctx.rotate(tilt);
  if (still && tall > 0.45 * LARGE) {
    const [wide, high] = [0.7 * LARGE, 1.06 * LARGE];
    const picture = art(`archive ${who} ${still}`, wide, high, (c) => {
      c.translate(wide / 2, 0);
      figure(c, 1.04 * LARGE, LARGE, 0);
    });
    const k = tall / LARGE;
    ctx.drawImage(picture, (-wide / 2) * k, -0.58 * tall, wide * k, high * k);
  } else figure(ctx, 0.46 * tall, tall, t);
  ctx.restore();
}

// ── light ──
/** A second picture over the first, a = how much of it */
export const over = (ctx, a, draw) => {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= Math.min(1, a);
  draw(ctx);
  ctx.restore();
};
/** Paints `draw` only where a light reaches, inside a box of the screen. light = sh(…), full where the lamp is */
export function reached(ctx, [x, y, w, h], light, draw) {
  const [[mask, m], [picture, p]] = memo(`archive light mask ${w} ${h}`, () => [canvas(w, h), canvas(w, h)]);
  for (const c of [m, p]) {
    c.reset();
    c.translate(-x, -y);
  }
  light(m);
  draw(p);
  m.resetTransform(); // the library cuts source-in at the wrong place as long as the canvas is moved
  m.globalCompositeOperation = 'source-in';
  m.drawImage(picture, 0, 0);
  ctx.drawImage(mask, x, y);
}

// ── the sheet of film ──
export const INSIDE = { up: 0.354, wide: 0.66 }; // metres: the middle of the sheet in the closed folder, the width of its oval
export const OUT = 1.16; // metres: its middle when the line has pulled it out
export const TILT = 0.6; // radians it has turned towards you then
/** Both sides of it as pictures. FILM = their size in widths of the oval */
export const FILM = [960 / 760, 1];
export const filmBack = () => art('film from behind', 960, 760, (c) => sheet(c, 480, 380, 760, { back: true, through: 0.24 }));
export const filmFront = () => art('film from the front', 960, 760, (c) => sheet(c, 480, 380, 760));

/** A flat thing turned about its upright middle, 0 = we look straight at it. Its right edge comes towards us first. Returns at(share across −.5 … .5) → [x on screen, height there] */
export const swung = (x, [wide, high], angle) => (u) => {
  const near = 2600 / (2600 - u * wide * Math.sin(angle));
  return [x + u * wide * Math.cos(angle) * near, high * near];
};
/** A picture turned like that */
export function turned(ctx, picture, x, y, size, angle) {
  const at = swung(x, size, angle);
  const count = Math.max(1, Math.ceil(Math.abs(size[0] * Math.cos(angle)) / 3));
  for (let i = 0; i < count; i++) {
    const [a, b] = [i / count - 0.5, (i + 1) / count - 0.5];
    const [[left], [right], [, tall]] = [at(a), at(b), at((a + b) / 2)];
    ctx.drawImage(picture, (i / count) * picture.width, 0, picture.width / count, picture.height, left, y - tall / 2, right - left + 0.6, tall);
  }
}
const quad = (x, y, size, angle) => {
  const at = swung(x, size, angle);
  const [[left, tallLeft], [right, tallRight]] = [at(-0.5), at(0.5)];
  return [[left, y - tallLeft / 2], [right, y - tallRight / 2], [right, y + tallRight / 2], [left, y + tallLeft / 2]];
};
/** Corners of the turned sheet, w = width of its oval: top left, top right, bottom right, bottom left */
export const cornersOf = (x, y, w, angle) => quad(x, y, [SHEET[0] * w, SHEET[1] * w], angle);
