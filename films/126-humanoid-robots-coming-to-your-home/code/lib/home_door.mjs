// Your front door: deep blue, two panels, brass. The leaf has his size, handle, peephole, chain and bell have yours.
import { blob, clamp, form, halo, limb, mix, mixHex, orbIn, P, prng, rgba, sh, type } from '../../../../bausatz/index.mjs';
import { floorShadow, box, grid, inLight, joints, onto, openRoom, paintSurface, patch, smooth, tone } from './home_stage.mjs';
import { GLOW } from './home_light.mjs';
import { bell, rings } from './home_rings.mjs';

/** Metres. handle, peephole, chain = heights above the floor, lower and upper = the two panels, fan = the window above the leaf */
export const LEAF = { width: 3, height: 5.2, thick: 0.08, handle: 1.05, peephole: 1.6, chain: 1.42, lower: [0.36, 2.12], upper: [2.48, 4.86], fan: [5.34, 6.12], casing: 0.26 };

/** The leaf as a map from (u metres from the hinge, v metres above the floor, out metres towards the viewer) to the screen. side: 1 = hinge left, -1 = hinge right. into: 1 = opens away from us, -1 = towards us. x = middle of the opening */
export function leafMap(S, { open = 0, side = 1, into = 1, x = 0, Z = 0, width = LEAF.width, swing = 1.42 }) {
  const angle = open * swing;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const hinge = x - (side * width) / 2;
  return (u, v, out = 0) => S.pt(hinge + side * (u * cos + into * out * sin), v, Z + into * u * sin - out * cos);
}

/** Paints the leaf. tones = { dark, base, lit, brass: [dark, base, lit] }, light = 1: from the right, -1: from the left. handle 0..1 pressed, edge = colour of the lock side */
export function paintLeaf(ctx, at, tones, { light = 1, handle = 0, edge = tones.lit } = {}) {
  const quad = (u0, v0, u1, v1) => [at(u0, v1), at(u1, v1), at(u1, v0), at(u0, v0)];
  const w = LEAF.width;
  const [near, far] = light > 0 ? [at(w, 1), at(0, 1)] : [at(0, 1), at(w, 1)]; // which upright edge the light meets first
  const across = (from, to, colour, alpha) => sh(mix(near[0], far[0], from), 0, mix(near[0], far[0], to), 0, colour, alpha);
  form(ctx, quad(0, 0, w, LEAF.height), tones.base, across(1.05, 0.25, tones.dark, 0.95), across(-0.1, 0.55, tones.lit, 0.55));
  const margin = 0.42;
  for (const [v0, v1] of [LEAF.lower, LEAF.upper]) {
    const [u0, u1] = [margin, w - margin];
    const b = 0.09; // width of the moulding
    const shade = (points, colour, alpha = 1) => form(ctx, points, rgba(colour, alpha));
    shade([at(u0, v1), at(u1, v1), at(u1 - b, v1 - b), at(u0 + b, v1 - b)], tones.dark, 0.95);
    shade([at(u0, v0), at(u1, v0), at(u1 - b, v0 + b), at(u0 + b, v0 + b)], tones.lit, 0.9);
    const [bright, dim] = light > 0 ? [[u0, u0 + b], [u1, u1 - b]] : [[u1, u1 - b], [u0, u0 + b]];
    shade([at(bright[0], v0), at(bright[1], v0 + b), at(bright[1], v1 - b), at(bright[0], v1)], tones.lit, 0.7);
    shade([at(dim[0], v0), at(dim[1], v0 + b), at(dim[1], v1 - b), at(dim[0], v1)], tones.dark, 0.85);
    const field = quad(u0 + b, v0 + b, u1 - b, v1 - b);
    const [, top] = field[0];
    const [, bottom] = field[3];
    form(ctx, field, tones.base, across(1, 0.1, tones.dark, 0.9), across(0.05, 0.75, tones.lit, 0.42), sh(0, top, 0, mix(top, bottom, 0.22), tones.dark, 0.7));
  }
  form(ctx, [at(w, LEAF.height), at(w, LEAF.height, -LEAF.thick), at(w, 0, -LEAF.thick), at(w, 0)], edge); // the lock side
  // hinges, handle with its plate, peephole
  const [bd, bb, bl] = tones.brass;
  for (const v of [0.6, 2.7, 4.7]) form(ctx, quad(-0.03, v - 0.13, 0.05, v + 0.13), bb, sh(at(-0.03, v)[0], 0, at(0.05, v)[0], 0, bd));
  const px = Math.abs(at(w / 2, 1)[1] - at(w / 2, 2)[1]); // px per metre on the leaf
  const [u, v] = [w - 0.2, LEAF.handle];
  const plate = quad(u - 0.055, v - 0.25, u + 0.055, v + 0.15);
  form(ctx, plate, bb, across(-0.02, 0.1, bl, 0.55), sh(0, plate[2][1], 0, mix(plate[2][1], plate[0][1], 0.6), bd, 0.8));
  form(ctx, quad(u - 0.055, v + 0.138, u + 0.055, v + 0.15), bl);
  const [kx, ky] = at(u, v - 0.16);
  form(ctx, (q) => { q.arc(kx, ky, 0.017 * px, 0, 7); q.rect(kx - 0.008 * px, ky, 0.016 * px, 0.045 * px); }, P.ink);
  const turn = 0.62 * handle;
  const lever = [[0, 0], [0.1, 0.004], [0.27, -0.006]].map(([along, up]) => at(u - along * Math.cos(turn) + up * Math.sin(turn), v - along * Math.sin(turn) + up, 0.07));
  const [hx, hy] = at(u, v, 0.05);
  form(ctx, (q) => q.arc(hx, hy, 0.048 * px, 0, 7), bb, sh(0, hy - 0.05 * px, 0, hy, bl), sh(0, hy + 0.05 * px, 0, hy, bd));
  form(ctx, (q) => blob(q, limb(lever, [0.03 * px, 0.022 * px, 0.026 * px], 20), { k: 0.4 }), bb, sh(0, Math.min(...lever.map((e) => e[1])) - 0.03 * px, 0, hy + 0.004 * px, bl), sh(0, Math.max(...lever.map((e) => e[1])) + 0.03 * px, 0, hy + 0.012 * px, bd));
  const [ex, ey] = at(w / 2, LEAF.peephole);
  const rx = Math.max(0.5, Math.abs(at(w / 2 + 0.06, 1)[0] - at(w / 2 - 0.06, 1)[0]) / 2);
  form(ctx, (q) => q.ellipse(ex, ey, rx, 0.06 * px, 0, 0, 7), bb, sh(ex + light * rx, 0, ex - light * rx, 0, bl));
  form(ctx, (q) => q.ellipse(ex, ey, rx * 0.62, 0.037 * px, 0, 0, 7), P.ink);
  form(ctx, (q) => q.ellipse(ex + light * rx * 0.2, ey - 0.013 * px, rx * 0.16, 0.01 * px, 0, 0, 7), bl);
}

// ── outside ──
const half = LEAF.width / 2;
const WALL_Z = 1.25;
const VIEWS = {
  front: { x: 1.95, h: 1.55, d: 14.8, yh: 654, f: 2200 },
  middle: { x: 0, h: 1.55, d: 14.8, yh: 654, f: 2200 },
  door: { x: 0, h: 1.55, d: 9.6, yh: 718, f: 2200 },
  mat: { x: 0, h: 0.62, d: 4.3, yh: 545, f: 2200 },
  bell: { x: 2.053, h: 1.28, d: 0.22, yh: 540, f: 2200 },
};
const POSTS = { front: [5.6], middle: [-3.98, 3.98], door: [-1.93, 1.93], mat: [] };
const FACADE = { side: 'back', at: WALL_Z, u: [-9, 14], v: [0, 9] };
const PORCH = { side: 'floor', at: 0, u: [-9, 14], v: [-13.6, WALL_Z] };
const LAMP = { x: 2.62, y: 4.3, Z: WALL_Z - 0.5, r: 0.27 };
const BELL = { x: 2.32, y: 1.32, r: 0.15 };
const MAT = { x: [-1.35, 1.35], Z: [-0.35, 0.95] };
const NUMBER = { x: 3.45, y: 2.72, size: 1.75 };
const BUSH = { x: -2.95, Z: 0.3, r: 0.56, y: 1.36 };
export const FRONT = { lamp: LAMP, bell: BELL, mat: MAT, wall: WALL_Z, number: NUMBER };

function paintFacade(lamp) {
  return (ctx, S, L) => {
    const sunny = (x, y) => L.sun * (1 - smooth(-0.1, 0.1, y - 4.4 + 0.42 * (x - 1.2))); // a roof across the street cuts the sun off slantwise
    const shine = ([x, y]) => {
      const r = Math.hypot(x - LAMP.x, (y - LAMP.y) * 0.86);
      return L.outside + 0.5 * sunny(x, y) + lamp * (0.6 * Math.exp(-((r / 2.9) ** 1.25)) + 0.32 * Math.exp(-r / 0.55));
    };
    paintSurface(ctx, S, FACADE, shine, L.facade, { grain: 0.42, seed: 21 });
    const lip = lamp || L.sun ? L.key : L.cool;
    grid(ctx, S, FACADE, { dv: 0.3, gap: 0.028 }, { depth: 0.6, lit: lip, light: (p) => 0.16 + 0.9 * (shine(p) - L.outside) });
    // skirting board, and the dark line where the wall meets the floor
    form(ctx, patch(S, FACADE, FACADE.u[0], 0, FACADE.u[1], 0.34), rgba(L.facade[0][1], 0.45));
    inLight(ctx, S, FACADE, (p) => 0.25 + 0.9 * (shine(p) - L.outside), (c) => form(c, patch(S, FACADE, FACADE.u[0], 0.32, FACADE.u[1], 0.345), lip));
    const ground = ([x, , Z]) => {
      const r2 = (x - LAMP.x) ** 2 + LAMP.y ** 2 + (Z - LAMP.Z) ** 2;
      const sun = L.sun * (1 - smooth(-0.15, 0.15, x - 7.4 - 0.9 * (Z - WALL_Z)));
      return L.outside + 0.42 * sun + lamp * 0.8 * (LAMP.y ** 2 / r2) ** 1.5;
    };
    paintSurface(ctx, S, PORCH, ground, L.porch, { grain: 0.5, seed: 22 });
    grid(ctx, S, PORCH, { du: 0.34, gap: 0.02 }, { lit: lip, light: (p) => 0.05 + 0.6 * ground(p) });
    form(ctx, patch(S, PORCH, PORCH.u[0], WALL_Z - 0.1, PORCH.u[1], WALL_Z), rgba(L.porch[0][1], 0.55));
    // mat: sand and dark stripes, thick enough for an edge
    const sand = mixHex('#d8c096', L.air, 0.42);
    const stripe = mixHex('#24358f', L.shadow, 0.45);
    form(ctx, patch(S, PORCH, MAT.x[0] - 0.02, MAT.Z[0] - 0.07, MAT.x[1] + 0.04, MAT.Z[1]), rgba(L.porch[0][1], 0.7));
    form(ctx, patch(S, PORCH, MAT.x[0], MAT.Z[0], MAT.x[1], MAT.Z[1]), sand);
    const n = 13;
    for (let i = 0; i < n; i += 2) form(ctx, patch(S, PORCH, mix(...MAT.x, i / n), MAT.Z[0], mix(...MAT.x, (i + 1) / n), MAT.Z[1]), stripe);
    paintSurface(ctx, S, { ...PORCH, u: MAT.x, v: MAT.Z }, (p) => clamp(1.15 - 1.5 * ground(p)), [[0, L.porch[0][1], 0], [1, L.porch[0][1], 0.85]], { grain: 0.7, seed: 23, step: 2 });
    paintSurface(ctx, S, { ...PORCH, u: MAT.x, v: MAT.Z }, (p) => 0.8 * (ground(p) - 0.35), [[0, L.key, 0], [1, L.key, L.sun ? 0.3 : 0.7]], { grain: 0.8, seed: 24, step: 2 });
  };
}

// ── behind the open door: a hall with a lamp, stairs along its far wall ──
const INNER = { x: [-2.6, 3], far: 7.4, high: 6.3, lamp: [0.35, 4.2, 4.6] };
const FAR = { side: 'back', at: INNER.far, u: INNER.x, v: [0, INNER.high] };
const INDOORS = [
  [FAR, [0, 0, -1]],
  [{ side: 'ceiling', at: INNER.high, u: INNER.x, v: [WALL_Z, INNER.far] }, [0, -1, 0]],
  [{ side: 'left', at: INNER.x[0], u: [WALL_Z, INNER.far], v: [0, INNER.high] }, [1, 0, 0]],
  [{ side: 'right', at: INNER.x[1], u: [WALL_Z, INNER.far], v: [0, INNER.high] }, [-1, 0, 0]],
  [{ side: 'floor', at: 0, u: INNER.x, v: [WALL_Z, INNER.far] }, [0, 1, 0]],
];
function paintInside(glow) {
  return (ctx, S) => {
    const stops = GLOW[glow];
    const [night, dark, , , bright] = stops.map(([, colour]) => colour);
    const bulb = (p, n) => {
      const way = INNER.lamp.map((value, i) => value - p[i]);
      const r = Math.hypot(...way) + 0.2;
      return Math.max(0.05, (way[0] * n[0] + way[1] * n[1] + way[2] * n[2]) / r) / r ** 1.4;
    };
    INDOORS.forEach(([plane, normal], i) => paintSurface(ctx, S, plane, (p) => 0.2 + 0.8 * tone(bulb(p, normal), 3.6), stops, { grain: 0.45, seed: 41 + i }));
    const floor = INDOORS[4][0];
    joints(ctx, S, floor, { du: 0.3, gap: 0.016 });
    ctx.fillStyle = rgba(dark, 0.6);
    ctx.fill();
    form(ctx, patch(S, floor, -0.95, WALL_Z, 0.95, 6.2), rgba(dark, 0.55)); // runner
    for (const s of [-1, 1]) form(ctx, patch(S, floor, s * 0.84 - 0.03, WALL_Z, s * 0.84 + 0.03, 6.2), rgba(bright, 0.6));
    // pictures on the far wall, then the stairs in front of it
    const wall = (x0, y0, x1, y1) => patch(S, FAR, x0, y0, x1, y1);
    for (const [x, y, w, h] of [[-1.75, 3.5, 0.5, 0.68], [-0.95, 3.1, 0.62, 0.5], [0.05, 2.4, 0.46, 0.6]]) {
      form(ctx, wall(x, y, x + w, y + h), dark);
      form(ctx, wall(x + 0.07, y + 0.07, x + w - 0.07, y + h - 0.07), bright, sh(S.X(x + w, FAR.at), 0, S.X(x, FAR.at), 0, stops[2][1]));
      const [cx, cy] = onto(S, FAR, x + w / 2, y + h * 0.56);
      const k = S.k(FAR.at);
      form(ctx, (q) => q.arc(cx, cy, 0.075 * k, 0, 7), dark);
      form(ctx, (q) => q.ellipse(cx, cy + 0.21 * k, 0.13 * k, 0.12 * k, 0, Math.PI, 0), dark);
    }
    const Z = 6.3;
    const step = { rise: 0.19, run: 0.29 };
    const start = 1.25;
    const flight = [];
    for (let i = 0; i < 14; i++) flight.push(S.pt(start - i * step.run, i * step.rise, Z), S.pt(start - i * step.run, (i + 1) * step.rise, Z));
    form(ctx, [...flight, S.pt(start - 14 * step.run, 14 * step.rise, Z), S.pt(start - 14 * step.run, 0, Z)], dark, sh(0, S.Y(0, Z), 0, S.Y(2.4, Z), night));
    const k = S.k(Z);
    for (let i = 0; i < 13; i++) form(ctx, box(...S.pt(start - (i + 0.55) * step.run, (i + 1) * step.rise + 0.86, Z), S.X(start - (i + 0.55) * step.run, Z) + 0.035 * k, S.Y((i + 1) * step.rise, Z)), night);
    form(ctx, [S.pt(start + 0.06, 1.1, Z), S.pt(start - 13 * step.run, 1.1 + 13 * step.rise, Z), S.pt(start - 13 * step.run, 1.02 + 13 * step.rise, Z), S.pt(start + 0.06, 1.0, Z)], night);
    form(ctx, wallPost(S, start + 0.03, Z), night);
    // pendant lamp
    const [lx, ly] = S.pt(...INNER.lamp);
    const m = S.k(INNER.lamp[2]);
    form(ctx, box(lx - 0.012 * m, S.Y(INNER.high, INNER.lamp[2]), lx + 0.012 * m, ly), dark);
    halo(ctx, lx, ly, 2.2 * m, bright, 0.8);
    form(ctx, (q) => q.arc(lx, ly, 0.3 * m, 0, 7), '#ffffff', orbIn(lx, ly, 0.31 * m, bright, 0.95, 1.1));
  };
}
const wallPost = (S, x, Z) => [S.pt(x, 1.2, Z), S.pt(x + 0.11, 1.2, Z), S.pt(x + 0.11, 0, Z), S.pt(x, 0, Z)];

/** Where the inner lamp throws the edge x of the opening on the porch floor, at the distance Z */
const thrown = (x, Z) => { const s = (WALL_Z - Z) / (INNER.lamp[2] - Z); return (x - INNER.lamp[0] * s) / (1 - s); };
const paintSpill = (glow) => (ctx, S) => paintSurface(ctx, S, { ...PORCH, v: [-9, WALL_Z] }, ([x, , Z]) => {
  const s = (WALL_Z - Z) / (INNER.lamp[2] - Z);
  const through = x + (INNER.lamp[0] - x) * s;
  const soft = 0.02 + 0.05 * s;
  return smooth(-half - soft, -half + soft, through) * (1 - smooth(half - soft, half + soft, through)) * (0.95 / (1 + ((WALL_Z - Z) / 3.4) ** 1.8));
}, [[0, mixHex(GLOW[glow][2][1], GLOW[glow][1][1], 0.35), 0], [0.2, mixHex(GLOW[glow][2][1], GLOW[glow][1][1], 0.35), 0.75], [0.55, mixHex(GLOW[glow][2][1], GLOW[glow][3][1], 0.7), 0.95], [1, GLOW[glow][4][1], 1]], { grain: 0.7, step: 3, seed: 47 });

/** A clipped bush in a pot beside the door */
const bush = (L) => (ctx, S) => {
  const k = S.k(BUSH.Z);
  const [x, y] = S.pt(BUSH.x, BUSH.y, BUSH.Z);
  const ground = S.Y(0, BUSH.Z);
  const r = BUSH.r * k;
  const [shade, body, edge] = [mixHex(L.facade[0][1], '#0c2a3a', 0.45), mixHex(L.facade[1][1], '#1c5a68', 0.45), mixHex(L.key, L.wood[2], 0.25)];
  const pot = mixHex(L.facade[1][1], L.wood[1], 0.5);
  const random = prng(5);
  random();
  const leaves = Array.from({ length: 34 }, (_, i) => { const a = (i / 34) * Math.PI * 2; const d = r * (0.97 + 0.09 * (random() - 0.4)); return [x + Math.cos(a) * d, y + Math.sin(a) * d]; });
  form(ctx, box(x - 0.03 * k, y, x + 0.03 * k, ground - 0.4 * k), shade);
  form(ctx, (q) => blob(q, leaves), body, sh(x - r, y + r * 0.8, x + r * 0.35, y - r * 0.2, shade), sh(x + r * 1.05, y - r * 0.75, x + r * 0.2, y + r * 0.1, edge, 0.9));
  for (let i = 0; i < 46; i++) { // single leaves that catch the light
    const [a, d] = [random() * Math.PI * 2, r * Math.sqrt(random()) * 0.9];
    const [px, py] = [x + Math.cos(a) * d, y + Math.sin(a) * d];
    const facing = clamp(0.5 + ((px - x) / r) * 0.6 - ((py - y) / r) * 0.35);
    form(ctx, (q) => q.ellipse(px, py, 0.05 * k, 0.024 * k, random() * 3, 0, 7), rgba(facing > 0.6 ? edge : shade, 0.25 + 0.5 * Math.abs(facing - 0.5)));
  }
  form(ctx, [[x - 0.3 * k, ground - 0.5 * k], [x + 0.3 * k, ground - 0.5 * k], [x + 0.23 * k, ground], [x - 0.23 * k, ground]], pot, sh(x + 0.32 * k, 0, x - 0.05 * k, 0, edge, 0.8), sh(x - 0.32 * k, 0, x - 0.02 * k, 0, shade));
  form(ctx, box(x - 0.33 * k, ground - 0.55 * k, x + 0.33 * k, ground - 0.46 * k), pot, sh(x + 0.34 * k, 0, x - 0.05 * k, 0, edge));
};

/** Brass number on the boards, lit from the lamp */
function drawNumber(ctx, S, L, text) {
  const k = S.k(WALL_Z);
  const [x, y] = S.pt(NUMBER.x, NUMBER.y, WALL_Z);
  const size = NUMBER.size * k;
  const [dark, base, bright] = L.brass;
  type(ctx, text, x + 0.075 * k, y + 0.085 * k, { size, color: L.facade[0][1], a: 0.7 });
  type(ctx, text, x + 0.016 * k, y + 0.02 * k, { size, color: dark });
  type(ctx, text, x - 0.008 * k, y - 0.008 * k, { size, color: bright });
  type(ctx, text, x, y, { size, color: mixHex(base, bright, 0.35) });
}

/** The outdoor lamp: bracket on the wall, globe of milk glass. on 0..1. bracket false = only its glow */
function drawLamp(ctx, S, L, on, bracket = true) {
  const k = S.k(WALL_Z);
  const [dark, base, bright] = L.brass;
  const [x, y] = S.pt(LAMP.x, LAMP.y, LAMP.Z);
  const r = LAMP.r * S.k(LAMP.Z);
  const [wx, wy] = S.pt(LAMP.x, LAMP.y + 0.5, WALL_Z);
  if (on > 0) halo(ctx, x, y, r * 6, P.g3, 0.5 * on);
  if (!bracket) return;
  form(ctx, (q) => q.roundRect(wx - 0.085 * k, wy - 0.02 * k, 0.17 * k, 0.4 * k, 0.05 * k), dark, sh(0, wy + 0.42 * k, 0, wy + 0.05 * k, bright));
  form(ctx, (q) => blob(q, limb([[wx, wy + 0.12 * k], [wx, wy - 0.12 * k], [mix(wx, x, 0.7), wy - 0.2 * k], [x, y - r * 1.2]], [0.032 * k, 0.03 * k, 0.03 * k, 0.03 * k], 30)), dark, sh(0, y, 0, wy - 0.2 * k, base));
  form(ctx, (q) => q.arc(x, y, r, 0, 7), mixHex(L.white[1], '#fff6d8', on), orbIn(x, y, r * 1.02, mixHex(L.white[0], P.g2, on), 0.95, 1.1));
  form(ctx, (q) => q.roundRect(x - 0.5 * r, y - 1.2 * r, r, 0.36 * r, 0.12 * r), dark, sh(0, y - 0.84 * r, 0, y - 1.15 * r, bright));
}

/**
 * frontDoor({ view, cam, light, open, handle, press, rung, inside, glow, lamp, bracket, number, plant })
 * view: 'front' H.20, door left of the middle, wall for type on the right · 'middle' calm wall on both sides · 'door' the leaf as high as the picture · 'mat' low above the mat, wide as a stage · 'bell' the bell as big as a plate right of the middle, the edge of the door on the left
 * light: see bath() · open 0..1 inwards · handle 0..1 pressed · press 0..1 the bell button · rung = seconds since it was pressed, golden rings run over the wall
 * inside 0..1 light in the hall, glow its colour: 'gold' | 'amber' | 'moon' | 'cyan' | 'dark' · lamp 0..1 (burns in the evening and at night), bracket false = only its light, for when somebody stands in front of it · number '2027' · plant false = no bush
 * → { S, L, at, back(ctx, t, through), shadow(ctx, who, draw), front(ctx) }. through(ctx) draws who stands behind the threshold, in front of the hall and clipped to the opening.
 *   at.giant, at.you { x, y, h } · at.bell { x, y, r } · at.lamp, at.number, at.handle, at.peephole, at.threshold { x, y, k } · at.door, at.mat { x0, y0, x1, y1 } · at.onLeaf(u, v) metres from the hinge and the floor → [x, y]
 */
export function frontDoor({ view = 'front', cam = {}, light = 'evening', open = 0, handle = 0, press = 0, rung = null, inside = 1, glow = 'gold', lamp = null, bracket = true, number = '', plant = true } = {}) {
  const room = openRoom('front door', VIEWS, { view, cam, light });
  const { S, L, point, figure } = room;
  const on = lamp ?? L.lamp ?? 0;
  const k = S.k(WALL_Z);
  const leaf = leafMap(S, { open, Z: WALL_Z });
  const [bx, by] = S.pt(BELL.x, BELL.y, WALL_Z);
  const [X, Y] = [(x) => S.X(x, WALL_Z), (y) => S.Y(y, WALL_Z)];
  const wall = (x0, y0, x1, y1) => patch(S, FACADE, x0, y0, x1, y1);
  const green = plant && view !== 'mat' && room.thing('bush', { x: [BUSH.x - 0.75, BUSH.x + 0.75], y: [-0.02, 2.1], Z: BUSH.Z }, bush);
  const spot = ([x, y]) => ({ x, y, k });
  const gap = Math.min(half - 0.01, -half + LEAF.width * Math.cos(open * 1.42));
  const way = [WALL_Z, 0.5, -1, -3, -5.5, -9].filter((Z) => Z > -S.d + 0.4);
  const spill = [...way.map((Z) => S.pt(thrown(gap, Z), 0, Z)), ...way.toReversed().map((Z) => S.pt(thrown(half + 0.05, Z), 0, Z))];
  const [near, away] = [S.k(MAT.Z[0]), S.k(MAT.Z[1])];
  return {
    S, L,
    at: {
      giant: figure(0, 0, 5.25),
      you: figure(-0.05, view === 'mat' ? 0.1 : -3.9, 1.75),
      bell: { x: bx, y: by, r: BELL.r * k },
      lamp: point(LAMP.x, LAMP.y, LAMP.Z),
      number: point(NUMBER.x, NUMBER.y, WALL_Z),
      handle: spot(leaf(LEAF.width - 0.2, LEAF.handle, 0.06)),
      peephole: spot(leaf(half, LEAF.peephole)),
      threshold: point(0, 0, WALL_Z),
      door: { x0: X(-half), y0: Y(LEAF.height), x1: X(half), y1: Y(0) },
      mat: { x0: S.X(MAT.x[0], MAT.Z[0]), y0: S.Y(0, MAT.Z[1]), x1: S.X(MAT.x[1], MAT.Z[0]), y1: S.Y(0, MAT.Z[0]), near, away },
      onLeaf: leaf,
    },
    back(ctx, t = 0, through = null) {
      const planes = [FACADE, PORCH];
      if (on < 1) room.paint(ctx, 'wall', planes, paintFacade(0));
      if (on > 0) {
        ctx.save();
        ctx.globalAlpha *= on;
        room.paint(ctx, 'wall with lamp', planes, paintFacade(1));
        ctx.restore();
      }
      const c = LEAF.casing;
      const [dark, base, bright] = L.casing;
      const lamplit = Math.max(on, L.sun);
      const edge = mixHex(base, bright, 0.25 + 0.75 * lamplit);
      const warm = GLOW[glow];
      form(ctx, wall(-half - c - 0.16, 0, -half - c, LEAF.fan[1] + c), rgba(L.facade[0][1], 0.5)); // shadow of the casing
      // what stands behind the opening
      if (open > 0) {
        form(ctx, wall(-half, 0, half, LEAF.height), GLOW.dark[2][1], (q) => {
          if (inside < 1) room.paint(q, 'inside dark', INDOORS.map(([plane]) => plane), paintInside('dark'));
          if (inside > 0) {
            q.save();
            q.globalAlpha *= inside;
            room.paint(q, `inside ${glow}`, INDOORS.map(([plane]) => plane), paintInside(glow));
            q.restore();
          }
          through?.(q);
        });
      }
      form(ctx, wall(-half, LEAF.height, half, LEAF.fan[1]), dark, sh(0, Y(LEAF.height), 0, Y(LEAF.height + 0.1), base));
      for (const i of [0, 1, 2]) {
        const [x0, x1] = [-half + 0.1 + (i * (LEAF.width - 0.14)) / 3, -half + 0.04 + ((i + 1) * (LEAF.width - 0.14)) / 3];
        const pane = (level) => mixHex(L.door.dark, warm[level][1], inside);
        form(ctx, wall(x0, LEAF.fan[0], x1, LEAF.fan[1] - 0.06), pane(3), sh(0, Y(LEAF.fan[0]), 0, Y(LEAF.fan[1] + 0.3), pane(4)), sh(X(x0), 0, mix(X(x0), X(x1), 0.5), 0, pane(2), 0.6));
      }
      // threshold and leaf
      form(ctx, patch(S, PORCH, -half, WALL_Z - 0.14, half, WALL_Z), L.brass[1], sh(X(-half), 0, X(half), 0, L.brass[0]));
      const dim = 0.3 * (1 - lamplit);
      const tonesOf = (l) => ({ dark: mixHex(l.door.dark, l.shadow, dim), base: mixHex(l.door.base, l.shadow, dim), lit: mixHex(l.door.lit, l.door.base, dim), brass: l.brass });
      const tones = tonesOf(L);
      const lockSide = mixHex(L.door.lit, warm[3][1], inside * clamp(open * 6));
      if (open === 0 && handle === 0 && (lamplit === 0 || lamplit === 1)) room.thing(`leaf ${lamplit}`, { x: [-half - 0.05, half + 0.05], y: [0, LEAF.height], Z: WALL_Z }, (colours) => (q, s) => paintLeaf(q, leafMap(s, { Z: WALL_Z }), tonesOf(colours))).draw(ctx);
      else form(ctx, wall(-half, 0, half, LEAF.height), null, (q) => paintLeaf(q, leaf, tones, { handle, edge: lockSide }));
      // light that falls out over the mat, as wide as the gap
      if (open > 0 && inside > 0) {
        form(ctx, spill, null, (q) => {
          q.globalAlpha *= inside * clamp(open * 5) * (1 - 0.85 * L.sun);
          room.paint(q, `spill ${glow}`, [PORCH], paintSpill(glow));
        });
      }
      // casing
      form(ctx, wall(-half - c, 0, -half, LEAF.fan[1] + c), base, sh(X(-half - c), 0, X(-half + 0.1), 0, dark, 0.95));
      form(ctx, wall(-half - 0.035, 0, -half, LEAF.fan[1]), rgba(mixHex(base, L.cool, 0.7), 0.8), sh(0, Y(0), 0, Y(3.5), base));
      form(ctx, wall(half, 0, half + c, LEAF.fan[1] + c), base, sh(X(half + c), Y(4.3), X(half - 0.1), Y(4.1), edge), sh(0, Y(-0.4), 0, Y(3.6), dark, 0.95));
      form(ctx, wall(-half - c, LEAF.fan[1], half + c, LEAF.fan[1] + c), base, sh(X(half + c), 0, X(-half), 0, edge, 0.9));
      form(ctx, wall(half, 0, half + 0.03, LEAF.fan[1]), dark);
      if (rung !== null) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(-300, -300, 2600, 300 + Y(0));
        ctx.clip();
        rings(ctx, bx, by, rung, { k });
        ctx.restore();
      }
      if (number) drawNumber(ctx, S, L, number);
      bell(ctx, bx, by, BELL.r * k, { press, brass: L.brass, light: -1.2 });
      drawLamp(ctx, S, L, on, bracket);
      if (green) green.draw(ctx);
    },
    /** The shadow of whoever stands in the light that falls out of the open door: call it after back(), who = at.giant or at.you, draw(ctx) = the same figure once more */
    shadow(ctx, who, draw, alpha = 0.92) {
      const strength = alpha * inside * clamp(open * 5) * (1 - 0.85 * L.sun);
      if (strength > 0) form(ctx, spill, null, (q) => floorShadow(q, S, INNER.lamp, who, draw, { under: (c) => room.paint(c, 'wall with lamp', [FACADE, PORCH], paintFacade(1)), alpha: strength }));
    },
    /** Porch posts with their railing, close to the lens */
    front(ctx) {
      const dark = mixHex(L.facade[0][1], P.ink, 0.4);
      const base = mixHex(L.facade[0][1], L.facade[1][1], 0.6);
      const bright = mixHex(L.wood[2], L.key, Math.max(on, L.sun) * 0.8);
      const Z = -5;
      const m = S.k(Z);
      if (Z + S.d < 0.5) return;
      const [floor, rail] = [S.Y(0, Z), S.Y(0.95, Z)];
      for (const x of POSTS[view] ?? []) {
        const s = x > 0 ? 1 : -1;
        const post = S.X(x, Z);
        const across = (from, to) => box(Math.min(post + s * from, post + s * to), 0, Math.max(post + s * from, post + s * to), 1);
        const beam = (from, to, y0, y1, ...steps) => form(ctx, across(from, to).map(([px, u]) => [px, u ? y1 : y0]), base, ...steps);
        for (let i = 1; i < 9; i++) beam(i * 0.19 * m, (i * 0.19 + 0.06) * m, rail, floor - 0.1 * m, sh(post + s * i * 0.19 * m, 0, post + s * (i * 0.19 + 0.05) * m, 0, bright, 0.7));
        beam(0, 4 * m, rail - 0.05 * m, rail + 0.05 * m, sh(0, rail - 0.05 * m, 0, rail + 0.03 * m, bright, 0.6));
        beam(0, 4 * m, floor - 0.14 * m, floor - 0.06 * m);
        beam(-0.16 * m, 0.16 * m, -300, floor, sh(post - s * 0.17 * m, 0, post - s * 0.02 * m, 0, bright), sh(post + s * 0.2 * m, 0, post, 0, dark));
        beam(-0.2 * m, 0.2 * m, floor - 0.2 * m, floor + 0.02 * m, sh(post - s * 0.21 * m, 0, post - s * 0.02 * m, 0, bright), sh(post + s * 0.2 * m, 0, post, 0, dark));
      }
    },
  };
}
