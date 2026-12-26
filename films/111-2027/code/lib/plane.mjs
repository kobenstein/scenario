// One plane, built from solid parts in metres, so that any camera can look at it from any side:
// a tube with twelve big round windows on each side, two swept wings, two engines, a tail.
// Its own directions are [ahead, up, right], the origin lies in the middle of the cabin.
import { art, circlePts, clamp, form, halo, limb, lin, mix, mixHex, orb, P, personF, rgba, scaled, sh, unit, withUnit } from '../../../../bausatz/index.mjs';
import { facing, outline, outOfPicture, together } from './eye.mjs';
import { turbineInto } from './machine.mjs';
import { CAST } from './people.mjs';

const RAD = Math.PI / 180;
/** Radius of the cabin */
export const CABIN = 3;
const NIGHT = { side: '#8f96e6', light: '#f0efff', shade: '#3b43a8', deep: '#151a5a', wing: '#767ed8', under: '#2a318c', tip: '#5f8fd8' };
/** The wing in front of the lights of a city: only its front edge shines */
const DARK = { side: '#5560c4', light: '#7480dc', shade: '#141a58', deep: '#0e1246', wing: '#333c9c', under: '#1b2170', tip: '#7f8be6' };
/** The same plane high above us: its belly is lit by the ring on which it flies */
const LIT = { side: '#d6f1ff', light: '#ffffff', shade: '#8fc4ea', deep: '#5c93cf', wing: '#cfeaff', under: '#a9dcf6', tip: '#ffffff' };
const between = (share) => {
  const step = Math.round(clamp(share) * 16) / 16;
  return step === 0 ? NIGHT : Object.fromEntries(Object.keys(NIGHT).map((part) => [part, mixHex(NIGHT[part], LIT[part], step)]));
};

/** The tube from the nose to the tail: [ahead, radius, up] */
const TUBE = [
  ...Array.from({ length: 10 }, (_, i) => {
    const q = (1 - i / 9) * (Math.PI / 2);
    return [13.2 + 6.8 * Math.sin(q), Math.max(0.04, CABIN * Math.cos(q)), -0.6 * Math.sin(q) ** 2];
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const back = i / 9;
    return [-11 - 10 * back, CABIN * (1 - 0.9 * back ** 1.5), 2.2 * back ** 1.5];
  }),
];
/** Radius and height of the tube at any place along it */
function hullAt(ahead) {
  const i = clamp(TUBE.findIndex(([a]) => a <= ahead), 1, TUBE.length - 1);
  const [[a0, r0, u0], [a1, r1, u1]] = [TUBE[i - 1], TUBE[i]];
  const share = clamp((ahead - a0) / (a1 - a0));
  return [mix(r0, r1, share), mix(u0, u1, share)];
}
/** Point on the skin of the tube */
export const skin = (ahead, angle, more = 0) => {
  const [radius, up] = hullAt(ahead);
  return [ahead, up + (radius + more) * Math.sin(angle), (radius + more) * Math.cos(angle)];
};
const round = ([ahead, radius, up], count = 22) => Array.from({ length: count }, (_, i) => {
  const angle = (i / count) * 2 * Math.PI;
  return [ahead, up + radius * Math.sin(angle), radius * Math.cos(angle)];
});

/** The windows: number 0 is the first behind the nose, all on one side at the same height */
export const windowAhead = (i) => 11.3 - i * 1.96;
export const WINDOW = { r: 0.6, angle: 14 * RAD };
/** Middle of window i on the right (side 1) or on the left (side −1) */
export const windowAt = (i, side = 1) => skin(windowAhead(i), side > 0 ? WINDOW.angle : Math.PI - WINDOW.angle);

/** The cabin behind a window, in metres, origin in the middle of the window. In yours the lamp is off, so that your coat shines. */
function cabin(c, i, who) {
  const yours = who === 'you';
  form(c, (q) => q.rect(-0.8, -0.8, 1.6, 1.6), yours ? '#6a4fb4' : P.g2, sh(0, 0.7, 0, -0.35, yours ? '#2a1f66' : '#c96f3c', 0.85), orb(0.1, -0.62, 0.9, yours ? '#d9a6d0' : P.g0, 0.95));
  if (!yours) form(c, (q) => q.roundRect(-0.7, -0.56, 1.4, 0.07, 0.03), P.g0); // light along the ceiling
  form(c, (q) => q.roundRect(-0.62, -0.28, 0.5, 1.2, 0.16), '#6d58c4', sh(0.1, 0, -0.4, 0, '#c9b8ff', 0.5), sh(-0.6, 0.6, -0.4, 0, '#2f2476', 0.8)); // the seat
  if (who === 'somebody') scaled(c, -0.02, 1.62, 0.001, (q) => personF(q, 0, 0, 1700, { t: i, look: CAST.dark, turn: 0.8, nod: 0.1, hair: ['short', 'bob', 'curl', 'bun'][i % 4], arms: 'down', l: 0.5, r: 0.7 }));
}
const cabinPicture = (i, who) => art(`cabin behind window ${i} ${who}`, 400, 400, (c) => scaled(c, 200, 200, 250, (q) => cabin(q, i, who)));
/** You behind your window. passed 0..1 = how far we have flown past your shoulder: you come closer and leave to the right */
const you = (c, t, passed) => {
  const near = 1 + 0.6 * passed;
  scaled(c, 0.2 + 0.8 * passed, 1.62 * near, 0.001 * near, (q) => personF(q, 0, 0, 1760, { t, look: CAST.you, turn: -0.55, nod: 0.55, lean: -16, arms: 'down', l: 0.8, r: 0.6, shade: 0.4 }));
};

/** One round window on the skin, drawn in its own plane: x = ahead, y = down. who: 'you' | 'somebody' | 'nobody' */
function windowOn(ctx, see, where, i, side, { who, t, lit, mirror, passed }) {
  const angle = side > 0 ? WINDOW.angle : Math.PI - WINDOW.angle;
  const middle = windowAt(i, side);
  const upwards = [0, side * Math.cos(angle), -side * Math.sin(angle)].map((value, axis) => (axis === 1 ? Math.abs(value) : -Math.abs(value) * Math.sign(side) * Math.sign(Math.sin(angle))));
  const [cx, cy, k, deep] = see(where.put(middle));
  if (deep < see.near * 1.5) return;
  const [ax, ay] = see(where.put(middle.map((value, axis) => value + (axis === 0 ? 0.3 : 0))));
  const [bx, by] = see(where.put(middle.map((value, axis) => value - 0.3 * upwards[axis])));
  const axes = [(ax - cx) / 0.3, (ay - cy) / 0.3, (bx - cx) / 0.3, (by - cy) / 0.3];
  const px = k * where.size;
  if (outOfPicture(ctx, cx, cy, 2.2 * px)) return;
  if (px * WINDOW.r < 2.2) {
    form(ctx, circlePts(cx, cy, Math.max(1, px * WINDOW.r), 10), P.g1);
    return;
  }
  if (lit > 0) halo(ctx, cx, cy, 2.1 * px, P.amber, 0.42 * lit);
  const disc = (radius) => (c) => c.arc(0, 0, radius, 0, 7);
  const onPane = (...layers) => withUnit(Math.max(Math.hypot(axes[0], axes[1]), Math.hypot(axes[2], axes[3])), () => {
    ctx.save();
    ctx.transform(...axes, cx, cy);
    for (const [radius, ...steps] of layers) form(ctx, disc(radius), ...steps);
    ctx.restore();
  });
  onPane(
    [0.84, '#aeb4f4', sh(0.8, -0.5, -0.1, 0.1, '#4d55bc', 0.8), sh(-0.7, 0.6, 0, 0, '#f0efff', 0.8)],
    [0.68, '#242a7a', sh(-0.6, 0.5, 0, 0, '#5c64cc', 0.8)],
    [WINDOW.r, P.g2, (c) => (unit() > 300 ? cabin(c, i, who) : c.drawImage(cabinPicture(i, who), -0.8, -0.8, 1.6, 1.6))],
  );
  if (mirror) { // what the glass mirrors is drawn as large as on the screen, like everything far away
    const round = Array.from({ length: 48 }, (_, n) => (n / 48) * 2 * Math.PI).map((a) => [Math.cos(a) * WINDOW.r, Math.sin(a) * WINDOW.r]);
    mirror(ctx, { x: cx, y: cy, r: WINDOW.r * px, path: round.map(([x, y]) => [cx + x * axes[0] + y * axes[2], cy + x * axes[1] + y * axes[3]]) });
  }
  // you sit in front of what the glass mirrors, and the glass catches the last light of the sky
  onPane([WINDOW.r, null, who === 'you' && passed < 1 && ((c) => you(c, t, passed)), px * WINDOW.r > 16 && ((c) => {
    for (const [from, to, alpha] of [[-0.1, 0.12, 0.2], [0.22, 0.3, 0.16]]) form(c, [[-0.62, from], [from * -1.2 + (alpha < 0.2 ? 0.684 : 0), -0.7], [to * -1.2 + (alpha < 0.2 ? 0.84 : 0.464), -0.7], [-0.62, to]], rgba('#ffffff', alpha * (1 - passed)));
  })]);
}

/** A flat part with some thickness: corners [ahead, up, right, thickness] */
const slab = (to, corners) => outline(corners.flatMap(([a, u, r, thick = 0.2]) => [to([a, u + thick / 2, r]), to([a, u - thick / 2, r])]));
const face = (to, corners, over) => corners.map(([a, u, r, thick = 0.2]) => to([a, u + (over ? 0.5 : -0.5) * thick, r]));

/** begin 0..1 = where the wing starts, from its root outwards, for a camera that sits at a window */
function wing(ctx, to, side, { from, flex, k, tone, begin = 0, more = [] }) {
  const outwards = (root, tip) => root.map((value, axis) => mix(value, tip[axis], begin));
  const [tipFront, tipBack] = [[-4.4, -0.1 + flex, 19.6 * side, 0.18], [-6.6, -0.1 + flex, 19.6 * side, 0.14]];
  const corners = [outwards([6.6, -1.5, 2.3 * side, 0.9], tipFront), tipFront, tipBack, outwards([-4.4, -1.6, 2.3 * side, 0.5], tipBack)];
  const over = from[1] > -1.2 + 0.08 * Math.abs(from[2]);
  const thick = slab(to, corners);
  const [upper, lower] = [1, -1].map((way) => to(corners[0].slice(0, 3).map((value, axis) => (axis === 1 ? value + 0.45 * way : value))));
  form(ctx, thick, over ? '#b9befa' : tone.deep, over && sh(lower[0], lower[1], mix(lower[0], upper[0], 0.8), mix(lower[1], upper[1], 0.8), tone.shade, 0.85));
  const flat = face(to, corners, over);
  const [front, tip, back, root] = flat;
  const half = (one, other, share = 0.5) => [mix(one[0], other[0], share), mix(one[1], other[1], share)];
  const [lead, trail] = [half(front, tip), half(root, back)];
  form(ctx, flat, over ? tone.wing : tone.under,
    sh(...trail, ...half(trail, lead, 0.8), over ? tone.shade : tone.deep, 0.8),
    sh(...half(front, root), ...half(half(front, root), half(tip, back), 0.4), over ? tone.shade : tone.deep, 0.8),
    sh(...half(tip, back), ...half(half(tip, back), half(front, root), 0.75), over ? tone.light : tone.tip, 0.65), ...more);
  if (k > 4) { // flaps
    const line = (share, a, b) => form(ctx, limb([half(half(front, root, share), half(tip, back, share), a), half(half(front, root, share), half(tip, back, share), b)], [0.05 * k, 0.03 * k], 8), rgba(tone.deep, 0.75));
    line(0.74, 0.02, 0.62);
    line(0.7, 0.66, 0.95);
    for (const at of [0.02, 0.34, 0.62, 0.66, 0.95]) form(ctx, limb([half(half(front, root, 0.72), half(tip, back, 0.72), at), half(root, back, at)], [0.04 * k, 0.04 * k], 4), rgba(tone.deep, 0.7));
  }
  form(ctx, limb([front, half(front, tip), tip].map(([x, y]) => [x, y]), [0.16 * k, 0.1 * k, 0.05 * k], 16), over ? '#ffffff' : '#8fa0f0'); // the leading edge
  form(ctx, slab(to, [[-4.6, -0.1 + flex, 19.5 * side], [-6.6, -0.1 + flex, 19.5 * side], [-7.9, 2 + flex, 20.4 * side, 0.1], [-7.1, 2 + flex, 20.4 * side, 0.1]]), over ? '#dfe1ff' : tone.wing);
}

const NACELLE = [[9.2, 1.3], [8.9, 1.5], [8, 1.66], [5.6, 1.6], [3.8, 1.2], [2.9, 0.8]];
/** The arm that holds the engine under the wing: [ahead, up] */
const ARM = [[8, -1.92], [6.6, -1.42], [4.4, -0.98], [0.6, -1.3], [-1, -1.55], [2.6, -2.6], [6.6, -2.6]];
function engine(ctx, to, side, { from, t, k, tone }) {
  const middle = [-3.3, 6.9 * side];
  const above = from[1] > -1.4;
  const arm = () => {
    const thick = 0.26 * (from[2] > middle[1] ? 1 : -1);
    form(ctx, outline(ARM.flatMap(([a, u]) => [to([a, u, middle[1] + thick]), to([a, u, middle[1] - thick])])), above ? '#dfe1ff' : tone.deep);
    const flank = ARM.map(([a, u]) => to([a, u, middle[1] + thick]));
    if (flank.every((point) => point[3] > 0.02)) form(ctx, flank, tone.side, sh(flank[5][0], flank[5][1], flank[2][0], flank[2][1], tone.shade, 0.95));
  };
  if (!above) arm();
  const rings = NACELLE.map(([a, radius]) => round([a, radius, middle[0]], 16).map(([x, u, r]) => to([x, u, r + middle[1]])));
  const lit = (share) => to([6.4, middle[0] + 1.15 * share, middle[1] - 1.15 * share]); // the light always comes from above and a little from the left
  const [one, two] = [lit(1), lit(-1)];
  form(ctx, together(rings.slice(1).map((ring, i) => outline([...rings[i], ...ring]))), tone.side, sh(two[0], two[1], mix(two[0], one[0], 0.75), mix(two[1], one[1], 0.75), tone.deep, 0.9), sh(one[0], one[1], mix(one[0], two[0], 0.45), mix(one[1], two[1], 0.45), tone.light, 0.85));
  // what sits in its two openings goes out before we fly past it: behind the lens it would lie across the whole picture
  const opening = (ahead, draw) => {
    const c = to([ahead, middle[0], middle[1]]);
    const seen = lin(1.2, 3.4, (c[3] * to([0, 0, 0])[2]) / k); // how far it is in front of us, in metres of the plane
    if (seen <= 0) return;
    ctx.save();
    ctx.globalAlpha *= seen;
    draw(c);
    ctx.restore();
  };
  if (from[0] > 9.4) {
    opening(9.2, (c) => {
      const axis = (point) => [point[0] - c[0], point[1] - c[1]];
      turbineInto(ctx, c, axis(to([9.2, middle[0], middle[1] - 1.42])), axis(to([9.2, middle[0] - 1.42, middle[1]])), { turn: t * 7, blur: 0.65, lit: 0.8 });
    });
  } else if (from[0] < 2.8) {
    opening(2.9, (c) => {
      form(ctx, outline(rings.at(-1)), P.c5);
      halo(ctx, c[0], c[1], 1.7 * k, P.c2, 0.6);
    });
  }
  if (above) arm();
}

/** Where a wing grows out of the tube, the skin swells: [ahead, share of its full girth] */
const SWELL = Array.from({ length: 17 }, (_, i) => [1 + 7.4 * Math.cos((Math.PI * i) / 16), Math.sin((Math.PI * i) / 16) ** 0.85]);
function root(ctx, to, side, { from, tone }) {
  const rings = SWELL.map(([ahead, girth]) => Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * 2 * Math.PI;
    return to([ahead, -1.86 + 0.86 * girth * Math.sin(angle), (1.5 + 1.7 * girth * Math.cos(angle)) * side]);
  }));
  const body = together(rings.slice(1).map((ring, i) => outline([...rings[i], ...ring])));
  const here = clamp(from[0], -4, 7);
  const [top, foot] = [to([here, -1, 2.4 * side]), to([here, -2.7, 2.4 * side])];
  const high = from[1] > -1;
  form(ctx, body, high ? mixHex(tone.side, tone.shade, 0.4) : tone.under, sh(foot[0], foot[1], mix(foot[0], top[0], 0.95), mix(foot[1], top[1], 0.95), tone.deep, 1), high && sh(top[0], top[1], mix(top[0], foot[0], 0.3), mix(top[1], foot[1], 0.3), tone.side, 0.8));
}

/**
 * The plane. see = a camera from eye.mjs, where = its place from eye.mjs
 * who(i, side) → 'you' | 'somebody' | 'nobody' behind window i · lit 0..1 = light in the cabin · fin = colour of its tail fin
 * bright 0..1 = how much its belly is lit from below · mirrors(i, side) → null or a function(ctx, { x, y, r, path }) that paints what the glass of window i mirrors
 * passed 0..1 = how far we have flown past your shoulder on the way in through your window
 */
export function plane(ctx, see, where, { t = 0, who = () => 'nobody', lit = 1, bright = 0, mirrors = () => null, passed = 0, fin = P.g2, finLight = P.g0 } = {}) {
  const tone = between(bright);
  const from = where.local(see.at);
  const to = (point) => see(where.put(point));
  const middle = to([0, 0, 0]);
  if (to([18, 0, 0])[3] < see.near && to([-18, 0, 0])[3] < see.near && middle[3] < see.near) return;
  const k = middle[2] * where.size; // px per metre of the plane
  const near = from[2] >= 0 ? 1 : -1;
  const flex = 0.12 * Math.sin(t * 2.3);
  const over = from[1] > -1.2;
  const lamp = (point, colour, power, size = 1) => {
    const [x, y, px, deep] = to(point);
    if (deep < see.near || power <= 0) return;
    const r = Math.max(5, 1.5 * px * where.size * size);
    halo(ctx, x, y, r, colour, power);
    form(ctx, circlePts(x, y, Math.max(1.3, r * 0.13) * Math.min(1, power * 1.4), 14), P.g0);
  };
  const side = (which) => {
    if (over) engine(ctx, to, which, { from, t, k, tone });
    wing(ctx, to, which, { from, flex, k, tone });
    if (!over) engine(ctx, to, which, { from, t, k, tone });
    root(ctx, to, which, { from, tone });
    lamp([-5.4, 0.1 + flex, 19.9 * which], which > 0 ? '#8dffd6' : P.amber, 0.95);
  };
  const stabiliser = (which) => {
    const corners = [[-15.6, 1.9, 1.76 * which, 0.4], [-19.7, 2.3, 7.4 * which, 0.12], [-21, 2.3, 7.4 * which, 0.1], [-19.8, 1.9, 0.77 * which, 0.3]];
    form(ctx, slab(to, corners), tone.light);
    const flat = face(to, corners, from[1] > 2);
    form(ctx, flat, from[1] > 2 ? tone.wing : tone.under, sh(flat[0][0], flat[0][1], flat[1][0], flat[1][1], tone.shade, 0.7));
  };

  const overhead = from[1] > 3 && from[1] > 1.4 * Math.abs(from[2]); // from above both wings lie below the tube and the fin stands on it
  side(-near);
  if (overhead) side(near);
  stabiliser(-near);
  if (overhead) stabiliser(near);
  const tail = [[-13.4, 3, 0, 0.2], [-18.8, 9.4, 0, 0.2], [-21.4, 9.4, 0, 0.2], [-19.6, 2.4, 0, 0.2]].map(([a, u]) => [a, u]);
  const sheet = outline(tail.flatMap(([a, u]) => [to([a, u, 0.12]), to([a, u, -0.12])]));
  const [finFoot, finTop] = [to([-16.5, 2.6, 0]), to([-20, 9.4, 0])];
  const drawFin = () => form(ctx, sheet, fin, sh(finFoot[0], finFoot[1], mix(finFoot[0], finTop[0], 0.8), mix(finFoot[1], finTop[1], 0.8), P.g4, 0.75), sh(finTop[0], finTop[1], mix(finTop[0], finFoot[0], 0.5), mix(finTop[1], finFoot[1], 0.5), finLight, 0.8));

  if (!overhead) drawFin();

  // the tube with its belts of light and shade
  const view = facing(from, CABIN);
  const rings = TUBE.map((section) => round(section).map(to));
  const body = together(rings.slice(1).map((ring, i) => outline([...rings[i], ...ring])));
  const belt = (low, high, a0 = 19.9, a1 = -20.9) => {
    const part = view.part(low, high);
    if (!part) return [];
    const places = [a0, ...TUBE.map(([a]) => a).filter((a) => a < a0 && a > a1), a1];
    const edge = (angle) => places.map((a) => to(skin(a, angle, 0.01))).filter((point) => point[3] > see.near);
    return [...edge(part[0]), ...edge(part[1]).reverse()];
  };
  const here = clamp(from[0], -9, 11);
  /** full colour at angle `a`, gone at angle `b`. If `a` lies on the side we do not see, it begins weaker at the outline of the tube. */
  const fade = (a, b, colour, alpha) => (c) => {
    const part = view.part(Math.min(a, b), Math.max(a, b));
    if (!part) return;
    const points = belt(Math.min(a, b), Math.max(a, b));
    const begins = a < b ? part[0] : part[1];
    const hidden = Math.abs(Math.atan2(Math.sin(begins - a), Math.cos(begins - a))) / Math.abs(b - a);
    const [[x0, y0], [x1, y1]] = [to(skin(here, begins)), to(skin(here, b))];
    if (points.length > 2) form(c, points, null, sh(x0, y0, x1, y1, colour, alpha * (1 - hidden)));
  };
  const flatBelt = (a, b, colour, a0, a1) => (c) => {
    const points = belt(a, b, a0, a1);
    if (points.length > 2) form(c, points, colour);
  };
  const noseAt = to([20, -0.6, 0]);
  const cheek = to([11, 0, 0]);
  const rear = to([-21, 2, 0]);
  const waist = to([-7, 0, 0]);
  const above = to([0, 3, 0]);
  const below = to([0, -3, 0]);
  // the more we look along the tube, the less we see of its belts: then the light simply comes from above
  const headOn = Math.round(lin(0.52, 0.32, Math.hypot(from[1], from[2]) / Math.abs(from[0])) * 16) / 16;
  const belts = headOn < 1 ? [
    flatBelt(-150 * RAD, -30 * RAD, tone.shade),
    fade(-30 * RAD, 6 * RAD, tone.shade, 0.95), fade(-150 * RAD, -186 * RAD, tone.shade, 0.95),
    fade(-90 * RAD, -14 * RAD, tone.deep, 1), fade(-90 * RAD, -166 * RAD, tone.deep, 1),
    fade(96 * RAD, 34 * RAD, tone.light, 1), fade(84 * RAD, 146 * RAD, tone.light, 1),
    flatBelt(-11 * RAD, -5 * RAD, P.g2, 17.6), flatBelt(185 * RAD, 191 * RAD, P.g2, 17.6),
    sh(rear[0], rear[1], waist[0], waist[1], tone.shade, 0.55),
    sh(noseAt[0], noseAt[1], mix(noseAt[0], cheek[0], 0.7), mix(noseAt[1], cheek[1], 0.7), tone.light, 0.4),
    ...[[26, 52], [56, 84], [96, 124], [128, 154]].map(([a, b]) => (c) => { // cockpit
      const points = belt(a * RAD, b * RAD, 18.2 - Math.abs(90 - (a + b) / 2) / 90, 16.6 - Math.abs(90 - (a + b) / 2) / 110);
      if (points.length > 2) form(c, points, '#151b58', sh(points[0][0], points[0][1], points.at(-1)[0], points.at(-1)[1], P.c3, 0.6));
    }),
  ] : [];
  const alongTube = headOn > 0 ? [
    headOn < 1 && ((c) => form(c, body, rgba(tone.side, headOn))),
    sh(below[0], below[1], mix(below[0], above[0], 0.75), mix(below[1], above[1], 0.75), tone.shade, 0.95 * headOn),
    sh(above[0], above[1], mix(above[0], below[0], 0.55), mix(above[1], below[1], 0.55), tone.light, 0.9 * headOn),
    ...(from[0] > 0 ? [[38, 86], [94, 142]].map(([a, b]) => (c) => { // the two panes of the cockpit
      const pane = [[18.3, a], [18.3, b], [16.2, b - (b - 90) * 0.12], [16.2, a - (a - 90) * 0.12]].map(([ahead, angle]) => to(skin(ahead, angle * RAD)));
      c.save();
      c.globalAlpha *= headOn;
      form(c, pane, '#151b58', sh(pane[0][0], pane[0][1], pane[2][0], pane[2][1], P.c3, 0.7));
      c.restore();
    }) : []),
  ] : [];
  form(ctx, body, tone.side, ...belts, ...alongTube);
  for (const which of [1, -1]) {
    const angle = which > 0 ? WINDOW.angle : Math.PI - WINDOW.angle;
    if (!view.part(angle - 0.05, angle + 0.05)) continue;
    // the farthest window first
    for (const i of Array.from({ length: 12 }, (_, n) => n).sort((one, other) => Math.abs(windowAhead(other) - from[0]) - Math.abs(windowAhead(one) - from[0]))) windowOn(ctx, see, where, i, which, { who: who(i, which), t, lit, mirror: mirrors(i, which), passed });
  }
  if (overhead) drawFin();
  else {
    stabiliser(near);
    side(near);
  }

  lamp([-21.2, 2.3, 0], P.c0, 0.9);
  const beat = clamp(Math.sin(t * 5.2) * 2 - 0.9);
  lamp([-1, from[1] > 0 ? 3.1 : -3.1, 0], P.amber, beat, 1.5);
}

/** The right wing, as somebody sees it who looks out of the first window. It lies farther ahead than it really does, or it would be behind our back. */
export function wingFromInside(ctx, see, where, t) {
  const AHEAD = 7.4;
  const from = where.local(see.at);
  const to = ([ahead, up, right]) => see(where.put([ahead + AHEAD, up, right]));
  const flex = 0.16 * Math.sin(t * 2.3);
  const k = to([1, -1, 11])[2] * where.size;
  wing(ctx, to, 1, { from, flex, k, tone: DARK, begin: 0.07, more: [sh(1990, 1130, 1330, 700, '#0e1246', 0.95), sh(1180, 700, 1330, 830, '#c9867c', 0.35)] });
  const [x, y, px] = to([-5.4, 0.1 + flex, 19.9]);
  halo(ctx, x, y, 2.4 * px, '#8dffd6', 0.9);
  form(ctx, circlePts(x, y, 0.2 * px, 16), P.g0);
}
