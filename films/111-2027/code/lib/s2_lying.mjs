// 2.39, "from down here": we lie in the grass at night and look straight up. Blades lean in over us from all sides, a few flowers show us their undersides, and the sky in the middle stays open.
// The grass has a small world of its own, in metres, under the same lens as the two rings. When we get up, it spreads, sinks past us and is gone.
import { form, H, lin, limb, memo, mix, mixHex, prng, sh, W } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';

const TURN = 2 * Math.PI;
const LOW = 0.12; // how high our eyes are when we lie there
const FULL = 1.02; // from this height on nothing of the grass is in the picture any more
const LENS = 1100; // the lens for which the tips are laid out below, the one of betweenTheRings() …
const ZENITH = [W / 2, H / 2 - 96]; // … and the point straight above us: that camera is not quite upright any more when the grass is there
/** Foot and tip of a stem whose tip is at the place (px, py) of the picture while we lie still. high = metres, back = how far outside its tip it stands, aside = how far it leans to the side */
const standing = (px, py, high, back, aside) => {
  const [x, z] = [((px - ZENITH[0]) * (high - LOW)) / LENS, ((py - ZENITH[1]) * (high - LOW)) / LENS];
  const long = Math.hypot(x, z) || 1;
  const [ox, oz] = [x / long, z / long]; // outwards
  return { tip: [x, z], foot: [x + back * ox - aside * oz, z + back * oz + aside * ox], high };
};
/** The flowers: where on the picture, how high, how large, colour of the petals, in the light and in the shade */
const HEADS = [
  [204, 164, 0.62, 0.046, '#f1ecff', '#6f78cc'], [1724, 196, 0.56, 0.038, '#a9bcff', '#3f4cac'], [1690, 892, 0.66, 0.052, '#e7bff0', '#704a9e'],
  [250, 930, 0.54, 0.036, '#a9bcff', '#3f4cac'], [968, 950, 0.7, 0.044, '#f1ecff', '#6f78cc'],
];
const FLOWERS = () => memo('flowers above us at night', () => HEADS.map(([px, py, high, r, petal, shade], i) => ({ ...standing(px, py, high, 0.13, 0.05 * (i % 2 ? 1 : -1)), r, petal, shade, wide: 0.0046, phase: 1.9 * i, turn: 0.7 * i })));
/** All blades, the farthest ones first. Their tips stand along the edge of the picture, some reach farther in. None of the near ones runs across a flower */
const BLADES = () => memo('grass around us at night', () => {
  const random = prng(239017);
  const list = [];
  for (const [count, near, reach] of [[104, 0, 300], [66, 1, 170]]) {
    for (let i = 0; i < count; i++) {
      const round = (TURN * (i + 0.9 * random())) / count;
      const inset = mix(-20, reach, random() ** 1.5);
      const [c, s] = [Math.cos(round), Math.sin(round)];
      const [px, py] = [W / 2 + (W / 2 - inset) * Math.sign(c) * Math.abs(c) ** 0.6, H / 2 + (H / 2 - 0.62 * inset) * Math.sign(s) * Math.abs(s) ** 0.6];
      const high = near ? mix(0.34, 0.52, random()) : mix(0.56, 0.92, random());
      const own = { ...standing(px, py, high, high * mix(0.05, 0.24, random()), high * mix(-0.2, 0.2, random())), wide: mix(0.009, 0.0155, random()) * (near ? 0.8 : 1), near, tone: random(), phase: 7 * random() };
      const long = Math.hypot(px - ZENITH[0], py - ZENITH[1]);
      const [ox, oy] = [(px - ZENITH[0]) / long, (py - ZENITH[1]) / long];
      const across = HEADS.some(([hx, hy, , r]) => (hx - px) * ox + (hy - py) * oy > -90 && Math.abs((hx - px) * oy - (hy - py) * ox) < 2600 * r);
      if (!near || !across) list.push(own);
    }
  }
  return list;
});

/** How high our eyes are: they come down into the grass at `down` (seconds), and get up again at `up` */
const eyesAt = (t, { down, up }) => mix(FULL, LOW, 1 - (1 - lin(down, down + 0.62, t)) ** 2.4) + (FULL + 0.2 - LOW) * lin(up, up + 1.05, t) ** 2.2;

/** The points of a stem from where it comes into the picture up to its tip, each [x, y, px per metre, share of its height]. Empty if we are above it or if it stays outside the picture */
function stemOf(see, { foot, tip, high, phase }, t, count = 9) {
  const eyes = see.at[1];
  const over = high - eyes;
  if (over < 0.03) return [];
  const [sx, sz] = [0.014 * Math.sin(1.25 * t + phase), 0.012 * Math.sin(1.05 * t + 1.7 * phase)];
  const at = (part) => { // part 0..1 = how far it is from our eyes up to the tip
    const share = (eyes + over * part) / high;
    const lean = share ** 1.7;
    const [px, py, k] = see([mix(foot[0], tip[0] + sx, lean), eyes + over * part, mix(foot[1], tip[1] + sz, lean)]);
    return [px, py, k, share];
  };
  const outside = ([px, py], far) => px < -far || px > W + far || py < -far || py > H + far;
  if (outside(at(1), 60)) return [];
  let start = 1;
  while (start > 0.04 && !outside(at(start), 160)) start *= 0.92; // down along the stem until it has left the picture
  return Array.from({ length: count }, (_, i) => at(start ** (1 - i / (count - 1))));
}
/** One blade: dark, its tip and the edge towards the nearer ring catch the light of the rings. lit 0..1 */
function blade(ctx, points, { wide, near, tone }, lit) {
  const count = points.length;
  const radii = points.map(([, , k, share]) => Math.max(0.7, k * wide * (1.02 - share ** 2.6)));
  const [[ax, ay], [tx, ty]] = [points[Math.max(0, count - 5)], points[count - 1]];
  const [mx, my] = points[count - 3];
  const [dx, dy] = [tx - ax, ty - ay];
  const long = Math.hypot(dx, dy) || 1;
  const half = radii[count - 3];
  const to = (tx < W / 2 ? 570 : 1370) - mx;
  const side = Math.sign(-dy * to + dx * (H / 2 - my)) || 1;
  const [nx, ny] = [(-dy / long) * side, (dx / long) * side];
  const base = near ? mixHex('#0a1a48', '#0e2658', tone) : mixHex('#16386e', '#1e5080', tone);
  form(ctx, limb(points.map(([x, y]) => [x, y]), radii, 40), mixHex('#0c1246', base, 0.35 + 0.65 * lit),
    sh(tx + 0.25 * dx, ty + 0.25 * dy, mix(tx, ax, 0.9), mix(ty, ay, 0.9), near ? '#2f7fa4' : '#46b4c8', (near ? 0.6 : 0.8) * lit),
    sh(mx - 1.3 * half * nx, my - 1.3 * half * ny, mx + 0.3 * half * nx, my + 0.3 * half * ny, '#0a1140', near ? 0.75 : 0.6),
    sh(mx + 1.4 * half * nx, my + 1.4 * half * ny, mx + 0.3 * half * nx, my + 0.3 * half * ny, '#b4f1f8', (near ? 0.4 : 0.5) * lit));
}
/** A flower from below: the light of the rings comes through its petals, the small green cup in the middle is dark */
function flower(ctx, see, { tip, high, r, petal, shade, phase, turn }, t, lit) {
  if (high - see.at[1] < 0.05) return;
  const [cx, cz] = [tip[0] + 0.014 * Math.sin(1.25 * t + phase), tip[1] + 0.012 * Math.sin(1.05 * t + 1.7 * phase)];
  const at = (round, far, up = 0) => see([cx + far * Math.cos(round), high + up, cz + far * Math.sin(round)]);
  const [mx, my, k] = at(0, 0);
  for (const [count, far, lift, dark] of [[11, 1, 0.012, 0.34], [11, 0.86, 0.004, 0]]) {
    for (let i = 0; i < count; i++) {
      const round = turn + (TURN * (i + (dark ? 0.5 : 0))) / count;
      const own = far * r * (0.94 + 0.1 * Math.sin(5.3 * i + phase));
      const [a, b, c] = [at(round, 0.12 * r), at(round + 0.05 * Math.sin(3 * i), 0.62 * own, lift * 0.6), at(round, own, lift)];
      form(ctx, limb([a, b, c].map(([x, y]) => [x, y]), [0.07 * r * k, 0.185 * r * k, 0.1 * r * k], 14), mixHex(mixHex(petal, shade, 0.42 + dark), '#1a2468', 0.55 * (1 - lit)),
        sh(mx, my, mix(mx, c[0], 0.8), mix(my, c[1], 0.8), '#2b2f86', 0.7),
        sh(c[0] + 0.3 * (c[0] - mx), c[1] + 0.3 * (c[1] - my), mix(mx, c[0], 0.45), mix(my, c[1], 0.45), '#e8fbff', (dark ? 0.35 : 0.62) * lit));
    }
  }
  form(ctx, (c) => c.arc(mx, my, 0.2 * r * k, 0, TURN), '#143058', sh(mx - 0.24 * r * k, my - 0.2 * r * k, mx + 0.1 * r * k, my + 0.1 * r * k, '#3f8fae', 0.6 * lit));
}

/** The grass over us. lens = the camera of the picture (only where it looks counts), down / up = when we lie down and get up again (seconds), lit 0..1 = the light of the rings on it */
export function grassOverUs(ctx, lens, t, { down, up, lit = 1 }) {
  const eyes = eyesAt(t, { down, up });
  if (eyes > 0.9) return;
  const see = eye({ at: [0, eyes, 0], pitch: lens.pitch, yaw: lens.yaw, f: lens.f, near: 0.012 });
  const blades = BLADES();
  const draw = (one) => { const points = stemOf(see, one, t); if (points.length) blade(ctx, points, one, lit); };
  for (const one of blades) if (!one.near) draw(one);
  for (const one of FLOWERS()) {
    const points = stemOf(see, one, t);
    if (points.length) form(ctx, limb(points.map(([x, y]) => [x, y]), points.map(([, , k]) => k * one.wide), 34), '#16305f', sh(points.at(-1)[0], points.at(-1)[1], ...points[Math.max(0, points.length - 5)].slice(0, 2), '#3f9fc0', 0.6 * lit));
    flower(ctx, see, one, t, lit);
  }
  for (const one of blades) if (one.near) draw(one);
}
