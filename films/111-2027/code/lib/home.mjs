// Your home: the bed from exactly above, and the small house from outside.
import { art, blob, circlePts, clamp, form, H, halo, limb, LOOK, mixHex, P, plate, prng, rgba, scaled, sh, soft, W } from '../../../../bausatz/index.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { hoop } from './ring.mjs';

/** The circle of light of the bedside lamp in the picture of the bed */
export const POOL = { x: 978, y: 486, r: 452 };
const LAMP = { x: 1158, y: 138 };

// Two versions of the same room: in the light of the lamp, and in the moonlight
const WARM = {
  floor: ['#6d3a16', '#b8722f', '#e6a24d', '#f6cb7c'],
  gap: '#43210c',
  wood: ['#9a5522', '#e9a653', '#542a0f'],
  sheet: ['#f4e2bd', '#fffaf0', '#c08a4d'],
  blanket: ['#eca426', '#ffe89c', '#9a5215'],
  rug: ['#8c5a8e', '#d9a6b8', '#4c2b58'],
  slipper: ['#3a3f86', '#d9b8c8', '#1a1b46'],
  shade: ['#ffeebc', '#ffffff', '#f3bf60'],
  look: LOOK.yellow,
  shadow: '#4a230d',
};
const NIGHT = {
  floor: ['#070b26', '#0a1236', '#101c50', '#1b2f74'],
  gap: '#050820',
  wood: ['#0f1842', '#3d55a6', '#080c28'],
  sheet: ['#3f54a4', '#9db4ee', '#1c2868'],
  blanket: ['#263580', '#6f8ad8', '#0f1748'],
  rug: ['#131c50', '#3a4c9a', '#0a0f30'],
  slipper: ['#0e1540', '#33458f', '#070a22'],
  shade: ['#33458f', '#8ba2e4', '#17215a'],
  look: { ...LOOK.yellow, skin: ['#3c4a8c', '#a9bdf4', '#1d2760'], hair: '#080c2a', coat: ['#263580', '#6f8ad8', '#0f1748'] },
  shadow: '#04071d',
};

/** One room, seen from the ceiling. The bed stands with its head at the upper edge. */
function room(c, k, warm) {
  // ── floor: boards that run from left to right, a light on them ──
  const value = warm
    ? (x, y) => clamp(1.02 - 0.62 * (Math.hypot(x - LAMP.x, y - LAMP.y - 60) / 900))
    : (x, y) => 0.42 - 0.3 * clamp(Math.hypot(x - 420, y - 640) / 900);
  c.drawImage(plate(W, H, value, k.floor.map((hex, i) => [i / 3, hex]), { grain: 0.32, seed: warm ? 4 : 5 }), 0, 0);
  const random = prng(12);
  const board = 92;
  for (let y = -20, row = 0; y < H + board; y += board, row++) {
    c.fillStyle = rgba(k.gap, warm ? 0.8 : 0.95);
    c.fillRect(0, y, W, 5);
    c.fillStyle = rgba(k.floor[3], warm ? 0.24 : 0.1);
    c.fillRect(0, y + 5, W, 3);
    for (let x = -300 * random(); x < W; x += 520 + 420 * random()) {
      c.fillStyle = rgba(k.gap, warm ? 0.7 : 0.9);
      c.fillRect(x, y, 5, board);
    }
    for (let i = 0; i < 5; i++) { // grain of the wood
      const [x, wide] = [random() * W, 160 + 300 * random()];
      form(c, limb([[x, y + 20 + 56 * random()], [x + wide / 2, y + 22 + 56 * random()], [x + wide, y + 20 + 56 * random()]], [0.5, 2.6, 0.5]), rgba(k.gap, warm ? 0.26 : 0.4));
    }
  }
  if (!warm) { // the moon throws the window on the floor
    c.save();
    c.transform(1, 0.13, -0.42, 1, 470, 250);
    for (const [col, row] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      form(c, (q) => q.rect(-190 + col * 178, row * 262, 164, 246), rgba('#5f86e6', 0.26), sh(-190 + col * 178, 520, -60 + col * 178, 0, '#8fb0ff', 0.2));
    }
    c.restore();
  }
  // ── rug under the bed, slippers beside it ──
  const cast = (path, dx, dy, strength) => {
    c.save();
    c.translate(dx, dy);
    form(c, path, rgba(k.shadow, strength));
    c.restore();
  };
  const rug = (q) => q.roundRect(512, 560, 940, 430, 24);
  cast(rug, -12, 14, 0.5);
  form(c, rug, k.rug[0], sh(1452, 600, 700, 900, k.rug[1], 0.55), sh(500, 700, 860, 760, k.rug[2], 0.7));
  form(c, (q) => { q.rect(548, 590, 868, 10); q.rect(548, 950, 868, 10); }, rgba(k.rug[1], 0.7));
  for (const [x, y, turn] of [[1530, 742, 0.1], [1602, 762, 0.32]]) {
    scaled(c, x, y, 0.94, (q) => {
      form(q, (p) => blob(p, [[-27, 60], [-32, -10], [-22, -62], [0, -74], [22, -62], [32, -10], [27, 60], [0, 72]]), k.slipper[2]);
      form(q, (p) => blob(p, [[-28, -4], [-24, -58], [0, -74], [24, -58], [28, -4], [0, -20]]), k.slipper[0], sh(34, -60, -10, -30, k.slipper[1], 0.8));
    }, turn);
  }
  // ── bed ──
  const [left, right, top, foot] = [702, 1254, 44, 952];
  cast((q) => q.roundRect(left - 8, top, right - left + 16, foot - top, 26), -34, 26, 0.62);
  form(c, (q) => q.roundRect(left - 14, top - 30, right - left + 28, foot - top + 44, 18), k.wood[0], sh(right + 14, 60, left + 200, 400, k.wood[1], 0.5), sh(left - 14, foot, left + 260, 300, k.wood[2], 0.7));
  form(c, (q) => q.roundRect(left, top + 8, right - left, foot - top - 6, 30), k.sheet[0], sh(right + 6, 100, left + 160, 460, k.sheet[1], 0.75), sh(left - 4, 600, left + 230, 480, k.sheet[2], 0.85));
  // headboard: a thick beam with two rails
  form(c, (q) => q.roundRect(left - 26, top - 34, right - left + 52, 54, 16), k.wood[0], sh(0, top - 34, 0, top + 14, k.wood[1], 0.8), sh(left - 26, 0, left + 300, 0, k.wood[2], 0.8));
  // pillows
  const pillow = (x, y, wide, high, turn) => scaled(c, x, y, 1, (q) => {
    const [a, b] = [wide / 2, high / 2];
    const shape = [[-a, -b, 1], [-a * 0.4, -b * 0.88], [a * 0.4, -b * 0.88], [a, -b, 1], [a * 0.95, 0], [a, b, 1], [a * 0.4, b * 0.9], [-a * 0.4, b * 0.9], [-a, b, 1], [-a * 0.95, 0]];
    q.save();
    q.translate(-14, 14);
    form(q, (p) => blob(p, shape), rgba(k.shadow, 0.4));
    q.restore();
    form(q, (p) => blob(p, shape), k.sheet[0], sh(a, -b, -a * 0.6, b * 0.5, k.sheet[1], 0.95), sh(-a, b, a * 0.35, -b * 0.4, k.sheet[2], 0.85));
    // the seam all round, and two soft creases
    form(q, limb([[-a * 0.9, -b * 0.82], [0, -b * 0.8], [a * 0.9, -b * 0.82]], [0.5, 2, 0.5]), rgba(k.sheet[2], 0.6));
    for (const [from, bend, to] of [[[a * 0.2, b * 0.1], [a * 0.5, b * 0.34], [a * 0.86, b * 0.6]], [[-a * 0.3, b * 0.3], [-a * 0.55, b * 0.5], [-a * 0.82, b * 0.62]]]) {
      form(q, limb([from, bend, to], [0.5, 6, 1]), rgba(k.sheet[2], 0.45));
    }
  }, turn);
  pillow(1118, 148, 236, 164, 0.05);
  pillow(872, 160, 276, 176, -0.05);
}

/** The sleeper: lies on the side, knees drawn up, looks to the left. The blanket goes up to the shoulder. breath −1 … 1 */
function sleeper(c, k, breath) {
  const { look } = k;
  const rise = 3.4 * breath;
  const [base, light, dark] = k.blanket;
  const [coat, coatLit, coatDark] = look.coat;
  // the dent in the pillow, then the arm: the hand lies under the cheek
  form(c, circlePts(884, 184, 92, 40).map(([x, y]) => [x, 184 + (y - 184) * 0.72]), rgba(k.shadow, 0.26));
  form(c, limb([[968, 300 - rise], [858, 308 - rise], [820, 250], [850, 206]], [36, 33, 25, 20]), coat, sh(960, 246, 890, 322, coatLit, 0.7), sh(790, 300, 852, 262, coatDark, 0.8), sh(850, 196, 830, 262, coatDark, 0.7));
  form(c, limb([[944, 236], [966, 300 - rise]], [40, 62]), coat, sh(1040, 230, 940, 280, coatLit, 0.95));
  scaled(c, 896, 168, 0.96, (q) => headF(q, look, 'short', -1, 0, { l: 0.4, r: 1 }), 0.1);
  // the blanket falls over both sides of the mattress
  const hill = [
    [728, 338, 1], [800, 300], [880, 272 - rise], [968, 262 - rise], [1056, 284 - rise], [1136, 318], [1244, 344, 1],
    [1268, 520], [1252, 700], [1270, 880], [1240, 974, 1], [1120, 962], [1000, 978], [860, 964], [712, 976, 1], [688, 860], [706, 690], [688, 500],
  ];
  c.save();
  c.translate(-26, 22);
  form(c, (q) => blob(q, hill), rgba(k.shadow, 0.5));
  c.restore();
  form(c, (q) => blob(q, hill), base, sh(1290, 420, 1000, 560, light, 0.62), sh(690, 700, 860, 640, dark, 0.7), sh(0, 990, 0, 830, dark, 0.65));
  // the body under it: one long hill from the shoulder over the hip to the knees and back to the feet
  const lift = ([x, y]) => [x, y - rise * 0.7];
  const body = [[868, 330], [958, 300], [1048, 330], [1090, 424], [1112, 540], [1092, 660], [1052, 770], [1040, 862], [986, 912], [926, 880], [872, 802], [794, 734], [748, 662], [768, 600], [832, 556], [858, 470], [846, 392]].map(lift);
  c.save();
  c.translate(-30, 24);
  form(c, (q) => blob(q, body), rgba(dark, 0.62));
  c.restore();
  form(c, (q) => blob(q, body), mixHex(base, light, 0.16),
    sh(1130, 420, 890, 520, light, 1), sh(742, 740, 930, 640, dark, 0.8), sh(960, 940, 1000, 770, dark, 0.65));
  // waist and the hollow of the knees
  form(c, limb([[862, 520], [930, 566], [1010, 570]].map(lift), [10, 13, 1]), rgba(dark, 0.5));
  form(c, limb([[884, 792], [900, 716], [960, 668]].map(lift), [12, 15, 1]), rgba(dark, 0.55));
  form(c, limb([[1088, 470], [1040, 500], [980, 500]].map(lift), [1, 7, 1]), rgba(light, 0.7));
  // folds start at the raised parts and run out on the mattress
  const folds = [
    [[1086, 398], [1150, 414], [1232, 396]], [[1114, 548], [1170, 566], [1246, 550]], [[1088, 690], [1150, 722], [1236, 716]], [[1044, 846], [1110, 872], [1230, 858]],
    [[838, 408], [780, 420], [716, 402]], [[822, 556], [766, 540], [706, 548]], [[764, 720], [738, 742], [704, 748]], [[884, 836], [812, 860], [716, 846]],
  ];
  for (const fold of folds) {
    form(c, limb(fold, [1.5, 9, 2]), rgba(dark, 0.55));
    form(c, limb(fold.map(([x, y]) => [x + 2, y - 9]), [1, 6, 1.5]), rgba(light, 0.6));
  }
  // the sheet is turned over the edge of the blanket
  const over = [[728, 340, 1], [800, 302], [880, 274 - rise], [968, 262 - rise], [1056, 284 - rise], [1136, 318], [1246, 346, 1], [1250, 398, 1], [1134, 372], [1050, 338 - rise], [964, 318 - rise], [884, 330 - rise], [806, 356], [726, 392, 1]];
  form(c, (q) => blob(q, over), k.sheet[0], sh(0, 258, 0, 336, k.sheet[1], 0.8), sh(720, 390, 900, 330, k.sheet[2], 0.85));
}

/** The bedside table with a phone, face down, and a glass of water */
function nightstand(c, k, warm) {
  const [left, top] = [1330, 58];
  c.save();
  c.translate(-22, 22);
  form(c, (q) => q.roundRect(left, top + 6, 214, 200, 16), rgba(k.shadow, 0.6));
  c.restore();
  form(c, (q) => q.roundRect(left, top, 214, 200, 16), k.wood[0], sh(left, 0, left + 190, 60, k.wood[1], warm ? 1 : 0.55), sh(left + 214, top + 214, left + 90, top + 90, k.wood[2], 0.7));
  form(c, (q) => q.roundRect(left + 34, top + 92, 52, 80, 9), warm ? '#241a3a' : '#0a0f30', sh(left + 28, top + 96, left + 72, top + 150, warm ? '#ffcf83' : '#4c66b8', 0.55));
  const [x, y] = [left + 148, top + 62];
  form(c, (q) => q.arc(x, y, 29, 0, 7), rgba(warm ? '#ffe9bd' : '#5d79cf', 0.75), sh(x + 30, y + 26, x - 12, y - 10, warm ? '#c07a36' : '#1b2a68', 0.7));
  form(c, hoop(x, y, 29, 23.5), warm ? '#fff6da' : '#9db4ee');
}

/** The lamp, a cone from above. It is the source, so it is bright all over and stands above its own light */
function lampFromAbove(c, k, warm) {
  if (warm) halo(c, LAMP.x, LAMP.y, 300, '#fff0b8', 0.8);
  // the arm that carries it comes from the headboard
  form(c, limb([[1212, 30], [1196, 70], [LAMP.x, LAMP.y]], [8, 7, 7]), warm ? P.g3 : k.wood[1], sh(1226, 40, 1190, 90, warm ? P.g0 : '#6f8ad8', 0.7));
  form(c, (q) => q.arc(1212, 28, 17, 0, 7), warm ? P.g3 : k.wood[1], sh(1232, 10, 1206, 34, warm ? P.g0 : '#6f8ad8', 0.8));
  form(c, (q) => q.arc(LAMP.x, LAMP.y, 74, 0, 7), k.shade[0], sh(LAMP.x - 84, LAMP.y + 70, LAMP.x + 20, LAMP.y - 20, k.shade[2], 0.75), sh(LAMP.x + 80, LAMP.y - 60, LAMP.x - 10, LAMP.y + 10, k.shade[1], 0.8));
  form(c, (q) => q.arc(LAMP.x, LAMP.y, 30, 0, 7), warm ? '#ffffff' : k.shade[2], sh(LAMP.x - 34, LAMP.y + 30, LAMP.x + 10, LAMP.y - 6, warm ? '#ffe48f' : '#0b1238', 0.7));
}
const lampPicture = (warm) => art(`lamp from above ${warm}`, 760, 760, (c) => {
  c.translate(380 - LAMP.x, 380 - LAMP.y);
  lampFromAbove(c, warm ? WARM : NIGHT, warm);
}, 1);

const bedroom = (warm, step) => art(`bed from above ${warm} ${step}`, W, H, (c) => {
  const k = warm ? WARM : NIGHT;
  room(c, k, warm);
  sleeper(c, k, step / 3);
  nightstand(c, k, warm);
}, 1);

/** The line that stays when the lamp goes out: exactly the edge of its light */
export function rimOfLight(ctx, x, y, r, { a = 1, squash = 1, wide = 9 } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, squash);
  ctx.globalAlpha *= a;
  const glow = soft('rim of light', 1200, 1200, (c) => {
    c.strokeStyle = P.g2;
    c.lineWidth = 40;
    c.beginPath();
    c.arc(600, 600, 500, 0, 7);
    c.stroke();
  }, 34, 4);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(glow, -600 * (r / 500), -600 * (r / 500), 1200 * (r / 500), 1200 * (r / 500));
  ctx.restore();
  form(ctx, hoop(0, 0, r + wide / 2, r - wide / 2), P.g1);
  ctx.restore();
}

/**
 * The picture of the bed from the ceiling, as large as the frame. lamp 1 = on … 0 = off · rim 0..1 = the edge of the light glows on · t for the breathing
 */
export function bedAbove(ctx, t, { lamp = 1, rim = 0, night = 1 } = {}) {
  // Two pictures of the breathing lie over each other, so the blanket rises and falls without a jump
  const phase = 0.5 + 0.5 * Math.sin(t * 1.9 - 0.6);
  const draw = (warm) => {
    ctx.drawImage(bedroom(warm, -3), 0, 0, W, H);
    ctx.save();
    ctx.globalAlpha *= phase;
    ctx.drawImage(bedroom(warm, 3), 0, 0, W, H);
    ctx.restore();
  };
  if (night) draw(false);
  if (lamp > 0) {
    ctx.save();
    ctx.globalAlpha *= lamp;
    ctx.save();
    ctx.beginPath();
    ctx.arc(POOL.x, POOL.y, POOL.r, 0, 7);
    ctx.clip();
    draw(true);
    // the light gets a little weaker towards its edge
    form(ctx, hoop(POOL.x, POOL.y, POOL.r, 1), rgba('#7a3b12', 0), sh(POOL.x - POOL.r - 20, POOL.y + 260, POOL.x - 120, POOL.y, '#7a3b12', 0.42));
    ctx.restore();
    rimOfLight(ctx, POOL.x, POOL.y, POOL.r, { a: 0.62, wide: 6 });
    ctx.restore();
  }
  ctx.drawImage(lampPicture(false), LAMP.x - 380, LAMP.y - 380, 760, 760);
  if (lamp > 0) {
    ctx.save();
    ctx.globalAlpha *= lamp;
    ctx.drawImage(lampPicture(true), LAMP.x - 380, LAMP.y - 380, 760, 760);
    ctx.restore();
  }
  rimOfLight(ctx, POOL.x, POOL.y, POOL.r, { a: rim });
}

// ── the house from outside, in metres. Origin on the ground under the middle of its front, y upwards negative ──
/** The wide bedroom window, as wide compared with its height as our picture */
export const PANE = { x: 0, y: -3.62, w: 2.2, h: 1.2375 };
const GABLE = [[-3.2, 0.3], [-3.2, -3], [0, -6.2], [3.2, -3], [3.2, 0.3]];

/**
 * Your house in the snow at night, front view, (x, y) = on the ground under its middle, k = px per metre.
 * inside(c) draws what we see through the bedroom window, origin in the middle of the pane, in metres · glow 0..1 = how much light falls out of it · gold 0..1 = light from the ring that lies around it
 */
export function smallHouse(ctx, x, y, k, t, { inside, glow = 1, gold = 0 }) {
  scaled(ctx, x, y, k, (c) => {
    // chimney with its smoke behind the roof
    for (let i = 0; i < 5; i++) {
      const rise = ((t * 0.16 + i / 5) % 1);
      const puff = 0.22 + 0.75 * rise;
      form(c, circlePts(1.95 + 0.9 * rise ** 1.5 + 0.14 * Math.sin(t + i * 2), -6.6 - 3.4 * rise, puff, 28), rgba('#8f97d8', 0.34 * (1 - rise) * Math.min(1, rise * 6)));
    }
    form(c, (q) => q.rect(1.55, -6.6, 0.72, 2.4), '#3b2f6e', sh(1.5, 0, 1.95, 0, '#8d7cc4', 0.8));
    form(c, (q) => blob(q, [[1.45, -6.5, 1], [1.5, -6.78], [1.9, -6.9], [2.32, -6.76], [2.36, -6.5, 1]]), P.cream, sh(2.4, 0, 1.8, 0, '#8ea4e2', 0.8));
    // front
    form(c, GABLE, '#39377c', sh(0, 0.4, 0, -2.4, '#1a1a52', 0.85), sh(3.4, 0, 0.8, 0, '#1a1a52', 0.7), sh(-3.4, -2, -1.6, -2, '#6f74c4', 0.7), gold > 0 && sh(0, 0.4, 0, -1.9, P.g2, 0.75 * gold));
    for (let i = 0; i < 26; i++) form(c, (q) => q.rect(-3.2 + Math.max(0, i * 0.24 - 3), -0.24 * i, 6.4 - 2 * Math.max(0, i * 0.24 - 3), 0.025), rgba('#12123f', 0.6)); // boards
    // the light of the window on the wall
    c.save();
    c.beginPath();
    c.moveTo(...GABLE[0]);
    GABLE.slice(1).forEach((point) => c.lineTo(...point));
    c.closePath();
    c.clip();
    halo(c, PANE.x, PANE.y, 2.5, '#ffb257', 0.75 * glow, { grain: k > 160 ? 0 : 0.35 }); // from close by its grain would be as big as snowflakes
    c.restore();
    // door with a small wreath, and one step
    form(c, (q) => { q.moveTo(-2.5, 0.05); q.lineTo(-2.5, -1.7); q.arc(-1.95, -1.7, 0.55, Math.PI, 2 * Math.PI); q.lineTo(-1.4, 0.05); }, '#8a86cc', sh(-1.35, 0, -2.1, 0, '#4a4596', 0.8));
    form(c, (q) => { q.moveTo(-2.36, 0.05); q.lineTo(-2.36, -1.68); q.arc(-1.95, -1.68, 0.41, Math.PI, 2 * Math.PI); q.lineTo(-1.54, 0.05); }, '#7a2f4e', sh(-1.5, 0, -2.1, 0, '#3a1436', 0.8));
    form(c, hoop(-1.95, -1.42, 0.24, 0.13), '#2e7a5f');
    form(c, (q) => q.arc(-1.66, -0.86, 0.045, 0, 7), P.g2);
    // small round window
    form(c, (q) => q.arc(1.75, -1.25, 0.56, 0, 7), '#8a86cc');
    form(c, (q) => q.arc(1.75, -1.25, 0.45, 0, 7), '#e8a24e', sh(1.75, -0.8, 1.75, -1.7, '#a05a2c', 0.8));
    form(c, (q) => { q.rect(1.72, -1.72, 0.06, 0.94); q.rect(1.28, -1.28, 0.94, 0.06); }, '#8a86cc');
    // bedroom window
    const { w, h } = PANE;
    form(c, (q) => q.rect(PANE.x - w / 2 - 0.13, PANE.y - h / 2 - 0.13, w + 0.26, h + 0.26), '#a9a4e0', sh(PANE.x + w / 2 + 0.2, 0, PANE.x + w / 4, 0, '#5b56a8', 0.8));
    c.save();
    c.beginPath();
    c.rect(PANE.x - w / 2, PANE.y - h / 2, w, h);
    c.clip();
    c.translate(PANE.x, PANE.y);
    inside(c);
    c.restore();
    form(c, (q) => blob(q, [[-w / 2 - 0.24, PANE.y + h / 2 + 0.2, 1], [-w / 2 - 0.2, PANE.y + h / 2 + 0.05], [-0.5, PANE.y + h / 2 + 0.0], [0.4, PANE.y + h / 2 + 0.03], [w / 2 + 0.2, PANE.y + h / 2 + 0.04], [w / 2 + 0.24, PANE.y + h / 2 + 0.2, 1]]), P.cream, sh(0, PANE.y + h / 2 + 0.24, 0, PANE.y + h / 2 + 0.06, '#8ea4e2', 0.8));
    // snow on both slopes of the roof
    const snowy = [[-3.95, -2.25, 1], [-3.98, -2.62], [-2, -4.7], [-0.3, -6.52], [0, -6.66], [0.3, -6.52], [2, -4.72], [3.98, -2.62], [3.95, -2.25, 1], [2, -4.14], [0, -6.12, 1], [-2, -4.14]];
    form(c, (q) => blob(q, snowy, { k: 0.3 }), P.cream, sh(4.1, -2.4, 0.2, -5.4, '#6f83d2', 0.9), sh(-2.4, -3.6, -2.9, -4.1, '#93a5e6', 0.5));
    form(c, limb([[-3.86, -2.2], [0, -6.06]], [0.05, 0.05]), rgba('#12123f', 0.7));
    form(c, limb([[3.86, -2.2], [0, -6.06]], [0.05, 0.05]), rgba('#12123f', 0.7));
  });
}
