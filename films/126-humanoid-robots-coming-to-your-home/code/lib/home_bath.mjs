// Your bathroom. The window and the ceiling have his size, everything you touch has yours.
import { blob, canvas, form, limb, mix, P, plate, prng, rgba, mixHex, scaled, sh } from '../../../../bausatz/index.mjs';
import { besides, block, box, grid, joints, mirrorImage, NORMAL, onto, openRoom, paintSurface, patch, smooth, throughOpening, tiles, tone } from './home_stage.mjs';
import { lightOf } from './home_light.mjs';

const ROOM = { x: [-9.5, 4.9], back: 1.25, near: -13.6, ceiling: 6.15 };
const WINDOW = { x: [0.56, 4.26], y: [0.14, 5.88], Z: ROOM.back, deep: 0.36 };
const TILE = 0.45;
const FLOOR_TILE = 0.9;
const TUB = { x: [2.78, 4.53], rim: 0.6, Z: [-4.98, -4.22], rail: 2.24 };
const COUNTER = { x: [-6, -1.55], y: [0, 0.88], Z: [-8, -7.38] };
const TOILET = { x: [-2.62, -2.4], Z: [-2.1, -1] };
export const BATH = { room: ROOM, window: WINDOW, tub: TUB, counter: COUNTER, toilet: TOILET };

const WALL = { side: 'back', at: ROOM.back, u: ROOM.x, v: [0, ROOM.ceiling] };
const PANE = { side: 'back', at: ROOM.back + WINDOW.deep, u: WINDOW.x, v: WINDOW.y };
const FLOOR = { side: 'floor', at: 0, u: ROOM.x, v: [ROOM.near, ROOM.back] };
const CEILING = { side: 'ceiling', at: ROOM.ceiling, u: ROOM.x, v: [ROOM.near, ROOM.back] };
const SIDE = { side: 'right', at: ROOM.x[1], u: [ROOM.near, ROOM.back], v: [0, ROOM.ceiling] };

const VIEWS = {
  eye: { x: 0, h: 1.55, d: 14.8, yh: 654, f: 2200 },
  tub: { x: 3.65, h: 1.3, d: 8.313, yh: 278, f: 2200 },
  shelf: { x: -2.1, h: 1.3, d: 10.9, yh: 481, f: 2200 },
  floor: { x: 1.85, h: 0.3, d: 6.6, yh: 850, f: 1080 },
};
/** Where he and you stand in each view: [X, Z, height of the ground] in metres */
const STANDS = {
  eye: { giant: [2.3, 0, 0], you: [-0.2, -3.9, 0] },
  tub: { giant: [2.3, 0, 0], you: [3.74, -4, -0.55] }, // you kneel
  shelf: { giant: [-3.2, -6.4, 0], you: [-0.86, -6.9, 0] },
  floor: { giant: [2.3, 0, 0], you: [0.15, -1.5, 0] },
};

const lamp = throughOpening(WINDOW, 5);
const wallJoints = { du: TILE, dv: TILE, gap: 0.016 };

function paintRoom(ctx, S, L) {
  // back wall: bright around the window, dark far away, a little of its colour where the light spills over the edge
  const wall = ([x, y]) => 0.14 + 0.86 * Math.exp(-besides(WINDOW, x, y) / 2.6) - 0.02 * Math.abs(y - 2.6);
  paintSurface(ctx, S, WALL, wall, L.wall, { grain: 0.34, seed: 1 });
  tiles(S, WALL, { du: TILE, dv: TILE, seed: 3 }, (outline, i, j, a, b) => form(ctx, outline, a > 0.5 ? rgba(L.cool, 0.05 * b) : rgba(L.wall[0][1], 0.14 * b)));
  paintSurface(ctx, S, WALL, ([x, y]) => 0.62 * Math.exp(-besides(WINDOW, x, y) / 0.42), [[0, L.pane[1][1], 0], [0.12, L.pane[1][1], 0], [1, L.pane[2][1], 0.9]], { grain: 0.8, seed: 8 });
  grid(ctx, S, WALL, wallJoints, { lit: L.cool, light: (p) => 0.08 + 0.75 * wall(p) });

  // ceiling and right wall
  paintSurface(ctx, S, CEILING, (p) => 0.05 + 0.8 * tone(lamp(p, NORMAL.ceiling), 3), L.wall, { grain: 0.34, seed: 2 });
  const side = (p) => 0.06 + 0.94 * tone(lamp(p, NORMAL.right), 3.4);
  paintSurface(ctx, S, SIDE, side, L.wall, { grain: 0.34, seed: 3 });
  grid(ctx, S, SIDE, wallJoints, { lit: L.cool, light: (p) => 0.7 * side(p) });

  // the window: a deep opening whose sides glow, milk glass, slim bars against the light
  const [w0, w1] = WINDOW.x;
  const [s0, s1] = WINDOW.y;
  const [z0, z1] = [WINDOW.Z, WINDOW.Z + WINDOW.deep];
  const rows = [s0, 1.6, 4.4, s1];
  const columns = [0, 1, 2, 3].map((i) => mix(w0, w1, i / 3));
  const [low, , bright, top] = L.pane.map(([, colour]) => colour);
  form(ctx, patch(S, WALL, w0, s0, w1, s1), bright);
  const pane = ([x, y]) => { // every pane is a little brighter towards its upper left edge
    const i = columns.findIndex((end) => x < end);
    const j = rows.findIndex((end) => y < end);
    const across = (x - columns[i - 1]) / (columns[i] - columns[i - 1]);
    const up = (y - rows[j - 1]) / (rows[j] - rows[j - 1]);
    return 1.02 - 0.3 * Math.hypot((x - 2.3) / 1.5, (y - 4.15) / 2.2) + 0.09 * (up - across) || 0;
  };
  paintSurface(ctx, S, PANE, pane, L.pane, { grain: 0.4, seed: 4 });
  const reveal = (a, b, colour, ...steps) => form(ctx, [S.pt(...a, z0), S.pt(...a, z1), S.pt(...b, z1), S.pt(...b, z0)], colour, ...steps);
  reveal([w1, s0], [w1, s1], bright, sh(0, S.Y(s1, z0), 0, S.Y(2, z0), low, 0.8));
  reveal([w0, s0], [w0, s1], bright);
  reveal([w0, s1], [w1, s1], low);
  reveal([w0, s0], [w1, s0], top);
  const bar = (x0, y0, x1, y1) => form(ctx, patch(S, PANE, x0, y0, x1, y1), L.bar);
  const rail = 0.07;
  bar(w0, s0, w0 + rail, s1); bar(w1 - rail, s0, w1, s1); bar(w0, s0, w1, s0 + rail); bar(w0, s1 - rail, w1, s1);
  for (const x of columns.slice(1, 3)) bar(x - 0.02, s0, x + 0.02, s1);
  for (const y of rows.slice(1, 3)) bar(w0, y - 0.02, w1, y + 0.02);

  // the wet floor
  const floor = (p) => 0.12 + 0.62 * tone(lamp(p, NORMAL.floor), 1.5);
  paintSurface(ctx, S, FLOOR, floor, L.wall, { grain: 0.34, seed: 5 });
  tiles(S, FLOOR, { du: FLOOR_TILE, dv: FLOOR_TILE, seed: 9 }, (outline, i, j, a, b) => form(ctx, outline, (i + j) % 2 ? rgba(L.wall[0][1], 0.34) : rgba(L.cool, 0.05 + 0.05 * b)));
  paintSurface(ctx, S, FLOOR, mirrored(S), L.wet, { grain: 0.55, step: 2, seed: 6 });
  grid(ctx, S, FLOOR, { du: FLOOR_TILE, dv: FLOOR_TILE, gap: 0.024 }, { depth: 0.62, lit: L.cool, light: (p) => 0.15 + 0.6 * floor(p) });
}

/** The window as the wet tiles show it: every tile lies a little differently, and the mirror gets softer with distance */
function mirrored(S) {
  const chance = new Map();
  const tilt = (i, j) => {
    const key = i * 1000 + j;
    if (!chance.has(key)) { const r = prng(31 + 977 * (i + 90) + 6151 * (j + 90)); r(); chance.set(key, [r() - 0.5, r() - 0.5, r()]); }
    return chance.get(key);
  };
  const inside = (a, b, soften, x) => smooth(a - soften, a + soften, x) * (1 - smooth(b - soften, b + soften, x));
  return ([x, , Z]) => {
    const [a, b, c] = tilt(Math.floor(x / FLOOR_TILE), Math.floor(Z / FLOOR_TILE));
    const share = (PANE.at - Z) / Math.max(0.3, Z + S.d);
    const wallX = x + (x - S.x) * share + a * 0.5 * Math.min(1, share * 2);
    const wallY = S.h * share + b * 0.6 * Math.min(2, share);
    const soften = 0.03 + 0.12 * wallY;
    let light = inside(WINDOW.x[0], WINDOW.x[1], soften, wallX) * inside(WINDOW.y[0], WINDOW.y[1], soften, wallY);
    for (const i of [1, 2]) light *= 1 - 0.4 * inside(mix(...WINDOW.x, i / 3) - 0.03, mix(...WINDOW.x, i / 3) + 0.03, 0.02 + soften * 0.6, wallX) / (1 + 4 * soften);
    const spill = 0.3 * Math.exp(-Math.max(0, WINDOW.x[0] - wallX, wallX - WINDOW.x[1]) / 0.8) * inside(-0.4, 7, 0.6, wallY); // the shine around it
    return Math.max(light * (0.66 + 0.34 * c) * (1 - 0.35 * smooth(0, 5, wallY)), spill * c);
  };
}

// ── what stands in it, in your size: draw(ctx, S) in px of the camera at rest ──
const toilet = (L) => (ctx, S) => {
  const [dark, body, lit] = L.white;
  const face = mixHex(L.wood[1], L.wood[2], 0.75);
  block(ctx, S, { x: TOILET.x, y: [0, 1.22], Z: TOILET.Z }, { front: [L.wood[1], (q) => sh(q[1][0], 0, q[0][0], 0, mixHex(L.wood[1], L.wood[2], 0.55), 0.9)], right: [face, (q) => sh(0, q[2][1], 0, q[0][1], L.wood[1], 0.8)] });
  block(ctx, S, { x: [TOILET.x[0] - 0.02, TOILET.x[1] + 0.02], y: [1.22, 1.28], Z: TOILET.Z }, { front: [body, (q) => sh(q[1][0], 0, q[0][0], 0, lit)], right: L.key, top: lit });
  S.on(ctx, TOILET.x[1], -1.9, (c) => {
    form(c, (q) => q.roundRect(0.03, -0.98, 0.21, 0.5, 0.03), body, sh(0.25, 0, 0.12, 0, lit), sh(0, 0, 0.09, 0, dark));
    form(c, (q) => q.roundRect(0.015, -1.02, 0.24, 0.055, 0.02), lit);
    form(c, (q) => blob(q, [[0.12, -0.46, 1], [0.68, -0.42, 1], [0.64, -0.3], [0.5, -0.16], [0.52, 0, 1], [0.12, 0, 1]]), body, sh(0.73, -0.3, 0.46, -0.2, lit), sh(0.06, 0, 0.28, 0, dark), sh(0, 0, 0, -0.12, dark, 0.6));
    form(c, (q) => q.roundRect(0.21, -0.475, 0.5, 0.05, 0.024), lit);
    form(c, (q) => blob(q, limb([[0.28, -0.47], [0.31, -0.92]], [0.026, 0.026], 8)), lit, sh(0.24, 0, 0.3, 0, body));
  });
};

/** The counter: bowl, tap, cup with two brushes. shift = metres they are pushed to the left, so the counter gets free. */
const counter = (shift) => (L) => (ctx, S) => {
  const [dark, body, lit] = L.white;
  const [shade, wood, edge] = L.wood;
  const k = S.k(COUNTER.Z[0]) / 324; // px lengths below are for the first picture
  block(ctx, S, { x: COUNTER.x, y: [0, COUNTER.y[1] - 0.07], Z: COUNTER.Z }, { front: [shade, (q) => sh(q[1][0], 0, q[1][0] - 330 * k, 60 * k, mixHex(wood, edge, 0.3), 0.9)], right: [mixHex(wood, edge, 0.55), (q) => sh(0, q[2][1], 0, q[0][1], wood, 0.9)] });
  block(ctx, S, { ...COUNTER, y: [COUNTER.y[1] - 0.07, COUNTER.y[1]] }, { front: [wood, (q) => sh(q[1][0], 0, q[1][0] - 420 * k, 0, edge)], right: L.key, top: [edge, (q) => sh(q[1][0], 0, q[1][0] - 500 * k, 0, L.cool)] });
  S.on(ctx, COUNTER.x[1], COUNTER.Z[0], (c) => {
    for (const x of [-0.72, -1.44, -2.16]) { // doors with a sunk panel, the light catches the edges that face it
      const right = x + 0.72;
      form(c, box(x, 0.09, x + 0.012, 1.2), L.wall[0][1]);
      form(c, box(x + 0.1, 0.2, right - 0.14, 1.2), mixHex(shade, L.wall[0][1], 0.5), sh(right - 0.14, 0, right - 0.5, 0, mixHex(shade, wood, 0.8)));
      form(c, box(x + 0.1, 0.2, x + 0.108, 1.2), mixHex(wood, edge, x > -1 ? 0.55 : 0.25));
      form(c, (q) => q.roundRect(x + 0.045, 0.3, 0.026, 0.22, 0.013), L.brass[1], sh(x + 0.08, 0, x + 0.05, 0, L.brass[2]));
    }
    form(c, box(-0.008, 0, 0, 1.2), L.key);
  }, COUNTER.y[1]);
  S.on(ctx, COUNTER.x[1] - shift, -7.7, (c) => {
    // tap and bowl
    form(c, (q) => blob(q, limb([[-1.4, -0.06], [-1.4, -0.44], [-1.27, -0.55], [-1.13, -0.43]], [0.032, 0.03, 0.028, 0.028], 34)), L.brass[1], sh(-1.08, 0, -1.36, 0, L.brass[2]), sh(-1.45, 0, -1.39, 0, L.brass[0]));
    form(c, (q) => q.roundRect(-1.45, -0.03, 0.1, 0.03, 0.01), L.brass[0]);
    form(c, (q) => blob(q, [[-1.5, -0.2, 1], [-0.68, -0.2, 1], [-0.76, -0.07], [-0.92, 0, 1], [-1.26, 0, 1], [-1.42, -0.07]]), body, sh(-0.66, -0.1, -1.02, -0.06, lit), sh(-1.52, 0, -1.08, -0.06, dark), sh(0, 0.02, 0, -0.1, dark, 0.7));
    form(c, (q) => q.roundRect(-1.52, -0.215, 0.86, 0.032, 0.016), lit, sh(-0.62, 0, -0.9, 0, L.key));
    // cup with two brushes
    const brush = (x0, y0, x1, y1, colour, light) => {
      form(c, (q) => blob(q, limb([[x0, y0], [x1, y1]], [0.008, 0.013], 8)), colour);
      scaled(c, x1, y1, 1, (q) => {
        form(q, box(-0.075, 0.008, 0, 0.05), lit);
        form(q, (z) => z.roundRect(-0.08, -0.014, 0.09, 0.026, 0.012), colour, sh(0, 0, 0, 0.02, light));
      }, Math.atan2(y1 - y0, x1 - x0));
    };
    brush(-0.33, -0.12, -0.41, -0.4, mixHex(edge, '#5578dc', 0.4), L.cool);
    brush(-0.29, -0.12, -0.22, -0.38, L.brass[1], L.brass[2]);
    form(c, [[-0.41, -0.22], [-0.2, -0.22], [-0.22, 0], [-0.39, 0]], mixHex(dark, edge, 0.35), sh(-0.19, 0, -0.33, 0, lit), sh(-0.41, 0, -0.35, 0, dark));
  }, COUNTER.y[1]);
};

/** The rim of the tub: an ellipse in the air, px bigger or smaller. part = 'all', or its 'near' half as an open line. */
function rimOval(S, grow = 0) {
  const middle = (TUB.Z[0] + TUB.Z[1]) / 2;
  const [far, near] = [S.Y(TUB.rim, TUB.Z[1]), S.Y(TUB.rim, TUB.Z[0])];
  const oval = { x: S.X((TUB.x[0] + TUB.x[1]) / 2, middle), y: (far + near) / 2, a: ((TUB.x[1] - TUB.x[0]) / 2) * S.k(middle) + grow, b: Math.abs(near - far) / 2 + grow * 0.6, below: near < far };
  return {
    ...oval,
    all: (q) => q.ellipse(oval.x, oval.y, oval.a, oval.b, 0, 0, 7),
    near: (q, back = false) => q.ellipse(oval.x, oval.y, oval.a, oval.b, 0, back ? 0 : Math.PI, back ? Math.PI : 0, oval.below ? back : !back), // from the left end to the right one, or back
  };
}
const tubFrame = (S) => { const Z = (TUB.Z[0] + TUB.Z[1]) / 2; return { x0: S.X(TUB.x[0], Z), x1: S.X(TUB.x[1], Z), rim: S.Y(TUB.rim, TUB.Z[0]), ground: S.Y(0, TUB.Z[0]), k: S.k(Z) }; };
/** The inside of the tub with the far rim: things in the tub go in front of it */
const tubInside = (L) => (ctx, S) => {
  const { x0, x1, k } = tubFrame(S);
  const m = k / 215; // px lengths of the tub are for the first picture
  if (rimOval(S).below) return; // from the floor you see none of it
  form(ctx, rimOval(S, 7 * m).all, L.white[2], sh(x1, 0, mix(x0, x1, 0.3), 0, L.white[1]), sh(x0, 0, mix(x0, x1, 0.5), 0, L.key));
  form(ctx, rimOval(S, -3 * m).all, mixHex(L.white[0], L.shadow, 0.6), sh(x1, 0, mix(x0, x1, 0.35), 0, mixHex(L.white[1], L.air, 0.3)));
};
/** The front of the tub on its brass feet, with the near rim */
const tubFront = (L) => (ctx, S) => {
  const [dark, body, lit] = L.white;
  const { x0, x1, ground, k } = tubFrame(S);
  const w = x1 - x0;
  const m = k / 215;
  const top = rimOval(S).y;
  const h = ground - top;
  for (const [u, s] of [[0.17, -1], [0.83, 1]]) {
    const x = x0 + u * w;
    form(ctx, (q) => blob(q, [[x - 12 * m, ground - 40 * m, 1], [x + 12 * m, ground - 40 * m, 1], [x + (9 + 6 * s) * m, ground - 16 * m], [x + (14 + 11 * s) * m, ground, 1], [x + (11 * s - 14) * m, ground, 1], [x + (6 * s - 9) * m, ground - 16 * m]]), L.brass[1], sh(x - 18 * m, 0, x + 4 * m, 0, L.brass[2]));
  }
  form(ctx, (q) => {
    rimOval(S, -2 * m).near(q);
    q.bezierCurveTo(x1 - 0.01 * w, top + 0.36 * h, x1 - 0.07 * w, top + 0.62 * h, x1 - 0.17 * w, top + 0.78 * h);
    q.bezierCurveTo(x1 - 0.24 * w, top + 0.9 * h, x1 - 0.3 * w, ground - 22 * m, x1 - 0.4 * w, ground - 22 * m);
    q.lineTo(x0 + 0.4 * w, ground - 22 * m);
    q.bezierCurveTo(x0 + 0.3 * w, ground - 22 * m, x0 + 0.24 * w, top + 0.9 * h, x0 + 0.17 * w, top + 0.78 * h);
    q.bezierCurveTo(x0 + 0.07 * w, top + 0.62 * h, x0 + 0.01 * w, top + 0.36 * h, x0 + 2 * m, top);
  }, body,
  sh(x1, 0, x0 + 0.45 * w, 0, dark), sh(0, ground - 10 * m, 0, top + 0.36 * h, dark, 0.8), sh(x0 - 2, top + 0.4 * h, x0 + 0.22 * w, top + 0.46 * h, lit), sh(x0 - 2, top + 0.3 * h, x0 + 0.07 * w, top + 0.34 * h, L.key));
  // near half of the rim, a rounded edge
  form(ctx, (q) => {
    rimOval(S, 7 * m).near(q);
    const inner = rimOval(S, rimOval(S).below ? -10 * m : -3 * m);
    q.lineTo(inner.x + inner.a, inner.y);
    inner.near(q, true);
  }, lit, sh(x1, 0, mix(x0, x1, 0.3), 0, body), sh(x0, 0, mix(x0, x1, 0.5), 0, L.key));
};

/**
 * Hanging cloth in folds: shower curtain, also as big as the picture.
 * drape(ctx, x0, x1, top, bottom, { closed 0..1 how much of the width it covers, from = 'right' | 'left' end it is pushed to, folds, t, sway px, light, cloth [shade, body, lit] })
 */
export function drape(ctx, x0, x1, top, bottom, { closed = 1, from = 'right', folds = 9, t = 0, sway = (x1 - x0) * 0.007, light = 'dawn', cloth = lightOf(light).L.cloth } = {}) {
  const [dark, body, lit] = cloth;
  const width = mix(0.24, 0.99, closed) * (x1 - x0);
  const flare = mix(0.16, 0.02, closed) * width; // pushed together it hangs a little wider at the hem
  const depth = mix(1, 0.6, closed);
  const hem = (x1 - x0) / folds * 0.22;
  ctx.save();
  if (from === 'left') { ctx.translate(x0 + x1, 0); ctx.scale(-1, 1); }
  const edge = (i, y) => x1 - width + (i / folds) * width + (i / folds - 1) * flare * y + sway * Math.sin(i * 1.9 + y * 2.6 + t * 0.7) * y;
  for (let i = 0; i < folds; i++) {
    const fall = (u) => mix(top, bottom + sway * 1.6 * Math.sin(i * 2.3), u);
    const path = (q) => {
      q.moveTo(edge(i, 0), top);
      q.bezierCurveTo(edge(i, 0.33), fall(0.33), edge(i, 0.66), fall(0.66), edge(i, 1), fall(1));
      q.quadraticCurveTo((edge(i, 1) + edge(i + 1, 1)) / 2, fall(1) + hem * depth, edge(i + 1, 1), fall(1));
      q.bezierCurveTo(edge(i + 1, 0.66) + 1, fall(0.66), edge(i + 1, 0.33) + 1, fall(0.33), edge(i + 1, 0) + 1, top);
      q.closePath();
    };
    const [a, b] = [edge(i, 0.5), edge(i + 1, 0.5)];
    const [shaded, bright] = from === 'left' ? [lit, dark] : [dark, lit]; // the light stays on its side
    form(ctx, path, body, sh(b + 1, 0, mix(a, b, 0.15), 0, shaded, depth), sh(a - 1, 0, mix(a, b, 0.5), 0, bright, 0.9 * depth));
  }
  ctx.restore();
}

/**
 * bath({ view, cam, light, curtain })
 * view: 'eye' H.01, he stands in the window, the wall on the left is free for type · 'tub' behind the rim, you kneel · 'shelf' the counter in front ·
 *       'floor' lens on the tiles · cam: small move added to the view in metres, { x: .3, d: -1 }
 * light: 'dawn' | 'day' | 'evening' | 'night' | 'cold' or ['dawn', 'cold', share] · curtain 0 open … 1 closed, null = none
 * → { S, L, at, back(ctx), front(ctx, t, inTub), mirror(ctx, spot, draw, alpha), onWall(ctx, draw) }
 *   at.giant, at.you { x, y, h } · at.rim(u) near rim of the tub from left to right, at.tub, at.basin, at.shelf, at.toilet, at.curtain { x, y, k = px per metre } · at.window { x0, y0, x1, y1 }
 */
export function bath({ view = 'eye', cam = {}, light = 'dawn', curtain = 0 } = {}) {
  const room = openRoom('bath', VIEWS, { view, cam, light });
  const { S, S0, L, point, figure } = room;
  const stands = STANDS[view] ?? STANDS.eye;
  const wide = { x: [TUB.x[0] - 0.25, TUB.x[1] + 0.25], y: [-0.05, 0.75] };
  const parts = {
    toilet: room.thing('toilet', { x: [-2.8, -1.5], y: [0, 1.4], Z: TOILET.Z[0] }, toilet),
    inside: room.thing('tub inside', { ...wide, Z: TUB.Z[1] }, tubInside),
    tub: room.thing('tub', { ...wide, y: [0, 0.75], Z: TUB.Z[0] }, tubFront),
    counter: room.thing('counter', { x: [-4.4, -1.3], y: [-0.4, 1.6], Z: COUNTER.Z[0] }, counter(view === 'shelf' ? 0.86 : 0)),
  };
  const [near, away] = TUB.Z;
  return {
    S, L,
    at: {
      giant: figure(stands.giant[0], stands.giant[1], 5.25, stands.giant[2]),
      you: figure(stands.you[0], stands.you[1], 1.75, stands.you[2]),
      /** A spot on the near rim of the tub, u 0 left end … 1 right end. The cat sits at .2. */
      rim(u = 0.2) {
        const oval = rimOval(S);
        return { x: oval.x - oval.a * Math.cos(u * Math.PI), y: oval.y + (oval.below ? -1 : 1) * oval.b * Math.sin(u * Math.PI), k: S.k(near) };
      },
      tub: point(mix(...TUB.x, 0.5), 0.15, (near + away) / 2),
      curtain: point(mix(...TUB.x, 0.5), TUB.rail, near),
      shelf: point(COUNTER.x[1] - 0.8, COUNTER.y[1], (COUNTER.Z[0] + COUNTER.Z[1]) / 2),
      basin: point(COUNTER.x[1] - (view === 'shelf' ? 1.95 : 1.09), COUNTER.y[1] + 0.2, -7.7),
      toilet: point(TOILET.x[1] + 0.45, 0.46, -1.9),
      window: { x0: S.X(WINDOW.x[0], WINDOW.Z), y0: S.Y(WINDOW.y[1], WINDOW.Z), x1: S.X(WINDOW.x[1], WINDOW.Z), y1: S.Y(WINDOW.y[0], WINDOW.Z) },
    },
    back(ctx) {
      room.paint(ctx, 'room', [PANE, WALL, CEILING, SIDE, FLOOR], paintRoom);
      if (view === 'shelf') return;
      parts.toilet.mirror(ctx);
      parts.toilet.draw(ctx);
    },
    /** Tub, curtain and counter. inTub(ctx) draws what is in the tub, behind its front. */
    front(ctx, t = 0, inTub = null) {
      const { x0, x1, k } = tubFrame(S);
      const inPicture = near + S.d > 0.35 && x0 < 1920;
      if (inPicture) {
        parts.tub.mirror(ctx, 0.5);
        if (curtain !== null) {
          const rod = mix(x0, x1, 0.6);
          form(ctx, box(rod - 0.01 * k, S.Y(ROOM.ceiling, away), rod + 0.01 * k, S.Y(TUB.rail, away)), L.brass[0]);
          ctx.save();
          ctx.strokeStyle = L.brass[1];
          ctx.lineWidth = 0.028 * k;
          ctx.beginPath();
          ctx.ellipse((x0 + x1) / 2, (S.Y(TUB.rail, near) + S.Y(TUB.rail, away)) / 2, (x1 - x0) / 2 - 0.05 * k, Math.abs(S.Y(TUB.rail, away) - S.Y(TUB.rail, near)) / 2, 0, 0, 7);
          ctx.stroke();
          ctx.restore();
        }
        parts.inside.draw(ctx);
        inTub?.(ctx);
        parts.tub.draw(ctx);
        if (curtain !== null) drape(ctx, x0, x1 - 0.02 * k, S.Y(TUB.rail, near) + 2, S.Y(0.1, near), { closed: curtain, t, sway: 0.012 * k, cloth: L.cloth });
      }
      parts.counter.draw(ctx);
    },
    /** Image of a figure in the wet floor: the same draw(ctx) as on the screen, spot = where it stands */
    mirror(ctx, { x, y, h }, draw, alpha = 0.5) { mirrorImage(ctx, [x - h * 0.55, x + h * 0.55], y, h, draw, alpha); },
    /** Lettering on the back wall: draw(ctx) in px as at rest. The joints run over the letters, and they stay on the wall when the camera moves. */
    onWall(ctx, draw) {
      const [letters, c] = canvas();
      draw(c);
      c.globalCompositeOperation = 'source-atop';
      joints(c, S0, WALL, { ...wallJoints, gap: 0.013 });
      c.fillStyle = rgba(L.wall[1][1], 0.3);
      c.fill();
      const k = S.k(WALL.at) / S0.k(WALL.at);
      const [left, top] = S.pt(S0.x - S0.cx / S0.k(WALL.at), S0.h + S0.yh / S0.k(WALL.at), WALL.at);
      ctx.drawImage(letters, left, top, letters.width * k, letters.height * k);
    },
  };
}
