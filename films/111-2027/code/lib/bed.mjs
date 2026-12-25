// Your bed from exactly above. The lamp stands beside it, its light is a circle, and the lamp is the middle of that circle.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, LOOK, mix, mixHex, orb, P, plate, prng, rgba, scaled, sh, soft, W,
} from '../../../../bausatz/index.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { hoop } from './ring.mjs';

/** The circle of light on the floor. Its middle is the lamp. */
export const POOL = { x: 1172, y: 462, r: 426 };
const SHADE = 100; // radius of the lampshade

// Two versions of the same room: in the light of the lamp, and in the moonlight that comes through the window on the left
const WARM = {
  lamp: true,
  floor: ['#6d3a16', '#b8722f', '#e6a24d', '#f8d189'],
  gap: '#43210c',
  wood: ['#8f4a1e', '#efb163', '#4a240c'],
  sheet: ['#f1dcb4', '#fffaf0', '#b98247'],
  blanket: ['#eba324', '#ffeaa4', '#944f13'],
  rug: ['#8c5a8e', '#e2b0be', '#4c2b58'],
  slipper: ['#3a3f86', '#e2c4cf', '#1a1b46'],
  book: ['#125e66', '#a9f0e2', '#07303a'],
  shade: ['#d9762c', '#ffd98c', '#8a3a14'],
  brass: ['#f0c25a', '#fffbe2', '#8f6126'],
  look: LOOK.yellow,
  shadow: '#4a230d',
};
const NIGHT = {
  lamp: false,
  floor: ['#070b26', '#0a1236', '#101c50', '#1b2f74'],
  gap: '#050820',
  wood: ['#0f1842', '#3d55a6', '#080c28'],
  sheet: ['#3f54a4', '#9db4ee', '#1c2868'],
  blanket: ['#263580', '#6f8ad8', '#0f1748'],
  rug: ['#131c50', '#3a4c9a', '#0a0f30'],
  slipper: ['#0e1540', '#33458f', '#070a22'],
  book: ['#10204e', '#4a68b8', '#080d2c'],
  shade: ['#1d2a6a', '#5f7fd6', '#0c1238'],
  brass: ['#33458f', '#8ba2e4', '#17215a'],
  look: { ...LOOK.yellow, skin: ['#3c4a8c', '#a9bdf4', '#1d2760'], hair: '#080c2a', coat: ['#263580', '#6f8ad8', '#0f1748'] },
  shadow: '#04071d',
};
/** Light from the side where it comes from: the lamp stands on the right, the window is on the left */
const lit = (k, right, left) => sh(...(k.lamp ? right : left));

/** The same outline, moved: the shadow of a flat thing on the floor */
function cast(c, k, path, dx, dy, strength) {
  c.save();
  c.translate(dx, dy);
  form(c, path, rgba(k.shadow, strength));
  c.restore();
}

function floor(c, k) {
  const value = k.lamp
    ? (x, y) => clamp(1.06 - 0.62 * (Math.hypot(x - POOL.x, y - POOL.y) / POOL.r) ** 1.3)
    : (x, y) => 0.42 - 0.3 * clamp(Math.hypot(x - 300, y - 560) / 900);
  c.drawImage(plate(W, H, value, k.floor.map((hex, i) => [i / 3, hex]), { grain: 0.32, seed: k.lamp ? 4 : 5 }), 0, 0);
  const random = prng(12);
  const board = 92;
  for (let y = -20; y < H + board; y += board) {
    c.fillStyle = rgba(k.gap, k.lamp ? 0.72 : 0.95);
    c.fillRect(0, y, W, 5);
    c.fillStyle = rgba(k.floor[3], k.lamp ? 0.3 : 0.1);
    c.fillRect(0, y + 5, W, 3);
    for (let x = -300 * random(); x < W; x += 520 + 420 * random()) {
      c.fillStyle = rgba(k.gap, k.lamp ? 0.62 : 0.9);
      c.fillRect(x, y, 5, board);
    }
    for (let i = 0; i < 5; i++) { // grain of the wood
      const [x, wide] = [random() * W, 160 + 300 * random()];
      form(c, limb([[x, y + 20 + 56 * random()], [x + wide / 2, y + 22 + 56 * random()], [x + wide, y + 20 + 56 * random()]], [0.5, 2.6, 0.5]), rgba(k.gap, k.lamp ? 0.22 : 0.4));
    }
  }
  if (k.lamp) return;
  c.save(); // the moon throws the window on the floor
  c.transform(1, 0.13, -0.42, 1, 330, 210);
  for (const [col, row] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
    form(c, (q) => q.rect(-190 + col * 178, row * 262, 164, 246), rgba('#5f86e6', 0.3), sh(-190 + col * 178, 520, -60 + col * 178, 0, '#8fb0ff', 0.24));
  }
  c.restore();
}

/** What lies on the floor: the rug, the slippers on it, and the book you were reading */
function things(c, k) {
  const rug = (q) => q.roundRect(364, 672, 1010, 520, 26);
  cast(c, k, rug, k.lamp ? 8 : 12, 14, 0.45);
  form(c, rug, k.rug[0], lit(k, [1180, 640, 1240, 940, k.rug[1], 0.7], [364, 700, 560, 760, k.rug[1], 0.5]), sh(1390, 1010, 1180, 800, k.rug[2], 0.75));
  form(c, (q) => { q.rect(392, 702, 954, 8); q.rect(1338, 702, 8, 500); q.rect(392, 702, 8, 500); }, rgba(k.rug[1], 0.75));
  for (const [x, y, turn] of [[1138, 792, -0.12], [1214, 806, 0.1]]) {
    const slipper = (p) => blob(p, [[-27, 60], [-32, -10], [-22, -62], [0, -74], [22, -62], [32, -10], [27, 60], [0, 72]]);
    scaled(c, x, y, 1, (q) => {
      cast(q, k, slipper, k.lamp ? 2 : 12, k.lamp ? 20 : 10, 0.55);
      form(q, slipper, k.slipper[2]);
      form(q, (p) => blob(p, [[-28, -4], [-24, -58], [0, -74], [24, -58], [28, -4], [0, -20]]), k.slipper[0], sh(0, -90, 4, -14, k.slipper[1], 0.95));
    }, turn);
  }
  scaled(c, 1460, 470, 1, (q) => { // the book lies on its open pages
    const cover = (p) => blob(p, [[-92, -66, 1], [-6, -60], [6, -60], [92, -66, 1], [92, 66, 1], [6, 60], [-6, 60], [-92, 66, 1]]);
    cast(q, k, cover, k.lamp ? 20 : 12, 8, 0.6);
    form(q, (p) => p.roundRect(-88, -60, 176, 120, 3), k.sheet[0], sh(90, 60, 40, 20, k.sheet[2], 0.8));
    form(q, cover, k.book[0], lit(k, [-100, -20, 6, 10, k.book[1], 0.75], [-100, 0, -30, 0, k.book[1], 0.6]), sh(96, 70, 10, 10, k.book[2], 0.85));
    form(q, limb([[-7, -60], [-7, 60]], [2, 2]), rgba(k.book[2], 0.8));
    form(q, limb([[7, -60], [7, 60]], [2, 2]), rgba(k.book[1], 0.5));
    form(q, (p) => { p.rect(28, -34, 44, 6); p.rect(28, -20, 30, 6); }, rgba(k.brass[1], 0.8));
  }, 0.34);
}

function pillow(c, k, x, y, wide, high, turn, creased) {
  scaled(c, x, y, 1, (q) => {
    const [a, b] = [wide / 2, high / 2];
    const shape = (p) => blob(p, [[-a, -b, 1], [-a * 0.4, -b * 0.88], [a * 0.4, -b * 0.88], [a, -b, 1], [a * 0.95, 0], [a, b, 1], [a * 0.4, b * 0.9], [-a * 0.4, b * 0.9], [-a, b, 1], [-a * 0.95, 0]]);
    cast(q, k, shape, k.lamp ? -14 : 12, 12, 0.4);
    form(q, shape, k.sheet[0], lit(k, [a, b * 0.6, -a * 0.6, -b * 0.4, k.sheet[1], 0.95], [-a, -b, a * 0.4, b * 0.4, k.sheet[1], 0.8]), lit(k, [-a, -b, a * 0.25, b * 0.4, k.sheet[2], 0.8], [a, b, -a * 0.2, -b * 0.3, k.sheet[2], 0.85]));
    form(q, limb([[-a * 0.9, -b * 0.82], [0, -b * 0.8], [a * 0.9, -b * 0.82]], [0.5, 2, 0.5]), rgba(k.sheet[2], 0.6)); // the seam
    if (!creased) return;
    for (const [from, bend, to] of [[[a * 0.2, b * 0.1], [a * 0.5, b * 0.34], [a * 0.86, b * 0.6]], [[-a * 0.3, b * 0.3], [-a * 0.55, b * 0.5], [-a * 0.82, b * 0.62]]]) {
      form(q, limb([from, bend, to], [0.5, 6, 1]), rgba(k.sheet[2], 0.45));
    }
  }, turn);
}

/** The bed: its head at the top, its foot below the picture */
function bed(c, k) {
  const [left, right, top] = [470, 1040, 96];
  cast(c, k, (q) => q.roundRect(left - 14, top - 10, right - left + 28, 1200, 22), k.lamp ? -34 : 30, 20, 0.6);
  form(c, (q) => q.roundRect(left - 14, top, right - left + 28, 1200, 18), k.wood[0], lit(k, [right + 14, 420, right - 60, 460, k.wood[1], 0.8], [left - 14, 500, left + 60, 500, k.wood[1], 0.6]));
  form(c, (q) => q.roundRect(left, top + 30, right - left, 1200, 30), k.sheet[0], lit(k, [right + 6, 420, left + 330, 480, k.sheet[1], 0.85], [left - 6, 500, left + 240, 420, k.sheet[1], 0.7]), lit(k, [left - 4, 640, left + 260, 520, k.sheet[2], 0.85], [right + 4, 700, right - 220, 560, k.sheet[2], 0.85]));
  form(c, (q) => q.roundRect(left - 28, top - 12, right - left + 56, 56, 16), k.wood[0], sh(0, top + 48, 0, top + 6, k.wood[2], 0.7), lit(k, [right + 60, 0, right - 260, 0, k.wood[1], 0.95], [left - 30, 0, left + 180, 0, k.wood[1], 0.7])); // the headboard
  pillow(c, k, 616, 262, 268, 176, 0.04, true);
  pillow(c, k, 884, 270, 292, 190, -0.04, false);
}

/** The sleeper: lies on the side with drawn up knees and looks to the lamp. The blanket goes up to the shoulder. breath −1 … 1 */
function sleeper(c, k, breath) {
  const { look } = k;
  const rise = 5 * breath;
  const [base, light, dark] = k.blanket;
  const [coat, coatLit, coatDark] = look.coat;
  // the dent in the pillow, then the arm: the hand lies under the cheek
  form(c, circlePts(846, 300, 108, 40).map(([x, y]) => [x, 300 + (y - 300) * 0.66]), null, sh(760, 380, 850, 280, k.sheet[2], 0.8));
  form(c, limb([[792, 420 - rise], [902, 432 - rise], [954, 392], [950, 366]], [36, 33, 25, 21]), coat, lit(k, [986, 400, 890, 372, coatLit, 0.95], [800, 372, 860, 440, coatLit, 0.7]), sh(842, 470, 868, 398, coatDark, 0.8));
  const [skin, skinLit, skinDark] = look.skin;
  form(c, limb([[948, 372], [928, 344], [894, 330]], [17, 20, 13]), skin, lit(k, [960, 340, 912, 350, skinLit, 0.9], [890, 330, 920, 350, skinLit, 0.5]), sh(930, 378, 924, 344, skinDark, 0.7)); // the hand under the cheek
  form(c, limb([[818, 356], [794, 420 - rise]], [42, 64]), coat, lit(k, [890, 372, 790, 400, coatLit, 0.85], [736, 360, 820, 400, coatLit, 0.8]));
  scaled(c, 864, 288, 1.02, (q) => headF(q, look, 'short', 1, 0, k.lamp ? { l: 0.25, r: 1 } : { l: 0.9, r: 0.2 }), -0.1);
  // the blanket falls over both sides of the mattress
  const hill = (q) => blob(q, [
    [1046, 470, 1], [966, 422], [884, 392 - rise], [792, 382 - rise], [704, 404 - rise], [622, 440], [488, 470, 1],
    [452, 640], [470, 820], [450, 1000], [470, 1240, 1], [760, 1250], [1060, 1240, 1], [1068, 980], [1052, 810], [1064, 640],
  ]);
  cast(c, k, hill, k.lamp ? -26 : 24, 18, 0.5);
  form(c, hill, base, k.lamp ? orb(POOL.x, POOL.y, 560, light, 0.95, 1.1) : sh(440, 560, 700, 660, light, 0.5), lit(k, [440, 720, 720, 640, dark, 0.85], [1080, 700, 880, 640, dark, 0.7]), sh(0, 1200, 0, 960, dark, 0.7));
  // the body under it: one long hill from the shoulder over the hip to the knees and back to the feet
  const lift = ([x, y]) => [x, y - rise * 0.7];
  const body = [[892, 450], [800, 420], [708, 450], [664, 544], [642, 660], [662, 780], [702, 890], [714, 982], [768, 1034], [830, 1002], [886, 924], [966, 856], [1012, 782], [992, 720], [928, 676], [902, 590], [914, 512]].map(lift);
  c.save();
  c.translate(k.lamp ? -34 : 28, 18);
  form(c, (q) => blob(q, body), rgba(dark, 0.66));
  c.restore();
  form(c, (q) => blob(q, body), mixHex(base, light, 0.14),
    ...(k.lamp ? [sh(1010, 560, 800, 640, light, 1), sh(1050, 740, 900, 790, light, 0.9), sh(632, 700, 800, 660, dark, 0.92)] : [sh(626, 600, 830, 660, light, 0.95), sh(1020, 820, 850, 740, dark, 0.75)]),
    sh(790, 1070, 760, 900, dark, 0.65));
  // waist and the hollow of the knees
  form(c, limb([[896, 640], [826, 690], [742, 694]].map(lift), [12, 14, 1]), rgba(dark, 0.55));
  form(c, limb([[872, 914], [856, 838], [796, 790]].map(lift), [12, 15, 1]), rgba(dark, 0.55));
  form(c, limb([[668, 590], [716, 620], [776, 620]].map(lift), [1, 7, 1]), rgba(light, 0.6));
  // folds start at the raised parts and run out on the mattress
  const folds = [
    [[670, 518], [606, 536], [520, 516]], [[640, 668], [586, 686], [500, 670]], [[666, 810], [606, 842], [510, 836]], [[712, 966], [646, 992], [520, 978]],
    [[920, 528], [978, 540], [1042, 522]], [[936, 678], [992, 662], [1052, 668]], [[1004, 826], [1026, 850], [1056, 852]], [[874, 952], [946, 980], [1050, 966]],
  ];
  for (const fold of folds) {
    form(c, limb(fold, [1.5, 9, 2]), rgba(dark, 0.55));
    form(c, limb(fold.map(([x, y]) => [x + 2, y - 9]), [1, 6, 1.5]), rgba(light, 0.62));
  }
  // the sheet is turned over the edge of the blanket
  const over = [[1048, 470, 1], [966, 422], [884, 394 - rise], [792, 382 - rise], [704, 404 - rise], [622, 440], [488, 470, 1], [484, 522, 1], [624, 494], [710, 458 - rise], [796, 438 - rise], [880, 450 - rise], [960, 478], [1050, 524, 1]];
  form(c, (q) => blob(q, over), k.sheet[0], lit(k, [1060, 430, 820, 440, k.sheet[1], 1], [500, 440, 760, 420, k.sheet[1], 0.8]), lit(k, [480, 500, 740, 440, k.sheet[2], 0.9], [1060, 520, 860, 450, k.sheet[2], 0.85]));
}

/** The bedside table with a phone, face down, and a glass of water */
function nightstand(c, k) {
  const [left, top, wide, high] = [POOL.x - 112, POOL.y - 126, 226, 276];
  for (const [dx, dy, strength] of k.lamp ? [[14, 18, 0.5], [-8, 14, 0.35]] : [[20, 18, 0.6]]) cast(c, k, (q) => q.roundRect(left, top, wide, high, 16), dx, dy, strength);
  form(c, (q) => q.roundRect(left, top, wide, high, 16), k.wood[0], ...(k.lamp ? [orb(POOL.x, POOL.y, 210, k.wood[1], 1, 0.7)] : [sh(left, 0, left + 130, 40, k.wood[1], 0.5)]), sh(left + wide, top + high + 10, left + 150, top + 190, k.wood[2], 0.6));
  form(c, (q) => q.roundRect(left + 8, top + 8, wide - 16, high - 16, 11), null, sh(left + wide - 8, top + high, left + wide - 30, top + high - 22, k.wood[1], 0.35));
  // under the edge of the shade
  scaled(c, left + 66, top + 236, 1, (q) => {
    cast(q, k, (p) => p.roundRect(-44, -24, 88, 48, 9), -3, 7, 0.5);
    form(q, (p) => p.roundRect(-44, -24, 88, 48, 9), k.lamp ? '#2b2046' : '#0a0f30', sh(0, -30, 0, -8, k.lamp ? '#ffcf83' : '#4c66b8', 0.75));
    form(q, (p) => { p.arc(-31, 11, 5, 0, 7); p.closePath(); p.moveTo(-14, 11); p.arc(-19, 11, 5, 0, 7); }, k.lamp ? '#8f7fb4' : '#33458f');
  }, -0.12);
  const [x, y] = [left + 184, top + 230];
  cast(c, k, (q) => q.arc(x, y, 26, 0, 7), 3, 8, 0.45);
  form(c, (q) => q.arc(x, y, 26, 0, 7), rgba(k.lamp ? '#ffe9bd' : '#5d79cf', 0.8), sh(x + 26, y + 26, x - 10, y - 10, k.lamp ? '#c07a36' : '#1b2a68', 0.7));
  form(c, hoop(x, y, 26, 21), k.lamp ? '#fff6da' : '#9db4ee');
}

const PLEATS = 18; // as many as the machine has blades: later one turns into the other
/** The lamp from above, origin in its middle: a pleated shade, a ring that carries it, and the bulb */
function shade(c, k) {
  const [base, light, dark] = k.shade;
  const [brass, brassLit, brassDark] = k.brass;
  const inner = 44;
  const on = (radius, angle) => [radius * Math.cos(angle), radius * Math.sin(angle)];
  form(c, circlePts(0, 0, SHADE - 2, 90), base);
  for (let i = 0; i < PLEATS; i++) {
    const [from, middle, to] = [0, 0.5, 1].map((share) => ((i + share) / PLEATS) * 2 * Math.PI);
    const pleat = [on(inner, from), on(SHADE - 4, from), on(SHADE + 2, middle), on(SHADE - 4, to), on(inner, to)];
    form(c, pleat, base, sh(...on(78, to), ...on(78, mix(from, to, 0.1)), dark, 0.95), sh(...on(78, from - 0.03), ...on(78, mix(from, to, 0.62)), light, 0.9));
  }
  form(c, hoop(0, 0, SHADE + 2, inner), null, k.lamp ? orb(0, 0, 92, '#fff0b8', 0.75, 1) : sh(-90, -60, 20, 10, light, 0.5), ...(k.lamp ? [] : [sh(90, 70, 0, 0, dark, 0.5)]));
  form(c, circlePts(0, 0, inner, 60), k.lamp ? '#fff3cf' : '#0a1034', k.lamp ? orb(0, 0, inner + 6, '#ffffff', 0.9) : sh(30, 34, -10, -10, '#223178', 0.6));
  for (const angle of [0.5, 0.5 + 2.094, 0.5 + 4.189]) form(c, limb([on(10, angle), on(inner - 2, angle)], [2.6, 2.6]), k.lamp ? brassDark : brass);
  form(c, hoop(0, 0, inner + 3, inner - 3), brass, sh(-40, -40, 10, 10, brassLit, 0.9), sh(40, 40, 0, 0, brassDark, 0.7));
  form(c, circlePts(0, 0, 15, 30), k.lamp ? '#ffffff' : '#3b4f9e', ...(k.lamp ? [] : [orb(-5, -6, 11, '#c3d3ff', 0.9)]));
}
const lampPicture = (warm) => art(`lamp from above ${warm}`, 760, 760, (c) => {
  c.translate(380, 380);
  if (warm) halo(c, 0, 0, 330, '#fff0b8', 0.7);
  shade(c, warm ? WARM : NIGHT);
}, 1.5);
/** The lamp after it went out, r = radius of its shade in px */
export function darkLamp(ctx, x, y, r, turn = 0) {
  scaled(ctx, x, y, r / SHADE, (c) => c.drawImage(lampPicture(false), -380, -380, 760, 760), turn);
}

const bedroom = (warm, step) => art(`bed from above ${warm} ${step}`, W, H, (c) => {
  const k = warm ? WARM : NIGHT;
  floor(c, k);
  things(c, k);
  bed(c, k);
  sleeper(c, k, step / 3);
  nightstand(c, k);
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

/** The room in the moonlight, without the lamp. Two pictures of the breathing lie over each other, so the blanket rises and falls without a jump. */
export function roomAbove(ctx, t, warm = false) {
  ctx.drawImage(bedroom(warm, -3), 0, 0, W, H);
  ctx.save();
  ctx.globalAlpha *= 0.5 + 0.5 * Math.sin(t * 1.9 - 0.6);
  ctx.drawImage(bedroom(warm, 3), 0, 0, W, H);
  ctx.restore();
}

/** The picture of the bed from the ceiling, as large as the frame. lamp 1 = on … 0 = off · rim 0..1 = the edge of the light glows on · t for the breathing */
export function bedAbove(ctx, t, { lamp = 1, rim = 0 } = {}) {
  roomAbove(ctx, t);
  darkLamp(ctx, POOL.x, POOL.y, SHADE);
  if (lamp > 0) {
    ctx.save();
    ctx.globalAlpha *= lamp;
    ctx.save();
    ctx.beginPath();
    ctx.arc(POOL.x, POOL.y, POOL.r, 0, 7);
    ctx.clip();
    roomAbove(ctx, t, true);
    ctx.restore();
    rimOfLight(ctx, POOL.x, POOL.y, POOL.r, { a: 0.62, wide: 6 });
    ctx.drawImage(lampPicture(true), POOL.x - 380, POOL.y - 380, 760, 760);
    ctx.restore();
  }
  rimOfLight(ctx, POOL.x, POOL.y, POOL.r, { a: rim });
}
