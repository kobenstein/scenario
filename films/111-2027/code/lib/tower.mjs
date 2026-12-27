// The tower from which somebody has to say “Cleared to land”. A round concrete stem, on top a wide ring of dark glass, and on the glass the three words we wait for.
import { art, clamp, form, halo, limb, mix, P, personF, rgba, sh, trace, type, widthOf, withUnit } from '../../../../bausatz/index.mjs';
import { outline, together } from './eye.mjs';
import { CAST } from './people.mjs';

const TURN = 2 * Math.PI;
// [height, radius] in metres, from the ground to the top
const STEM = [[0, 7.6], [5, 6.2], [14, 5.1], [26, 4.6], [34, 5], [39, 7.8], [42.8, 14.4], [44, 20.6]];
const GLASS = [[44, 20.2], [55.4, 25.4]];
const ROOF = [[55.4, 27], [56.7, 27.4], [58.2, 26], [60, 17], [61.2, 7], [61.8, 2.6], [64.4, 2]];
/** Height of its glass, for cameras that look at it */
export const CAB = 50;

/** Which side of the tower the camera sees: the angle towards it, and how far around we can look */
function sideOf(see, [x, z]) {
  const [dx, dz] = [see.at[0] - x, see.at[2] - z];
  return { towards: Math.atan2(dz, dx), half: Math.acos(clamp(23 / Math.max(24, Math.hypot(dx, dz)))) };
}

/**
 * The tower. at = [x, z] on the ground
 * words = [{ text, stroke 0..1, there 0..1 }]: first a glowing stroke stands in its place, then the word itself · size = height of the type in metres
 * people = who stands behind the glass · lit 0..1 = light in the cabin · light = [colour of the side that looks at the sky's light, 1 = it comes from the right | −1 = from the left]
 */
export function tower(ctx, see, t, { at = [0, 0], words = [], size = 3.4, people = 3, lit = 1, light = ['#e79a86', 1] } = {}) {
  const [x, z] = at;
  const foot = see([x, 0, z]);
  const top = see([x, 60, z]);
  if (Math.min(foot[3], top[3]) < 10) return; // we fly over it or stand in front of its door
  const { towards, half } = sideOf(see, at);
  const ring = ([height, radius]) => Array.from({ length: 30 }, (_, i) => see([x + radius * Math.cos((i / 30) * TURN), height, z + radius * Math.sin((i / 30) * TURN)]));
  const body = (profile) => {
    const rings = profile.map(ring);
    return together(rings.slice(1).map((one, i) => outline([...rings[i], ...one])));
  };
  const k = top[2];
  const across = (share) => mix(foot[0], top[0], 0.5) + share * 6 * k;
  const [warm, side] = light;
  // the stem
  form(ctx, body(STEM), '#4a4fae',
    sh(across(-side), 0, across(0.1 * side), 0, '#1b2068', 0.95),
    sh(across(1.05 * side), 0, across(0.2 * side), 0, warm, 0.85),
    sh(foot[0], foot[1], mix(foot[0], top[0], 0.35), mix(foot[1], top[1], 0.35), '#1b2068', 0.6));
  const under = see([x, 44, z]);
  form(ctx, body(STEM.slice(4)), null, sh(under[0], under[1], under[0], under[1] + 9 * k, '#12164e', 0.75)); // shadow under the cabin
  for (const height of [9, 17, 25, 33]) { // small round windows of the staircase
    const [wx, wy, wk] = see([x + 4.6 * Math.cos(towards + 0.35), height, z + 4.6 * Math.sin(towards + 0.35)]);
    if (wk > 2) form(ctx, (c) => c.arc(wx, wy, 0.62 * wk, 0, 7), P.g2);
  }

  const fromAbove = see.at[1] > ROOF[1][0];
  const roof = () => {
    form(ctx, body(ROOF), '#5c62c4',
      sh(across(-3.2 * side), 0, across(0.2 * side), 0, '#232a80', 0.9),
      sh(across(3.9 * side), 0, across(0.6 * side), 0, warm, 0.9));
    form(ctx, (c) => trace(c, outline(ring(ROOF[0]).concat(ring(ROOF[1])))), fromAbove ? '#c7cbfa' : '#8f95ea', sh(across(-3 * side), 0, across(1.2 * side), 0, fromAbove ? '#5a61c6' : '#2c3390', 0.9));
    if (!fromAbove) form(ctx, (c) => trace(c, outline(ring([55.4, 26.2]))), '#2c3390', sh(across(3.4 * side), 0, across(0.4 * side), 0, warm, 0.5));
  };
  if (!fromAbove) roof(); // from below the glass stands in front of it

  // the glass ring. share = height on the glass, turn = angle to the right of its middle
  const onGlass = (turn, share, out = 0) => {
    const angle = towards + turn;
    const radius = mix(GLASS[0][1], GLASS[1][1], share) + out;
    return see([x + radius * Math.cos(angle), mix(GLASS[0][0], GLASS[1][0], share), z + radius * Math.sin(angle)]);
  };
  const band = (low, high, from = -half, to = half, count = 36) => [
    ...Array.from({ length: count + 1 }, (_, i) => onGlass(mix(from, to, i / count), high)),
    ...Array.from({ length: count + 1 }, (_, i) => onGlass(mix(to, from, i / count), low)),
  ];
  const [sill, lintel] = [onGlass(0, 0), onGlass(0, 1)];
  const inside = (c) => {
    if (k < 5) return;
    // whoever works up there: small, dark, in front of the light of their desks
    for (let i = 0; i < people; i++) {
      const [px, , pk] = onGlass([-0.52, 0.12, 0.66, -0.1][i], 0);
      const [, floor] = onGlass([-0.52, 0.12, 0.66, -0.1][i], 0.01);
      const picture = art(`controller ${i}`, 300, 420, (q) => personF(q, 150, 420, 400, { t: i * 3, look: CAST.dark, turn: [0.6, -0.5, -0.8, 0.2][i], nod: 0.25, hair: ['short', 'bun', 'curl', 'bob'][i], arms: 'down', l: 0.4, r: 0.4 }), 1);
      c.drawImage(picture, px - 1.65 * pk, floor - 4.2 * pk, 3.3 * pk, 4.62 * pk);
    }
  };
  form(ctx, (c) => trace(c, band(0, 1)), '#1c2170',
    sh(sill[0], sill[1], mix(sill[0], lintel[0], 0.75), mix(sill[1], lintel[1], 0.75), '#7a5fc4', 0.85 * lit),
    sh(sill[0], sill[1] + 1, mix(sill[0], lintel[0], 0.4), mix(sill[1], lintel[1], 0.4), P.amber, 0.6 * lit),
    inside);
  if (k > 3) for (let i = -4; i <= 4; i++) { // the panes
    const turn = (i / 4.6) * half;
    const [low, high] = [onGlass(turn, 0), onGlass(turn, 1)];
    form(ctx, limb([low, high].map(([px, py]) => [px, py]), [0.13 * k, 0.17 * k], 4), rgba('#a9aef0', 0.5));
  }
  writing(ctx, see, onGlass, words, size, k);

  form(ctx, (c) => trace(c, band(-0.07, 0.015)), '#8f95ea', sh(across(3 * side), 0, across(-1 * side), 0, warm, 0.8));
  if (fromAbove) roof();
  // mast and lamp
  const [mast, tip] = [see([x, 63, z]), see([x, 74, z])];
  form(ctx, limb([mast, tip].map(([px, py]) => [px, py]), [0.5 * k, 0.14 * k], 6), '#8f95ea');
  const beat = clamp(Math.sin(t * 3.1) * 2.2 - 0.7);
  halo(ctx, tip[0], tip[1], Math.max(14, 7 * k), P.amber, 0.35 + 0.65 * beat);
  form(ctx, (c) => c.arc(tip[0], tip[1], Math.max(2, 0.55 * k), 0, 7), P.g0);
}

/** The words on the glass, every letter follows its curve */
function writing(ctx, see, onGlass, words, size, k) {
  if (!words.length || k < 2) return;
  const font = { size: 100, font: 'sans', weight: 800, sp: 0.03 };
  const metres = (text) => (widthOf(ctx, text, font) / 100) * size;
  const gap = 0.42 * size;
  const wide = words.map(({ text }) => metres(text));
  const radius = mix(GLASS[0][1], GLASS[1][1], 0.62);
  const all = wide.reduce((sum, one) => sum + one, 0) + gap * (words.length - 1);
  let place = -all / 2;
  words.forEach(({ text, stroke = 0, there = 0 }, n) => {
    const [from, to] = [place / radius, (place + wide[n]) / radius];
    const middle = onGlass((from + to) / 2, 0.62);
    const shine = Math.max(stroke, there);
    if (shine > 0) halo(ctx, middle[0], middle[1], (0.5 * wide[n] + size) * k, P.g2, 0.55 * shine, { flat: 0.6 });
    if (stroke > 0) { // the empty line where the word belongs
      const share = clamp(stroke);
      const edge = (height) => Array.from({ length: 13 }, (_, i) => onGlass(mix(from, mix(from, to, share), i / 12), height));
      form(ctx, (c) => trace(c, [...edge(0.5), ...edge(0.44).reverse()]), P.g1);
    }
    if (there > 0) {
      let x = place;
      for (const letter of text) {
        const own = metres(letter);
        const turn = (x + own / 2) / radius;
        const [cx, cy] = onGlass(turn, 0.5);
        const [rx, ry] = onGlass(turn + 0.02, 0.5);
        const [ux, uy] = onGlass(turn, 0.7);
        const height = 0.2 * Math.hypot(GLASS[1][0] - GLASS[0][0], GLASS[1][1] - GLASS[0][1]);
        const axes = [(rx - cx) / (0.02 * radius), (ry - cy) / (0.02 * radius), (cx - ux) / height, (cy - uy) / height];
        withUnit(Math.hypot(axes[0], axes[1]) * (size / 100), () => {
          ctx.save();
          ctx.transform(...axes, cx, cy);
          ctx.scale(size / 100, size / 100);
          type(ctx, letter, 0, 0, { ...font, align: 'center', color: P.g0, a: clamp(there) });
          ctx.restore();
        });
        x += own;
      }
    }
    place += wide[n] + gap;
  });
}
