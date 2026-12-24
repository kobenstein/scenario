// Every pose of the hands on one sheet, with the options that show it: node beispiel/haende.mjs writes beispiel/haende.jpg
import fs from 'node:fs';
import { board, hand, handAt, handInHand, makeThing, POSE, space, turnedBody } from '../hands.mjs';
import { canvas, flatLook, form, LOOK, P, type } from '../index.mjs';

// Two things to hold, made the way a film makes its own: 1000 units = one hand
const [WOOD, INK, PAPER] = [['#c98a4a', '#f3c98a', '#6d3f1e'], ['#38488f', '#7f92dc', '#121a4a'], ['#e9dcc0', '#fffaf0', '#8d7f9c']];
const stick = (thick, long = 900, colours = WOOD) => makeThing({ long }, (c, { tilt, turn, light, shade }) => turnedBody(c, space({ tilt, turn }), [[-long / 2, thick], [long / 2, thick]], { colours, light, shade, end: colours })).held();
const card = (long, wide, thick, colours, hold) => makeThing({ long, hold }, (c, { tilt, turn, light, shade }) => board(c, space({ tilt, turn }), [long, wide, thick], { corner: 0.1 * wide, colours, light, shade })).held();
const HELD = {
  'stick 30': stick(30), 'stick 46': stick(46), 'stick 56': stick(56), 'stick 82': stick(82, 900, INK), 'stick 130': stick(130, 1000, INK), 'stick 206': stick(206, 520, PAPER),
  card: card(420, 300, 6, PAPER, [-190, 0]), phone: card(800, 390, 42, INK),
};

/** [pose, how we look at it, what it holds] */
const POSES = [
  ['open'], ['spread'], ['flat', { yaw: 180 }], ['relaxed', { yaw: 60 }], ['bowl', { yaw: 55, roll: 90 }], ['pat', { yaw: 90, roll: -90 }], ['rest', { yaw: 120, roll: -90 }], ['hover', { yaw: 120, roll: -90 }],
  ['reach', { yaw: 60, roll: 60 }], ['fist', { yaw: 20 }], ['knock', { yaw: 160 }], ['thumb', { roll: -90 }], ['point', { yaw: 60, roll: 60 }], ['knuckle', { yaw: 90, roll: 60 }], ['scissors'], ['press', { yaw: 90, roll: 60 }],
  ['snap', { yaw: 50 }], ['snapped', { yaw: 50 }], ['grip', { yaw: 40, roll: 60 }, 'stick 56'], ['mic', { yaw: 60, roll: 40 }, 'stick 82'], ['bottle', { yaw: 60, roll: 60 }, 'stick 130'], ['mug', { yaw: 60, roll: 60 }, 'stick 206'], ['hook', { yaw: 180, roll: 180 }, 'stick 46'], ['knife', { roll: 60 }, 'stick 30'],
  ['pinch', { yaw: 45, roll: 60 }, 'card'], ['pinch3', { yaw: 45, roll: 60 }, 'card'], ['fine', { yaw: 80, roll: 60 }, 'card'], ['fold', { yaw: -45, pitch: -40, roll: 90 }, 'card'], ['phone', { roll: -50 }, 'phone'], ['phoneUp', { roll: -50 }, 'phone'], ['phoneFar', { roll: -50 }, 'phone'], ['clasp', { yaw: 40, roll: 40 }],
  ['limp', { yaw: 60, roll: 180 }],
];
if (POSES.length !== Object.keys(POSE).length) throw new Error('a pose is missing on the sheet');
const RUBBER = ['#7fb3d8', '#d6efff', '#2f5a86'];
/** What else hand() can do: [name, the words below it, options] */
const MORE = [
  ["side: 'left'", 'sleeve: false', { side: 'left', sleeve: false }],
  ['plain: true', 'sleeve: false · girth: 1.05', { plain: true, sleeve: false, girth: 1.05, look: { skin: RUBBER, coat: RUBBER }, pose: POSE.relaxed, yaw: 30 }],
  ['bangle: […]', 'yaw 180', { bangle: ['#c08a2c', '#ffe1a0', '#5a3312'], yaw: 180 }],
  ['tips: { … }', 'colour · index: 1', { tips: { colour: P.g1, index: 1 }, pose: POSE.point, yaw: 40 }],
  ['look: flatLook(…)', 'one colour', { look: flatLook('#0d1540'), pose: POSE.spread }],
];
const LOOKS = [LOOK.yellow, LOOK.slate, LOOK.plum, LOOK.orange];

const [WIDE, HIGH, PICTURE, SIZE, ACROSS] = [240, 296, 226, 172, 8];
const DOWN = Math.ceil((POSES.length + MORE.length + 1) / ACROSS);
const [sheet, ctx] = canvas(ACROSS * WIDE, DOWN * HIGH);
ctx.fillStyle = P.ultra;
ctx.fillRect(0, 0, ACROSS * WIDE, DOWN * HIGH);

let cell = 0;
/** One picture with its words, cut at its edges because an arm is long */
function show(draw, name, below, thing = '') {
  const [left, top] = [(cell % ACROSS) * WIDE, Math.floor(cell / ACROSS) * HIGH];
  cell += 1;
  form(ctx, [[left + 4, top + 4], [left + WIDE - 4, top + 4], [left + WIDE - 4, top + PICTURE], [left + 4, top + PICTURE]], P.blue, (c) => draw(c, left + WIDE / 2, top + PICTURE / 2));
  type(ctx, name, left + WIDE / 2, top + PICTURE + 22, { size: 17, font: 'sans', weight: 600, align: 'center', color: P.g2 });
  type(ctx, below, left + WIDE / 2, top + PICTURE + 41, { size: 14, font: 'sans', align: 'center' });
  type(ctx, thing, left + WIDE / 2, top + PICTURE + 58, { size: 14, font: 'sans', align: 'center', color: P.mist });
}
/** A hand with all of it, from the wrist to the fingertips, round the middle of its picture */
function whole(c, x, y, options) {
  const { palm, grip, along, out, knuckles, ...ends } = handAt(0, 0, SIZE, options);
  const middle = [0, 1].map((axis) => {
    const places = [...Object.values(ends), ...Object.values(knuckles)].map((place) => place[axis]);
    return (Math.min(...places) + Math.max(...places)) / 2;
  });
  hand(c, x - middle[0], y - middle[1], SIZE, { l: 0.3, r: 1, ...options });
}
POSES.forEach(([name, view = {}, thing], i) => {
  const words = Object.entries(view).map(([key, value]) => `${key} ${value}`).join(' · ') || 'yaw 0';
  show((c, x, y) => whole(c, x, y, { pose: POSE[name], look: LOOKS[i % LOOKS.length], holds: HELD[thing], ...view }), name, words, thing);
});
for (const [name, below, options] of MORE) show((c, x, y) => whole(c, x, y, options), name, below);
show((c, x, y) => handInHand(c, x, y, SIZE, { holder: { look: LOOK.slate }, held: { look: LOOK.yellow }, l: 0.3, r: 1 }), 'handInHand(…)', 'yaw 50 · roll 90');
fs.writeFileSync(new URL('haende.jpg', import.meta.url), await sheet.encode('jpeg', 88));
