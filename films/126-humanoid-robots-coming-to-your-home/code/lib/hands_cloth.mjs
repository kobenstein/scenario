// Towels under giant hands: a folded one that gives way when a hand pats it, and one that is just being folded over.
import { clamp, form, mix, orb } from '../../../../bausatz/index.mjs';
import { fall, lampsFrom } from '../../../../bausatz/hands-light.mjs';
import { plateLight } from '../../../../bausatz/hands-solid.mjs';
import { SOCK } from './look.mjs';

const TERRY = ['#efe5d0', '#fffdf0', '#8f7fb2'];
const BAND = [SOCK.blue, '#8fb0ff', '#1d2f7c'];

/**
 * A folded towel, its layers to us, seen a little from above. x, y = middle of its upper front edge, w = width in px · layers = folds on top of each other · rise = how much of its upper side we see
 * dent = { at: −1..1 along the front, deep 0..1, wide }: a hand presses there. The cloth gives way and all layers below a little less: pat() in the hands has the timing
 * colours, band = [base, lit, shadow] of the cloth and of its woven stripes
 */
export function towel(ctx, x, y, w, { layers = 4, rise = 0.24, thick = 0.075, dent = null, l = 0.2, r = 1, top = 0, under = 0, shade = 0.75, colours = TERRY, band = BAND, flat = null } = {}) {
  const light = lampsFrom({ l, r, top, under });
  const [base, lit, dark] = colours;
  const h = thick * w;
  const press = (u, layer) => (dent ? dent.deep * 0.85 * h * Math.exp(-(((u * 2 - 1 - dent.at) / (dent.wide ?? 0.42)) ** 2)) * (1 - layer / (layers + 0.6)) ** 1.1 : 0);
  const steps = 48;
  const reach = (dent?.wide ?? 0.42) * 0.5 * w;
  const wave = (u, i) => 0.05 * h * Math.sin(u * 5 + 2.1 * i);
  /** The upper line of a layer; the lowest one lies flat on the table */
  const line = (i, from = 0, to = 1) => Array.from({ length: steps + 1 }, (_, k) => {
    const u = mix(from, to, k / steps);
    return [x + (u - 0.5) * w, y + i * h + press(u, i) + (i && i < layers ? wave(u, i) : 0)];
  });
  const topAt = (u, v) => { // a place on the upper side: v = 0 front, 1 back
    const give = press(u, 0) * mix(1, 0.35, v);
    return [x + (u - 0.5) * w * mix(1, 0.93, v), y - rise * w * v + give];
  };
  const face = [...line(0), ...Array.from({ length: steps + 1 }, (_, k) => topAt(1 - k / steps, 1))];
  // the folds: every second one is closed on the left, the others on the right
  for (let i = layers - 1; i >= 0; i--) {
    const [upper, lower] = [line(i), line(i + 1)];
    const round = (end, sign) => {
      const [a, b] = [upper.at(end), lower.at(end)];
      return Array.from({ length: 9 }, (_, k) => {
        const angle = -Math.PI / 2 + ((k + 1) / 10) * Math.PI;
        return [(a[0] + b[0]) / 2 + sign * 0.5 * h * Math.cos(angle), mix(a[1], b[1], 0.5 + 0.5 * Math.sin(angle))];
      });
    };
    const outline = [...upper, ...round(-1, 1), ...[...lower].reverse(), ...round(0, -1).reverse()];
    if (flat) {
      form(ctx, outline, flat);
      continue;
    }
    const middle = y + (i + 0.5) * h;
    form(ctx, outline, base,
      fall(x, middle + 0.62 * h, x, middle - 0.2 * h, dark, shade, w),
      ...plateLight(outline, light, colours, 0.5 * shade, { deep: 0.4, litTo: 0.8 }),
      fall(x, middle - 0.62 * h, x, middle - 0.28 * h, lit, 0.7 * light.bright, w));
    if (dent?.deep > 0.02) form(ctx, outline, null, orb(x + (dent.at * w) / 2, middle + press(0.5 + dent.at / 2, i), 1.15 * reach, dark, 0.75 * clamp(dent.deep) * shade, 1.1)); // under the hand the folds are squeezed together
  }
  if (flat) {
    form(ctx, face, flat);
    return;
  }
  form(ctx, face, base, ...plateLight(face, light, colours, shade, { deep: 0.5 }), fall(x, y - rise * w, x, y - 0.55 * rise * w, dark, 0.3 * shade, w));
  if (dent && dent.deep > 0.02) { // the hollow: dark where it falls away from the lamp, lit where it climbs up to it again
    const at = topAt((dent.at + 1) / 2, 0.35);
    const side = light.side[0] >= 0 ? 1 : -1;
    ctx.save();
    ctx.globalAlpha *= clamp(dent.deep * 1.3);
    const patch = (aside, colour, alpha) => [-0.45, 0, 0.45].map((more) => orb(at[0] + (aside + more) * reach, at[1], 0.62 * reach, colour, alpha, 1));
    form(ctx, face, null, ...patch(0.4 * side, dark, 0.5 * shade), ...patch(-0.95 * side, lit, 0.3 * light.bright));
    ctx.restore();
  }
  for (const [from, to] of [[0.815, 0.835], [0.855, 0.905], [0.925, 0.945]]) { // woven stripes
    const stripe = [topAt(from, 0), topAt(to, 0), ...[0.33, 0.66, 1].map((v) => topAt(to, v)), ...[1, 0.66, 0.33].map((v) => topAt(from, v))];
    form(ctx, stripe, band[0], ...plateLight(face, light, band, shade, { deep: 0.5 }));
    const front = [topAt(from, 0), topAt(to, 0), [topAt(to, 0)[0], topAt(to, 0)[1] + 0.9 * h], [topAt(from, 0)[0], topAt(from, 0)[1] + 0.9 * h]];
    form(ctx, front, band[0], fall(x, y + 1.05 * h, x, y + 0.3 * h, band[2], shade, w));
  }
}
/**
 * A towel that is folded over: its right end comes up and lies down on the left. x, y = middle of the table line below it, w = its width when flat, u 0..1 = flat to folded
 * depth = [dx, dy] how far it goes back into the picture. Returns { hold: [x, y] of the end in the hand, angle = where the cloth points there }
 */
export function towelFold(ctx, x, y, w, u, { depth = [0.05, -0.2], l = 0.2, r = 1, top = 0, under = 0, shade = 0.75, colours = TERRY, band = BAND, flat = null, draw = true } = {}) {
  const light = lampsFrom({ l, r, top, under });
  const back = [depth[0] * w, depth[1] * w];
  const thick = 0.03 * w;
  const turn = Math.PI * clamp(1.25 * u + 0.12 * Math.sin(Math.PI * u)); // how far the end has turned over
  const lift = Math.sin(Math.PI * u) ** 0.85;
  const end = [x + w * mix(0.5, -0.47, u), y - 0.3 * w * lift - thick * u];
  // Where the cloth leaves the table: from there to the end there is a little more cloth than the way is long
  let [start, right] = [x - 0.02 * w, x + 0.5 * w];
  for (let i = 0; i < 14; i++) {
    const c = (start + right) / 2;
    if (x + w / 2 - c > (1 + 0.16 * lift) * Math.hypot(end[0] - c, end[1] - y)) start = c;
    else right = c;
  }
  const free = x + w / 2 - start; // so much cloth is in the air
  const curve = (k) => {
    const [ax, ay] = [start + k, y];
    const [bx, by] = [end[0] - Math.cos(turn) * k, end[1] + Math.sin(turn) * 0.6 * k];
    return Array.from({ length: 41 }, (_, i) => {
      const v = i / 40;
      const [p, q, s, t] = [(1 - v) ** 3, 3 * v * (1 - v) ** 2, 3 * v * v * (1 - v), v ** 3];
      return [p * start + q * ax + s * bx + t * end[0], p * y + q * ay + s * by + t * end[1]];
    });
  };
  const long = (points) => points.reduce((sum, [px, py], i) => sum + (i ? Math.hypot(px - points[i - 1][0], py - points[i - 1][1]) : 0), 0);
  let [low, high] = [0, w];
  for (let i = 0; i < 12; i++) long(curve((low + high) / 2)) > free ? (high = (low + high) / 2) : (low = (low + high) / 2);
  const rest = u > 0.002 ? curve(low) : [[start, y], [end[0], end[1]]];
  const line = [...Array.from({ length: 13 }, (_, i) => [mix(x - w / 2, start, i / 12), y]), ...rest.slice(1)];
  const result = { hold: end, angle: (Math.atan2(end[1] - line.at(-3)[1], end[0] - line.at(-3)[0]) * 180) / Math.PI };
  if (!draw) return result;
  const lengths = [0];
  for (let i = 1; i < line.length; i++) lengths.push(lengths[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const total = lengths.at(-1);
  const at = (s) => {
    const i = Math.max(1, lengths.findIndex((v) => v >= s * total - 1e-6));
    const v = (s * total - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1);
    return [mix(line[i - 1][0], line[i][0], v), mix(line[i - 1][1], line[i][1], v)];
  };
  const behind = ([px, py]) => [px + back[0], py + back[1]];
  const strip = (from, to, n = 24) => {
    const front = Array.from({ length: n + 1 }, (_, i) => at(mix(from, to, i / n)));
    return [...front, ...front.map(behind).reverse()];
  };
  // runs of the cloth that show us the same side
  const count = 60;
  const sideAt = (s) => {
    const [a, b] = [at(clamp(s - 0.004)), at(clamp(s + 0.004))];
    return Math.sign((b[0] - a[0]) * back[1] - (b[1] - a[1]) * back[0]) || -1;
  };
  const runs = [];
  for (let i = 0; i < count; i++) {
    const side = sideAt((i + 0.5) / count);
    if (runs.at(-1)?.side === side) runs.at(-1).to = (i + 1) / count;
    else runs.push({ side, from: i / count, to: (i + 1) / count });
  }
  const paint = (outline, tone, over) => form(ctx, outline, flat ?? tone[0], ...(flat ? [] : over));
  for (const { side, from, to } of runs) {
    const outline = strip(from, to);
    const inner = side > 0; // the side that lay on the table
    paint(outline, colours, [...plateLight(outline, light, colours, inner ? shade : 0.8 * shade, { deep: inner ? 0.7 : 0.5, litTo: inner ? 0.55 : 1 }), inner && fall(x, y, x, y - 0.3 * w, colours[2], 0.5 * shade, 2 * w)]);
    if (flat) continue;
    for (const [a, b] of [[0.05, 0.062], [0.075, 0.105], [0.118, 0.13], [0.87, 0.882], [0.895, 0.925], [0.938, 0.95]]) {
      const [p, q] = [Math.max(a, from), Math.min(b, to)];
      if (q > p) paint(strip(p, q, 5), band, plateLight(outline, light, band, shade));
    }
  }
  if (!flat) { // its thick front edge
    const edge = Array.from({ length: 81 }, (_, i) => at(i / 80));
    const outer = edge.map(([px, py], i) => {
      const [a, b] = [edge[Math.max(0, i - 1)], edge[Math.min(80, i + 1)]];
      const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [px - ((b[1] - a[1]) / n) * thick * 0.7, py + ((b[0] - a[0]) / n) * thick * 0.7];
    });
    form(ctx, [...edge, ...outer.reverse()], colours[0], fall(x, y + thick, x, y - 0.4 * w * lift - thick, colours[2], 0.7 * shade, 2 * w));
  }
  return result;
}
