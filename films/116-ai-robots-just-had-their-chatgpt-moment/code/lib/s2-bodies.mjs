// 2.20, it lived only inside human bodies: a baker, a tailor, a grandfather with his fiddle and a child with a rope. The golden movement runs through shoulder, arm and hand, and it is what moves them.
import { clamp, even, form, halo, limb, lin, mix, mixHex, orb, P, personF, personS, s2, scaled, spline } from '../../../../bausatz/index.mjs';
import { capsule, GOLD, matter, other, oval, part, plank, trail } from './signs.mjs';
import { elbow, put, towards } from './matter.mjs';
import { sleeve } from './hook-parts.mjs';
import { lay, shade } from './s1.mjs';
import { black, came } from './s2.mjs';

const FLOOR = 1000;
const PEOPLE = {
  baker: { x: 178, h: 800, who: 1, from: 0 },
  tailor: { x: 632, h: 880, who: 3, from: 1 },
  grandfather: { x: 1392, h: 970, who: 6, from: 2 },
  child: { x: 1676, h: 570, who: 4, from: 3 },
};
const HIP = -474; // units: round this spot personS bows
const LONG = [176, 160]; // upper arm and forearm
const WOOD = matter('#4a3058', '#d9925a', '#17103a', '#ffd9a0');
const LINEN = matter('#8a6a86', '#ffe0a8', '#2c1f50', '#fff4d8');
const wakes = (t, s) => [s.a - 0.3, s.w('lived') - 0.12, s.w('inside') - 0.12, s.w('human') - 0.12].map((start) => came(t, start, 0.4));

/** The clothes of a person in the dark: of them only the light inside is seen */
const night = (colour, share = 0.62) => mixHex(colour, '#17133f', share);
const LOOKS = new Map();
function looks(who) {
  if (!LOOKS.has(who)) {
    const { look, hair } = other(who);
    const { coat, skin, legs } = look;
    LOOKS.set(who, {
      body: { hair, look: { ...look, coat: [night(coat[0]), night(coat[1], 0.35), night(coat[2])], skin: [night(skin[0], 0.45), night(skin[1], 0.3), night(skin[2])], legs: [night(legs[0]), night(legs[1], 0.7), night(legs[2])], hair: night(look.hair) } },
      arm: { sleeve: matter(night(coat[0], 0.35), '#d98e4c', '#0d0a2c', '#ffdc9c'), skin: matter(skin[2], '#f0b070', '#23153a', '#ffe9b8') },
    });
  }
  return LOOKS.get(who);
}
const dim = (ctx, view, who, options) => view(ctx, 0, 0, 1000, { ...looks(who).body, arms: 'none', ...options });
/** One arm with the light in it. Returns the way of the light, from the chest into the fingers */
function arm(ctx, who, chest, shoulder, wrist, { bend = -1, pose = 'rest', turn = 0, flip = false, wide = [47, 27], lamp }) {
  sleeve(ctx, shoulder, wrist, { who: looks(who).arm, wide, size: 0.52, bend, long: LONG, pose, turn, flip, lamp, light: { wrap: 0.5 } });
  const joint = elbow(shoulder, wrist, ...LONG, bend);
  const way = Math.atan2(wrist[1] - joint[1], wrist[0] - joint[0]);
  return spline([chest, shoulder, joint, wrist, towards(wrist, way + 0.7 * turn, 58)], 90);
}
/** The light in an arm: it always glows a little, and with every movement a stronger piece runs from the chest into the hand. beat 0..1 = where that piece is */
function alight(ctx, line, wake, beat) {
  trail(ctx, line, { to: wake, w: 9, alpha: 0.62, smooth: false });
  if (wake > 0.5) trail(ctx, line, { from: clamp(beat * 1.5 - 0.5), to: clamp(beat * 1.5), w: 19, alpha: Math.sin(Math.PI * clamp(beat)) ** 0.6 * lin(0.5, 1, wake), smooth: false });
}
const heart = (ctx, x, y, wake) => halo(ctx, x, y, 190, P.g3, 0.75 * wake, { flat: 1.3, grain: 0.35 });
/** Moves a spot with the upper body when somebody bows */
const bowed = ([x, y], bow) => { const [[px, py]] = put([[x, y - HIP]], [0, HIP], bow); return [px, py]; };

function baker(ctx, t, wake) {
  const beat = (t * 1.25) % 1;
  const press = wake * Math.sin(Math.PI * beat) ** 2; // her whole weight goes into the heels of her hands
  const bow = 0.14 + 0.17 * press;
  const lamp = [150, -760];
  const hands = [306 + 34 * press, -520 + 40 * press];
  const chest = bowed([10, -690], bow);
  const far = arm(ctx, 1, chest, bowed([16, -764], bow), [hands[0] + 40, hands[1] - 10], { bend: 1, pose: 'hover', turn: 0.2, lamp });
  dim(ctx, personS, 1, { t, bow, nod: -0.75, l: 0.15, r: 1, turn: 1 });
  ctx.save(); // her tall cap goes with her
  ctx.translate(0, HIP);
  ctx.rotate(bow * 0.75);
  ctx.translate(0, -HIP);
  part(ctx, even([[-54, -970, 1], [-60, -1020], [-104, -1056], [-104, -1110], [-58, -1146], [0, -1154], [62, -1144], [102, -1106], [98, -1054], [54, -1020], [52, -970, 1]], 90, 0.5), LINEN, [500, -700], { edge: 0.05, wrap: 0.5 });
  for (const [from, to] of [[-26, -48], [2, 4], [30, 52]]) form(ctx, limb(spline([[from, -1000], [mix(from, to, 0.6), -1050], [to, -1104]], 12), [2, 3.4, 1.6], 24), '#4a3568');
  part(ctx, plank(-58, -992, 114, 36, 8), LINEN, [500, -700], { edge: 0.08 });
  ctx.restore();
  heart(ctx, ...chest, wake);
  // the table, the flour and the dough that gives way
  const [wide, high] = [118 + 22 * press, 96 - 42 * press];
  const middle = 330;
  part(ctx, plank(180, -424, 300, 30, 4), WOOD, [330, -900], { edge: 0.12 });
  for (const x of [200, 436]) part(ctx, plank(x, -396, 24, 396), WOOD, [330, -700], { edge: 0.1 });
  part(ctx, even([[middle - wide, -424, 1], [middle - wide * 0.96, -424 - 0.42 * high], [middle - 0.5 * wide, -424 - high], [middle + 0.4 * wide, -424 - 0.98 * high], [middle + wide * 0.96, -424 - 0.4 * high], [middle + wide, -424, 1]], 60, 0.5), matter('#c99a72', '#fff0c4', '#5a3a62', '#ffffff'), [230, -900], { edge: 0.06, wrap: 0.6 });
  const near = arm(ctx, 1, chest, bowed([-8, -760], bow), hands, { bend: 1, pose: 'hover', turn: 0.2, lamp });
  for (let i = 0; i < 6; i++) form(ctx, oval([middle + (i - 2.5) * 56, -500 - 80 * beat - ((14 * i) % 23)], 4), `rgba(255,236,190,${(0.8 * wake * (1 - beat)).toFixed(2)})`);
  alight(ctx, far, wake * 0.8, clamp(beat * 1.6));
  alight(ctx, near, wake, clamp(beat * 1.6));
}

/** The body of cloth on a stand, on which a coat is made */
function dressForm(ctx, x, lamp) {
  part(ctx, capsule([x, -400], [x, -40], 9), WOOD, lamp, { edge: 0.2 });
  for (const dx of [-86, 0, 86]) part(ctx, capsule([x, -60], [x + dx, -8], 9, 8), WOOD, lamp, { edge: 0.2 });
  part(ctx, plank(x - 20, -868, 40, 46, 8), WOOD, lamp);
  part(ctx, even([[x - 26, -828, 1], [x - 88, -790], [x - 104, -742], [x - 84, -660], [x - 60, -590], [x - 84, -500], [x - 104, -402, 1], [x + 104, -402, 1], [x + 84, -500], [x + 60, -590], [x + 84, -660], [x + 104, -742], [x + 88, -790], [x + 26, -828, 1]], 110, 0.5), matter('#6a4a86', '#f6bd8a', '#1c1544', '#ffe6b8'), lamp, { edge: 0.04, wrap: 0.55 });
  form(ctx, limb(spline([[x - 10, -824], [x + 12, -700], [x + 8, -560], [x + 24, -404]], 30), [2.4, 2.4, 2.4], 40), '#17133f'); // the seam
}
function tailor(ctx, t, wake) {
  const beat = (t * 0.95 + 0.35) % 1;
  const pull = wake * (beat < 0.62 ? s2(beat / 0.62) : 1 - s2((beat - 0.62) / 0.38)); // slowly out with the thread, quickly back
  const lamp = [170, -800];
  const seam = [286, -690];
  const needle = [mix(262, 214, pull), mix(-700, -986, pull)];
  const chest = [8, -690];
  dressForm(ctx, 350, lamp);
  const far = arm(ctx, 3, chest, [20, -762], [262, -560], { pose: 'cup', turn: 0.1, lamp });
  dim(ctx, personS, 3, { t, lean: 0.04 + 0.12 * pull, nod: -0.35 + 0.5 * pull, l: 0.15, r: 1, turn: 1 });
  part(ctx, limb(spline([[-34, -800], [18, -778], [46, -700], [40, -560]], 20), [9, 9, 9], 40), GOLD, lamp, { edge: 0.12 }); // the measure round his neck
  heart(ctx, ...chest, wake);
  const near = arm(ctx, 3, chest, [-10, -756], [needle[0] - 66, needle[1] + 52], { pose: 'pinch', turn: 0.25 * pull, lamp });
  // the thread between the seam and the needle
  const slack = 70 * (1 - pull);
  trail(ctx, [seam, [mix(seam[0], needle[0], 0.5) - 0.3 * slack, mix(seam[1], needle[1], 0.5) + slack], needle], { w: 7, alpha: 0.35 + 0.65 * wake });
  part(ctx, capsule([needle[0] - 8, needle[1] + 8], [needle[0] + 20, needle[1] - 34], 4.4, 2), GOLD, lamp);
  alight(ctx, far, wake * 0.8, 0.5);
  alight(ctx, near, wake, clamp(beat * 1.5));
}

/** He sits and plays. Everything here is drawn facing right, the row shows him the other way round */
function grandfather(ctx, t, wake) {
  const stroke = 0.5 + 0.5 * wake * Math.sin(t * 5.2);
  const lamp = [150, -900];
  const [shoulder, farShoulder] = [[-42, -546], [-14, -548]];
  const chest = [-22, -480];
  const nods = Math.sin(t * 2.6) * wake;
  part(ctx, plank(-116, -262, 172, 26, 6), WOOD, lamp, { edge: 0.12 });
  for (const [x, dx] of [[-96, -16], [34, 14]]) part(ctx, capsule([x, -240], [x + dx, 0], 11, 9), WOOD, lamp, { edge: 0.12 });
  const far = arm(ctx, 6, chest, farShoulder, [234, -618 + 4 * nods], { pose: 'cup', turn: 0.2, lamp });
  dim(ctx, personS, 6, { t, sit: 1, nod: -0.5 + 0.12 * nods, l: 0.15, r: 1, turn: 1 });
  const hat = [-20, -758];
  const felt = matter('#4a3a6e', '#e0a878', '#17113c', '#ffe0b0');
  part(ctx, even([[hat[0] - 56, hat[1], 1], [hat[0] - 50, hat[1] - 64], [hat[0] - 8, hat[1] - 74], [hat[0] + 44, hat[1] - 62], [hat[0] + 54, hat[1], 1]], 50, 0.5), felt, [300, -600], { edge: 0.06 });
  part(ctx, oval([hat[0] + 2, hat[1]], 98, 13, 0.05), felt, [300, -500], { edge: 0.14 });
  heart(ctx, ...chest, wake);
  // the fiddle under his chin
  const wood = matter('#b06a3a', '#ffdc9c', '#5a2c4c', '#fff4d0');
  const tilt = -0.13 + 0.02 * nods;
  const [bridge] = put([[108, -34]], [18, -622], tilt);
  scaled(ctx, 18, -622, 1.3, (c) => {
    const near = [120, -300];
    part(c, plank(150, -7, 128, 13, 4), matter('#2a1c44', '#c98a6a', '#0f0a28'), near, { edge: 0.2 });
    part(c, oval([284, -2], 15), wood, near, { edge: 0.12 });
    part(c, even([[0, 0], [10, -34], [44, -40], [76, -22], [112, -31], [150, -26], [166, 0], [150, 25], [112, 30], [76, 20], [44, 38], [10, 32]], 90, 0.5), wood, near, { edge: 0.06, wrap: 0.6, dark: 0.3 });
    form(c, plank(20, -4, 258, 3), '#fff0c8');
    part(c, plank(80, -26, 9, 26, 2), LINEN, near);
  }, tilt);
  // the bow goes over the strings, his hand is at its lower end
  const along = 1.86; // down and a little back towards him
  const frog = towards(bridge, along, mix(66, 226, stroke));
  part(ctx, capsule(frog, towards(frog, along + Math.PI, 350), 6, 5), matter('#8a5248', '#ffd9a0', '#2a1840', '#fff0c8'), lamp, { edge: 0.2 });
  form(ctx, capsule(towards(frog, along + Math.PI / 2, 13), towards(towards(frog, along + Math.PI, 346), along + Math.PI / 2, 9), 2), '#fff0c8');
  const near = arm(ctx, 6, chest, shoulder, [frog[0] - 48, frog[1] + 2], { pose: 'pinch', turn: 0.3, lamp });
  alight(ctx, far, wake * 0.8, 0.5 + 0.5 * Math.sin(t * 5.2));
  alight(ctx, near, wake, (t * 1.65) % 1);
}

const SKIPS = 1.55; // turns of the rope in a second
const under = (t, s) => { const turn = 2 * Math.PI * SKIPS * (t - s.a); return { up: Math.cos(turn), front: Math.sin(turn) }; };
const hop = (t, s, wake) => wake * 84 * Math.max(0, -under(t, s).up) ** 0.8;
function child(ctx, t, s, wake) {
  const { up, front } = under(t, s);
  const jump = hop(t, s, wake);
  const hands = [-1, 1].map((side) => [side * (206 + 8 * front), -500 - jump - 22 * front * wake]);
  const tall = up > 0 ? 780 : 510; // over the head, and just under the shoes
  const rope = Array.from({ length: 41 }, (_, i) => {
    const a = (i / 40) * Math.PI;
    return [-Math.cos(a) * (212 + 84 * Math.sin(a) ** 0.6), -510 - jump * (1 - Math.sin(a)) - up * tall * Math.sin(a) ** 0.75];
  });
  const swings = () => trail(ctx, rope, { w: 11, alpha: 0.25 + 0.75 * wake, smooth: false });
  if (front < 0) swings();
  scaled(ctx, 0, -jump, 1, (c) => dim(c, personF, 4, { t, short: 1, l: 0.5, r: 0.5, nod: 0.25, turn: 0.15, lean: 5 * front * wake }));
  const chest = [0, -650 - jump];
  heart(ctx, ...chest, wake);
  [-1, 1].forEach((side, i) => {
    const line = arm(ctx, 4, chest, [side * 90, -744 - jump], [hands[i][0] - side * 34, hands[i][1] - 6], { bend: side, pose: 'closed', flip: side < 0, wide: [42, 27], lamp: [side * 900, -1300] });
    part(ctx, capsule([hands[i][0] - side * 4, hands[i][1] - 4], [hands[i][0] + side * 52, hands[i][1] + 2], 11, 13), GOLD, [0, -900], { edge: 0.12 });
    alight(ctx, line, wake, (t * SKIPS) % 1);
    alight(ctx, spline([chest, [side * 34, -470 - jump], [side * 46, -250 - 0.7 * jump], [side * 45, -50 - jump]], 60), wake * 0.75, (t * SKIPS + 0.4) % 1);
  });
  if (front >= 0) swings();
}

export function insideBodies(ctx, t, s) {
  const on = wakes(t, s);
  const all = came(t, s.w('bodies') - 0.1, 0.35);
  lay(ctx, black('four people', [960, 1040, 1300, 240, 0.32, 1.6]));
  const row = [[PEOPLE.baker, baker], [PEOPLE.tailor, tailor], [PEOPLE.grandfather, grandfather, true], [PEOPLE.child, (c, now, wake) => child(c, now, s, wake)]];
  for (const [{ x, from }, , flip] of row) { // their light on the floor
    const middle = x + (flip ? -90 : from === 3 ? 0 : 110);
    form(ctx, oval([middle, FLOOR + 6], 330, 44, 0, 80), null, (c) => { c.translate(middle, FLOOR + 6); c.scale(1, 0.13); }, orb(0, 0, 330, '#c07a44', (0.5 + 0.2 * all) * on[from], 1.2));
  }
  row.forEach(([{ x, h, from }, draw, flip]) => {
    shade(ctx, oval([x, FLOOR + 6], 0.2 * h, 15), [x, FLOOR - 8], [x, FLOOR + 22], '#03041a', 0.9);
    scaled(ctx, x, FLOOR, h / 1000, (c) => draw(c, t, on[from]), 0, flip);
  });
}
/** The spot of the tailor in which the light begins, as [x, y, r, flat] */
export const tailorsHeart = [PEOPLE.tailor.x + 0.008 * PEOPLE.tailor.h, FLOOR - 0.69 * PEOPLE.tailor.h, 86, 1.2];
/** The head of the child while it jumps */
export const childsHead = (t, s) => [PEOPLE.child.x, FLOOR - (PEOPLE.child.h / 1000) * (922 + hop(t, s, wakes(t, s)[3])), 42, 1];
