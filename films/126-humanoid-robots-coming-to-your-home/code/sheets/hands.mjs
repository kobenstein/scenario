// The hands of the film and everything they hold, on one sheet: node sheets/hands.mjs writes docs/hands.jpg
// The words under a picture are the options that draw it. The poses themselves: bausatz/beispiel/haende.jpg
import fs from 'node:fs';
import { canvas, form, P, type } from '../../../../bausatz/index.mjs';
import * as cloths from '../lib/hands_cloth.mjs';
import * as folds from '../lib/hands_fold.mjs';
import * as hands from '../lib/hands.mjs';
import * as pairs from '../lib/hands_together.mjs';
import * as props from '../lib/hands_props.mjs';
import * as things from '../lib/things.mjs';
import { WHO } from '../lib/look.mjs';

const NAMES = { ...hands, ...pairs, ...folds, ...cloths, ...props, ...things, WHO, P };
/** The options of a picture, read from the words that stand under it */
const read = (words) => new Function(...Object.keys(NAMES), `return { ${words} };`)(...Object.values(NAMES));

const [WIDE, PICTURE, HIGH, SIZE, ACROSS] = [300, 232, 316, 176, 8];
const LIGHT = { l: 0.3, r: 1, top: 0.2 };

/** A hand from the wrist to the fingertips in the middle of its picture */
const one = (words) => (c, x, y) => {
  const options = { ...LIGHT, ...read(words) };
  const { palm, grip, along, out, knuckles, ...ends } = hands.handAt(0, 0, SIZE, options);
  const places = [...Object.values(ends), ...Object.values(knuckles)];
  const [mx, my] = [0, 1].map((axis) => (Math.min(...places.map((p) => p[axis])) + Math.max(...places.map((p) => p[axis]))) / 2);
  hands.hand(c, x - mx, y - my, SIZE, options);
};
const HANDS = [
  "kind: 'robot', pose: POSE.open", "kind: 'robot', pose: POSE.open, yaw: 180", "kind: 'robot', pose: POSE.spread, yaw: 30, tips: { colour: P.c1, index: 1, thumb: 1 }",
  "kind: 'robot', pose: mixPose(POSE.press, POSE.point, .45), yaw: 104, roll: -84", "kind: 'robot', pose: POSE.hover, yaw: 150, roll: -150", "kind: 'robot', pose: POSE.fist, yaw: 20", "kind: 'robot', pose: POSE.reach, yaw: 60, roll: 60",
  "kind: 'robot', pose: POSE.pat, yaw: 112, roll: -84", "kind: 'soft', pose: POSE.relaxed, yaw: 60", '...LYING', "...LYING, yaw: 75, roll: 60",
  "kind: 'glove', pose: POSE.open", "kind: 'glove', pose: POSE.relaxed, yaw: 60, limp: .6", "kind: 'glove', pose: POSE.grip, yaw: 100, glass: .5",
  "kind: 'light', pose: POSE.hover, yaw: 146, roll: 180", "kind: 'pilot', pose: POSE.fist, yaw: 150",
  "kind: 'child', look: WHO.granddaughter.look, ...wave(.2)", "kind: 'child', look: WHO.granddaughter.look, pose: POSE.point, yaw: 60, roll: 60", "kind: 'child', look: WHO.granddaughter.look, pose: POSE.reach, yaw: 60, roll: 60", "kind: 'child', look: WHO.granddaughter.look, pose: POSE.grip, yaw: 160, roll: 40",
];
const HOLDING = [
  "kind: 'robot', pose: POSE.grip, yaw: 150, roll: 60, holds: brush.held({ loose: 1 })", "look: WHO.brian.look, pose: POSE.mic, yaw: 60, roll: 40, holds: microphone.held()", "look: WHO.sisterOne.look, pose: POSE.phone, roll: -50, holds: phone.held({ tint: '#cfe6ff' })",
  "look: WHO.you.look, pose: POSE.phoneUp, roll: -30, holds: phone.held()", "look: WHO.chennai.look, pose: POSE.knife, yaw: 100, roll: -60, holds: knife.held()", "look: WHO.you.look, pose: POSE.pinch, yaw: 45, roll: 60, holds: match.held({ lit: 1, burnt: .2 })",
  "look: WHO.brenda.look, pose: POSE.fine, yaw: 80, roll: 40, holds: note.held()", "kind: 'robot', pose: POSE.bottle, yaw: 150, roll: -80, holds: mango.held()", "look: WHO.you.look, pose: POSE.pinch, yaw: 120, roll: -60, holds: chain.held()",
  "look: WHO.brian.look, pose: POSE.grip, yaw: 170, roll: 70, holds: lever.held({ foot: [60, 900] })", "...LYING, holds: pillBottle.held()",
  "look: WHO.brenda.look, pose: POSE.hook, yaw: 180, roll: 180, grip: { way: [1, 0, 0], front: [0, 0, 1] }, holds: suitcase.held()", "look: WHO.aya.look, pose: POSE.pinch3, yaw: 120, roll: 170, grip: { way: [0, -1, 0], front: [0, 0, 1] }, holds: sock.held({ foot: 24, fat: 0, wet: 1 })",
  "look: WHO.brian.look, pose: POSE.pinch3, yaw: 120, roll: 170, grip: { way: [0, -1, 0], front: [0, 0, 1] }, holds: keys.held()",
];
/** [name, size, options] */
const ALONE = [
  ['brush', 270, 'roll: -40'], ['brush', 270, 'roll: -40, loose: 1, tape: 1'], ['brushHead', 150, 'roll: -40'], ['sock', 170, 'foot: 90'], ['sock', 170, 'foot: 24, fat: 0, wet: 1'], ['socks', 150, ''],
  ['goggles', 210, 'glow: .8'], ['goggles', 190, "tilt: 30, strap: 'slack'"], ['pillBottle', 180, 'fill: .55'], ['pillBottle', 170, 'roll: 80, tilt: 25, cap: false, fill: .3'], ['bucket', 130, 'tilt: 30, water: .8, foam: .6'], ['clipboard', 200, 'lift: .4'],
  ['knife', 260, 'roll: -30'], ['match', 150, 'roll: -60, lit: 1, burnt: .3'], ['phone', 190, 'turn: 20, roll: 8'], ['microphone', 250, 'roll: -50'], ['keys', 170, 'sway: 5'], ['matchbox', 200, 'open: .7, sticks: 9, roll: -10'],
  ['tile', 150, 'turn: 30, tilt: 15, dots: 4'], ['tile', 150, 'turn: 180'], ['note', 220, 'roll: -12'], ['controller', 230, 'sticks: [[0, -1], [1, 0]]'], ['suitcase', 210, ''], ['sponge', 190, 'tilt: 20, turn: 40'], ['sponge', 190, 'turn: 205'],
  ['plateDish', 200, 'tilt: 70'], ['mango', 190, 'cut: .4, roll: -10'],
];
/** What needs more room or has a time of its own: [the call as it is written, picture] */
const you = WHO.you.look;
const MOVES = [
  ...[0.9, 1.6, 2.1, 2.74].map((t) => [`foldAndPat(ctx, x, y, w, ${t})`, (c, x, y) => folds.foldAndPat(c, x + 30, y + 70, 200, t)]),
  ...[0.9, 2.74].map((t) => [`foldAndPat(ctx, x, y, w, ${t}, { robot: 1 })`, (c, x, y) => folds.foldAndPat(c, x + 30, y + 70, 200, t, { robot: 1 })]),
  ['foldAndPat(ctx, x, y, w, 2.5, { robot: .5 })', (c, x, y) => folds.foldAndPat(c, x + 30, y + 70, 200, 2.5, { robot: 0.5 })],
  ['patTowel(ctx, x, y, w, .24)', (c, x, y) => folds.patTowel(c, x, y + 30, 230, 0.24)],
  ['towel(ctx, x, y, w, { layers: 4 })', (c, x, y) => cloths.towel(c, x, y, 220, { layers: 4 })],
  ["label(ctx, x, y, w, h, { lines: [['PROGRAM', 16, 34, 26], …], dent: { x: 150, y: 90, r: 50, deep: 1 } })", (c, x, y) => cloths.label(c, x - 125, y - 75, 250, 150, { lines: [['PROGRAM', 16, 42, 26], ['1  PICK UP', 16, 72, 22], ['4', 16, 106, 22]], dent: { x: 150, y: 92, r: 50, deep: 1 } })],
  ...[0.3, 0.6, 1].map((u) => [`layInto(ctx, x, y, size, ${u})`, (c, x, y) => pairs.layInto(c, x - 20, y + 20, 170, u)]),
  ['puppets(ctx, x, y, size, .26)', (c, x, y) => pairs.puppets(c, x, y - 60, 100, 0.26)],
  ['puppets(ctx, x, y, size, .7)', (c, x, y) => pairs.puppets(c, x, y - 60, 100, 0.7)],
  ['playing(ctx, x, y, w, { sticks: [[-1, 0], [1, -1]], roll: -8 })', (c, x, y) => pairs.playing(c, x, y, 170, { sticks: [[-1, 0], [1, -1]], roll: -8 })],
  ["worn(ctx, x, y, size, { way: 'table' })", (c, x, y) => pairs.worn(c, x, y, 150)],
  ["worn(ctx, x, y, size, { way: 'nail', sway: 4 })", (c, x, y) => pairs.worn(c, x, y + 25, 150, { way: 'nail', sway: 4 })],
  ["worn(ctx, x, y, size, { way: 'nail', fill: .4, into: 'light' })", (c, x, y) => pairs.worn(c, x, y + 25, 150, { way: 'nail', fill: 0.4 })],
  ["handInHand(ctx, x, y, size, { holder: { kind: 'soft' }, held: { look } })", (c, x, y) => hands.handInHand(c, x, y, SIZE, { holder: { kind: 'soft' }, held: { look: you }, ...LIGHT })],
  ["handInHand(ctx, x, y, size, { holder: { kind: 'glove', limp: .5 }, held: { look } })", (c, x, y) => hands.handInHand(c, x, y, SIZE, { holder: { kind: 'glove', limp: 0.5 }, held: { look: you }, ...LIGHT })],
  ['changeHand(ctx, x, y, size, .3, { from: { look }, pose: POSE.open })', (c, x, y) => hands.changeHand(c, x, y + 40, SIZE, 0.3, { from: { look: you }, pose: hands.POSE.open, ...LIGHT })],
  ["letGo(ctx, x, y, size, .42, { ...LYING, open: LYING.pose, holds: pillBottle.held() })", (c, x, y) => hands.letGo(c, x, y - 50, 150, 0.42, { ...pairs.LYING, open: pairs.LYING.pose, holds: things.pillBottle.held(), aside: 40, ...LIGHT })],
];

const cells = [
  ...HANDS.map((words) => ['hand', words, one(words)]),
  ...HOLDING.map((words) => ['hand', words, one(words)]),
  ...ALONE.map(([name, size, words]) => [name, words || 'no options', (c, x, y) => (props[name] ?? things[name])(c, x, y, size, { ...LIGHT, ...read(words) })]),
  ...MOVES.map(([call, draw]) => [call.split('(')[0], call.replace(/^\w+/, ''), draw]),
];
const [sheet, ctx] = canvas(ACROSS * WIDE, Math.ceil(cells.length / ACROSS) * HIGH);
ctx.fillStyle = P.ultra;
ctx.fillRect(0, 0, sheet.width, sheet.height);
cells.forEach(([name, words, draw], i) => {
  const [left, top] = [(i % ACROSS) * WIDE, Math.floor(i / ACROSS) * HIGH];
  form(ctx, [[left + 4, top + 4], [left + WIDE - 4, top + 4], [left + WIDE - 4, top + PICTURE], [left + 4, top + PICTURE]], P.blue, (c) => draw(c, left + WIDE / 2, top + PICTURE / 2));
  type(ctx, name, left + 8, top + PICTURE + 19, { size: 16, font: 'sans', weight: 600, color: P.g2 });
  const rows = [''];
  for (const word of words.split(' ')) {
    if (`${rows.at(-1)} ${word}`.length > 45) rows.push('');
    rows.push(`${rows.pop()} ${word}`.trim());
  }
  rows.forEach((row, k) => type(ctx, row, left + 8, top + PICTURE + 36 + 15 * k, { size: 12.5, font: 'sans' }));
});
fs.writeFileSync(new URL('../docs/hands.jpg', import.meta.url), await sheet.encode('jpeg', 84));
