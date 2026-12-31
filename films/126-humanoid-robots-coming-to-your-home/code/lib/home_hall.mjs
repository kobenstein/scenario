// The hall behind your front door: stairs, hooks, floorboards. Its ceiling and its door have his size.
import { blob, clamp, form, halo, limb, mix, mixHex, P, rgba, s2, scaled, sh, spline } from '../../../../bausatz/index.mjs';
import { besides, box, floorShadow, grid, inLight, joints, NORMAL, openRoom, paintSurface, patch, smooth, throughOpening, tone } from './home_stage.mjs';
import { LEAF, leafMap, paintLeaf } from './home_door.mjs';
import { GLOW } from './home_light.mjs';
import { rings } from './home_rings.mjs';

const ROOM = { x: [-3.4, 4.7], back: 1.25, near: -13.6, ceiling: 6.45 };
const VIEWS = {
  hall: { x: 0.35, h: 1.55, d: 14.8, yh: 654, f: 2200 },
  door: { x: -0.55, h: 1.5, d: 4.25, yh: 470, f: 2200 },
  hooks: { x: 1.95, h: 1.5, d: 5.4, yh: 520, f: 2200 },
  gap: { x: -3, h: 1.55, d: 5.2, yh: 620, f: 2200, cx: 420 },
};
const STANDS = {
  hall: { you: [-1.25, 0.1], giant: [0, -1.5] },
  door: { you: [-2.05, 0.35], giant: [0, 2.2] },
  hooks: { you: [1.2, 0.2], giant: [0, 2.2] },
  gap: { you: [-2.72, -0.35], giant: [0.85, 8.25] },
};
const WALL = { side: 'back', at: ROOM.back, u: ROOM.x, v: [0, ROOM.ceiling] };
const FLOOR = { side: 'floor', at: 0, u: ROOM.x, v: [ROOM.near, ROOM.back] };
const CEILING = { side: 'ceiling', at: ROOM.ceiling, u: ROOM.x, v: [ROOM.near, ROOM.back] };
const LEFT = { side: 'left', at: ROOM.x[0], u: [ROOM.near, ROOM.back], v: [0, ROOM.ceiling] };
const RIGHT = { side: 'right', at: ROOM.x[1], u: [ROOM.near, ROOM.back], v: [0, ROOM.ceiling] };
const STAIRS = { side: 'left', at: -2.15, u: [ROOM.near, 0.7], v: [0, 9] };
const STEP = { rise: 0.19, run: 0.29, first: 0.25 };
const half = LEAF.width / 2;
const FAN = { x: [-half, half], y: LEAF.fan, Z: ROOM.back };
const DOORWAY = { x: [-half, half], y: [0, LEAF.fan[1]], Z: ROOM.back };
const HOOKS = { x: 2.35, y: 1.78, gap: 0.42, Z: ROOM.back - 0.04 };
const STAND = { x: 3.95, Z: 0.85 };
const AJAR = 0.3; // so far does the door open while the chain is on
const OUTSIDE = [0.7, 9.2, 9.5]; // where the light outside stands
/** Metres. ajar = the widest `open` while the chain is on */
export const HALL = { room: ROOM, stairs: { x: STAIRS.at, ...STEP }, hooks: HOOKS, stand: STAND, ajar: AJAR };

/** Colours of the hall while the door is open: its own dark corners, then the light from outside */
const flooded = (L, glow) => [
  [0, L.wall[0][1]], [0.16, L.wall[1][1]], [0.36, mixHex(L.wall[2][1], GLOW[glow][1][1], 0.3)],
  [0.56, mixHex(GLOW[glow][1][1], '#7d5a66', glow === 'gold' ? 0.4 : 0)], [0.76, GLOW[glow][2][1]], [0.9, GLOW[glow][3][1]], [1, GLOW[glow][4][1]],
];
/** How much light arrives where: from the window above the door, or from the open door */
function lightIn(open) {
  const fan = throughOpening(FAN, 4);
  const all = throughOpening(DOORWAY, 6);
  const amount = (p, normal) => (open ? tone(all(p, normal), 2.1) : tone(fan(p, normal), 9));
  const base = open ? 0.13 : 0.16;
  return { amount, base, wall: ([x, y]) => base + (open ? 0.42 * Math.exp(-besides(DOORWAY, x, y) / 1.5) : 0.36 * Math.exp(-besides(FAN, x, y) / 2.1)) };
}

const paintHall = (open, glow) => (ctx, S, L) => {
  const { amount, base, wall } = lightIn(open);
  const stops = open ? flooded(L, glow) : L.wall;
  const edge = open ? GLOW[glow][3][1] : L.cool;
  const deep = L.wall[0][1];
  paintSurface(ctx, S, WALL, wall, stops, { grain: 0.4, seed: 31 });
  for (const [plane, seed] of [[CEILING, 32], [LEFT, 33], [RIGHT, 34]]) paintSurface(ctx, S, plane, (p) => base + 0.84 * amount(p, NORMAL[plane.side]), stops, { grain: 0.4, seed });
  for (const plane of [WALL, LEFT, RIGHT]) { // boards up to your hip, with a rail
    const seen = (p) => 0.1 + (plane === WALL ? 0.9 * wall(p) : 0.8 * amount(p, NORMAL[plane.side]));
    form(ctx, patch(S, plane, plane.u[0], 0, plane.u[1], 1.16), rgba(deep, 0.34));
    grid(ctx, S, { ...plane, v: [0.2, 1.06] }, { du: 0.42, gap: 0.02 }, { dark: deep, depth: 0.7, lit: edge, light: seen });
    for (const [v, light] of [[1.16, 1.5], [0.2, 0.8]]) {
      form(ctx, patch(S, plane, plane.u[0], v - 0.1, plane.u[1], v), rgba(deep, 0.45));
      inLight(ctx, S, plane, (p) => clamp(light * seen(p) + 0.1), (c) => form(c, patch(S, plane, plane.u[0], v - 0.022, plane.u[1], v), edge));
    }
  }
  const floor = (p) => base + 0.9 * amount(p, NORMAL.floor);
  paintSurface(ctx, S, FLOOR, floor, open ? stops : L.floor, { grain: 0.45, seed: 35 });
  grid(ctx, S, FLOOR, { du: 0.3, gap: 0.016 }, { dark: deep, lit: edge, light: (p) => 0.08 + 0.6 * floor(p) });
  // runner
  const rug = (x0, x1, colour, alpha) => form(ctx, patch(S, FLOOR, x0, ROOM.near, x1, 0.55), rgba(colour, alpha));
  rug(-1.15, 1.15, L.wall[1][1], 0.66);
  for (const s of [-1, 1]) { rug(s * 0.98 - 0.035, s * 0.98 + 0.035, edge, 0.35); rug(s * 0.86 - 0.012, s * 0.86 + 0.012, edge, 0.3); }
};

/** The door-shaped light on the floor. Boards and runner stay visible in it. */
const paintSpill = (glow) => (ctx, S) => {
  const colour = GLOW[glow].map(([, c]) => c);
  const value = ([x, , Z]) => {
    const s = (ROOM.back - Z) / (OUTSIDE[2] - Z);
    const through = x + (OUTSIDE[0] - x) * s;
    const soft = 0.015 + 0.09 * s;
    return smooth(-half - soft, -half + soft, through) * (1 - smooth(half - soft, half + soft, through)) * (0.96 / (1 + ((ROOM.back - Z) / 6) ** 2));
  };
  const low = mixHex(colour[2], colour[1], 0.35);
  paintSurface(ctx, S, FLOOR, value, [[0, low, 0], [0.2, low, 0.75], [0.55, mixHex(colour[2], colour[3], 0.7), 0.95], [1, colour[4], 1]], { grain: 0.7, step: 3, seed: 37 });
  inLight(ctx, S, FLOOR, value, (c) => {
    const lay = (x0, x1, fill) => form(c, patch(S, FLOOR, x0, ROOM.near, x1, 0.55), fill);
    joints(c, S, FLOOR, { du: 0.3, gap: 0.02 });
    c.fillStyle = rgba(colour[1], 0.75);
    c.fill();
    lay(-1.15, 1.15, rgba(colour[1], 0.4));
    for (const s of [-1, 1]) { lay(s * 0.98 - 0.035, s * 0.98 + 0.035, colour[4]); lay(s * 0.86 - 0.012, s * 0.86 + 0.012, colour[4]); }
  });
};
/** Where a ray from the light outside past the point (x, Z) meets the floor line Z = to */
const past = (x, Z, to) => x + ((x - OUTSIDE[0]) * (Z - to)) / (OUTSIDE[2] - Z);

/** The staircase as we see it from the hall: a wall with steps, spindles and a rail. Step i lies at Z = first − i · run, height (i + 1) · rise. */
const paintStairs = (open, glow) => (ctx, S, L) => {
  const at = (Z, y) => S.pt(STAIRS.at, y, Math.max(Z, 0.4 - S.d));
  const { amount, base } = lightIn(open);
  const stops = open ? flooded(L, glow) : L.wall;
  const [dark, wood] = L.wood;
  const light = open ? GLOW[glow][3][1] : L.cool;
  const top = (Z) => ((STEP.first - Z) / STEP.run + 1) * STEP.rise;
  const end = Math.max(ROOM.near + 1, 0.5 - S.d);
  const slope = (lift, from = STEP.first + 0.12, to = end) => [at(from, top(from) + lift), at(to, top(to) + lift)];
  const seen = (p) => 0.75 * base + 0.8 * amount(p, NORMAL.left);
  // panelled wall under the stairs
  form(ctx, [at(STEP.first + 0.12, 0), ...slope(-0.2), at(end, 0)], stops[1][1], (c) => {
    paintSurface(c, S, STAIRS, seen, stops, { grain: 0.4, seed: 36 });
    grid(c, S, { ...STAIRS, v: [0.2, 9] }, { du: 0.58, gap: 0.024 }, { dark: L.wall[0][1], depth: 0.75, lit: light, light: seen });
    form(c, patch(S, STAIRS, STAIRS.u[0], 0, STAIRS.u[1], 0.2), rgba(L.wall[0][1], 0.5));
    inLight(c, S, STAIRS, (p) => 1.4 * seen(p), (q) => form(q, patch(S, STAIRS, STAIRS.u[0], 0.18, STAIRS.u[1], 0.2), light));
  });
  const glint = (Z) => clamp(0.18 + 1.5 * seen([STAIRS.at, 1.5, Z])); // things shine less the farther they are from the light
  for (let i = 0; i < 40; i++) { // steps: end grain with a lit nose
    const Z = STEP.first - i * STEP.run;
    if (Z < end) break;
    const y = (i + 1) * STEP.rise;
    form(ctx, [at(Z + 0.03, y), at(Z - STEP.run, y), at(Z - STEP.run, y - 0.35), at(Z + 0.03, y - 0.35)], mixHex(wood, dark, 0.45));
    form(ctx, [at(Z + 0.05, y), at(Z - STEP.run, y), at(Z - STEP.run, y - 0.035), at(Z + 0.05, y - 0.035)], mixHex(wood, light, 0.85 * glint(Z)));
  }
  const foot = STEP.first - (0.5 / STEP.rise - 1) * STEP.run; // where the lower edge of the string board leaves the floor
  form(ctx, [at(STEP.first + 0.05, 0), at(STEP.first + 0.05, top(STEP.first + 0.05) - 0.24), slope(-0.24)[1], slope(-0.5)[1], at(foot, 0)], dark);
  form(ctx, [...slope(-0.24), ...slope(-0.262).reverse()], wood, sh(...slope(-0.25)[0], ...at(-7, 4), light));
  // spindles, rail, newel
  for (let i = 1; i < 40; i++) {
    for (const part of [0.25, 0.75]) {
      const Z = STEP.first - (i + part) * STEP.run;
      if (Z < end) continue;
      const k = S.k(Z);
      const [x, foot] = at(Z, (i + 1) * STEP.rise);
      const [, head] = at(Z, top(Z) + 0.78);
      form(ctx, box(x - 0.017 * k, head, x + 0.017 * k, foot), dark, sh(x + 0.02 * k, 0, x - 0.006 * k, 0, mixHex(dark, light, glint(Z)), 1));
    }
  }
  form(ctx, [...slope(0.88), ...slope(0.77).reverse()], wood);
  form(ctx, [...slope(0.88), ...slope(0.855).reverse()], wood, sh(...slope(0.87)[0], ...at(-8, 5.5), light));
  const k = S.k(STEP.first + 0.1);
  const [nx, ny] = at(STEP.first + 0.1, 0);
  form(ctx, [[nx - 0.075 * k, ny], [nx - 0.06 * k, ny - 1.18 * k], [nx + 0.06 * k, ny - 1.18 * k], [nx + 0.075 * k, ny]], wood, sh(nx + 0.08 * k, 0, nx - 0.02 * k, 0, light, 0.9), sh(nx - 0.09 * k, 0, nx - 0.02 * k, 0, dark));
  form(ctx, (q) => q.arc(nx, ny - 1.25 * k, 0.1 * k, 0, 7), wood, sh(nx + 0.1 * k, ny - 1.3 * k, nx - 0.03 * k, ny - 1.22 * k, light), sh(nx - 0.12 * k, 0, nx - 0.02 * k, 0, dark));
};

// ── beside the door, in your size: one unit = one metre, origin on the floor ──
const hooks = (open, glow) => (L) => (ctx, S) => S.on(ctx, HOOKS.x, HOOKS.Z, (c) => {
  const [dark, wood] = L.wood;
  const light = open ? GLOW[glow][3][1] : L.cool;
  form(c, (q) => q.roundRect(-0.24, -HOOKS.y - 0.08, 1.74, 0.16, 0.02), rgba(L.wall[0][1], 0.6));
  form(c, (q) => q.roundRect(-0.22, -HOOKS.y - 0.09, 1.7, 0.15, 0.02), wood, sh(-0.3, -HOOKS.y - 0.1, 0.5, -HOOKS.y + 0.1, light, 0.7), sh(0, -HOOKS.y + 0.08, 0, -HOOKS.y, dark));
  for (let i = 0; i < 4; i++) {
    const x = i * HOOKS.gap;
    form(c, (q) => q.arc(x, -HOOKS.y - 0.015, 0.03, 0, 7), L.brass[0], sh(x - 0.03, -HOOKS.y - 0.04, x + 0.01, -HOOKS.y, L.brass[1]));
    form(c, (q) => blob(q, limb([[x, -HOOKS.y - 0.02], [x, -HOOKS.y + 0.06], [x - 0.035, -HOOKS.y + 0.095], [x - 0.07, -HOOKS.y + 0.05]], [0.014, 0.012, 0.012, 0.015], 16)), L.brass[1], sh(x - 0.08, 0, x, 0, L.brass[2]));
  }
  // your scarf and an old bag
  const scarf = [mixHex('#3f63c9', L.shadow, 0.6), mixHex('#3f63c9', L.air, 0.3), mixHex('#8fb0f4', light, 0.3)];
  form(c, (q) => blob(q, [[0.86, -1.7, 1], [0.97, -1.7, 1], [1.02, -1.2], [1.0, -0.74, 1], [0.87, -0.74, 1], [0.86, -1.2]]), scarf[0]);
  form(c, (q) => blob(q, [[0.77, -1.72, 1], [0.9, -1.74, 1], [0.93, -1.2], [0.92, -0.88, 1], [0.76, -0.88, 1], [0.76, -1.25]]), scarf[1], sh(0.73, 0, 0.86, 0, scarf[2], 0.8), sh(0.95, 0, 0.84, 0, scarf[0], 0.8));
  for (const y of [-0.94, -1.0, -1.06]) form(c, box(0.758, y, 0.922, y + 0.022), rgba(scarf[2], 0.8));
  for (const [x, colour] of [[1.41, dark], [1.11, mixHex(wood, L.brass[0], 0.5)]]) form(c, (q) => blob(q, limb([[1.245, -1.72], [mix(1.245, x, 0.5), -1.43], [x, -1.08]], [0.014, 0.014, 0.014], 12)), colour);
  form(c, (q) => q.roundRect(1.06, -1.14, 0.4, 0.44, 0.06), mixHex(wood, L.brass[0], 0.3), sh(1.04, 0, 1.22, 0, mixHex(L.brass[1], light, 0.4), 0.7), sh(1.48, -0.66, 1.2, -0.95, dark));
  form(c, (q) => q.roundRect(1.06, -1.14, 0.4, 0.16, 0.05), mixHex(wood, L.brass[0], 0.55), sh(1.04, 0, 1.3, 0, mixHex(L.brass[1], light, 0.4), 0.8));
});

/** The umbrella stand: umbrella, between(c), umbrella, then the stand in front. One unit = one metre, origin on the floor. L = colours of the light, edge = colour of the lit edges */
export function umbrellaStand(ctx, L, { edge = L.cool, between = null } = {}) {
  const [dark, wood] = L.wood;
  const umbrella = (x, tilt, own, turn) => scaled(ctx, x, -0.08, 1, (q) => {
    const [shade, body, lit] = [mixHex(own, L.shadow, 0.72), mixHex(own, L.air, 0.25), mixHex(own, edge, 0.55)];
    form(q, (z) => blob(z, [[-0.05, -0.74, 1], [0.05, -0.74, 1], [0.075, -0.3], [0.02, 0, 1], [-0.02, 0, 1], [-0.075, -0.3]]), body, sh(-0.09, 0, 0.0, 0, lit), sh(0.09, 0, 0.0, 0, shade));
    for (const s of [-0.4, 0.35]) form(q, (z) => blob(z, limb([[s * 0.09, -0.72], [s * 0.13, -0.32], [s * 0.05, -0.05]], [0.004, 0.006, 0.004], 16)), shade);
    form(q, (z) => z.roundRect(-0.072, -0.47, 0.144, 0.035, 0.015), lit);
    form(q, box(-0.009, -0.86, 0.009, -0.72), L.brass[0]);
    form(q, (z) => blob(z, limb([[0, -0.82], [0, -0.96], [turn * 0.045, -1.03], [turn * 0.1, -1.0], [turn * 0.105, -0.95]], [0.017, 0.018, 0.018, 0.018, 0.018], 24)), mixHex('#7d5230', L.shadow, 0.45), sh(-0.03, 0, 0.03, 0, mixHex('#c58a4c', edge, 0.4)));
  }, tilt);
  umbrella(0.1, 0.13, '#2f57bd', 1);
  between?.(ctx);
  umbrella(-0.09, -0.11, '#8f6126', -1);
  form(ctx, [[-0.2, -0.5], [0.2, -0.5], [0.165, 0], [-0.165, 0]], wood, sh(-0.21, 0, 0.0, 0, mixHex(wood, edge, 0.6)), sh(0.21, 0, 0.02, 0, dark));
  for (const y of [-0.34, -0.17]) form(ctx, box(-0.19 - y * -0.03, y, 0.19 - y * 0.03, y + 0.012), rgba(dark, 0.8));
  form(ctx, (q) => q.roundRect(-0.215, -0.525, 0.43, 0.05, 0.022), L.brass[1], sh(-0.2, 0, 0.1, 0, L.brass[2]));
}

/** Your yellow jacket on a hook, 1 m long. Origin at the hook, one unit = one metre. swing -1..1 = it was brushed in passing, L = colours of the light, edge = light on its left side, dark 0..1 = how deep it hangs in the shade */
export function jacketOnHook(ctx, L, { swing = 0, edge = L.key, dark = L.dim * 0.55 } = {}) {
  const [coat, lit, deep] = [mixHex(P.coat, L.shadow, dark), mixHex(P.coatLit, edge, 0.35), mixHex(P.coatDark, L.shadow, 0.25 + dark * 0.7)];
  ctx.save();
  ctx.rotate(0.12 * swing);
  const hem = 0.03 * swing;
  // back panel you see inside the collar, then the sleeves: they hang from sloping shoulders
  for (const s of [-1, 1]) {
    form(ctx, (q) => blob(q, limb([[s * 0.17, 0.17], [s * 0.245, 0.4], [s * 0.25, 0.62], [s * 0.235 + hem, 0.83]], [0.07, 0.082, 0.072, 0.062], 34)), mixHex(coat, deep, 0.35), sh(s * 0.34, 0, s * 0.22, 0, s < 0 ? lit : deep), sh(s * 0.12, 0.4, s * 0.24, 0.4, deep), sh(0, 0.92, 0, 0.7, deep, 0.8));
    form(ctx, [[s * 0.175 + hem, 0.79], [s * 0.3 + hem, 0.8], [s * 0.3 + hem, 0.835], [s * 0.175 + hem, 0.825]], deep);
  }
  const body = (q) => blob(q, [[-0.06, 0.05, 1], [0.06, 0.05, 1], [0.17, 0.12], [0.215, 0.24], [0.2, 0.55], [0.235 + hem, 0.98, 1], [0.02 + hem, 1.0], [-0.235 + hem, 0.98, 1], [-0.2, 0.55], [-0.215, 0.24], [-0.17, 0.12]]);
  form(ctx, body, coat, sh(-0.24, 0.3, -0.06, 0.34, lit), sh(0.24, 0.2, 0.03, 0.3, deep), sh(0, 1.04, 0, 0.66, deep, 0.8));
  // folds that fall from the hook, zip, pocket
  for (const [x, bend, long] of [[-0.09, -0.04, 0.6], [0.1, 0.05, 0.7], [0.03, 0.02, 0.45]]) form(ctx, (q) => blob(q, limb([[x * 0.4, 0.3], [x, 0.3 + long * 0.45], [x + bend + hem, 0.3 + long]], [0.004, 0.016, 0.003], 20)), deep);
  form(ctx, [[-0.005, 0.24], [0.006, 0.24], [0.012 + hem, 0.99], [-0.002 + hem, 0.99]], deep);
  for (const s of [-1, 1]) form(ctx, (q) => blob(q, limb([[s * 0.09, 0.62], [s * 0.165, 0.65]], [0.008, 0.008], 8)), deep);
  // hood, its loop on the hook
  form(ctx, (q) => blob(q, [[-0.105, 0.1], [-0.05, 0.035], [0.05, 0.035], [0.105, 0.1], [0.12, 0.22], [0.06, 0.33], [0, 0.36], [-0.06, 0.33], [-0.12, 0.22]]), coat, sh(-0.13, 0.05, 0.0, 0.14, lit), sh(0.13, 0.32, 0.0, 0.2, deep));
  form(ctx, (q) => blob(q, [[-0.06, 0.1], [0, 0.075], [0.06, 0.1], [0.07, 0.19], [0, 0.27], [-0.07, 0.19]]), deep, sh(0.07, 0.1, -0.02, 0.2, mixHex(deep, L.shadow, 0.5)));
  form(ctx, (q) => { q.ellipse(0, 0.012, 0.022, 0.04, 0, 0, 7); q.ellipse(0, 0.014, 0.012, 0.028, 0, 0, 7, true); }, deep);
  ctx.restore();
}

// ── chain ──
/** long = its length in metres, rail = where the slot begins and ends, metres from the lock side, post = how far beside the opening it is screwed to the casing */
export const CHAIN = { long: 0.87, rail: [0.64, 0.24], v: LEAF.chain, post: 0.13 };
/** Brass links along a line of points [[x, y], …], size = length of one link in px, brass = [dark, base, lit] */
export function chainLinks(ctx, line, size, brass = [P.g4, P.g3, P.g1]) {
  const path = spline(line, 80);
  const travelled = [0];
  for (let i = 1; i < path.length; i++) travelled.push(travelled[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  const total = travelled.at(-1);
  const count = Math.max(2, Math.round(total / (size * 0.72)));
  const at = (way) => {
    let i = 1;
    while (i < travelled.length - 1 && travelled[i] < way) i++;
    const u = clamp((way - travelled[i - 1]) / (travelled[i] - travelled[i - 1] || 1));
    return [mix(path[i - 1][0], path[i][0], u), mix(path[i - 1][1], path[i][1], u), Math.atan2(path[i][1] - path[i - 1][1], path[i][0] - path[i - 1][0])];
  };
  const [dark, base, lit] = brass;
  const ring = (q) => { q.roundRect(-54, -32, 108, 64, 32); q.roundRect(-33, -12, 66, 24, 12); };
  for (const frontal of [false, true]) { // every second link lies flat, the ones between them stand on edge
    for (let i = 0; i < count; i++) {
      if ((i % 2 === 0) !== frontal) continue;
      const [x, y, angle] = at(((i + 0.5) / count) * total);
      scaled(ctx, x, y, size / 100, (c) => {
        if (!frontal) {
          form(c, (q) => q.roundRect(-46, -10, 92, 20, 10), base, sh(0, -11, 0, 5, lit), sh(0, 12, 0, 0, dark));
          return;
        }
        c.beginPath();
        ring(c);
        c.clip('evenodd');
        c.fillStyle = base;
        c.fillRect(-60, -40, 120, 80);
        sh(0, -33, 0, 4, lit)(c);
        sh(0, 34, 0, 6, dark)(c);
      }, angle);
    }
  }
}

/** The chain between the post on the casing and its knob. on: 1 = at the far end of the rail … .35 = pulled back to the hole … 0 = hangs, swing −1..1 */
function drawChain(ctx, S, leaf, on, swing, brass) {
  const k = S.k(ROOM.back);
  const w = LEAF.width;
  const post = S.pt(-half - CHAIN.post, CHAIN.v + 0.02, ROOM.back - 0.03);
  const [dark, base, lit] = brass;
  const rail = (u0, v0, u1, v1, out = 0.02) => [leaf(u0, v1, out), leaf(u1, v1, out), leaf(u1, v0, out), leaf(u0, v0, out)];
  const [far, hole] = [w - CHAIN.rail[0], w - CHAIN.rail[1]];
  const [, middle] = leaf(w, CHAIN.v);
  form(ctx, rail(far - 0.05, CHAIN.v - 0.045, hole + 0.06, CHAIN.v + 0.045), base, sh(0, middle - 0.05 * k, 0, middle, lit), sh(0, middle + 0.05 * k, 0, middle + 0.01 * k, dark));
  form(ctx, rail(far, CHAIN.v - 0.011, hole, CHAIN.v + 0.011), P.ink);
  const [hx, hy] = leaf(hole, CHAIN.v, 0.02);
  form(ctx, (q) => q.arc(hx, hy, 0.024 * k, 0, 7), P.ink);
  const slide = clamp((on - 0.35) / 0.65);
  const drop = s2(clamp(1 - on / 0.35));
  const angle = mix(Math.atan2(hy - post[1], hx - post[0]), Math.PI / 2 + 0.35 * swing, drop);
  const radius = mix(Math.hypot(hx - post[0], hy - post[1]), CHAIN.long * k, drop);
  const knob = on >= 0.35 ? leaf(mix(hole, far, slide), CHAIN.v, 0.03) : [post[0] + Math.cos(angle) * radius, post[1] + Math.sin(angle) * radius];
  // what is left of its length hangs through
  const distance = Math.hypot(knob[0] - post[0], knob[1] - post[1]);
  const slack = Math.sqrt(Math.max(0, 0.375 * (CHAIN.long * k - distance) * Math.max(distance, 1)));
  const line = [0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => [mix(post[0], knob[0], u), mix(post[1], knob[1], u) + 4 * u * (1 - u) * slack]);
  form(ctx, (q) => q.roundRect(post[0] - 0.05 * k, post[1] - 0.075 * k, 0.1 * k, 0.15 * k, 0.02 * k), base, sh(0, post[1] - 0.08 * k, 0, post[1], lit), sh(0, post[1] + 0.08 * k, 0, post[1] + 0.02 * k, dark));
  chainLinks(ctx, line, 0.062 * k, brass);
  for (const [[x, y], r] of [[post, 0.024], [knob, 0.03]]) form(ctx, (q) => q.arc(x, y, r * k, 0, 7), base, sh(x - 0.02 * k, y - 0.025 * k, x + 0.01 * k, y + 0.01 * k, lit), sh(x + 0.02 * k, y + 0.03 * k, x, y, dark));
  return { post, knob, hole: [hx, hy] };
}

/** Light through the peephole: a thin cone from the hole to a spot in the room, both in px. from, to = half its width at both ends */
export function beam(ctx, [x0, y0], [x1, y1], { from = 6, to = 46, colour = P.g1, alpha = 0.8 } = {}) {
  if (alpha <= 0) return;
  const angle = Math.atan2(y1 - y0, x1 - x0);
  const [nx, ny] = [-Math.sin(angle), Math.cos(angle)];
  const cone = (grow) => [[x0 + nx * from * grow, y0 + ny * from * grow], [x1 + nx * to * grow, y1 + ny * to * grow], [x1 - nx * to * grow, y1 - ny * to * grow], [x0 - nx * from * grow, y0 - ny * from * grow]];
  const far = (u) => [mix(x0, x1, u), mix(y0, y1, u)];
  form(ctx, cone(1), rgba(colour, 0.13 * alpha), sh(x0, y0, ...far(1.3), colour, 0.42 * alpha));
  form(ctx, cone(0.5), null, sh(x0, y0, ...far(1.1), colour, 0.5 * alpha));
}

/** What stands outside the open door when nobody draws it: air full of light, a horizon, a mat */
function outdoors(ctx, S, glow) {
  const g = GLOW[glow].map(([, colour]) => colour);
  const [left, right] = [S.X(-half, ROOM.back), S.X(half, ROOM.back)];
  const [top, ground] = [S.Y(LEAF.height, ROOM.back), S.Y(0, 40)];
  form(ctx, box(left, top, right, ground), g[3], sh(0, ground, 0, mix(ground, top, 0.7), g[4]), sh(0, top - 40, 0, mix(top, ground, 0.55), mixHex(g[2], g[3], 0.45)));
  form(ctx, [S.pt(-half - 1, 0, ROOM.back), [left - 80, ground], [right + 80, ground], S.pt(half + 1, 0, ROOM.back)], g[2], sh(0, ground, 0, S.Y(0, ROOM.back), g[3]));
}

/**
 * hall({ view, cam, light, open, glow, chain, swing, handle, rim, ray, rayTo, jacket, rail, stand, edge, rung })
 * view: 'hall' the whole hall, stairs left, hooks right · 'door' close to the lock, peephole at (1180, 430) · 'hooks' jacket and umbrella stand beside the door · 'gap' from the left through the gap, for a door on its chain
 * light: see bath() · open 0..1 towards us, glow = colour of the light outside: 'gold' | 'amber' | 'moon' | 'cyan' | 'dark'
 * chain 1 on … .35 pulled back to the hole … 0 hangs, swing -1..1 while it hangs. From .35 up it stops the door at HALL.ajar · handle 0..1 pressed · rim 0..1 light in the cracks around the shut door
 * ray 0..1 light through the peephole, rayTo [x, y] px where it ends · jacket false = the hook is empty, or { swing } · rail false = no hooks on the wall, stand false = no umbrella stand · edge = another colour for the edge of the open leaf · rung = seconds since the bell rang
 * → { S, L, at, back(ctx, t, through), shadow(ctx, who, draw), front(ctx) }. through(ctx) draws who stands outside, clipped to the opening. front is empty: put something of your own there.
 *   at.you, at.giant { x, y, h } · at.handle, at.peephole, at.lock, at.post, at.knob, at.hook, at.stand, at.threshold, at.newel { x, y, k } · at.door { x0, y0, x1, y1 } · at.onLeaf(u, v, out) metres from the hinge → [x, y] · at.step(i) front edge of step i
 */
export function hall({ view = 'hall', cam = {}, light = 'night', open = 0, glow = 'gold', chain = 1, swing = 0, handle = 0, rim = 0, ray = 0, rayTo = null, jacket = true, rail = true, stand = true, edge = null, rung = null } = {}) {
  const room = openRoom('hall', VIEWS, { view, cam, light });
  const { S, L, point, figure } = room;
  const Z = ROOM.back;
  const k = S.k(Z);
  const stands = STANDS[view] ?? STANDS.hall;
  const stairs = view !== 'door' && S.x > STAIRS.at;
  if (chain >= 0.35) open = Math.min(open, AJAR);
  const flood = clamp(open * 1.6); // the hall turns from its own light to the light from outside
  const states = [[0, 1], [1, flood]].filter(([is, alpha]) => alpha > 0 && (is || flood < 1));
  const leaf = leafMap(S, { open, side: -1, into: -1, Z });
  const [X, Y] = [(x) => S.X(x, Z), (y) => S.Y(y, Z)];
  const wall = (x0, y0, x1, y1) => patch(S, WALL, x0, y0, x1, y1);
  const layers = (ctx, draw) => states.forEach(([is, alpha]) => { ctx.save(); ctx.globalAlpha *= alpha; draw(is); ctx.restore(); });
  const spot = ([x, y]) => ({ x, y, k });
  // the light on the floor: from the jamb on one side to the edge of the leaf on the other, as far as we can see
  const [lockX, lockZ] = [half - LEAF.width * Math.cos(open * 1.42), Z - LEAF.width * Math.sin(open * 1.42)];
  const way = [0, 0.8, 2, 4, 7, 11].filter((far) => lockZ - far > 0.4 - S.d).map((far) => lockZ - far);
  const wedge = [S.pt(-half, 0, Z), ...way.map((to) => S.pt(past(-half, Z, to), 0, to)), ...way.reverse().map((to) => S.pt(past(lockX, lockZ, to), 0, to)), S.pt(half, 0, Z)];
  const fixed = { post: S.pt(-half - CHAIN.post, CHAIN.v + 0.02, Z - 0.03), hole: leaf(LEAF.width - CHAIN.rail[1], CHAIN.v, 0.02) };

  function drawDoor(ctx, through) {
    const c = LEAF.casing;
    const [dark, base, bright] = L.casing;
    const outside = GLOW[glow];
    const warm = mixHex(bright, outside[3][1], flood);
    if (open > 0) form(ctx, wall(-half, 0, half, LEAF.height), outside[3][1], (q) => { outdoors(q, S, glow); through?.(q); });
    form(ctx, wall(-half, LEAF.height, half, LEAF.fan[1]), dark);
    const glass = L.glass.map((colour, i) => mixHex(colour, outside[3 + i][1], flood));
    for (const i of [0, 1, 2]) {
      const [x0, x1] = [-half + 0.1 + (i * (LEAF.width - 0.14)) / 3, -half + 0.04 + ((i + 1) * (LEAF.width - 0.14)) / 3];
      form(ctx, wall(x0, LEAF.fan[0], x1, LEAF.fan[1] - 0.06), glass[0], sh(0, Y(LEAF.fan[1] + 0.2), 0, Y(LEAF.fan[0] - 0.2), glass[1]));
    }
    form(ctx, wall(-half - c, 0, -half, LEAF.fan[1] + c), base, sh(X(-half - c), 0, X(-half + 0.05), 0, dark, 0.95));
    form(ctx, wall(half, 0, half + c, LEAF.fan[1] + c), base, sh(X(half + c), 0, X(half - 0.05), 0, dark, 0.95));
    form(ctx, wall(-half - c, LEAF.fan[1], half + c, LEAF.fan[1] + c), base, sh(0, Y(LEAF.fan[1] + c), 0, Y(LEAF.fan[1] - 0.1), dark, 0.95));
    for (const s of [-1, 1]) form(ctx, wall(s * half - (s < 0 ? 0.03 : 0), 0, s * half + (s > 0 ? 0.03 : 0), LEAF.fan[1]), mixHex(dark, warm, flood), sh(0, Y(LEAF.fan[1]), 0, Y(3), warm, 0.8));
    if (rung !== null) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-300, -300, 2600, 300 + Y(0));
      ctx.clip();
      rings(ctx, X(-2.32), Y(1.32), rung, { k });
      ctx.restore();
    }
    if (rim > 0 && open < 0.04) { // light in the cracks around the leaf
      ctx.save();
      ctx.globalAlpha *= rim * (1 - open / 0.04);
      const [glint, spill] = [outside[4][1], outside[3][1]];
      for (const side of [-1, 1]) {
        form(ctx, wall(Math.min(side * half, side * (half + 0.016)), 0, Math.max(side * half, side * (half + 0.016)), LEAF.height), glint);
        form(ctx, wall(Math.min(side * half, side * (half + 0.16)), 0, Math.max(side * half, side * (half + 0.16)), LEAF.height), null, sh(X(side * half), 0, X(side * (half + 0.16)), 0, spill, 0.5));
      }
      form(ctx, wall(-half, LEAF.height, half, LEAF.height + 0.016), glint);
      form(ctx, wall(-half, -0.02, half, 0.02), glint);
      form(ctx, [S.pt(-half, 0, Z), S.pt(half, 0, Z), S.pt(half + 0.25, 0, Z - 0.9), S.pt(-half - 0.25, 0, Z - 0.9)], null, sh(0, S.Y(0, Z) - 1, 0, S.Y(0, Z - 0.9), spill, 0.75));
      ctx.restore();
    }
    if (open > 0) { // light bursts through the gap: along the casing, over the wall, as a wedge on the floor
      const burst = smooth(0, 0.07, open) * (1 - 0.8 * smooth(0.3, 0.9, open));
      const reach = 0.3 + 2.4 * open;
      form(ctx, wall(-half - c, 0, -half, LEAF.fan[1] + c), null, sh(X(-half), 0, X(-half - c * 1.5), 0, mixHex(outside[3][1], outside[4][1], 0.5), burst));
      form(ctx, wall(-half - c - reach, 0, -half - c, LEAF.fan[1] + c), null, sh(X(-half - c), 0, X(-half - c - reach), 0, mixHex(outside[2][1], outside[3][1], 0.35), 0.85 * burst));
      form(ctx, wedge, null, (q) => {
        q.globalAlpha *= clamp(open * 8);
        room.paint(q, `spill ${glow}`, [FLOOR], paintSpill(glow));
      });
    }
    // the open leaf stands against the light: darker, with a glowing edge
    const tones = { dark: mixHex(L.door.dark, P.ink, 0.25 * flood), base: mixHex(L.door.base, L.door.dark, 0.45 * flood), lit: mixHex(L.door.lit, L.door.base, 0.45 * flood), brass: L.brass };
    paintLeaf(ctx, leaf, tones, { light: 1, handle, edge: edge ? mixHex(L.door.lit, edge, clamp(4 * flood)) : mixHex(L.door.lit, outside[3][1], flood) });
    drawChain(ctx, S, leaf, chain, swing, L.brass);
  }

  return {
    S, L,
    at: {
      you: figure(...stands.you, 1.75), giant: figure(...stands.giant, 5.25),
      handle: spot(leaf(LEAF.width - 0.2, LEAF.handle, 0.06)), peephole: spot(leaf(half, LEAF.peephole)),
      post: spot(fixed.post), lock: spot(fixed.hole), knob: spot(leaf(LEAF.width - mix(...[CHAIN.rail[1], CHAIN.rail[0]], clamp((chain - 0.35) / 0.65)), CHAIN.v, 0.03)),
      hook: point(HOOKS.x, HOOKS.y - 0.05, HOOKS.Z - 0.05), stand: point(STAND.x, 0, STAND.Z), threshold: point(0, 0, Z), newel: point(STAIRS.at, 1.25, STEP.first + 0.1),
      door: { x0: X(-half), y0: Y(LEAF.height), x1: X(half), y1: Y(0) },
      onLeaf: leaf,
      step: (i) => point(STAIRS.at - 0.55, (i + 1) * STEP.rise, STEP.first - i * STEP.run),
    },
    back(ctx, t = 0, through = null) {
      layers(ctx, (is) => room.paint(ctx, `room ${is ? glow : 'shut'}`, [WALL, CEILING, LEFT, RIGHT, FLOOR], paintHall(is, glow)));
      drawDoor(ctx, through);
      if (rail) layers(ctx, (is) => room.thing(`hooks ${is ? glow : 'shut'}`, { x: [2.05, 3.95], y: [0.6, 1.95], Z: HOOKS.Z }, hooks(is, glow)).draw(ctx));
      const edge = mixHex(L.cool, GLOW[glow][3][1], flood);
      if (jacket) S.on(ctx, HOOKS.x, HOOKS.Z - 0.05, (c) => jacketOnHook(c, L, { edge, swing: jacket.swing ?? 0 }), HOOKS.y - 0.03);
      if (stand) S.on(ctx, STAND.x, STAND.Z, (c) => umbrellaStand(c, L, { edge }));
      if (stairs) layers(ctx, (is) => room.paint(ctx, `stairs ${is ? glow : 'shut'}`, [STAIRS], paintStairs(is, glow)));
      if (ray > 0) {
        const [x, y] = leaf(half, LEAF.peephole);
        beam(ctx, [x, y], rayTo ?? [x - 1.05 * k, y + 1.9 * k], { from: 0.03 * k, to: 0.12 * k, alpha: ray, colour: GLOW[glow][4][1] });
        halo(ctx, x, y, 0.3 * k, GLOW[glow][3][1], 0.6 * ray);
        form(ctx, (q) => q.arc(x, y, 0.042 * k, 0, 7), mixHex(P.ink, P.g0, ray));
      }
    },
    /** The long shadow of whoever stands in the open door or in front of it: call it after back(), who = at.giant or at.you, draw(ctx) = the same figure once more */
    shadow(ctx, who, draw, alpha = 0.92) {
      if (open <= 0) return;
      const under = (c) => room.paint(c, `room ${glow}`, [FLOOR], paintHall(1, glow));
      const floor = patch(S, FLOOR, stairs ? STAIRS.at : ROOM.x[0], ROOM.near, ROOM.x[1], Z);
      form(ctx, wedge, null, (q) => form(q, floor, null, (c) => floorShadow(c, S, OUTSIDE, who, draw, { under, alpha: alpha * clamp(open * 6) })));
    },
    front() {},
  };
}
