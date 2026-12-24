// The picture of the whole film: the robot as tall as a house at your stove, seen from the side, heavy, bent over the pan. Drawn after our thumbnails.
// He belongs to the family of robot.mjs, only his body is heavier. Units as there: 1000 = his height, origin on the floor, he looks to the right.
import { clamp, even, form, mix, orb, P, s2, scaled, sh } from '../../../../bausatz/index.mjs';
import { jointsOf, SHELL } from './hands.mjs';
import { along, capsule, lampFor, oval, part, put, spotOf } from './matter.mjs';
import { arm, clothOf, head, joint, lit, shadeOf } from './robot.mjs';

/** Outlines traced from thumbnail A (1280 px wide): px → units */
const traced = (points, count = 90) => even(points.map(([x, y, corner]) => [(x - 860) * 1.58, (y - 655) * 1.58, corner]), count);
const BODY = {
  farLeg: traced([[850, 470, 1], [922, 470, 1], [913, 560], [903, 655, 1], [852, 655, 1], [848, 570]]),
  farThigh: traced([[880, 330, 1], [966, 345, 1], [985, 440], [990, 500, 1], [890, 500, 1]]),
  thigh: traced([[812, 340], [798, 385], [793, 450], [790, 520], [790, 585, 1], [846, 585, 1], [849, 500], [852, 400], [858, 336]]),
  seam: traced([[822, 428, 1], [846, 428, 1], [847, 552, 1], [821, 552, 1]], 40),
  calf: traced([[797, 588, 1], [789, 622], [783, 655, 1], [857, 655, 1], [852, 610], [846, 588, 1]]),
  waist: traced([[814, 300, 1], [868, 290], [963, 294, 1], [964, 336, 1], [870, 322], [822, 336, 1]], 60),
  pelvis: traced([[822, 326, 1], [870, 314], [964, 330, 1], [966, 392], [900, 420], [842, 408], [804, 384], [808, 348]]),
  torso: traced([[853, 113], [822, 130], [797, 160], [782, 190], [777, 220], [781, 248], [792, 272], [806, 292], [820, 307, 1], [850, 298], [905, 293], [962, 297, 1], [966, 268], [961, 238], [952, 210], [944, 190], [936, 178], [916, 161], [898, 138], [876, 118]], 140),
  panel: traced([[806, 186, 1], [812, 222], [826, 264], [837, 301, 1], [869, 295, 1], [856, 250], [848, 212, 1]], 60),
  apron: traced([[868, 314, 1], [914, 322], [962, 334, 1], [970, 380], [964, 450], [946, 526, 1], [896, 521], [845, 514, 1], [858, 430]]),
};
const SHOULDER = [-27, -750];
const HEAD = [139, -889];
const NECK = [40, -818];
/** Where his hand hangs over the pan when nothing else is asked for */
export const AT_THE_STOVE = [292, -474];

/**
 * The giant. x, y = floor under him, h = his height in px. lamp = the flame, in the picture. who = SHELL.flame, or shellBetween(SHELL.dark, SHELL.flame, u) while the flame is lighting up.
 * nod in radians: 0 = he looks into the pan, −.5 = straight ahead · look 1 = profile, 0 = at us, −1 = back over his shoulder · near, far = arms as in robotS (near hangs over the pan by itself, far only when given)
 * eye, mind, flow, glow as in robotS · apron = colour or null · t = he breathes, very slowly
 * Returns { hand, farHand, head, ear, eye, shoulder } as spots in the picture.
 */
export function giant(ctx, x, y, h, { who = SHELL.flame, lamp = [x + 0.46 * h, y - 0.4 * h], flip = false, nod = 0, look = 1, near = {}, far = null, eye = 1, mind = 0, flow = 0, glow = 0, apron = '#26264f', t = 0, light } = {}) {
  const size = h / 1000;
  const fire = lampFor(lamp, x, y, size, 0, flip);
  const back = shadeOf(who);
  const breath = Math.sin(t * 0.9);
  const lift = ([px, py]) => [px, py - 2.2 * breath];
  const wide = { edge: 0.05, wrap: 0.34, dark: 0.5, ...light };
  const heavy = { lamp: fire, light, upper: 212, fore: 244, thick: 1.34, palm: 0.8, glow };
  const tilt = 0.4 + nod;
  const headAt = lift([HEAD[0] - 40 * nod * nod + 26 * nod, HEAD[1] + 60 * nod - 1.5 * breath]);
  const onHead = (px, py) => put([[px, py]], headAt, tilt)[0];
  const spots = { shoulder: SHOULDER, head: headAt, ear: onHead(-20, -2), eye: onHead(66, 22) };
  scaled(ctx, x, y, size, (c) => {
    if (far) spots.farHand = arm(c, lift([SHOULDER[0] + 70, SHOULDER[1] + 8]), far.to, { pose: 'closed', ...far }, { ...heavy, who: back, flow }).hand;
    part(c, BODY.farLeg, who.shell, fire, wide);
    part(c, BODY.farThigh, who.shell, fire, wide);
    part(c, BODY.calf, who.shell, fire, wide);
    part(c, BODY.thigh, who.shell, fire, wide);
    part(c, BODY.pelvis, who.shell, fire, wide);
    part(c, BODY.seam, who.joint, fire);
    if (apron) part(c, BODY.apron, clothOf(apron), fire, { edge: 0.02, wrap: 0.5, dark: 0.3 });
    for (const [at, rx, ry] of [[[-63, -400], 38, 56], [[-63, -126], 38, 50]]) {
      part(c, oval(at, rx, ry), who.joint, fire, { edge: 0.05 });
      part(c, oval(at, rx * 0.8, ry * 0.8), who.shell, fire, wide);
    }
    part(c, BODY.waist, who.joint, fire, { edge: 0.05 });
    part(c, capsule(lift(NECK), onHead(-34, 54), 38, 30), lit(who, flow, 0.02).joint, fire);
    c.save();
    c.translate(0, -2.2 * breath);
    part(c, BODY.torso, who.shell, fire, wide);
    part(c, BODY.panel, who.joint, fire, { edge: 0.03 });
    c.restore();
    head(c, ...headAt, 1, { who, lamp: fire, turn: look, angle: tilt * Math.sign(look || 1), eye, mind, light });
    spots.hand = arm(c, lift(SHOULDER), near.to ?? AT_THE_STOVE, { pose: 'closed', ...near }, { ...heavy, who, flow, over: BODY.torso }).hand;
  }, 0, flip);
  return Object.fromEntries(Object.entries(spots).map(([name, at]) => [name, spotOf(at, x, y, size, 0, flip)]));
}

// ── his open hand ──
/** Traced from thumbnail B: px of the picture round the middle of the palm */
const onPalm = ([x, y, corner]) => [x - 1048, y - 214, corner];
const PALM = even([[902, 177], [932, 138], [967, 115], [1000, 101], [1036, 96], [1070, 98], [1104, 109], [1140, 127], [1172, 154], [1189, 184], [1192, 226], [1186, 268], [1171, 308], [1144, 346], [1106, 372, 1], [1118, 336], [1106, 308], [1078, 299], [1036, 310], [986, 320], [936, 326, 1], [939, 284], [942, 238], [936, 200]].map(onPalm), 160);
const LIT_PLATE = even([[1117, 121, 1], [1097, 146], [1085, 183], [1067, 225], [1042, 254], [1008, 274], [971, 287], [938, 292, 1], [934, 330, 1], [1036, 318], [1100, 306], [1117, 292], [1133, 242], [1139, 204], [1132, 160]].map(onPalm), 120);
const SIDE = even([[1117, 121, 1], [1132, 160], [1139, 204], [1133, 242], [1117, 292], [1100, 306, 1], [1110, 380, 1], [1220, 300, 1], [1220, 120, 1]].map(onPalm), 100);
const WRIST = onPalm([1124, 158]);
const OUTWARDS = -0.807; // where the forearm goes: up to the right
// A straight finger points down to the left in this view, a finger bent by 90° points up to the left, towards us
const STRAIGHT = [-0.64, 0.74];
const BENT = [-0.8, -0.42];
const FINGERS = [
  { base: [934, 328], bones: [92, 92, 88], radii: [27, 23, 22, 18] },
  { base: [986, 334], bones: [100, 98, 92], radii: [28, 24, 23, 19] },
  { base: [1040, 336], bones: [100, 90, 86], radii: [29, 25, 24, 19] },
  { base: [1096, 338], bones: [92, 74, 72], radii: [33, 28, 25, 19] },
].map((finger) => ({ ...finger, base: onPalm(finger.base) }));
const THUMB = { base: onPalm([926, 214]), bones: [72, 94], radii: [35, 28, 22] };
/**
 * His open hand, as large as a car, coming down from the upper right, palm towards us (thumbnail B). x, y = middle of the palm, size = px per unit (the palm is about 290 units wide, wrist to fingertips about 480).
 * angle = turned out of that position · flip = from the upper left · open 0 = a fist, 1 = the hand of the thumbnail; between the two the fingers unroll one after the other
 * holds(ctx) = what lies in the palm, drawn in its own units round the middle of the palm · reach = length of the forearm · flow, glow as in robotS
 */
export function openHand(ctx, x, y, size, { who = SHELL.flame, lamp = [x - 700 * size, y + 500 * size], angle = 0, flip = false, open = 1, reach = 560, holds = null, flow = 0, glow = 0, light } = {}) {
  const near = lampFor(lamp, x, y, size, angle, flip);
  const wide = { edge: 0.05, wrap: 0.4, ...light };
  scaled(ctx, x, y, size, (c) => {
    // forearm: its front end is a rim we look into
    const sleeve = put(even([[-10, -104, 1], [reach, -128, 1], [reach, 132, 1], [-10, 108, 1], [-46, 66], [-58, 0], [-46, -62]], 110), WRIST, OUTWARDS);
    part(c, sleeve, who.shell, near, wide);
    part(c, put(oval([-12, 2], 44, 101), WRIST, OUTWARDS), who.joint, near, { edge: 0.03 });
    part(c, put(oval([-34, 2], 40, 86), WRIST, OUTWARDS), lit(who, flow, 0.58).joint, near, { edge: 0.05, wrap: 0.3 });
    part(c, PALM, who.shell, near, { wrap: 0.3, edge: 0.03, dark: 0.3, ...light }, glow > 0 && orb(-10, 20, 190, P.c1, 0.8 * glow));
    form(c, PALM, null,
      (q) => form(q, SIDE, null, sh(70, 60, 190, 40, who.shell.dark, 0.95)),
      (q) => form(q, LIT_PLATE, null, sh(-20, 110, 100, -70, who.shell.hot, 0.6), sh(-40, 60, 70, 100, who.shell.lit, 0.75)),
      orb(6, -40, 84, who.shell.dark, 0.34, 1.1)); // the hollow of the hand
    part(c, oval(onPalm([1181, 194]), 15, 31, -0.1), who.joint, near, { edge: 0.06 });
    if (holds) scaled(c, -12, -10, 1, holds);
    FINGERS.forEach(({ base, bones, radii }, i) => {
      const u = s2(clamp(open * 1.36 - i * 0.12));
      let bend = 0;
      const spots = [base];
      [mix(1.62, 0.1, u), mix(1.5, 0.42, u), mix(1.0, 0.34, u)].forEach((more, k) => {
        bend += more;
        const [straight, bent] = [Math.cos(bend), Math.sin(bend)];
        spots.push([0, 1].map((axis) => spots[k][axis] + bones[k] * (straight * STRAIGHT[axis] + bent * BENT[axis])));
      });
      digit(c, spots, radii, lit(who, flow, 0.74), near, wide, glow);
    });
    const u = s2(clamp(open * 1.2));
    digit(c, jointsOf(THUMB.base, 0, [mix(0.9, 2.5, u), mix(-0.7, 0.05, u)], THUMB.bones), THUMB.radii, lit(who, flow, 0.74), near, wide, glow);
  }, angle, flip);
}
/** One heavy finger: dark inside, a plate per bone, a disc on the side of every joint. The bones next to the palm lie under the ones after them */
function digit(ctx, spots, radii, who, lamp, light, glow) {
  spots.slice(1).forEach((end, i) => {
    const from = spots[i];
    part(ctx, capsule(along(from, end, 0.06), along(from, end, 0.5), radii[i] * 0.9, radii[i] * 0.8), who.joint, lamp, { edge: 0.05 });
    const last = i === spots.length - 2;
    const outline = heavyBone(from, end, radii[i], radii[i + 1], last);
    part(ctx, outline, who.shell, lamp, light, glow > 0 && orb(...end, radii[i] * 3, P.c0, glow));
    if (i === 0) joint(ctx, along(from, end, 0.3), radii[i] * 0.4, who, lamp, light, 0.62);
  });
}
/** Its shell: hollow at the near end, where the joint before it sits, straight or round at the far end */
function heavyBone(a, b, ra, rb, last) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const start = Math.min(ra * 0.12, length * 0.4);
  const rear = [[start - ra * 0.2, ra * 0.96, 1], [start - ra * 0.06, ra * 0.5], [start, 0], [start - ra * 0.06, -ra * 0.5], [start - ra * 0.2, -ra * 0.96, 1]];
  const tip = last ? [[length * 0.72, -rb * 1.06], [length + rb * 0.5, -rb * 0.66], [length + rb * 0.92, 0], [length + rb * 0.5, rb * 0.66], [length * 0.72, rb * 1.06]] : [[length - rb * 0.1, -rb, 1], [length + rb * 0.22, 0], [length - rb * 0.1, rb, 1]];
  return put(even([...rear, [length * 0.5, -mix(ra, rb, 0.4) * 1.02], ...tip, [length * 0.5, mix(ra, rb, 0.4) * 1.02]], 64), a, Math.atan2(b[1] - a[1], b[0] - a[0]));
}
