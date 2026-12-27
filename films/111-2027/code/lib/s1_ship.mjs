// A ship in a bottle, drawn as a thing one can hold: yours with three masts, and the ones the machine makes, each larger and with more sails.
import { blob, clamp, form, halo, limb, mix, orb, P, prng, rgba, s2, sh } from '../../../../bausatz/index.mjs';
import { smooth } from './passage.mjs';
import { step } from './s1_teile.mjs';

/** The bottle lies on its side, its neck to the right. Origin = middle of the body, units: the body has a radius of 300, the lip ends at 760 */
export const BOTTLE = { left: -760, right: 300, r: 300, neck: 84, mouth: 760, sea: 176 };
export const glass = (c) => {
  c.moveTo(-706, -300);
  c.lineTo(250, -300);
  c.bezierCurveTo(410, -300, 420, -84, 560, -84);
  c.lineTo(716, -84);
  c.lineTo(716, 84);
  c.lineTo(560, 84);
  c.bezierCurveTo(420, 84, 410, 300, 250, 300);
  c.lineTo(-706, 300);
  c.bezierCurveTo(-752, 300, -760, 262, -760, 230);
  c.lineTo(-760, -230);
  c.bezierCurveTo(-760, -262, -752, -300, -706, -300);
  c.closePath();
};

/** Every ship: masts from the stern (left) to the bow (right): [x, height, number of sails, width of the lowest sail] */
const SHIPS = [
  { l: 560, h: 74, masts: [[-150, 330, 2, 150], [10, 404, 2, 190], [168, 318, 2, 140]], gold: 0 },
  { l: 640, h: 84, masts: [[-190, 350, 3, 156], [0, 424, 3, 196], [180, 356, 3, 150]], gold: 0.35 },
  { l: 740, h: 92, masts: [[-250, 330, 3, 146], [-84, 412, 4, 178], [90, 430, 4, 182], [246, 340, 3, 140]], gold: 0.6 },
  { l: 820, h: 100, masts: [[-300, 340, 4, 150], [-130, 418, 4, 176], [46, 440, 5, 184], [210, 408, 4, 168]], gold: 0.8 },
  { l: 880, h: 108, masts: [[-340, 330, 4, 142], [-190, 410, 5, 164], [-24, 446, 5, 176], [142, 440, 5, 172], [292, 360, 4, 140]], gold: 1 },
];
export const shipOf = (kind) => SHIPS[kind];
/** How much smaller each ship is drawn so that its highest mast just fits under the glass */
export const FITS = SHIPS.map(({ h, masts }) => 424 / (Math.max(...masts.map((m) => m[1])) + 0.9 * h));

/** One square sail with its yard: (0, 0) = middle of the yard. filled = belly of the cloth, light 0..1 shines through it */
export function squareSail(c, w, h, filled, [cloth, lit, dark], open = 1) {
  const high = h * open;
  if (open > 0.03) form(c, (q) => {
    q.moveTo(-w * 0.46, 2);
    q.bezierCurveTo(-w * (0.5 + 0.08 * filled), high * 0.4, -w * (0.55 + 0.06 * filled), high * 0.8, -w * 0.54, high);
    q.quadraticCurveTo(0, high * (1 - 0.2 * filled), w * 0.54, high);
    q.bezierCurveTo(w * (0.55 + 0.1 * filled), high * 0.8, w * (0.5 + 0.12 * filled), high * 0.4, w * 0.46, 2);
    q.closePath();
  }, cloth, sh(-w * 0.62, 0, -w * 0.1, 0, dark, 0.6), sh(w * 0.62, 0, w * 0.1, 0, lit, 0.8), sh(0, high * 1.02, 0, high * 0.55, dark, 0.3));
  form(c, limb([[-w * 0.5, 0], [w * 0.5, 0]], [3.4 + (1 - open) * 5, 3.4 + (1 - open) * 5]), step(cloth, '#5a3228', open));
}

/**
 * The ship: origin = middle of the waterline, bow to the right.
 * up(i) 0..1 = mast i stands (0 = it lies folded back) · set(i) 0..1 = its sails are open · without = index of a sail that somebody else draws: [mast, row], ghost 0..1 = how much of it is already here
 */
export function ship(c, kind, t, { up = () => 1, set = () => 1, without = null, ghost = 0, tones = null, spike = 0 } = {}) {
  const { l, h, masts, gold } = SHIPS[kind];
  const cloth = tones ?? [step('#ffdf9f', '#e9fbff', gold), step('#fff6da', '#ffffff', gold), step('#d98a4e', '#6fc3e0', gold)];
  const wood = ['#5a2f2a', '#f2a860', '#2a1430'];
  const sway = 0.012 * Math.sin(t * 1.1 + kind);
  c.save();
  c.rotate(sway);
  // bowsprit and the triangular sails in front
  const front = masts[masts.length - 1];
  const bow = [l * 0.5 - 6, -h * 0.72];
  const tip = [l * 0.5 + 118, -h * 0.72 - 58];
  form(c, limb([[bow[0] - 50, bow[1] + 12], tip], [6, 2.4]), wood[0], sh(tip[0], tip[1] - 6, bow[0], bow[1] + 8, wood[1], 0.7));
  const standing = up(masts.length - 1);
  const open = set(masts.length - 1);
  if (open > 0.02) for (const [a, b, d] of [[0.86, 0.98, 0.2], [0.6, 0.66, 0.16]]) {
    const top = [front[0] + 8, -h - front[1] * a * standing];
    const foot = [mix(bow[0], tip[0], b), mix(bow[1], tip[1], b)];
    const back = [front[0] + 26 + 60 * d, -h - front[1] * d * standing];
    form(c, (q) => { q.moveTo(...top); q.quadraticCurveTo(mix(top[0], foot[0], 0.62) + 20 * open, mix(top[1], foot[1], 0.42), ...mixAt(top, foot, open)); q.quadraticCurveTo(mix(foot[0], back[0], 0.5), mix(foot[1], back[1], 0.5) + 12, ...mixAt(top, back, open)); q.closePath(); }, cloth[0], sh(foot[0] + 30, foot[1], back[0], back[1], cloth[1], 0.8), sh(back[0] - 20, back[1], foot[0], foot[1], cloth[2], 0.6));
  }
  // masts, one after the other, each with its sails and its pennant
  masts.forEach(([x, high, rows, wide], i) => {
    const lies = 1 - up(i);
    c.save();
    c.translate(x, -h * 0.9);
    c.rotate(-1.42 * lies);
    const real = high + (spike && i === masts.length - 1 ? spike : 0);
    form(c, limb([[0, 10], [0, -real]], [5.4, mix(2.2, 3.4, lies)]), step(wood[0], '#a5654a', lies), sh(8, 0, -2, 0, wood[1], 0.8));
    for (let r = rows - 1; r >= 0; r--) {
      const absent = without && without[0] === i && without[1] === r;
      if (absent && ghost <= 0) continue;
      const share = high / (rows + 0.25);
      const w = wide * mix(1, 0.52, r / Math.max(1, rows - 1) * (rows > 2 ? 1 : 0.55));
      c.save();
      if (absent) c.globalAlpha *= ghost;
      c.translate(2, -20 - share * (r + 1) + 4);
      c.rotate(1.53 * smooth(0.1, 0.8, lies)); // as long as the mast lies, its yards lie along it: like this it went through the neck
      squareSail(c, w, share * 0.9, 0.8 + 0.2 * Math.sin(t * 1.7 + i + r), cloth, set(i, r));
      c.restore();
    }
    const flag = 46 * set(i);
    if (flag > 2) form(c, (q) => { q.moveTo(0, -real); q.quadraticCurveTo(-flag * 0.5, -real - 8 - 5 * Math.sin(t * 3 + i), -flag, -real + 6 + 5 * Math.sin(t * 3 + i + 1)); q.quadraticCurveTo(-flag * 0.5, -real + 6, 0, -real + 14); q.closePath(); }, step('#ff9a3c', '#8df3ff', gold));
    c.restore();
  });
  // the hull
  form(c, (q) => blob(q, [[-l * 0.5, -h * 1.16, 1], [-l * 0.42, -h * 1.1], [-l * 0.3, -h * 0.86], [0, -h * 0.74], [l * 0.34, -h * 0.84], [l * 0.53, -h * 1.04, 1], [l * 0.47, -h * 0.3], [l * 0.38, h * 0.3], [0, h * 0.42], [-l * 0.4, h * 0.34], [-l * 0.47, -h * 0.3]]), wood[0], sh(0, h * 0.5, 0, -h * 0.5, wood[2], 0.85), sh(l * 0.55, -h * 0.6, l * 0.2, -h * 0.4, wood[1], 0.8));
  form(c, limb([[-l * 0.485, -h * 0.72], [-l * 0.28, -h * 0.5], [0, -h * 0.42], [l * 0.32, -h * 0.5], [l * 0.51, -h * 0.74]], [4, 5, 5, 5, 3], 24), step('#ffd48a', '#8df3ff', gold));
  const windows = Math.round(l / 62);
  for (let i = 0; i < windows; i++) { // lit portholes
    const u = (i + 0.5) / windows;
    form(c, (q) => q.arc(mix(-l * 0.4, l * 0.38, u), -h * (0.1 + 0.16 * (2 * u - 1) ** 2), 5.4, 0, 7), step('#ffe2a0', '#c9fbff', gold));
  }
  form(c, (q) => q.roundRect(-l * 0.47, -h * 1.5, l * 0.15, h * 0.44, 6), wood[0], sh(-l * 0.3, -h * 1.3, -l * 0.45, -h * 1.3, wood[1], 0.6));
  c.restore();
}
const mixAt = ([ax, ay], [bx, by], u) => [mix(ax, bx, u), mix(ay, by, u)];

/** The sea of putty: rows of waves, y = height of the water */
function sea(c, y, t, light, cold) {
  const tones = [['#3a5fb0', '#ffd9a0'], ['#24408e', '#e8a06a'], ['#182a6e', '#a0628a']];
  tones.forEach(([base, lit], row) => {
    const at = y + 34 * row;
    form(c, (q) => {
      q.moveTo(-800, at);
      for (let x = -800; x < 640; x += 56) q.quadraticCurveTo(x + 28, at - 17 - 5 * Math.sin(x * 0.03 + row * 2 + t * 0.8), x + 56, at + 2 * Math.sin(x + row));
      q.lineTo(640, 340);
      q.lineTo(-800, 340);
      q.closePath();
    }, base, sh(0, at + 30, 0, at - 14, step(lit, '#c9fbff', cold), 0.65 * light), sh(0, 320, 0, at + 20, '#0d1140', 0.7));
  });
}

/**
 * The bottle with everything in it. Origin = middle of its body.
 * kind = which ship · light 0..1 the lamp in it · cold 0 = warm light (yours), 1 = the light of the machine · dusty 0..1 dust of years on the glass
 * inside(c) = drawn behind the front glass, over the ship · thread(c) likewise · shipToo = false: only glass and sea
 */
export function bottle(c, kind, t, { light = 1, cold = 0, dusty = 0, inside = null, up, set, without, ghost, spike = 0, shipToo = true, cork = false, back = true } = {}) {
  const warm = step('#ffb35c', '#7fe6f6', cold);
  if (back) {
    form(c, glass, step('#2c1c5a', '#143a70', cold), orb(-120, 40, 760, warm, 0.55 * light));
    c.save();
    c.beginPath();
    glass(c);
    c.clip();
    halo(c, -80, 60, 620, warm, 0.75 * light, { grain: 0.35 });
    halo(c, -60, 130, 330, step('#fff0c4', '#e6ffff', cold), 0.6 * light, { grain: 0.3 });
    c.restore();
  }
  c.save();
  c.beginPath();
  glass(c);
  if (spike) c.rect(560, -400, 1200, 800);
  c.clip();
  if (shipToo) {
    c.save();
    c.translate(-130, BOTTLE.sea);
    c.scale(FITS[kind], FITS[kind]);
    ship(c, kind, t, { up, set, without, ghost, spike });
    c.restore();
  }
  inside?.(c);
  sea(c, BOTTLE.sea - 6, t, light, cold);
  c.restore();
  // the front of the glass: its edges catch the light, a long shine lies on top
  form(c, glass, null, sh(0, -310, 0, -238, step('#ffe9c8', '#d9fbff', cold), 0.5), sh(0, 316, 0, 226, step('#3a1c50', '#0d2a5e', cold), 0.75), sh(-772, 0, -700, 0, step('#ffd9a8', '#bff6ff', cold), 0.55));
  form(c, (q) => { q.moveTo(-640, -262); q.bezierCurveTo(-420, -276, 40, -276, 232, -258); q.bezierCurveTo(330, -244, 372, -196, 408, -140); q.bezierCurveTo(350, -196, 300, -226, 214, -234); q.bezierCurveTo(20, -250, -420, -250, -628, -232); q.closePath(); }, rgba('#fffaf0', 0.5), sh(-660, 0, -300, 0, '#fffaf0', 0));
  form(c, limb([[-716, -190], [-728, -40], [-716, 120]], [2, 9, 2], 14), rgba('#fffaf0', 0.45));
  form(c, limb([[520, -60], [620, -62], [706, -62]], [2, 6, 2], 10), rgba('#fffaf0', 0.55));
  const edge = step('#ffd9b0', '#c9f6ff', cold);
  form(c, limb([[250, -299], [330, -286], [392, -226], [432, -150], [486, -98], [560, -83], [712, -83]], [1, 3, 3.6, 3.4, 3.2, 3, 3], 40), rgba(edge, 0.75));
  form(c, limb([[250, 299], [330, 286], [392, 226], [432, 150], [486, 98], [560, 83], [712, 83]], [1, 3, 3.6, 3.4, 3.2, 3, 3], 40), rgba(edge, 0.42));
  form(c, (q) => { q.moveTo(560, -84); q.lineTo(716, -84); q.lineTo(716, 84); q.lineTo(560, 84); q.bezierCurveTo(500, 60, 500, -60, 560, -84); q.closePath(); }, null, sh(0, -96, 0, -30, edge, 0.35), sh(0, 100, 0, 40, step('#160c38', '#0a1c4a', cold), 0.6));
  if (dusty > 0) {
    const random = prng(12);
    form(c, (q) => { q.moveTo(-690, -301); q.lineTo(246, -301); q.bezierCurveTo(330, -300, 372, -262, 402, -214); q.bezierCurveTo(330, -262, 260, -276, 200, -274); q.bezierCurveTo(-100, -262, -420, -270, -690, -272); q.closePath(); }, rgba('#cbb9d8', 0.55 * dusty), sh(0, -262, 0, -290, '#6a5a90', 0.5));
    for (let i = 0; i < 90; i++) {
      const [x, y] = [-700 + 930 * random(), -286 + 60 * random() ** 2 + 3];
      c.fillStyle = rgba('#e6d9ee', 0.5 * dusty * random());
      c.beginPath();
      c.arc(x, y, 1.5 + 3 * random(), 0, 7);
      c.fill();
    }
  }
  // the lip
  form(c, (q) => q.roundRect(700, -102, 60, 204, 24), step('#7a4a78', '#2f7aa8', cold), sh(0, 110, 0, -20, step('#2c1650', '#0d2a5e', cold), 0.8), sh(700, 0, 744, 0, step('#ffd9a8', '#c9fbff', cold), 0.5), sh(0, -110, 0, -70, '#fff6e6', 0.7));
  if (cork) form(c, (q) => q.roundRect(736, -76, 90, 152, 14), '#b9794a', sh(0, 80, 0, -30, '#5a2f3a', 0.8), sh(0, -80, 0, -40, '#ffd9a0', 0.7));
}

/** The wooden cradle it lies in, with a plate of brass that carries words */
export function cradle(c, { label = 1, text = null, lit = 1 } = {}) {
  for (const x of [-470, 90]) form(c, (q) => blob(q, [[x - 118, 392, 1], [x - 128, 216, 1], [x - 60, 298], [x, 312], [x + 60, 298], [x + 128, 216, 1], [x + 118, 392, 1]]), '#4a2540', sh(0, 400, 0, 250, '#1d0d30', 0.8), sh(x + 130, 260, x + 60, 300, '#e8a06a', 0.6 * lit));
  form(c, (q) => q.roundRect(-730, 326, 1060, 100, 14), '#5a2c44', sh(0, 440, 0, 350, '#1d0d30', 0.85), sh(0, 322, 0, 346, '#f0b070', 0.8 * lit));
  form(c, (q) => q.roundRect(-520, 336, 640, 80, 10), step('#4a2a48', '#e8b25e', label), sh(-520, 330, -100, 400, step('#5a3458', '#fff0c4', label), 0.8), sh(140, 430, -60, 360, step('#2c1636', '#8a4f2c', label), 0.7));
  text?.(c);
}
void s2; void clamp; void P;
