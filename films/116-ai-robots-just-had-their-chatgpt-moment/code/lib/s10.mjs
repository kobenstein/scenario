// What the pictures of station 10 share: grounds in evening, night and dawn, the violet cloth, and you lying down.
import { even, form, halo, lin, P, personS, ring, s2, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { capsule, card, CAST, handS, matter, oval, part, plank, shadowOn, YOURS } from './signs.mjs';
import { lay, spots, ground } from './s1.mjs';

/** The curtain of 3.07, which becomes the cloth on the table */
export const VELVET = matter('#5d3f9e', '#d9a6d8', '#1d1550', '#ffe0c0');
export const EVENING = [[0, '#0b0a2c'], [0.3, '#231a5c'], [0.6, '#4d3585'], [0.82, '#97608f'], [1, '#f0ab74']];
export const NIGHT = [[0, '#05071f'], [0.35, '#0d1346'], [0.7, '#22307e'], [1, '#5a6fc4']];
export const DAWN = [[0, '#3a3470'], [0.3, '#7a5b98'], [0.6, '#d08f9a'], [0.85, '#ffc48c'], [1, '#fff0c4']];
/** A ground that fills the frame and 100 px more, with round spots of light [x, y, rx, ry, strength, power] */
export const field = (ctx, key, stops, base, ...list) => lay(ctx, ground(`s10 ${key}`, spots(base, ...list), stops));

/** 0..1 from `start` on, `long` seconds, soft at both ends */
export const come = (t, start, long = 0.4) => s2(lin(start, start + long, t));
/** Something falls and lies: 1 = up, 0 = it touches down on `land` */
export const falling = (t, land, long = 0.4) => 1 - lin(land - long, land, t) ** 2;

/** A card that falls onto the table from above the picture: it is whole all the time, and its shadow comes with it. land = when it touches down, size = its width in metres */
export function cardFalls(ctx, T, u, v, t, land, { size, long = 0.3, ...options }) {
  if (t < land - long) return;
  const up = falling(t, land, long);
  const [x, y] = T.spot(u, v);
  const w = size * T.k(u, v);
  shadowOn(ctx, T, [[u - size / 2, v], [u + size / 2, v], [u + size / 2, v + 0.03], [u - size / 2, v + 0.03]], 0.13, '#1c1a48', 0.42 * (1 - up));
  card(ctx, x, y - up * (y + 0.1 * w), w, { lamp: T.lamp, flap: 0.12 * ring(t - land, 3, 8), ...options });
}

/** A hanging lamp with its cone. x, y = the middle of its opening, w = its width, reach = where the light ends, on 0..1 */
export function pendant(ctx, x, y, w, reach, on, { cone = 0.5, spread = 1.5 } = {}) {
  if (on > 0) form(ctx, [[x - w * 0.46, y], [x + w * 0.46, y], [x + w * spread, reach], [x - w * spread, reach]], null, sh(x, y - 20, x, reach, '#ffd9a0', cone * on, 1.2));
  form(ctx, capsule([x, -260], [x, y - w * 0.5], Math.max(2, w * 0.012)), '#0c0c30');
  const shell = even([[x - w * 0.5, y, 1], [x - w * 0.42, y - w * 0.22], [x - w * 0.12, y - w * 0.5, 1], [x + w * 0.12, y - w * 0.5, 1], [x + w * 0.42, y - w * 0.22], [x + w * 0.5, y, 1]], 60, 0.5);
  part(ctx, shell, matter('#3b3480', '#b98ab0', '#151244', '#ffe2b8'), [x - 500, y - 300], { edge: 0.04 });
  part(ctx, oval([x, y], w * 0.5, w * 0.06), matter('#ffcf86', '#fff6d8', '#a8653a', '#ffffff'), [x, y], { wrap: 0.6 });
  if (on > 0) halo(ctx, x, y + w * 0.06, w * 0.9, P.g1, 0.6 * on, { flat: 0.5, grain: 0.3 });
}

// So near the lit side of YOURS.skin fills the whole finger and you would look like somebody else: the same skin, deeper
const NEAR_SKIN = matter('#925e40', '#bd8659', '#553328', '#f0bd88');
const NAIL = matter('#b57f5f', '#e6bd98', '#7d4e3a', '#ffe6c8');
/** Your thumb, giant, from behind, pressed on something. x, y = its tip, r = its half width, angle = where it points (0 = up) */
export function thumb(ctx, x, y, r, angle, lamp, press = 0) {
  scaled(ctx, x, y, r / 100, (c) => {
    const near = [(lamp[0] - x) / (r / 100), (lamp[1] - y) / (r / 100)];
    form(c, even([[-70, 40], [0, -30], [120, 40], [190, 420], [260, 900], [0, 900], [-60, 420]], 80, 0.5), null, (q) => { q.globalAlpha *= 0.4; q.fillStyle = '#070a26'; q.fill(); });
    const wide = 1 + 0.06 * press;
    const outline = even([[-98 * wide, 130], [-84 * wide, 34], [-42, -8], [0, -16], [42, -8], [84 * wide, 34], [98 * wide, 130], [92, 260], [108, 420], [122, 640], [130, 1500, 1], [-150, 1500, 1], [-128, 640], [-104, 420], [-90, 260]], 160, 0.5);
    part(c, outline, NEAR_SKIN, near, { edge: 0.05, wrap: 0.4 });
    part(c, even([[-58, 128], [-60, 60], [-36, 16], [0, 6], [36, 16], [60, 60], [58, 128], [0, 150]], 80, 0.5), NAIL, near, { edge: 0.07, wrap: 0.42 });
    for (const [y0, w] of [[290, 60], [318, 74], [348, 58]]) form(c, even([[-w, y0], [0, y0 + 12], [w, y0], [0, y0 + 7]], 40, 0.5), '#8a5338');
  }, angle);
}

const TROUSERS = matter('#232c72', '#8f8fd0', '#0b1040', '#ffe0b0');
const SOCK = [matter('#efe2cc', '#fffaf0', '#9a8fc0', '#ffffff'), matter('#2f8f7d', '#a6ecc8', '#123a5a', '#eafff2')];
/** One foot in a striped sock, heel at the origin of the leg, sole to the right. x, y = heel, size = px of the foot from heel to toe, wag = how far it leans */
export function socked(ctx, x, y, size, wag, lamp) {
  scaled(ctx, x, y, size / 100, (c) => {
    const near = [(lamp[0] - x) / (size / 100), (lamp[1] - y) / (size / 100)];
    const leg = even([[-190, -4, 1], [-190, -48, 1], [-60, -44], [-24, -46], [-12, -70], [-6, -98], [14, -108], [28, -92], [26, -50], [28, -14], [12, 2], [-20, 2], [-60, -2]], 120, 0.5);
    part(c, leg, SOCK[0], near, { edge: 0.05 });
    form(c, leg, null, (q) => { for (let i = 0; i < 6; i++) form(q, plank(-176 + i * 30, -80, 13, 100), SOCK[1].ground, sh(0, 10, 0, -50, SOCK[1].lit, 0.7)); });
    part(c, even([[-6, -98], [14, -108], [28, -92], [27, -76], [-8, -80]], 40, 0.5), SOCK[1], near, { edge: 0.08 });
    part(c, even([[-22, 2], [-26, -20], [0, -34], [27, -24], [28, -10], [12, 2]], 40, 0.5), SOCK[1], near, { edge: 0.08 });
  }, wag);
}
/** You on your back, head to the left. x, y = your shoulders, h = your height, back = how far you sit up (radians), feet = your two heels. The phone and the arm are drawn by the picture */
export function lying(ctx, x, y, h, { t = 0, feet, back = 0.14, lamp }) {
  const along = -Math.PI / 2 + back;
  const hip = [x - Math.sin(along) * 0.37 * h, y + Math.cos(along) * 0.37 * h];
  for (const [i, [fx, fy]] of feet.entries()) {
    const knee = [(hip[0] + fx) / 2 + 0.01 * h, (hip[1] + fy) / 2 - (0.09 - 0.035 * i) * h];
    part(ctx, capsule(hip, knee, 0.056 * h, 0.042 * h), TROUSERS, lamp, { edge: 0.06 });
    part(ctx, capsule(knee, [fx - 0.05 * h, fy - 0.026 * h], 0.042 * h, 0.032 * h), TROUSERS, lamp, { edge: 0.06 });
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(along);
  ctx.beginPath();
  ctx.rect(-h, -h, 2 * h, 1.4 * h); // the coat ends over the hip, the legs are bent
  ctx.clip();
  personS(ctx, 0, 0.8 * h, h, { ...CAST.you, t, arms: 'none', nod: -0.75, l: 0.15, r: 0.95, front: 0.6 });
  ctx.restore();
}
/** Your hand from the side with the yellow sleeve behind it */
export const yourHand = (ctx, x, y, size, options) => handS(ctx, x, y, size, { who: YOURS, arm: 620, armR: [36, 62], ...options });
export const FULL = plank(-120, -120, W + 240, 1320);
