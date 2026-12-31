// Part 1b, rows 1.35 to 1.68: the places and things that only this part needs. The scenes are in scenes/s1b.mjs, the mountain ridge in lib/ridge.mjs.
//
//   1 · backstage and Moscow (1.35 to 1.39)      2 · the contract and the phone (1.40 to 1.43)     3 · the doormat (1.44 to 1.49)
//   4 · the giant made of glass (1.50, 1.51)     5 · the laundry robot (1.52 to 1.56, 1.62)        6 · the notepad (1.57)
//   7 · sofa, bathroom, tub (1.61 to 1.64)       8 · threads and hands (1.65 to 1.68)
import { art, bk, blob, castShadow, circlePts, clamp, dress, flatLook, form, H, halo, handShape, limb, lin, memo, mix, mixHex, orb, orbIn, osc, P, personF, personS, plate, prng, rgba, s2, scaled, scrawl, sh, soft, spline, stage, trace, type, W, widthOf, withUnit } from '../../../../bausatz/index.mjs';
import { joint } from '../../../../bausatz/person-parts.mjs';
import { aim, hand, mixPose, POSE as HAND } from './hands.mjs';
import { phone } from './hands_props.mjs';
import * as home from './home.mjs';
import { ridge, ridgeAt } from './ridge.mjs';
import { page } from './home_stage.mjs';
import { DOOR, PERSON, SHELL, WHO } from './look.mjs';
import { chestDoor, giant, giantAt, pilot, pilotAt, POSE, RUNG, thread, threadAt } from './robot.mjs';

const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const full = box(-60, -60, W + 60, H + 60);
/** A slab with its light: rims on the left, on the right and on top, shadow in the middle. rim = [left, right, top] 0..1 */
function slab(c, x0, y0, x1, y1, r, [base, dark, lit], { rim = [1, 1, 1], deep = 0.95, soft: reach = 0.24 } = {}) {
  const w = x1 - x0;
  form(c, (q) => q.roundRect(x0, y0, w, y1 - y0, r), base,
    sh(0, y1 + 10, 0, mix(y1, y0, 0.95), dark, deep),
    sh(x0 - 4, 0, x0 + reach * w * 0.5, 0, lit, rim[0]), sh(x1 + 4, 0, x1 - reach * w * 0.5, 0, lit, rim[1]),
    sh(0, y0 - 4, 0, y0 + 0.12 * (y1 - y0), lit, 0.8 * rim[2]));
}

/** Everything outside the light sinks into the dark, like darkness() of the hook, with flat pools: spots = [[x, y, rx, ry, how much], …] */
function veil(ctx, spots, { dark = 0.7, colour = '#0a0a30' } = {}) {
  if (dark <= 0) return;
  const [picture, c] = page('s1b veil');
  c.fillStyle = colour;
  c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'destination-out';
  for (const [x, y, rx, ry, much = 1] of spots) {
    c.setTransform(1, 0, 0, ry / rx, 0, y - (y * ry) / rx);
    orb(x, y, rx, '#000000', much, 0.45)(c);
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save();
  ctx.globalAlpha *= dark;
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
}

// ═════════════════════════ 1 · backstage and Moscow ═════════════════════════

/** Who hides behind the four robots, who stands in the crowd. Nobody of them comes back later, all wear dark tones */
const CROWD = [
  dress('plum', 'light', { hair: '#3a2230' }), dress(['#4a4a86', '#ffe0a0', '#1f1d4a'], 'tan', { hair: '#1c1636' }), dress(['#6a4468', '#ffd994', '#2c1a3c'], 'light', { hair: '#5b4032' }),
  dress('slate', 'brown', { hair: '#1b1230' }), dress(['#2f4a7d', '#ffe0a0', '#14224a'], 'deep', { hair: '#120f26' }), dress('indigo', 'light', { hair: '#7a5a3a' }), dress(['#5a3a5e', '#ffd994', '#281736'], 'tan', { hair: '#2a1a2e' }),
];
const HAT_COLOURS = [['#5b4a7c', '#2a1c48', '#ffe2a0'], ['#7a5a52', '#38203a', '#ffe2a0'], ['#3f5490', '#1a2350', '#ffe2a0'], ['#8a6a86', '#432a50', '#ffe2a0'], ['#4a3a66', '#1e1438', '#ffe2a0']];
/** Hats of 1959, origin in the middle of the head, in the units of personF: 'felt' with a brim, 'scarf' tied under the chin, 'fur' with flaps, 'cap' */
function hat(c, kind, [base, dark, lit], { l = 0.6, r = 0.6, behind = true } = {}) {
  const light = (x0, x1, y0, y1) => [sh(0, y1 + 8, 0, mix(y1, y0, 0.7), dark, 0.85), sh(x0 - 3, 0, x0 + 0.3 * (x1 - x0), 0, lit, l), sh(x1 + 3, 0, x1 - 0.3 * (x1 - x0), 0, lit, r)];
  if (kind === 'felt') {
    form(c, (q) => blob(q, [[-58, -18], [-55, -66], [-44, -98], [-16, -90], [0, -84], [16, -90], [44, -98], [55, -66], [58, -18]]), base, ...light(-58, 58, -98, -18));
    form(c, box(-62, -38, 62, -20), dark);
    form(c, (q) => q.ellipse(0, -18, 104, 20, 0, 0, 7), mixHex(base, dark, 0.3), sh(0, -40, 0, -10, lit, 0.35 * Math.max(l, r)), sh(-108, 0, -60, 0, lit, l), sh(108, 0, 60, 0, lit, r));
  } else if (kind === 'scarf') {
    form(c, (q) => blob(q, [[0, -76], [48, -62], [69, -14], [64, 44], [36, 82], [-36, 82], [-64, 44], [-69, -14], [-48, -62]]), base, ...light(-69, 69, -76, 82), sh(0, 70, 0, 20, dark, 0.5));
    if (behind) for (const side of [-1, 1]) form(c, (q) => blob(q, [[0, 60], [side * 34, 98], [side * 12, 122]]), mixHex(base, dark, 0.3), sh(side * 40, 0, side * 10, 0, lit, side < 0 ? l : r));
    for (const [x, y] of [[-30, -34], [6, -50], [34, -20], [-44, 8], [-8, 0], [24, 24], [-22, 44]]) form(c, circlePts(x, y, 6, 12), rgba(lit, 0.35));
  } else if (kind === 'fur') {
    for (const side of [-1, 1]) form(c, (q) => blob(q, [[side * 40, -30], [side * 76, -20], [side * 78, 30], [side * 60, 50], [side * 46, 26]]), base, sh(side * 84, 0, side * 50, 0, lit, side < 0 ? l : r));
    form(c, (q) => blob(q, [[-74, -30], [-70, -74], [-36, -100], [0, -104], [36, -100], [70, -74], [74, -30], [40, -18], [0, -14], [-40, -18]]), base, ...light(-76, 76, -104, -14), orbIn(0, -60, 90, dark, 0.5));
  } else {
    form(c, (q) => blob(q, [[-62, -20], [-72, -50], [-50, -82], [0, -90], [54, -80], [72, -46], [62, -20], [0, -12]]), base, ...light(-72, 72, -90, -14));
  }
}

const RIM = '#ffe9ad';
const LIMELIGHT = [960, 560];
const WOOD = ['#8f5f45', '#3a1f42', RIM];
const CARD = ['#b08a66', '#4a2c4e', RIM];
const TIN = ['#7079b0', '#2a2560', RIM];
const CHROME = ['#8d98d4', '#2b2c70', '#fff6d8'];
/** The four on the show stage from behind, feet at 0, 530 high. twitch 0..1 = the right arm jerks up to the head. Every back has a hole for an arm at HOLE */
const HOLE = [0, -306];
const hole = (c) => {
  form(c, (q) => q.ellipse(...HOLE, 47, 41, 0, 0, 7), '#120b30', sh(0, HOLE[1] + 44, 0, HOLE[1] + 8, '#4a3a7a', 0.7));
  c.strokeStyle = rgba(RIM, 0.55);
  c.lineWidth = 3;
  c.beginPath();
  c.ellipse(...HOLE, 47, 41, 0, 2.7, 6.7);
  c.stroke();
};
/** An arm of a show robot in two pieces: angle of the shoulder and of the elbow, 0 = hangs */
function swung(c, x, y, lower, bend, long, draw) {
  c.save();
  c.translate(x, y);
  c.rotate(lower);
  draw(c, 0);
  c.translate(0, long);
  c.rotate(bend);
  draw(c, 1);
  c.restore();
}
const bolts = (c, points, r = 4) => { for (const [x, y] of points) form(c, circlePts(x, y, r, 12), '#d9d0ee', sh(x, y + r, x, y - r, '#4a4280', 0.8)); };
const SHOW = [
  function wooden(c, { nudge = 0 }) {
    for (const s of [-1, 1]) {
      slab(c, s * 66 - 27, -170, s * 66 + 27, -96, 6, WOOD);
      slab(c, s * 66 - 22, -100, s * 66 + 22, -24, 6, WOOD);
      slab(c, s * 70 - 40, -30, s * 70 + 40, 4, 8, WOOD);
      swung(c, s * 134, -384, -s * (0.08 + 0.05 * nudge), s * 0.06, 98, (q, part) => slab(q, -21, 0, 21, part ? 92 : 104, 10, WOOD));
    }
    slab(c, -118, -402, 118, -166, 10, WOOD);
    for (const y of [-352, -302, -252, -206]) form(c, box(-118, y, 118, y + 3), rgba('#2a1438', 0.55));
    for (const [x, y] of [[-70, -328], [54, -230], [82, -376]]) form(c, (q) => q.ellipse(x, y, 13, 6, 0.1, 0, 7), rgba('#4a2636', 0.6));
    slab(c, -22, -424, 22, -398, 4, WOOD);
    slab(c, -72, -530, 72, -418, 12, WOOD);
    for (const y of [-492, -456]) form(c, box(-72, y, 72, y + 3), rgba('#2a1438', 0.5));
    for (const s of [-1, 1]) slab(c, s * 82 - 13, -492, s * 82 + 13, -452, 6, WOOD);
  },
  function cardboard(c, { twitch = 0 }) {
    for (const s of [-1, 1]) {
      slab(c, s * 62 - 34, -176, s * 62 + 34, -14, 3, CARD);
      slab(c, s * 68 - 44, -30, s * 68 + 44, 4, 3, CARD);
    }
    const arm = (q, part) => { slab(q, -26, -4, 26, part ? 88 : 104, 14, CARD); for (let y = 12; y < 90; y += 16) form(q, box(-26, y, 26, y + 3), rgba('#4a2c4e', 0.4)); };
    swung(c, -146, -396, 0.1, -0.08, 100, arm);
    swung(c, 146, -396, mix(-0.1, -2.05, twitch), mix(0.08, -1.05, twitch), 100, arm);
    slab(c, -134, -420, 134, -162, 3, CARD);
    form(c, [[-134, -420], [-40, -420], [-58, -372], [-140, -378]], '#c9a37c', sh(-140, 0, -90, 0, RIM, 0.9), sh(0, -372, 0, -400, '#6a4458', 0.6));
    form(c, [[134, -420], [40, -420], [58, -372], [140, -378]], '#c9a37c', sh(140, 0, 90, 0, RIM, 0.9), sh(0, -372, 0, -400, '#6a4458', 0.6));
    form(c, box(-19, -420, 19, -162), rgba('#e9cfa0', 0.5), sh(0, -160, 0, -330, '#6a4458', 0.6));
    c.save();
    c.translate(0, -424);
    c.rotate(0.05 * twitch);
    slab(c, -82, -106, 82, 0, 3, CARD);
    form(c, box(-15, -106, 15, 0), rgba('#e9cfa0', 0.45));
    c.restore();
  },
  function tin(c, { nudge = 0 }) {
    for (const s of [-1, 1]) {
      slab(c, s * 56 - 29, -186, s * 56 + 29, -20, 12, TIN);
      form(c, box(s * 56 - 31, -110, s * 56 + 31, -98), '#4a5096');
      slab(c, s * 62 - 42, -30, s * 62 + 42, 4, 14, TIN);
      swung(c, s * 128, -388, -s * (0.12 + 0.06 * nudge), s * 0.16, 98, (q, part) => { slab(q, -21, 0, 21, 102, 18, TIN); if (part) form(q, circlePts(0, 98, 24, 24), '#5a62a4', sh(-26, 0, 0, 0, RIM, 0.8)); });
    }
    slab(c, -110, -404, 110, -170, 30, TIN, { soft: 0.5 });
    bolts(c, [-88, -44, 0, 44, 88].flatMap((x) => [[x, -388], [x, -188]]));
    form(c, box(-110, -374, 110, -370), rgba('#1c1850', 0.6));
    slab(c, -30, -426, 30, -398, 4, TIN);
    slab(c, -66, -520, 66, -420, 40, TIN, { soft: 0.6 });
    form(c, [[-18, -512], [18, -512], [4, -556 + 26], [-4, -530]], '#5a62a4');
    for (const s of [-1, 1]) slab(c, s * 70 - 12, -484, s * 70 + 12, -450, 6, TIN);
  },
  function chrome(c, { nudge = 0 }) {
    for (const s of [-1, 1]) {
      slab(c, s * 54 - 32, -190, s * 54 + 32, -24, 30, CHROME, { soft: 0.7 });
      slab(c, s * 60 - 45, -32, s * 60 + 45, 4, 18, CHROME, { soft: 0.6 });
      form(c, circlePts(s * 118, -380, 37, 40), CHROME[0], sh(s * 160, 0, s * 110, 0, CHROME[2], 1), sh(0, -336, 0, -384, CHROME[1], 0.8));
      swung(c, s * 132, -374, -s * (0.1 + 0.05 * nudge), s * 0.2, 96, (q) => slab(q, -22, 0, 22, 104, 22, CHROME, { soft: 0.8 }));
    }
    form(c, (q) => blob(q, [[-106, -404], [106, -404], [112, -300], [82, -172], [-82, -172], [-112, -300]]), CHROME[0], sh(0, -160, 0, -330, CHROME[1], 0.9), sh(-116, 0, -56, 0, CHROME[2], 1), sh(116, 0, 56, 0, CHROME[2], 1));
    for (const x of [-52, 52]) form(c, box(x - 3, -392, x + 3, -190), rgba('#fff6d8', 0.4));
    form(c, (q) => q.ellipse(0, -462, 72, 68, 0, 0, 7), CHROME[0], sh(0, -390, 0, -470, CHROME[1], 0.9), sh(-76, 0, -30, 0, CHROME[2], 1), sh(76, 0, 30, 0, CHROME[2], 1));
    form(c, box(-73, -470, 73, -464), rgba('#2b2c70', 0.7));
    slab(c, -4, -560, 4, -524, 3, CHROME);
    form(c, circlePts(0, -566 + 6, 10, 20), CHROME[2]);
    collar(c);
  },
];
/** The golden sheet collar of the last one: it becomes the dome. Middle at COLLAR, in his units */
const COLLAR = [0, -404];
const collar = (c) => {
  const ribs = 9;
  for (let i = 0; i < ribs; i++) {
    const at = (k, r, y) => { const a = Math.PI * (k / ribs - 0.5); return [r * Math.sin(a), COLLAR[1] + y - 0.24 * r * Math.cos(a) + 20]; };
    const quad = [at(i, 60, -16), at(i + 1, 60, -16), at(i + 1, 122, 34), at(i, 122, 34)];
    form(c, [quad[0], quad[1], quad[2]], ['#e9b24a', '#c98a36'][i % 2], sh(0, -430, 0, -380, '#fff0b4', 0.7));
    form(c, [quad[0], quad[2], quad[3]], ['#b9782f', '#f0c35c'][i % 2], sh(0, -360, 0, -400, '#7a4428', 0.7));
  }
};

const BACKSTAGE = { floor: 640, robots: [[330, 780], [738, 780], [1152, 780], [1590, 780]] };
/** What stands still backstage: the light of the show in front of the four, boards, curtains */
const backstagePlace = () => art('s1b backstage 1', W + 120, H + 120, (c) => {
  c.translate(60, 60);
  const glow = (x, y) => Math.exp(-((Math.hypot((x - 60 - LIMELIGHT[0]) * 0.62, y - 60 - LIMELIGHT[1]) / 520) ** 1.7));
  c.drawImage(plate(W + 120, H + 120, (x, y) => 0.08 + 0.92 * glow(x, y), [[0, '#2a1a52'], [0.3, '#6b4a8c'], [0.6, '#e09a5c'], [0.84, '#ffd985'], [1, '#fff6d2']], { grain: 0.17, seed: 3 }), -60, -60);
  // the hall behind the light: rows of seats and heads, only a hint
  for (let row = 0; row < 3; row++) for (let i = 0; i < 26; i++) {
    const [x, y] = [30 + i * 76 + (row % 2) * 38, 560 + row * 26];
    form(c, (q) => q.ellipse(x, y, 17, 21, 0, 0, 7), rgba('#c77f58', 0.3 + 0.1 * row));
    form(c, (q) => q.ellipse(x, y + 42, 34, 28, 0, 0, 7), rgba('#c77f58', 0.3 + 0.1 * row));
  }
  // the lamps at the edge of the stage
  for (let i = 0; i < 13; i++) {
    const x = 90 + i * 145;
    halo(c, x, 640, 90, '#fff2c0', 0.8, { grain: 0.2 });
    form(c, (q) => q.arc(x, 646, 24, Math.PI, 0), '#4a2c5e', sh(0, 618, 0, 646, '#c98a6a', 0.7));
  }
  // boards, running towards us
  c.drawImage(plate(W + 120, H - BACKSTAGE.floor + 60, (x, y) => clamp(1 - (y / 440) ** 0.62) * (0.5 + 0.5 * glow(x, 600)), [[0, '#1c1040'], [0.35, '#4a2f6a'], [0.7, '#b8755a'], [1, '#ffd58a']], { grain: 0.2, seed: 4 }), -60, BACKSTAGE.floor);
  for (let i = -16; i <= 16; i++) {
    const at = (y) => 960 + i * 64 * (1 + (y - 640) / 210);
    form(c, [[at(640) - 1, 640], [at(640) + 1, 640], [at(1140) + 4, 1140], [at(1140) - 4, 1140]], rgba('#1c1040', 0.6));
  }
});
const wing = (side) => soft(`s1b wing ${side}`, 420, 1300, (c) => {
  for (let i = 0; i < 5; i++) {
    const x = side < 0 ? 300 - i * 72 : 120 + i * 72;
    form(c, (q) => blob(q, [[x - 46, -40, 1], [x + 46, -40, 1], [x + 40, 600], [x + 52, 1290, 1], [x - 52, 1290, 1], [x - 40, 600]]), '#33194e', sh(x - side * 50, 0, x + side * 14, 0, '#d9805c', i ? 0.45 : 0.95), sh(x + side * 50, 0, x - side * 6, 0, '#120a2c', 0.9));
  }
}, 10);

const valance = () => soft('s1b valance', W + 120, 260, (c) => {
  for (let i = 0; i < 9; i++) {
    const x = i * 250 - 60;
    form(c, (q) => blob(q, [[x - 20, -40, 1], [x + 280, -40, 1], [x + 275, 110], [x + 205, 172], [x + 130, 188 + 12 * (i % 2)], [x + 50, 172], [x - 15, 110]]), '#3a1c54', sh(0, 200, 0, 110, '#e08a5c', 0.8), sh(x + 290, 0, x + 180, 0, '#140a2e', 0.8), sh(x - 30, 0, x + 60, 0, '#140a2e', 0.6));
  }
}, 8);

/** Somebody who sits on a crate behind a robot with one arm in its back. x, y = feet, face = 1 looks to the right. other = where the free hand is, in px */
function puppeteer(ctx, t, { x, y, h, look, hair, face, into, scratch = 0, nudge = 0 }) {
  const k = h / 1000;
  form(ctx, box(x - face * 150 * k - 82 * k, y - 250 * k, x - face * 150 * k + 118 * k, y), '#4a2f5c', sh(0, y + 6, 0, y - 180 * k, '#1c1040', 0.9), sh(0, y - 256 * k, 0, y - 214 * k, '#e8a56c', 0.9));
  const body = { t, look, hair, sit: 1, bow: 0.14, arms: 'none', flip: face < 0, l: face > 0 ? 0.25 : 1, r: face > 0 ? 1 : 0.25, shade: 0.75, nod: 0.12 + 0.08 * Math.sin(t * 1.3 + x) };
  const shoulder = [x + face * (-30 + 34) * k, y - (764 - 214) * k];
  // the far arm goes into the robot, up to the shoulder
  const sleeve = (from, to, bend, wide, near) => {
    const elbow = joint(from, to, 168 * k, 160 * k, bend);
    form(ctx, limb([from, elbow, to], [wide * k, 0.9 * wide * k, 0.66 * wide * k]), near ? look.coat[0] : mixHex(look.coat[0], look.coat[2], 0.35),
      sh(0, Math.max(from[1], to[1]) + 40 * k, 0, Math.min(from[1], to[1]) - 10 * k, look.coat[2], 0.75), sh(0, Math.min(from[1], elbow[1], to[1]) - 60 * k, 0, Math.min(from[1], elbow[1], to[1]) + 6 * k, look.coat[1], 0.9));
  };
  sleeve([shoulder[0] + face * 14 * k, shoulder[1] - 6 * k], [into[0] - face * 6, into[1] + 3 * Math.sin(5 * t) * nudge], face, 47, false);
  personS(ctx, x, y, h, body);
  const rest = [x + face * 150 * k, y - 330 * k + 3 * Math.sin(t * 1.1 + x)];
  const head = [x + face * 26 * k + 7 * k * Math.sin(17 * t) * scratch, y - 806 * k];
  const free = [mix(rest[0], head[0], scratch), mix(rest[1], head[1], scratch) - 40 * k * Math.sin(Math.PI * scratch)];
  sleeve([shoulder[0] - face * 8 * k, shoulder[1]], free, face * mix(1, 1, scratch), 50, true);
  scaled(ctx, free[0], free[1], k, (c) => handShape(c, look, 0, 0, mix(0.4, -1.9, scratch) * 1, face, 1.05, -1), 0, face < 0);
}

/** 1.35: four show robots from behind, a person hides behind each. scratch 0..1 = the second one scratches his head and his robot does it too, a moment later (twitch) · near = move of the camera 0..1 */
export function backstage(ctx, t, { scratch = 0, twitch = 0, near = 0 } = {}) {
  const push = 1 + 0.035 * near;
  scaled(ctx, 960, 780, push, (c) => {
    c.translate(-960, -780);
    c.drawImage(backstagePlace(), -60, -60);
    for (let i = 0; i < 26; i++) { // dust in the light
      const r = prng(50 + i);
      const [x, y] = [r() * W, 90 + r() * 520];
      form(c, circlePts(x + 26 * Math.sin(0.3 * t + i), y + 18 * Math.sin(0.41 * t + 2 * i), 1.6 + 2 * r(), 10), rgba('#fff6d2', 0.5));
    }
    BACKSTAGE.robots.forEach(([x, y], i) => { // long shadows run towards us, away from the light
      const lean = (x - LIMELIGHT[0]) * 0.42;
      form(c, (q) => blob(q, [[x - 96, y - 4, 1], [x + 96, y - 4, 1], [x + 150 + lean, y + 210], [x + 120 + lean * 1.3, y + 330, 1], [x - 120 + lean * 1.3, y + 330, 1], [x - 150 + lean, y + 210]]), rgba('#1a0e3a', 0.62), sh(0, y + 330, 0, y + 60, '#1a0e3a', 0.7));
    });
    const nudge = (i) => Math.sin(1.7 * t + 2.2 * i) + 0.5 * Math.sin(3.9 * t + i);
    BACKSTAGE.robots.forEach(([x, y], i) => scaled(c, x, y, 1, (q) => {
      q.rotate(0.008 * nudge(i));
      SHOW[i](q, { nudge: nudge(i), twitch: i === 1 ? twitch : 0 });
      hole(q);
    }));
    const LOOKS = [CROWD[2], CROWD[4], CROWD[0], CROWD[3]];
    BACKSTAGE.robots.forEach(([x, y], i) => {
      const face = i % 2 ? -1 : 1;
      puppeteer(c, t + 3 * i, { x: x - face * 146, y: y + 96, h: 500, look: LOOKS[i], hair: ['short', 'bun', 'bob', 'short'][i], face, into: [x + HOLE[0] + 4 * nudge(i), y + HOLE[1] + 6], scratch: i === 1 ? scratch : 0, nudge: 1 });
    });
  });
  ctx.drawImage(valance(), -60 + osc(t, 6, 3), -70 - 20 * near, W + 120, 260);
  ctx.drawImage(wing(-1), -262 - 30 * near + osc(t, 5, 1), -100, 420, 1300);
  ctx.drawImage(wing(1), 1768 + 30 * near + osc(t, 5, 2), -100, 420, 1300);
}

// ── 1.36, 1.37 · the golden dome ──
/** The hall in metres. yh = where the horizon lies: 900 = we look up into the dome, 430 = down onto the floor. Everything moves with it */
const HALL = { x: 0, h: 2.1, d: 9, f: 1500 };
const MIRROR = { x: 1.9, wide: 8.2, high: 4.6, y: 0.35, Z: 12 };
const hallStage = (yh) => stage({ ...HALL, yh });
/** The places of its panels: a net of triangles on a ball, [a, b, c] in metres */
const panels = () => memo('s1b dome panels', () => {
  const g = (1 + Math.sqrt(5)) / 2;
  const unit = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
  const tilt = ([x, y, z]) => { const [c, s] = [Math.cos(0.36), Math.sin(0.36)]; const [c2, s2_] = [Math.cos(0.2), Math.sin(0.2)]; const [y1, z1] = [y * c - z * s, y * s + z * c]; return [x * c2 + z1 * s2_, y1, z1 * c2 - x * s2_]; };
  const corners = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map((v) => tilt(unit(v)));
  let faces = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]].map((f) => f.map((i) => corners[i]));
  for (let round = 0; round < 3; round++) {
    faces = faces.flatMap(([a, b, c]) => {
      const half = (p, q) => unit(p.map((v, i) => v + q[i]));
      const [ab, bc, ca] = [half(a, b), half(b, c), half(c, a)];
      return [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]];
    });
  }
  const R = [16.5, 13.2, 16.5];
  const placed = faces.map((face) => face.map(([x, y, z]) => [x * R[0], y * R[1] + 0.4, z * R[2] + 2]));
  return placed.filter((face) => face.every(([, y, z]) => y > 0.9 && z > -5.6));
});
/** One panel in the picture: two facets, lit from the top right. points = its three corners in px, key = a number of its own */
function panel(c, [a, b, d], key, size) {
  const r = prng(900 + key);
  const middle = [(a[0] + b[0] + d[0]) / 3, (a[1] + b[1] + d[1]) / 3];
  const glow = clamp(1 - Math.hypot(middle[0] - 1240, middle[1] - 60) / 1250);
  const tone = clamp(0.2 + 0.72 * glow + 0.2 * (r() - 0.5));
  const colour = mixHex(mixHex('#5a3560', '#c4803c', clamp(tone * 2)), '#ffe08c', clamp(tone * 2 - 1));
  form(c, [a, b, d], colour);
  const facets = [[a, b], [b, d], [d, a]];
  facets.forEach(([p, q], i) => {
    const facet = [p, q, middle];
    const share = [0.55, 0.12, 0.34][i];
    form(c, facet, i === 1 ? mixHex(colour, '#fff0b4', 0.32 * tone + 0.06) : mixHex(colour, '#3a1c54', share * (1 - 0.5 * tone)), sh(...middle, ...p, mixHex(colour, '#fff3c0', 0.5), 0.35 * tone));
  });
  c.strokeStyle = '#2c1748';
  c.lineWidth = size;
  c.lineJoin = 'round';
  c.beginPath();
  trace(c, [a, b, d]);
  c.stroke();
}
const inPicture = (S, face) => face.map((point) => S.pt(...point));
const seenPanels = () => memo('s1b dome seen', () => {
  const S = hallStage(900);
  return panels().map((face) => inPicture(S, face)).filter((face) => face.some(([x, y]) => x > -160 && x < W + 160 && y > -260 && y < 1000))
    .map((face) => ({ face, x: (face[0][0] + face[1][0] + face[2][0]) / 3, y: (face[0][1] + face[1][1] + face[2][1]) / 3 }));
});
/** Slender white columns that open at the top like a flower */
function column(c, S, x, Z) {
  const k = S.k(Z);
  const [px, py] = S.pt(x, 0, Z);
  const top = S.Y(5.9, Z);
  const light = [sh(px + 0.5 * k, 0, px + 0.02 * k, 0, '#fff4d0', 0.95), sh(px - 0.5 * k, 0, px + 0.05 * k, 0, '#5a4288', 0.95)];
  form(c, (q) => { q.moveTo(px - 0.16 * k, py); q.bezierCurveTo(px - 0.1 * k, mix(py, top, 0.5), px - 0.14 * k, mix(py, top, 0.75), px - 1.5 * k, top); q.lineTo(px + 1.5 * k, top); q.bezierCurveTo(px + 0.14 * k, mix(py, top, 0.75), px + 0.1 * k, mix(py, top, 0.5), px + 0.16 * k, py); q.closePath(); }, '#cfc3e2', ...light);
  form(c, (q) => q.ellipse(px, top, 1.5 * k, 0.22 * k, 0, 0, 7), '#f4ead2', sh(px - 1.6 * k, 0, px + 0.6 * k, 0, '#7a5f9e', 0.9));
}
const HALL_HIGH = 1720; // the painting is taller than the picture: it holds both views
const checker = (S, X, Z) => ((Math.floor(X / 1.25) + Math.floor((Z + 40) / 1.25)) & 1);
/** The hall without the dome and without people, painted once for the horizon 900 */
const hallPlace = () => art('s1b hall 1', W + 160, HALL_HIGH, (c) => {
  c.translate(80, 40);
  const S = hallStage(900);
  const ground = S.Y(0, MIRROR.Z);
  c.drawImage(plate(W + 160, 760, (x, y) => clamp(0.5 + 0.5 * Math.exp(-((Math.hypot(x - 1240, y - 560) / 900) ** 2)) - 0.35 * (1 - y / 760)), [[0, '#2c1a52'], [0.5, '#6b4a8c'], [0.8, '#d39062'], [1, '#ffd489']], { grain: 0.18, seed: 6 }), -80, ground - 760);
  c.drawImage(plate(W + 160, 900, (x, y) => clamp(0.95 - y / 1050 - Math.abs(x - 1100) / 3000), [[0, '#2a1a52'], [0.45, '#7a5590'], [0.8, '#dda06a'], [1, '#ffe0a0']], { grain: 0.18, seed: 7 }), -80, ground);
  for (let i = -26; i < 26; i++) for (let j = 0; j < 17; j++) {
    const [X, Z] = [i * 1.25, -8.75 + j * 1.25];
    if (!checker(S, X + 0.1, Z + 0.1) || Z + 1.25 > MIRROR.Z + 1.3) continue;
    const quad = [[X, Z], [X + 1.25, Z], [X + 1.25, Math.min(Z + 1.25, MIRROR.Z)], [X, Math.min(Z + 1.25, MIRROR.Z)]].map(([x, z]) => S.pt(x, 0, Math.max(z, -8.5)));
    if (quad.every(([x]) => x < -80 || x > W + 80)) continue;
    form(c, quad, '#3a2566', sh(0, ground - 30, 0, ground + 420, '#8a5a80', 0.75));
  }
  for (const [x, Z] of [[-14, 11], [14.4, 11], [-6.4, 11.4], [8.8, 11.4]]) column(c, S, x, Z);
});
/** Frame and glass of the big mirror. rect = [x0, y0, x1, y1] of the glass in px, hollow = only the frame, inside(c, rect) paints what it shows, gold 0..1 = golden … dark frame */
export function mirror(ctx, [x0, y0, x1, y1], inside, { gold = 1, wide = 0.055, hollow = false } = {}) {
  const w = x1 - x0;
  const m = wide * w;
  const [base, dark, lit] = [mixHex('#241a56', '#c98d3a', gold), mixHex('#0f0b30', '#5a2f3c', gold), mixHex('#8a7cc8', '#fff0b4', gold)];
  const mitre = [[[x0 - m, y0 - m], [x1 + m, y0 - m], [x1, y0], [x0, y0]], [[x1 + m, y0 - m], [x1 + m, y1 + m], [x1, y1], [x1, y0]], [[x1 + m, y1 + m], [x0 - m, y1 + m], [x0, y1], [x1, y1]], [[x0 - m, y1 + m], [x0 - m, y0 - m], [x0, y0], [x0, y1]]];
  if (!hollow) form(ctx, box(x0 - 2, y0 - 2, x1 + 2, y1 + 2), dark);
  if (inside) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x0, y0, w, y1 - y0);
    ctx.clip();
    inside(ctx, [x0, y0, x1, y1]);
    ctx.restore();
  }
  form(ctx, mitre[0], base, sh(0, y0 - m, 0, y0 - 0.2 * m, lit, 1), sh(0, y0 + 2, 0, y0 - 0.4 * m, dark, 0.9));
  form(ctx, mitre[1], base, sh(x1 + m + 3, 0, x1 + 0.35 * m, 0, lit, 0.95), sh(x1 - 2, 0, x1 + 0.4 * m, 0, dark, 0.9));
  form(ctx, mitre[2], base, sh(0, y1 + m, 0, y1 + 0.3 * m, dark, 0.95), sh(0, y1 - 3, 0, y1 + 0.35 * m, lit, 0.9));
  form(ctx, mitre[3], base, sh(x0 - m - 3, 0, x0 - 0.4 * m, 0, dark, 0.9), sh(x0 + 2, 0, x0 - 0.35 * m, 0, lit, 0.7));
}

/** The mechanical maid: low, chrome, a slot of light in front, a brush roll under her. (x, y) = floor under her middle, w = her width, way −1..1 = the side she moves to, 0 = she turns */
function maid(ctx, x, y, w, t, { way = 1 } = {}) {
  scaled(ctx, x, y, w / 400, (c) => {
    form(c, (q) => q.ellipse(-16 * way, 4, 226, 22, 0, 0, 7), rgba('#150c33', 0.7));
    form(c, (q) => q.roundRect(-190, -40, 380, 34, 12), '#34306e', sh(0, -4, 0, -30, '#17123f', 0.9));
    for (let i = 0; i < 20; i++) { // the turning brush
      const u = ((i / 20 + 0.9 * t * way) % 1 + 1) % 1;
      form(c, box(-186 + 372 * u, -34, -178 + 372 * u, -4), rgba('#ffe2a0', 0.25 + 0.5 * Math.sin(Math.PI * u)));
    }
    const shell = [[-206, -36, 1], [-208, -84], [-170, -136], [-60, -165], [60, -165], [170, -136], [208, -84], [206, -36, 1]];
    form(c, (q) => blob(q, shell), '#9fa6dc', sh(0, -20, 0, -120, '#3a3278', 0.95), sh(0, -176, 0, -110, '#fffbe2', 1), sh(230, 0, 120, 0, '#ffd98c', 0.7));
    form(c, (q) => blob(q, [[-190, -78], [190, -78], [200, -60], [-200, -60]]), '#d9a13d', sh(0, -58, 0, -74, '#6a3a3c', 0.8), sh(-60, 0, 90, 0, '#fff0b4', 0.6));
    form(c, (q) => q.roundRect(118 * way - 38, -130, 76, 26, 13), '#1a1444');
    form(c, (q) => q.roundRect(118 * way - 32, -125, 64, 16, 8), P.g1);
    halo(c, way * 120, -117, 100, P.g2, 0.7);
    c.strokeStyle = '#d8d6f4'; // the aerial by which she is steered
    c.lineWidth = 5;
    c.beginPath();
    const bend = 14 * Math.sin(5 * t) - 26 * way;
    c.moveTo(-120 * way, -156);
    c.quadraticCurveTo(-120 * way, -230, -120 * way + bend, -286);
    c.stroke();
    form(c, circlePts(-120 * way + bend, -290, 9, 16), P.g1);
  });
}

const FACES = [['felt', 0, 'short'], ['scarf', 1, 'bob'], ['cap', 3, 'short'], ['fur', 4, 'short'], ['scarf', 5, 'bob'], ['felt', 2, 'short'], ['none', 6, 'bun'], ['felt', 4, 'short'], ['scarf', 2, 'bob'], ['cap', 0, 'short'], ['none', 1, 'curl'], ['fur', 5, 'short']];
/** Somebody of the crowd with a hat. i = who, back = 1 from behind */
function spectator(c, x, y, h, i, { back = 0, t = 0, l = 0.5, r = 0.9, shade = 0.8, turn = 0, arms = 'pocket' } = {}) {
  const [kind, look, hair] = FACES[i % FACES.length];
  personF(c, x, y, h, { t, look: CROWD[look], hair, back, l, r, shade, arms, turn, nod: 0.05 });
  if (kind !== 'none') scaled(c, x + 0.006 * turn * h, y - 0.922 * h - 0.0016 * h * Math.sin(1.85 * t), h / 1000, (q) => hat(q, kind, HAT_COLOURS[(i * 2 + 1) % 5], { l, r, behind: !back }));
}

/** What the mirror shows, and what somebody sees who stands behind it: the floor, and all the people who look at it. 1920 × 1080, without the machine */
const showFloor = () => art('s1b show floor 1', W, H, (c) => {
  c.drawImage(plate(W, 620, (x, y) => clamp(0.24 + 0.7 * Math.exp(-((Math.hypot(x - 960, (y - 640) * 1.2) / 760) ** 2))), [[0, '#241650'], [0.45, '#6b4a8c'], [0.8, '#d08c5e'], [1, '#ffd08a']], { grain: 0.18, seed: 8 }), 0, 0);
  const S = hallStage(560);
  for (const face of panels()) { const points = inPicture(S, face); if (points.every(([, y]) => y < 420) && points.some(([x, y]) => x > -80 && x < W + 80 && y > -100)) panel(c, points, Math.round(points[0][0]), 2.4); }
  form(c, box(0, 0, W, 620), null, sh(0, -200, 0, 560, '#1c1040', 0.55));
  for (let row = 0; row < 3; row++) for (let i = 0; i < 13 - row; i++) {
    const [h, y] = [[300, 380, 480][row], [640, 690, 760][row]];
    spectator(c, 90 + i * (1740 / (12 - row)) + 20 * Math.sin(7 * i + row), y, h, i * 5 + row * 3, { l: 0.75, r: 0.75, shade: 0.7, turn: clamp((6 - i) / 6, -0.8, 0.8) });
  }
  c.drawImage(plate(W, 430, (x, y) => clamp(1.05 - Math.hypot((x - 960) / 1500, (y - 130) / 420)), [[0, '#2a1a52'], [0.5, '#8a5c86'], [0.85, '#efb673'], [1, '#ffe7ac']], { grain: 0.18, seed: 9 }), 0, 650);
  for (let i = -14; i < 14; i++) for (let j = 0; j < 8; j++) {
    const at = (u, v) => [960 + (u * 170) * (1 + v * 0.42), 650 + 430 * ((v * 0.42 + v * v * 0.05) / 5.9) * 1.03];
    if ((i + j) & 1) form(c, [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], rgba('#3a2060', 0.82));
  }
});
/** The show as a picture of its own: machine at u −1..1 across the floor. tint 0..1 = the grey of the glass */
function theShow(ctx, t, { u = 0, way = 1, glass = 0 } = {}) {
  ctx.drawImage(showFloor(), 0, 0, W, H);
  form(ctx, (q) => q.ellipse(960 + 420 * u, 860, 560, 150, 0, 0, 7), null, orb(960 + 420 * u, 860, 560, '#fff0bc', 0.35));
  maid(ctx, 960 + 420 * u, 880, 420, t, { way });
  if (glass > 0) form(ctx, full, rgba('#2a1f5e', 0.3 * glass));
}
/** Paints a 1920 × 1080 picture into a rectangle so that it covers it. zoom > 1 = nearer, about its middle */
function cover(ctx, [x0, y0, x1, y1], draw, zoom = 1) {
  const k = Math.max((x1 - x0) / W, (y1 - y0) / H) * zoom;
  scaled(ctx, (x0 + x1) / 2 - (W / 2) * k, (y0 + y1) / 2 - (H / 2) * k, k, draw);
}
export const mirrorRect = (yh) => {
  const S = hallStage(yh);
  const [x0, y0] = S.pt(MIRROR.x - MIRROR.wide / 2, MIRROR.y + MIRROR.high, MIRROR.Z);
  const [x1, y1] = S.pt(MIRROR.x + MIRROR.wide / 2, MIRROR.y, MIRROR.Z);
  return [x0, y0, x1, y1];
};
/** Heads of the front rows from behind: [who, x, y of the feet, height, how much it moves with the look down, turn] */
const FRONT = [[3, 90, 2120, 1330, 1.35, 0.3], [9, 1390, 2090, 1280, 1.35, -0.2], [1, 560, 2370, 1640, 1.7, 0.2], [0, 1130, 2440, 1720, 1.7, -0.3], [8, 1790, 2330, 1600, 1.7, -0.4], [7, 150, 2520, 1800, 1.9, 0.4]];
const headFromBehind = (i, h) => art(`s1b head ${i} ${h}`, 0.62 * h, 0.52 * h, (c) => spectator(c, 0.31 * h, 1.085 * h, h, i, { back: 1, l: 0.55, r: 0.95, shade: 1, arms: 'down' }));
/**
 * 1.36, 1.37: over the hats of a crowd into the golden dome, then down onto the floor.
 * look 0..1 = the way from the dome down to the floor · open 0..1 = the dome unfolds (1 = stands), from = [x, y] where it comes from · rise 0..1 = the crowd has come up
 * banner(c) = what hangs between the columns, in px round its middle · dark 0..1 = the lights go out · spot 0..1 = the lamp on the floor · run −1..1 = where the machine is, way · seen = the same for the one in the mirror
 */
export function dome(ctx, t, { look = 0, open = 1, from = [960, 400], rise = 1, banner, dark = 0, spot = 0, run = -1, way = 1, near = 0, seen = { u: run, way } } = {}) {
  const yh = mix(900, 400, look);
  const S = hallStage(yh);
  const dy = yh - 900;
  scaled(ctx, 960, 540, 1 + 0.04 * near, (c) => {
    c.translate(-960, -540);
    if (open >= 1) c.drawImage(hallWithDome(), -80, dy - 260);
    else {
      c.save(); // the hall is there where the panels have already landed
      c.beginPath();
      c.arc(...from, Math.max(0, 2900 * (open - 0.3)), 0, 7);
      c.clip();
      c.drawImage(hallPlace(), -80, dy - 40);
      c.restore();
      const far = 1300;
      seenPanels().forEach(({ face, x, y }, i) => {
        const wait = clamp(Math.hypot(x - from[0], y - from[1]) / far) * 0.5;
        const u = lin(wait, wait + 0.5, open);
        if (u <= 0) return;
        const e = 1 - (1 - u) ** 3;
        const turn = (1 - e) * (2.4 + (i % 3));
        const [mx, my] = [mix(from[0], x, e), mix(from[1], y + dy, e) - 130 * Math.sin(Math.PI * e) * (1 - e)];
        const size = mix(0.12, 1, e);
        panel(c, face.map(([px, py]) => {
          const [ax, ay] = [(px - x) * size, (py - y) * size * Math.cos((1 - e) * 3 + 0.0001)];
          return [mx + ax * Math.cos(turn) - ay * Math.sin(turn), my + ax * Math.sin(turn) + ay * Math.cos(turn)];
        }), i, 3);
      });
      if (open > 0.7) { c.save(); c.globalAlpha *= s2(lin(0.7, 1, open)); c.drawImage(hallWithDome(), -80, dy - 260); c.restore(); } // the lamp in the dome comes on
    }
    const rect = mirrorRect(yh);
    const hung = s2(lin(0.3, 0.8, open));
    if (rect[1] < H + 60 && hung > 0) mirror(c, rect.map((v, i) => (i % 2 ? v + 500 * (1 - hung) : v)), (q, r) => cover(q, r, (p) => theShow(p, t, { ...seen, glass: 1 })), { wide: 0.045 });
    if (banner && open > 0.5) {
      const hang = s2(lin(0.5, 1, open));
      const [bx, by] = [960 - 14, 560 + dy];
      c.save();
      c.translate(bx, by - 700 * (1 - hang) - 260 * look);
      c.rotate(0.006 * Math.sin(0.9 * t));
      banner(c);
      c.restore();
    }
    veil(c, [[S.X(0.3 + run * 6), S.Y(0, 3.2), 560 * spot, 210 * spot, 1], [S.X(MIRROR.x, 12), S.Y(2.6, 12), 520, 330, 0.55], [960, 560 + dy, 640, 220, 0.3]], { dark: 0.8 * dark, colour: '#120a34' });
    if (spot > 0) {
      const [px, py] = [S.X(0.3 + run * 6), S.Y(0, 3.2)];
      const top = [px + 300, -120];
      c.save();
      c.globalCompositeOperation = 'screen';
      form(c, [[top[0] - 20, top[1]], [top[0] + 20, top[1]], [px + 430 * spot, py], [px - 430 * spot, py]], null, sh(...top, px, py + 60, '#ffe3a0', 0.42 * spot, 1.2));
      c.restore();
      // her track shines
      const [sx, end] = [S.X(-8.6), S.X(-0.2 + run * 6)];
      if (end > sx) form(c, [[sx, py - 26], [end, py - 26], [end, py + 22], [sx, py + 34]], rgba('#fff4cc', 0.4 * spot), sh(end, 0, mix(end, sx, 0.6), 0, '#fffbe2', 0.8 * spot));
      halo(c, px, py, 520 * spot, '#ffdf98', 0.55 * spot, { flat: 0.36 });
      maid(c, px, py + 14, 360, t, { way });
    }
  });
  for (const [i, x, y, h, much, turn] of FRONT) {
    const lift = (1 - rise) * (520 + 160 * much) + dy * (much - 1) * -0.38 + 16 * Math.sin(0.7 * t + 2 * i);
    ctx.drawImage(headFromBehind(i, h), x - 0.31 * h + 8 * Math.sin(0.5 * t + i) + 16 * turn * look, y - 1.085 * h + lift - 26 * near, 0.62 * h, 0.52 * h);
  }
  if (dark > 0) form(ctx, box(-60, 560, W + 60, H + 60), null, sh(0, H + 80, 0, 620, '#120a34', 0.55 * dark));
}
/** The hall with the finished dome, one painting */
const hallWithDome = () => art('s1b hall with dome 1', W + 160, HALL_HIGH + 220, (c) => {
  c.drawImage(hallPlace(), 0, 220);
  c.translate(80, 260);
  seenPanels().forEach(({ face }, i) => panel(c, face, i, 3));
  halo(c, 1240, 60, 700, '#ffe7a8', 0.4, { grain: 0.2 });
});
/** MOSCOW, 1959 on cloth. a, b 0..1 = the two parts */
export const moscowBanner = (list, t) => (c) => {
  form(c, (q) => { q.moveTo(-520, -118); q.quadraticCurveTo(0, -84, 520, -118); q.lineTo(506, 96); q.quadraticCurveTo(0, 132, -506, 96); q.closePath(); }, '#4a2c72', sh(0, 140, 0, -10, '#1e1040', 0.8), sh(560, 0, 300, 0, '#c98a6a', 0.55), sh(0, -130, 0, -70, '#e8a56c', 0.5));
  for (const side of [-1, 1]) form(c, [[side * 518, -118], [side * 524, -118], [side * 620, -420], [side * 616, -420]], '#e8c48a');
  list(c, t);
};

/** Camera flight: scale and shift so that rect fills the picture. u 0 = nothing moved, 1 = rect covers everything */
export function flyInto(ctx, [x0, y0, x1, y1], u, draw) {
  const k = Math.exp(Math.log(Math.max(W / (x1 - x0), H / (y1 - y0))) * u);
  const k1 = Math.max(W / (x1 - x0), H / (y1 - y0));
  const share = k1 === 1 ? u : (k - 1) / (k1 - 1); // the middle of the rect glides in time with the size
  const [mx, my] = [(x0 + x1) / 2, (y0 + y1) / 2];
  const at = (m, middle) => m + (middle - m) * (k === 1 ? 0 : share);
  scaled(ctx, at(mx, W / 2) - mx * k, at(my, H / 2) - my * k, k, draw);
}

// ── 1.38 · behind the mirror ──
export const WINDOW = [96, 112, 1216, 742];
const chamberPlace = () => art('s1b chamber 1', W + 120, H + 120, (c) => {
  c.translate(60, 60);
  c.drawImage(plate(W + 120, H + 120, (x, y) => { const d = Math.hypot(Math.max(WINDOW[0] - x + 60, 0, x - 60 - WINDOW[2]), Math.max(WINDOW[1] - y + 60, 0, y - 60 - WINDOW[3])); return 0.1 + 0.62 * Math.exp(-((d / 330) ** 1.1)) + 0.16 * clamp((y - 700) / 400); }, [[0, '#17103a'], [0.35, '#38235f'], [0.7, '#94587c'], [1, '#e9a66e']], { grain: 0.17, seed: 12 }), -60, -60);
  // boards of the partition, bare on this side: battens and cables
  for (const x of [-20, 1290, 1500, 1710, 1920]) {
    form(c, box(x - 26, -60, x + 26, H + 60), '#3a2458', sh(x - 30, 0, x + 6, 0, '#d98f64', x < 1000 ? 0.4 : 0.75), sh(x + 28, 0, x - 6, 0, '#140c33', 0.8));
  }
  form(c, box(1290, 196, W + 60, 232), '#3a2458', sh(0, 238, 0, 210, '#140c33', 0.8), sh(1250, 0, 1700, 0, '#d98f64', 0.6));
  // light of the hall on the floor
  form(c, [[96, 860], [1216, 860], [1560, 1140], [-100, 1140]], null, sh(0, 850, 0, 1140, '#ffcf8c', 0.6));
});
const DESK = { x: 1310, y: 800 };
/** The console with its dials. push −1..1 = the stick in his hand */
function radio(c, t, push) {
  slab(c, -470, -20, 400, 340, 22, ['#4a5a96', '#171d4e', '#ffe0a0'], { rim: [1, 0.3, 1] });
  form(c, [[-470, 0], [400, 0], [350, -96], [-420, -96]], '#6d7ab6', sh(-480, 0, -120, 0, '#ffe7b4', 0.9), sh(420, 0, 100, 0, '#232a62', 0.8));
  for (let i = 0; i < 3; i++) {
    const x = -340 + i * 146;
    form(c, circlePts(x, 128, 58, 40), '#241c50', sh(x - 60, 0, x + 10, 0, '#ffe0a0', 0.7));
    form(c, circlePts(x, 128, 48, 40), '#ffe9b8', sh(x + 40, 170, x - 10, 110, '#d08f5a', 0.8));
    const a = -0.9 + 0.9 * Math.sin(1.9 * t + 1.7 * i) * 0.6 + 0.5 * push;
    form(c, limb([[x, 140], [x + 40 * Math.sin(a), 140 - 40 * Math.cos(a)]], [4, 2]), '#3a1c54');
  }
  for (let i = 0; i < 5; i++) {
    const on = s2(lin(-0.7, 0.4, Math.sin(3.1 * t + 2.4 * i)));
    form(c, circlePts(130 + i * 50, 108, 13, 20), mixHex('#3a3f7c', P.g1, on));
    halo(c, 130 + i * 50, 108, 50, P.g2, 0.8 * on);
    slab(c, 118 + i * 50, 160, 142 + i * 50, 214, 6, ['#8d98d4', '#2b2c70', '#fff6d8']);
  }
}
/** 1.38: he sits in the dark behind the glass and drives her by radio. wave 0..1 = the signal is on its way · u, way = where the machine is · rect = where the glass is (for the flight) */
export function chamber(ctx, t, { u, way, wave = 1, push = 0, glass = 0 }) {
  cover(ctx, WINDOW, (c) => theShow(c, t, { u, way, glass }));
  ctx.save();
  ctx.beginPath();
  ctx.rect(-400, -400, W + 800, H + 800);
  ctx.rect(WINDOW[0], WINDOW[1], WINDOW[2] - WINDOW[0], WINDOW[3] - WINDOW[1]);
  ctx.clip('evenodd');
  ctx.drawImage(chamberPlace(), -60, -60);
  ctx.restore();
  mirror(ctx, WINDOW, null, { gold: 0.25, wide: 0.03, hollow: true });
  const mast = [1012, 330];
  // the waves run through the glass to the machine
  const to = [WINDOW[0] + 560 + 420 * u * 0.583, WINDOW[1] + 500];
  const angle = Math.atan2(to[1] - mast[1], to[0] - mast[0]);
  for (let i = 0; i < 7; i++) {
    const r = ((t * 0.62 + i / 7) % 1);
    const far = 40 + r * (Math.hypot(to[0] - mast[0], to[1] - mast[1]) - 30);
    ctx.strokeStyle = rgba('#fff0b8', wave * 0.95 * Math.sin(Math.PI * Math.min(1, r * 1.15 + 0.05)));
    ctx.lineWidth = 7 - 2.5 * r;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(...mast, far, angle - 0.42, angle + 0.42);
    ctx.stroke();
  }
  form(ctx, limb([[1030, 760], [1020, 560], mast], [9, 6, 4]), '#aab0dc', sh(1010, 0, 1034, 0, '#fff0c0', 0.9));
  form(ctx, circlePts(...mast, 13, 24), P.g0);
  halo(ctx, ...mast, 90, P.g2, 0.5 + 0.4 * Math.sin(5 * t));
  pilot(ctx, 1500, 1330, 1130, { pose: 'steer', yaw: -128, glasses: false, glow: 0.3, t });
  const knob = [1246 + 10 * push, 594];
  form(ctx, limb([[1262, 740], [1256, 660], knob], [9, 7, 6]), '#c3c8ec', sh(1240, 0, 1268, 0, '#fff0c0', 0.9));
  form(ctx, circlePts(...knob, 17, 24), P.g2, sh(knob[0] + 18, knob[1] + 14, knob[0] - 4, knob[1] - 6, '#8a4a3a', 0.8));
  scaled(ctx, DESK.x, DESK.y, 1, (c) => radio(c, t, push));
}

// ── 1.39 · in the mirror you see only yourself ──
export const BIG_MIRROR = [610, 74, 1690, 760];
/** ghost 0..1 = he shines through the glass · fog 0..1 = the glass goes blind · gold = colour of the frame, sheet(c, rect) = what comes out of the fog */
export function inTheMirror(ctx, t, { u, way, ghost = 0, fog = 0, gold = 1, sheet = null }) {
  ctx.drawImage(mirrorWall(), -60, -60);
  mirror(ctx, BIG_MIRROR, (c, r) => {
    cover(c, r, (q) => theShow(q, t, { u, way, glass: 1 }), 1.04);
    if (ghost > 0) {
      const [picture, q] = page('s1b ghost');
      halo(q, 1150, 420, 420, P.amber, 0.7, { grain: 0.2 });
      pilot(q, 1150, 1130, 960, { pose: 'hush', yaw: 0, glasses: false, glow: 1, t });
      c.save();
      c.globalAlpha *= 0.94 * ghost;
      c.drawImage(picture, 0, 0);
      c.restore();
    }
    form(c, [[r[0] + 90, r[1]], [r[0] + 250, r[1]], [r[0] - 40, r[3]], [r[0] - 200, r[3]]], null, sh(0, r[1], 0, r[3], '#ffffff', 0.3));
    form(c, [[r[0] + 300, r[1]], [r[0] + 340, r[1]], [r[0] + 50, r[3]], [r[0] + 10, r[3]]], null, sh(0, r[1], 0, r[3], '#ffffff', 0.24));
    if (fog > 0) form(c, box(...r), rgba('#efe4d2', fog));
    sheet?.(c, r);
  }, { gold, wide: 0.05 });
  for (const [i, x, y, h, turn] of [[3, 330, 2010, 1460, 0.4], [1, 1770, 2080, 1500, -0.3], [9, 20, 2150, 1500, 0.2]]) {
    ctx.drawImage(headFromBehind(i, h), x - 0.31 * h + 7 * Math.sin(0.6 * t + i) + 10 * turn, y - 1.085 * h + 10 * Math.sin(0.8 * t + 2 * i), 0.62 * h, 0.52 * h);
  }
}
const mirrorWall = () => art('s1b mirror wall', W + 120, H + 120, (c) => {
  c.drawImage(plate(W + 120, H + 120, (x, y) => 0.3 + 0.6 * Math.exp(-((Math.hypot((x - 1200) * 0.8, y - 420) / 760) ** 2)) - 0.1 * (y / 1200), [[0, '#2c1a52'], [0.45, '#7a4f8c'], [0.8, '#cf8f68'], [1, '#ffd48c']], { grain: 0.17, seed: 14 }), 0, 0);
  for (let i = 0; i < 14; i++) form(c, box(i * 160 - 20, 0, i * 160 - 14, 1200), rgba('#2c1a52', 0.35));
});

// ═════════════════════════ 2 · the contract and the phone ═════════════════════════

const INK = '#2b1a4e';
const PAPER = ['#fff3d6', '#fffdf2', '#c9a58e'];
/** Lines that look like small print. from, to = y, seed = which lengths, a = strength */
function smallPrint(c, x0, x1, from, to, { step = 26, size = 7, seed = 1, a = 0.42, shown = 1 } = {}) {
  const r = prng(seed);
  const rows = Math.floor((to - from) / step);
  for (let i = 0; i < rows; i++) {
    const seen = clamp(shown * rows - i);
    let x = x0;
    const end = i % 6 === 5 ? mix(x0, x1, 0.45) : x1 - r() * 0.06 * (x1 - x0);
    const right = mix(x0, end, seen);
    while (x < right) {
      const long = Math.min(18 + 74 * r(), right - x);
      if (long > 5) form(c, (q) => q.roundRect(x, from + i * step, long, size, size / 2), rgba(INK, a));
      x += long + 11;
    }
  }
}
/** 1.40: SERVICE TERMS as big as a house. rect in px · lines 0..1 = how much of the small print is there · said = [0..1 for each of the five words] */
export function contract(c, [x0, y0, x1, y1], { lines = 1, said = [1, 1, 1, 1, 1], title = 1 } = {}) {
  const [w, h] = [x1 - x0, y1 - y0];
  form(c, box(x0, y0, x1, y1), PAPER[0], sh(x0, y0, x0 + 0.7 * w, y0 + 0.4 * h, PAPER[1], 1), sh(x1, y1, x1 - 0.5 * w, y1 - 0.4 * h, PAPER[2], 0.6));
  const m = 0.085 * w;
  type(c, 'SERVICE TERMS', x0 + m, y0 + 74, { size: 34, font: 'sans', weight: 700, sp: 3, color: INK, a: title });
  type(c, 'NOVEMBER 2026', x1 - m, y0 + 74, { size: 28, font: 'sans', weight: 600, sp: 1.5, color: rgba(INK, 0.72), align: 'right', a: title });
  form(c, box(x0 + m, y0 + 98, mix(x0 + m, x1 - m, title), y0 + 102), INK);
  smallPrint(c, x0 + m, x1 - m, y0 + 134, y0 + 260, { seed: 3, shown: lines * 2 });
  smallPrint(c, x0 + m, x1 - m, y1 - 186, y1 - 46, { seed: 8, shown: lines * 2 - 1 });
  const rows = [['“A ', 'person ', 'is'], ['controlling ', 'it.”']];
  const style = { size: 119 };
  let word = 0;
  rows.forEach((row, i) => {
    let x = x0 + m - (i ? 4 : 18);
    const y = y0 + 408 + i * 122;
    for (const text of row) {
      const on = said[word++];
      const wide = widthOf(c, text.trim(), style);
      if (on > 0) { // a marker of light behind the word
        const left = x + (text.startsWith('“') ? 34 : -8);
        const long = mix(0, x + wide + 10 - left - (text.endsWith('”') ? 34 : 0), Math.min(1, on * 1.3));
        form(c, (q) => q.roundRect(left, y - 86, long, 110, 12), P.amber, sh(0, y + 30, 0, y - 60, P.g1, 0.9));
        halo(c, left + long / 2, y - 36, 0.5 * long + 110, P.g1, 0.6 * on * (0.75 + 0.25 * Math.sin(Math.PI * on)));
      }
      type(c, text.trim(), x, y, { ...style, color: rgba(INK, mix(0.2, 1, on) * clamp(lines * 3 - 1)) });
      x += widthOf(c, text.trim(), style) + (text.endsWith(' ') ? 0.24 * style.size : 0);
    }
  });
}
export const SHEET = [1012, 66, 1772, 842];
/** 1.40: at your door. held 0..1 = the arm has it · the paper itself comes from contract() */
export function atTheDoor(ctx, t, { near = 0, paper, rect = SHEET, held = 1, dark = 1, look = 0, sheet = true }) {
  const D = home.frontDoor({ view: 'front', light: 'day', open: 1, glow: 'gold', cam: { x: 0.75 + 0.16 * near, d: -0.7 * near } });
  D.back(ctx, t);
  const You = { h: 0.86 * D.at.you.h, x: D.at.giant.x + 40, y: D.at.giant.y - 2 };
  castShadow(ctx, D.S, D.S.fl(You.x, You.y)?.[0] ?? 0, 0, { tip: [You.x - 330, You.y + 96], light: 'left', fig: (c) => personF(c, 0, 0, 1000, { look: flatLook('#1c2358'), hair: 'short' }), col: '#2b2f78' });
  personF(ctx, You.x, You.y, You.h, { t, ...WHO.you, turn: 0.85, nod: -0.25 - 0.15 * look, arms: 'down', l: 0.5, r: 1, shade: 0.5 });
  D.front(ctx, t);
  if (!sheet) return;
  ctx.save();
  swing(ctx, t, held);
  form(ctx, box(rect[0] - 70, rect[1] + 60, rect[2] + 10, rect[3] + 110), rgba('#1f2a70', 0.4 * held)); // its shadow on the wall
  mirror(ctx, rect, paper, { gold: 1 - dark, wide: 0.05 });
  ctx.restore();
  holdingHand(ctx, t, held);
}
const swing = (ctx, t, held) => { ctx.translate(0, 5 * Math.sin(1.1 * t) * held); ctx.rotate(0.004 * Math.sin(0.9 * t) * held); };
/** His hand at the edge of the frame. held 0..1 = it has arrived */
export function holdingHand(ctx, t, held) {
  if (held <= 0) return;
  ctx.save();
  swing(ctx, t, 1);
  hand(ctx, SHEET[2] + 40 + 620 * (1 - held), 690, 430, { kind: 'robot', pose: HAND.clasp, yaw: 180, roll: -92, elbow: [2500, 900], l: 1, r: 0.35, top: 0.5, shade: 0.6, t });
  ctx.restore();
}

/** 1.41 · where the phone is: middle, size of its glass and its tilt in radians */
export const PHONE = { x: 1000, y: 549, w: 397, h: 846, tilt: 0.142 };
const page1 = (q, { scroll, tick, agreed }) => {
  const LONG = 5200;
  form(q, box(-180, -380, 180, 380), PAPER[1], sh(180, 380, -60, -60, '#e3c4d0', 0.7));
  q.save();
  q.translate(0, -scroll * LONG);
  // the box for the bathroom
  type(q, 'Yes, clean my', -82, -262, { size: 33, font: 'sans', weight: 600, color: INK });
  type(q, 'bathroom(s) too.', -82, -222, { size: 33, font: 'sans', weight: 600, color: INK });
  form(q, (k) => k.roundRect(-84, -190, 78, 78, 14), tick > 0 ? P.c4 : '#ffffff');
  form(q, (k) => { k.roundRect(-84, -190, 78, 78, 14); k.roundRect(-78, -184, 66, 66, 10); }, INK);
  if (tick > 0) {
    form(q, (k) => k.roundRect(-78, -184, 66, 66, 10), P.c4);
    q.strokeStyle = '#ffffff';
    q.lineWidth = 11;
    q.lineCap = 'round';
    q.lineJoin = 'round';
    q.setLineDash([80 * tick, 200]);
    q.beginPath();
    q.moveTo(-66, -150); q.lineTo(-49, -133); q.lineTo(-22, -168);
    q.stroke();
    q.setLineDash([]);
  }
  for (let i = 0; i < 26; i++) { // small print, only what is on the screen
    const y = -70 + i * 200;
    if (y - scroll * LONG > 420 || y - scroll * LONG < -640) continue;
    form(q, (k) => k.roundRect(-150, y, 150 + 60 * Math.sin(3 * i), 16, 8), rgba(INK, 0.8));
    smallPrint(q, -150, 155, y + 34, y + 176, { step: 22, size: 6, seed: 20 + i, a: 0.38 });
  }
  const end = LONG;
  form(q, box(-180, end - 380, 180, end + 400), PAPER[1], sh(180, end + 380, -60, end - 60, '#e3c4d0', 0.7));
  smallPrint(q, -82, 155, end - 340, end - 270, { step: 22, size: 6, seed: 60 });
  type(q, 'By booking,', -84, end - 190, { size: 50, color: INK });
  type(q, 'you agree', -84, end - 138, { size: 50, color: INK });
  form(q, (k) => k.roundRect(-158, end - 68, 316, 104, 52), mixHex(P.c4, P.g2, agreed), sh(0, end + 50, 0, end - 20, '#152a66', 0.5 * (1 - agreed)));
  smallPrint(q, -150, 155, end + 90, end + 200, { step: 22, size: 6, seed: 61 });
  type(q, 'BOOK', -84, end - 3, { size: 36, font: 'sans', weight: 700, sp: 3, color: agreed > 0.5 ? INK : '#ffffff' });
  q.restore();
};
/** What is behind your phone: the hall, out of focus, and somebody big who waits */
const behindThePhone = () => soft('s1b behind the phone', W + 160, H + 160, (c) => {
  c.save();
  c.translate(80, 80);
  const D = home.hall({ view: 'hall', light: 'day', open: 1, chain: 0 });
  D.back(c, 0);
  giant(c, 480, 1010, 1010, { yaw: 24, l: 0.4, r: 1, shade: 0.6, ...POSE.stand });
  D.front(c, 0);
  c.restore();
}, 14);
/** 1.41 over your shoulder. page = { scroll 0..1, tick 0..1, agreed 0..1 } · shown false = only what is behind it */
export function inYourHand(ctx, t, { scroll = 0, tick = 0, agreed = 0, near = 0, press = 0, shown = true }) {
  ctx.drawImage(behindThePhone(), -80 - 26 * near, -80 - 12 * Math.sin(0.5 * t), W + 160, H + 160);
  halo(ctx, PHONE.x, PHONE.y, 760, '#fff0c8', 0.35);
  if (!shown) return;
  yourPhone(ctx, t, { scroll, tick, agreed, press, near });
}
export function yourPhone(ctx, t, { press = 0, near = 0, dx = 0, dy = 0, size = 1, turn = 0, wide = 1, screen, ...state }) {
  const sway = 5 * Math.sin(1.2 * t);
  scaled(ctx, PHONE.x + dx, PHONE.y + sway + dy, size * (1 + 0.055 * near), (c) => {
    if (wide !== 1) { c.rotate(PHONE.tilt); c.scale(wide, 1); c.rotate(-PHONE.tilt); }
    hand(c, 168, 211, 1150, { side: 'right', look: WHO.you.look, pose: mixPose(HAND.phoneUp, HAND.phoneFar, 0.22 * press), yaw: 0, roll: -42, elbow: [-240, 1240], holds: phone.held({ screen: screen ?? ((q) => page1(q, state)) }), l: 0.2, r: 0.9, top: 0.3, shade: 0.7 });
  }, turn);
}

// ── 1.42, 1.43 · straight fingers, and a stranger made of small print ──
const TAPE = 46;
/** A tube of paper tape between two points of his body: [x, y, radius] from the feet up, in units of 1000 */
const TUBES = [
  { at: [[-62, 0, 40], [-60, -60, 30], [-62, -230, 38], [-58, -440, 56]], from: 0, to: 0.3 },
  { at: [[62, 0, 40], [60, -60, 30], [62, -230, 38], [58, -440, 56]], from: 0.06, to: 0.36 },
  { at: [[0, -430, 112], [0, -560, 100], [0, -690, 118], [0, -780, 122], [0, -815, 74]], from: 0.32, to: 0.68 },
  { at: [[-176, -400, 26], [-172, -560, 32], [-146, -700, 42], [-118, -780, 46]], from: 0.5, to: 0.78 },
  { at: [[176, -400, 26], [172, -560, 32], [146, -700, 42], [118, -780, 46]], from: 0.56, to: 0.84 },
  { at: [[0, -800, 42], [0, -850, 44], [0, -885, 70], [0, -940, 76], [0, -985, 56], [0, -1000, 30]], from: 0.74, to: 1 },
];
const alongTube = (at, u) => {
  const place = clamp(u) * (at.length - 1);
  const i = Math.min(at.length - 2, Math.floor(place));
  const e = place - i;
  return at[i].map((v, k) => mix(v, at[i + 1][k], e));
};
/** Somebody nobody sees: only tape with the words of the contract, wound round him from the feet up. (x, y) = feet, wound 0..1. Returns the end of the tape in px */
function wrapped(ctx, x, y, h, wound, t, { loose = 0 } = {}) {
  const k = h / 1000;
  const text = 'A PERSON IS CONTROLLING IT · ';
  scaled(ctx, x, y, k, (c) => {
    c.rotate(0.012 * Math.sin(0.9 * t));
    const half = (tube, i, back) => {
      const long = Math.abs(tube.at.at(-1)[1] - tube.at[0][1]);
      const turns = Math.round(long / (TAPE * 1.28));
      const done = lin(tube.from, tube.to, wound) * turns;
      for (let n = 0; n < turns; n++) {
        const part = clamp((done - n) * 2 - (back ? 1 : 0)); // the front first, then behind him
        if (part <= 0) continue;
        const point = (angle, side) => { // angle 0..1 across the front (or the back)
          const u = (n + (back ? 0.5 + angle / 2 : angle / 2)) / turns;
          const [px, py, r] = alongTube(tube.at, u);
          const a = Math.PI * angle * (back ? -1 : 1);
          const puff = 1 + 0.35 * loose;
          return [px + (back ? 1 : -1) * r * puff * Math.cos(Math.PI * angle), py + 0.2 * r * Math.sin(a) + side * TAPE * 0.5 + 60 * loose * Math.sin(n + i)];
        };
        const steps = 12;
        const upper = Array.from({ length: steps + 1 }, (_, q) => point((q / steps) * part, -1));
        const lower = Array.from({ length: steps + 1 }, (_, q) => point((q / steps) * part, 1)).reverse();
        const [left, right] = [point(back ? 1 : 0, 0)[0], point(back ? 0 : 1, 0)[0]];
        const wide = Math.max(20, right - left);
        if (back) form(c, [...upper, ...lower], '#8f6f92', sh(left, 0, left + wide, 0, '#4b376f', 0.7));
        else {
          form(c, [...upper, ...lower], PAPER[0], sh(left - 4, 0, left + 0.42 * wide, 0, '#a07c94', 0.85), sh(right + 6, 0, right - 0.4 * wide, 0, '#fffef6', 1), sh(0, upper[6][1] + TAPE + 6, 0, upper[6][1] + 0.5 * TAPE, '#a07c94', 0.4));
          const letters = Math.max(3, Math.round((wide * 1.35) / 21));
          for (let q = 0; q < letters; q++) {
            const angle = (q + 0.5) / letters;
            if (angle > part - 0.04) break;
            const [px, py] = point(angle, 0);
            c.save();
            c.translate(px, py + 10);
            c.transform(Math.max(0.15, Math.sin(Math.PI * angle)), 0.2 * Math.cos(Math.PI * angle), 0, 1, 0, 0);
            type(c, text[(q + n * 7 + i * 5) % text.length], 0, 0, { size: 28, font: 'sans', weight: 700, color: INK, align: 'center' });
            c.restore();
          }
        }
      }
    };
    TUBES.forEach((tube, i) => half(tube, i, true));
    for (const i of [0, 1, 2, 3, 4, 5]) half(TUBES[i], i, false);
  });
}
/** A free piece of tape through points, both edges, small print on it. w = its width */
export function tape(ctx, points, w, t, { seed = 5, wave = 0 } = {}) {
  const line = spline(points, 12 * points.length).map(([x, y], i, all) => [x, y + wave * Math.sin((8 * i) / all.length + 3 * t)]);
  const side = (s) => line.map(([x, y], i) => {
    const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [x - ((b[1] - a[1]) / long) * w * 0.5 * s, y + ((b[0] - a[0]) / long) * w * 0.5 * s];
  });
  const [up, down] = [side(-1), side(1)];
  const ys = line.map(([, y]) => y);
  form(ctx, [...up, ...down.slice().reverse()], PAPER[0], sh(0, Math.max(...ys) + w, 0, Math.min(...ys), '#b58f9c', 0.6), sh(0, Math.min(...ys) - w, 0, Math.max(...ys), PAPER[1], 0.8));
  const r = prng(seed);
  ctx.strokeStyle = rgba(INK, 0.5);
  ctx.lineWidth = Math.max(2, w * 0.09);
  ctx.lineCap = 'round';
  for (const row of [-0.22, 0.06, 0.3]) {
    let i = 1;
    while (i < line.length - 2) {
      const next = Math.min(line.length - 1, i + 3 + Math.floor(5 * r()));
      ctx.beginPath();
      for (let q = i; q < next; q++) { const at = [mix(up[q][0], down[q][0], 0.5 + row), mix(up[q][1], down[q][1], 0.5 + row)]; ctx[q === i ? 'moveTo' : 'lineTo'](...at); }
      ctx.stroke();
      i = next + 1;
    }
  }
}
const HE = { x: 470, y: 1330, h: 1500 };
const STRANGER = { x: 1360, y: 890, h: 800 };
const behindHim = (open, t) => {
  const apart = (side) => ({ at: [mix(20, 118, open), mix(-452, -470, open), mix(-190, -215, open)], fingers: [mix(-0.8, 0.12, open), mix(0.5, 0.8, open), -0.25], palm: [mix(0, -0.1, open), -0.15, -1], elbow: [1, 0, -0.5], hand: open > 0.35 ? 'flat' : 'fist', side });
  return { yaw: 180, l: 0.35, r: 1, shade: 0.6, t, left: apart(-1), right: apart(1), eyes: 0 };
};
/** 1.42, 1.43: he hides something behind his back. open 0..1 = the hands · wound 0..1 = the tape winds itself round somebody · x = shift of the room */
export function straightFingers(ctx, t, { open = 0, wound = 0, near = 0, loose = 0, alone = false }) {
  const D = home.hall({ view: 'hall', light: 'day', open: 1, chain: 0, glow: 'gold', cam: { x: 0.35 * near, d: -0.2 * near } });
  D.back(ctx, t);
  D.front(ctx, t);
  const how = behindHim(open, t);
  if (!alone) giant(ctx, HE.x - 14 * near, HE.y, HE.h, how);
  const { hands } = giantAt(HE.x - 14 * near, HE.y, HE.h, how);
  const [a, b] = [hands.left.palm, hands.right.palm].sort((p, q) => p[0] - q[0]);
  if (wound > 0) wrapped(ctx, STRANGER.x, STRANGER.y, STRANGER.h, wound, t, { loose });
  if (open > 0.05 && !alone) {
    const free = [mix(b[0], b[0] + 150, open), mix(b[1], b[1] + 190, open)];
    const loop = [[mix(a[0], a[0] - 60, open), a[1] + 40 * open], [a[0] + 6, a[1]], [(a[0] + b[0]) / 2, a[1] + 40], [b[0] - 6, b[1]], [b[0] + 40, b[1] + 60 * open], free];
    // while it winds, its end climbs up the stranger
    const last = [STRANGER.x - 0.09 * STRANGER.h, STRANGER.y - STRANGER.h * (0.04 + 0.92 * wound)];
    const bound = [[a[0] - 20, a[1] + 14], [a[0] + 6, a[1]], [(a[0] + b[0]) / 2, a[1] + 46], [b[0], b[1]], [mix(b[0], last[0], 0.45), Math.max(b[1], last[1]) + 90 * (1 - 0.4 * wound)], last];
    const tied = s2(lin(0, 0.1, wound)) * (1 - s2(lin(0.93, 1, wound)));
    const way = loop.map(([x, y], i) => [mix(x, bound[i][0], tied), mix(y, bound[i][1], tied)]);
    tape(ctx, way, mix(6, 44, open), t, { wave: 5 });
  }
}

// ═════════════════════════ 3 · the doormat, a stage for shoes ═════════════════════════
// Units: a person is 1000 high, floor at y = 0, x runs along the mat. One camera for all six rows: cam = [x in the middle, y of the floor in px, px per unit]
const MAT_ENDS = [-420, 3900];
const DAYLIGHT = [-330, 800]; // the open door
const shoeLight = (x0, x1, y0, y1, [, lit, dark]) => [sh(0, y1 + 6, 0, mix(y1, y0, 0.8), dark, 0.9), sh(0, y0 - 6, 0, mix(y0, y1, 0.4), lit, 0.9), sh(x0 - 4, 0, x0 + 0.3 * (x1 - x0), 0, lit, 0.5)];
/** Shoes from the side, sole at y = 0, toe to the right, 150 long */
const FOOTWEAR = {
  boot(c) {
    const leather = ['#9a6242', '#ffd99a', '#3c2036'];
    form(c, (q) => blob(q, [[-44, -112, 1], [16, -116, 1], [22, -70], [44, -56], [84, -46], [100, -22], [98, -8, 1], [-46, -8, 1], [-50, -50]]), leather[0], ...shoeLight(-50, 100, -116, -8, leather));
    form(c, (q) => q.ellipse(-14, -114, 31, 8, -0.05, 0, 7), '#2c1730');
    form(c, (q) => blob(q, [[60, -52], [90, -42], [101, -20], [98, -8, 1], [58, -8, 1]]), '#b97a50', ...shoeLight(58, 100, -52, -8, leather));
    form(c, (q) => q.roundRect(-52, -13, 156, 15, 5), '#33204a', sh(0, -14, 0, -6, '#c98f70', 0.8));
    for (let i = 0; i < 9; i++) form(c, box(-46 + i * 17, -2, -38 + i * 17, 4), '#33204a');
    c.strokeStyle = '#ffe2a8';
    c.lineWidth = 3.6;
    c.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const [x, y] = [14 + i * 9, -98 + i * 14]; c.beginPath(); c.moveTo(x - 11, y - 1); c.lineTo(x + 9, y + 5); c.stroke(); }
  },
  sneaker(c) {
    const cloth = ['#5fa7a3', '#f4ffe6', '#1d4a66'];
    form(c, (q) => blob(q, [[-46, -66, 1], [-10, -72, 1], [16, -58], [50, -48], [84, -38], [98, -20], [96, -10, 1], [-48, -10, 1], [-52, -36]]), cloth[0], ...shoeLight(-50, 98, -70, -10, cloth));
    form(c, (q) => q.ellipse(-26, -67, 21, 6, -0.12, 0, 7), '#16314f');
    form(c, (q) => blob(q, [[62, -45], [88, -37], [99, -20], [96, -10, 1], [58, -10, 1]]), '#f3ead8', sh(0, -6, 0, -30, '#8a80ac', 0.7));
    form(c, (q) => blob(q, [[-20, -14], [2, -44], [16, -44], [2, -14]]), '#f3ead8');
    form(c, (q) => q.roundRect(-52, -15, 152, 17, 7), '#f6eedd', sh(0, 2, 0, -8, '#8a80ac', 0.9));
    c.strokeStyle = '#fff6e0';
    c.lineWidth = 4;
    c.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const [x, y] = [8 + i * 11, -62 + i * 5]; c.beginPath(); c.moveTo(x - 6, y - 4); c.lineTo(x + 6, y + 8); c.stroke(); }
  },
};
/** A pair is set down: down 0..1, one after the other */
function pair(c, kind, x, down) {
  for (const [dx, y, u] of [[34, -9, down * 1.25 - 0.25], [-34, 8, down * 1.25]]) {
    const v = clamp(u);
    const high = v < 0.7 ? 420 * (1 - (v / 0.7) ** 2) : 16 * Math.sin((Math.PI * (v - 0.7)) / 0.3);
    if (v <= 0) continue;
    form(c, (q) => q.ellipse(x + dx + 24, y + 1, 84, 7, 0, 0, 7), rgba('#17103c', 0.55 * (1 - high / 460)));
    scaled(c, x + dx, y - high, 1, FOOTWEAR[kind], v < 0.7 ? 0.12 * (1 - v / 0.7) : 0);
  }
}
/** The big wrench of the plumber, standing against nothing: it lies on the mat. in 0..1 */
function wrench(c, x, y) {
  const steel = ['#8f97c9', '#fff3cc', '#333272'];
  scaled(c, x, y, 1, (q) => {
    form(q, (k) => k.ellipse(20, 3, 120, 7, 0, 0, 7), rgba('#17103c', 0.55));
    form(q, limb([[-100, -9], [30, -13]], [9, 11]), '#c4553f', sh(0, 0, 0, -16, '#4c1f3c', 0.8), sh(0, -26, 0, -14, '#ffd0a0', 0.8));
    form(q, (k) => blob(k, [[24, -4, 1], [28, -28, 1], [66, -34], [104, -58], [122, -46], [104, -30], [84, -20], [104, -12], [124, -8], [110, 0], [60, 0]]), steel[0], ...shoeLight(24, 124, -58, 2, steel));
    form(q, (k) => k.roundRect(42, -40, 22, 40, 4), '#4a4e90', sh(40, 0, 56, 0, '#fff3cc', 0.8));
  });
}
/** A picture book on edge, a bear on its cover */
function pictureBook(c, x, y) {
  scaled(c, x, y, 1, (q) => {
    form(q, (k) => k.ellipse(10, 2, 84, 7, 0, 0, 7), rgba('#17103c', 0.55));
    form(q, [[-52, -4], [58, 0], [58, -128], [-52, -124]], '#3f5fb8', sh(60, 0, -10, -100, '#1b2560', 0.7), sh(-54, 0, -20, 0, '#ffe2a8', 0.8));
    form(q, [[-62, -8], [-52, -4], [-52, -124], [-62, -122]], '#f7ecd2', sh(-66, 0, -50, 0, '#9a83a8', 0.5));
    form(q, circlePts(4, -58, 27, 30), '#f3c98a');
    for (const s of [-1, 1]) form(q, circlePts(4 + s * 22, -82, 11, 20), '#f3c98a');
    form(q, (k) => k.ellipse(4, -50, 13, 9, 0, 0, 7), '#fff0cf');
    form(q, circlePts(4, -54, 4, 12), INK);
    for (const s of [-1, 1]) form(q, circlePts(4 + s * 10, -65, 3, 10), INK);
  });
}
const JOE = dress(['#3a6ea5', '#ffe6b4', '#173058'], 'light', { hair: '#6b4a34' });
const ANNA = dress(['#a5527e', '#ffe2b0', '#4c1f4c'], 'brown', { hair: '#2a1830' });
const badge = (c, x, y, text, w) => {
  form(c, (q) => q.roundRect(x - w / 2, y - 34, w, 58, 8), '#fff6df', sh(0, y + 28, 0, y - 8, '#c9a0a0', 0.6));
  type(c, text, x, y + 12, { size: 44, font: 'sans', weight: 700, sp: 2, color: INK, align: 'center' });
};
/** The two who came with a face and a name. there 0..1 = they drop into their shoes */
function visitors(c, t, there) {
  if (there <= 0) return;
  const high = 1100 * (1 - s2(there));
  scaled(c, 0, -high, 1, (q) => {
    personF(q, 0, 0, 1010, { t, look: JOE, hair: 'short', short: 1, arms: 'down', turn: 0.2, nod: 0.1, l: 0.8, r: 0.6, shade: 0.35 });
    // bib of his overalls
    form(q, (k) => blob(k, [[-72, -706, 1], [72, -706, 1], [82, -470, 1], [-82, -470, 1]]), '#22386f', sh(0, -460, 0, -640, '#101c48', 0.8), sh(-86, 0, -30, 0, '#ffe6b4', 0.5));
    for (const s of [-1, 1]) form(q, limb([[s * 62, -700], [s * 74, -770], [s * 64, -812]], [12, 12, 11]), '#22386f');
    badge(q, 0, -630, 'JOE', 122);
  });
  scaled(c, 430, -high * 1.1, 1, (q) => {
    personF(q, 0, 0, 940, { t: t + 2, look: ANNA, hair: 'curl', arms: 'pocket', turn: -0.3, nod: 0.1, l: 0.9, r: 0.5, shade: 0.35 });
    badge(q, 0, -596, 'ANNA', 158);
  });
}
/** Paper on a string at his big toe */
function toeTag(c, x, y, t, there) {
  if (there <= 0) return;
  scaled(c, x, y, 1, (q) => {
    q.rotate(0.05 * Math.sin(1.7 * t) + 0.7 * (1 - there));
    q.strokeStyle = '#fff0cf';
    q.lineWidth = 3;
    q.beginPath();
    q.moveTo(0, -52); q.quadraticCurveTo(18, -20, 0, 8);
    q.stroke();
    form(q, [[-150, 30], [-128, 4], [128, 4], [150, 30], [150, 108], [-150, 108]], PAPER[0], sh(150, 110, 20, 30, PAPER[2], 0.7), sh(-150, 0, 0, 60, PAPER[1], 0.8));
    form(q, circlePts(0, 18, 6, 14), '#5a3a6e');
    type(q, 'A PERSON IS', 0, 58, { size: 32, font: 'sans', weight: 700, sp: 1.5, color: INK, align: 'center' });
    type(q, 'CONTROLLING IT.', 0, 94, { size: 32, font: 'sans', weight: 700, sp: 0.5, color: INK, align: 'center' });
  });
}
/** The rest of the mat, still rolled up: x = its middle, y0 … y1 = back and front end, r = radius */
export function rolledUp(ctx, x, y0, y1, r) {
  form(ctx, (q) => q.roundRect(x - r, y0 - r, 2 * r, y1 - y0 + r, r), '#efdcbc', sh(x + r, 0, x - 0.6 * r, 0, '#8a5f86', 0.9), sh(x - r, 0, x, 0, '#fff8e2', 0.9));
  ctx.strokeStyle = rgba('#7a5a92', 0.8);
  ctx.lineWidth = 0.07 * r;
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.ellipse(x, y1 - r, r * (1 - i * 0.2), r * (1 - i * 0.2), 0, 0, 7); ctx.stroke(); }
}
/** What lies in front of the open door: a garden path, a fence, a tree, the house across */
function street(c, X, Y, k, t) {
  const ground = Y(-70);
  form(c, [[X(60), Y(-760)], [X(330), Y(-930)], [X(600), Y(-760)], [X(570), Y(-760)], [X(570), ground], [X(90), ground], [X(90), Y(-760)]], '#f1c184', sh(0, ground, 0, Y(-900), '#fff0c4', 0.85), sh(X(620), 0, X(330), 0, '#c98f78', 0.5));
  for (const x of [170, 420]) form(c, box(X(x), Y(-640), X(x + 78), Y(-500)), '#fff6da');
  form(c, (q) => blob(q, [[X(-330), Y(-520)], [X(-240), Y(-690)], [X(-90), Y(-640)], [X(-60), Y(-480)], [X(-160), Y(-400)], [X(-280), Y(-420)]].map(([x, y], i) => [x + 5 * Math.sin(0.8 * t + i) * k, y])), '#dba46c', sh(X(-60), 0, X(-260), 0, '#fff0c4', 0.8));
  form(c, limb([[X(-190), ground], [X(-196), Y(-420)]], [22 * k, 15 * k]), '#c98f78');
  form(c, box(X(-400), Y(-112), X(900), ground), '#d6b06e', sh(0, ground, 0, Y(-130), '#fff0c4', 0.7));
  form(c, [[X(170), Y(-112)], [X(290), Y(-112)], [X(520), ground], [X(-20), ground]], '#fff2cc');
  for (let x = -330; x < 800; x += 46) { // pickets, a gate where the path is
    if (x > 120 && x < 300) continue;
    form(c, [[X(x), ground + 4], [X(x), Y(-222)], [X(x + 13), Y(-244)], [X(x + 26), Y(-222)], [X(x + 26), ground + 4]], '#c58f80', sh(X(x + 28), 0, X(x + 4), 0, '#fff3d0', 0.85));
  }
  for (const [x0, x1] of [[-330, 118], [304, 800]]) for (const y of [-196, -124]) form(c, box(X(x0), Y(y), X(x1), Y(y + 13)), '#b57f7c', sh(0, Y(y - 2), 0, Y(y + 8), '#fff3d0', 0.8));
}
/** 1.44 to 1.49. edge = px where the mat ends that is rolling out, null = all of it · shoes = [0..1, 0..1] · tools = [0..1, 0..1] with their words · there = the visitors · tag 0..1 */
export function doormat(ctx, t, { cam, edge = null, shoes = [1, 1], tools = [1, 1], there = 0, tag = 0 }) {
  const [mx, floor, k] = cam;
  const X = (x) => 960 + (x - mx) * k;
  const Y = (y) => floor + y * k;
  const horizon = Y(-70);
  // wall and open door
  const night = (from, to, colour, alpha) => sh(X(to), 0, X(from), 0, colour, alpha, 1); // darker and darker to the right
  form(ctx, box(0, 0, W, horizon + 2), '#a87a8e', sh(0, 0, 0, horizon, '#6b5a9c', 0.8, 1), night(1300, 2700, '#2a2c78', 1), sh(X(-1500), 0, X(-380), 0, '#2a2c78', 1, 1));
  for (let x = -1900; x < 5200; x += 170) if (X(x) > -20 && X(x) < W + 20) form(ctx, box(X(x), Y(-560), X(x) + 5 * k, horizon), rgba('#1c1c58', 0.35));
  form(ctx, box(0, Y(-590), W, Y(-560)), '#e0b48e', night(1300, 2700, '#3d3f90', 1));
  const [d0, d1] = DAYLIGHT.map(X);
  if (d1 > 0) {
    form(ctx, box(d0 - 60 * k, -20, d1 + 60 * k, horizon), '#5a62b4', sh(d0 - 60 * k, 0, d0, 0, '#ffeab8', 0.7), sh(d1 + 60 * k, 0, d1, 0, '#ffeab8', 0.7));
    form(ctx, box(d0, -20, d1, horizon), '#ffd98c', sh(0, horizon, 0, horizon - 500 * k, '#fff8e0', 1), sh(0, -20, 0, 0.6 * horizon, '#f0b26a', 0.7));
    ctx.save();
    ctx.beginPath();
    ctx.rect(d0, -20, d1 - d0, horizon + 20);
    ctx.clip();
    street(ctx, X, Y, k, t);
    ctx.restore();
  }
  // floor, the light lies across it
  form(ctx, box(0, horizon, W, H + 40), '#edbd82', sh(0, H + 40, 0, horizon, '#a8687c', 0.75, 1), night(1000, 2700, '#262a72', 1), sh(X(-1100), 0, X(-300), 0, '#262a72', 1, 1));
  // the mat in perspective: back edge, front edge, its thick front
  const end = edge === null ? MAT_ENDS[1] : mx + (edge - 960) / k;
  const [y0, y1, y2] = [Y(-46), Y(28), Y(66)];
  const squeeze = 0.985;
  const at = (x, back) => (back ? 960 + (X(x) - 960) * squeeze : X(x));
  form(ctx, [[at(MAT_ENDS[0], 1), y0], [at(end, 1), y0], [X(end), y1], [X(MAT_ENDS[0]), y1]], '#efdcbc', night(1700, 3200, '#4a3f86', 0.92));
  for (let x = MAT_ENDS[0] + 24, i = 0; x < end - 40; x += 62, i++) {
    if (X(x + 40) < -80 || X(x) > W + 80) continue;
    form(ctx, [[at(x, 1), y0], [at(x + 30, 1), y0], [X(x + 30), y1], [X(x), y1]], mixHex('#7a5a92', '#2f2a6c', clamp((x - 900) / 1900)), sh(0, y1, 0, y0, '#fff0c8', 0.12));
  }
  form(ctx, box(X(MAT_ENDS[0]), y1, X(end), y2), '#e6cfae', sh(0, y2 + 4, 0, y1, '#8a6a8e', 0.7), sh(0, y1 - 3, 0, y1 + 9 * k, '#fff8e2', 0.9), night(1500, 3100, '#3b3278', 0.94));
  for (const [text, x, on] of [['PLUMBER', 14, tools[0]], ['BABYSITTER', 440, tools[1]]]) type(ctx, text, X(x), mix(y1, y2, 0.5) + 9.4 * k, { size: 27 * k, font: 'sans', weight: 700, sp: 2.4 * k, color: INK, align: 'center', a: s2(on) * (1 - s2(there)) });
  scaled(ctx, X(0), floor, k, (c) => {
    visitors(c, t, there);
    if (shoes[0] > 0) pair(c, 'boot', -20, shoes[0]);
    if (shoes[1] > 0) pair(c, 'sneaker', 400, shoes[1]);
    if (tools[0] > 0) wrench(c, 178, 6 - 380 * (1 - Math.min(1, tools[0] * 1.6)) ** 2);
    if (tools[1] > 0) pictureBook(c, 570, 2 - 380 * (1 - Math.min(1, tools[1] * 1.6)) ** 2);
  });
  for (const [x, on] of [[1660, 1], [2860, 0]]) {
    if (X(x) < -700 * k - 200 || X(x) > W + 700 * k) continue;
    const dim = clamp((x - 1700) / 1100);
    const look = { yaw: 26, only: ['legs'], eye: 60, far: 1100, l: 1 - 0.75 * dim, r: 0.15, shade: mix(0.55, 1, dim), t };
    giant(ctx, X(x), Y(-4), 2350 * k, look);
    const { left, right } = giantAt(X(x), Y(-4), 2350 * k, look).feet;
    const toe = left.toe[0] < right.toe[0] ? left.toe : right.toe;
    if (on) scaled(ctx, toe[0], toe[1] - 72 * k, k, (c) => toeTag(c, 0, 0, t, tag));
  }
  if (X(2700) < W + 700 * k) form(ctx, box(0, 0, W, H), null, night(2150, 2800, '#0d0c33', 0.6)); // here the light ends
}

// ═════════════════════════ 4 · the giant made of glass ═════════════════════════

export const GLASS = { x: 1080, y: 926, h: 838, yaw: 14, eye: 30, far: 1250 };
const PATCHES = [['#e7a13d', '#7a3d2a'], ['#5fa7a3', '#1d4a66'], ['#c46a8e', '#54244c'], ['#8f7fd0', '#3a2f7a'], ['#d9c07a', '#6b4a3a']];
/** Mending on his socks. n = how many patches are there, a new one grows */
function mending(c, feet, h, n) {
  const r = prng(77);
  for (let i = 0; i < 26; i++) {
    const foot = i % 2 ? feet.left : feet.right;
    const [u, v, turn] = [r(), r(), r() - 0.5];
    const grown = bk(clamp(n - i));
    if (grown <= 0) continue;
    const low = i < 14; // on the foot, later up the shaft
    const x = low ? mix(foot.heel[0], foot.toe[0], 0.1 + 0.95 * u) : foot.ankle[0] + (u - 0.5) * 0.085 * h;
    const y = low ? foot.toe[1] - (0.02 + 0.055 * v) * h : foot.ankle[1] - (0.0 + 0.055 * v) * h;
    const size = (0.021 + 0.011 * r()) * h * grown;
    const [base, dark] = PATCHES[i % 5];
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    form(c, box(-size, -0.8 * size, size, 0.8 * size), base, sh(size, 0.8 * size, -0.2 * size, 0, dark, 0.6));
    c.strokeStyle = '#fff4d6';
    c.lineWidth = 2.4;
    c.setLineDash([5, 4]);
    c.strokeRect(-0.8 * size, -0.6 * size, 1.6 * size, 1.2 * size);
    c.restore();
  }
}
const yearsPlace = () => art('s1b years', W + 80, H + 80, (c) => {
  c.drawImage(plate(W + 80, 900, (x, y) => 0.24 + 0.5 * Math.exp(-((Math.hypot((x - 1080) * 0.8, y - 760) / 620) ** 2)) + 0.16 * (y / 900), [[0, '#231a5a'], [0.35, '#4a3f96'], [0.65, '#a5719c'], [0.86, '#eaa974'], [1, '#ffe0a0']], { grain: 0.18, seed: 21 }), 0, 0);
  for (let i = 0; i < 12; i++) form(c, box(i * 180 + 10, 0, i * 180 + 15, 880), rgba('#231a5a', 0.3));
  form(c, box(0, 846, W + 80, 880), '#6a5aa6', sh(0, 884, 0, 862, '#231a5a', 0.8), sh(0, 842, 0, 856, '#ffe0a0', 0.8));
  c.drawImage(plate(W + 80, 240, (x, y) => 0.32 + 0.6 * Math.exp(-((Math.hypot((x - 1080) * 0.62, (y - 20) * 2.2) / 520) ** 2)), [[0, '#1f1a55'], [0.4, '#6b4a8c'], [0.7, '#d99a68'], [1, '#ffe7ac']], { grain: 0.18, seed: 22 }), 0, 880);
});
/** Where the ladder stands: [x, top, foot] in px */
export function ladderAt(t) {
  const { x, y, h, ...view } = GLASS;
  const { chest } = giantAt(x, y, h, { ...view, t });
  return [chest.x, chest.y - 8 + 0.865 * 0.118 * h, LADDER_FOOT];
}
/** Light of one year: a window that wanders over the wall and over the floor. u 0..1 from the left to the right */
function yearLight(ctx, u) {
  if (u <= 0 || u >= 1) return;
  const x = mix(-700, W + 500, u);
  const a = Math.sin(Math.PI * u);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [dx, w] of [[-80, 760], [90, 420]]) { // one broad window, its middle a little brighter: no flicker
    form(ctx, [[x + dx, 40], [x + dx + w, 20], [x + dx + w - 170, 846], [x + dx - 170, 846]], rgba('#ffcf8a', 0.085 * a));
    form(ctx, [[x + dx - 170, 846], [x + dx + w - 170, 846], [x + dx + w - 330, 1120], [x + dx - 330, 1120]], rgba('#ffdfa0', 0.08 * a));
  }
  ctx.restore();
}
/** Where the little door sits in him, and its ladder: [top x, y, foot x, y] in px */
const LADDER_FOOT = 968;
export function rungs(ctx, x, top, foot, wide, down) {
  if (down <= 0) return;
  const end = mix(top, foot, down);
  const wood = (y, light) => mixHex('#a8661f', '#ffe9ae', light);
  for (let y = top + 16; y < end - 4; y += 26) form(ctx, box(x - wide, y - 3, x + wide, y + 3), wood(y, 0.8), sh(0, y + 4, 0, y - 1, '#8a5522', 0.8));
  for (const s of [-1, 1]) form(ctx, box(x + s * wide - 4, top, x + s * wide + 4, end), wood(0, 0.95), sh(x + s * wide + 5, 0, x + s * wide - 3, 0, '#a8661f', 0.8));
}
/**
 * 1.50, 1.51, from below: he is glass, the years run over him. years = [0..1, …] the light of each year · mended = patches on his socks
 * level 0..1 = the software rises · think 0..1 · door 0..1 · jacket 0..1 = taken from the hook · climb = steps down the ladder (1 = two rungs), null = still inside
 */
export function madeOfGlass(ctx, t, { years = [], mended = 0, level = 0, think = 0, door = 0, down = 0, jacket = 0, climb = null, body = true }) {
  ctx.drawImage(yearsPlace(), -40 + osc(t, 8, 6), -40);
  years.forEach((u) => yearLight(ctx, u));
  const { x, y, h, ...view } = GLASS;
  const how = { ...view, mode: 'glass', level: 0.06 + 0.94 * level, l: 0.6, r: 1, t, ground: 0 };
  const spots = giantAt(x, y, h, how);
  // its shadow and the light that falls through the glass
  for (const foot of [spots.feet.left, spots.feet.right]) form(ctx, [[foot.heel[0] - 40, foot.toe[1] - 6], [foot.toe[0] + 34, foot.toe[1] - 6], [foot.toe[0] + 120, H + 40], [foot.heel[0] - 70, H + 40]], rgba('#1f1650', 0.3), sh(0, y, 0, y + 90, '#1f1650', 0.45));
  if (level > 0) halo(ctx, x, y + 20, 420, P.c2, 0.4 * level, { flat: 0.2 });
  halo(ctx, x, y - 0.55 * h, 560, '#ffd9a0', 0.34, { grain: 0.25 });
  if (body) giant(ctx, x, y, h, how);
  mending(ctx, spots.feet, h, mended);
  const { x: hx, y: hy, r } = spots.head;
  if (think > 0) for (let i = 0; i < 3; i++) {
    const on = think * (0.55 + 0.45 * Math.sin(5 * t - 1.1 * i));
    halo(ctx, hx + (i - 1) * 0.42 * r, hy - 0.34 * r, 0.5 * r, P.c2, 0.8 * on);
    form(ctx, circlePts(hx + (i - 1) * 0.42 * r, hy - 0.34 * r, 0.1 * r, 20), rgba(P.c0 ?? '#e6fbff', on));
  }
  const [dx, dy, dw] = [spots.chest.x, spots.chest.y - 8, 0.118 * h];
  const tall = 1.36 * dw;
  if (door > 0) {
    const sill = dy + 0.865 * dw;
    chestDoor(ctx, dx, dy, dw, { seam: Math.min(1, door * 3), open: lin(0.3, 1, door), light: 1, hinge: 'left', inside: (c, { w, h: high }) => {
      form(c, box(-w / 2, -high, w / 2, 0), '#ffe7a6', orb(0, -0.5 * high, 0.8 * high, '#fffbe6', 1), sh(-w / 2, 0, -0.1 * w, 0, '#e8a94a', 0.7));
      form(c, limb([[0.32 * w, -0.86 * high], [0.32 * w, -0.8 * high]], [2, 2]), '#8a5522');
      const px = mix(-0.05, 0.02, jacket) * w;
      if (climb === null) pilot(c, px, -2, tall * (high / (1.73 * dw)), { pose: { mix: ['stand', 'wave', Math.sin(Math.PI * clamp(jacket))] }, yaw: 25, glasses: false, glow: 0.2, t });
      if (climb === null) { // off the hook and over his shoulders
        const k = (tall * high) / (1.73 * dw);
        const onHook = [[0.32, -0.83], [0.45, -0.72], [0.42, -0.4], [0.2, -0.4], [0.2, -0.72]].map(([fx, fy]) => [fx * w, fy * high]);
        const onHim = [[0, -0.8], [0.13, -0.76], [0.15, -0.42], [-0.15, -0.42], [-0.13, -0.76]].map(([fx, fy]) => [px + fx * k, fy * k]);
        const put = s2(lin(0.35, 0.95, jacket));
        const cloth = onHook.map(([hx, hy], i) => [mix(hx, onHim[i][0], put), mix(hy, onHim[i][1], put)]);
        form(c, (q) => blob(q, cloth), '#6a4fae', sh(cloth[4][0], 0, mix(cloth[4][0], cloth[1][0], 0.6), 0, '#ffe08a', 0.6));
      }
    } });
    rungs(ctx, dx, sill, LADDER_FOOT, 25, down);
    if (climb !== null) {
      const py = sill + 6 + 2 * RUNG * tall * climb + 0.32 * tall * clamp(climb * 2);
      pilot(ctx, dx, py, tall, { pose: 'climb', yaw: 180, ph: -climb, glasses: false, glow: 0.35, t });
      form(ctx, (q) => blob(q, [[dx - 0.13 * tall, py - 0.76 * tall], [dx + 0.13 * tall, py - 0.76 * tall], [dx + 0.15 * tall, py - 0.42 * tall], [dx - 0.15 * tall, py - 0.42 * tall]]), '#6a4fae', sh(dx - 0.16 * tall, 0, dx, 0, '#ffe08a', 0.7), sh(dx + 0.17 * tall, 0, dx, 0, '#33235f', 0.7));
    }
  }
}

// ═════════════════════════ 5 · the laundry robot ═════════════════════════

const SEA = ['#5fa79b', '#efffe4', '#1c4a60'];
const DEEP = ['#2f6f78', '#bfeee0', '#123448'];
/**
 * A slim pillar on wheels with two arms and a small round head, nobody's product. (x, y) = floor under its middle, h = height.
 * hands = [[x, y], [x, y]] in its units (1000 = height, origin at the floor) · way = px rolled (turns the wheels) · look −1..1 = where the head looks · lean in radians
 * door 0..1 = the small door in its chest, inside(c, { w, h }) · lamp 0..1 = a human is inside · before(c) = what it holds, between the arms · l, r = light on its edges
 */
function helper(ctx, x, y, h, { hands = [[-150, -380], [150, -380]], way = 0, look = 0, lean = 0, door = 0, inside, lamp = 0, before, l = 1, r = 0.35, shade = 0.75, t = 0, sill = null } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    c.rotate(lean);
    const turn = way / ((h / 1000) * 44);
    const body = (x0, x1, y0, y1) => [sh(x1 + 6, 0, x0 + 0.35 * (x1 - x0), 0, SEA[2], shade), sh(x0 - 5, 0, x0 + 0.5 * (x1 - x0), 0, SEA[1], l), sh(x1 + 5, 0, x1 - 0.25 * (x1 - x0), 0, SEA[1], r)];
    for (const wx of [-112, 0, 112]) {
      form(c, circlePts(wx, -42, 42, 40), '#1d2150', sh(wx - 44, 0, wx, 0, '#ffe7b4', 0.45 * l));
      form(c, circlePts(wx, -42, 25, 30), '#8f97c9', sh(wx, -14, wx, -50, '#333272', 0.8));
      for (let i = 0; i < 3; i++) { const a = turn + (i * Math.PI * 2) / 3; form(c, circlePts(wx + 14 * Math.cos(a), -42 + 14 * Math.sin(a), 4.5, 10), '#1d2150'); }
    }
    form(c, (q) => q.roundRect(-172, -122, 344, 84, 40), DEEP[0], ...body(-172, 172, -122, -38), sh(0, -34, 0, -86, DEEP[2], 0.8), sh(0, -126, 0, -104, DEEP[1], 0.7));
    form(c, (q) => q.roundRect(-74, -800, 148, 690, 60), SEA[0], ...body(-74, 74, -800, -110));
    form(c, box(-74, -196, 74, -186), rgba(SEA[2], 0.6));
    form(c, box(-74, -664, 74, -656), rgba(SEA[2], 0.6));
    // head: a small dish on a neck
    form(c, (q) => q.roundRect(-18, -848, 36, 60, 10), DEEP[0], sh(20, 0, -10, 0, DEEP[2], 0.9));
    c.save();
    c.translate(0, -886);
    c.rotate(0.06 * look);
    form(c, (q) => q.roundRect(-106, -52, 212, 104, 50), SEA[0], ...body(-106, 106, -52, 52), sh(0, -58, 0, -20, SEA[1], 0.7));
    form(c, (q) => q.roundRect(-76 + 14 * look, -26, 152, 52, 26), '#0e1540');
    if (lamp > 0) for (const s of [-1, 1]) form(c, circlePts(s * 28 + 24 * look, 0, 8, 16), mixHex('#0e1540', P.amber, lamp));
    c.restore();
    // the little door
    const [w, tall] = [92, 176];
    form(c, (q) => q.roundRect(-w / 2 - 5, -596, w + 10, tall + 10, 8), DEEP[2]);
    if (door > 0 || lamp > 0) {
      c.save();
      c.beginPath();
      c.rect(-w / 2, -591, w, tall);
      c.clip();
      form(c, box(-w / 2, -591, w / 2, -591 + tall), '#ffe2a0', orb(0, -500, 120, '#fffbe6', 0.9));
      c.translate(0, -591 + tall);
      inside?.(c, { w, h: tall });
      c.restore();
    }
    const leaf = w * Math.cos(1.9 * door);
    form(c, [[-w / 2, -591], [-w / 2 + leaf, -591 - 16 * Math.sin(1.9 * door)], [-w / 2 + leaf, -591 + tall + 16 * Math.sin(1.9 * door)], [-w / 2, -591 + tall]], DOOR.base, sh(-w / 2, 0, -w / 2 + leaf, 0, DOOR.lit, 0.5), sh(0, -400, 0, -520, DOOR.dark, 0.6));
    if (door < 0.4) form(c, circlePts(-w / 2 + 0.86 * leaf, -500, 6, 12), DOOR.brass);
    sill?.(c);
    // arms: the left one, the thing, the right one
    const arm = (side, [hx, hy]) => {
      const shoulder = [side * 78, -640];
      const elbow = joint(shoulder, [hx, hy], 215, 205, side > 0 ? -1 : 1);
      form(c, limb([shoulder, elbow, [hx, hy]], [34, 29, 24]), DEEP[0], sh(0, Math.max(elbow[1], hy) + 34, 0, Math.min(shoulder[1], hy) - 20, DEEP[2], 0.8), sh(Math.min(shoulder[0], elbow[0], hx) - 34, 0, Math.min(shoulder[0], elbow[0], hx) + 40, 0, DEEP[1], 0.8 * l), sh(0, Math.min(shoulder[1], elbow[1], hy) - 34, 0, Math.min(shoulder[1], elbow[1], hy) + 18, DEEP[1], 0.5));
      form(c, circlePts(...elbow, 25, 28), SEA[0], sh(elbow[0] - 28, 0, elbow[0], 0, SEA[1], 0.8));
      form(c, circlePts(...shoulder, 40, 36), SEA[0], sh(shoulder[0] - 42, 0, shoulder[0] + 6, 0, SEA[1], l), sh(shoulder[0] + 42, shoulder[1] + 30, shoulder[0] - 6, shoulder[1], SEA[2], 0.8));
    };
    const pad = (side, [hx, hy]) => { form(c, (q) => q.roundRect(hx - 30, hy - 20, 60, 50, 20), SEA[0], sh(hx - 32, 0, hx, 0, SEA[1], 0.8), sh(0, hy + 34, 0, hy, SEA[2], 0.8)); };
    hands.forEach((one, i) => arm(i ? 1 : -1, one));
    before?.(c);
    hands.forEach((one, i) => pad(i ? 1 : -1, one));
  });
}

const CLOTHES = [['#f3ead8', '#9a86b4'], ['#e8a15c', '#7a3d4c'], ['#7f8fe0', '#2f327e'], ['#d98aa8', '#5c2c5c'], ['#8fc6b4', '#2a5a6e'], ['#f6d27a', '#94593c']];
/** A basket of laundry. (x, y) = floor under it, w = width. neat 0..1 = the heap has become a smooth stack */
export function basket(ctx, x, y, w, { neat = 0, seed = 1 } = {}) {
  scaled(ctx, x, y, w / 400, (c) => {
    const r = prng(400 + seed);
    const heap = (share) => {
      if (share <= 0) return;
      const cloth = (i, px, py, wide, high, hang) => { // a piece of clothing, thrown on the others: soft peak, folds, a corner that hangs down
        const [base, dark] = CLOTHES[(i + seed) % 6];
        const [w, h] = [wide * share, high * share];
        form(c, (q) => blob(q, [[px - w, py + 8], [px - 0.72 * w, py - 0.62 * h], [px - 0.18 * w, py - h], [px + 0.24 * w, py - 0.82 * h], [px + 0.66 * w, py - 0.7 * h], [px + w, py - 4], [px + 0.8 * w, py + hang], [px + 0.42 * w, py + 0.4 * hang + 10], [px - 0.3 * w, py + 14]]), base,
          sh(px + w, py + 20, px - 0.1 * w, py - 0.6 * h, dark, 0.75), sh(px - w - 4, 0, px - 0.3 * w, 0, '#fff8e0', 0.7));
        c.strokeStyle = rgba(dark, 0.55);
        c.lineWidth = 5;
        c.lineCap = 'round';
        for (const f of [-0.45, 0.02, 0.44]) { c.beginPath(); c.moveTo(px + f * w, py - (0.66 - 0.3 * Math.abs(f)) * h); c.quadraticCurveTo(px + (f + 0.16) * w, py - 0.3 * h, px + (f + 0.06) * w, py + 4); c.stroke(); }
      };
      cloth(0, -30, -262, 104, 84, 0);
      cloth(1, 74, -248, 96, 70 + 10 * r(), 20);
      cloth(2, -98, -216, 92, 74 + 10 * r(), 54);
      cloth(3, 96, -208, 94, 62, 70);
      cloth(4, 0, -204, 112, 66 + 12 * r(), 26);
    };
    const stack = (share) => {
      for (let i = 0; i < 6; i++) {
        const u = clamp(share * 6 - i);
        if (u <= 0) continue;
        const y0 = -198 - i * 32 - 60 * (1 - u);
        const [base, dark] = CLOTHES[(i + seed) % 6];
        form(c, (q) => q.roundRect(-138, y0 - 30, 276, 32, [15, 6, 6, 15]), base, sh(0, y0 + 4, 0, y0 - 18, dark, 0.75), sh(-142, 0, -60, 0, '#fff8e0', 0.7));
        form(c, box(-120, y0 - 16, 138, y0 - 13), rgba(dark, 0.6));
      }
    };
    form(c, (q) => q.ellipse(0, -196, 178, 26, 0, 0, 7), '#3a1f3e');
    heap(1 - s2(clamp(neat * 1.6)));
    stack(s2(clamp(neat * 1.6 - 0.4)) );
    form(c, (q) => blob(q, [[-190, -200, 1], [190, -200, 1], [160, -4, 1], [-160, -4, 1]]), '#c08a55', sh(0, 10, 0, -190, '#5a2f40', 0.8), sh(-196, 0, -70, 0, '#ffe7ac', 0.9));
    for (let row = 0; row < 5; row++) for (let i = 0; i < 12; i++) {
      const u = (i + (row % 2) * 0.5) / 12;
      const half = mix(184, 162, row / 5);
      form(c, (q) => q.roundRect(-half + 2 * half * u + 3, -178 + row * 35, (2 * half) / 12 - 7, 27, 9), rgba('#5a2f40', 0.26));
    }
    form(c, (q) => q.roundRect(-200, -214, 400, 26, 13), '#d9a468', sh(0, -186, 0, -204, '#6a3a40', 0.7), sh(-204, 0, -80, 0, '#fff0c4', 0.9));
  });
}

/** 1.52: a laundry room in the morning */
const laundryRoom = () => art('s1b laundry room', W + 160, H + 120, (c) => {
  c.translate(80, 60);
  c.drawImage(plate(W + 160, 880, (x, y) => 0.42 + 0.42 * clamp(1.1 - Math.abs((x - 0.55 * y) - 760) / 620) + 0.1 * (1 - x / 2000), [[0, '#2f4a8a'], [0.35, '#5f86b8'], [0.62, '#b9c9c4'], [0.82, '#ffe6ae'], [1, '#fff6d6']], { grain: 0.17, seed: 31 }), -80, -60);
  // tiles up to the shelf
  for (let i = 0; i < 26; i++) form(c, box(-80 + i * 82, 470, -78 + i * 82, 820), rgba('#2f4a8a', 0.2));
  for (let j = 0; j < 5; j++) form(c, box(-80, 470 + j * 82, W + 80, 472 + j * 82), rgba('#2f4a8a', 0.2));
  // the window on the left, blind half down
  slab(c, 60, 70, 420, 560, 6, ['#e9dcc4', '#8a7aa6', '#fff6d6']);
  form(c, box(88, 98, 392, 532), '#ffefc0', sh(0, 540, 0, 200, '#ffcf86', 0.6));
  form(c, (q) => blob(q, [[88, 532, 1], [88, 430], [160, 380], [230, 420], [310, 360], [392, 410], [392, 532, 1]]), '#8fc0a4', sh(0, 540, 0, 380, '#4f8a94', 0.7));
  form(c, box(232, 98, 248, 532), '#e9dcc4', sh(250, 0, 232, 0, '#8a7aa6', 0.7));
  form(c, box(88, 306, 392, 320), '#e9dcc4', sh(0, 322, 0, 306, '#8a7aa6', 0.7));
  // floor
  c.drawImage(plate(W + 160, 320, (x, y) => 0.4 + 0.5 * clamp(1.15 - Math.abs(x + 0.9 * y - 1160) / 560), [[0, '#2b3f7c'], [0.4, '#6a7fae'], [0.7, '#e3c79c'], [1, '#fff0c4']], { grain: 0.18, seed: 32 }), -80, 820);
  for (let i = -8; i < 20; i++) form(c, [[960 + (i - 6) * 130, 820], [963 + (i - 6) * 130, 820], [966 + (i - 6) * 215, 1140], [958 + (i - 6) * 215, 1140]], rgba('#2b3f7c', 0.28));
  form(c, box(-80, 806, W + 80, 826), '#d7cbb8', sh(0, 830, 0, 812, '#5a6090', 0.8));
  // shelf with things for the wash
  form(c, box(520, 330, 1180, 348), '#c79a6e', sh(0, 352, 0, 334, '#5a3a5a', 0.8));
  for (const [x, w, h, colour] of [[560, 70, 96, '#7f8fe0'], [650, 56, 120, '#f3ead8'], [724, 90, 70, '#e8a15c'], [980, 60, 110, '#8fc6b4'], [1056, 84, 84, '#d98aa8']]) slab(c, x, 330 - h, x + w, 330, 10, [colour, '#3a3a7a', '#fff6d6'], { rim: [1, 0.2, 0.7] });
  // two machines
  for (const x of [520, 850]) {
    slab(c, x, 470, x + 300, 830, 22, ['#dfe3ee', '#6c78ac', '#fffdf0'], { rim: [1, 0.2, 1] });
    form(c, circlePts(x + 150, 668, 112, 60), '#8f9cc8', sh(x + 40, 580, x + 170, 700, '#fffdf0', 0.8));
    form(c, circlePts(x + 150, 668, 88, 50), '#24346e', orb(x + 120, 630, 80, '#7fb0d8', 0.7));
    form(c, box(x + 26, 500, x + 120, 534), '#8f9cc8');
    for (const dx of [190, 232, 270]) form(c, circlePts(x + dx, 517, 13, 20), '#8f9cc8', sh(x + dx - 14, 0, x + dx, 0, '#fffdf0', 0.9));
  }
});
export const FLOOR52 = 930;
/** 1.52. x = where it stands, way = px it has rolled · proof 0..1 = the light finds it · down 0..1 = it sets the basket on the floor, holds false = lets go · robot 0..1 = it is there */
export function laundry(ctx, t, { x, way, proof = 0, near = 0, robot = 1, down = 0, holds = true }) {
  scaled(ctx, 960, 540, 1 + 0.05 * near, (c) => {
    c.translate(-960, -540);
    c.drawImage(laundryRoom(), -80, -60);
    for (const [mx, dir] of [[670, 1], [1000, -1]]) for (let i = 0; i < 5; i++) { // washing goes round in the machines
      const a = dir * 2.2 * t + i * 1.256;
      const [base, dark] = CLOTHES[(i * 2 + (dir > 0 ? 0 : 3)) % 6];
      const [px, py] = [mx + 46 * Math.cos(a), 668 + 46 * Math.sin(a)];
      form(c, (q) => blob(q, [[px - 26, py], [px, py - 24], [px + 27, py - 4], [px + 6, py + 24]]), base, sh(px + 26, py + 20, px - 8, py - 8, dark, 0.8));
    }
    form(c, circlePts(670, 668, 88, 50), null, sh(600, 590, 680, 680, '#ffffff', 0.4));
    form(c, circlePts(1000, 668, 88, 50), null, sh(930, 590, 1010, 680, '#ffffff', 0.4));
    c.save(); // the slanted light
    c.globalCompositeOperation = 'screen';
    form(c, [[392, 98], [392, 532], [1240, 1100], [1700, 1100]], rgba('#ffe3a4', 0.16 + 0.16 * proof), sh(392, 300, 1400, 1000, '#ffefc0', 0.35));
    c.restore();
    for (let i = 0; i < 24; i++) { const r = prng(700 + i); const u = r(); form(c, circlePts(420 + 900 * u + 20 * Math.sin(0.4 * t + i), 260 + 560 * u + 200 * (r() - 0.5) + 16 * Math.sin(0.5 * t + 2 * i), 1.8 + 2 * r(), 10), rgba('#fffbe6', 0.7)); }
    if (robot <= 0) return;
    c.globalAlpha *= robot;
    form(c, [[x - 110, FLOOR52 - 6], [x + 150, FLOOR52 - 6], [x + 640, H + 60], [x + 210, H + 60]], rgba('#26326e', 0.5), sh(x, FLOOR52, x + 300, H + 60, '#26326e', 0.3));
    const hold = -470 + 330 * down;
    helper(c, x, FLOOR52, 700, { way, t, look: -0.5 + 0.2 * Math.sin(0.9 * t), l: 1, r: 0.25, hands: [[-178, hold], [178, hold]], before: (q) => holds && basket(q, 0, hold + 168 + 4 * Math.sin(8 * t) * (1 - proof), 400, { seed: 0 }) });
  });
}

// ── 1.53 · twenty homes ──
const ROAD = { x: 0.35, h: 0.72, d: 3.2, yh: 470, f: 1500 };
const HOME = (i) => 1.4 + i * 2.5; // Z of the door of home i
const FRONTS = [['#4f7fb0', '#ffe9b4', '#26356e'], ['#c98f6a', '#ffeab8', '#5c3050'], ['#7f8fd0', '#ffe9b4', '#33357e'], ['#d9b26a', '#fff2c4', '#7a4a4c'], ['#a5719c', '#ffe2b0', '#4c2a5e']];
/** 1.53: baskets in front of twenty doors, down to the horizon. at = the home it has just come to (0..20) · shown 0..1 = 20 HOMES · first false = without the first basket · folded 0..1 = its stack */
export function twentyHomes(ctx, t, { at, shown = 0, first = true, folded = 0 }) {
  const S = stage(ROAD);
  ctx.drawImage(art('s1b morning road', W, H, (c) => {
    c.drawImage(plate(W, 480, (x, y) => 0.4 + 0.6 * Math.exp(-((Math.hypot((x - 1180) * 0.7, y - 470) / 420) ** 1.6)), [[0, '#7f9ad8'], [0.5, '#c9c2d8'], [0.75, '#ffd9a0'], [1, '#fff6d8']], { grain: 0.16, seed: 41 }), 0, 0);
    c.drawImage(plate(W, 620, (x, y) => 0.22 + 0.78 * clamp(1 - Math.hypot((x - 1180) / 1500, y / 700)), [[0, '#3a3a86'], [0.45, '#8a6f9e'], [0.75, '#efb886'], [1, '#ffedc0']], { grain: 0.17, seed: 42 }), 0, 468);
    for (const Xs of [2.2, 3.4, 5.2]) form(c, [S.pt(Xs, 0, -2.4), S.pt(Xs + 0.06, 0, -2.4), S.pt(Xs + 0.06, 0, 60), S.pt(Xs, 0, 60)], rgba('#fff2cc', 0.5));
    for (const [Xs, Zs, r] of [[6, 14, 1.5], [6.4, 22, 1.7], [6, 32, 1.6], [6.6, 44, 1.9], [6.2, 8, 1.4]]) { // trees across the road
      const [px, py] = S.pt(Xs, 0, Zs);
      const k = S.k(Zs);
      form(c, limb([[px, py], [px, py - 1.8 * k]], [0.12 * k, 0.09 * k]), '#7a4f5c');
      form(c, circlePts(px, py - 2.7 * k, r * 0.8 * k, 40), '#7fae9a', sh(px + r * k, 0, px - 0.4 * r * k, 0, '#36607e', 0.7), sh(px - r * k, 0, px - 0.2 * k, 0, '#fff0c0', 0.8));
    }
  }), 0, 0);
  const wall = -2.1;
  const quad = (Z0, Z1, y0, y1, X = wall) => [S.pt(X, y0, Z0), S.pt(X, y0, Z1), S.pt(X, y1, Z1), S.pt(X, y1, Z0)];
  ctx.drawImage(art('s1b twenty fronts', W, H, (c) => {
    for (let i = 19; i >= 0; i--) {
      const Z = HOME(i);
      const near = Math.max(-2.3, Z - 1.25);
      const [base, lit, dark] = FRONTS[i % 5];
      const far = i / 20;
      const shade = [sh(S.X(wall, near), 0, S.X(wall, Z + 1.25), 0, dark, 0.5 * (1 - far)), sh(S.X(wall, Z + 1.25), 0, S.X(wall, near), 0, lit, 0.75)];
      const roof = [S.pt(wall, 2.9, near), S.pt(wall, 3.9, Z), S.pt(wall, 2.9, Z + 1.25)];
      form(c, [S.pt(wall, 0, near), S.pt(wall, 0, Z + 1.25), S.pt(wall, 2.9, Z + 1.25), roof[1], S.pt(wall, 2.9, near)], mixHex(base, '#ffdca4', 0.55 * far), ...shade);
      form(c, quad(Z - 0.42, Z + 0.42, 0, 2.05), mixHex(dark, '#e0a878', 0.6 * far), sh(S.X(wall, Z + 0.45), 0, S.X(wall, Z - 0.4), 0, lit, 0.5));
      form(c, quad(Z - 0.32, Z + 0.32, 1.45, 1.92), '#ffefb8');
      form(c, circlePts(S.X(wall, Z + 0.3), S.Y(1.0, Z + 0.3), 0.035 * S.k(Z), 12), P.g1);
      for (const dz of [0.85]) form(c, quad(Z + dz - 0.24, Z + dz + 0.24, 1.15, 1.95), '#ffefb8', sh(0, S.Y(1.1, Z), 0, S.Y(1.7, Z), '#f0b26a', 0.6));
      form(c, quad(near, Z + 1.25, 2.84, 2.96), mixHex(lit, base, 0.3));
    }
    form(c, [S.pt(wall, 0, -2.3), S.pt(wall + 1.55, 0, -2.3), S.pt(wall + 1.55, 0, 60), S.pt(wall, 0, 60)], rgba('#d9b7a2', 0.55), sh(0, S.Y(0, -1.5), 0, S.Y(0, 12), '#6a5590', 0.6));
  }), 0, 0);
  const robotZ = HOME(at) - 0.2;
  let drawn = false;
  const machine = () => {
    const [px, py] = S.pt(-0.12, 0, robotZ);
    const k = S.k(robotZ);
    const dip = Math.sin(Math.PI * ((at % 1) || 0));
    form(ctx, [[px - 0.24 * k, py - 4], [px + 0.24 * k, py - 4], [px + 0.9 * k, py + 0.9 * k], [px + 0.2 * k, py + 0.9 * k]], rgba('#3a3474', 0.36));
    helper(ctx, px, py, 1.55 * k, { way: at * 260, t, l: 0.3, r: 1, look: -0.7, hands: [[-330, -430 - 60 * dip], [-250, -400 + 60 * dip]] });
    drawn = true;
  };
  if (shown > 0) { // painted on the road
    ctx.save();
    ctx.translate(900, 862);
    ctx.transform(1, 0, -0.36, 0.7, 0, 0);
    type(ctx, '20 HOMES', 0, 0, { size: 232, color: '#fff6dc', a: 0.94 * shown });
    ctx.restore();
  }
  for (let i = 19; i >= (first ? 0 : 1); i--) {
    const Z = HOME(i) - 0.35;
    if (!drawn && robotZ > Z) machine();
    const [px, py] = S.pt(-1.22, 0, Z);
    const k = S.k(Z);
    form(ctx, [[px - 0.3 * k, py - 3], [px + 0.3 * k, py - 3], [px + 0.55 * k, py + 0.35 * k], [px - 0.1 * k, py + 0.35 * k]], rgba('#3a3474', 0.3));
    basket(ctx, px, py, 0.92 * k, { seed: i, neat: Math.max(i ? 0 : folded, lin(0.05, 0.75, at - i)) });
  }
  if (!drawn) machine();
}
export const FIRST_BASKET = () => { const S = stage(ROAD); const Z = HOME(0) - 0.35; return [...S.pt(-1.22, 0, Z), 0.92 * S.k(Z)]; };
export const FIRST_STACK = () => { const S = stage(ROAD); const Z = HOME(0) - 0.35; const [px, py] = S.pt(-1.22, 0, Z); const u = (0.92 * S.k(Z)) / 400; return [px - 120 * u, py - 380 * u, px + 120 * u, py - 215 * u]; };

// ── 1.54 · a wall of minutes ──
const WALL = { cols: 15, rows: 8, w: 126, h: 104, x: 15, y: 8 }; // 8 hours × 15 stacks of 4 towels = 480 minutes
const TOWELS = [['#f1e6d2', '#9a86b4', '#fffaf0'], ['#c9d6ee', '#5c6cae', '#fffaf0'], ['#a9cfc4', '#3a7480', '#f4ffe9'], ['#e9c7b0', '#96587a', '#fff6e4'], ['#b7a9e0', '#5a4a9a', '#fff2dc']];
const LIT = { col: 9, row: 3, layer: 1 };
const towelPile = (c, x, y, w, colours, lit = null) => {
  for (let i = 0; i < 4; i++) {
    const y0 = y - (i + 1) * 21;
    const [base, dark, light] = i === lit ? [P.amber, '#d9822e', P.g0] : colours;
    form(c, (q) => q.roundRect(x, y0, w, 21, [9, 3, 3, 9]), base, sh(0, y0 + 24, 0, y0 + 6, dark, i === lit ? 0.4 : 0.8), sh(x - 3, 0, x + 0.4 * w, 0, light, 0.8));
    form(c, box(x + 8, y0 + 10, x + w, y0 + 12), rgba(dark, 0.55));
  }
};
const towelWall = (density) => art(`s1b towel wall ${density}`, W * density, H * density, (d) => withUnit(density, () => {
  d.scale(density, density);
  form(d, full, '#6a5a9c', orb(1100, 300, 1200, '#d99f7c', 0.8));
  const r = prng(54);
  for (let row = 0; row < WALL.rows; row++) {
    const y = WALL.y + (row + 1) * WALL.h;
    for (let col = 0; col < WALL.cols; col++) {
      const x = WALL.x + col * WALL.w;
      form(d, box(x, y - WALL.h, x + WALL.w, y), '#6f5fa6', sh(0, y - WALL.h, 0, y - 40, '#4a3d86', 0.8));
      towelPile(d, x + 9 + 3 * r(), y - 10, WALL.w - 20, TOWELS[Math.floor(r() * 5)]);
      form(d, box(x - 4, y - WALL.h, x + 4, y), '#d9b08a', sh(x + 5, 0, x - 1, 0, '#6a4468', 0.8));
    }
    form(d, box(-10, y - 10, W + 10, y), '#e6c39a', sh(0, y + 2, 0, y - 8, '#6a4468', 0.85));
  }
  form(d, box(-10, 850, W + 10, H + 10), '#d9a884', sh(0, H, 0, 850, '#6a4a86', 0.8), sh(0, 846, 0, 880, '#4a3a7a', 0.6));
  for (let i = -10; i < 24; i++) form(d, [[960 + (i - 7) * 150, 850], [963 + (i - 7) * 150, 850], [966 + (i - 7) * 250, 1090], [958 + (i - 7) * 250, 1090]], rgba('#4a3a7a', 0.25));
}));
/** The one towel, [x0, y0, x1, y1] in px */
export const LIT_TOWEL = (() => { const x = WALL.x + LIT.col * WALL.w + 9; const y = WALL.y + (LIT.row + 1) * WALL.h - 10 - LIT.layer * 21; return [x, y - 21, x + WALL.w - 20, y]; })();
/** 1.54. built 0..1 = the shelves fill from below · lit 0..1 = the one minute · label [0..1, 0..1] = the two lines · walk = px you have gone · sharp = more px for a close look */
export function minutes(ctx, t, { built = 1, lit = 0, label = [0, 0], walk = 0, sharp = 1, sweep = -1 }) {
  const wall = towelWall(sharp);
  if (built >= 1) ctx.drawImage(wall, 0, 0, W, H);
  else {
    form(ctx, full, '#3f3a80', sh(0, H, 0, 200, '#6a5a9c', 0.6));
    ctx.drawImage(wall, 0, 850 * sharp, W * sharp, (H - 850) * sharp, 0, 850, W, H - 850);
    for (let row = 0; row < WALL.rows; row++) for (let col = 0; col < WALL.cols; col++) {
      const order = (WALL.rows - 1 - row) / WALL.rows + 0.12 * Math.abs(col - 3) / WALL.cols;
      const u = lin(order * 0.8, order * 0.8 + 0.2, built);
      if (u <= 0) continue;
      const [x, y] = [WALL.x + col * WALL.w, WALL.y + row * WALL.h];
      const drop = -160 * (1 - s2(u));
      ctx.save();
      ctx.globalAlpha *= Math.min(1, 3 * u);
      ctx.drawImage(wall, x * sharp, y * sharp, WALL.w * sharp, WALL.h * sharp, x, y + drop, WALL.w, WALL.h);
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha *= lin(0.9, 1, built);
    ctx.drawImage(wall, 0, 0, W, H);
    ctx.restore();
  }
  if (sweep > -1 && sweep < 1.2) { // eight hours go by: light runs over the eight shelves
    const x = mix(-300, W + 300, sweep);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    form(ctx, [[x - 260, 0], [x + 120, 0], [x - 60, 850], [x - 440, 850]], rgba('#ffcf8a', 0.3));
    ctx.restore();
  }
  const [x0, y0, x1, y1] = LIT_TOWEL;
  if (lit > 0) {
    const beat = 0.93 + 0.07 * Math.sin(3 * t);
    halo(ctx, (x0 + x1) / 2, (y0 + y1) / 2, 420, P.amber, 0.95 * lit * beat);
    ctx.save();
    ctx.globalAlpha *= lit;
    const out = 7 * s2(lit); // it comes a little out of its pile
    form(ctx, (q) => q.roundRect(x0 - out, y0 - 0.5 * out, x1 - x0 + 2 * out, y1 - y0 + out, [11, 4, 4, 11]), P.g2, sh(x1 + 20, 0, x0 + 20, 0, P.amber, 0.9), sh(0, y0 - 6, 0, y1 - 4, P.g0, 0.9));
    form(ctx, box(x0 + 8, (y0 + y1) / 2 - 1, x1 + out, (y0 + y1) / 2 + 1.5), rgba('#a8521c', 0.6));
    ctx.restore();
    halo(ctx, (x0 + x1) / 2, (y0 + y1) / 2, 130, P.g0, 0.6 * lit * beat);
  }
  if (label[0] > 0) { // a cloth label hangs from it on two threads
    const drop = s2(label[0]);
    const [lx, ly, lw, lh] = [x0 - 268, y1 + 42, 660, 258];
    ctx.save();
    ctx.translate((x0 + x1) / 2, y1);
    ctx.rotate(0.008 * Math.sin(1.3 * t) + 0.05 * (1 - drop));
    ctx.translate(-(x0 + x1) / 2, -y1);
    ctx.globalAlpha *= Math.min(1, 2 * label[0]);
    for (const x of [x0 + 14, x1 - 14]) form(ctx, limb([[x, y1 - 4], [x + (x < (x0 + x1) / 2 ? -26 : 26), ly + 14]], [2, 2]), '#fff0cf');
    form(ctx, [[lx - 34, ly + 40], [lx + lw - 30, ly + 34], [lx + lw - 10, ly + lh + 30], [lx - 22, ly + lh + 34]], rgba('#1f1a55', 0.45));
    form(ctx, [[lx, ly], [lx + lw, ly], [lx + lw, ly + lh * drop], [lx, ly + lh * drop]], PAPER[0], sh(lx + lw, ly + lh, lx + 0.4 * lw, ly, PAPER[2], 0.55), sh(0, ly - 4, 0, ly + 60, PAPER[1], 0.8));
    ctx.beginPath();
    ctx.rect(lx, ly, lw, lh * drop);
    ctx.clip();
    ctx.strokeStyle = rgba('#a5719c', 0.8);
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 9]);
    ctx.strokeRect(lx + 14, ly + 14, lw - 28, lh - 28);
    ctx.setLineDash([]);
    type(ctx, '1 MINUTE', lx + lw / 2, ly + 98, { size: 92, color: INK, align: 'center' });
    type(ctx, 'IN 8 HOURS', lx + lw / 2, ly + 178, { size: 92, color: INK, align: 'center', a: label[1] });
    type(ctx, 'COMPANY’S OWN COUNT', lx + lw / 2, ly + 224, { size: 27, font: 'sans', weight: 600, sp: 2, color: rgba(INK, 0.75), align: 'center' });
    ctx.restore();
  }
  const ph = walk / 118;
  form(ctx, [[366 + walk, 1002], [424 + walk, 1002], [330 + walk, H + 40], [220 + walk, H + 40]], rgba('#3a2d70', 0.4));
  personF(ctx, 395 + walk, 1004, 212, { t, ...WHO.you, back: 1, away: 1, turn: 0.5, nod: 0.45, ph, amp: walk > 0 && walk < 90 ? 0.5 : 0, arms: 'down', l: 0.7, r: 0.9, shade: 0.5 });
}

// ── 1.55, 1.56 · with one foot out of the door, and behind it the hall ──
export const CHEST_DOOR = [742, 118, 1118, 838]; // the opening in px
const folders = () => memo('s1b folders', () => Array.from({ length: 25 }, (_, i) => freezeSprite(i / 48)));
/** Somebody of the hall in one moment of the fold, 150 × 190, standing at a bench */
function freezeSprite(u) {
  return art(`s1b folder ${u.toFixed(3)}`, 300, 380, (c) => withUnit(2, () => {
    c.scale(2, 2);
    const fold = 0.5 - 0.5 * Math.cos(2 * Math.PI * u);
    const reach = mix(150, 40, fold);
    const arm = { at: [reach, -560 - 90 * Math.sin(Math.PI * fold), 200], fingers: [-0.2, 0.4, 1], palm: [-0.3, 1, 0], elbow: [1, 0.8, -0.2], hand: 'rest' };
    pilot(c, 75, 186, 176, { pose: { left: arm, right: arm, nod: 0.35, bow: 0.1 }, yaw: 0, glasses: false, glow: 0, hair: 'short' });
    const w = mix(58, 24, fold);
    form(c, (q) => blob(q, [[75 - w, 96, 1], [75 + w, 96, 1], [75 + w * 0.92, 112 + 10 * (1 - fold), 1], [75 - w * 0.92, 112 + 10 * (1 - fold), 1]]), '#f7f0e2', sh(0, 122, 0, 98, '#a78fc0', 0.7));
    form(c, box(4, 114, 146, 126), '#d99a5c', sh(0, 128, 0, 116, '#7a3d4c', 0.8));
  }));
}
/** The hall of those who teach: row behind row, all fold the same shirt in time. It fills 1920 × 1080. text = [0..1, 0..1] */
export function teachingHall(ctx, t, { text = [0, 0], near = 0 }) {
  const horizon = 300;
  ctx.drawImage(art('s1b hall of teachers', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => (y < horizon ? 0.86 - 0.5 * ((horizon - y) / horizon) : 0.8 - 0.72 * ((y - horizon) / 780) ** 0.6) - 0.12 * Math.abs(x - 960) / 960, [[0, '#4a2548'], [0.3, '#8a4450'], [0.6, '#e09a50'], [0.8, '#f9cc7c'], [1, '#fff0bd']], { grain: 0.16, seed: 61 }), 0, 0);
    for (let i = 0; i < 9; i++) { // girders with lamps
      const k = 1 / (1 + i * 0.55);
      const y = horizon - 330 * k;
      form(c, box(-10, y - 12 * k, W + 10, y), rgba('#7a3d4c', 0.5));
      for (let j = -4; j <= 4; j++) form(c, (q) => q.ellipse(960 + j * 420 * k, y + 14 * k, 60 * k, 9 * k, 0, 0, 7), '#fff6d2');
    }
  }), 0, 0);
  const sprites = folders();
  const phase = ((t * 0.62) % 1 + 1) % 1;
  const sprite = sprites[Math.round(24 * (1 - Math.abs(1 - 2 * phase)))];
  for (let row = 25; row >= 0; row--) { // 26 rows, more than 1,000 people
    const k = (1.75 / (1 + row * 0.3)) * (1 + 0.06 * near);
    const y = horizon + 14 + (H + 120 - horizon) * k * 0.6;
    const step = 172 * k;
    const count = Math.ceil(W / step / 2) + 1;
    for (let i = -count; i <= count; i++) {
      const x = 960 + (i + (row % 2) * 0.5) * step;
      ctx.drawImage(sprite, x - 75 * k * 1.1, y - 186 * k * 1.1, 150 * k * 1.1, 190 * k * 1.1);
    }
    if (row > 2 && row % 3 === 0) form(ctx, box(0, horizon - 40, W, y + 10), rgba('#ffd48a', 0.09));
  }
  if (text[0] > 0) { // a banner across the hall
    const drop = 1 - s2(text[0]);
    ctx.save();
    ctx.translate(0, -330 * drop);
    for (const x of [330, 1590]) form(ctx, box(x - 3, -20, x + 3, 70), '#7a3d4c');
    form(ctx, (q) => { q.moveTo(220, 58); q.quadraticCurveTo(960, 76, 1700, 58); q.lineTo(1690, 268); q.quadraticCurveTo(960, 292, 230, 268); q.closePath(); }, '#4a2c5e', sh(0, 300, 0, 160, '#24143e', 0.7), sh(200, 0, 700, 0, '#a5607a', 0.5));
    type(ctx, 'MORE THAN 1,000 PEOPLE TEACHING', 960, 176, { size: 92, color: P.g1, align: 'center' });
    type(ctx, 'COMPANY FIGURE', 960, 236, { size: 32, font: 'sans', weight: 600, sp: 4, color: rgba('#ffe9b8', 0.9), align: 'center', a: text[1] });
    ctx.restore();
  }
}
/** 1.55: the chest of the pillar as large as the picture. out 0..1 = how far the person is out · open 0..1 = the leaf · hall(c) = what is behind the door, in px of the picture */
export function outTheDoor(ctx, t, { out = 0, open = 0.4, hall = 0 }) {
  const [x0, y0, x1, y1] = CHEST_DOOR;
  const shell = art('s1b sea shell', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 0.93 * Math.exp(-(((x - 560) / 560) ** 2)) + 0.12 - 0.12 * (y / H), [[0, '#17404f'], [0.3, '#357a80'], [0.6, '#6fb5a6'], [0.85, '#bfe6cc'], [1, '#f2ffe6']], { grain: 0.16, seed: 71 }), 0, 0);
    form(c, box(0, 930, W, 942), rgba('#17404f', 0.6), sh(0, 942, 0, 934, '#dff5dc', 0.8));
    for (const x of [420, 1440]) form(c, circlePts(x, 1010, 13, 24), '#357a80', sh(x - 14, 1000, x + 4, 1012, '#efffe4', 0.9));
    form(c, box(x0 - 26, y0 - 26, x1 + 26, y1 + 26), '#e9d9b8', sh(x1 + 28, 0, x1 - 60, 0, '#8a6a7e', 0.8), sh(0, y0 - 30, 0, y0 - 6, '#fffbe8', 0.9));
  });
  ctx.drawImage(shell, 0, 0);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y0, x1 - x0, y1 - y0);
  ctx.clip();
  form(ctx, box(x0, y0, x1, y1), '#ffd98c', orb(930, 480, 420, '#fffbe6', 1), sh(x1, 0, 960, 0, '#e8a14a', 0.7));
  if (hall > 0) { ctx.globalAlpha *= hall; cover(ctx, [x0 - 420, y0 - 60, x1 + 420, y1 + 60], (c) => teachingHall(c, t, {})); }
  ctx.restore();
  // light falls out over the shell and the sill
  form(ctx, [[x0, y1 + 26], [x1, y1 + 26], [x1 + 240, H + 20], [x0 - 60, H + 20]], null, sh(0, y1, 0, H + 60, '#ffe2a0', 0.7));
  form(ctx, box(x0 - 40, y1, x1 + 60, y1 + 30), '#f0dcb4', sh(0, y1 + 34, 0, y1 + 8, '#8a6a7e', 0.8));
  // the leaf, open to the left
  const a = mix(0.35, 1.45, open);
  const wide = (x1 - x0) * Math.cos(a);
  const skew = 90 * Math.sin(a);
  const leaf = [[x0, y0], [x0 - wide * 0 - (x1 - x0) * 0.62 * Math.sin(a), y0 - skew], [x0 - (x1 - x0) * 0.62 * Math.sin(a), y1 + skew], [x0, y1]];
  form(ctx, leaf, DOOR.base, sh(x0, 0, leaf[1][0], 0, DOOR.lit, 0.9), sh(0, y1 + skew, 0, y0 + 260, DOOR.dark, 0.7));
  const inset = (u0, v0, u1, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([u, v]) => [mix(leaf[0][0], leaf[1][0], u), mix(mix(leaf[0][1], leaf[1][1], u), mix(leaf[3][1], leaf[2][1], u), v)]);
  for (const [v0, v1] of [[0.08, 0.5], [0.58, 0.92]]) { form(ctx, inset(0.16, v0, 0.84, v1), DOOR.lit); form(ctx, inset(0.2, v0 + 0.015, 0.84, v1), DOOR.base, sh(0, y1, 0, y0, DOOR.dark, 0.5)); }
  form(ctx, circlePts(...inset(0.92, 0.54, 0.93, 0.55)[0], 15, 24), DOOR.brass, sh(leaf[1][0] - 10, 0, leaf[1][0] + 60, 0, '#7a4a2a', 0.5));
  // the person: one foot on the sill, the other in the air, the hat in the hand
  const px = mix(900, 1040, out);
  const h = 640;
  const look = memo('s1b leaver', () => dress(['#6a4fae', '#ffe08a', '#33235f'], 'light', { hair: '#9a5a2e' }));
  const step = 0.5 + 0.5 * Math.sin(1.6 * t);
  personS(ctx, px, y1 + 6, h, { t, look, hair: 'short', short: 1, ph: 0.02 + 0.2 * out + 0.016 * step, amp: 0.95, bow: 0.05 + 0.06 * out, arms: 'none', l: 1, r: 0.35, shade: 0.55, nod: 0.1 });
  const k = h / 1000;
  const shoulder = [px + (10 + 26 * out) * k, y1 + 6 - 764 * k];
  const palm = [px + mix(200, 290, out) * k, y1 + 6 - mix(560, 640, out) * k - 8 * Math.sin(1.6 * t)];
  scaled(ctx, palm[0] + 40, palm[1] - 4, 1.35 * k, (c) => hat(c, 'felt', ['#a5706a', '#4a2848', '#ffe9b4'], { l: 1, r: 0.3 }), -0.5 + 0.06 * Math.sin(1.6 * t));
  const elbow = joint(shoulder, palm, 168 * k, 162 * k, 1);
  form(ctx, limb([shoulder, elbow, palm], [48 * k, 42 * k, 30 * k]), look.coat[0], sh(0, Math.max(elbow[1], palm[1]) + 30, 0, shoulder[1], look.coat[2], 0.8), sh(0, shoulder[1] - 40, 0, shoulder[1] + 14, look.coat[1], 0.9));
  scaled(ctx, palm[0], palm[1], k, (c) => handShape(c, look, 0, 0, -1.2, 1, 1.05, -1));
}

// ═════════════════════════ 6 · the notepad ═════════════════════════
// Drawn straight, 1700 × 1300, then turned: (0, 0) = the middle of the picture
export const PAD = { tilt: -0.1, x: 980, y: 640, lines: Array.from({ length: 13 }, (_, i) => -330 + i * 76) };
const SCRIBBLE = '#2f3f9c';
/** One scribbled line that nobody can read. u 0..1 written */
function scribble(c, x, y, long, seed, { u = 1, struck = 0, h = 24 } = {}) {
  const r = prng(seed);
  c.strokeStyle = SCRIBBLE;
  c.lineWidth = 5;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  let at = x;
  while (at < x + long * u) {
    const word = 70 + 130 * r();
    c.beginPath();
    c.moveTo(at, y);
    const n = Math.round(word / 17);
    for (let i = 0; i < n; i++) {
      const high = r() > 0.75 ? 1.7 : 1;
      c.quadraticCurveTo(at + i * 17 + 5, y - h * high * (0.8 + 0.4 * r()), at + i * 17 + 12, y - 3 * r());
      c.quadraticCurveTo(at + i * 17 + 14, y + 4, at + i * 17 + 17, y - 4);
    }
    c.stroke();
    at += word + 30;
  }
  if (struck > 0) { c.lineWidth = 6; c.beginPath(); c.moveTo(x - 14, y - 10); c.quadraticCurveTo(x + 0.4 * long, y - 20, x - 14 + (long + 40) * struck, y - 6); c.stroke(); }
}
const pagePaper = () => art('s1b notepad page', 1700, 1300, (c) => {
  form(c, box(0, 0, 1700, 1300), '#f6e8c4', orb(620, 520, 900, '#fffdf0', 1), sh(1700, 1300, 700, 500, '#b98a86', 0.75));
  form(c, box(210, 0, 214, 1300), rgba('#c0708a', 0.7));
  const r = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  c.translate(850, 650);
  const line = (i) => PAD.lines[i] - 8;
  scribble(c, -590, line(1), 620, r[0], { struck: 1 });
  scribble(c, -590, line(2), 760, r[1]);
  scribble(c, -590, line(3), 420, r[2]);
  scribble(c, -590, line(5), 700, r[3], { struck: 1 });
  scribble(c, -590, line(6), 540, r[4]);
  scribble(c, -590, line(7), 660, r[5]);
  scribble(c, -590, line(9), 380, r[6]);
  scribble(c, 250, line(2), 360, r[7]);
  scribble(c, 280, line(3), 300, r[8], { struck: 1 });
  c.lineWidth = 7;
  for (const [x, y] of [[-690, line(2) - 12], [-690, line(6) - 12], [-690, line(7) - 12]]) { c.beginPath(); c.moveTo(x - 18, y - 18); c.lineTo(x + 18, y + 18); c.moveTo(x + 18, y - 18); c.lineTo(x - 18, y + 18); c.stroke(); }
  c.beginPath(); // an arrow down to the corner
  c.moveTo(130, line(4) - 14); c.bezierCurveTo(260, line(4) - 6, 330, line(4) + 30, 330, line(6) - 40);
  c.moveTo(302, line(6) - 76); c.lineTo(330, line(6) - 38); c.lineTo(362, line(6) - 72);
  c.stroke();
  c.beginPath();
  c.ellipse(-70, line(6) - 14, 130, 42, -0.05, 0.3, 6.9);
  c.stroke();
});
const WORD = [236, 222]; // where the one word stands
/** 1.57: open 0..1 = the folded corner goes up · lines(c) = the ruled lines, own ones for the way in · fingers 0..1 = the hand is there */
export function notepad(ctx, t, { open = 0, fingers = 1, ruled = null, near = 0, coils = 1 }) {
  ctx.drawImage(art('s1b desk under a lamp', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 0.16 + 0.8 * Math.exp(-((Math.hypot(x - 760, (y - 420) * 1.15) / 820) ** 2)), [[0, '#2a1a4c'], [0.4, '#6a3f66'], [0.7, '#b9744e'], [1, '#ffd48c']], { grain: 0.18, seed: 81 }), 0, 0);
    for (let i = 0; i < 9; i++) form(c, [[0, 120 * i + 40], [W, 120 * i - 60], [W, 120 * i - 56], [0, 120 * i + 44]], rgba('#2a1a4c', 0.22));
  }), 0, 0);
  ctx.save();
  ctx.translate(PAD.x, PAD.y);
  ctx.rotate(PAD.tilt);
  ctx.scale(1 + 0.05 * near, 1 + 0.05 * near);
  form(ctx, box(-790, -560, 940, 760), rgba('#1f1038', 0.5));
  form(ctx, box(-838, -600, 868, 720), '#d9c39c', sh(868, 0, 800, 0, '#7a4f5c', 0.8));
  // what the corner hides: shadow, and one word in it
  const fold = [[850, 40], [120, 650]]; // the crease, from the right edge to the lower edge
  const corner = [850, 650];
  ctx.save();
  ctx.beginPath();
  trace(ctx, [[-850, -650], [850, -650], fold[0], fold[1], [-850, 650]]);
  ctx.clip();
  ctx.drawImage(pagePaper(), -850, -650);
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  trace(ctx, [fold[0], corner, fold[1]]);
  ctx.clip();
  ctx.drawImage(pagePaper(), -850, -650);
  form(ctx, [fold[0], corner, fold[1]], rgba('#3a2458', 0.36), sh(...[(fold[0][0] + fold[1][0]) / 2, (fold[0][1] + fold[1][1]) / 2], ...corner, '#2a1a4c', 0.5 * (1 - 0.5 * open)));
  ctx.restore();
  // under the flap: the one word, still in its shadow
  scrawl(ctx, 'oodles', ...WORD, 60, { color: SCRIBBLE, lw: 0.2 });
  ctx.strokeStyle = SCRIBBLE;
  ctx.lineCap = 'round';
  for (const [dy, w, long] of [[30, 15, 330], [52, 9, 290]]) { ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(WORD[0] - 16, WORD[1] + dy); ctx.quadraticCurveTo(WORD[0] + 0.4 * long, WORD[1] + dy - 14, WORD[0] + long, WORD[1] + dy - 6); ctx.stroke(); }
  // ruled lines
  const lines = ruled ?? PAD.lines.map((y) => [-850, y, 850, y, 1]);
  for (const [x0, y0, x1, y1, a] of lines) if (!ruled) { ctx.strokeStyle = rgba('#7f9ad0', 0.75 * a); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
  // the flap: the corner mirrored over the crease, lifted by the fingers
  const [ax, ay] = fold[0];
  const [dx, dy] = [fold[1][0] - ax, fold[1][1] - ay];
  const along = ((corner[0] - ax) * dx + (corner[1] - ay) * dy) / (dx * dx + dy * dy);
  const foot = [ax + along * dx, ay + along * dy];
  const flat = 1 - 2 * clamp(open); // 1 = folded over the page … −1 = lies back in its place
  const tip = [foot[0] + (foot[0] - corner[0]) * flat, foot[1] + (foot[1] - corner[1]) * flat - 150 * Math.sin(Math.PI * clamp(open))];
  const shade = [2 * foot[0] - corner[0], 2 * foot[1] - corner[1]];
  form(ctx, [fold[0], shade, fold[1]], rgba('#3a2458', 0.34), sh(...foot, ...shade, '#2a1a4c', 0.3));
  const bend = (p, q, much) => [(p[0] + q[0]) / 2 + much, (p[1] + q[1]) / 2 - much];
  form(ctx, [fold[0], [tip[0] + 26, tip[1] + 44], fold[1]], rgba('#3a2458', 0.35));
  form(ctx, (q) => { q.moveTo(...fold[0]); q.quadraticCurveTo(...bend(fold[0], tip, 26 * flat), ...tip); q.quadraticCurveTo(...bend(tip, fold[1], 26 * flat), ...fold[1]); q.closePath(); }, flat > 0 ? '#ead4aa' : '#f3e4c0', sh(...foot, ...tip, flat > 0 ? '#a87a86' : '#8a6486', 0.6), sh(...tip, ...foot, '#fffbea', 0.8));
  // the wire, huge
  if (coils > 0) for (let i = 0; i < 12; i++) {
    const x = -800 + i * 146;
    form(ctx, (q) => q.ellipse(x, -470, 25, 25, 0, 0, 7), '#3a2458');
    const wire = [[x - 4, -466], [x - 40, -560], [x - 14, -690], [x + 36, -700], [x + 50, -590], [x + 26, -480]];
    form(ctx, limb(wire, [15, 17, 17, 17, 16, 14]), '#8f93c0', sh(x + 66, 0, x + 10, 0, '#2f2a62', 0.9), sh(x - 58, 0, x - 10, 0, '#fff6dc', 1));
  }
  ctx.restore();
  if (fingers > 0) { // two fingers hold the tip of the corner
    const [cos, sin] = [Math.cos(PAD.tilt), Math.sin(PAD.tilt)];
    const z = 1 + 0.05 * near;
    const at = [PAD.x + z * (tip[0] * cos - tip[1] * sin), PAD.y + z * (tip[0] * sin + tip[1] * cos)];
    const from = 1 - s2(fingers);
    const how = { side: 'right', look: memo('s1b reporter', () => dress(['#3f5490', '#ffe0a0', '#1a2350'], 'light')), pose: HAND.pinch, yaw: 96, roll: mix(-72, -30, clamp(open)), l: 0.9, r: 0.2, top: 0.4, shade: 0.75 };
    const [hx, hy] = aim([at[0] + 520 * from - 6, at[1] + 420 * from], 'index', 560, how);
    hand(ctx, hx, hy, 560, { ...how, elbow: [hx + 760, hy + 640] });
  }
}

// ═════════════════════════ 7 · sofa, bathroom, tub ═════════════════════════

/** The gap under your sofa, near the rug. at(x, y) of the room = px of lounge({ view: 'under' }) */
const under = () => home.lounge({ view: 'under', light: 'evening' });
/** Where the flat disc stands, its middle on the floor, and how wide it is, px of 1.61 */
export const DISC = { x: 610, y: 716, w: 700, h: 118 };
/** The disc that vacuums your floor. open 0..1 = its lid · inside(c) = what lies in it, origin in the middle of the opening, px */
export function disc(ctx, { x, y, w, h }, { open = 0, inside = null, eye = 1, glow = 1 } = {}) {
  const flat = 0.2 * w * 0.5;
  const top = y - h;
  const metal = ['#4c5aa8', '#141c58', '#c3cdf6'];
  form(ctx, circlePts(x + 26, y + 10, w * 0.52, 60).map(([px, py]) => [px, y + 10 + (py - y - 10) * 0.16]), rgba('#080c30', 0.75));
  if (open > 0) { // the lid, hinged at the back
    const up = bk(open, 1.1);
    const rim = lin(0, 0.25, open);
    const tall = mix(flat, 0.33 * w, up);
    const middle = top - up * tall * 0.94;
    const lid = circlePts(x, middle, w / 2, 70).map(([px, py]) => [px, middle + ((py - middle) / (w / 2)) * tall]);
    form(ctx, lid.map(([px, py]) => [px + 6 * rim, py - 13 * rim]), metal[1], sh(x + w / 2, 0, x, 0, metal[2], 0.7));
    form(ctx, lid, '#26337e', sh(x, middle + tall, x, middle - tall * 0.4, P.c2, 0.55 * glow), sh(x - w / 2, 0, x - w * 0.2, 0, metal[1], 0.8));
    form(ctx, circlePts(x, middle, w * 0.36, 60).map(([px, py]) => [px, middle + ((py - middle) / (w / 2)) * tall]), null, orbIn(x, middle, w * 0.38, '#101850', 0.55, 1.4));
  }
  const side = (q) => { q.moveTo(x - w / 2, top); q.lineTo(x - w / 2, y - 14); q.ellipse(x, y - 14, w / 2, flat, 0, Math.PI, 0, true); q.lineTo(x + w / 2, top); q.ellipse(x, top, w / 2, flat, 0, 0, Math.PI, false); q.closePath(); };
  form(ctx, side, metal[0], sh(x - w / 2, 0, x - 0.1 * w, 0, metal[2], 0.95), sh(x + w / 2, 0, x + 0.05 * w, 0, metal[1], 1), sh(0, y + flat, 0, top + flat, metal[1], 0.8));
  const mouth = (q) => q.ellipse(x, top, w / 2, flat, 0, 0, 2 * Math.PI);
  if (open > 0) {
    form(ctx, mouth, metal[2], sh(x + w / 2, 0, x, 0, metal[0], 1));
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, top + 3, w * 0.465, flat * 0.86, 0, 0, 2 * Math.PI);
    ctx.clip();
    form(ctx, box(x - w, top - flat * 2, x + w, top + flat * 2), '#0e1650', sh(0, top - flat, 0, top + 0.6 * flat, P.c3, 0.75 * glow));
    ctx.translate(x, top + 8);
    inside?.(ctx);
    ctx.restore();
  }
  const shut = 1 - s2(lin(0, 0.3, open)); // the last bit of the way the lid lies over the mouth
  if (shut > 0) {
    ctx.save();
    ctx.globalAlpha *= shut;
    form(ctx, mouth, '#6b79c6', sh(x - w / 2, 0, x + 0.1 * w, 0, metal[2], 0.9), sh(x + w / 2, 0, x, 0, metal[0], 0.9));
    ctx.restore();
  }
  if (eye) form(ctx, (q) => q.roundRect(x - 0.1 * w, top + flat + 26, 0.2 * w, 13, 6), mixHex('#1c2a72', P.c1, eye));
}
/** Fluff: a soft grey knot with loose threads */
function fluff(c, x, y, r, seed) {
  const rnd = prng(seed);
  form(c, (q) => blob(q, Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * Math.PI; const d = r * (0.8 + 0.4 * rnd()); return [x + d * Math.cos(a), y + 0.72 * d * Math.sin(a)]; })), '#8a86b8', orb(x - 0.3 * r, y - 0.5 * r, r, '#dcd8f2', 0.85), sh(x, y + r, x, y, '#3d3f86', 0.7));
  c.strokeStyle = rgba('#e6e2fa', 0.6);
  c.lineWidth = Math.max(1.5, 0.05 * r);
  c.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const a = rnd() * 6.3; c.beginPath(); c.arc(x + 0.3 * r * Math.cos(a), y + 0.25 * r * Math.sin(a), r * (0.25 + 0.3 * rnd()), a, a + 2.2); c.stroke(); }
}
/** A coin, spin = turns, flat 0..1 = it has come to rest */
function coin(c, x, y, r, spin, flat) {
  const wide = mix(Math.abs(Math.cos(spin * 2 * Math.PI)) * 0.9 + 0.1, 1, flat);
  const tall = mix(1, 0.3, flat);
  form(c, (q) => q.ellipse(x, y + 6, r * wide, r * tall, 0, 0, 2 * Math.PI), P.g4);
  form(c, (q) => q.ellipse(x, y, r * wide, r * tall, 0, 0, 2 * Math.PI), P.g2, sh(x - r, y - r, x + 0.3 * r, y, P.g0, 0.95), sh(x + r, y + r, x, y, P.g4, 0.7));
  form(c, (q) => q.ellipse(x, y, 0.72 * r * wide, 0.72 * r * tall, 0, 0, 2 * Math.PI), null, sh(x + 0.7 * r, y + 0.6 * r, x - 0.3 * r, y - 0.4 * r, P.g4, 0.55));
}
/** 1.61. open 0..1 = the lid · hums 0..1 = it is still at work · near 0..1 · stone = [x, y, r, turn] rolls in, or null · machine false = without the disc · glow 0..1 = its light on the floor */
export function underTheSofa(ctx, t, { open = 0, hums = 1, near = 0, stone = null, machine = true, glow = 1, since = -1 }) {
  const room = under();
  scaled(ctx, 960, 540, 1.2 + 0.05 * near, (c) => {
    c.translate(-960 + 30, -540 - 50);
    room.back(c, t);
    room.front(c, t);
  });
  halo(ctx, DISC.x, DISC.y - 100, 640, P.c3, (0.22 + 0.3 * open) * glow, { grain: 0.3 });
  if (stone) form(ctx, stoneAt(...stone), '#8a5a82', sh(stone[0] - stone[2], stone[1] - stone[2], stone[0], stone[1], '#ffcf96', 0.9), sh(stone[0] + stone[2], stone[1] + stone[2], stone[0], stone[1], '#2c1a55', 0.8));
  if (machine) {
    const shake = 1.6 * hums * Math.sin(43 * t);
    disc(ctx, { ...DISC, x: DISC.x + shake }, {
      open, eye: 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(5 * t)) * hums,
      inside: (c) => { fluff(c, -170, 4, 58, 3); fluff(c, -70, -14, 40, 8); fluff(c, 190, 0, 48, 5); fluff(c, 105, 20, 30, 6); coin(c, 22, 8, 38, 1.6 * (since - 0.2) * Math.exp(-0.8 * Math.max(0, since)), s2(lin(1, 1.5, since))); },
    });
  }
  for (let i = 0; i < 22; i++) { // dust climbs out of it into the light
    const life = lin(0.1 + 0.03 * i, 2.6 + 0.05 * i, since);
    if (life <= 0 || life >= 1) continue;
    const x = DISC.x + 300 * Math.sin(i * 2.4) + 60 * life * Math.sin(i + 2 * t);
    const y = DISC.y - DISC.h - 30 - (200 + 60 * Math.sin(i * 5)) * (1 - (1 - life) ** 2);
    ctx.save();
    ctx.globalAlpha *= 0.9 * Math.sin(Math.PI * life);
    form(ctx, circlePts(x, y, 3 + 3 * ((i * 7) % 4) / 3, 10), i % 3 ? '#bdeaf2' : '#e8e2ff');
    ctx.restore();
  }
}
/** A rough stone of radius r, turned */
export const stoneAt = (x, y, r, turn = 0) => Array.from({ length: 9 }, (_, i) => { const a = turn + (i / 9) * 2 * Math.PI; const d = r * [1, 0.86, 1.05, 0.9, 1, 0.82, 1.02, 0.92, 0.88][i]; return [x + d * Math.cos(a), y + d * Math.sin(a)]; });

/** A shirt that hangs from its shoulders. (x, y) = middle of the collar, w = width without sleeves */
export function shirt(ctx, x, y, w, { colours = ['#f3ead8', '#9a86b4', '#fffdf2'], sway = 0, arms = 1 } = {}) {
  const s = w / 200;
  scaled(ctx, x, y, s, (c) => {
    const [base, dark, lit] = colours;
    for (const side of [-1, 1]) form(c, [[side * 66, 4, 1], [side * 104, 14], [side * (132 + 6 * arms) + 0.3 * sway, 90], [side * 128 + 0.7 * sway, 196, 1], [side * 88 + 0.7 * sway, 198, 1], [side * 90, 100]].map(([px, py, corner]) => (corner ? [px, py, corner] : [px, py])).flatMap((point) => [point.slice(0, 2)]), base, sh(side * 96, 0, side * 134, 0, side > 0 ? dark : lit, 0.8), sh(side * 80, 0, side * 104, 0, dark, 0.6));
    const body = (q) => { q.moveTo(-70, 2); q.lineTo(-26, -8); q.quadraticCurveTo(0, 14, 26, -8); q.lineTo(70, 2); q.lineTo(96, 30); q.quadraticCurveTo(90, 160, 98 + sway, 268); q.quadraticCurveTo(50 + sway, 290, sway, 274); q.quadraticCurveTo(-50 + sway, 290, -98 + sway, 268); q.quadraticCurveTo(-90, 160, -96, 30); q.closePath(); };
    form(c, body, base, sh(-100, 0, -20, 0, lit, 0.9), sh(104, 0, 20, 0, dark, 0.8), sh(0, 300, 0, 120, dark, 0.5));
    for (const [fx, deep] of [[-50, 0.4], [-14, 0.3], [40, 0.45]]) form(c, [[fx, 60], [fx + 14, 60], [fx + 24 + sway, 272], [fx - 6 + sway, 276]], null, sh(fx + 16, 0, fx - 4, 0, dark, deep));
    form(c, [[-30, -10], [-6, 22], [-20, 34], [-44, 0]], lit, sh(-8, 34, -30, 0, dark, 0.5));
    form(c, [[30, -10], [6, 22], [20, 34], [44, 0]], base, sh(8, 34, 30, 0, dark, 0.6));
    for (let i = 0; i < 4; i++) form(c, circlePts(2 + 0.2 * i * sway, 62 + 52 * i, 5, 12), dark);
  });
}

const DUCK = ['#ffc93c', '#c56a1e', '#fff3a8'];
/** The rubber duck, looking to the right. (x, y) = its middle at the bottom, w = width */
export function duck(ctx, x, y, w, { turn = 0, flip = false } = {}) {
  scaled(ctx, x, y, w / 200, (c) => {
    form(c, (q) => blob(q, [[-96, -78], [-60, -62], [0, -84], [70, -70], [92, -36], [60, -4], [0, 0], [-60, -4], [-92, -40]]), DUCK[0], sh(0, 6, 0, -56, DUCK[1], 0.85), sh(-100, -90, -30, -40, DUCK[2], 0.9));
    form(c, circlePts(40, -112, 46, 40), DUCK[0], sh(0, -160, 44, -108, DUCK[2], 0.95), sh(84, -76, 44, -112, DUCK[1], 0.8));
    form(c, (q) => blob(q, [[-50, -58], [0, -62], [22, -40], [-10, -18], [-52, -28]]), DUCK[0], sh(0, -10, -20, -48, DUCK[1], 0.7), sh(-54, -62, -20, -44, DUCK[2], 0.9));
    form(c, (q) => blob(q, [[80, -122], [116, -114], [118, -102], [82, -96]]), '#f0803a', sh(80, -90, 90, -112, '#8a3324', 0.7), sh(90, -126, 100, -108, '#ffc58a', 0.8));
    form(c, circlePts(56, -124, 7, 16), '#2a1846');
    form(c, circlePts(53.5, -127, 2.4, 10), '#fff');
  }, turn, flip);
}
/** The hair dryer, its mouth to the left, grip down. (x, y) = the middle of its body */
function dryer(ctx, x, y, w, { turn = 0, t = 0 } = {}) {
  scaled(ctx, x, y, w / 260, (c) => {
    const pink = ['#e08aa6', '#5c2c62', '#ffe0d2'];
    c.strokeStyle = '#2b2260';
    c.lineWidth = 11;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(66, 168); c.bezierCurveTo(70, 250, 190 + 8 * Math.sin(1.3 * t), 240, 180 + 12 * Math.sin(1.3 * t), 380);
    c.stroke();
    form(c, [[24, 20], [92, 20], [96, 170], [44, 170]], pink[0], sh(100, 0, 40, 0, pink[1], 0.8), sh(26, 0, 54, 0, pink[2], 0.8));
    form(c, (q) => { q.moveTo(-130, -44); q.lineTo(20, -62); q.arc(50, 0, 66, -1.7, 1.7); q.lineTo(-130, 44); q.closePath(); }, pink[0], sh(0, 70, 0, -20, pink[1], 0.85), sh(0, -72, 0, -14, pink[2], 0.9));
    form(c, (q) => q.ellipse(-130, 0, 16, 45, 0, 0, 2 * Math.PI), '#2b2260', sh(-146, 0, -118, 0, '#e8b0c0', 0.5));
    for (const dy of [-22, 0, 22]) form(c, box(60, dy - 4, 98, dy + 4), pink[1]);
  }, turn);
}
/** A wet towel thrown on the heap: a soft lump with folds. */
function lump(c, x, y, w, h, [base, dark, lit], seed) {
  const r = prng(seed);
  const n = 11;
  const outline = Array.from({ length: n }, (_, i) => { const a = Math.PI + (i / (n - 1)) * Math.PI; return [x + (w / 2) * Math.cos(a) * (0.94 + 0.12 * r()), y + h * Math.sin(a) * (0.9 + 0.2 * r())]; });
  form(c, (q) => blob(q, [[x - w / 2, y + 30], ...outline, [x + w / 2, y + 30], [x, y + 46]]), base, sh(0, y + 50, 0, y - 0.6 * h, dark, 0.9), sh(x - 0.5 * w, y - h, x, y - 0.3 * h, lit, 0.9));
  c.save();
  c.beginPath();
  blob(c, [[x - w / 2, y + 30], ...outline, [x + w / 2, y + 30], [x, y + 46]]);
  c.clip();
  if (seed % 3 === 0) for (const v of [0.5, 0.36]) form(c, (q) => { q.moveTo(x - w * 0.6, y - h * (v - 0.2)); q.quadraticCurveTo(x, y - h * (v + 0.3), x + w * 0.6, y - h * (v - 0.2)); q.lineTo(x + w * 0.6, y - h * (v - 0.28)); q.quadraticCurveTo(x, y - h * (v + 0.22), x - w * 0.6, y - h * (v - 0.28)); q.closePath(); }, rgba(lit, 0.75), sh(x + w * 0.4, 0, x - w * 0.1, 0, dark, 0.6));
  for (let i = 0; i < 3; i++) { // folds run from the top to the sides
    const fx = x + w * (-0.3 + 0.3 * i + 0.1 * r());
    const to = fx + (fx - x) * 0.9;
    form(c, (q) => { q.moveTo(fx, y - h * 0.86); q.quadraticCurveTo(mix(fx, to, 0.7) - 0.05 * w, y - 0.45 * h, to, y + 50); q.lineTo(to + 0.13 * w, y + 50); q.quadraticCurveTo(mix(fx, to, 0.7) + 0.03 * w, y - 0.4 * h, fx, y - 0.86 * h); }, null, sh(fx - 0.03 * w, y, fx + 0.12 * w, y, dark, 0.55));
  }
  c.restore();
}
/** Everything that lies about in a bathroom, a mountain up to the ceiling */
const heap = () => art('s1b heap', 1200, 1080, (c) => {
  const cloth = [['#7f8fe0', '#2a2c78', '#ffdf9a'], ['#f1e3cf', '#8a6a98', '#fffbe6'], ['#d9808f', '#5a2a5c', '#ffdcb0'], ['#5fb0ac', '#1d4a6a', '#fff0b8'], ['#e9a35e', '#7a3a4c', '#fff0b8'], ['#8a6fc4', '#33246e', '#ffd9a0']];
  const rows = [[600, 200, 300, 140, 1], [520, 330, 330, 150, 3], [720, 360, 330, 150, 0], [430, 490, 380, 170, 4], [690, 510, 400, 170, 2], [880, 540, 330, 160, 5], [330, 660, 420, 180, 0], [610, 680, 430, 180, 1], [860, 700, 420, 180, 3], [230, 830, 460, 190, 5], [520, 850, 460, 190, 2], [800, 860, 460, 190, 0], [1010, 860, 360, 180, 4], [150, 1010, 480, 190, 3], [440, 1030, 480, 190, 1], [740, 1040, 480, 190, 4], [1020, 1030, 420, 190, 2]];
  const bottle = (x, y, w, h, [base, dark, lit], turn) => scaled(c, x, y, 1, (q) => { slab(q, -w / 2, -h, w / 2, 0, 16, [base, dark, lit], { rim: [1, 0.2, 0.6] }); slab(q, -w * 0.22, -h - 34, w * 0.22, -h + 4, 6, ['#fff0d2', dark, '#ffffff'], { rim: [1, 0, 0.5] }); form(q, box(-w * 0.34, -0.66 * h, w * 0.34, -0.3 * h), '#fff4dc', sh(w * 0.4, 0, 0, 0, dark, 0.4)); }, turn);
  rows.forEach(([x, y, w, h, k], i) => {
    if (i === 6) bottle(250, 560, 74, 170, ['#4fa0b4', '#173a66', '#e9fff4'], -0.25);
    if (i === 5) bottle(905, 420, 84, 150, ['#c86a9a', '#4a2160', '#ffe0d0'], 0.3);
    if (i === 12) { bottle(1050, 610, 70, 150, ['#e9b04a', '#7a3f44', '#fff6c8'], 0.38); }
    lump(c, x, y, w, h, cloth[k], 40 + i);
  });
  // a sponge, a brush for the back, a roll of paper that runs down the heap
  form(c, [[520, 640], [640, 622], [650, 690], [530, 706]], '#ffd87a', sh(660, 710, 560, 650, '#a5563a', 0.8), sh(520, 620, 560, 660, '#fffbe0', 0.9));
  for (let i = 0; i < 9; i++) form(c, circlePts(540 + (i % 5) * 22, 648 + Math.floor(i / 5) * 26, 5, 10), '#c77a3a');
  form(c, limb([[770, 800], [860, 690], [960, 560]], [10, 9, 9]), '#c98d5a', sh(900, 760, 830, 690, '#5a2f48', 0.8));
  form(c, circlePts(385, 762, 46, 40), '#fff6e6', sh(430, 800, 380, 760, '#9a86b4', 0.9));
  form(c, circlePts(385, 762, 16, 24), '#8a6a98');
  form(c, [[340, 770], [350, 780], [300, 900], [220, 990], [160, 1060], [110, 1060], [200, 960], [270, 860]], '#fff6e6', sh(180, 1060, 320, 800, '#9a86b4', 0.7));
}, 1);
/** The curtain at the right edge of 1.63, [x0, x1] when it is pushed aside */
export const RAIL = [1610, 2000];
export const CURTAIN = ['#4d6fb8', '#a9c2ee', '#fff0c4'];
/** 1.63. The giant from behind in front of the heap. lit 0..1 = a person steers: light in the visor, light on the thread · drop 0..1 = one more towel falls onto the heap · near 0..1 */
export function aTopOfTowels(ctx, t, { lit = 1, near = 0, look = 0, sign = null, curtain = 1 }) {
  const room = home.bath({ view: 'eye', light: 'evening', curtain: null, cam: { x: -0.2 * near, d: -0.35 * near } });
  room.back(ctx);
  room.front(ctx, t);
  veil(ctx, [[640, 520, 900, 760, 0.8], [1290, 260, 420, 420, 1]], { dark: 0.3 });
  halo(ctx, 700, 380, 620, '#ff9a4a', 0.25 + 0.2 * lit, { grain: 0.25 });
  const k = 1 + 0.03 * near;
  scaled(ctx, 600, 1080, k, (c) => {
    c.drawImage(heap(), -600, -1080, 1200, 1080);
    dryer(c, 262, -700, 230, { turn: -0.32 + 0.02 * Math.sin(1.7 * t), t });
    duck(c, -4, -1012 + 128, 190, { turn: 0.07 * Math.sin(2.1 * t) });
    const fall = (t * 0.8) % 1; // a drop from the wet towels
    form(c, (q) => q.ellipse(-268, -600 + 330 * fall * fall, 5, 5 + 7 * fall, 0, 0, 2 * Math.PI), '#d8f0ff');
  });
  sign?.(ctx);
  const him = giantOnTop(t, look, near);
  const { back } = giantAt(...him);
  const [x, y, h, options] = him;
  halo(ctx, x - 230, 190, 430, '#ff9f3a', 0.5 * lit, { grain: 0.22 });
  giant(ctx, x, y, h, { ...options, eyes: lit });
  threadLine(ctx, [back.x, back.y], [2010, 250], t, lit, 5);
  halo(ctx, back.x, back.y, 90, '#ffd27a', 0.9 * lit, { grain: 0.15 });
  if (curtain) home.drape(ctx, ...RAIL, -40, 1150, { closed: 1, folds: 6, t, light: 'evening', cloth: CURTAIN });
}
const giantOnTop = (t, look, near) => [1330, 1590 + 20 * near, 1560 * (1 + 0.03 * near), { yaw: 204, turn: 1, nod: 0.1 - 0.35 * look, eyes: 1, l: 1, r: 0.35, shade: 0.75, light: '#ffcf82', t, left: { mix: [null, { at: [170, -800, 220], fingers: [0.1, -1, 0.3], palm: [0, 0, 1], elbow: [1, 0.7, 0], hand: 'open' }, look] } }];
/** A light that runs along a thread and fades at both ends. u = place 0..1 */
function runner(ctx, from, to, u, lit, how) {
  const { x, y } = threadAt(from, to, u, how);
  const a = lit * s2(clamp(5 * u)) * s2(clamp(5 * (1 - u)));
  halo(ctx, x, y, 70, '#ffe2a0', 0.9 * a, { grain: 0.15 });
  form(ctx, circlePts(x, y, 7, 16), rgba('#fffbe6', a));
}
/** The amber thread with a light that runs along it to him */
function threadLine(ctx, from, to, t, lit, width) {
  const how = { t, sway: 9, slack: 0.05 };
  thread(ctx, from, to, { ...how, width, glow: lit });
  for (const start of [0, 0.5]) runner(ctx, from, to, 1 - ((0.6 * t + start) % 1), lit, how);
}

/** The tub of 1.64 and what lies in it. The duck: [x, y, width] */
const TUB = { x: -60, y: -30, zoom: 1.22 };
export const DUCK_AT = [690, 700, 170];
/** 1.64. ear = when it twitches · hover 0..1 = the hand has come · doubt px · dots 0..1..3 = the cyan points in the visor, 0 dark · grab 0..1 = the hand goes to the duck, up = px it is lifted, duck false = drawn elsewhere */
export function catInTheTub(ctx, t, { hover = 1, dots = 0, grab = 0, near = 0, ear = 0, withDuck = true }) {
  const room = home.tubAbove({ light: 'evening', ...TUB, zoom: TUB.zoom + 0.05 * near });
  room.back(ctx);
  const { x, y, k } = room.at.cat;
  home.cat(ctx, x + 60, y - 6, 0.62 * k, { pose: 'above', t, ear, l: '#ffb866' });
  if (withDuck) duck(ctx, DUCK_AT[0], DUCK_AT[1] + 4 * Math.sin(1.4 * t), DUCK_AT[2], { turn: 0.04 * Math.sin(1.4 * t) });
  room.front(ctx);
  // the shadow of the hand comes first, then the hand
  const wander = [26 * Math.sin(1.1 * t) + 14 * Math.sin(2.3 * t), 12 * Math.sin(1.7 * t)];
  const e = s2(grab);
  const place = [mix(1470 + wander[0] + 1100 * (1 - hover), DUCK_AT[0] + 262, e), mix(370 + wander[1], DUCK_AT[1] - 150, e)];
  const pose = mixPose(mixPose(HAND.open, HAND.relaxed, 0.4 + 0.25 * Math.sin(2.1 * t)), HAND.pinch, e);
  const options = { kind: 'robot', pose, yaw: mix(20, 0, e), roll: mix(250, 246, e) + 3 * Math.sin(1.3 * t), elbow: [2300, 60], l: 0.9, r: 0.2, shade: 0.6 };
  ctx.save();
  ctx.globalAlpha *= 0.5 * hover;
  hand(ctx, place[0] + 40, place[1] + 190 - 60 * e, 560, { ...options, look: flatLook('#10103c') });
  ctx.restore();
  // the corner of his helmet: he looks down and thinks
  const head = { yaw: -38, nod: 0.55, only: ['head'], think: dots, eyes: 0, l: 1, r: 0.2, shade: 0.75, t: 0.3 * t };
  const h = 3300;
  const own = giantAt(0, 0, h, head).head;
  giant(ctx, 1640 - own.x + 10 * Math.sin(0.9 * t), 175 - own.y - 600 * (1 - hover), h, head);
  hand(ctx, ...place, 600, options);
}

/** 1.62. Where the column stands on the slope, x in px of the ridge, and how the camera looks at it */
const LEDGE = { x: 1330, h: 500, cam: { x: 170, y: -290, z: 1.5 }, tilt: 1 };
const onLedge = ([x, y]) => [W / 2 + (x - LEDGE.cam.x - W / 2) * LEDGE.cam.z, H / 2 + (y - LEDGE.cam.y - H / 2) * LEDGE.cam.z];
const ledgeFoot = () => ridgeAt(LEDGE.x, LEDGE).y + 10;
/** The column as [middle x, top, bottom, width] in px of the picture */
export const COLUMN = (() => { const [x, y] = onLedge([LEDGE.x, ledgeFoot()]); const h = LEDGE.h * LEDGE.cam.z; return { x, top: y - 0.72 * h, bottom: y - 0.06 * h, w: 0.27 * h }; })();
/** The shirt on its arms: middle of the collar and width, px of the picture */
export const SHIRT = (() => { const h = LEDGE.h * LEDGE.cam.z; const [x, y] = onLedge([LEDGE.x, ledgeFoot()]); return { x: x - 0.4 * h, y: y - 0.735 * h, w: 0.3 * h }; })();
/** 1.62. somebody 0..1 = a person leans in from behind, then the light in the chest is on · machine 0..1 = it is there · shirtThere = it holds the shirt · sign(c) in px of the picture */
export function onTheSlope(ctx, t, { somebody = 0, machine = 1, shirtThere = true, sign = null, near = 0 }) {
  const y = ledgeFoot();
  ridge(ctx, t, { ...LEDGE, cam: { ...LEDGE.cam, z: LEDGE.cam.z * (1 + 0.03 * near) }, hikers: false, over: (c) => {
    if (somebody > 0) {
      c.save();
      c.globalAlpha *= lin(0, 0.35, somebody);
      pilot(c, LEDGE.x + 86 + 120 * (1 - s2(somebody)), y + 2, 300, { pose: 'lean', yaw: -70, t, glow: 0 });
      c.restore();
    }
    if (machine <= 0) return;
    c.save();
    c.globalAlpha *= machine;
    const lift = 8 * Math.sin(1.6 * t);
    helper(c, LEDGE.x, y, LEDGE.h, {
      t, look: mix(-0.8, 0.6, s2(somebody)), lamp: s2(somebody), door: 0.85 * s2(somebody), l: 1, r: 0.8,
      inside: (q, { h }) => { form(q, box(-60, -h, 60, 0), '#ffbe55', orb(10, -100, 110, '#fff3c4', 0.95)); pilot(q, 34 - 20 * s2(somebody), 62, 250, { pose: 'steer', yaw: -40, t, glow: 0 }); }, shade: 0.5, hands: [[-520, -735 + lift], [-280, -735 + lift]],
      before: shirtThere ? (q) => shirt(q, -400, -735 + lift, 300, { sway: 12 * Math.sin(1.6 * t - 0.6) }) : null,
    });
    c.restore();
  } });
  sign?.(ctx);
}

// ═════════════════════════ 8 · threads and hands ═════════════════════════

/** The dark right under the floor, where the wheel begins */
const BELOW = '#1f1f66';
const DUSK = () => art('s1b dusk', W + 900, H, (c) => {
  c.drawImage(plate(W + 900, H, (x, y) => clamp(0.04 + 0.5 * (y / 900) ** 1.4 + 0.5 * Math.exp(-(((x - 1500) / 640) ** 2) - ((y - 760) / 460) ** 2)), [[0, '#1a1440'], [0.25, '#3b2a70'], [0.5, '#7a4a8c'], [0.72, '#d4706e'], [0.9, '#f6a65e'], [1, '#ffd98a']], { grain: 0.17, seed: 61 }), 0, 0);
});
/** The floor he stands on, px. Below it the dark begins */
const STAGE = 880;
const GIANT65 = [1230, STAGE + 4, 800];
/** The bathtub from the side with the cat in it. (x, y) = the floor under it, w = its width. ears = the cat looks up 0..1 */
function tubWithCat(ctx, x, y, w, { t = 0, ears = 0, tilt = 0 } = {}) {
  scaled(ctx, x, y, w / 400, (c) => {
    const white = ['#b9b4e0', '#3c3a86', '#ffe2b4'];
    c.save();
    c.translate(20, -150 + 40 * (1 - ears));
    home.cat(c, 0, 46, 190, { pose: 'sit', t, l: '#ffb866', eyes: ears });
    c.restore();
    for (const dx of [-120, 118]) form(c, (q) => blob(q, [[dx - 18, -40], [dx + 18, -40], [dx + 12, -14], [dx + 24, 0], [dx - 24, 0], [dx - 10, -14]]), P.g2, sh(dx - 24, 0, dx, 0, P.g0, 0.9), sh(dx + 24, 0, dx, 0, P.g4, 0.8));
    form(c, (q) => { q.moveTo(-190, -150); q.bezierCurveTo(-186, -30, -120, -24, -60, -24); q.lineTo(70, -24); q.bezierCurveTo(140, -24, 186, -40, 194, -160); q.closePath(); }, white[0], sh(-190, 0, -40, 0, white[2], 0.95), sh(200, 0, 20, 0, white[1], 0.95), sh(0, -10, 0, -100, white[1], 0.7));
    form(c, (q) => { q.moveTo(-206, -154); q.quadraticCurveTo(0, -140, 208, -168); q.quadraticCurveTo(216, -152, 204, -146); q.quadraticCurveTo(0, -120, -200, -136); q.quadraticCurveTo(-214, -144, -206, -154); q.closePath(); }, '#fff1d6', sh(210, 0, 0, 0, white[0], 0.8));
  }, tilt);
}
/** What he does in 1.65: hold 1 = duck between two fingers, reach 0..1 = he bends to the tub, lift 0..1 */
function lifting(t, { reach, lift, sag = 0 }) {
  const [gx, gy, h] = GIANT65;
  const tub = { x: 1610 - 40 * lift, y: mix(STAGE, 505, lift), w: 420 };
  const spot = (px, py, z) => [(px - gx) / (h / 1000), (py - gy) / (h / 1000), z];
  const under = (z, dx) => ({ on: spot(tub.x - 0.38 * tub.w + dx, tub.y - 70, z), fingers: [1, 0.2, 0], palm: [0, -1, 0], elbow: [-0.3, 1, 0], hand: 'grip' });
  const show = { at: [70, -810, 330], fingers: [0, 0.35, 1], palm: [0, 1, 0], elbow: [0.6, 1, 0], hand: 'pinch' };
  const bend = reach * (1 - lift);
  return { tub, him: [gx, gy, h, { yaw: 90, eyes: 1, l: 1, r: 0.5, shade: 0.55, light: '#ffb870', t, bow: 0.5 * bend - 0.05 * lift + 0.02 * sag, crouch: 0.35 * bend, nod: 0.4 * bend + 0.1, left: { mix: [show, under(110, 0), reach] }, right: { mix: [null, under(-110, 40), reach] } }] };
}
/** Where the duck hangs between his fingers in 1.65: [x, y, width] */
export function duckInHand(t) {
  const { him } = lifting(t, { reach: 0, lift: 0 });
  const { grip } = giantAt(...him).hands.left;
  return [grip[0] + 4, grip[1] + 62, 84];
}
const THREADS = 100;
/** Thread i on the floor, px. Number SEAT is the one that ends in a person */
const SEAT = 52;
const onFloor = (i) => mix(-1050, 1110, (i / (THREADS - 1)) ** 0.72);
/** Where thread i has arrived far under the floor */
const deep = (i) => [onFloor(i) + 0.95 * (onFloor(i) - 1120), STAGE + 1250];
/** Many threads in one go. each(i) = [from, to, grown 0..1] or null, pluck = px they swing */
function strings(ctx, t, count, each, { pluck = 3, colour = '#ffe6a4', width = 2.2, alpha = 1, skip = -1 }) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.lineCap = 'round';
  for (const [w, a, tone] of [[width * 3.6, 0.17, '#ffb24a'], [width, 0.95, colour]]) {
    ctx.strokeStyle = rgba(tone, a * alpha);
    ctx.lineWidth = w;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const one = i === skip ? null : each(i);
      if (!one || one[2] <= 0) continue;
      const [[x0, y0], [x1, y1], grown] = one;
      const [x, y] = [mix(x0, x1, grown), mix(y0, y1, grown)];
      const long = Math.hypot(x1 - x0, y1 - y0);
      const swing = pluck * Math.sin(23 * t + 1.7 * i);
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo((x0 + x) / 2 - ((y1 - y0) / long) * swing, (y0 + y) / 2 + ((x1 - x0) / long) * swing, x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}
/** 1.65, 1.66. reach, lift 0..1 = he takes the tub · harp 0..1 = one thread becomes a hundred · only 0..1 = all but one go dim and dive into the floor, on that one sits a person · sink = px the camera has gone down · duckThere, dive false = without the duck, without the threads under the floor */
export function harp(ctx, t, { reach = 0, lift = 0, sag = 0, harp: many = 0, only = 0, sink = 0, duckThere = true, pluck = 2, dive = true }) {
  ctx.save();
  ctx.translate(0, -sink);
  ctx.drawImage(DUSK(), -40, 0.35 * sink, W + 900, H);
  form(ctx, box(-60, STAGE, W + 860, 3 * H), '#2b2470', sh(0, STAGE, 0, STAGE + 60, '#8a5a92', 0.55), sh(0, STAGE + 900, 0, STAGE + 60, BELOW, 1));
  form(ctx, box(-60, STAGE - 3, W + 860, STAGE + 5), '#ffcf94');
  form(ctx, [[1110, STAGE + 5], [1400, STAGE + 5], [1900, STAGE + 120], [1430, STAGE + 120]], null, sh(0, STAGE + 5, 0, STAGE + 130, '#0c0c34', 0.7));
  const { tub, him } = lifting(t, { reach, lift, sag });
  const { back } = giantAt(...him);
  const from = [back.x - 26, back.y];
  const seat = [onFloor(SEAT), STAGE];
  if (many > 0) {
    strings(ctx, t, THREADS, (i) => [from, [mix(seat[0], onFloor(i), many), STAGE], 1], { pluck, alpha: 1 - 0.55 * only, skip: SEAT });
    if (only > 0 && dive) strings(ctx, t, THREADS, (i) => [[onFloor(i), STAGE + 5], deep(i), s2(only)], { pluck: 0, skip: SEAT, alpha: 0.85 });
  }
  // the one thread
  const handOf = pilotAt(seat[0] - 40, STAGE, 260, SITTING(t));
  const end = [mix(seat[0], handOf.hands.right[0], s2(only)), mix(STAGE, handOf.hands.right[1], s2(only))];
  const taut = { t, sway: 3 * (1 - many), slack: 0 };
  thread(ctx, from, end, { ...taut, width: 4 + 2.5 * only });
  runner(ctx, from, end, 1 - ((0.8 * t) % 1), 1, taut);
  if (only > 0) {
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.1, 0.7, only));
    halo(ctx, seat[0] - 40, STAGE - 140, 300, '#ffc060', 0.6, { grain: 0.2 });
    slab(ctx, seat[0] - 80, STAGE - 72, seat[0] + 4, STAGE, 10, ['#7a4a8c', '#2c1a55', '#ffcf94'], { rim: [0.4, 1, 1] });
    pilot(ctx, seat[0] - 40, STAGE, 260, SITTING(t));
    ctx.restore();
  }
  tubWithCat(ctx, tub.x, tub.y, tub.w, { t, ears: s2(lin(0.15, 0.6, lift)), tilt: 0.03 * Math.sin(2 * t) * lift });
  halo(ctx, ...from, 110, '#ffd27a', 0.8, { grain: 0.15 });
  giant(ctx, ...him);
  if (duckThere && reach < 0.5) duck(ctx, ...duckInHand(t).map((v, i) => (i === 1 ? v + 900 * reach * reach : v)), { turn: 0.09 * Math.sin(2.2 * t) });
  ctx.restore();
}
const SITTING = (t) => ({ pose: 'steer', sit: 1, yaw: 62, seat: 270, glasses: 1, glow: 0.8, t });

// ── the wheel of hands ──
const HUB = [960, 690];
const RINGS = [[330, 15], [440, 21], [552, 27], [668, 33], [788, 39], [912, 45]];
const PEOPLE = [['light', '#4f6fd8'], ['deep', '#2f9aa0'], ['tan', '#8a62c8'], ['brown', '#d98a4a'], ['light', '#c8648e'], ['deep', '#e0a83c'], ['brown', '#3f86b8']];
/** All hands of the wheel: where, how turned, which ring, whose */
const WHEEL = RINGS.flatMap(([r, count], ring) => Array.from({ length: count }, (_, i) => {
  const angle = Math.PI * (-0.04 + (1.08 * (i + (ring % 2 ? 0.5 : 0.25))) / count);
  return { ring, angle, r, x: HUB[0] - r * 1.08 * Math.cos(angle), y: HUB[1] - r * 0.98 * Math.sin(angle), who: (ring * 3 + i * 2) % PEOPLE.length, side: i / count < 0.5 };
}));
const STEPS = 7;
/** One hand of the wheel, fingers up, drawn once for each person and each step of the gesture */
const small = (who, step, left) => art(`s1b wheel ${who} ${step} ${left}`, 240, 400, (c) => {
  const [skin, coat] = PEOPLE[who];
  hand(c, 120, 236, 205, { look: dress([coat, '#fff0c8', mixHex(coat, '#15103f', 0.72)], skin), pose: mixPose(HAND.open, HAND.pinch, step / (STEPS - 1)), yaw: 180, side: left ? 'left' : 'right', l: 0.9, r: 0.2, elbow: [120, 620], shade: 0.5 });
}, 1);
/** Where the two last hands lie: [x, y] of their middle, px. Each about 360 wide */
const TWO = [[690, 600], [1230, 600]];
/** One of the two open hands, left = its thumb looks to the outside. u 0 = still in the wheel … 1 = it lies there */
function openHand(ctx, side, u, t, light) {
  const start = WHEEL.filter(({ ring }) => ring === 0)[side ? 10 : 4];
  const e = s2(u);
  const [x, y] = [mix(start.x, TWO[side][0] + (side ? -78 : 72), e), mix(start.y, TWO[side][1], e)];
  const size = mix(190, 530, e);
  const calm = 0.05 * Math.sin(1.3 * t + side);
  hand(ctx, x, y + 0.18 * size, size, { look: WHO.you.look, pose: mixPose(HAND.pinch, mixPose(HAND.open, HAND.relaxed, 0.22 + calm), s2(lin(0.1, 0.9, u))), yaw: 0, roll: mix((start.angle * 180) / Math.PI - 90, side ? 5 : -5, e), side: side ? 'right' : 'left', sleeve: 150, elbow: [x + (side ? 60 : -60), y + 3 * size], lines: s2(lin(0.5, 1, u)), l: 0.9, r: 0.4, top: 1, shade: 0.35, bangle: side === 0 ? BANGLE : null });
  halo(ctx, x, y, 0.8 * size, '#ffdf9a', 0.16 * light, { grain: 0.2 });
}
const BANGLE = ['#e2a93b', '#fff2b0', '#8a5320'];
const below = () => art('s1b below', W + 80, H, (c) => {
  c.drawImage(plate(W + 80, H, (x, y) => clamp(0.3 + 0.62 * lin(0, 420, y) * Math.exp(-(((x - 1000) / 760) ** 2) - ((y - 660) / 520) ** 2)), [[0, '#101040'], [0.3, BELOW], [0.6, '#3f388e'], [0.85, '#6a529c'], [1, '#8a6a9c']], { grain: 0.17, seed: 71 }), 0, 0);
});
const lastLight = () => art('s1b last light', W + 80, H, (c) => {
  c.drawImage(plate(W + 80, H, (x, y) => clamp(0.1 + 0.95 * Math.exp(-(((x - 1000) / 640) ** 2) - ((y - 600) / 430) ** 2)), [[0, '#17174e'], [0.25, '#38297a'], [0.5, '#7d4a8c'], [0.72, '#d07a70'], [0.88, '#f3b36c'], [1, '#ffdf9a']], { grain: 0.17, seed: 74 }), 0, 0);
});
/** The shirt lies on a board, seen obliquely from above. fold 0..1 = its lower half goes over the upper one */
function foldedShirt(ctx, x, y, w, fold) {
  const s = w / 200;
  const [base, dark, lit] = ['#f3ead8', '#9a86b4', '#fffdf2'];
  scaled(ctx, x, y, s, (c) => {
    c.scale(1, 0.62);
    form(c, [[-128, 150 - 150 * fold], [140, 150 - 150 * fold], [150, 160], [-120, 170 - 100 * fold]], rgba('#0c0c34', 0.5));
    form(c, (q) => { q.moveTo(-34, -136); q.quadraticCurveTo(0, -112, 34, -136); q.quadraticCurveTo(76, -130, 98, -108); q.lineTo(98, 14); q.lineTo(-98, 14); q.lineTo(-98, -108); q.quadraticCurveTo(-76, -130, -34, -136); q.closePath(); }, base, sh(-104, 0, 0, 0, lit, 0.9), sh(110, 0, 10, 0, dark, 0.7));
    for (const side of [-1, 1]) form(c, (q) => { q.moveTo(side * 98, -106); q.quadraticCurveTo(side * 74, -96, side * 60, -70); q.lineTo(side * 44, 8); q.lineTo(side * 76, 12); q.quadraticCurveTo(side * 84, -40, side * 98, -56); q.closePath(); }, mixHex(base, dark, 0.14), sh(side * 40, 0, side * 74, 0, dark, 0.6));
    form(c, (q) => { q.ellipse(0, -128, 38, 22, 0, 0, 2 * Math.PI); }, mixHex(base, dark, 0.5), sh(0, -150, 0, -112, '#5a4a86', 0.8));
    for (const side of [-1, 1]) form(c, (q) => { q.moveTo(side * 42, -140); q.quadraticCurveTo(side * 34, -112, side * 2, -98); q.lineTo(side * 26, -72); q.quadraticCurveTo(side * 58, -100, side * 52, -132); q.closePath(); }, side < 0 ? lit : base, sh(side * 30, -70, side * 34, -110, dark, 0.55));
    for (const by of [-78, -44, -10]) form(c, circlePts(0, by, 4.5, 12), dark);
    const turn = Math.cos(Math.PI * fold);
    const [y1, wide] = [14 + 96 * turn, 98 + 10 * Math.sin(Math.PI * fold)];
    form(c, [[-98, 12], [98, 12], [wide, y1], [-wide, y1]], turn > 0 ? base : lit, sh(-104, 0, 0, 0, lit, 0.9), sh(110, 0, 10, 0, dark, 0.75), sh(0, y1, 0, mix(y1, 12, 0.6), dark, 0.35 + 0.4 * Math.sin(Math.PI * fold)));
    for (const v of [0.34, 0.74]) form(c, circlePts(0, mix(14, y1, v), 4.5, 12), dark);
    form(c, [[-9, 12], [-7, 12], [-7, y1], [-9, y1]], rgba(dark, 0.7));
    form(c, box(-98, 9, 98, 14), rgba(dark, 0.7));
  });
  return [x + 0.62 * 40 * s, y + 0.62 * s * (14 + 96 * Math.cos(Math.PI * fold)) - 70 * s * 0.62 * Math.sin(Math.PI * fold)];
}
const HUB_JOINT = [960, 610];
/** A joint of the arm: a disc with a dark groove and a small light */
function jointDisc(ctx, x, y, r, [base, dark, lit]) {
  form(ctx, circlePts(x, y, r, 60), base, sh(x - r, y - r, x, y, lit, 0.95), sh(x + r, y + r, x, y, dark, 0.85));
  form(ctx, circlePts(x, y, 0.72 * r, 50), SHELL.joint);
  form(ctx, circlePts(x, y, 0.62 * r, 50), base, sh(x - 0.6 * r, y - 0.6 * r, x, y, lit, 0.8), sh(x + 0.6 * r, y + 0.6 * r, x, y, dark, 0.8));
  form(ctx, circlePts(x, y, 0.16 * r, 20), P.c1);
  halo(ctx, x, y, 0.6 * r, P.c2, 0.4, { grain: 0.2 });
}
/** The hands that hang on the threads of 1.66, from left to right */
const HELD = WHEEL.filter((_, i) => i % 9 < 5).sort((a, b) => a.x - b.x);
/** 1.67, 1.68. fold 0..1 = the robot arm folds the shirt · grown 0..1 = the wheel opens · beat(ring) 0..1 = the gesture all hands make · out 0..1 = they go out from the outside to the inside · two 0..1 = two of them come forward and open · sunk = [px the floor of 1.66 has gone up, px this picture still lies lower, 0..1 = the threads have found their hands], for the way down */
export function wheel(ctx, t, { fold = 0, grown = 1, beat = () => 0, out = 0, two = 0, sunk = null }) {
  ctx.drawImage(below(), -40, 0);
  const gone = s2(lin(0.3, 0.9, out));
  halo(ctx, 960, 560, 820, '#ffb35c', 0.32 * (1 - gone) + 0.1, { grain: 0.22 });
  const lamp = (ring) => 1 - s2(lin(0.11 * (5 - ring), 0.11 * (5 - ring) + 0.42, out));
  const opened = RINGS.map((_, ring) => bk(lin(0.09 * ring, 0.09 * ring + 0.5, grown), 1.05));
  const spot = ({ ring, angle, r }) => { // where a hand is while the wheel opens, and how it is turned
    const a = mix(Math.PI / 2, angle, opened[ring]) + 0.02 * Math.sin(1.4 * t - 0.6 * ring);
    const far = mix(150, r, opened[ring]);
    return [HUB[0] - far * 1.08 * Math.cos(a), HUB[1] - far * 0.98 * Math.sin(a), a - Math.PI / 2];
  };
  const strung = (i) => {
    const one = HELD[Math.min(HELD.length - 1, i)];
    const [from, to] = [[one.x + 0.12 * (one.x - 960) + 60, -200], spot(one)];
    if (!sunk) return [from, to, 1];
    const [up, lower, found] = sunk;
    const put = ([x, y]) => [x, y - up - lower];
    const [a, b] = [put([onFloor(i), STAGE + 5]), put(deep(i))];
    return [a.map((v, k) => mix(v, from[k], s2(lin(0.6, 1, found)))), b.map((v, k) => mix(v, to[k], s2(lin(0, 0.7, found)))), 1];
  };
  strings(ctx, t, sunk ? THREADS : HELD.length, strung, { pluck: 1.5, alpha: mix(0.85, 0.6, sunk ? sunk[2] : 1) * lamp(2), width: 1.8 });
    for (let ring = RINGS.length - 1; ring >= 0; ring--) {
    const open = opened[ring];
    const light = lamp(ring);
    if (open <= 0 || light <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= light * lin(0, 0.12, open);
    let place = -1;
    const step = Math.round(clamp(beat(ring)) * (STEPS - 1));
    for (const one of WHEEL) {
      if (one.ring !== ring) continue;
      place++;
      if (two > 0.16 && ring === 0 && (place === 4 || place === 10)) continue;
      const [x, y, turn] = spot(one);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(turn);
      const k = 0.53 + 0.047 * ring;
      ctx.drawImage(small(one.who, step, one.side), -120 * k, -236 * k, 240 * k, 400 * k);
      ctx.restore();
    }
    ctx.restore();
  }
  if (gone < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - gone;
    form(ctx, [[430, 800], [1490, 800], [1720, 1100], [200, 1100]], '#5a4796', sh(0, 1100, 0, 800, '#1c1a5a', 0.95), sh(430, 0, 900, 0, '#e8a87c', 0.5), sh(0, 796, 0, 816, '#ffdca8', 0.8));
    const [hx, hy] = foldedShirt(ctx, 930, 915, 420, fold);
    const carry = Math.sin(Math.PI * fold);
    const elbow = [1330 + 6 * Math.sin(1.3 * t), 640 - 46 * carry];
    const steel = [SHELL.base, SHELL.dark, SHELL.lit];
    const upper = limb([HUB_JOINT, [mix(HUB_JOINT[0], elbow[0], 0.5), mix(HUB_JOINT[1], elbow[1], 0.5) - 14], elbow], [74, 66, 56]);
    form(ctx, upper, steel[0], sh(0, HUB_JOINT[1] - 90, 0, HUB_JOINT[1] + 10, steel[2], 0.9), sh(0, HUB_JOINT[1] + 130, 0, HUB_JOINT[1] + 20, steel[1], 0.8));
    jointDisc(ctx, ...HUB_JOINT, 128, steel);
    hand(ctx, hx + 90, hy - 10 - 20 * carry + 5 * Math.sin(2 * t), 330, { kind: 'robot', pose: HAND.pinch, yaw: 20, roll: 244 + 16 * carry, elbow, l: 0.9, r: 0.3, shade: 0.6 });
    jointDisc(ctx, ...elbow, 72, steel);
    ctx.restore();
  }
  if (two > 0) {
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.1, 0.8, two));
    ctx.drawImage(lastLight(), -40, 0);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.16, two));
    openHand(ctx, 0, two, t, two);
    openHand(ctx, 1, two, t, two);
    ctx.restore();
  }
}
