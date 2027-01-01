// Towels under giant hands: a folded one that gives way when a hand pats it, one that is just being folded over, and the woven label of 2.16.
import { clamp, form, mix, mixHex, orb, P, rrPts, trace, type } from '../../../../bausatz/index.mjs';
import { fall, lampsFrom } from '../../../../bausatz/hands-light.mjs';
import { hull } from '../../../../bausatz/hands-shape.mjs';
import { plateLight } from '../../../../bausatz/hands-solid.mjs';
import { SOCK } from './look.mjs';

const TERRY = ['#efe5d0', '#fffdf0', '#8f7fb2'];
const BAND = [SOCK.blue, '#8fb0ff', '#1d2f7c'];

/**
 * A folded towel, its layers to us, seen a little from above. x, y = middle of its upper front edge, w = width in px · layers = folds on top of each other · rise = how much of its upper side we see
 * dent = { at: −1..1 along the front, deep 0..1, wide, squeeze }: a hand presses there, squeeze 0..1 = how dark that makes the folds, without it as dark as it is deep. The cloth gives way and all layers below a little less: pat() in the hands has the timing
 * colours, band = [base, lit, shadow] of the cloth and of its woven stripes
 */
export function towel(ctx, x, y, w, { layers = 4, rise = 0.24, thick = 0.075, dent = null, l = 0.2, r = 1, top = 0, under = 0, shade = 0.75, colours = TERRY, band = BAND, flat = null } = {}) {
  const light = lampsFrom({ l, r, top, under });
  const [base, lit, dark] = colours;
  const h = thick * w;
  const press = (u, layer) => (dent ? dent.deep * 0.85 * h * Math.exp(-(((u * 2 - 1 - dent.at) / (dent.wide ?? 0.42)) ** 2)) * (1 - layer / (layers + 0.6)) ** 1.1 : 0);
  const steps = 48;
  const reach = (dent?.wide ?? 0.42) * 0.5 * w;
  const squeeze = dent?.squeeze ?? dent?.deep ?? 0;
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
    if (squeeze > 0.02) form(ctx, outline, null, orb(x + (dent.at * w) / 2, middle + press(0.5 + dent.at / 2, i), 1.15 * reach, dark, 0.75 * clamp(squeeze) * shade, 1.1)); // under the hand the folds are squeezed together
  }
  if (flat) {
    form(ctx, face, flat);
    return face;
  }
  form(ctx, face, base, ...plateLight(face, light, colours, shade, { deep: 0.5 }), fall(x, y - rise * w, x, y - 0.55 * rise * w, dark, 0.3 * shade, w));
  if (squeeze > 0.02) { // the hollow: dark where it falls away from the lamp, lit where it climbs up to it again
    const at = topAt((dent.at + 1) / 2, 0.35);
    const side = light.side[0] >= 0 ? 1 : -1;
    ctx.save();
    ctx.globalAlpha *= clamp(squeeze * 1.3);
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
  return face;
}
/** Its woven stripes, as shares of its length */
const STRIPES = [[0.05, 0.062], [0.075, 0.105], [0.118, 0.13], [0.87, 0.882], [0.895, 0.925], [0.938, 0.95]];
/**
 * A towel that is folded over: its right end comes up and lies down on the left. x, y = middle of the table line below it, w = its width when flat, u 0..1 = flat to folded
 * depth = [dx, dy] how far it goes back into the picture · loft 0..1: folded cloth stands up a little until somebody pats it · dent = { at: x in the picture, deep 0..1, wide in px }: a hand presses there
 * plies = layers of cloth in each half: 2 = a towel that was folded once before, then its thickness is really there and four layers lie on each other at the end · thickness of a half, gap between the two halves, puff = how far the loft lifts the upper one, all as shares of w · stripes = where the woven stripes are, shares of its length
 * Returns { hold: [x, y] of the end in the hand, angle = where the cloth points there, face = outline of the whole cloth, for the shadow of a hand on it }
 */
export function towelFold(ctx, x, y, w, u, { depth = [0.05, -0.2], l = 0.2, r = 1, top = 0, under = 0, shade = 0.75, colours = TERRY, band = BAND, flat = null, loft = 0, dent = null, draw = true, plies = 1, thickness = 0.03, gap = 0.014, puff = 0.036, stripes = STRIPES } = {}) {
  const light = lampsFrom({ l, r, top, under });
  const back = [depth[0] * w, depth[1] * w];
  const thick = thickness * w;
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
  const settled = clamp((u - 0.72) / 0.28) ** 2 * (3 - 2 * clamp((u - 0.72) / 0.28));
  if (settled > 0) { // it comes to lie: below flat, above flat, and a round fold between them
    const r = gap * w;
    const fold = x + 0.012 * w;
    line.forEach((p, i) => {
      const round = clamp((i - 12) / 9);
      const lies = i <= 12 ? [mix(x - w / 2, fold, i / 12), y]
        : i <= 21 ? [fold + 1.25 * r * Math.sin(Math.PI * round), y - r * (1 - Math.cos(Math.PI * round))]
          : [mix(fold, x - 0.47 * w, (i - 21) / (line.length - 22)), y - 2 * r];
      p[0] = mix(p[0], lies[0], settled);
      p[1] = mix(p[1], lies[1], settled);
    });
  }
  const bend = line.reduce((best, p, i) => (p[0] > line[best][0] ? i : best), 0);
  const stands = loft * clamp((u - 0.75) / 0.25) ** 2;
  if (stands > 0 || dent?.deep) line.forEach((p, i) => {
    const upper = i > bend ? (i - bend) / (line.length - 1 - bend) : 0;
    p[1] -= stands * puff * w * Math.sin(Math.PI * upper ** 0.8);
    if (dent) p[1] += dent.deep * 0.03 * w * (upper ? 1 : 0.12) * Math.exp(-(((p[0] - dent.at) / dent.wide) ** 2)) * clamp(1.4 * upper + (upper ? 0.3 : 1));
  });
  const result = { hold: line.at(-1).slice(), angle: (Math.atan2(line.at(-1)[1] - line.at(-3)[1], line.at(-1)[0] - line.at(-3)[0]) * 180) / Math.PI };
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
  const fine = plies > 1 ? 2600 : 260; // round a thick fold the outer side is much longer than the inner one: with few points it would get corners
  const near = plies > 1 ? 4 : 1;
  const edge = Array.from({ length: fine + 1 }, (_, i) => at(i / fine));
  const wide = thick * (plies > 1 ? 1 : mix(0.7, 1.3, settled));
  /** The front edge as far as a share of its thickness: 0 = the side we saw at first, 1 = the side that lay on the table */
  const away = (share) => edge.map(([px, py], i) => {
    const [a, b] = [edge[Math.max(0, i - near)], edge[Math.min(fine, i + near)]];
    const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [px - ((b[1] - a[1]) / n) * wide * share, py + ((b[0] - a[0]) / n) * wide * share];
  });
  const outer = away(1);
  result.face = hull([...line, ...line.map(behind), ...(plies > 1 ? [...outer, ...outer.map(behind)] : [])]);
  if (!draw) return result;
  const put = (list, s) => { const i = Math.min(fine - 1, Math.floor(s * fine)); return list[i].map((v, k) => mix(v, list[i + 1][k], s * fine - i)); };
  /** The side that lay on the table, once it has turned up: with real thickness it is as much higher */
  const upper = (from, to, n = 240) => {
    const front = Array.from({ length: n + 1 }, (_, i) => put(outer, mix(from, to, i / n)));
    return [...front, ...front.map(behind).reverse()];
  };
  // runs of the cloth that show us the same side
  const count = plies > 1 ? 600 : 60;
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
    const inner = side > 0; // the side that lay on the table
    const seen = inner && plies > 1 ? upper : strip;
    const outline = seen(from, to);
    paint(outline, colours, [...plateLight(outline, light, colours, inner ? shade : 0.8 * shade, { deep: inner ? 0.7 : 0.5, litTo: inner ? 0.55 : 1 }), inner && fall(x, y, x, y - 0.3 * w, colours[2], 0.5 * shade, 2 * w)]);
    if (flat) continue;
    for (const [a, b] of stripes) {
      const [p, q] = [Math.max(a, from), Math.min(b, to)];
      if (q > p) paint(seen(p, q, plies > 1 ? 40 : 5), band, plateLight(outline, light, band, shade));
    }
  }
  if (!flat && settled > 0) { // between the two halves it is dark
    const inner = line.map(([px, py], i) => [px, py + (i > bend ? -0.12 : 0.12) * thick]);
    ctx.save();
    ctx.globalAlpha *= settled;
    form(ctx, inner, mixHex(colours[2], '#2a1d4a', 0.35), fall(x, 0, x - 0.4 * w, 0, mixHex(colours[2], '#2a1d4a', 0.75), 0.7, 2 * w));
    ctx.restore();
  }
  if (!flat) { // its thick front edge
    const steps = (dark) => fall(x, y + thick, x, y - 0.4 * w * lift - thick, dark, 0.7 * shade, 2 * w);
    form(ctx, [...edge, ...[...outer].reverse()], colours[0], steps(colours[2]));
    form(ctx, (q) => { // the stripes run on over it
      const along = (list, a, b) => (plies > 1 ? Array.from({ length: 33 }, (_, i) => put(list, mix(a, b, i / 32))) : [put(list, a), put(list, b)]);
      for (const [a, b] of stripes) trace(q, [...along(edge, a, b), ...along(outer, b, a)]);
    }, band[0], steps(band[2]));
    for (let ply = 1; ply < plies; ply++) { // each layer is round in front: a dark line between two of them, light on the shoulder of the next
      const mid = away(ply / plies);
      const line = (half, colour, alpha, down = 0) => { ctx.save(); ctx.globalAlpha *= alpha; form(ctx, [...mid.map(([px, py]) => [px, py - half + down]), ...mid.map(([px, py]) => [px, py + half + down]).reverse()], colour); ctx.restore(); };
      line(0.11 * thick / plies, mixHex(colours[2], '#2a1d4a', 0.25), 0.75);
      line(0.2 * thick / plies, colours[2], 0.28, -0.12 * thick / plies);
    }
  }
  return result;
}

/**
 * The sewn-in label of the towel, seen from the front, big as a wall (2.16). x, y = its upper left corner, w, h = its size · lines = [[text, x, y, size], …] woven with cyan thread, x and y inside the label · shown 0..1 = how far the thread is woven, from top to bottom
 * dent = { x, y (inside the label), r = its radius, deep 0..1 }: the empty cloth gives way there; pat() in hands.mjs has the timing · lamp = [x, y] of the light in the picture
 */
export function label(ctx, x, y, w, h, { lines = [], shown = 1, dent = null, lamp = [x + 1.2 * w, y], colours = ['#e6d6bb', '#fff6e0', '#7d639a'], thread = P.c3, hem = true } = {}) {
  const [base, lit, dark] = colours;
  const unit = w / 1260; // the rows of the weave and the stitches grow with it
  const outline = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const from = [lamp[0] - x - w / 2, lamp[1] - y - h / 2];
  const n = Math.hypot(...from) || 1;
  const [dx, dy] = [from[0] / n, from[1] / n];
  const middle = [x + w / 2, y + h / 2];
  const far = 0.62 * Math.hypot(w, h);
  const cloth = (c) => trace(c, outline);
  form(ctx, cloth, base, fall(middle[0] - dx * far, middle[1] - dy * far, middle[0] + dx * 0.25 * far, middle[1] + dy * 0.25 * far, dark, 0.75, 2 * far), fall(middle[0] + dx * far, middle[1] + dy * far, middle[0] + dx * 0.3 * far, middle[1] + dy * 0.3 * far, lit, 0.9, 2 * far));
  const deep = dent?.deep ?? 0;
  if (Math.abs(deep) > 0.01) { // a hollow: its wall at the lamp is dark, the one across catches the light
    const [px, py, r] = [x + dent.x, y + dent.y, dent.r];
    ctx.save();
    ctx.globalAlpha *= clamp(Math.abs(deep));
    const s = Math.sign(deep);
    form(ctx, cloth, null,
      orb(px + 0.3 * s * dx * r, py + 0.3 * s * dy * r, r, dark, 0.85, 1.2),
      orb(px - 0.55 * s * dx * r, py - 0.55 * s * dy * r, 0.95 * r, lit, 1, 1),
      orb(px - 0.12 * s * dx * r, py - 0.12 * s * dy * r, 0.55 * r, base, 0.9, 1.1));
    ctx.restore();
  }
  ctx.save(); // the weave: fine rows that bend with the hollow
  ctx.globalAlpha *= 0.22;
  const row = 13 * unit;
  form(ctx, cloth, null, (c) => {
    c.beginPath();
    for (let v = row / 2; v < h; v += row) {
      const at = (u) => {
        const [px, py] = [u * w, v];
        const d = dent ? Math.exp(-(((px - dent.x) ** 2 + (py - dent.y) ** 2) / (0.5 * dent.r * dent.r))) : 0;
        return [x + px, y + py + 0.26 * deep * (dent?.r ?? 0) * d];
      };
      const upper = Array.from({ length: 41 }, (_, i) => at(i / 40));
      trace(c, [...upper, ...upper.map(([px, py]) => [px, py + 2.4 * unit]).reverse()]);
    }
    c.fillStyle = dark;
    c.fill();
  });
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h * shown + (shown >= 1 ? 1 : 0));
  ctx.clip();
  for (const [text, tx, ty, size] of lines) {
    type(ctx, text, x + tx + 0.02 * size, y + ty + 0.03 * size, { size, color: '#5d4a80', a: 0.35 });
    type(ctx, text, x + tx, y + ty, { size, color: thread });
  }
  ctx.restore();
  if (hem) {
    const [step, long, high] = [46 * unit, 28 * unit, 6 * unit];
    const stitches = Math.floor((w - step) / step);
    const left = x + (w - stitches * step + step - long) / 2;
    const seam = (top) => form(ctx, (c) => { for (let u = 0; u < stitches; u++) trace(c, rrPts(left + u * step, top, long, high, high / 2)); }, thread);
    seam(y + 20 * unit);
    seam(y + h - 26 * unit);
  }
}
