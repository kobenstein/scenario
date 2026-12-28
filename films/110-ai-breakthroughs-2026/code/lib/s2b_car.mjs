// The car without a driver (2.39 to 2.44): nobody's model, long and round, with a half round dome on its roof. One solid thing in the room, so any camera may look at it and every door opens.
//   car(ctx, cam, { x, z, door, on, glow, simple, number })   it points along +X, its doors for us are on the side +Z
import { form, halo, limb, lin, mix, mixHex, s2, sh } from '../../../../bausatz/index.mjs';
import { dome } from './s2b_numbers.mjs';

const WIDE = 0.92;
const ROOF = 0.68;
const BODY = [[-2.3, 0.42], [-2.38, 0.72], [-2.28, 1.02], [-1.6, 1.1], [1.12, 1.03], [2.05, 0.87], [2.36, 0.68], [2.32, 0.38], [1.9, 0.28], [-1.95, 0.28]];
const TOP = [[-2.38, 0.72, 1], [-2.28, 1.02, 1], [-1.6, 1.1, 1], [-1.12, 1.5, 0], [-0.1, 1.56, 0], [0.52, 1.47, 0], [1.14, 1.03, 1], [2.05, 0.87, 1], [2.36, 0.68, 1], [2.32, 0.38, 1]]; // u, height, 1 = as wide as the body, 0 = as wide as the roof
const DOOR = { hinge: -0.12, back: -1.12, low: 0.36, belt: 1.055, high: 1.44 };
export const PAINT = { base: '#5d6fa6', light: '#ffd7a6', dark: '#141a3e', glass: '#1a2352' };

/** Four corners of its windscreen on the screen: upper left, upper right, lower right, lower left, seen from the front */
export function windscreen(cam, x = 0, z = 0) {
  const near = [[0.55, 1.45, z + ROOF - 0.04], [0.55, 1.45, z - ROOF + 0.04], [1.1, 1.06, z - WIDE + 0.1], [1.1, 1.06, z + WIDE - 0.1]].map(([u, v, w]) => cam.put([x + u, v, w]).slice(0, 2));
  return near[0][0] <= near[1][0] ? near : [near[1], near[0], near[3], near[2]];
}
/** The window of the rear door on our side: upper left, upper right, lower right, lower left (door closed) */
export const doorWindow = (cam, x = 0, z = 0) => [[-1.02, 1.42], [-0.16, 1.44], [-0.14, 1.12], [-1.1, 1.12]].map(([u, v]) => cam.put([x + u, v, z + mix(WIDE, ROOF, (v - 1.05) / 0.42)]).slice(0, 2));

/** door 0..1 = how far the rear door stands open, on 0..1 = the dome, glow 0..1 = light inside, lamps 0..1 = headlights, tone = its paint in this light, dirL = where the light comes from: [x, y, z] */
export function car(ctx, cam, { x = 0, z = 0, door = 0, on = 1, glow = 0, lamps = 0, tone = PAINT, simple = false, spin = 0 } = {}) {
  const at = (u, v, w) => [x + u, v, z + w];
  const face = (points, colour, ...steps) => cam.face(ctx, points, colour, ...steps);
  const near = cam.eye[2] > z ? 1 : -1;
  const wide = (t) => (t ? WIDE : ROOF);
  // the shadow under it
  face([at(-2.5, 0.004, -1.05), at(2.45, 0.004, -1.05), at(2.45, 0.004, 1.05), at(-2.5, 0.004, 1.05)], 'rgba(8,10,30,0.72)');
  // tyres on the far side peep out below
  const wheel = (u, w, full) => {
    const ring = (r, steps = 26) => Array.from({ length: steps }, (_, i) => cam.put(at(u + r * Math.cos((i / steps) * 6.283), 0.34 + r * Math.sin((i / steps) * 6.283), w)).slice(0, 2));
    if (cam.depth(at(u, 0.34, w)) < 0.3) return;
    const outer = ring(0.345);
    const [cx, cy, k] = cam.put(at(u, 0.34, w));
    form(ctx, outer, '#0c0e24', ...(full && !simple ? [sh(cx - 0.36 * k, cy - 0.3 * k, cx, cy, '#6a74a8', 0.5)] : []));
    if (!full) return;
    form(ctx, ring(0.215), '#39406e', sh(cx - 0.2 * k, cy - 0.2 * k, cx + 0.05 * k, cy, '#c9cfe8', 0.8));
    if (simple) return;
    for (let i = 0; i < 5; i++) { const a = spin + (i / 5) * 6.283; form(ctx, limb([[cx, cy], cam.put(at(u + 0.19 * Math.cos(a), 0.34 + 0.19 * Math.sin(a), w)).slice(0, 2)], [0.03 * k, 0.022 * k], 6), '#161a3c'); }
  };
  for (const u of [-1.45, 1.42]) wheel(u, -near * (WIDE - 0.06), false);
  // everything that lies between the two sides: boot, rear window, roof, windscreen, bonnet, front
  TOP.slice(1).forEach((b, i) => {
    const a = TOP[i];
    const [du, dv] = [b[0] - a[0], b[1] - a[1]];
    const normal = [-dv, du, 0];
    const points = [at(a[0], a[1], -wide(a[2])), at(b[0], b[1], -wide(b[2])), at(b[0], b[1], wide(b[2])), at(a[0], a[1], wide(a[2]))];
    if (!cam.faces(points[0], normal)) return;
    const glass = i === 2 || i === 5;
    face(points, glass ? tone.glass : tone.base, cam.sh(points[1], points[3], tone.light, glass ? 0.3 : 0.62), cam.sh(points[2], points[0], tone.dark, 0.6));
    if (glass && i === 5 && glow > 0) face(points.map((p, j) => [p[0], p[1], mix(p[2], z, j ? 0.12 : 0.12)]), `rgba(255,206,140,${0.34 * glow})`);
  });
  // the side of the body towards us
  const s = near;
  const flank = BODY.map(([u, v]) => at(u, v, s * WIDE));
  face(flank, tone.base, cam.sh(at(-2, 1.1, s * WIDE), at(-1.6, 0.55, s * WIDE), tone.light, 0.8), cam.sh(at(0, 0.22, s * WIDE), at(0, 0.75, s * WIDE), tone.dark, 0.95));
  const upper = [[-1.6, 1.1], [-1.12, 1.5], [-0.1, 1.56], [0.52, 1.47], [1.14, 1.03]].map(([u, v]) => at(u, v, s * mix(WIDE, ROOF, (v - 1.05) / 0.45)));
  face(upper, tone.base, cam.sh(upper[1], upper[3], tone.light, 0.7), cam.sh(upper[4], upper[1], tone.dark, 0.5));
  const pane = (points) => { const p = points.map(([u, v]) => at(u, v, s * (mix(WIDE, ROOF, (v - 1.05) / 0.45) + 0.006))); face(p, tone.glass, cam.sh(p[0], p[2], '#9fb4ec', 0.45), ...(glow > 0 ? [cam.sh(p[3], p[0], '#ffcf92', 0.7 * glow)] : [])); };
  pane([[-0.02, 1.44], [0.46, 1.4], [0.94, 1.12], [-0.02, 1.12]]);
  pane([[-1.08, 1.42], [-0.14, 1.44], [-0.12, 1.12], [-1.36, 1.12]]); // its last corner stays with the body when the door opens
  if (s > 0) opened(cam, at, face, door, glow, tone); // also when it is shut: the same leaf, so nothing jumps when it begins to turn
  if (!simple) {
    for (const [u0, u1] of [[-0.08, -0.06], [1.0, 1.02], [-1.14, -1.12]]) face([at(u0, 0.36, s * (WIDE + 0.004)), at(u1, 0.36, s * (WIDE + 0.004)), at(u1, 1.05, s * (WIDE + 0.004)), at(u0, 1.05, s * (WIDE + 0.004))], 'rgba(10,14,44,0.6)');
    face([at(0.06, 0.86, s * (WIDE + 0.01)), at(0.28, 0.86, s * (WIDE + 0.01)), at(0.28, 0.89, s * (WIDE + 0.01)), at(0.06, 0.89, s * (WIDE + 0.01))], '#c9d2ee');
  }
  for (const u of [-1.45, 1.42]) {
    const arch = Array.from({ length: 16 }, (_, i) => at(u + 0.43 * Math.cos((i / 15) * Math.PI), Math.max(0.28, 0.34 + 0.43 * Math.sin((i / 15) * Math.PI)), s * (WIDE + 0.004)));
    face(arch, '#0a0c22');
    wheel(u, s * (WIDE - 0.02), true);
  }
  // lamps
  if (cam.eye[0] > x + 2) {
    for (const w of [-0.66, 0.66]) {
      face([at(2.3, 0.76, w - 0.2), at(2.3, 0.76, w + 0.2), at(2.37, 0.62, w + 0.2), at(2.37, 0.62, w - 0.2)], '#fff3d2');
      if (lamps > 0) { const [lx, ly, k] = cam.put(at(2.4, 0.68, w)); halo(ctx, lx, ly, 0.9 * k, '#ffe2a8', 0.6 * lamps * Math.min(1, (cam.eye[0] - x - 2) / 1.2), { grain: 0.2 }); }
    }
  }
  if (cam.eye[0] < x - 1.6) for (const w of [-0.68, 0.68]) face([at(-2.36, 0.9, w - 0.18), at(-2.36, 0.9, w + 0.18), at(-2.38, 0.8, w + 0.18), at(-2.38, 0.8, w - 0.18)], '#ff9f6a');
  // the dome
  cam.on(ctx, at(-0.28, 1.545, 0), (c) => { c.scale(0.0036, 0.0036); dome(c, on, '14', simple ? 118 : 112); });
}
/** The opening with the warm inside, and the door itself, hinged at its front edge */
function opened(cam, at, face, door, glow, tone) {
  const w = WIDE + 0.006;
  const { hinge, back, low, belt, high } = DOOR;
  const inner = [at(back, low, w), at(hinge, low, w), at(hinge, belt, w), at(hinge, high, ROOF + 0.02), at(back + 0.02, high - 0.02, ROOF + 0.02), at(back - 0.02, belt, w)];
  if (door > 0) {
    face(inner, '#6b3a2c', cam.sh(at(back, high, w), at(hinge, low, w), '#ffdca0', 0.95), cam.sh(at(hinge, low, w), at(back, belt, w), '#2c1230', 0.7));
    face([at(back + 0.02, 0.6, w + 0.002), at(hinge - 0.24, 0.6, w + 0.002), at(hinge - 0.22, 0.42, w + 0.002), at(back + 0.02, 0.42, w + 0.002)], '#c07a4a', cam.sh(at(back, 0.62, w), at(hinge, 0.44, w), '#ffe6b8', 0.8));
    face([at(back + 0.03, 1.12, w + 0.002), at(back + 0.22, 1.12, w + 0.002), at(back + 0.3, 0.6, w + 0.002), at(back + 0.02, 0.6, w + 0.002)], '#a9623e', cam.sh(at(back, 1.1, w), at(back + 0.3, 0.7, w), '#ffe6b8', 0.7));
  }
  const a = door * 1.12;
  const long = hinge - back;
  const p = (share, v, lean = 0) => at(hinge - long * share * Math.cos(a), v, WIDE + long * share * Math.sin(a) - lean);
  const leaf = [p(0, low), p(1, low), p(1.02, belt), p(0, belt)];
  const apart = s2(lin(0, 0.3, door)); // shut, it has the light of the body and the window of all the others. The lamp inside and its dark frame only show as it turns
  face(leaf, tone.base, ...(apart > 0 ? [cam.sh(p(1, belt), p(0.2, 0.6), glow > 0.3 ? '#ffd9a0' : tone.light, 0.75 * apart)] : []), cam.sh(p(0.5, mix(0.22, low, apart)), p(0.5, mix(0.75, 0.8, apart)), tone.dark, 0.93));
  const frame = [p(0, belt), p(1.02, belt), p(0.96, high, 0.18), p(0, high, 0.2)];
  face(frame, mixHex(tone.base, tone.dark, apart));
  const pane = [p(0.9, high - 0.04, 0.16), p(0.07, high - 0.04, 0.16), p(0.07, belt + 0.05, 0.03), p(0.95, belt + 0.05, 0.03)];
  face(pane, mixHex(tone.glass, '#4c5d9c', apart), cam.sh(pane[0], pane[2], mixHex('#9fb4ec', '#ffe0b0', apart), mix(0.45, 0.6, apart)), ...(glow > 0 && apart < 1 ? [cam.sh(pane[3], pane[0], '#ffcf92', 0.7 * glow * (1 - apart))] : []));
}
