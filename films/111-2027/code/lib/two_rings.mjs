// Two kinds of waiting: two rings of light side by side in the night sky. From below nobody can tell them apart.
// From above you can: on the left one a woman in a white coat sits on her stool and keeps watch, over the right one hangs a sheet of paper that nobody has signed.
// Everything is in metres and stands in front of a camera of eye.mjs. betweenTheRings() is that camera, from straight below up between the two. What is written beside them belongs to the picture that uses them.
import { canvas, clamp, dress, form, H, limb, lin, memo, mix, mixHex, P, personS, rgba, sh, trace, W, withUnit } from '../../../../bausatz/index.mjs';
import { lookAt } from './eye.mjs';
import { smooth } from './passage.mjs';

const TURN = 2 * Math.PI;
/** r = radius, w = width of the band, tall = its thickness, apart = from the middle between them to the middle of each ring */
export const TWO = { r: 3.6, w: 0.86, tall: 0.24, apart: 4.72 };
/** Where on its ring somebody or something is: 0 = right, then away from us */
const SEAT = -0.92;
const DRAPED = Math.PI + 0.92;
/** The woman who keeps watch: a white coat and a bun. The same one sits beside the bare patch in 2.33 */
export const WATCHER = dress(['#c9d1ec', '#ffffff', '#5c67a8'], 'tan', { hair: '#2a1d3c', jaw: 0.9 });
const TONES = {
  cyan: { deep: P.c3, base: P.c2, light: P.c0, glow: '#1fa3d6' },
  gold: { deep: P.g4, base: P.g2, light: P.g0, glow: '#e8903a' },
};

/** The camera. rise 0 = we lie straight below them and look up … 1 = we are in front of them and a little higher. near = how close it comes at the end, in metres */
export function betweenTheRings(rise, { below = 13.6, near = 8.6, over = 0.24, f = 1100, drift = 0, ...lens } = {}) {
  const angle = mix(-Math.PI / 2 + 0.012, over, rise);
  const away = mix(below, near, smooth(0.25, 1, rise));
  const aim = mix(0, 0.42, smooth(0.5, 1, rise));
  return lookAt([drift, away * Math.sin(angle), -away * Math.cos(angle)], [0.6 * drift, aim, -0.9 * smooth(0.5, 1, rise)], { f, ...lens });
}

/** The middle of both rings */
const middles = ({ at = [0, 0, 0], apart = TWO.apart, size = 1 } = {}) => [-1, 1].map((side) => [at[0] + side * apart * size, at[1], at[2]]);
const upon = ([x, y, z], radius, angle, height, size) => [x + size * radius * Math.cos(angle), y + size * height, z + size * radius * Math.sin(angle)];

/** Where things are on the screen, each as [x, y, px per metre]: the woman's feet, the edge the sheet hangs over, the middle of both rings. Same options as twoRings() */
export function twoRingPlaces(see, options = {}) {
  const [one, other] = middles(options);
  const { size = 1 } = options;
  const show = (point) => { const [x, y, k] = see(point); return [x, y, k * size]; };
  return {
    watcher: show(upon(one, TWO.r - TWO.w / 2, SEAT, TWO.tall / 2, size)),
    sheet: show(upon(other, TWO.r, DRAPED, TWO.tall / 2, size)),
    left: show(one),
    right: show(other),
  };
}

// ── the rings ──
/** A flat piece of a ring between two radii and two angles, as an outline on the screen */
function piece(see, middle, outer, inner, from, to, height, size) {
  const count = Math.max(2, Math.ceil((110 * Math.abs(to - from)) / TURN));
  const line = (radius) => Array.from({ length: count + 1 }, (_, i) => see(upon(middle, radius, mix(from, to, i / count), height, size))).filter((point) => point[3] > 0.3);
  return [...line(outer), ...line(inner).reverse()];
}
/** The upright side of a ring between two angles */
function side(see, middle, radius, from, to, size) {
  const count = Math.max(2, Math.ceil((90 * Math.abs(to - from)) / TURN));
  const line = (height) => Array.from({ length: count + 1 }, (_, i) => see(upon(middle, radius, mix(from, to, i / count), height, size))).filter((point) => point[3] > 0.3);
  return [...line(TWO.tall / 2), ...line(-TWO.tall / 2).reverse()];
}

const SMALL = 5; // the light around the rings is painted this much smaller
const glowSheet = () => memo('light of the two rings', () => {
  const [picture, c] = canvas(Math.ceil((W + 400) / SMALL), Math.ceil((H + 400) / SMALL));
  return { picture, c };
});
/** The light around both bands: painted small and out of focus */
function light(ctx, see, both, lit, tone, size) {
  if (Math.max(...lit) <= 0) return;
  const { picture, c } = glowSheet();
  const scale = see(both[0])[2] * size;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [reach, strength] of [[0.34, 0.8], [1.15, 1]]) {
    c.reset();
    c.filter = `blur(${clamp((reach * scale) / SMALL, 1.5, 40)}px)`;
    c.setTransform(1 / SMALL, 0, 0, 1 / SMALL, 200 / SMALL, 200 / SMALL);
    for (const [i, middle] of both.entries()) {
      if (lit[i] <= 0) continue;
      c.fillStyle = rgba(TONES[tone].glow, lit[i]);
      c.beginPath();
      trace(c, piece(see, middle, TWO.r + 0.1, TWO.r - TWO.w - 0.1, 0, TURN, 0, size));
      c.fill();
    }
    ctx.save();
    ctx.globalAlpha *= strength;
    ctx.drawImage(picture, -200, -200, picture.width * SMALL, picture.height * SMALL);
    ctx.restore();
  }
  ctx.restore();
}

/** One ring of light, solid as a hoop: we see the side that looks at us, whether we are below, beside or above it */
function band(ctx, see, middle, { size, lit, tone, gleam }) {
  const { deep, base, light: bright } = TONES[tone];
  const inner = TWO.r - TWO.w;
  const [dx, height, dz] = see.at.map((value, i) => (value - middle[i]) / size);
  const [away, towards] = [Math.hypot(dx, dz), Math.atan2(dz, dx)];
  const [left, right] = [see(upon(middle, TWO.r, Math.PI, 0, size)), see(upon(middle, TWO.r, 0, 0, size))];
  const body = mixHex(deep, base, lit);
  const shading = [
    sh(right[0], right[1], mix(right[0], left[0], 0.75), left[1], deep, 0.7),
    sh(mix(left[0], right[0], -0.16), left[1], mix(left[0], right[0], 0.5), right[1], bright, 0.3 + 0.55 * lit)]; // the light starts well outside the band: where it starts there is a hairline
  const hidden = away > inner ? Math.acos(clamp(inner / away)) : 0;
  form(ctx, side(see, middle, inner, towards + hidden, towards + TURN - hidden, size), mixHex(deep, base, 0.45 * lit), sh(right[0], right[1], left[0], left[1], P.c4, tone === 'cyan' ? 0.4 : 0)); // the inside
  if (Math.abs(height) > TWO.tall / 2) {
    const face = (Math.sign(height) * TWO.tall) / 2;
    form(ctx, piece(see, middle, TWO.r, inner, 0, TURN, face, size), body, ...shading);
    if (gleam !== null && lit > 0) { // a gleam runs round the band: many thin layers, so that it has no edges
      const [lead, long, layers] = [0.22, 1.5, 16];
      ctx.fillStyle = rgba('#f2feff', 0.085 * lit);
      for (let i = 0; i < layers; i++) {
        const u = i / layers;
        ctx.beginPath();
        trace(ctx, piece(see, middle, TWO.r - 0.03, inner + 0.03, gleam - lead * (1 - u), gleam + long * (1 - u) ** 1.4, face, size));
        ctx.fill();
      }
    }
    form(ctx, piece(see, middle, inner + 0.15, inner, 0, TURN, face, size), mixHex(base, bright, 0.35 + 0.65 * lit)); // the inner edge is the brightest line
    form(ctx, piece(see, middle, TWO.r, TWO.r - 0.045, 0, TURN, face, size), rgba(mixHex(base, bright, 0.4 + 0.4 * lit), 0.85));
  }
  if (away > TWO.r) {
    const half = Math.acos(clamp(TWO.r / away));
    form(ctx, side(see, middle, TWO.r, towards - half, towards + half, size), mixHex(body, deep, 0.35), ...shading);
  }
}

// ── the woman ──
/** Draws something that stands upright in the world: feet at `at`, `tall` metres = 1000 units. Seen from steeply below or above it gets short, as it should */
function upright(ctx, see, at, tall, draw) {
  const feet = see(at);
  const head = see([at[0], at[1] + tall, at[2]]);
  if (feet[3] < 0.5) return;
  const k = (feet[2] * tall) / 1000;
  withUnit(k, () => {
    ctx.save();
    ctx.transform(k, 0, (feet[0] - head[0]) / 1000, (feet[1] - head[1]) / 1000, feet[0], feet[1]);
    draw(ctx);
    ctx.restore();
  });
}

/** Her stool, in units of her body: a round seat 262 above the ground, three legs */
export function stool(c, { seat = '#7a6bd0', dark = '#2a2470', lit = '#e6e2ff' } = {}) {
  for (const [top, foot, tone] of [[-10, 14, dark], [-62, -112, seat], [42, 92, seat]]) {
    form(c, limb([[top, -246], [mix(top, foot, 0.5), -122], [foot, 0]], [11, 10, 8]), tone, sh(foot + 14, 0, foot - 4, 0, dark, 0.7));
  }
  form(c, limb([[-88, -84], [66, -84]], [6, 6]), dark);
  form(c, (q) => q.roundRect(-104, -268, 190, 34, 16), seat, sh(0, -228, 0, -256, dark, 0.8), sh(0, -274, 0, -258, lit, 0.8));
}

/**
 * The woman on her stool, seen from the side, looking to the right. (x, y) = her feet, h = her height in px if she stood · nod −1 … 1 = she looks down … up
 * note 0..1 = how far she has just lifted her notebook to write something down · l, r = light on her back and in front of her
 */
export function watcher(ctx, x, y, h, t, { nod = -0.15, note = 0, l = 0.35, r = 1, flip = false, look = WATCHER } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -h / 1000 : h / 1000, h / 1000);
  withUnit(h / 1000, () => {
    stool(ctx);
    personS(ctx, 0, 0, 1000, { t, look, hair: 'bun', sit: 1, arms: 'desk', bow: 0.1, nod, l, r, shade: 0.55 });
    ctx.save(); // the notebook in her hands
    ctx.translate(252, -352 - 26 * note);
    ctx.rotate(-0.42 - 0.2 * note);
    form(ctx, (q) => q.roundRect(-58, -13, 122, 20, 5), '#4c3f9e', sh(0, 10, 0, -8, '#1d1857', 0.8));
    form(ctx, (q) => q.roundRect(-54, -19, 114, 10, 3), P.cream, sh(60, 0, -20, 0, '#a9a4d6', 0.6));
    ctx.restore();
  });
  ctx.restore();
}

// ── the sheet ──
const PAGE = { wide: 1.12, top: 0.6, long: 1.62, bend: 0.1 };
/** A place on the sheet that hangs over the edge: u −0.5 … 0.5 across, s = metres from the end that lies on the band. swing = how much the air moves the other end, off 0..1 = how far it has slid over the edge (1 = nothing of it lies on the band any more) */
function onSheet(see, middle, angle, t, { size, swing, off = 0 }) {
  const { wide, long, bend } = PAGE;
  const lying = PAGE.top * (1 - off);
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  return (u, s) => {
    const over = Math.max(0, s - lying);
    const turned = Math.min(Math.PI / 2, over / bend);
    const loose = clamp(over / (long - lying)) ** 1.6;
    const out = Math.min(0, s - lying) + bend * Math.sin(turned) + swing * loose * (0.07 + 0.06 * Math.sin(1.7 * t + 1.4 * u) + 0.03 * Math.sin(2.9 * t - 2.2 * u));
    const height = 0.02 - bend * (1 - Math.cos(turned)) - Math.max(0, over - (bend * Math.PI) / 2);
    const across = u * wide;
    return see([middle[0] + size * ((TWO.r + out) * cos - across * sin), middle[1] + size * (TWO.tall / 2 + height), middle[2] + size * ((TWO.r + out) * sin + across * cos)]);
  };
}
/** The surface of the sheet on the right ring, for a picture in which it leaves: returns point(u, v) → [x, y] on the screen, u 0..1 across, v 0..1 from the end on the band to the foot. Same options as twoRings() */
export function sheetOnRing(see, t, { at = [0, 0, 0], size = 1, apart = TWO.apart, swing = 1, off = 0 } = {}) {
  const point = onSheet(see, middles({ at, apart, size })[1], DRAPED, t, { size, swing, off });
  return (u, v) => point(u - 0.5, v * PAGE.long).slice(0, 2);
}

/**
 * The paper of that sheet with its shade and its print, on any surface: a printed page, and at its foot an empty line to sign on. twoRings() paints it with this, and so does a picture in which the sheet leaves its ring
 * point(u, v) → [x, y] on the screen, u 0..1 across, v 0..1 from the end on the band to the foot, as sheetOnRing() gives it · part 'top' = what lies on the band, 'front' = what hangs down · lit = light of the ring on its foot · off as in twoRings()
 */
export function paintSheet(ctx, point, { part, lit = 1, off = 0 }) {
  const { top, long } = PAGE;
  const lying = top * (1 - off);
  const on = (u, s) => point(u + 0.5, s / long);
  const patch = (u0, u1, s0, s1, steps = 1) => {
    const down = Array.from({ length: steps + 1 }, (_, i) => mix(s0, s1, i / steps));
    return [...down.map((s) => on(u0, s)), ...down.toReversed().map((s) => on(u1, s))];
  };
  const [upper, edge, foot] = [on(0, 0), on(0, lying + 0.1), on(0, long)];
  if (part === 'top') {
    if (lying > 0.01) form(ctx, patch(-0.5, 0.5, 0, lying + 0.06, 6), '#fbf6e6', sh(upper[0], upper[1], mix(upper[0], edge[0], 0.8), mix(upper[1], edge[1], 0.8), '#b9b2da', 0.6));
    return;
  }
  form(ctx, patch(-0.5, 0.5, lying, long, 20), '#f7f1de', // bright where it bends, darker where it hangs
    sh(foot[0], foot[1], mix(foot[0], edge[0], 0.9), mix(foot[1], edge[1], 0.9), '#a39cc9', 0.75),
    lit > 0 && sh(foot[0], foot[1] + 6, mix(foot[0], edge[0], 0.24), mix(foot[1], edge[1], 0.24), P.c1, 0.35 * lit));
  const print = (u0, u1, s0, s1, tone, a) => form(ctx, patch(u0, u1, s0, s1), rgba(tone, a));
  print(-0.38, 0.06, top + 0.17, top + 0.225, '#4a4390', 0.95);
  for (const [i, end] of [0.38, 0.33, 0.37, 0.18].entries()) print(-0.38, end, top + 0.3 + 0.085 * i, top + 0.325 + 0.085 * i, '#7d76b4', 0.75);
  print(-0.24, 0.38, long - 0.185, long - 0.168, '#2a2470', 1); // the line nobody has signed, with a cross in front of it
  for (const [a, b] of [[-0.38, -0.3], [-0.3, -0.38]]) {
    form(ctx, [on(a - 0.008, long - 0.255), on(a + 0.012, long - 0.255), on(b + 0.012, long - 0.18), on(b - 0.008, long - 0.18)], '#2a2470');
  }
}
/** The sheet where it hangs over the edge of the right ring */
function sheet(ctx, see, middle, t, { part, size = 1, swing = 1, lit = 1, off = 0 }) {
  const hangs = onSheet(see, middle, DRAPED, t, { size, swing, off });
  const { top, long } = PAGE;
  if (Math.min(...[0, top * (1 - off) + 0.1, long].map((s) => hangs(0, s)[3])) < 0.5) return;
  paintSheet(ctx, (u, v) => hangs(u - 0.5, v * long).slice(0, 2), { part, lit, off });
}

/**
 * Both rings. at = the middle between them, size = 1 for the measures above, apart = distance of each ring from the middle
 * lit = [left, right] 0..1 · tone = 'cyan' | 'gold' · a = everything together
 * there = [woman, sheet] 0..1 = how much of them can be seen. Straight from below both are hidden behind the light in any case, they come out as the camera rises · nod, note = see watcher()
 * turn = angle of the gleam that runs round both rings at the same time (default: it runs with t), null = none · swing = how much the air moves the sheet
 * off 0..1 = how far the sheet has slid over the edge of its ring, 1 = it lets go. sheetOnRing() says where it is then
 */
export function twoRings(ctx, see, t, { at = [0, 0, 0], size = 1, apart = TWO.apart, lit = [1, 1], tone = 'cyan', there = [1, 1], nod = -0.15, note = 0, turn = -0.9 * t, swing = 1, off = 0, a = 1 } = {}) {
  if (a <= 0) return;
  const both = middles({ at, apart, size });
  const over = see.at[1] - (at[1] + (TWO.tall / 2) * size);
  const above = over > 0;
  const steep = Math.atan2(over, Math.hypot(see.at[0] - at[0], see.at[2] - at[2])); // −90° = straight below
  const shown = smooth(-1.32, -0.95, steep);
  const shadowed = (which, draw) => {
    if (there[which] * shown <= 0) return;
    ctx.save();
    ctx.globalAlpha *= there[which] * shown;
    draw();
    ctx.restore();
  };
  const woman = () => shadowed(0, () => {
    if (above) form(ctx, piece(see, both[0], TWO.r - 0.12, TWO.r - 0.72, SEAT - 0.03, SEAT + 0.13, TWO.tall / 2, size), rgba(P.c4, 0.35 * lin(0, 1.2, over))); // she stands in her own light
    upright(ctx, see, upon(both[0], TWO.r - TWO.w / 2, SEAT, TWO.tall / 2, size), 1.74 * size, (c) => watcher(c, 0, 0, 1000, t, { nod, note, l: 0.5, r: 1 }));
  });
  const paper = (part) => shadowed(1, () => sheet(ctx, see, both[1], t, { part, size, swing, lit: lit[1], off }));
  ctx.save();
  ctx.globalAlpha *= a;
  light(ctx, see, both, lit, tone, size);
  if (!above) { woman(); paper('top'); } // from below the band hides them
  both.forEach((middle, i) => band(ctx, see, middle, { size, lit: lit[i], tone, gleam: turn }));
  if (above) { woman(); paper('top'); }
  paper('front');
  ctx.restore();
}
