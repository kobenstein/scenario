// The old plane of 2.07 to 2.09: three propellers, corrugated tin, a wing on its shoulders, round windows, wheels that never went in. Built from solid parts in metres like the planes in plane.mjs, so every camera can look at it.
// Its own directions are [ahead, up, right], the origin lies in the middle of its cabin. It is 18 m long and 28 m wide.
import { circlePts, clamp, form, halo, limb, mix, P, rgba, sh } from '../../../../bausatz/index.mjs';
import { facing, outline, together } from './eye.mjs';

const RAD = Math.PI / 180;
const TIN = { side: '#8c88c6', light: '#ffe9cf', shade: '#3a357f', deep: '#1c1a56', under: '#5a55a8', glow: '#9fe9f7' };
/** The tube from the nose to the tail: [ahead, radius, up] */
const TUBE = [[7.4, 1.25, 0], [6.6, 1.5, 0], [5, 1.72, 0.05], [2, 1.8, 0.1], [-1.5, 1.72, 0.16], [-4.2, 1.36, 0.36], [-6.8, 0.86, 0.66], [-8.8, 0.4, 0.95], [-9.3, 0.12, 1.02]];
const COWL = [[8.8, 0.72, 0], [8.6, 0.98, 0], [7.8, 1.14, 0], [7.3, 1.08, 0]];
const NACELLE = [[5.6, 0.62, -0.5], [5.4, 0.88, -0.5], [4.7, 1.02, -0.5], [3.2, 0.96, -0.5], [1.6, 0.34, -0.42]];
const OUT = 4.8; // how far out under the wing its engines hang, and its wheels under them
const WINDOW = { angle: 14 * RAD, r: 0.44, first: 4.4, step: 1.32, count: 6 };

const hullAt = (ahead) => {
  const i = clamp(TUBE.findIndex(([a]) => a <= ahead), 1, TUBE.length - 1);
  const [[a0, r0, u0], [a1, r1, u1]] = [TUBE[i - 1], TUBE[i]];
  const share = clamp((ahead - a0) / (a1 - a0));
  return [mix(r0, r1, share), mix(u0, u1, share)];
};
/** Point on the skin of the tube */
const skin = (ahead, angle, more = 0) => {
  const [radius, up] = hullAt(ahead);
  return [ahead, up + (radius + more) * Math.sin(angle), (radius + more) * Math.cos(angle)];
};
const round = ([ahead, radius, up], right = 0, count = 18) => Array.from({ length: count }, (_, i) => {
  const angle = (i / count) * 2 * Math.PI;
  return [ahead, up + radius * Math.sin(angle), right + radius * Math.cos(angle)];
});
const half = (one, other, share = 0.5) => [mix(one[0], other[0], share), mix(one[1], other[1], share)];
/** A light or a shadow that comes from the point `a` of the screen and is gone at the point `b` */
const from = (a, b, colour, alpha) => sh(a[0], a[1], b[0], b[1], colour, alpha);

/** One propeller: a thin disc of air with three blades that can still be made out */
function propeller(ctx, to, [ahead, up, right], radius, turn, k) {
  const at = (angle, r) => to([ahead, up + r * Math.sin(angle), right + r * Math.cos(angle)]);
  const disc = Array.from({ length: 30 }, (_, i) => at((i / 30) * 2 * Math.PI, radius));
  if (disc.some((point) => point[3] < 0.05)) return;
  form(ctx, disc, rgba('#cfe9ff', 0.17));
  for (const blade of [0, 1, 2]) {
    const a = turn + (blade * 2 * Math.PI) / 3;
    for (const [wide, alpha] of [[0.5, 0.16], [0.26, 0.24], [0.1, 0.5]]) form(ctx, [at(a, 0.1), at(a - wide, radius * 0.97), at(a - wide * 0.5, radius), at(a, radius * 0.97)], rgba('#e6f4ff', alpha));
  }
  const hub = to([ahead + 0.3, up, right]);
  form(ctx, circlePts(hub[0], hub[1], Math.max(1.2, 0.3 * k), 16), TIN.light, sh(hub[0] + 0.3 * k, hub[1] + 0.3 * k, hub[0] - 0.1 * k, hub[1] - 0.1 * k, TIN.shade, 0.8));
}
/** A round body along the plane from its rings, with light from above and the glow of its own line from below */
function body(ctx, to, rings, right, below) {
  const seen = rings.map((ring) => round(ring, right).map(to));
  const [a, r, u] = rings[Math.floor(rings.length / 2)];
  const [top, foot] = [to([a, u + r, right]), to([a, u - r, right])];
  form(ctx, together(seen.slice(1).map((ring, i) => outline([...seen[i], ...ring]))), TIN.side, from(foot, half(foot, top, 0.8), TIN.deep, 0.95), from(top, half(top, foot, 0.55), TIN.light, 0.9), below && from(foot, half(foot, top, 0.3), TIN.glow, 0.5));
}

/** One wing. over = we look down on it, flex lifts its tip */
function wing(ctx, to, side, { over, flex, k }) {
  const tip = [[1.9, 1.7 + flex, 12.6], [1.5, 1.72 + flex, 13.5], [0.7, 1.73 + flex, 14], [-0.5, 1.73 + flex, 14], [-1.3, 1.7 + flex, 13.3]];
  const corners = [[3.5, 1.55, 0.6, 0.7], ...tip.map((point) => [...point, 0.14]), [-2.3, 1.5, 0.6, 0.3]].map(([a, u, r, thick]) => [a, u, r * side, thick]);
  const drop = over ? 0.5 : -0.5;
  const flat = corners.map(([a, u, r, thick]) => to([a, u + drop * thick, r]));
  const thick = outline(corners.flatMap(([a, u, r, w]) => [to([a, u + w / 2, r]), to([a, u - w / 2, r])]));
  const [front, back, lead, trail] = [flat[0], flat.at(-1), flat[1], flat[5]];
  const at = (across, out) => half(half(front, lead, out), half(back, trail, out), across); // across 0 = front edge, out 0 = root
  form(ctx, thick, over ? TIN.light : TIN.deep);
  form(ctx, flat, over ? TIN.side : TIN.under,
    from(half(back, trail), half(half(back, trail), half(front, lead), 0.85), TIN.deep, 0.85),
    from(half(front, back), half(half(front, back), half(lead, trail), 0.42), over ? TIN.shade : TIN.deep, 0.75),
    from(half(lead, trail), half(half(lead, trail), half(front, back), 0.8), over ? TIN.light : TIN.glow, 0.6));
  if (k > 5) { // the ribs of the tin, the flap behind the wing, and one patch
    const line = (a, b, w) => limb([a, b], [w * k, w * k], 4);
    form(ctx, together(Array.from({ length: 21 }, (_, i) => line(at(0.03, 0.05 + i * 0.045), at(0.97, 0.05 + i * 0.045), 0.024))), rgba(TIN.deep, 0.5));
    form(ctx, line(at(0.76, 0.02), at(0.76, 0.98), 0.055), rgba(TIN.deep, 0.75));
    const patch = [at(0.2, 0.62), at(0.2, 0.76), at(0.62, 0.77), at(0.62, 0.61)];
    if (side < 0) form(ctx, patch, over ? '#c9a08f' : '#a3788f', from(patch[0], patch[2], TIN.light, 0.4));
  }
  form(ctx, limb([front, half(front, lead), lead], [0.17 * k, 0.12 * k, 0.06 * k], 12), over ? '#fff6e6' : '#cfcaf6');
}
/** What hangs under one wing: struts, the engine, and below it a fat wheel in its shoe */
function engine(ctx, to, side, { ahead, k, turn, under, flex }) {
  const out = OUT * side;
  const bar = (a, b, w, tone = TIN.shade) => form(ctx, limb([to(a), to(b)], [w * k, w * k], 6), tone);
  for (const a of [4.2, 1.9]) bar([a, -0.2, out], [a - 0.6, 1.45 + 0.35 * flex, out], 0.1);
  bar([3.8, -0.7, out], [3, 0.9, 1.4 * side], 0.09);
  bar([3.4, -0.9, out], [2.8, -1.4, 1 * side], 0.09);
  const hub = [3, -3.3, out];
  bar([3.9, -1.2, out], hub, 0.15);
  bar([2.2, -1.2, out], hub, 0.11);
  const foot = to(hub);
  const wheel = (radius, back) => Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * 2 * Math.PI; return [hub[0] + radius * Math.cos(a) * (Math.cos(a) < 0 ? back : 1), hub[1] + radius * Math.sin(a)]; });
  const solid = (list, wide) => outline(list.flatMap(([a, u]) => [to([a, u, out + wide]), to([a, u, out - wide])]));
  form(ctx, solid(wheel(0.8, 1), 0.26), '#141244', from(to([hub[0], hub[1] + 0.8, out]), foot, '#4b4690', 0.8));
  form(ctx, solid(wheel(1, 1.8).filter(([, u]) => u > hub[1] - 0.2), 0.36), TIN.side, from(to([hub[0], hub[1] + 1, out]), foot, TIN.light, 0.8), from(to([hub[0], hub[1] - 0.4, out]), foot, TIN.deep, 0.8));
  body(ctx, to, NACELLE, out, under);
  if (ahead) propeller(ctx, to, [5.95, -0.5, out], 1.8, turn * 1.07 + side, k);
}

/**
 * The old plane. see = a camera from eye.mjs, where = its place from eye.mjs. turn = angle of its propellers in radians, t in seconds
 * lit 0..1 = light in its cabin
 */
export function oldPlane(ctx, see, where, { t = 0, turn = 9 * t, lit = 1 } = {}) {
  const view = where.local(see.at);
  const to = (point) => see(where.put(point));
  const middle = to([0, 0, 0]);
  if (middle[3] < see.near) return;
  const k = middle[2] * where.size;
  const near = view[2] >= 0 ? 1 : -1;
  const flex = 0.12 * Math.sin(2.1 * t);
  const under = view[1] < 1.6;
  const wings = { over: !under, flex, k };
  const engines = { ahead: view[0] > 2, k, turn, under, flex };
  const sheet = (points, thick) => outline(points.flatMap(([a, u, r]) => [to([a, u + thick, r]), to([a, u - thick, r])]));
  const stabiliser = (side) => {
    const points = [[-7, 1.05, 0.4], [-7.5, 1.1, 3.4], [-7.9, 1.1, 3.9], [-8.6, 1.1, 3.9], [-9.1, 1.1, 3.4], [-9, 1.05, 0.4]].map(([a, u, r]) => [a, u, r * side]);
    form(ctx, sheet(points, 0.07), under ? TIN.under : TIN.side, from(to(points[5]), to(points[1]), TIN.deep, 0.8), from(to(points[3]), to(points[0]), under ? TIN.glow : TIN.light, 0.5));
  };
  const fin = () => {
    const points = [[-6.2, 1.1], [-7, 2.5], [-7.7, 3.4], [-8.5, 3.75], [-9.3, 3.5], [-9.75, 2.7], [-9.8, 1.7], [-9.4, 0.9]];
    form(ctx, outline(points.flatMap(([a, u]) => [to([a, u, 0.08]), to([a, u, -0.08])])), '#d79f38', from(to([-8, 1, 0]), to([-8.4, 3, 0]), P.g4, 0.85), from(to([-7.4, 3.6, 0]), to([-9, 2, 0]), P.g0, 0.7));
    if (k > 5) form(ctx, limb([to([-8.5, 1, 0]), to([-8.7, 3.6, 0])], [0.05 * k, 0.04 * k], 6), rgba(P.g5, 0.7));
  };

  if (under) { // from below: both wings lie behind the tube, what hangs under them lies in front
    wing(ctx, to, near, wings);
    wing(ctx, to, -near, wings);
    engine(ctx, to, -near, engines);
    fin();
  } else engine(ctx, to, -near, engines);
  stabiliser(-near);

  // the tube
  const rings = TUBE.map((ring) => round(ring).map(to));
  const whole = together(rings.slice(1).map((ring, i) => outline([...rings[i], ...ring])));
  const seen = facing(view, 1.7);
  const here = clamp(view[0], -4, 6);
  const [top, foot] = [90, -90].map((angle) => to(skin(here, angle * RAD)));
  const line = (angle, w, colour) => (c) => {
    if (!seen.part(angle - 0.02, angle + 0.02)) return;
    const points = [7.2, 5, 2, -1.5, -4.2, -6.8, -8.8].map((a) => to(skin(a, angle, 0.01)));
    form(c, limb(points, points.map((_, i) => w * k * (1 - 0.1 * i)), 14), colour);
  };
  const patch = (a0, a1, low, high, colour) => (c) => {
    if (!seen.part(low * RAD, high * RAD)) return;
    const points = [[a0, low], [a0, high], [a1, high], [a1, low]].map(([a, angle]) => to(skin(a, angle * RAD, 0.02)));
    form(c, points, colour, from(points[1], points[3], TIN.light, 0.35));
    for (const [i, point] of points.entries()) for (const share of [0.12, 0.5, 0.88]) { const [x, y] = half(point, points[(i + 1) % 4], share); form(c, circlePts(x, y, 0.045 * k, 8), rgba(TIN.deep, 0.8)); }
  };
  form(ctx, whole, TIN.side,
    from(foot, half(foot, top, 0.72), TIN.deep, 0.95), from(top, half(top, foot, 0.5), TIN.light, 0.95), under && from(foot, half(foot, top, 0.26), TIN.glow, 0.5),
    from(to([-9.3, 1, 0]), to([-2, 0.4, 0]), TIN.shade, 0.6),
    ...(k > 5 ? Array.from({ length: 26 }, (_, i) => line((i / 26) * 2 * Math.PI, 0.022, rgba(TIN.deep, 0.42))) : []),
    k > 5 && patch(1.8, -0.4, -58, -26, '#b98f8c'), k > 5 && patch(1.8, -0.4, 206, 238, '#b98f8c'), k > 5 && patch(-4.6, -6.2, 10, 50, '#6f79bd'), k > 5 && patch(-4.6, -6.2, 130, 170, '#6f79bd'));

  // round windows with somebody's light behind them, and the panes of the cockpit
  for (const side of [1, -1]) {
    const angle = side > 0 ? WINDOW.angle : Math.PI - WINDOW.angle;
    if (!seen.part(angle - 0.05, angle + 0.05)) continue;
    for (let i = 0; i < WINDOW.count; i++) {
      const ahead = WINDOW.first - WINDOW.step * i;
      const pane = (radius) => Array.from({ length: 18 }, (_, n) => { const a = (n / 18) * 2 * Math.PI; return to(skin(ahead + radius * Math.cos(a), angle + (side * radius * Math.sin(a)) / 1.75, 0.03)); });
      const [x, y] = to(skin(ahead, angle, 0.03));
      if (k * WINDOW.r < 1.8) { form(ctx, circlePts(x, y, Math.max(1, WINDOW.r * k), 8), P.g1); continue; }
      halo(ctx, x, y, 1.5 * k, P.amber, 0.45 * lit);
      const [rim, glass] = [pane(WINDOW.r + 0.13), pane(WINDOW.r)];
      form(ctx, rim, TIN.shade, from(rim[4], rim[13], TIN.light, 0.6));
      form(ctx, glass, P.g1, from(glass[13], glass[4], '#d9783c', 0.9), from(glass[5], [x, y], P.g0, 0.9));
    }
  }
  for (const [low, high] of [[34, 62], [66, 88], [92, 114], [118, 146]]) {
    if (!seen.part(low * RAD, high * RAD)) continue;
    const points = [[6.9, low], [6.9, high], [5.9, high], [5.9, low]].map(([a, angle]) => to(skin(a, angle * RAD, 0.03)));
    form(ctx, points, '#16144c', from(points[0], points[2], P.c2, 0.7));
  }
  body(ctx, to, COWL, 0, under);
  if (k > 5 && view[0] > 0) for (let i = 0; i < 9; i++) { // the cylinders of its engine
    const a = (i / 9) * 2 * Math.PI;
    const [x, y, , deep] = to([8.3, 1.02 * Math.sin(a), 1.02 * Math.cos(a)]);
    if (deep > to([8.3, 0, 0])[3] + 0.4 * where.size) continue;
    form(ctx, circlePts(x, y, 0.17 * k, 12), TIN.deep, sh(x, y - 0.2 * k, x, y + 0.1 * k, '#6f6abf', 0.8));
  }
  if (view[0] > -4) propeller(ctx, to, [9.05, 0, 0], 1.9, turn, k);

  stabiliser(near);
  if (!under) { // from above the wing lies on everything
    fin();
    wing(ctx, to, -near, wings);
    engine(ctx, to, near, engines);
    wing(ctx, to, near, wings);
  } else engine(ctx, to, near, engines);
  for (const side of [-1, 1]) { // the lamps at its wing tips
    const [x, y] = to([0.4, 1.75 + flex, 14 * side]);
    halo(ctx, x, y, Math.max(5, 1.2 * k), side > 0 ? '#8dffd6' : P.amber, 0.9);
    form(ctx, circlePts(x, y, Math.max(1.2, 0.16 * k), 10), P.g0);
  }
}
