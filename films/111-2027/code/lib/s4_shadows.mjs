// 4.51 · Who is in the tower? The same frosted glass as in 1.40 (s1_tower.mjs), but now a light goes on behind it, and three shadows stand on the glass: two large ones and a very small one in a cot between them.
// Kyle Muldoon, his wife and their baby. Nobody says so here: the next station does.
// The shadows are painted in metres on the glass: [0, 0] = the sill under the cot, x to the right, y upwards negative. The glass is 12.5 m high.
import { canvas, circlePts, clamp, flatLook, form, freeze, halo, limb, lin, memo, mix, mixHex, personS, rgba, s2, sh, trace } from '../../../../bausatz/index.mjs';
import { smooth } from './passage.mjs';

const GLASS = { low: 44, high: 55.4, r0: 20.2, r1: 25.4, tall: 12.5 }; // as in tower.mjs
/** The glass that this camera sees: at(turn, share) = a point on it, turn = angle to the right of its middle, share 0 = sill … 1 = lintel · half = how far round we can look · pane = angle from one frame to the next */
export function glassFrom(see) {
  const towards = Math.atan2(see.at[2], see.at[0]);
  const half = Math.acos(clamp(23 / Math.max(24, Math.hypot(see.at[0], see.at[2]))));
  const at = (turn, share) => {
    const radius = mix(GLASS.r0, GLASS.r1, share);
    return see([radius * Math.cos(towards + turn), mix(GLASS.low, GLASS.high, share), radius * Math.sin(towards + turn)]);
  };
  return { at, half, pane: half / 5.5 };
}
/** Where the cot stands, as a point of the world: the middle of the pane just right of the middle of the glass, so that no frame crosses it. For cameras that look at it */
export function cotAt([x, , z], share = 0.42) {
  const towards = Math.atan2(z, x);
  const half = Math.acos(clamp(23 / Math.max(24, Math.hypot(x, z))));
  const radius = mix(GLASS.r0, GLASS.r1, share);
  return [radius * Math.cos(towards + half / 11), mix(GLASS.low, GLASS.high, share), radius * Math.sin(towards + half / 11)];
}

// ── the three ──
const DARK = '#2a1650';
const LOOK = flatLook(DARK);
/** Where his shoulder is when he bends by `bow` round his hip. Feet at (x, y), h = height, way 1 = he looks to the right */
const shoulderOf = (x, y, h, bow, way) => {
  const [dx, dy] = [-4 * Math.cos(bow) + 286 * Math.sin(bow), -286 * Math.cos(bow) - 4 * Math.sin(bow)];
  return [x + (way * dx * h) / 1000, y + ((dy - 474) * h) / 1000];
};
/** One of the two large ones. hand = where the wrist is, in metres on the glass · wrist = how far the hand is bent against the forearm, in radians · finger 0..1 = the forefinger is stretched out */
function parent(c, t, { x, h, way, bow, nod, hair, hand, elbow, wrist = 0, finger = 0 }) {
  const feet = 2.7; // the sill hides them from the knees down
  personS(c, x, feet, h, { t, look: LOOK, arms: 'none', flip: way < 0, bow, nod, hair, amp: 0 });
  const from = shoulderOf(x, feet, h, bow, way);
  const size = h / 12.6;
  form(c, limb([from, elbow, hand], [0.6 * size, 0.5 * size, 0.27 * size], 34), DARK);
  const away = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]) + wrist;
  const tip = (long, side) => [hand[0] + size * (long * Math.cos(away) - side * Math.sin(away)), hand[1] + size * (long * Math.sin(away) + side * Math.cos(away))];
  form(c, limb([hand, tip(0.34, 0), tip(0.78 - 0.16 * finger, 0.08 * way)], [0.27 * size, 0.29 * size, 0.15 * size], 16), DARK);
  form(c, limb([hand, tip(0.3, -0.36 * way)], [0.16 * size, 0.09 * size], 10), DARK); // its thumb
  if (finger > 0) form(c, limb([tip(0.4, -0.08 * way), tip(0.78 + 0.5 * finger, -0.03 * way)], [0.14 * size, 0.085 * size], 12), DARK);
}
const RIM = -4.55;
/** The cot of a clinic: a clear tub on a frame with wheels. One can see a little light through it */
function cot(c) {
  form(c, (q) => { q.moveTo(-2.5, RIM - 0.42); q.lineTo(2.5, RIM - 0.42); q.lineTo(2.2, RIM + 1.15); q.lineTo(-2.2, RIM + 1.15); q.closePath(); }, rgba(DARK, 0.42));
  form(c, (q) => { q.roundRect(-2.62, RIM - 0.52, 5.24, 0.2, 0.1); q.rect(-2.25, RIM + 1.1, 4.5, 0.26); q.rect(-1.75, RIM + 1.3, 0.24, 4); q.rect(1.51, RIM + 1.3, 0.24, 4); q.rect(-1.7, RIM + 2.7, 3.4, 0.2); }, DARK);
}
/** The very small one lies on its back, its head to the right, its knees in the air. lifts 0..1 = its arm goes up, grips 0..1 = its fist opens and closes, kicks [near, far] 0..1 = its two feet */
function baby(c, { lifts, grips, kicks }) {
  const y = RIM - 0.5;
  form(c, limb([[2.1, RIM - 0.36], [1.1, RIM - 0.46], [-0.6, RIM - 0.44], [-2.1, RIM - 0.34]], [0.18, 0.3, 0.28, 0.18], 40), DARK); // what it lies on
  for (const [n, kick] of kicks.entries()) { // two short legs
    const knee = [-1.12 - 0.16 * n, y - 1.02 - 0.1 * kick];
    const foot = [-1.72 - 0.2 * n - 0.14 * kick, y - 0.72 - 0.62 * kick];
    form(c, limb([[-0.72, y - 0.3], knee, foot], [0.3, 0.2, 0.14], 24), DARK);
    form(c, limb([foot, [foot[0] - 0.05, foot[1] - 0.27]], [0.14, 0.09], 8), DARK);
  }
  form(c, limb([[0.62, y - 0.34], [-0.05, y - 0.44], [-0.8, y - 0.26]], [0.36, 0.56, 0.36], 40), DARK); // its round belly
  form(c, circlePts(1.34, y - 0.64, 0.64, 40), DARK); // its head
  form(c, limb([[1.16, y - 1.1], [1.06, y - 1.34]], [0.14, 0.07], 8), DARK); // its nose
  const angle = mix(-2.7, -1.86, lifts); // −π/2 = straight up
  const long = mix(0.6, 1.62, lifts);
  const from = [0.42, y - 0.6];
  const bend = [from[0] + 0.55 * long * Math.cos(angle + 0.26), from[1] + 0.55 * long * Math.sin(angle + 0.26)];
  const fist = [from[0] + long * Math.cos(angle), from[1] + long * Math.sin(angle)];
  form(c, limb([from, bend, fist], [0.25, 0.19, 0.13], 20), DARK);
  form(c, circlePts(fist[0], fist[1], 0.21, 18), DARK);
  for (let i = -1; i <= 1; i++) { // three tiny fingers that reach to the left, for his
    const way = angle - 0.5 * lifts + 0.62 * i * (1 - 0.6 * grips);
    form(c, limb([fist, [fist[0] + (0.46 - 0.2 * grips) * Math.cos(way), fist[1] + (0.46 - 0.2 * grips) * Math.sin(way)]], [0.09, 0.055], 8), DARK);
  }
}
/** What they do. p.on = the light goes on, p.does, p.end. The baby stretches out its arm, he bends down to it, and in the last picture his finger is just about to touch the tiny hand */
function pose(t, p) {
  const bends = s2(lin(p.on + 0.35, p.does + 0.5, t));
  const lifts = s2(lin(p.on + 0.45, p.does + 0.2, t));
  const calm = Math.sin(1.7 * t);
  const kick = (phase) => Math.max(0, Math.sin(6.3 * t + phase)) * (1 - 0.35 * lifts);
  return {
    him: {
      x: -5.25, h: 12.6, way: 1, bow: mix(0.08, 0.25, bends), nod: -0.35 - 0.25 * bends, hair: 'short', finger: smooth(0.35, 0.8, bends), wrist: mix(0.1, 0.46, bends),
      hand: [mix(-3.3, -1.98, bends), mix(RIM - 0.62, RIM - 2.84, bends) + 0.04 * calm], elbow: [mix(-4.9, -3.95, bends), mix(-4.1, RIM - 1.95, bends)],
    },
    her: { x: 5.45, h: 11.7, way: -1, bow: 0.13 + 0.04 * Math.sin(1.1 * t), nod: -0.4, hair: 'bun', hand: [3.22 + 0.04 * calm, RIM - 0.86], elbow: [4.75, -4.35], wrist: -0.98 }, // her hand lies on the rim
    baby: { lifts: clamp(lifts + 0.05 * Math.sin(7 * t) * lifts), grips: 0.5 + 0.5 * Math.sin(5.2 * t), kicks: [kick(0), kick(2.4)] },
  };
}

const PAGE = { w: 720, h: 380, metre: 25, x: 360, y: 340 }; // the shadows are painted small and blurred
const sheet = (name) => memo(`shadows on the glass ${name}`, () => canvas(PAGE.w, PAGE.h));
/** draw(c) as a soft shadow. blur in px of the page: what stands close to the glass is sharper */
function blurred(name, draw, blur) {
  const [sharp, f] = sheet(`${name} sharp`);
  const [picture, q] = sheet(name);
  f.reset();
  f.setTransform(PAGE.metre, 0, 0, PAGE.metre, PAGE.x, PAGE.y);
  draw(f);
  q.reset();
  q.filter = `blur(${blur}px)`;
  q.drawImage(freeze(sharp), 0, 0);
  q.filter = 'none';
  return freeze(picture);
}

/**
 * The frosted glass. on 0..1 = the light behind it · p = { on, does, end }: when the light goes on and what the three do then · graze = { power 0..1, across 0..1 }: a beam from outside that wanders over the glass
 */
export function cabin(ctx, see, t, { on, times, graze }) {
  const { at, half, pane } = glassFrom(see);
  const band = (low, high, from = -half, to = half, count = 44) => [
    ...Array.from({ length: count + 1 }, (_, i) => at(mix(from, to, i / count), high)),
    ...Array.from({ length: count + 1 }, (_, i) => at(mix(to, from, i / count), low)),
  ];
  const where = pane / 2;
  const [sill, lintel] = [at(where, 0), at(where, 1)];
  const k = sill[2];
  if (sill[3] < 1) return;
  const [mx, my] = [mix(sill[0], lintel[0], 0.42), mix(sill[1], lintel[1], 0.42)];
  const [left, right] = [at(-half, 0.5), at(half, 0.5)];
  const dark = mixHex('#1a184f', '#7a4a96', on);
  form(ctx, (c) => trace(c, band(0.012, 1)), dark,
    sh(sill[0], sill[1], mix(sill[0], lintel[0], 0.8), mix(sill[1], lintel[1], 0.8), mixHex('#2f2c78', '#a85a78', on), 0.7),
    (c) => {
      if (on <= 0) return;
      halo(c, mx, my, 24 * k, '#ff9440', 0.95 * on, { flat: 0.6, grain: 0.4 });
      halo(c, mx, my, 13.5 * k, '#ffd070', on, { flat: 0.74, grain: 0.3 });
      halo(c, mx, my, 5.6 * k, '#fff2c8', 0.95 * on, { grain: 0.15 }); // the round light behind the cot
      const now = pose(t, times);
      const tall = blurred('the two', (q) => { cot(q); parent(q, t, now.him); parent(q, t, now.her); }, 3);
      const small = blurred('the small one', (q) => baby(q, now.baby), 1.5);
      const [ux, uy] = [(lintel[0] - sill[0]) / GLASS.tall, (lintel[1] - sill[1]) / GLASS.tall]; // px per metre upwards
      c.save();
      c.transform(k / PAGE.metre, 0, -ux / PAGE.metre, -uy / PAGE.metre, sill[0], sill[1]);
      c.globalAlpha *= 0.9 * on;
      c.drawImage(tall, -PAGE.x, -PAGE.y);
      c.drawImage(small, -PAGE.x, -PAGE.y);
      c.restore();
    },
    on > 0 && sh(left[0], left[1], mix(left[0], right[0], 0.22), mix(left[1], right[1], 0.22), '#3d2a86', 0.85),
    on > 0 && sh(right[0], right[1], mix(right[0], left[0], 0.22), mix(right[1], left[1], 0.22), '#3d2a86', 0.85),
    graze.power > 0 && ((c) => {
      const turn = mix(-1.1, 1.1, graze.across) * half;
      const [gx, gy] = at(turn, 0.5);
      halo(c, gx, gy, 9 * k, '#ffe2a6', 0.9 * graze.power, { grain: 0.25 });
    }));
  for (let i = -5; i <= 5; i++) { // the frames of the panes
    const [low, high] = [at(i * pane, 0.012), at(i * pane, 1)];
    const line = (off, wide, colour) => form(ctx, limb([low, high].map(([x, y]) => [x + off * k, y]), [wide * k, 1.2 * wide * k], 4), colour);
    line(0, 0.17, mixHex('#1b1b58', '#4a3488', on));
    line(-0.12, 0.05, rgba('#fff0c8', 0.12 + 0.4 * on));
  }
}
