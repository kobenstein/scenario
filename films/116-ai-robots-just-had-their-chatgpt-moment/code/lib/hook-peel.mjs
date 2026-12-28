// One unbroken take: an apple is peeled in one single band, and the band carries the timecode of the film.
import { clamp, even, form, mix, rgba, spline, type } from '../../../../bausatz/index.mjs';
import { GOLD } from './kitchen.mjs';
import { handS, SHELL } from './hands.mjs';
import { capsule, matter, oval, part, plank, put } from './matter.mjs';

export const APPLE_SKIN = matter('#5f9f62', '#f0f4a6', '#1d4658', '#fffbd8');
const FLESH = matter('#f1e2bd', '#fffbe6', '#b98fa0', '#ffffff');
const INSIDE = matter('#e3d2b4', '#fff6dc', '#8f789e', '#ffffff');
const STEEL = matter('#aeb8e6', '#ffffff', '#4a5296', '#ffffff');
/** Outline of an apple round 0, 0 */
export const appleShape = (r) => even([[0, -0.86], [0.3, -0.98], [0.72, -0.86], [0.99, -0.34], [0.95, 0.2], [0.66, 0.74], [0.3, 0.96], [0, 0.9], [-0.3, 0.96], [-0.66, 0.74], [-0.95, 0.2], [-0.99, -0.34], [-0.72, -0.86], [-0.3, -0.98]].map(([x, y]) => [x * r, y * r]), 120);
const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

/** Where the band leaves the apple and how it hangs: at = there, axis = x of the middle of its coils, wide = their radius, pitch = px from one turn to the next, turn(a) = the middle of the band after a radians */
export function bandOf({ x, y, r, share }) {
  const cut = y + r * mix(-0.7, 0.62, share);
  const half = r * Math.sqrt(Math.max(0.05, 1 - ((cut - y) / r) ** 2));
  const at = [x + half * 0.8, cut + half * 0.26 * 0.6];
  const wide = 0.52 * r;
  const pitch = 0.62 * r;
  const axis = at[0] + wide;
  return { cut, half, at, axis, wide, pitch, turn: (a) => [axis - wide * Math.cos(a), at[1] + 0.17 * r + (pitch * a) / (2 * Math.PI) + wide * 0.27 * Math.sin(a)] };
}
/**
 * An apple that a robot peels in one band. x, y = its middle, r = its radius · share 0..1 = how much of it is peeled · code = seconds of the timecode that leaves the knife right now, marks = false leaves the numbers out
 * turns = how many coils the band has by now, may be a fraction · fruit = false: only the two hands that wait for it · who = SHELL.* · hands = false: only apple and band · sway = the band swings (radians)
 * Returns bandOf(), so that a transition can go on with the band.
 */
export function applePeel(ctx, x, y, r, { share = 0.4, code = 0, marks = true, turns = 5, who = SHELL.flame, lamp = [x - 600, y - 700], hands = true, sway = 0, fruit: there = true } = {}) {
  const band = bandOf({ x, y, r, share });
  const { cut, half, at } = band;
  const stalk = (c) => {
    form(c, oval([x, y - r * 0.84], r * 0.2, r * 0.055), rgba('#8a5a5c', 0.7));
    part(c, put(spline([[-0.02, 0], [0.02, -0.2], [0.1, -0.34], [0.15, -0.32], [0.08, -0.18], [0.05, 0]], 16), [x, y - r * 0.84], 0, r), matter('#6a4a4a', '#e8b080', '#2a1c40'), lamp);
  };
  const fruit = (c) => {
    const whole = appleShape(r).map(([px, py]) => [px + x, py + y]);
    part(c, whole, APPLE_SKIN, lamp, { edge: 0.05, wrap: 0.4 });
    c.save();
    c.beginPath();
    whole.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
    c.clip();
    if (share < 0.02) { c.restore(); stalk(c); return; }
    const arc = Array.from({ length: 31 }, (_, i) => { const a = Math.PI * (1 - i / 30); return [x + half * 1.04 * Math.cos(a), cut + half * 0.26 * Math.sin(a)]; });
    const peeled = [[x - r * 1.1, cut], [x - r * 1.1, y - r * 1.2], [x + r * 1.1, y - r * 1.2], [x + r * 1.1, cut], ...arc.reverse()];
    form(c, peeled.map(([px, py]) => [px, py + 5]), APPLE_SKIN.lit); // the thin edge of the skin
    c.beginPath();
    peeled.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
    c.clip();
    part(c, whole, FLESH, lamp, { edge: 0.05, wrap: 0.4 });
    for (let k = 1; k < 7; k++) { // the marks of the knife run round it
      const level = cut - k * 0.2 * r;
      const wide = r * Math.sqrt(Math.max(0, 1 - ((level - y) / r) ** 2));
      form(c, (q) => { q.ellipse(x, level, wide, wide * 0.26, 0, 0.1, Math.PI - 0.1); q.ellipse(x, level - 3, wide, wide * 0.26, 0, Math.PI - 0.1, 0.1, true); }, rgba('#b98fa0', 0.5));
    }
    c.restore();
    stalk(c);
  };
  if (!there) turns = 0;
  if (!hands) fruit(ctx);
  else {
    const [size, hx, hy, angle] = [r / 150, x - r * 1.72, y + r * 0.34, -0.12];
    handS(ctx, hx, hy, size, {
      who, pose: { f: [0.1, 0.5, 0.46], fan: 0.1, th: [0.28, -0.5] }, angle, lamp, arm: 700, armR: [33, 62],
      inside: !there ? null : (c) => { c.save(); c.rotate(-angle); c.scale(1 / size, 1 / size); c.translate(-hx, -hy); fruit(c); c.restore(); },
    });
  }
  if (turns > 0) ribbon(ctx, band, { r, code, marks, turns, lamp, sway });
  if (hands) knife(ctx, at, r, who, lamp);
  return band;
}
const high = 0.31; // height of the band in radii of the apple
function ribbon(ctx, band, { r, code, marks, turns, lamp, sway }) {
  const { turn, at, axis } = band;
  const hang = ([x, y]) => [x + (y - at[1]) * sway, y];
  const piece = (from, to, light, look) => {
    const steps = Array.from({ length: 15 }, (_, i) => mix(from, to, i / 14));
    const tall = (a) => (high * r / 2) * clamp(0.25 + a * 1.4);
    part(ctx, [...steps.map((a) => { const [x, y] = hang(turn(a)); return [x, y - tall(a)]; }), ...steps.reverse().map((a) => { const [x, y] = hang(turn(a)); return [x, y + tall(a)]; })], light, lamp, look);
  };
  const end = turns * 2 * Math.PI;
  for (let i = 0; i + 0.5 < turns; i++) piece((2 * i + 1) * Math.PI - 0.04, Math.min(end, (2 * i + 2) * Math.PI + 0.04), INSIDE, { s: 0.55, dark: 0.75, edge: 0.03 });
  for (let i = 0; i < turns; i++) piece(2 * i * Math.PI, Math.min(end, (2 * i + 1) * Math.PI), APPLE_SKIN, { wrap: 0.5, edge: 0.05 });
  if (!marks) return;
  const speed = 1.9; // radians of the band per second
  for (let n = Math.floor(code * 2); n > code * 2 - (turns * 2 * Math.PI) / speed * 2; n--) {
    const a = (code - n / 2) * speed + 0.3;
    const facing = Math.sin(a);
    if (facing < 0.1 || a < 0.25 || a > end - 0.3) continue;
    const [x, y] = hang(turn(a));
    const slope = (0.27 * 0.52 * r * Math.cos(a) + band.pitch / (2 * Math.PI)) / (0.52 * r);
    ctx.save();
    ctx.translate(x, y);
    ctx.transform(facing, slope * 0.9, 0, 1, 0, 0);
    if (n % 2) form(ctx, plank(-1.6, high * r * -0.42, 3.2, high * r * 0.3), rgba('#10264a', 0.75));
    else if (y < 860) type(ctx, clock(n / 2), 0, r * 0.075, { size: r * 0.2, font: 'sans', weight: 700, color: '#10264a', align: 'center' });
    ctx.restore();
  }
}
function knife(ctx, [x, y], r, who, lamp) {
  const angle = -0.3;
  const far = (d, side = 0) => [x + Math.cos(angle) * d * r - Math.sin(angle) * side * r, y + Math.sin(angle) * d * r + Math.cos(angle) * side * r];
  const blade = [far(-0.34, -0.02), far(0.1, 0.07), far(0.9, 0.08), far(0.9, -0.09), far(0.2, -0.07)];
  const size = r / 160;
  const wrist = [far(2.05, 0.1)[0], far(2.05, 0.1)[1]];
  handS(ctx, ...wrist, size, {
    who, pose: { f: [0.75, 1.2, 0.8], fan: 0.05, th: [0.42, 0.1] }, angle: 0.02 + angle * 0.6, flip: true, lamp, arm: 700, armR: [33, 62],
    inside: (c) => {
      const back = (points) => points.map(([px, py]) => { // the picture seen from the hand, which is mirrored
        const [dx, dy] = [px - wrist[0], py - wrist[1]];
        const turn = -(0.02 + angle * 0.6);
        const [ux, uy] = [dx * Math.cos(turn) - dy * Math.sin(turn), dx * Math.sin(turn) + dy * Math.cos(turn)];
        return [-ux / size, uy / size];
      });
      const at = back([lamp])[0];
      part(c, back(even(blade, 40)), STEEL, at, { edge: 0.12, wrap: 0.5 });
      part(c, back(capsule(far(0.9), far(1.85), 0.1 * r, 0.12 * r)), matter('#5a3a6a', '#ffcf94', '#221a48', '#ffe9bd'), at, { edge: 0.12 });
      part(c, back(plank(far(0.9)[0] - 4, far(0.9)[1] - 0.12 * r, 14, 0.24 * r, 3)), GOLD, at);
    },
  });
}
