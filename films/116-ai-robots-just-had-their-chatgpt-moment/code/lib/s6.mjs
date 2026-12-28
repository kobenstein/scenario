// What station 6 and 7 share: daylight walls, arms that really hold something, toast in every shade, the toaster, the sock, the iron foot, the egg of the bet, and ways from one picture into the next.
import { art, canvas, clamp, even, form, H, halo, limb, memo, mix, mixHex, morph, orb, P, personS, plate, prng, rgba, s2, scaled, sh, spline, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { CHINA } from './kitchen.mjs';
import { sleeve } from './hook-parts.mjs';
import { along, between, capsule, elbow, lampFor, matter, oval, part, plank, put } from './matter.mjs';

// ── daylight ──
/** The day of this station from the shadow to the lit side, the same colours as behind Parada's picture */
export const DAY = [[0, '#8f86c4'], [0.4, '#b9aeda'], [0.72, '#e2d6e8'], [1, '#fff3df']];
export const SKY = [[0, '#86a2e6'], [0.45, '#b4c6f4'], [0.75, '#e6def0'], [1, '#fff0d6']];
/** A large lit wall that overhangs the picture by 100 px on every side. light(x, y) → 0..1 in px of the picture */
export function wall(ctx, key, light, stops = DAY, { grain = 0.24 } = {}) {
  ctx.drawImage(memo(`s6 wall ${key}`, () => plate(W + 200, H + 200, (x, y) => light(x - 100, y - 100), stops, { grain })), -100, -100);
}
/** Light that falls off round a spot: near = 1 there, gone after about `reach` px, flat < 1 = wider than high */
export const around = (x, y, reach, flat = 1, power = 1.6) => (px, py) => Math.exp(-((Math.hypot(px - x, (py - y) / flat) / reach) ** power));
/** A soft shadow that lies on something. colour with its own strength a */
export function shade(ctx, outline, a = 0.4, colour = '#4b4590') {
  form(ctx, outline, null, (c) => {
    c.globalAlpha *= a;
    c.fillStyle = colour;
    c.fillRect(-9000, -9000, 18000, 18000);
  });
}
export const WOODS = {
  pale: matter('#d8b394', '#fff0d2', '#8f6f9a', '#fffaf0'),
  oak: matter('#b98560', '#ffdca6', '#5f4274', '#fff3d6'),
  dark: matter('#5b4a86', '#c9a9d8', '#2a2358', '#ffe9c8'),
  white: matter('#e9e2ee', '#ffffff', '#a79ccf', '#ffffff'),
};
/** The front edge of a table or a shelf: a lit rim, the wood, a calm shadow under it. No grain, so that the thin line does not flicker when the picture moves */
export function ledge(ctx, x, y, w, h, light = WOODS.pale) {
  form(ctx, plank(x, y, w, h, Math.min(6, h / 6)), mixHex(light.ground, light.lit, 0.25), (c) => {
    c.fillStyle = mixHex(light.ground, light.dark, 0.4);
    c.fillRect(x, y + h * 0.72, w, h);
    c.fillStyle = light.lit;
    c.fillRect(x, y, w, Math.max(4, h * 0.16));
  });
}
export const STEEL = matter('#b9bde0', '#ffffff', '#666aa8', '#ffffff');
export const INKED = matter('#2f3274', '#8f97dc', '#171a4c', '#e6ecff');
export const BRASS = matter('#e0a63c', '#ffe9a0', '#8a5528', '#fffbe2');

// ── arms ──
/** The sleeve and the skin of a person of the cast, for arms that are drawn on their own */
export const armsOf = ({ look }) => memo(`arms of ${look.coat[0]} ${look.skin[0]}`, () => ({ skin: matter(look.skin[0], look.skin[1], look.skin[2]), sleeve: matter(look.coat[0], look.coat[1], look.coat[2]) }));
/**
 * One arm of a person who stands at x, y with height h, from the shoulder to a wrist in the picture. Draw it before the person for the far arm and after for the near one.
 * from = the shoulder in units of the body · bend, pose, turn, flip, inside as in sleeve() · thick = how heavy the sleeve is
 */
export function armTo(ctx, [x, y, h], person, wrist, { from = [-10, -752], flipped = false, thick = 1, lamp, dim = 0, ...options } = {}) {
  const size = h / 1000;
  const who = armsOf(person);
  const darker = (material) => between(material, matter(material.dark, material.ground, material.dark, material.ground), dim);
  return sleeve(ctx, [x + (flipped ? -1 : 1) * from[0] * size, y + from[1] * size], wrist, {
    who: dim ? { skin: darker(who.skin), sleeve: darker(who.sleeve) } : who, wide: [50 * size * thick, 31 * size * thick], size: 0.46 * size, lamp, long: [190 * size, 188 * size], ...options,
  });
}

// ── legs ──
const SHOE = even([[-36, -30], [-6, -44], [22, -34], [70, -12], [80, 6], [76, 16, 1], [-38, 16, 1], [-44, 0]], 60);
/** A bare foot from the side with the toe to the right, its ankle is the origin, 140 units long */
export const BARE = even([[-32, -52], [20, -52], [34, -24], [70, -8], [96, 4], [100, 14], [92, 18, 1], [40, 16], [10, 12], [-24, 18, 1], [-42, 6], [-36, -20]], 90, 0.5);
/**
 * A person with legs of their own, for running, pedalling and climbing: the coat, head and arms come from personS(), its legs are cut away.
 * [x, y, h] = where they would stand · feet = [far, near], each { at: [x, y] of the ankle in units of the body, turn, bare } · knee = −1 | 1, the way the knees bend · lift = how far the body is raised in units
 * Returns the middle of the near foot in the picture
 */
export function withLegs(ctx, [x, y, h], person, feet, { lamp, lift = 0, hip = [0, -478], knee = -1, ...options } = {}) {
  const size = h / 1000;
  const { look } = person;
  const near = lampFor(lamp, x, y - lift * size, size);
  const trousers = matter(look.legs[0], look.legs[1], look.legs[2]);
  const skin = matter(...look.skin);
  const spots = feet.map(({ at: [ax, ay] }) => [x + ax * size, y + (ay - lift) * size]);
  scaled(ctx, x, y - lift * size, size, (c) => feet.forEach(({ at, turn = 0, bare }, i) => {
    const pale = (material) => (i ? material : between(material, matter(material.dark, material.ground, material.dark), 0.5));
    const joint = elbow(hip, at, 238, 224, knee);
    part(c, put(bare ? BARE : SHOE, at, turn), pale(bare ? skin : matter(look.shoe, '#6d78c4', '#060820')), near, { edge: 0.08 });
    const end = bare ? along(joint, at, 0.8) : at;
    if (bare) part(c, capsule(along(joint, at, 0.6), at, 25, 21), pale(skin), near, { edge: 0.06 });
    part(c, limb(spline([hip, joint, end], 24), [70, 47, bare ? 38 : 32], 70), pale(trousers), near, { edge: 0.05, wrap: 0.36 });
    if (bare) part(c, put(plank(-9, -40, 18, 80, 8), end, Math.atan2(at[1] - joint[1], at[0] - joint[0])), pale(trousers), near, { edge: 0.1 });
  }));
  ctx.save();
  ctx.beginPath();
  ctx.rect(x - 3 * h, y - (lift + 330) * size - 3 * h, 6 * h, 3 * h);
  ctx.clip();
  personS(ctx, x, y - lift * size, h, { ...person, ...options });
  ctx.restore();
  return spots[1];
}

// ── toast ──
const SLICE = even([[-50, -30], [-45, -50], [-22, -57], [0, -52], [22, -57], [45, -50], [50, -30], [43, -14], [43, 44], [38, 49], [-38, 49], [-43, 44], [-43, -14]], 90, 0.6);
const CRUST = [matter('#b5723a', '#ffcf86', '#6e3a3c', '#fff0c4'), matter('#1c1836', '#6f639e', '#0b0a20', '#b9a9e0')];
const CRUMB = [matter('#f2c878', '#fff2bc', '#cf8d4c', '#fffbe4'), matter('#2f2748', '#6b5a86', '#14102c', '#9a86b4')];
/** The outline of a slice, w = its width in px */
export const sliceAt = (x, y, w, angle = 0) => put(SLICE, [x, y], angle, w / 100);
/** A slice of toast from the front. x, y = its middle, w = width in px, burnt 0..1 · flat = its height against its width when it lies or tumbles · butter 0..1 */
export function toast(ctx, x, y, w, { burnt = 0, angle = 0, lamp = [x - 500, y - 700], butter = 0, flat = 1, thick = 6, shadow = 0 } = {}) {
  const size = w / 100;
  const at = lampFor(lamp, x, y, size, angle);
  scaled(ctx, x, y, size, (c) => {
    c.scale(1, Math.max(0.02, Math.abs(flat)));
    if (shadow) form(c, put(SLICE, [-Math.sign(at[0] || 1) * 7, 9]), rgba('#2a2358', shadow));
    const crust = between(...CRUST, burnt);
    if (thick) part(c, put(SLICE, [thick * 0.7, thick * 0.5]), { ...crust, ground: crust.dark }, at, { edge: 0 });
    part(c, SLICE, crust, at, { edge: 0.03 });
    part(c, put(SLICE, [0, 0.4], 0, 0.88), between(...CRUMB, burnt), at, { edge: 0.02, wrap: 0.5, dark: 0.5 });
    const random = prng(31);
    for (let i = 0; i < 13; i++) form(c, oval([(random() - 0.5) * 66, (random() - 0.5) * 74], 1 + 1.7 * random(), undefined, 0, 10), burnt > 0.5 ? rgba('#0b0a20', 0.8) : rgba('#c98a48', 0.7 * (1 - burnt)));
    if (butter > 0) part(c, even([[-17 * butter, -14], [13 * butter, -18], [22 * butter, 0], [10 * butter, 16], [-14 * butter, 13], [-22 * butter, 2]], 40), matter('#ffe68c', '#fffbe0', '#e0a840', '#ffffff'), at, { edge: 0.12 });
  }, angle);
}
/** The same as a kept picture for heaps of them: tone 0 golden | 1 burnt | 2 charcoal with an ember */
export const toastPicture = (tone, px = 220) => art(`toast ${tone} ${px}`, px * 1.2, px * 1.24, (c) => {
  toast(c, px * 0.58, px * 0.62, px, { burnt: tone ? 1 : 0, lamp: [-px, -2 * px] });
  if (tone === 2) form(c, oval([px * 0.72, px * 0.8], px * 0.05), '#ff9a4a', orb(px * 0.72, px * 0.8, px * 0.06, '#ffe2a0', 0.9));
}, 1);

// ── the toaster ──
/** Its body in units of 100 = its width, y up from its foot */
export const TOASTER = even([[-50, -3, 1], [-53, -20], [-51, -42], [-41, -51], [41, -51], [51, -42], [53, -20], [50, -3, 1]], 120, 0.5);
export const ENAMEL = { cream: matter('#efe3d6', '#fffdf4', '#a493c8', '#ffffff'), night: matter('#5f69ae', '#c3ccf6', '#2c3272', '#ffffff') };
/**
 * A toaster from the front. x, y = middle of its foot, w = its width in px, about half as high. lever 0..1 = pressed down · bread(ctx) = what looks out of the slots, in units of 100 = w · hot 0..1 = the wires glow · face(ctx) = what stands on its front
 */
export function toaster(ctx, x, y, w, { lever = 0, bread = null, hot = 0, face = null, lamp = [x + 800, y - 900], light = ENAMEL.cream, lean = 0 } = {}) {
  const size = w / 100;
  const at = lampFor(lamp, x, y, size, lean);
  scaled(ctx, x, y, size, (c) => {
    if (hot > 0) halo(c, 0, -52, 46, P.amber, 0.75 * hot, { flat: 0.5 });
    form(c, plank(-38, -54.4, 76, 6, 2), '#2c2358', hot > 0 && sh(0, -48, 0, -56, '#ff9d4a', hot));
    bread?.(c);
    for (const side of [-1, 1]) part(c, plank(side * 38 - 6, -4, 12, 4, 1), INKED, at);
    part(c, TOASTER, light, at, { edge: 0.03, wrap: 0.42, dark: 0.45 });
    form(c, TOASTER, null, sh(0, -2, 0, -13, light.dark, 0.55));
    form(c, plank(-44, -50.4, 88, 1.1, 0.5), light.dark);
    form(c, plank(54.4 - 3.6, -41, 1.7, 30, 0.8), '#2c2358');
    const down = mix(-39, -15, lever);
    part(c, plank(51.5, down - 1.1, 12, 2.4, 1.1), STEEL, at);
    part(c, plank(57, down - 2.7, 8, 5.6, 2.2), INKED, at, { edge: 0.14 });
    face?.(c, at);
  }, lean);
}
/** Where the lever of toaster() is, for whoever hangs on it */
export const leverAt = (x, y, w, lever) => [x + w * 0.61, y + (w / 100) * mix(-39, -15, lever)];
/** Letters pressed into metal: a dark edge towards the lamp, a lit one away from it. toLamp = 1 | −1, the lamp stands on the right or left */
export function embossed(ctx, text, x, y, size, { ground = '#c9bbdf', dark = '#7d6fb4', lit = '#ffffff', toLamp = 1, align = 'center', deep = 0.028, a = 1 } = {}) {
  type(ctx, text, x - toLamp * size * deep, y + size * deep, { size, color: lit, align, a });
  type(ctx, text, x + toLamp * size * deep, y - size * deep, { size, color: dark, align, a });
  type(ctx, text, x, y, { size, color: ground, align, a });
}

// ── the sock ──
export const WOOL = matter('#6d86d8', '#dfe8ff', '#2f3f94', '#ffffff');
export const LINING = matter('#eab23e', '#fff0a8', '#9a5c2c', '#fffbe2');
/** Lying on its side, toe to the left, in units of 100 = its length. Its cuff ends at x = 46 */
const SOCK = even([[46, -17, 1], [46, 17, 1], [16, 17], [-6, 19], [-30, 22], [-48, 12], [-52, -4], [-42, -18], [-20, -20], [10, -17]], 120, 0.55);
/**
 * A sock from the side or from above. x, y = its middle, w = its length in px · inside 0..1 = how much of it is turned: the golden lining rolls from the cuff to the toe · plain = no stripes
 * Returns the edge where it is being turned in px
 */
export function sock(ctx, x, y, w, { inside = 0, angle = 0, flip = false, lamp = [x - 400, y - 700], shadow = 0.35, squash = 0 } = {}) {
  const size = w / 100;
  const at = lampFor(lamp, x, y, size, angle, flip);
  const edge = mix(46, -53, inside);
  scaled(ctx, x, y, size, (c) => {
    c.scale(1 - 0.16 * squash, 1 + 0.22 * squash);
    if (shadow) shade(c, put(SOCK, [-5 * clamp((at[0] || 1) / 60, -1, 1), 7]), shadow, '#1c1a48');
    if (inside < 0.995) {
      part(c, SOCK, WOOL, at, { edge: 0.04, wrap: 0.4 });
      form(c, SOCK, null, (q) => {
        for (const stripe of [30, 18, 6]) form(q, plank(stripe - 2.4, -30, 4.8, 60), '#f3efe2', sh(0, 24, 0, -4, '#a49fc4', 0.8));
        form(q, oval([-46, -2], 15, 24, 0.2), '#f3efe2', sh(-50, 22, -44, -4, '#a49fc4', 0.8));
        for (let k = 0; k < 7; k++) form(q, plank(37 + k * 1.6, -30, 0.7, 60), WOOL.dark);
      });
    }
    if (inside > 0.005) {
      c.save();
      c.beginPath();
      c.rect(edge, -60, 200, 120);
      c.clip();
      const thick = put(SOCK, [0, 0], 0, 1 + 0.09 * clamp(inside * 7)); // turned back it is thicker, but not from the first moment on
      part(c, thick, LINING, at, { edge: 0.04, wrap: 0.4 });
      form(c, thick, null, (q) => { // the seams that only show inside out
        for (let k = 0; k < 14; k++) form(q, plank(-50 + k * 7.5, 12, 3.4, 1.6, 0.8), LINING.dark);
        for (const stripe of [30, 18, 6]) form(q, plank(stripe - 0.8, -30, 1.6, 60), rgba('#9a5c2c', 0.45));
      });
      c.restore();
      const rolled = 0.04 + 0.96 * s2(clamp(inside * 11)); // the cuff is folded over bit by bit before it travels
      if (inside < 0.97) part(c, oval([edge, 0], 4.6 * rolled, (22 - 3 * clamp((inside - 0.8) * 5)) * rolled ** 0.6), LINING, at, { edge: 0.2 }); // the roll that travels
    }
  }, angle, flip);
  return [x + (flip ? -1 : 1) * edge * size * Math.cos(angle), y + edge * size * Math.sin(angle)];
}

// ── the iron foot ──
export const CASTING = { day: matter('#4a5190', '#b7bff0', '#1f2356', '#f4f6ff'), dim: matter('#343a78', '#8d97d8', '#14184a', '#e6ecff') };
/** The iron foot in units of 106 = its length */
export const FOOT = even([[-46, 0, 1], [-49, -22], [-44, -52], [-26, -66], [-2, -62], [14, -44], [44, -31], [57, -16], [57, 0, 1]], 130, 0.5);
/** The foot of a heavy robot, cast in iron, from the side with the toe to the right. x, y = under its heel side, w = length in px (106 units) · leg = how far the shin is drawn upwards in units · face(ctx) = what is cast into its side */
export function ironFoot(ctx, x, y, w, { angle = 0, leg = 160, lamp = [x - 900, y - 900], light = CASTING.day, face = null, flip = false } = {}) {
  const size = w / 106;
  const at = lampFor(lamp, x, y, size, angle, flip);
  scaled(ctx, x, y, size, (c) => {
    if (leg) {
      part(c, capsule([-20, -62], [-14, -62 - leg], 17, 24), light, at, { edge: 0.06 });
      part(c, capsule([-34, -70], [-38, -62 - leg], 5, 5), STEEL, at);
      part(c, plank(-42, -84, 46, 11, 3), { ...light, ground: light.dark }, at, { edge: 0.06 });
    }
    part(c, FOOT, light, at, { edge: 0.04, wrap: 0.4 });
    part(c, plank(-49, -7, 107, 8, 2), { ...light, ground: light.dark, lit: light.ground }, at, { edge: 0.05 });
    part(c, oval([-20, -50], 14), light, at, { edge: 0.08 });
    part(c, oval([-20, -50], 8), { ...light, ground: light.dark }, at, { edge: 0.1 });
    for (const bolt of [[-39, -16], [48, -16]]) part(c, oval(bolt, 2.8), STEEL, at, { edge: 0.2 });
    face?.(c, at);
  }, angle, flip);
}

// ── the egg of the bet ──
const EGG = even([[0, -58], [25, -40], [38, -6], [33, 24], [15, 40], [0, 43], [-15, 40], [-33, 24], [-38, -6], [-25, -40]], 110);
/** The egg with the date on it: AFTER 2036. x, y = its middle, w = its width in px (76 units) */
export function dateEgg(ctx, x, y, w, { angle = 0, lamp = [x - 500, y - 700], written = 1, light = CHINA } = {}) {
  const size = w / 76;
  const at = lampFor(lamp, x, y, size, angle);
  scaled(ctx, x, y, size, (c) => {
    part(c, EGG, light, at, { edge: 0.05, wrap: 0.38 });
    if (written > 0) {
      type(c, 'AFTER', 0, -7, { size: 14, align: 'center', color: '#2b2f74', a: written, sp: 0.4 });
      type(c, '2036', 0, 17, { size: 25, align: 'center', color: '#2b2f74', a: written });
    }
  }, angle);
}

// ── ways into the next picture ──
const [page, pageCtx] = canvas();
/** Paints a finished picture on a page of its own, so that it can be bent. Only until the next call */
export function pageOf(draw) {
  pageCtx.reset();
  draw(pageCtx);
  return page;
}
/**
 * A picture laid into a quad with level upper and lower edge: top and bottom = [y, left, right]. rows = strips, so that things far away get lower, as on a floor.
 */
export function layFlat(ctx, picture, top, bottom, { rows = 90, deep = 1 } = {}) {
  for (let i = 0; i < rows; i++) {
    const [a, b] = [i / rows, (i + 1) / rows];
    const bent = (share) => share / (share + (1 - share) * deep);
    const [ya, yb] = [mix(top[0], bottom[0], bent(a) ** 1), mix(top[0], bottom[0], bent(b) ** 1)];
    const middle = bent((a + b) / 2);
    const [left, right] = [mix(top[1], bottom[1], middle), mix(top[2], bottom[2], middle)];
    if (yb - ya < 0.05) continue;
    ctx.drawImage(picture, 0, a * H, W, H / rows, left, ya, right - left, yb - ya + 0.7);
  }
}
/** Two outlines with a material each, one on its way into the other. The carrier of a transition */
export function becoming(ctx, from, to, share, lights, lamp, options = {}) {
  part(ctx, morph(from, to, share), between(...lights, share), lamp, options);
}
/** Seen for the middle of a way, gone at both ends where the thing itself stands */
export const inBetween = (v, ends = 0.1) => clamp(v / ends) * clamp((1 - v) / ends);

/** Two lines of small type with an amber bar: who that is. x, y = first baseline. shown 0..1 */
export function nameTag(ctx, x, y, name, lines, shown, { size = 76, color = '#1b1f55', bar = '#96520f', align = 'left' } = {}) {
  if (shown <= 0) return;
  const rise = (1 - shown) * 16;
  const left = align === 'right' ? x - Math.max(widthOf(ctx, name, { size }), ...lines.map((line) => widthOf(ctx, line, { size: 27, font: 'sans', weight: 600, sp: 0.6 }))) : x;
  form(ctx, plank(left - 28, y - size * 0.74, 6, (size * 0.74 + 20 + lines.length * 38) * shown), bar);
  type(ctx, name, left, y + rise, { size, color, a: shown });
  lines.forEach((line, i) => type(ctx, line, left, y + 44 + i * 38 + rise, { size: 27, font: 'sans', weight: 600, sp: 0.6, color, a: shown }));
}
/** A puff of steam or dust that opens and is gone. age in seconds, long = how long it lasts */
export function puffs(ctx, x, y, r, age, { long = 0.9, count = 6, colour = '#ffffff', a = 0.7, up = 1, seed = 1, wide = 1 } = {}) {
  if (age <= 0 || age >= long) return;
  const random = prng(700 + seed);
  const u = age / long;
  for (let i = 0; i < count; i++) {
    const way = -Math.PI * (0.08 + (0.84 * (i + random() * 0.6)) / count);
    const go = r * (0.35 + 1.1 * (1 - (1 - u) ** 2)) * (0.7 + 0.5 * random());
    orb(x + Math.cos(way) * go * wide, y + Math.sin(way) * go * up, r * (0.3 + 0.5 * u) * (0.7 + 0.5 * random()), colour, a * clamp(age * 14) * (1 - u) ** 1.3, 1)(ctx);
  }
}