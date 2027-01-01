// Close up: the giant seen from the floor, his helmet, his back. For feet, chest or hands that fill the picture take giant() itself, very large, with `only` and a low `eye`.
import { form, halo, lin, memo, mix, mixHex, orb, P, plate, rgba, s2, sh, type, W, H, xo } from '../../../../bausatz/index.mjs';
import { giant, giantAt } from './robot_giant.mjs';
import { tones } from './robot_skin.mjs';

const BELOW = { eye: 40, far: 1000, pitch: 0.5 };
/**
 * He from the floor, looking up at him: his feet are out of the picture, his arm goes up into the light.
 * (x, y) = the middle of his belt, h = how high belt to crown are in the picture. options as in giant(), other eye, far (smaller = steeper) and pitch as you like.
 * Returns giantAt() of the same view: the raised hand, his shoulder, his eyes.
 */
export function giantBelow(ctx, x, y, h, options = {}) {
  const lens = { ...BELOW, ...options };
  const plain = giantAt(0, 0, 1000, { yaw: options.yaw, eye: lens.eye, far: lens.far, pitch: lens.pitch });
  const size = h / (plain.waist[1] - (plain.head.y - plain.head.r));
  const place = [x - plain.waist[0] * size, y - plain.waist[1] * size, 1000 * size];
  giant(ctx, ...place, lens);
  return giantAt(...place, lens);
}

/**
 * His helmet as large as you like: (x, y) = its middle, w = its width without the ears.
 * yaw, turn, nod, tilt, eyes, think, l, r, shade, light, t as in giant() · reflect(ctx, { w, h }) draws what is mirrored in the glass: origin in its middle, only the glass shows it
 */
export function giantHead(ctx, x, y, w, options = {}) {
  const size = w / 208;
  const { head } = giantAt(0, 0, 1000 * size, { far: 1500, eye: 905, ...options });
  giant(ctx, x - head.x, y - head.y, 1000 * size, { far: 1500, eye: 905, ...options, only: ['head'] });
}

const SHEET = [[0, '#1c2258'], [0.28, '#363b7c'], [0.5, '#5b60a0'], [0.7, '#8e93c4'], [0.88, '#c4c6e6'], [1, '#e6e6f8']];
const VENT = { x: 250, y: 92, wide: 1420, high: 34, step: 62, rows: 7 };
const PLATE = { x: 250, y: 596, wide: 1420, high: 372 };
const SCREWS = [[-660, -138], [660, -138], [-660, 138], [660, 138]].map(([dx, dy]) => [PLATE.x + PLATE.wide / 2 + dx, PLATE.y + PLATE.high / 2 + dy]);
/** Where the last screw of the type plate sits, a camera can go on from there */
export const LAST_SCREW = { x: SCREWS[3][0], y: SCREWS[3][1], r: 27 };

/**
 * His back fills the whole picture: sheet metal in raking light, air vents, a type plate.
 * vents 0..1 = how far the slats are open (0 = closed, one smooth sheet) · screw 0..1 = the last screw turns and pulls tight · text = what the plate says · sweep −1..1 = where the raking light stands ·
 * more = px of sheet metal that go on beyond every edge of the picture, for a camera that stands further back
 */
export function giantBack(ctx, { vents = 1, screw = 1, text = 'MACHINE', sweep = 0, more = 0 } = {}) {
  const tone = tones({ l: 1, r: 0.3, shade: 0.55 });
  const light = (x, y) => 0.86 - 0.62 * (Math.max(0, x) / W) ** 1.15 - 0.16 * (y / H) + 0.05 * Math.sin(x / 300);
  const metal = memo(more ? `giant back ${more}` : 'giant back', () => plate(W + 2 * more, H + 2 * more, (x, y) => light(x - more, y - more), SHEET, { grain: 0.3, seed: 8 }));
  ctx.drawImage(metal, -more, -more);
  halo(ctx, mix(-200, 1500, (sweep + 1) / 2), 120, 900, tone.light, 0.28, { flat: 0.8 });
  // seams of the sheets, with a fold of light beside them
  for (const [x, y, w, h] of [[116, -more, 5, H + 2 * more], [W - 121, -more, 5, H + 2 * more], [116, 548, W - 232, 5]]) {
    form(ctx, (c) => c.rect(x, y, w, h), rgba(tone.joint, 0.85));
    form(ctx, (c) => c.rect(x + (h > w ? w : 0), y + (h > w ? 0 : h), h > w ? 3 : w, h > w ? h : 3), rgba(tone.light, 0.5));
  }
  for (const x of [66, W - 66]) for (let y = 80 - 184 * Math.ceil(more / 184); y < H + more; y += 184) rivet(ctx, x, y, tone);
  for (let i = 0; i < VENT.rows; i++) slat(ctx, VENT.y + i * VENT.step, vents, tone);
  typePlate(ctx, text, tone);
  SCREWS.forEach((spot, i) => screwHead(ctx, ...spot, i < 3 ? 1 : screw, 0.5 + 1.9 * i, tone));
}

function rivet(ctx, x, y, tone) {
  halo(ctx, x + 5, y + 6, 21, tone.joint, 0.7, { op: 'source-over', grain: 0.4 });
  form(ctx, (c) => c.arc(x, y, 13, 0, 7), tone.base, orb(x - 5, y - 6, 13, tone.light, 1), sh(x + 13, y + 12, x - 2, y - 2, tone.dark, 0.9));
}

/** One vent: the slit is dark, its slat stands out below it and throws a shadow */
function slat(ctx, y, open, tone) {
  const { x, wide, high } = VENT;
  const gap = high * open;
  if (gap < 0.5) return;
  const bar = (top, tall, round = tall / 2) => (c) => c.roundRect(x, top, wide, tall, Math.min(round, tall / 2));
  form(ctx, bar(y, gap + 3), tone.shell.visor, sh(0, y + gap, 0, y + gap * 0.3, tone.joint, 0.7));
  form(ctx, bar(y + gap - 4, 13), tone.base, sh(x, 0, x + wide * 0.55, 0, tone.light, 0.95), sh(x + wide, 0, x + wide * 0.5, 0, tone.dark, 0.9), sh(0, y + gap + 9, 0, y + gap, tone.dark, 0.5));
  form(ctx, bar(y + gap + 9, 12 * open), rgba(tone.joint, 0.4));
}

function typePlate(ctx, text, tone) {
  const { x, y, wide, high } = PLATE;
  const board = (grow, radius) => (c) => c.roundRect(x - grow, y - grow, wide + 2 * grow, high + 2 * grow, radius);
  form(ctx, (c) => c.roundRect(x + 10, y + 16, wide, high, 24), rgba(tone.joint, 0.75));
  form(ctx, board(0, 22), '#2b3a8c', sh(x, y, x + wide * 0.7, y + high * 0.5, '#5674d6', 0.9), sh(x + wide, y + high, x + wide * 0.45, y, P.night, 0.85));
  ctx.save();
  ctx.lineWidth = 5;
  ctx.strokeStyle = rgba(P.cream, 0.85);
  ctx.beginPath();
  board(-22, 12)(ctx);
  ctx.stroke();
  ctx.restore();
  const middle = x + wide / 2;
  const style = { size: 268, font: 'serif', sp: 16, align: 'center' };
  type(ctx, text, middle + 3, y + high / 2 + 96, { ...style, color: P.night, a: 0.7 });
  type(ctx, text, middle - 3, y + high / 2 + 88, { ...style, color: P.cream });
}

/** in 0..1: on its last turn it comes home, then it sits tight */
function screwHead(ctx, x, y, share, rest, tone) {
  const angle = rest - 2.6 * Math.PI * (1 - xo(share));
  const out = 1 + 0.32 * (1 - s2(lin(0, 0.9, share))); // still a little proud of the plate, so it is nearer to us
  const radius = 27 * out;
  halo(ctx, x + 6 * out, y + 9 * out, 44 * out, P.ink, 0.8, { op: 'source-over', grain: 0.3 });
  form(ctx, (c) => c.arc(x, y, radius, 0, 7), tone.base, orb(x - 10, y - 12, radius * 1.05, tone.light, 1), sh(x + radius, y + radius, x - 4, y - 4, tone.dark, 0.95));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  form(ctx, (c) => c.roundRect(-radius * 0.8, -4.4, radius * 1.6, 8.8, 2), tone.joint);
  form(ctx, (c) => c.rect(-radius * 0.78, 4.4, radius * 1.56, 1.8), rgba(tone.light, 0.75));
  ctx.restore();
}
