// Deeper in the house: the long dark corridor to your daughter's door, and the stairs from the side
import { blob, clamp, form, halo, limb, mix, mixHex, P, rgba, s2, scaled, sh } from '../../../../bausatz/index.mjs';
import { box, grid, inLight, joints, onto, openRoom, paintSurface, patch, smooth } from './home_stage.mjs';
import { leafMap } from './home_door.mjs';
import { GLOW } from './home_light.mjs';

// ── the corridor ──
const HIGH = 5.6;
const [WEST, EAST] = [-1.45, 1.45];
const NEAR = -21;
const CHILD = { x: 0.05, width: 1.9, height: 4.5, handle: 1.02, sign: 1.42, casing: 0.17 }; // her door, hinge left, it opens into her room
const WINDOW = { Z: [-8.4, -5.7], y: [1.3, 4.3] }; // in the wall on the right, the moon shines through it
const DOORS = [[WEST, -2.6], [EAST, -3.1], [WEST, -11.6]]; // shut doors on both sides: wall, Z of their far edge
const VIEWS = {
  far: { x: 0.35, h: 1.42, d: 19.5, yh: 588, f: 2200, cx: 1130 },
  near: { x: 0.2, h: 1.42, d: 11.6, yh: 640, f: 2200 },
};
const END = { side: 'back', at: 0, u: [WEST, EAST], v: [0, HIGH] };
const GROUND = { side: 'floor', at: 0, u: [WEST, EAST], v: [NEAR, 0] };
const TOP = { side: 'ceiling', at: HIGH, u: [WEST, EAST], v: [NEAR, 0] };
const SIDES = [{ side: 'left', at: WEST, u: [NEAR, 0], v: [0, HIGH] }, { side: 'right', at: EAST, u: [NEAR, 0], v: [0, HIGH] }];
const PLANES = [END, TOP, ...SIDES, GROUND];
export const CORRIDOR = { width: EAST - WEST, height: HIGH, door: CHILD, window: WINDOW };

/** Moonlight through the window on the right: 1 where it lands, 0 beside it and behind the bars */
function moon([x, y, Z]) {
  const way = EAST - x;
  const [up, along] = [y + 0.62 * way, Z - 0.22 * way];
  const [u, v] = [(along - WINDOW.Z[0]) / (WINDOW.Z[1] - WINDOW.Z[0]), (up - WINDOW.y[0]) / (WINDOW.y[1] - WINDOW.y[0])];
  if (way < 0.02 || u < 0 || u > 1 || v < 0 || v > 1) return 0;
  const bar = Math.min(Math.abs(u - 0.5) * 1.9, Math.abs(v - 0.36) * 2.8, Math.abs(v - 0.7) * 2.8);
  return smooth(0.03, 0.07, bar) * smooth(0, 0.05, Math.min(u, v, 1 - u, 1 - v));
}

/** The corridor in its own light: walls, boards, doors, window */
function paintCorridor(ctx, S, L) {
  const deep = L.wall[0][1];
  const air = (p) => 0.1 + 0.15 * Math.exp(-(((p[2] - mix(...WINDOW.Z, 0.5)) / 4.2) ** 2)) + 0.62 * moon(p); // the moon also fills the air around its window
  for (const [i, plane] of PLANES.entries()) paintSurface(ctx, S, plane, air, plane === GROUND ? L.floor : L.wall, { grain: 0.4, seed: 51 + i });
  for (const plane of [END, ...SIDES]) {
    form(ctx, patch(S, plane, plane.u[0], 0, plane.u[1], 1.0), rgba(deep, 0.3));
    for (const [v, strength] of [[1.0, 1.7], [0.18, 1]]) {
      form(ctx, patch(S, plane, plane.u[0], v - 0.07, plane.u[1], v), rgba(deep, 0.45));
      inLight(ctx, S, plane, (p) => strength * (air(p) + 0.1), (c) => form(c, patch(S, plane, plane.u[0], v - 0.02, plane.u[1], v), L.cool));
    }
  }
  grid(ctx, S, GROUND, { du: 0.26, gap: 0.014 }, { dark: deep, lit: L.cool, light: (p) => 0.05 + 0.8 * air(p) });
  form(ctx, patch(S, GROUND, -0.72, NEAR, 0.72, -0.9), rgba(L.wall[1][1], 0.5)); // runner
  inLight(ctx, S, GROUND, (p) => 0.18 + 1.2 * air(p), (c) => { for (const s of [-1, 1]) form(c, patch(S, GROUND, s * 0.6 - 0.02, NEAR, s * 0.6 + 0.02, -0.9), L.cool); });
  // shut doors on both sides, seen at a slant
  for (const [x, Z] of DOORS) {
    const plane = SIDES[x < 0 ? 0 : 1];
    const piece = (z0, y0, z1, y1) => patch(S, plane, Z - 1.9 + z0, y0, Z - 1.9 + z1, y1);
    form(ctx, piece(-0.16, 0, 2.06, 4.66), mixHex(L.wall[1][1], L.casing[1], 0.35));
    form(ctx, piece(0, 0, 1.9, 4.5), deep);
    form(ctx, piece(0.05, 0, 1.85, 4.46), mixHex(L.door.dark, L.door.base, 0.45), sh(S.X(x, Z - 1.9), 0, S.X(x, Z), 0, deep, 0.8));
    for (const [y0, y1] of [[0.3, 1.9], [2.2, 4.2]]) { form(ctx, piece(0.32, y0, 1.58, y1), rgba(deep, 0.75)); form(ctx, piece(0.38, y0, 1.58, y0 + 0.06), rgba(L.door.lit, 0.5)); }
    const [bx, by] = onto(S, plane, Z - 1.9 + (x < 0 ? 0.2 : 0.2), 1.02);
    const r = 0.045 * S.k(Z - 1.7);
    form(ctx, (q) => q.arc(bx, by, r, 0, 7), L.brass[0], sh(bx + (x < 0 ? 1 : -1) * r, by - r, bx, by + 0.2 * r, L.brass[1]));
  }
  // the window itself, a bright sliver between two curtains of shade
  const pane = (z0, y0, z1, y1) => patch(S, SIDES[1], mix(...WINDOW.Z, z0), mix(...WINDOW.y, y0), mix(...WINDOW.Z, z1), mix(...WINDOW.y, y1));
  form(ctx, pane(-0.12, -0.08, 1.12, 1.06), L.casing[1]);
  for (const [z0, z1] of [[0, 0.48], [0.52, 1]]) for (const [y0, y1] of [[0, 0.345], [0.375, 0.685], [0.715, 1]]) form(ctx, pane(z0, y0, z1, y1), L.pane[2][1], sh(0, S.Y(WINDOW.y[0], -6), 0, S.Y(WINDOW.y[1], -6), L.pane[3][1]));
}

const LAMP = [0.75, 2.6, 3.4]; // the night lamp in her room
const [LEFT, RIGHT] = [CHILD.x - CHILD.width / 2, CHILD.x + CHILD.width / 2];
/** Her light on everything outside the door: a wedge on the floor, a warm breath on the walls. gap = where the leaf ends */
const paintWarmth = (glow, gap) => (ctx, S) => {
  const colour = GLOW[glow].map(([, c]) => c);
  const beam = ([x, y, Z]) => { // straight light past the edge of the leaf
    const s = -Z / (LAMP[2] - Z);
    const [through, height] = [x + (LAMP[0] - x) * s, y + (LAMP[1] - y) * s];
    const soft = 0.012 + 0.05 * s;
    return height > CHILD.height ? 0 : smooth(gap - soft, gap + soft, through) * (1 - smooth(RIGHT - soft, RIGHT + soft, through)) / (1 + (-Z / 4.2) ** 1.6);
  };
  const breath = ([x, y, Z]) => { // light that comes back from the floor and the frame
    const [a, b] = [Math.hypot(Math.max(gap - x, 0, x - RIGHT), Math.max(0, y - CHILD.height) * 0.7, Z), Math.hypot(x - RIGHT, y * 0.55, Z + 0.8)];
    return 0.5 * Math.exp(-a / 0.42) + 0.2 * Math.exp(-b / 0.9);
  };
  const stops = [[0, colour[1], 0], [0.05, colour[1], 0], [0.2, colour[1], 0.55], [0.42, mixHex(colour[2], colour[1], 0.2), 0.85], [0.7, mixHex(colour[2], colour[3], 0.8), 0.95], [1, colour[4], 1]];
  for (const [i, plane] of PLANES.entries()) paintSurface(ctx, S, plane, (p) => clamp((plane === GROUND ? beam(p) : 0) + breath(p)), stops, { grain: 0.65, step: 3, seed: 61 + i });
  inLight(ctx, S, GROUND, beam, (c) => { joints(c, S, GROUND, { du: 0.26, gap: 0.016 }); c.fillStyle = rgba(colour[1], 0.7); c.fill(); });
};

/**
 * What hangs on her door: a drawing of a big yellow person and a small one, hand in hand under a sun. She painted it.
 * Origin = the nail, one unit = one metre, the sheet is .62 wide. swing -1..1, lit 0..1 = how much light falls on it, shade = colour of the dark
 */
export function childSign(ctx, { swing = 0, lit = 0.6, shade = '#141d58' } = {}) {
  const tint = (colour) => mixHex(shade, colour, 0.28 + 0.72 * lit);
  const crayon = (colour, points, size = 0.012) => form(ctx, (q) => blob(q, limb(points, points.map((_, i) => size * (1 + 0.25 * Math.sin(i * 2.3))), 26)), tint(colour));
  ctx.save();
  ctx.rotate(0.07 * swing);
  crayon('#c9b48a', [[-0.2, 0.2], [-0.07, 0.07], [0, 0.0], [0.08, 0.08], [0.2, 0.2]], 0.006);
  form(ctx, [[-0.3, 0.195], [0.312, 0.215], [0.305, 0.665], [-0.312, 0.65]], rgba(shade, 0.5));
  form(ctx, [[-0.31, 0.18], [0.305, 0.2], [0.298, 0.65], [-0.318, 0.635]], tint(P.paper), sh(-0.33, 0.6, 0.1, 0.35, tint('#c9b48a'), 0.6));
  for (const [x, y] of [[-0.19, 0.195], [0.19, 0.21]]) form(ctx, (q) => q.arc(x, y, 0.014, 0, 7), tint('#8a94c8'));
  // sun, ground, big one, small one
  form(ctx, (q) => blob(q, [[0.165, 0.265], [0.235, 0.25], [0.262, 0.305], [0.215, 0.352], [0.155, 0.33]]), tint(P.g2));
  for (const a of [1.7, 2.35, 3.0, 3.7]) crayon(P.g3, [[0.208 + Math.cos(a) * 0.075, 0.3 + Math.sin(a) * 0.075], [0.208 + Math.cos(a) * 0.115, 0.3 + Math.sin(a) * 0.115]], 0.008);
  crayon(P.sky, [[-0.29, 0.585], [-0.14, 0.565], [0.0, 0.59], [0.14, 0.57], [0.28, 0.59]], 0.013);
  form(ctx, (q) => blob(q, [[-0.15, 0.34, 1], [-0.075, 0.335, 1], [-0.045, 0.49], [-0.03, 0.53, 1], [-0.2, 0.535, 1], [-0.175, 0.45]]), tint(P.coat));
  crayon('#3b2f6e', [[-0.143, 0.53], [-0.143, 0.572]], 0.011); crayon('#3b2f6e', [[-0.085, 0.53], [-0.083, 0.57]], 0.011);
  form(ctx, (q) => blob(q, [[-0.15, 0.27], [-0.112, 0.235], [-0.072, 0.268], [-0.082, 0.318], [-0.138, 0.32]]), tint('#d79a6a'));
  crayon('#3b2f6e', [[-0.158, 0.262], [-0.112, 0.227], [-0.066, 0.262]], 0.014);
  crayon(P.coat, [[-0.06, 0.4], [-0.005, 0.455], [0.028, 0.472]], 0.013); crayon(P.coat, [[-0.165, 0.38], [-0.22, 0.44]], 0.013);
  form(ctx, (q) => blob(q, [[0.05, 0.45, 1], [0.098, 0.45, 1], [0.128, 0.545, 1], [0.022, 0.545, 1]]), tint(P.lilac));
  crayon('#3b2f6e', [[0.06, 0.545], [0.06, 0.578]], 0.008); crayon('#3b2f6e', [[0.092, 0.545], [0.092, 0.578]], 0.008);
  form(ctx, (q) => blob(q, [[0.045, 0.415], [0.075, 0.388], [0.106, 0.415], [0.095, 0.452], [0.054, 0.452]]), tint('#d79a6a'));
  crayon('#8a5a2c', [[0.036, 0.43], [0.05, 0.392], [0.076, 0.38], [0.1, 0.392], [0.114, 0.43]], 0.01);
  crayon(P.lilac, [[0.05, 0.475], [0.03, 0.478]], 0.009);
  form(ctx, (q) => q.arc(0, 0, 0.014, 0, 7), tint(P.g3));
  ctx.restore();
}

/**
 * corridor({ view, cam, light, open, glow, sign, swing }): one-point view down the dark corridor to your daughter's door
 * view: 'far' the door small and right of the middle, calm wall on the left · 'near' the door as high as the picture
 * light: 'night' (default) or any other · open 0..1 how far her door stands open, .16 = ajar · glow = colour of her night lamp: 'amber' | 'gold' | 'dark' · sign false = no drawing, swing -1..1 it swings
 * → { S, L, at, back(ctx, t, through), front(ctx) }. through(ctx) draws what stands in her room, clipped to the opening
 *   at.you, at.giant { x, y, h } in front of her door · at.sign, at.handle, at.threshold { x, y, k } · at.door { x0, y0, x1, y1 } · at.point(x, y, Z) any spot, Z = 0 at the end wall
 */
export function corridor({ view = 'far', cam = {}, light = 'night', open = 0.16, glow = 'amber', sign = true, swing = 0 } = {}) {
  const room = openRoom('corridor', VIEWS, { view, cam, light });
  const { S, L, figure, point } = room;
  const k = S.k(0);
  const leaf = leafMap(S, { open, x: CHILD.x, width: CHILD.width });
  const [X, Y] = [(x) => S.X(x, 0), (y) => S.Y(y, 0)];
  const wall = (x0, y0, x1, y1) => patch(S, END, x0, y0, x1, y1);
  const spot = ([x, y]) => ({ x, y, k });
  const shine = clamp(open / 0.08);
  const colour = GLOW[glow].map(([, c]) => c);
  const quad = (u0, v0, u1, v1) => [leaf(u0, v1), leaf(u1, v1), leaf(u1, v0), leaf(u0, v0)];
  return {
    S, L,
    at: {
      you: figure(-0.35, -2.6, 1.75), giant: figure(0, -3.2, 5.25), child: figure(0.55, 0.9, 1.1),
      sign: spot(leaf(CHILD.width / 2, CHILD.sign)), handle: spot(leaf(CHILD.width - 0.16, CHILD.handle, 0.06)), threshold: point(CHILD.x, 0, 0),
      door: { x0: X(LEFT), y0: Y(CHILD.height), x1: X(RIGHT), y1: Y(0) }, point,
    },
    back(ctx, t = 0, through = null) {
      room.paint(ctx, 'dark', PLANES, paintCorridor);
      if (open > 0) {
        ctx.save();
        ctx.globalAlpha *= shine;
        const gap = Math.round(clamp(open / 0.3) * 4) / 4; // the warm painting in a few widths, the leaf itself moves stepless
        const edge = LEFT + CHILD.width * Math.cos(0.3 * gap * 1.42) - 0.02;
        room.paint(ctx, `warm ${glow} ${gap}`, PLANES, paintWarmth(glow, edge));
        ctx.restore();
      }
      const [dark, base, bright] = L.casing;
      const c = CHILD.casing;
      const lamp = mixHex(bright, colour[3], shine);
      form(ctx, wall(LEFT - c, 0, RIGHT + c, CHILD.height + c), mixHex(dark, base, 0.4), sh(X(RIGHT + c), 0, X(RIGHT - 0.3), 0, mixHex(base, lamp, 0.4 * shine), 0.9));
      form(ctx, wall(LEFT, 0, RIGHT, CHILD.height), colour[3], (q) => {
        sh(X(RIGHT), Y(0), X(LEFT), Y(3.4), colour[4])(q);
        if (glow === 'dark' || shine < 1) { q.globalAlpha *= 1 - shine; q.fillStyle = L.wall[0][1]; q.fillRect(-300, -300, 2600, 1800); }
        through?.(q);
      });
      form(ctx, wall(RIGHT, 0, RIGHT + 0.035, CHILD.height), mixHex(base, lamp, shine)); // the frame catches her light
      // the leaf: pale paint, two panels, a round knob, her drawing
      const tone = [mixHex(L.wall[0][1], L.white[0], 0.45), mixHex(L.wall[1][1], L.white[1], 0.42), mixHex(L.white[1], L.cool, 0.4)];
      const w = CHILD.width;
      form(ctx, quad(0, 0, w, CHILD.height), tone[1], sh(leaf(w * 1.05, 0)[0], 0, leaf(w * 0.3, 0)[0], 0, tone[0], 0.95), sh(0, Y(CHILD.height), 0, Y(2.6), tone[0], 0.7));
      for (const [v0, v1] of [[0.32, 1.02 - 0.12], [1.95, 4.12]]) {
        form(ctx, quad(0.3, v0, w - 0.3, v1), tone[0]);
        form(ctx, quad(0.36, v0 + 0.055, w - 0.3, v1 - 0.06), tone[1], sh(0, leaf(0, v1)[1], 0, mix(leaf(0, v1)[1], leaf(0, v0)[1], 0.5), tone[0], 0.9));
        form(ctx, quad(0.3, v0, w - 0.3, v0 + 0.05), tone[2]);
      }
      form(ctx, [leaf(w, CHILD.height), leaf(w, CHILD.height, -0.06), leaf(w, 0, -0.06), leaf(w, 0)], mixHex(tone[2], colour[3], shine));
      form(ctx, quad(w - 0.02, 0, w, CHILD.height), mixHex(tone[2], colour[3], 0.75 * shine));
      const [hx, hy] = leaf(w - 0.16, CHILD.handle, 0.05);
      form(ctx, (q) => q.arc(hx, hy, 0.055 * k, 0, 7), L.brass[1], sh(hx - 0.05 * k, hy - 0.05 * k, hx + 0.02 * k, hy + 0.01 * k, L.brass[2]));
      if (sign) {
        const [sx, sy] = leaf(w / 2, CHILD.sign, 0.02);
        ctx.save();
        ctx.translate(sx, sy - 0.02 * k);
        ctx.scale(k * Math.cos(open * 1.42), k);
        childSign(ctx, { swing, lit: 0.45 + 0.25 * shine, shade: L.wall[1][1] });
        ctx.restore();
      }
      if (open > 0) halo(ctx, X(RIGHT - 0.08), Y(2), 2.4 * k, colour[3], 0.32 * shine);
      rabbit(ctx, X(RIGHT + 0.24), Y(0) + 0.045 * k, 0.4 * k, L, shine, colour[4]);
    },
    /** The doorway you look through, close to the lens: it cuts the picture on the right */
    front(ctx) {
      const Z = -S.d + 3.1;
      const m = S.k(Z);
      const x = S.X(view === 'far' ? 1.02 : 1.12, Z);
      form(ctx, box(x, -20, W_EDGE, 1100), mixHex(L.wall[0][1], P.ink, 0.3), sh(x + 0.06 * m, 0, x + 0.5 * m, 0, P.ink));
      form(ctx, box(x, -20, x + 0.17 * m, 1100), mixHex(L.wall[0][1], L.casing[0], 0.8), sh(x - 0.01 * m, 0, x + 0.1 * m, 0, mixHex(L.casing[1], L.cool, 0.35), 0.9));
      form(ctx, box(x + 0.17 * m, -20, x + 0.18 * m, 1100), P.ink);
    },
  };
}
const W_EDGE = 1960;

/** Her cloth rabbit, left behind against the wall. x, y = where it sits, h px to the top of the head, warm 0..1 = light from the door on its left side */
export function rabbit(ctx, x, y, h, L, warm = 0, glow = P.g1) {
  const [shade, body, edge] = [mixHex(L.cloth[0], L.shadow, 0.35), mixHex(L.cloth[0], L.cloth[1], 0.6), mixHex(L.cloth[1], glow, 0.25 + 0.75 * warm)];
  scaled(ctx, x, y, h / 100, (c) => {
    const part = (points, from = -30, to = 30) => form(c, (q) => blob(q, points), body, sh(from - 4, 0, mix(from, to, 0.5), 0, edge, 0.95), sh(to + 4, 0, mix(from, to, 0.62), 0, shade));
    form(c, (q) => q.ellipse(10, 0, 46, 5, 0, 0, 7), rgba(L.wall[0][1], 0.6));
    part(limb([[-9, -90], [-15, -118], [-13, -146]], [7, 9.5, 6], 20), -26, -2); // one ear up, one hangs
    part(limb([[9, -91], [21, -112], [35, -106], [40, -88]], [7, 8.5, 9, 6], 24), 4, 46);
    part([[-19, 0, 1], [-24, -22], [-14, -52], [14, -52], [24, -22], [19, 0, 1]], -24, 24);
    part(limb([[-14, -46], [-27, -30], [-25, -14]], [6.5, 7, 7], 20), -34, -16);
    part(limb([[14, -46], [27, -30], [26, -14]], [6.5, 7, 7], 20), 16, 34);
    part([[-24, -74], [-15, -96], [14, -96], [24, -74], [13, -52], [-13, -52]], -24, 24);
    part([[-34, -10], [-21, -20], [-8, -10], [-10, 0, 1], [-32, 0, 1]], -34, -8);
    part([[8, -10], [21, -20], [34, -10], [32, 0, 1], [10, 0, 1]], 8, 34);
    for (const s of [-1, 1]) form(c, (q) => q.arc(s * 9, -76, 2.4, 0, 7), P.ink);
    form(c, (q) => blob(q, [[-3.5, -69], [3.5, -69], [0, -64.5]]), P.ink);
  });
}

// ── the stairs from the side ──
const STEP = { rise: 0.19, run: 0.29, first: 1.95, count: 25 }; // step i ends at x = first − i · run, its tread is (i + 1) · rise high
const STAIR_VIEWS = { side: { x: 0, h: 1.3, d: 10.2, yh: 600, f: 2200 }, foot: { x: 0.95, h: 1.0, d: 6.2, yh: 610, f: 2200 } };
const BACK = { side: 'back', at: 1.25, u: [-9, 3.3], v: [0, 9] };
const BOARDS = { side: 'floor', at: 0, u: [-9, 3.3], v: [-9.4, 1.25] };
const FRONT_WALL = { side: 'right', at: 3.3, u: [-9.4, 1.25], v: [0, 9] };
const FLIGHT = { side: 'back', at: 0, u: [-9, STEP.first], v: [0, 9] };
const RAIL = { side: 'back', at: -0.12, u: [-9, 2.6], v: [0, 9] };
const riser = (x) => ((STEP.first - x) / STEP.run + 1) * STEP.rise; // height of the line along the noses
/** The family on the wall: x, w, h in metres, `who` = one of the silhouettes below. Their middles follow the stairs. */
const FAMILY = [
  { x: -4.05, w: 0.62, h: 0.5, who: 'pair' }, { x: -3.2, w: 0.44, h: 0.58, who: 'bun' }, { x: -2.42, w: 0.6, h: 0.74, who: 'hat' }, { x: -1.55, w: 0.5, h: 0.44, who: 'dog' },
  { x: -0.72, w: 0.62, h: 0.8, who: 'coat' }, { x: 0.12, w: 0.46, h: 0.56, who: 'child' }, { x: 0.92, w: 0.66, h: 0.52, who: 'three' }, { x: 1.72, w: 0.44, h: 0.6, who: 'one' },
];
const centre = ({ x }, i) => riser(x) + 1.52 + (i % 2 ? 0.1 : -0.04);
/** Low light through the window above the front door, across the wall: two bright bands with a bar between them */
function lowLight([x, y]) {
  const height = y + (FRONT_WALL.at - x) * 0.62;
  const [u, v] = [(height - 3.62) / 1.55, (x + 9) / 12.3];
  if (u < 0 || u > 1 || v < 0) return 0;
  return smooth(0, 0.035, u) * smooth(0, 0.035, 1 - u) * smooth(0.012, 0.035, Math.abs(u - 0.52));
}
export const STAIRS = { ...STEP, pictures: FAMILY };

/** Heads and shoulders without faces, on a sheet from (-.5, -.5) to (.5, .5), y down */
function silhouette(ctx, who, colour) {
  const bust = (x, y, s, extra) => scaled(ctx, x, y, s, (c) => {
    form(c, (q) => blob(q, [[-0.42, 0.62, 1], [-0.4, 0.3], [-0.24, 0.12], [-0.09, 0.08], [0.09, 0.08], [0.24, 0.12], [0.4, 0.3], [0.42, 0.62, 1]]), colour);
    form(c, (q) => blob(q, [[-0.07, 0.16, 1], [0.07, 0.16, 1], [0.08, -0.02, 1], [-0.08, -0.02, 1]]), colour);
    form(c, (q) => q.ellipse(0, -0.12, 0.155, 0.19, 0, 0, 7), colour);
    extra?.(c);
  });
  const bob = (c) => form(c, (q) => blob(q, [[-0.2, 0.06], [-0.21, -0.18], [0, -0.35], [0.21, -0.18], [0.2, 0.06], [0.1, 0.05], [-0.1, 0.05]]), colour);
  const knot = (c) => form(c, (q) => q.arc(0, -0.36, 0.085, 0, 7), colour);
  const looks = {
    one: () => bust(0, 0.06, 0.92), bun: () => bust(0, 0.1, 0.9, knot), pair: () => { bust(-0.17, 0.02, 0.74); bust(0.2, 0.1, 0.68, bob); },
    hat: () => bust(0, 0.08, 0.9, (c) => { form(c, (q) => q.ellipse(0, -0.24, 0.32, 0.045, 0, 0, 7), colour); form(c, (q) => q.roundRect(-0.16, -0.44, 0.32, 0.2, 0.05), colour); }),
    child: () => bust(0, 0.2, 0.72, (c) => { for (const s of [-1, 1]) form(c, (q) => blob(q, limb([[s * 0.13, -0.2], [s * 0.27, -0.12], [s * 0.26, 0.04]], [0.04, 0.05, 0.02], 14)), colour); }),
    three: () => { bust(-0.27, 0.06, 0.62, bob); bust(0.27, 0.0, 0.66); bust(0, 0.24, 0.5, bob); },
    coat: () => bust(0, 0.05, 0.95, (c) => form(c, (q) => blob(q, [[-0.22, 0.2], [-0.24, -0.05], [-0.13, -0.32], [0.13, -0.32], [0.24, -0.05], [0.22, 0.2], [0, 0.3]]), colour)),
    dog: () => scaled(ctx, 0, 0.1, 0.9, (c) => {
      form(c, (q) => blob(q, [[-0.3, 0.6, 1], [-0.26, 0.2], [-0.12, 0.02], [0.14, 0.04], [0.26, 0.24], [0.28, 0.6, 1]]), colour);
      form(c, (q) => blob(q, [[-0.16, -0.02], [-0.12, -0.24], [0.06, -0.28], [0.17, -0.14], [0.36, -0.07], [0.35, 0.03], [0.14, 0.08], [0, 0.14]]), colour);
      form(c, (q) => blob(q, [[-0.1, -0.22], [-0.2, -0.16], [-0.24, 0.06], [-0.13, 0.08], [-0.05, -0.12]]), colour);
    }),
  };
  looks[who]();
}

function paintStairWall(ctx, S, L) {
  const deep = L.wall[0][1];
  const top = L.wall.length - 1;
  const air = (p) => 0.13 + 0.16 * clamp((p[0] + 6) / 9) ** 2;
  paintSurface(ctx, S, BACK, (p) => air(p) + 0.7 * lowLight(p), L.wall, { grain: 0.42, seed: 71 });
  const family = (c, [frame, paper, figure], lit) => FAMILY.forEach((picture, i) => {
    const y = centre(picture, i);
    const [x0, x1, y0, y1] = [picture.x - picture.w / 2, picture.x + picture.w / 2, y - picture.h / 2, y + picture.h / 2];
    const at = (a, b, e, d) => patch(S, BACK, a, b, e, d);
    if (!lit) form(c, at(x0 + 0.05, y0 - 0.07, x1 + 0.07, y1 - 0.05), rgba(deep, 0.65));
    form(c, at(x0, y0, x1, y1), frame, sh(S.X(x1, 1.25), 0, S.X(x0, 1.25), 0, mixHex(frame, lit ? L.key : L.cool, 0.4), 0.7));
    form(c, at(x0 + 0.05, y0 + 0.05, x1 - 0.05, y1 - 0.05), paper, (q) => {
      const k = S.k(1.25);
      scaled(q, S.X(picture.x, 1.25), S.Y(y, 1.25), Math.min(picture.w, picture.h) * 0.94 * k, (z) => silhouette(z, picture.who, figure));
    });
  });
  family(ctx, [mixHex(L.brass[0], L.shadow, 0.4), mixHex(L.wall[2][1], L.air, 0.35), mixHex(deep, L.wall[1][1], 0.4)], false);
  inLight(ctx, S, BACK, lowLight, (c) => family(c, [L.brass[1], mixHex(L.wall[top][1], P.paper, 0.45), mixHex(deep, L.wall[2][1], 0.35)], true), { grain: 0.3 });
  // floor and the wall with the front door, seen at a slant
  paintSurface(ctx, S, BOARDS, ([x, , Z]) => 0.13 + 0.16 * clamp((x + 4) / 7) ** 1.5 - 0.05 * clamp(-Z / 4), L.floor, { grain: 0.45, seed: 72 });
  grid(ctx, S, BOARDS, { dv: 0.3, gap: 0.018 }, { dark: deep, lit: L.cool, light: ([x]) => 0.16 + 0.2 * clamp((x + 5) / 9) });
  paintSurface(ctx, S, FRONT_WALL, () => 0.1, L.wall, { grain: 0.42, seed: 73 });
  const door = (z0, y0, z1, y1) => patch(S, FRONT_WALL, z0, y0, z1, y1);
  form(ctx, door(-2.9, 0, 0.62, 5.6), mixHex(L.casing[0], L.casing[1], 0.35));
  form(ctx, door(-2.64, 0, 0.36, 5.2), L.door.base, sh(S.X(3.3, -2.64), 0, S.X(3.3, 0.5), 0, L.door.dark, 0.95), sh(S.X(3.3, 0.36), 0, S.X(3.3, -1.2), 0, L.door.lit, 0.35));
  for (const [y0, y1] of [[0.36, 2.12], [2.48, 4.86]]) {
    form(ctx, door(-2.22, y0, -0.06, y1), rgba(L.door.dark, 0.9));
    form(ctx, door(-2.13, y0 + 0.09, -0.15, y1 - 0.09), mixHex(L.door.base, L.door.dark, 0.35));
    form(ctx, door(-2.22, y0, -0.06, y0 + 0.08), L.door.lit);
  }
  const [hx, hy] = onto(S, FRONT_WALL, 0.14, 1.05);
  const k = S.k(0.14);
  form(ctx, (q) => q.roundRect(hx - 0.03 * k, hy - 0.16 * k, 0.045 * k, 0.4 * k, 0.01 * k), L.brass[1]);
  form(ctx, (q) => blob(q, limb([[hx, hy], [hx + 0.05 * k, hy], [hx + 0.16 * k, hy + 0.015 * k]], [0.028 * k, 0.022 * k, 0.024 * k], 12)), L.brass[2]);
  form(ctx, patch(S, BACK, BACK.u[0], 0, BACK.u[1], 0.22), rgba(deep, 0.5));
}

/** Steps with the panelled wall under them */
function paintFlight(ctx, S, L) {
  const deep = L.wall[0][1];
  const [dark, wood] = L.wood;
  const at = (x, y) => S.pt(x, y, 0);
  const saw = [];
  for (let i = 0; i < STEP.count; i++) saw.push(at(STEP.first - i * STEP.run, i * STEP.rise), at(STEP.first - i * STEP.run, (i + 1) * STEP.rise));
  const far = STEP.first - STEP.count * STEP.run;
  const light = ([x]) => 0.09 + 0.12 * clamp((x + 5) / 8);
  form(ctx, [...saw, at(far, STEP.count * STEP.rise), at(far, 0), at(STEP.first, 0)], deep, (c) => {
    paintSurface(c, S, FLIGHT, light, L.wall, { grain: 0.42, seed: 74 });
    grid(c, S, { ...FLIGHT, v: [0.2, 9] }, { du: 0.58, gap: 0.03 }, { dark: deep, depth: 0.7, lit: L.cool, light: (p) => 1.6 * light(p) });
    form(c, patch(S, FLIGHT, FLIGHT.u[0], 0, STEP.first, 0.2), rgba(deep, 0.55));
  });
  // string board along the steps, then every tread with its lit nose
  const edge = (lift) => [at(STEP.first, Math.max(0, STEP.rise + lift)), at(far, riser(far) + lift)];
  form(ctx, [...saw, at(far, STEP.count * STEP.rise), at(far, riser(far) - 0.52), at(STEP.first - 0.5, 0), at(STEP.first, 0)], mixHex(dark, wood, 0.55), sh(...at(STEP.first, 1.2), ...at(STEP.first - 1.6, 0.6), wood, 0.8));
  form(ctx, [...edge(-0.5), ...edge(-0.53).reverse()].filter(([, y]) => y <= S.Y(0, 0)), mixHex(wood, L.cool, 0.35));
  const k = S.k(0);
  for (let i = 0; i < STEP.count; i++) {
    const [x, y] = [STEP.first - i * STEP.run, (i + 1) * STEP.rise];
    const lit = Math.max(0.16, lowLight([x - 0.15, y + 0.15]));
    form(ctx, [at(x + 0.035, y), at(x - STEP.run, y), at(x - STEP.run, y - 0.04), at(x + 0.035, y - 0.04)], mixHex(wood, dark, 0.2), sh(0, S.Y(y, 0), 0, S.Y(y, 0) + 0.05 * k, mixHex(mixHex(wood, L.cool, 0.5), L.key, lit)));
    form(ctx, [at(x + 0.03, y), at(x - STEP.run, y), at(x - STEP.run, y - 0.012), at(x + 0.03, y - 0.012)], mixHex(mixHex(wood, L.cool, 0.7), L.key, lit));
  }
}

const NEWEL = { x: STEP.first + 0.06, y: 0.81, r: 0.17 };
/** The banister in front: spindles, rail, and the curl it ends in */
function paintRail(ctx, S, L) {
  const at = (x, y) => S.pt(x, y, RAIL.at);
  const k = S.k(RAIL.at);
  const far = STEP.first - STEP.count * STEP.run;
  const rail = (lift) => [...Array.from({ length: 30 }, (_, i) => { const x = mix(far, STEP.first + 0.06, i / 29); return at(x, riser(x) + 0.86 + lift); })];
  const spiral = Array.from({ length: 40 }, (_, i) => { const a = Math.PI * (0.36 - 3.1 * (i / 39)); const r = NEWEL.r * (1 - 0.66 * (i / 39)); return at(NEWEL.x + Math.cos(a) * r, NEWEL.y + Math.sin(a) * r); }); // it runs on from the rail without a kink
  const draw = (c, [dark, body, lit]) => {
    for (let i = 0; i < STEP.count; i++) for (const part of [0.22, 0.72]) {
      const x = STEP.first - (i + part) * STEP.run;
      const [px, foot] = at(x, (i + 1) * STEP.rise);
      const [, head] = at(x, riser(x) + 0.84);
      form(c, box(px - 0.013 * k, head, px + 0.013 * k, foot), body, sh(px + 0.016 * k, 0, px - 0.006 * k, 0, lit));
    }
    const [nx, floor] = at(NEWEL.x, 0);
    const [, neck] = at(NEWEL.x, NEWEL.y - 0.15);
    form(c, [[nx - 0.052 * k, neck], [nx + 0.052 * k, neck], [nx + 0.066 * k, floor], [nx - 0.066 * k, floor]], body, sh(nx + 0.07 * k, 0, nx - 0.01 * k, 0, lit), sh(nx - 0.07 * k, 0, nx - 0.01 * k, 0, dark));
    form(c, box(nx - 0.085 * k, floor - 0.1 * k, nx + 0.085 * k, floor), body, sh(nx + 0.09 * k, 0, nx, 0, lit), sh(nx - 0.09 * k, 0, nx - 0.02 * k, 0, dark));
    form(c, (q) => blob(q, limb([...rail(0), ...spiral], [...Array(30).fill(0.037 * k), ...spiral.map((_, i) => 0.037 * k * (1 - 0.35 * (i / 39)))], 220), { k: 0.5 }), body);
    form(c, (q) => blob(q, limb([...rail(0.022), ...spiral.slice(0, 9)], [...Array(30).fill(0.012 * k), ...Array(9).fill(0.011 * k)], 160), { k: 0.5 }), lit);
    form(c, (q) => q.arc(...at(NEWEL.x, NEWEL.y), 0.045 * k, 0, 7), body, sh(nx + 0.05 * k, S.Y(NEWEL.y + 0.05, -0.12), nx - 0.01 * k, S.Y(NEWEL.y, -0.12), lit));
  };
  draw(ctx, [L.wall[0][1], mixHex(L.wood[0], L.wood[1], 0.7), mixHex(L.wood[1], L.cool, 0.55)]);
  inLight(ctx, S, RAIL, (p) => lowLight(p), (c) => draw(c, [L.wood[1], mixHex(L.wood[2], L.key, 0.35), L.key]), { grain: 0.3 });
}

/**
 * stairway({ view, cam, light }): the stairs from the side, they come down from the upper left to your front door on the right. The family hangs on the wall, low light falls across it.
 * view: 'side' the whole flight · 'foot' the last steps and the curl of the banister, close · light: 'evening' (default) or any other
 * → { S, L, at, back(ctx), front(ctx) }. Whoever is on the stairs stands between them, the banister is in front.
 *   at.step(i) { x, y, k } middle of tread i, 0 = the lowest · at.you, at.giant { x, y, h } on the floor · at.curl { x, y, r } the round end of the rail · at.pictures[i] { x, y, w, h, lit 0..1 } the family, the one with the lowest `lit` hangs in the shade
 */
export function stairway({ view = 'side', cam = {}, light = 'evening' } = {}) {
  const room = openRoom('stairway', STAIR_VIEWS, { view, cam, light });
  const { S, L, figure, point } = room;
  const [kb, kr] = [S.k(BACK.at), S.k(RAIL.at)];
  return {
    S, L,
    at: {
      step: (i) => point(STEP.first - (i + 0.5) * STEP.run, (i + 1) * STEP.rise, 0.35),
      you: figure(2.55, -0.5, 1.75), giant: figure(2.6, 0.2, 5.25),
      curl: { x: S.X(NEWEL.x, RAIL.at), y: S.Y(NEWEL.y, RAIL.at), r: NEWEL.r * kr },
      pictures: FAMILY.map((picture, i) => ({ x: S.X(picture.x, BACK.at), y: S.Y(centre(picture, i), BACK.at), w: picture.w * kb, h: picture.h * kb, lit: lowLight([picture.x, centre(picture, i)]) })),
    },
    back(ctx) {
      room.paint(ctx, 'wall', [BACK, FRONT_WALL, BOARDS], paintStairWall);
      room.paint(ctx, 'flight', [FLIGHT], paintFlight);
    },
    front(ctx) { room.paint(ctx, 'rail', [RAIL], paintRail); },
  };
}
