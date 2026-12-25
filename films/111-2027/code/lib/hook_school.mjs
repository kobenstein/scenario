// The place of H.04: a school behind its lawn, painted five times. January, April, July, October, December.
import { art, circlePts, clamp, form, H, orb, P, plate, prng, rgba, sh, type, W } from '../../../../bausatz/index.mjs';
import { bareTree, crown, hills } from './trees.mjs';
import { wreath } from './winter.mjs';

export const HORIZON = 620;
const [LEFT, TOP] = [100, 60]; // how far the painted picture reaches beyond the frame
const [WIDE, HIGH] = [W + 2 * LEFT, H + 2 * TOP];
export const BOARD = { x: 62, y: 520, w: 462, h: 150 };
export const WINDOWS = [262, 356, 450, 712, 806, 900].flatMap((x) => [386, 524].map((y) => [x, y]));

const YEAR = [
  {
    month: 'JANUARY', winter: 1, seed: 1,
    sky: [[0, '#0b1448'], [0.4, '#27308c'], [0.66, '#6d58b0'], [0.86, '#d79093'], [1, '#ffd3a0']],
    ground: [[0, '#2a3a8c'], [0.35, '#5f78c8'], [0.7, '#b3c4f0'], [1, '#f6efe6']],
    hills: [['#4b4aa0', '#c98fae'], ['#8b94d6', '#f3c9b4']],
    wall: ['#6a5596', '#c79ab4', '#2c2560'], roof: ['#dfe6fb', '#ffffff', '#7f92d2'], trim: ['#e8ddea', '#8f85b8'], window: '#ffd98c', path: '#8ea2dc',
  },
  {
    month: 'APRIL', seed: 2,
    sky: [[0, '#6b86e2'], [0.45, '#a6b0f0'], [0.75, '#e5c9ea'], [1, '#ffe9dc']],
    ground: [[0, '#2f8a78'], [0.4, '#56b592'], [0.75, '#a4dfb0'], [1, '#e4f7cd']],
    hills: [['#6f9fc0', '#c9d8ea'], ['#62b79b', '#c4ecc6']],
    wall: ['#c08a9c', '#ffdfd2', '#77507f'], roof: ['#6f5f9e', '#b7a8dd', '#40356f'], trim: ['#fff4ec', '#c8a9c0'], window: '#cfe4ff', path: '#efdfca',
    leaves: ['#a75f95', '#cf86ae', '#ecb2cb', '#fbd6e0', '#fff3f2'],
  },
  {
    month: 'JULY', seed: 3,
    sky: [[0, '#1f7fd0'], [0.5, '#55b9ec'], [0.85, '#b9eafa'], [1, '#f3fbf0']],
    ground: [[0, '#8f9a3c'], [0.4, '#c9b64a'], [0.75, '#f1d469'], [1, '#fff0a8']],
    hills: [['#3f8f9c', '#a5dbe0'], ['#8fae58', '#e8e08e']],
    wall: ['#d39a72', '#fff0cf', '#8a5667'], roof: ['#4d5a9e', '#a6b8ea', '#2a3270'], trim: ['#fffbee', '#d8b89b'], window: '#8fd4f2', path: '#fdf0c8',
    leaves: ['#0f4a44', '#1d6b52', '#3b9562', '#86c86f', '#d8ee9a'],
  },
  {
    month: 'OCTOBER', seed: 4,
    sky: [[0, '#4a3a86'], [0.45, '#8d64a6'], [0.75, '#e39c84'], [1, '#ffdc9c']],
    ground: [[0, '#7a4a3c'], [0.4, '#b9783f'], [0.75, '#e8ae58'], [1, '#ffdf98']],
    hills: [['#6a4e8c', '#c98f9c'], ['#a96a4a', '#f0b070']],
    wall: ['#8f5a78', '#f2b79a', '#47305e'], roof: ['#4b3a70', '#9a80b8', '#2a1f4a'], trim: ['#fbe6cf', '#b98a92'], window: '#ffd98c', path: '#e2b37c',
    leaves: ['#7a3b17', '#b45f1c', '#e08a2b', '#ffb94e', '#ffe39a'],
  },
  {
    month: 'DECEMBER', winter: 1, night: 1, seed: 5,
    sky: [[0, '#050a2c'], [0.45, '#0d1a5c'], [0.8, '#23409a'], [1, '#4f7be0']],
    ground: [[0, '#142058'], [0.35, '#2c4696'], [0.7, '#6f92dc'], [1, '#d5e6ff']],
    hills: [['#1a2a74', '#4b6cc4'], ['#36509f', '#8aa9e8']],
    wall: ['#2f2f74', '#6d7fd0', '#141542'], roof: ['#b9ccf6', '#f0f6ff', '#4a64b4'], trim: ['#b9c4ec', '#4c5aa4'], window: '#ffd06a', path: '#5674c4',
  },
];

function school(c, p) {
  const [wall, wallLit, wallDark] = p.wall;
  const [roof, roofLit, roofDark] = p.roof;
  const [trim, trimDark] = p.trim;
  const random = prng(77);
  // tower behind the roof
  form(c, (q) => q.rect(534, 116, 132, 170), wall, sh(680, 200, 580, 200, wallDark, 0.85), sh(520, 150, 590, 190, wallLit, 0.9));
  form(c, (q) => {
    q.moveTo(566, 250);
    q.lineTo(566, 178);
    q.arc(600, 178, 34, Math.PI, 0);
    q.lineTo(634, 250);
    q.closePath();
  }, p.night || p.winter ? '#1b1a4c' : wallDark, orb(600, 250, 60, p.window, p.winter ? 0.9 : 0.25));
  form(c, (q) => { // the bell
    q.moveTo(578, 232);
    q.bezierCurveTo(588, 222, 582, 186, 600, 184);
    q.bezierCurveTo(618, 186, 612, 222, 622, 232);
    q.closePath();
    q.moveTo(607, 237);
    q.arc(600, 237, 7, 0, 7);
  }, P.g2, sh(624, 200, 598, 210, P.g4, 0.8), sh(576, 190, 598, 205, P.g0, 0.8));
  form(c, (q) => q.rect(524, 108, 152, 14), trim, sh(0, 124, 0, 110, trimDark, 0.8));
  form(c, [[520, 110], [680, 110], [604, 18], [596, 18]], roof, sh(684, 90, 596, 80, roofDark, 0.9), sh(530, 40, 596, 80, roofLit, 0.8));
  form(c, circlePts(600, 14, 8, 20), P.g2);
  // main roof
  form(c, [[196, 346], [1004, 346], [934, 262], [266, 262]], roof, sh(1010, 330, 700, 300, roofDark, 0.75), sh(200, 262, 420, 320, roofLit, 0.8), sh(0, 350, 0, 318, roofDark, 0.55));
  if (!p.winter) for (let y = 274; y < 344; y += 12) form(c, (q) => q.rect(270 - (y - 262) * 0.83, y, 660 + (y - 262) * 1.66, 2), rgba(roofDark, 0.55));
  // walls
  form(c, (q) => q.rect(214, 346, 772, 314), wall, sh(1000, 500, 640, 480, wallDark, 0.75), sh(206, 360, 460, 520, wallLit, 0.75), sh(0, 670, 0, 560, wallDark, 0.55));
  for (let i = 0; i < 300; i++) {
    const [x, y] = [216 + 44 * Math.floor(random() * 17.4), 362 + 13 * Math.floor(random() * 22)];
    form(c, (q) => q.rect(x, y, 30, 7), rgba(random() < 0.5 ? wallLit : wallDark, 0.2 + 0.18 * random()));
  }
  form(c, (q) => q.rect(202, 338, 796, 16), trim, sh(0, 356, 0, 342, trimDark, 0.8));
  for (const [x, y] of WINDOWS) {
    form(c, (q) => q.rect(x - 8, y - 8, 78, 108), trim, sh(x + 76, y + 90, x + 20, y + 30, trimDark, 0.85));
    form(c, (q) => q.rect(x, y, 62, 90), p.window, p.winter || p.month === 'OCTOBER' ? orb(x + 31, y + 66, 56, '#fff3cf', 0.9) : sh(x + 64, y + 92, x + 10, y + 10, '#4a78c0', 0.8), sh(x, y - 4, x, y + 34, wallDark, 0.55));
    form(c, (q) => {
      q.rect(x + 28.5, y, 5, 90);
      q.rect(x, y + 42, 62, 5);
    }, trim);
    if (p.winter) form(c, (q) => q.roundRect(x - 12, y + 94, 86, 12, 6), P.cream, sh(0, y + 108, 0, y + 97, p.roof[2], 0.8));
  }
  // the entrance stands forward, with its name on it
  form(c, (q) => q.rect(514, 350, 172, 310), wall, sh(694, 500, 610, 480, wallDark, 0.9), sh(508, 380, 580, 460, wallLit, 0.9));
  form(c, [[498, 354], [702, 354], [600, 286]], trim, sh(706, 340, 590, 320, trimDark, 0.9));
  form(c, circlePts(600, 328, 16, 28), p.window, sh(614, 342, 596, 322, p.trim[1], 0.6));
  if (p.winter) form(c, [[492, 352], [600, 279], [708, 352], [690, 352], [600, 291], [510, 352]], P.cream);
  form(c, (q) => q.rect(522, 366, 156, 44), '#2a2358');
  type(c, 'SCHOOL', 600, 401, { size: 40, align: 'center', color: '#fff0cc', sp: 0.04 });
  form(c, (q) => {
    q.moveTo(548, 660);
    q.lineTo(548, 486);
    q.arc(600, 486, 52, Math.PI, 0);
    q.lineTo(652, 660);
    q.closePath();
  }, trim, sh(660, 600, 600, 560, trimDark, 0.8));
  form(c, (q) => {
    q.moveTo(558, 660);
    q.lineTo(558, 488);
    q.arc(600, 488, 42, Math.PI, 0);
    q.lineTo(642, 660);
    q.closePath();
  }, '#33285f', orb(600, 470, 54, p.window, p.winter ? 1 : 0.5), sh(0, 664, 0, 560, '#1a1440', 0.6));
  form(c, (q) => q.rect(597.5, 500, 5, 160), trimDark);
  if (p.winter) wreath(c, 600, 560, 26, { snowy: 1 });
  for (const [x, w, y] of [[534, 132, 654], [522, 156, 664]]) form(c, (q) => q.rect(x, y, w, 12), trim, sh(0, y + 14, 0, y + 2, trimDark, 0.7));
}

/** The month on the sign, in letters that somebody pushes on by hand */
export const monthOn = (c, month, a = 1) => type(c, month, BOARD.x + BOARD.w / 2, BOARD.y + 113, { size: 104, align: 'center', color: '#1b1546', a });

/** The low stone sign in front of it */
function sign(c, p) {
  const { x, y, w, h } = BOARD;
  c.save();
  c.globalAlpha *= 0.45;
  form(c, [[x + 30, 806], [x + w - 10, 806], [x + w + 170, 838], [x + 170, 838]], p.winter ? '#22307c' : '#2a2a58', sh(x + w + 190, 838, x + w - 60, 812, p.ground[2][1], 0.9));
  c.restore();
  const stone = p.night ? ['#4d5796', '#93a6e6', '#1e2660'] : ['#a79bb8', '#f3e6e4', '#5a4f86'];
  form(c, (q) => q.rect(x + 18, y + h - 10, w - 36, 146), stone[0], sh(x + w, 760, x + 160, 720, stone[2], 0.8), sh(x + 6, 680, x + 120, 720, stone[1], 0.8));
  const random = prng(5);
  for (let row = 0; row < 4; row++) {
    for (let px = x + 18 - 60 * random(); px < x + w - 18; px += 70 + 44 * random()) form(c, (q) => q.rect(Math.max(x + 18, px), y + h - 6 + row * 35, 3, 35), rgba(stone[2], 0.6));
    form(c, (q) => q.rect(x + 18, y + h - 6 + row * 35, w - 36, 3), rgba(stone[2], 0.6));
  }
  form(c, (q) => q.roundRect(x - 14, y - 14, w + 28, h + 28, 14), '#241d56', sh(x + w + 20, y + h + 20, x + w - 120, y, '#0f0c33', 0.8), sh(x - 20, y - 20, x + 90, y + 60, '#8a7fd6', 0.7));
  form(c, (q) => q.roundRect(x, y, w, h, 5), '#fff4d6', orb(x + w / 2, y + h / 2, 260, '#ffffff', 0.8), sh(0, y + h + 6, 0, y + h - 60, '#ecc88c', 0.6));
  for (const line of [38, 120]) form(c, (q) => q.rect(x, y + line, w, 2.5), rgba('#b99a6a', 0.55)); // the rails that hold the letters
  monthOn(c, p.month);
  if (p.winter) {
    form(c, (q) => {
      q.moveTo(x - 20, y - 10);
      q.bezierCurveTo(x + 10, y - 46, x + 120, y - 40, x + 190, y - 34);
      q.bezierCurveTo(x + 280, y - 48, x + 400, y - 44, x + w + 20, y - 10);
      q.closePath();
    }, P.cream, sh(0, y - 6, 0, y - 32, p.roof[2], 0.8));
    form(c, (q) => q.ellipse(x + w / 2, 806, 270, 17, 0, 0, 7), P.cream, sh(0, 824, 0, 800, p.ground[1][1], 0.7));
  } else {
    for (let i = 0; i < 70; i++) { // grass, or leaves, at its foot
      const px = x + w * random();
      form(c, [[px - 4, 812], [px + 4, 812], [px + 9 - 18 * random(), 778 - 16 * random()]], p.leaves ? p.ground[Math.floor(random() * 3)][1] : P.cream);
    }
  }
}

function ground(c, p) {
  const picture = plate(WIDE, HIGH - HORIZON, (x, y) => {
    const down = y / 460;
    const light = Math.exp(-((Math.hypot((x - LEFT - 760) / 900, (y - 130) / 260)) ** 1.6));
    return clamp(0.2 + 0.72 * light + 0.12 * Math.exp(-y / 26) - 0.16 * clamp(down - 0.5));
  }, p.ground, { grain: 0.34, seed: 40 + p.seed });
  c.drawImage(picture, -LEFT, HORIZON);
  // the drive comes towards us
  const drive = [[1094, HORIZON + 34], [1250, HORIZON + 34], [1900, H + TOP], [380, H + TOP]];
  form(c, drive, rgba(p.path, p.winter ? 0.5 : 0.85), sh(0, HORIZON + 20, 0, 800, p.ground[1][1], 0.7), sh(1800, 900, 1300, 760, p.ground[0][1], 0.5));
  if (p.winter) {
    for (const side of [-1, 1]) { // the tracks of its tyres in the snow
      const far = 1172 + side * 26;
      const near = 1180 + side * 312;
      form(c, [[far - 7, HORIZON + 40], [far + 7, HORIZON + 40], [near + 44, 872], [near - 44, 872]], rgba(p.ground[0][1], 0.62), sh(near, 900, near - side * 30, 700, p.ground[1][1], 0.4));
    }
  }
}

/** One of the five pictures, a little larger than the frame, so that the camera can move */
export const place = (index) => art(`school ${index}`, WIDE, HIGH, (c) => {
  const p = YEAR[index];
  c.translate(LEFT, TOP);
  c.drawImage(plate(WIDE, HORIZON + TOP + 60, (x, y) => {
    const low = clamp(y / (HORIZON + TOP));
    const glow = Math.exp(-((Math.hypot(x - LEFT - 460, (y - TOP - 610) * 1.6) / 760) ** 1.8));
    return 0.06 + 0.64 * low ** 1.7 + 0.3 * glow;
  }, p.sky, { grain: 0.3, seed: 30 + index }), -LEFT, -TOP);
  if (p.night) {
    const random = prng(8);
    for (let i = 0; i < 90; i++) form(c, circlePts(random() * W, random() * 380, 1 + 1.6 * random(), 10), rgba(P.c0, 0.35 + 0.5 * random()));
  }
  c.save();
  c.translate(-LEFT, 0);
  hills(c, HORIZON + 14, WIDE, p.hills, 11);
  c.restore();
  ground(c, p);
  school(c, p);
  // two trees: one behind the sign, a big one at the right edge
  const lit = p.winter ? '#c3cdf6' : '#c79a8a';
  const bark = p.night ? '#0d1240' : p.winter ? '#2a2460' : '#4b3350';
  for (const [x, y, h, seed] of [[96, 716, 560, 3], [1742, 768, 720, 8]]) {
    form(c, (q) => q.ellipse(x + 50, y + 4, h * 0.2, 11, 0, 0, 7), rgba(p.ground[0][1], 0.55));
    bareTree(c, x, y, h, { seed, colour: bark, lit, snowy: p.winter ?? 0, levels: p.winter ? 6 : 3 });
    if (p.leaves) {
      if (h > 600) crown(c, x - h * 0.44, y - h * 0.47, h * 0.12, h * 0.09, p.leaves, { seed: 2, count: 420, size: 11 }); // the low branch
      crown(c, x, y - h * 0.68, h * 0.37, h * 0.32, p.leaves, { seed, count: h > 600 ? 2600 : 1500, size: h > 600 ? 12 : 9.5 });
    }
    if (p.night) { // a string of lamps in the branches
      const random = prng(seed);
      for (let i = 0; i < 46; i++) {
        const [px, py] = [x + (random() - 0.5) * h * 0.62, y - h * (0.42 + 0.5 * random())];
        form(c, circlePts(px, py, 11, 18), rgba(P.g2, 0.28));
        form(c, circlePts(px, py, 4.4, 14), P.g0);
      }
    }
  }
  if (p.leaves) {
    const random = prng(9);
    for (let i = 0; i < (p.month === 'JULY' ? 0 : 260); i++) { // what has already come down
      const [px, py] = [random() * W, 690 + 390 * random() ** 1.4];
      const size = 4 + 12 * ((py - 640) / 440);
      c.fillStyle = p.leaves[1 + Math.floor(random() * 4)];
      c.beginPath();
      c.ellipse(px, py, size, size * 0.34, random() * 0.8 - 0.4, 0, 7);
      c.fill();
    }
  }
  sign(c, p);
}, 1);

/** Draws a season over the whole frame */
export const showPlace = (c, index) => c.drawImage(place(index), -LEFT, -TOP, WIDE, HIGH);
export const seasonOf = (index) => YEAR[index];
