// Place 19, rows 2.10 and 2.11: one molecule twice, the second one mirrored, like your two hands. Lying in the hand, one of them lets things grow, the other lets them wither.
import {
  blob, form, halo, kf, limb, lin, mix, mixHex, osc, ring, rgba, s2, scaled, sh, spoken, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import { ALL, turnBy } from './s2a_parts.mjs';
import { MINT, outside, RYE, tasting } from './s2a_mouth.mjs';

const CREAM = ['#e6dcc0', '#fffdf0', '#7a6a72'];
const TEAL = ['#2f9c8c', '#c3f7e2', '#0b3f45'];
const blend = (a, b, u) => a.map((colour, i) => mixHex(colour, b[i], Math.round(u * 16) / 16));

/** A small ball, lit from above */
export function ball(ctx, x, y, r, [base, light, dark]) {
  if (r < 0.6) return;
  form(ctx, (c) => c.arc(x, y, r, 0, 7), base, sh(x + r * 0.3, y + r * 1.1, x - r * 0.1, y - r * 0.2, dark, 0.85), sh(x - r * 0.4, y - r * 1.1, x, y + r * 0.1, light, 0.9));
}

// ── the molecule: ten carbon atoms and one oxygen, the same in mint and in caraway ──
const ATOMS = [ // x, y, z in lengths of a bond, z towards us
  [0, 2.05, 0], [-0.1, 1, 0], [0.87, 0.5, 0.1], [0.87, -0.5, 0.1], [0, -1, -0.15], [-0.87, -0.5, 0.3], [-0.87, 0.5, -0.1], [1.78, 1.02, 0.1], [-1.75, -1.02, 0.5], [-1.76, -2.02, 0.75], [-2.62, -0.5, 0.4],
];
const BONDS = [[0, 1, 2], [1, 2], [2, 3, 2], [3, 4], [4, 5], [5, 6], [6, 1], [2, 7], [5, 8], [8, 9, 2], [8, 10]];
/** Which place of a hand each atom takes: tips, knuckles, palm */
const PLACE = ['middle', 'k middle', 'k ring', 'k little', 'palm', 'k index', 'k thumb', 'little', 'index', 'thumb', 'ring'];
const placesOf = (at) => PLACE.map((name) => (name === 'palm' ? at.palm : name.startsWith('k ') ? at.knuckles[name.slice(2)] : at[name]));

/** Atoms on the screen: [x, y, r, depth]. mirror 1 | −1 */
const atoms = (x, y, unit, mirror, angle) => ATOMS.map(([px, py, pz], i) => {
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const [qx, qz] = [px * cos + pz * sin, pz * cos - px * sin];
  const near = 1 + qz * 0.07;
  return [x + mirror * qx * unit * near, y - (py + 0.1) * unit * near, unit * (i ? 0.33 : 0.42) * near, qz];
});
function molecule(ctx, list, kind, bonds = 1) {
  if (bonds > 0.02) for (const [a, b, two = 1] of [...BONDS].sort((p, q) => list[p[0]][3] - list[q[0]][3])) {
    const [[ax, ay, ar], [bx, by]] = [list[a], list[b]];
    const long = Math.hypot(bx - ax, by - ay) || 1;
    const [nx, ny] = [(-(by - ay) / long) * ar, ((bx - ax) / long) * ar];
    const end = [mix(ax, bx, bonds), mix(ay, by, bonds)];
    for (const side of two > 1 ? [-0.34, 0.34] : [0]) form(ctx, limb([[ax + nx * side, ay + ny * side], [end[0] + nx * side, end[1] + ny * side]], [ar * (two > 1 ? 0.17 : 0.24), ar * (two > 1 ? 0.17 : 0.24)], 6), '#b9ab98', sh(0, Math.max(ay, by) + 20, 0, Math.min(ay, by) - 10, '#4a3f55', 0.5));
  }
  list.map((atom, i) => [...atom, i]).sort((a, b) => a[3] - b[3]).forEach(([x, y, r, , i]) => ball(ctx, x, y, r, i ? kind : blend(kind, TEAL, 1)));
}

// ── what grows out of the pill ──
export function pill(ctx, x, y, long, angle = 0, colours = ['#efe6cf', MINT.base]) {
  const r = long * 0.21;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const half = (from, to, colour) => form(ctx, (c) => {
    const [a, b] = [Math.min(from, to), Math.max(from, to)];
    c.roundRect(a, -r, b - a, 2 * r, from < 0 ? [r, 0, 0, r] : [0, r, r, 0]);
  }, colour, sh(0, -r * 1.3, 0, r * 0.2, '#ffffff', 0.75), sh(0, r * 1.4, 0, -r * 0.2, '#24324a', 0.6));
  half(-long / 2, 0, colours[0]);
  half(0.0001, long / 2, colours[1]);
  ctx.restore();
}
/** A flower from (x, y) upwards, h px tall. grow 0..1, sad 0..1 bends it down and takes its petals; side = to which side it leans */
function flower(ctx, t, x, y, h, grow, sad, side, late = 0) {
  if (grow <= 0) return null;
  const path = [[x, y]];
  let angle = -Math.PI / 2 + side * 0.1;
  const count = 26;
  for (let i = 0; i < count; i++) {
    const u = i / count;
    angle += side * ((0.1 * Math.cos(u * 6)) / 6 + (sad * 3.15 * u ** 1.6 * 1.9) / count) + (0.004 * Math.sin(t * 1.7 + u * 3 + late));
    path.push([path.at(-1)[0] + (Math.cos(angle) * h * grow) / count, path.at(-1)[1] + (Math.sin(angle) * h * grow) / count]);
  }
  const [stem, stemLit, stemDark] = blend(['#3f9d68', '#c6f3a8', '#0c4a43'], ['#6a5f74', '#a99cb0', '#2a2038'], sad);
  form(ctx, limb(path, [h * 0.017, h * 0.014, h * 0.011]), stem, sh(x - side * 30, 0, x + 6, 0, stemLit, 0.6));
  for (const [at, way] of [[0.32, 1], [0.5, -1], [0.68, 1]]) {
    const open = s2(lin(at, at + 0.3, grow));
    if (!open) continue;
    const [px, py] = path[Math.round(at * count)];
    const dir = -Math.PI / 2 + way * mix(0.95, 2.5, sad) + 0.05 * osc(t, 1, at * 9 + late);
    const r = h * 0.2 * open;
    const p = (along, across) => [px + Math.cos(dir) * along * r - Math.sin(dir) * across * r, py + Math.sin(dir) * along * r + Math.cos(dir) * across * r];
    form(ctx, (c) => blob(c, [p(0, 0), p(0.4, 0.24 * (1 - 0.5 * sad)), p(0.8, 0.14), p(1.05, 0), p(0.8, -0.14), p(0.4, -0.24 * (1 - 0.5 * sad))]), stem, sh(...p(0.5, -way * 0.34), ...p(0.5, way * 0.1), stemLit, 0.8), sh(...p(0, way * 0.3), ...p(0.4, 0), stemDark, 0.6));
  }
  const bloom = s2(lin(0.72, 1, grow));
  const [hx, hy] = path.at(-1);
  if (bloom > 0) {
    const r = h * 0.2 * bloom;
    const [petal, lit, dark] = blend(['#eafbe6', '#ffffff', '#5fb99a'], ['#8d8399', '#c9bccb', '#3d3350'], sad);
    for (let i = 0; i < 9; i++) {
      if (sad > 0.35 + 0.075 * i) continue; // those are on their way down
      const a = angle + (i / 9) * 2 * Math.PI + 0.2;
      const p = (along, across) => [hx + Math.cos(a) * along * r - Math.sin(a) * across * r, hy + (Math.sin(a) * along * r + Math.cos(a) * across * r) * 0.92];
      form(ctx, (c) => blob(c, [p(0.16, 0), p(0.6, 0.25), p(1, 0.16), p(1.06, 0), p(1, -0.16), p(0.6, -0.25)]), petal, sh(...p(1.1, 0), ...p(0.4, 0), lit, 0.8), sh(...p(0.1, 0), ...p(0.7, 0), dark, 0.75));
    }
    ball(ctx, hx, hy, r * 0.27, blend(['#f0a85c', '#ffe2b0', '#8f4718'], ['#5a4a58', '#8d7d8c', '#241a30'], sad));
  }
  return [hx, hy];
}

// ── the picture ──
const HANDS = { left: [570, 566], right: [1350, 566], size: 700 };
const when = (s) => ({
  same: s.w('the same molecule'), twice: s.w('twice'), only: s.w('only mirrored'), left: s.w('left'), right: s.w('right'),
  medicine: s.w('medicine'), heal: s.w('heal'), other: s.w('the other'), hurt: s.w('hurt'),
});
const colourFrom = { left: [MINT.base, MINT.lit, MINT.dark], right: [RYE.seed, '#ffdf9f', '#3a1f28'] };

/** The petals that come off, also seen on the way into the next picture: [x, y, turn, age] */
export function petals(t, s) {
  const { hurt } = when(s);
  return Array.from({ length: 9 }, (_, i) => {
    const age = t - (hurt - 0.1 + 0.11 * i);
    return [1560 + 24 * i - 60 * Math.sin(i) + 46 * Math.sin(age * 2.2 + i), 330 + 150 * Math.max(0, age) + 60 * Math.max(0, age) ** 2, age * 2 + i, age];
  });
}
export function petal(ctx, x, y, r, turn, colour = ['#8d8399', '#c9bccb', '#3d3350']) {
  const p = ([a, b]) => { const [qx, qy] = turnBy([a * r, b * r * (0.45 + 0.55 * Math.abs(Math.cos(turn * 1.3)))], turn); return [x + qx, y + qy]; };
  form(ctx, (c) => blob(c, [[-1, 0], [-0.2, 0.42], [0.8, 0.3], [1, 0], [0.8, -0.3], [-0.2, -0.42]].map(p)), colour[0], sh(x, y - r, x, y + r * 0.2, colour[1], 0.8), sh(x, y + r, x, y, colour[2], 0.6));
}

/** The sun has left the window: dark green, with a lamp's worth of light behind each half */
function evening(ctx, a) {
  form(ctx, ALL, rgba('#04222c', Math.round(a * 135) / 200));
  for (const [x] of [HANDS.left, HANDS.right]) halo(ctx, x, 470, 560, '#8fe0b4', 0.5 * a, { grain: 0.2 });
}
/** How far flower i has grown and withered */
const growth = (t, w, i) => {
  const starts = i ? w.other - 0.16 : w.heal - 0.66;
  return [xo(lin(starts, starts + 1.1, t)), i ? s2(lin(w.hurt - 0.34, w.hurt + 0.5, t)) : 0];
};
/** The palm of the open hand i at the end of 2.11 */
const openPalm = (t, i) => {
  const mirror = i ? -1 : 1;
  const [hx, hy] = HANDS[i ? 'right' : 'left'];
  return handAt(hx, hy + 190 + 7 * osc(t, 1, mirror), HANDS.size, { side: i ? 'right' : 'left', pose: POSE.bowl, pitch: -58, yaw: mirror * -4, roll: mirror * 6, elbow: [hx - mirror * 190, 1420], t }).palm;
};
/** The pill lies in that hand in front of its flower, dy = how far the hand has gone */
export function pillInHand(ctx, t, s, i, dy) {
  const mirror = i ? -1 : 1;
  const [px, py] = openPalm(t, i);
  pill(ctx, px - 4 * mirror, py - 58 + dy, 150, mirror * 0.14);
}
/** Flower i on its way from the hand to a vase at [x, y, h], share 1 = there */
export function flowers(ctx, t, s, i, [x, y, h], share = 1) {
  const mirror = i ? -1 : 1;
  if (share >= 1) {
    flower(ctx, t, x, y - h * 0.36, h, 1, i, -mirror, mirror);
    return;
  }
  const [px, py] = openPalm(t, i);
  flower(ctx, t, mix(px + 2 * mirror, x, share), mix(py - 66, y - h * 0.36, share), mix(420, h, share), ...growth(t, when(s), i), -mirror, mirror);
}
/** Rows 2.10 and 2.11. from = 0..1 how far the atoms have come out of the gum and the seeds, for the way in */
export function mirrored(ctx, t, s, { stage = true, come = 1, falling = true, plants = true } = {}) {
  const w = when(s);
  if (stage) {
    form(ctx, ALL, '#0b2b33');
    const near = mix(1, 1.07, s2(lin(s.a, w.hurt + 1, t)));
    scaled(ctx, 960 * (1 - near), 420 * (1 - near), near, outside);
    evening(ctx, 1);
  }
  const { size } = HANDS;
  const open = s2(lin(w.medicine - 0.3, w.medicine + 0.32, t)); // from upright to palms up
  const over = kf(t, [[w.right + 0.34, 0], [w.right + 0.72, 1, s2], [w.medicine - 0.28, 1], [w.medicine + 0.12, 0, s2]]);
  const pulse = 0.12 * ring(t - w.same, 2, 4) + 0.1 * ring(t - w.twice, 2, 4);
  const alike = s2(lin(w.same - 0.1, w.same + 0.3, t));
  const spin = 0.55 * Math.sin((t - w.only) * 1.15);

  for (const name of ['left', 'right']) {
    const mirror = name === 'left' ? 1 : -1;
    const becomes = lin(w[name] - 0.42, w[name] + 0.16, t);
    const [hx, hy] = HANDS[name];
    const x = hx + mirror * 342 * over;
    const y = hy + 12 * over + 7 * osc(t, 1, mirror);
    const options = {
      look: WHO.you.look, side: name, pose: mixPose(mixPose(POSE.spread, POSE.open, 0.4), POSE.bowl, open), yaw: mix(mirror * 3, mirror * -4, open), pitch: mix(0.6, -58, open), roll: mix(mirror * -5, mirror * 6, open), t,
      l: name === 'left' ? 0.3 : 0.9, r: name === 'left' ? 0.9 : 0.3, top: 0.5 * open, elbow: [x - mirror * mix(90, 190, open), 1420],
    };
    const place = [x, y + 190 * open];
    if (becomes < 1) {
      const list = atoms(hx + mirror * 30, 560, 122 * (1 + pulse), mirror, spin);
      const goal = becomes > 0 ? placesOf(handAt(...place, size, options)) : null;
      const now = list.map(([ax, ay, r, z], i) => {
        const u = s2(lin(0.02 * i, 0.55 + 0.02 * i, becomes));
        // on the way in they rise out of the gum on the left and out of the seeds on the right
        const own = s2(lin(0.035 * i, 0.6 + 0.035 * i, come));
        const start = name === 'left' ? [742 + 60 * Math.sin(i * 2.4), 770 + 26 * Math.cos(i * 1.9)] : [1180 + ((i * 137) % 520), 690 + ((i * 53) % 60)];
        const [bx, by] = [mix(start[0], ax, own), mix(start[1], ay, own) - 130 * Math.sin(Math.PI * own) * (0.4 + 0.1 * (i % 5))];
        return goal ? [mix(bx, goal[i][0], u), mix(by, goal[i][1], u), mix(r, 30, u), z] : [bx, by, r * mix(0.3 * s2(lin(0, 0.12, come)), 1, own), z];
      });
      if (becomes > 0.3) {
        const reach = 820 * s2(lin(0.3, 1, becomes)) ** 1.7; // in the end the last ring has passed the sleeve
        form(ctx, (c) => now.forEach(([ax, ay]) => { c.moveTo(ax + reach, ay); c.arc(ax, ay, reach, 0, 7); }), null, (c) => hand(c, ...place, size, options));
      }
      const melt = 1 - s2(lin(0.5, 0.95, becomes));
      const kind = blend(colourFrom[name], CREAM, alike);
      if (melt > 0) molecule(ctx, now.map(([ax, ay, r, z]) => [ax, ay, r * melt, z]), kind, Math.min(s2(lin(0.72, 1, come)), 1 - s2(lin(0, 0.3, becomes))));
    } else {
      hand(ctx, ...place, size, options);
      const drop = lin(w.medicine - 0.02, w.medicine + 0.34, t);
      if (drop > 0) {
        const [px, py] = handAt(...place, size, options).palm;
        const [ax, ay] = [px - mirror * 4, py - 58 - 700 * (1 - drop * drop) - 34 * Math.sin(Math.PI * lin(w.medicine + 0.34, w.medicine + 0.6, t))];
        halo(ctx, px, py - 26, 130, '#3a1f28', 0.55 * drop, { op: 'source-over', flat: 0.4, grain: 0.2 });
        if (plants) flower(ctx, t, ax + 6 * mirror, ay - 8, 420, ...growth(t, w, name === 'left' ? 0 : 1), -mirror, mirror);
        pill(ctx, ax, ay, 150, mirror * (0.14 + 2.4 * (1 - drop)));
      }
    }
  }
  if (falling) petals(t, s).forEach(([x, y, turn, age]) => { if (age > 0) petal(ctx, x, y, 44, turn); });

  const gone = -260 * s2(lin(w.left - 0.5, w.left - 0.1, t));
  if (gone > -250) {
    words(ctx, t, spoken(s.T, 'same molecule', 'molecule', w.same - 0.02), 140, 168 + gone, { size: 104, color: '#fff6dc' });
    words(ctx, t, spoken(s.T, 'only mirrored', 'mirrored', w.only - 0.05, { 'mirrored,': 'MIRRORED' }), 1780, 168 + gone, { size: 104, color: '#fff6dc', align: 'right' });
  }
  words(ctx, t, [{ w: 'HEALS', t: w.heal - 0.03 }], 84, 176, { size: 128, color: '#e9ffe9' });
  words(ctx, t, [{ w: 'HURTS', t: w.hurt - 0.03 }], 1836, 176, { size: 128, color: '#e6dcee', align: 'right' });
}

/** 2.09 → 2.10: the mouth opens as wide as it can and is gone, out of gum and seeds rise the atoms */
export function opensWide(ctx, u, { t, s }, next) {
  const wide = u * u * (3 - 2 * u);
  tasting(ctx, t, s, { wide });
  evening(ctx, wide);
  mirrored(ctx, t, next, { stage: false, come: u });
}
