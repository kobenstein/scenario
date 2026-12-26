// The glove of the pilot: thin cyan light in the shape of a hand. It lies over a hand or stands there empty, and it can go limp like cloth.
import { form, mix, P } from '../../../../bausatz/index.mjs';
import { add, FINGERS } from '../../../../bausatz/hands-bones.mjs';
import { barLight, layersOf, paintTip } from '../../../../bausatz/hands-human.mjs';
import { fall } from '../../../../bausatz/hands-light.mjs';
import { armRing, girthOf, palmBars } from '../../../../bausatz/hands-parts.mjs';
import { along, bar, hull, melt } from '../../../../bausatz/hands-shape.mjs';

/** colours = [glass, rim, shadow], limp 0..1 = how much of the hand has gone out of it, glass 0..1 = how dense it is */
export function glove(c, seen, { light, shade, limp = 0, glass = 1, colours = [P.c2, P.c1, P.c4], things = [], only = null, tips = null, flatColour = null }) {
  const [base, rim, dark] = colours;
  const { bones, ball, parts } = seen;
  const wide = mix(1.1, 0.78, limp);
  const [sx, sy] = light.side;
  const alpha = (value, draw) => {
    c.save();
    c.globalAlpha *= value;
    draw();
    c.restore();
  };
  /** The balls of a bone. Limp cloth is thin between the joints and bent where no bone bends */
  const bonesFrom = (name, first, last) => {
    const radii = girthOf(name);
    const { points, pad } = bones[name];
    const at = (i, k) => ball(add(points[i], pad[Math.min(i, 2)], limp * (i % 2 ? 16 : -10)), radii[k] * wide * (1 + 0.24 * limp * (i % 2 ? -1 : 1)));
    return Array.from({ length: last - first + 1 }, (_, n) => first + n).map((i) => [at(i, 2 * i), at(i + 1, i === 2 ? 5 : 2 * i + 2)]);
  };
  const pane = (bars, soft, root = null) => {
    const [outer, inner] = melt(bars, soft, 13, [0, -mix(10, 7, limp)]);
    const path = (q) => outer.forEach((loop) => along(q, loop));
    if (flatColour) {
      form(c, path, flatColour);
      return path;
    }
    const reach = outer.flat().map(([x, y]) => x * sx + y * sy);
    const [low, high] = [Math.min(...reach), Math.max(...reach)];
    const ray = (d) => [sx * d, sy * d];
    alpha(mix(0.34, 0.46, limp) * glass, () => form(c, path, base, fall(...ray(low), ...ray(mix(low, high, 0.7)), dark, shade, 1200)));
    form(c, path, null, fall(...ray(high), ...ray(mix(high, low, 0.5)), rim, mix(0.6, 0.3, limp) * light.bright * glass, 1200));
    const edge = (q) => {
      path(q);
      inner.forEach((loop) => along(q, [...loop].reverse()));
    };
    alpha(mix(0.95, 0.65, limp), () => (root ? form(c, edge, null, fadeIn(root, rim)) : form(c, edge, rim, fall(...ray(low), ...ray(mix(low, high, 0.8)), base, 0.8, 1200))));
    return path;
  };
  /** The edge of a finger begins softly at its root */
  const fadeIn = ([from, to], colour) => fall(to[0], to[1], mix(from[0], to[0], 0.2), mix(from[1], to[1], 0.2), colour, 0.9, 900);
  /** A finger that lies over the hand shows its own edge */
  const contour = (name, inside) => {
    const { way } = parts.find((part) => part.name === name && part.i === 1);
    const list = bonesFrom(name, name === 'thumb' ? 1 : 0, 2);
    const [outer, inner] = melt(list, 10, 13, [0, -mix(9, 6, limp)]);
    const line = (q) => outer.forEach((loop) => along(q, loop));
    c.save();
    c.beginPath();
    inside(c);
    c.clip();
    alpha(0.45 * glass, () => form(c, line, null, ...barLight(list[0][0], list.at(-1)[1], way, light, [base, rim, dark], 0.7 * shade)));
    alpha(mix(0.8, 0.5, limp), () => form(c, (q) => {
      line(q);
      inner.forEach((loop) => along(q, [...loop].reverse()));
    }, null, fadeIn(list[0], rim)));
    c.restore();
  };
  const whole = () => {
    const palm = palmBars(seen, { roots: 0.2 }).slice(0, -2).map((list) => list.map(([x, y, z, r]) => [x, y, z, r * mix(1.04, 0.86, limp)]));
    const inside = pane([...palm, ...[...FINGERS, 'thumb'].flatMap((name) => bonesFrom(name, name === 'thumb' ? 1 : 0, 2))], 26);
    if (!flatColour) for (const name of [...FINGERS, 'thumb']) contour(name, inside);
    const band = hull([...armRing(seen, 34, 150, 112), ...armRing(seen, 88, 158, 118)]).map(([x, y]) => [x, y]);
    form(c, band, flatColour ?? base, !flatColour && fall(...band[0], ...band[Math.floor(band.length / 2)], rim, 0.8));
  };
  const list = layersOf(seen, things, only);
  const at = list.findIndex((part) => part.thing);
  if (only !== 'before') whole();
  if (at >= 0) {
    list[at].draw(c, light, shade);
    const near = list.slice(at + 1).filter((part) => part.name !== 'palm' && !part.hidden && (part.name !== 'thumb' || part.i));
    for (const name of [...FINGERS, 'thumb']) { // what lies in front of the thing
      const over = near.filter((part) => part.name === name).map((part) => part.i);
      if (!over.length) continue;
      const bars = bonesFrom(name, Math.min(...over), Math.max(...over));
      pane(bars, 12, bars[0]);
    }
  }
  if (tips) for (const part of parts) if (part.i === 2) paintTip(c, part, bar([part.a, part.b]), tips);
}
