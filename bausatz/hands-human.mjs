// The human hand: skin with a light and a dark side, webs between the fingers, the ball of the thumb, the lines of the palm, knuckles and just a hint of nails.
import { clamp, mix, mixHex } from './base.mjs';
import { add, dot, FINGERS, unitOf } from './hands-bones.mjs';
import { fall, flat, rise } from './hands-light.mjs';
import { girthOf, palmBars, RAD } from './hands-parts.mjs';
import { along, bar, meeting, melt, wrap } from './hands-shape.mjs';
import { orb } from './light.mjs';
import { blob, form, trace } from './shapes.mjs';

/** Lines of the palm in hand space, [x, y] */
const LINES = [
  [[-178, -52], [-134, -84], [-50, -92], [34, -112], [84, -160]], // heart
  [[150, -44], [92, -30], [16, 6], [-84, 78]], // head
  [[150, -52], [94, -18], [38, 50], [8, 136], [14, 232]], // life
];

/**
 * The light on a round bar from ball a to ball b: one dark side, one lit side per lamp. way = its direction as we see it, reach = how far it goes along the bar to both sides of its middle, shift = where that middle lies
 * lift 0..1: a lamp that shines along the bar still gives it a lit edge
 */
export function barLight(a, b, way, light, [, lit, dark], shade, strength = 1, { reach = 330, shift = 0, lift = 0.5 } = {}) {
  const radius = Math.max(a[3], b[3]);
  const axis = flat(way);
  const middle = [(a[0] + b[0]) / 2 + axis[0] * shift, (a[1] + b[1]) / 2 + axis[1] * shift];
  const lifted = (to) => {
    const aside = axis[0] * to[1] - axis[1] * to[0];
    const more = lift * Math.sign(aside) * Math.max(0, 0.75 - Math.abs(aside)) * rise(0, 0.2, Math.abs(aside));
    return unitOf([to[0] - axis[1] * more, to[1] + axis[0] * more, to[2]]);
  };
  const face = unitOf(add([0, 0, 1], way, -way[2])); // the side of the bar that looks at us
  const end = Math.abs(way[2]) ** 3; // 1 = it points at us, then it is lit like a ball
  /** A place across the bar by its brightness: 1 = turned to the lamp, −1 = turned away */
  const across = (to) => {
    const sign = axis[0] * to[1] - axis[1] * to[0] < 0 ? -1 : 1;
    const square = [-axis[1] * sign, axis[0] * sign];
    const steep = Math.max(0.2, square[0] * to[0] + square[1] * to[1]);
    const facing = (dot(face, to) - 0.42) * 0.55;
    const lamp = flat(to);
    const g = flat([mix(square[0], lamp[0], end), mix(square[1], lamp[1], end)]);
    return (bright) => {
      const s = clamp((bright - facing) / steep, -5, 5) * radius;
      return [middle[0] + g[0] * s, middle[1] + g[1] * s];
    };
  };
  const away = across(lifted(light.key));
  const steps = [fall(...away(-0.95), ...away(0.2), dark, shade * strength, reach)];
  for (const { to, strength: power } of light.lamps) {
    if (power <= 0.2) continue; // too weak for a finger, it shows on the palm
    const at = across(lifted(to));
    steps.push(fall(...at(0.98), ...at(0.2), lit, 1.19 * (power - 0.2) * strength, reach));
  }
  return steps;
}

/** Light on the end of a bar that points towards a lamp or away from it */
export function tipLight(tip, way, light, [, lit, dark], shade) {
  const [dx, dy] = flat(way);
  const [x, y, , r] = tip;
  const up = way[0] * light.key[0] + way[1] * light.key[1];
  const edge = [x + dx * r * 1.2, y + dy * r * 1.2, x - dx * r * 1.5, y - dy * r * 1.5];
  return Math.abs(up) < 0.12 ? null : fall(...edge, up > 0 ? lit : dark, up > 0 ? 0.8 * up * light.bright : -0.8 * up * shade, 120);
}

const SOFT = 46; // how far the shadow of a finger reaches
const THING_SHADE = '#16123a';
/** The shadow of a bone on all parts of the list that lie behind it. A thing keeps its own colour under it, and hides the skin that lies behind it. */
export function shadowOnto(c, part, light, colours, alpha, onto, not, from) {
  const at = onto.findIndex((other) => other.part.thing);
  const thing = onto[at]?.outline;
  const skin = onto.filter((other, i) => i > at).map(({ outline }) => outline);
  const under = onto.slice(0, Math.max(0, at)).map(({ outline }) => outline);
  if (typeof thing !== 'function') touchShadow(c, part, light, colours, alpha, under, thing ? [...not, thing] : not, from);
  if (thing) touchShadow(c, part, light, [null, null, thing.dark ?? THING_SHADE], thing.dark ? alpha : 0.7 * alpha, [thing], not, from);
  touchShadow(c, part, light, colours, alpha, skin, not, from);
}
/** A bone draws its shadow on what lies behind it. onto = outlines, not = outlines of its own finger that it must not darken, from = where on the bone it starts */
export function touchShadow(c, { a, b }, light, [base, , dark], alpha, onto, not = [], from = 0) {
  if (!onto.length || alpha <= 0.02) return;
  c.save();
  c.beginPath();
  for (const outline of onto) draw(c, outline);
  c.clip();
  for (const outline of not) {
    c.beginPath();
    c.rect(-3000, -3000, 6000, 6000);
    draw(c, outline);
    c.clip('evenodd');
  }
  const steps = Math.max(1, Math.ceil((Math.hypot(a[0] - b[0], a[1] - b[1]) * (1 - from)) / 80));
  for (let i = 0; i <= steps; i++) {
    const [x, y, , r] = a.map((value, k) => mix(value, b[k], mix(from, 1, i / steps)));
    const [cx, cy] = [x - light.side[0] * 16, y - light.side[1] * 16];
    if (base) orb(cx, cy, r + 0.8 * SOFT, base, 1, 0.5)(c); // no light reaches this place, so its lit stipple goes first
    orb(cx, cy, r + SOFT, dark, alpha, 0.9)(c);
  }
  c.restore();
}
/** The held thing with its shadow on what already lies there */
export function drawThing(c, part, drawn, light, colours, shade) {
  const below = drawn.map((d) => d.outline);
  const alpha = 0.85 * shade;
  if (colours && part.casts) for (const bar of part.casts) touchShadow(c, bar, light, colours, alpha, below);
  const outline = part.draw(c, light, shade);
  if (!outline) return;
  if (colours && !part.casts) edgeShadow(c, outline, light, colours[2], alpha, below);
  drawn.push({ part, outline });
}
/** A flat thing darkens the hand along the edges that look away from the lamp */
function edgeShadow(c, outline, { side }, dark, alpha, onto) {
  if (!onto.length) return;
  const area = outline.reduce((sum, [x, y], i) => sum + x * outline[(i + 1) % outline.length][1] - y * outline[(i + 1) % outline.length][0], 0);
  c.save();
  c.beginPath();
  for (const path of onto) draw(c, path);
  c.clip();
  c.beginPath();
  c.rect(-3000, -3000, 6000, 6000);
  trace(c, outline);
  c.clip('evenodd');
  outline.forEach(([x, y], i) => {
    const [nx, ny] = outline[(i + 1) % outline.length];
    const length = Math.hypot(nx - x, ny - y);
    if (length < 20) return;
    const out = [((ny - y) / length) * Math.sign(area), (-(nx - x) / length) * Math.sign(area)];
    const away = 0.45 - 0.55 * (out[0] * side[0] + out[1] * side[1]);
    const [mx, my] = [(x + nx) / 2, (y + ny) / 2];
    const reach = 90 * away;
    if (away > 0.1) form(c, [[x, y], [nx, ny], [nx + out[0] * reach, ny + out[1] * reach], [x + out[0] * reach, y + out[1] * reach]], null, fall(mx, my, mx + out[0] * reach, my + out[1] * reach, dark, alpha * Math.min(1, away), length));
  });
  c.restore();
}
/** An outline is a list of points or a path function */
export const draw = (c, outline) => (typeof outline === 'function' ? outline(c) : trace(c, outline));

/** The outline of one bone of a human finger */
function fingerLine(part) {
  const radii = girthOf(part.name).map((r) => r * part.girth);
  const [ra, rm] = [radii[2 * part.i], radii[2 * part.i + 1] ?? radii[2 * part.i]];
  const soft = [2, 5, 7][part.i] + (part.name === 'thumb' ? 3 : 0);
  if (part.i < 2) return bar([part.a, part.inside(0.35, mix(ra, rm, 0.9), soft), part.inside(0.7, rm, soft * 0.6), part.b]);
  return wrap(part.a, part.inside(0.55, ra * 0.98, soft), part.inside(1, radii[5] - 3, 1, 8), part.inside(1, radii[5] - 3, 1, -8));
}

/** The parts from back to front, or with only = 'behind' | 'before' those on one side of the held thing */
export function layersOf({ order }, things, only) {
  const list = order(things);
  const at = list.findIndex((part) => part.thing);
  return !only ? list : only === 'behind' ? list.slice(0, at) : list.slice(at);
}
/** A colour on the pad and round the tip of the last bone of a finger: numb, glowing. tips = { colour, thumb, index, … 0..1 } */
export function paintTip(c, part, outline, tips) {
  const alpha = tips?.[part.name] ?? 0;
  if (part.i !== 2 || alpha <= 0) return;
  const [x, y, , r] = part.b;
  form(c, outline, null, orb(x, y, 2.5 * r, tips.colour, alpha, 0.5));
}

/** Draws a hand that seeHand() has laid out. things = what thingIn() made of the held thing, wear = sleeve and bangle, plain = a soft hand without lines, folds, knuckles and nails */
export function human(c, seen, { look, light, shade, lines = 1, plain = false, things = [], wear = [], only = null, tips = null }) {
  const { bones, ball, front } = seen;
  const skin = look.skin;
  const [base, lit, dark] = skin;
  const [sx, sy] = light.side;
  const palmSide = rise(0.1, 0.55, front);
  const backSide = rise(0.1, 0.55, -front);

  const loops = melt(palmBars(seen));
  const palm = (q) => loops.forEach((loop) => along(q, loop));
  // How far the palm reaches towards the light and away from it. The same big shadow lies over all parts, so they stay one hand
  const rim = [ball([90, 230, 0], 84), ball([-90, 230, 0], 80), ...FINGERS.map((name) => ball(bones[name].points[0], 54)), ball(bones.thumb.points[1], 60)];
  const [low, high] = [Math.min, Math.max].map((pick, i) => pick(...rim.map(([x, y, , r]) => x * sx + y * sy + (i ? r : -r))));
  const ray = (d) => [sx * d, sy * d];
  const clear = mix(low, high, 0.8);
  const wholeBy = (share) => fall(...ray(low - 60), ...ray(clear), dark, 0.6 * shade * share, 2600);
  const whole = wholeBy(1);
  // The lit edge of the palm runs along its side, never along the row of the fingers
  const palmWay = seen.facing([0, -1, 0]);
  const axis = flat(palmWay);
  const turn = axis[0] * sy - axis[1] * sx < 0 ? -1 : 1;
  const nearEnd = Math.abs(palmWay[2]) ** 3;
  const [gx, gy] = flat([mix(-axis[1] * turn, sx, nearEnd), mix(axis[0] * turn, sy, nearEnd)]);
  const outer = Math.max(...rim.map(([x, y, , r]) => x * gx + y * gy + r));
  const thumbSide = seen.facing([1, 0, 0]);
  const free = 1 - rise(0, 0.5, thumbSide[0] * gx + thumbSide[1] * gy); // on the thumb side the thumb itself carries the light
  const strip = fall(gx * (outer + 14), gy * (outer + 14), gx * (outer - 84), gy * (outer - 84), lit, 0.9 * light.bright * free * rise(0.05, 0.6, gx * sx + gy * sy), 2600);
  const rootLight = ({ a, b }) => {
    const near = rise(outer - 110, outer - 60, a[0] * gx + a[1] * gy);
    const from = outer - 84 - (a[0] * gx + a[1] * gy);
    const [px, py] = [a[0] + gx * from, a[1] + gy * from]; // the inner end of the light on the palm, and on the finger
    const [dx, dy] = flat([b[0] + 0.25 * gx * b[3] - px, b[1] + 0.25 * gy * b[3] - py]);
    const way = -dy * gx + dx * gy < 0 ? -1 : 1;
    return fall(px - way * dy * 98, py + way * dx * 98, px, py, lit, 0.9 * light.bright * free * near * rise(0.05, 0.6, gx * sx + gy * sy), 200);
  };
  const inShadow = (part) => Math.min(...[part.a, part.b].map(([x, y, , r]) => x * sx + y * sy - r)) < clear - 30;

  /** A finger grows out of the hand: its light begins at the knuckle, so the round end of the bone leaves no edge in the palm */
  const fromKnuckle = ({ a, b, way }) => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [from, to] = [-length / 2 - 1.2 * a[3] * Math.abs(way[2]), length / 2 + 1.4 * b[3]];
    return { reach: (to - from) / 2, shift: (from + to) / 2 };
  };

  const drawn = [];
  /** One bone. cover < 1: it bends away from us behind its knuckle and shows only a little */
  const bone = (part, cover = 1) => {
    const outline = fingerLine(part);
    if (look.flat) {
      form(c, outline, base);
      return;
    }
    const thumb = part.name === 'thumb';
    if (cover === 1) {
      const [onto, not] = [[], []];
      for (const other of drawn) {
        const own = other.part.name === part.name;
        if (own && Math.abs(other.part.i - part.i) < 2 && dot(other.part.way, part.way) > -0.2) not.push(other.outline);
        else if (other.part.name === 'palm') {
          if (part.i > (thumb ? 1 : 0) && part.lift * front > 40) onto.push(other);
        } else if (other.part.thing || meeting([part.a, part.b], [other.part.a, other.part.b]).gap < SOFT) onto.push(other);
      }
      shadowOnto(c, part, light, skin, 0.95 * shade, onto, not, part.i ? 0 : 0.45);
    }
    const steps = barLight(part.a, part.b, part.light, light, skin, shade, 1, part.i ? {} : fromKnuckle(part));
    if (part.i === 2) steps.push(tipLight(part.b, part.way, light, skin, shade));
    const root = part.i === 0 ? 1 : thumb && part.i === 1 ? backSide : 0; // it grows out of the hand, the thumb only seen from behind
    if (root > 0) {
      const [from, to] = thumb ? [-0.3, 0.6] : front > 0 ? [0, 0.75] : [-0.35, 0.55];
      const at = (u) => [mix(part.a[0], part.b[0], u), mix(part.a[1], part.b[1], u)];
      steps.push(fall(...at(from), ...at(to), base, root, 120));
    }
    if (inShadow(part)) { // under the lit edge of the finger, but over its root, like on the palm
      steps.unshift(wholeBy(1 - root));
      steps.push(wholeBy(root));
    }
    c.save();
    c.globalAlpha *= cover;
    form(c, outline, base, ...steps);
    c.restore();
    paintTip(c, part, outline, tips);
    drawn.push({ part, outline });
    if (part.i === 0 && !part.hidden) form(c, outline, null, rootLight(part)); // the lit edge of the palm runs on over the root of the finger and gets as narrow as its own
    if (plain) return;
    creases(c, part, { dark, shade });
    if (part.i === 2) nail(c, part, seen.facing, { base, lit });
  };

  for (const part of layersOf(seen, things, only)) {
    if (part.name === 'palm') {
      wear.forEach(({ behind }) => behind(c));
      form(c, palm, base, ...(look.flat ? [] : [
        whole,
        palmSide > 0 && ((q) => orb(...ball([-6, 30, 30]).slice(0, 2), 180, dark, 0.55 * shade * palmSide, 1.5)(q)),
      ]));
      drawn.push({ part, outline: palm });
      if (look.flat) {
        wear.forEach(({ before }) => before(c));
        continue;
      }
      if (palmSide > 0) palmDetail(c, seen, { base, dark, light, shade, skin, alpha: palmSide, lines, whole });
      if (backSide > 0 && !plain) backDetail(c, seen, { base, light, shade, skin, alpha: backSide, whole });
      form(c, palm, null, strip);
      wear.forEach(({ before }) => before(c));
    } else if (part.thing) {
      drawThing(c, part, drawn, light, look.flat ? null : skin, shade);
    } else if (part.name !== 'thumb' || part.i > 0) {
      const cover = part.i || front > 0 ? 1 : rise(-0.97, -0.66, part.way[2]);
      if (part.hidden || cover > 0) bone(part, part.hidden ? 1 : cover);
    }
  }
}

/** A thin line that swells in the middle, through points of the picture */
function stroke(c, points, width, colour, alpha) {
  if (alpha <= 0.02) return;
  const last = points.length - 1;
  const side = (sign) => points.map(([x, y], i) => {
    const [before, after] = [points[Math.max(0, i - 1)], points[Math.min(last, i + 1)]];
    const [dx, dy] = flat([after[0] - before[0], after[1] - before[1]]);
    const half = sign * width * Math.sin((Math.PI * i) / last) ** 0.7;
    return i === 0 || i === last ? [x, y, 1] : [x - dy * half, y + dx * half];
  });
  c.save();
  c.globalAlpha *= alpha;
  form(c, (q) => blob(q, [...side(1), ...side(-1).slice(1, -1).reverse()], { k: 0.5 }), colour);
  c.restore();
}

/** A soft ridge on the palm or on the back of the hand, lit like a finger and gone at its end near the wrist */
function ridge(c, outline, a, b, way, alpha, { base, light, shade, skin, whole }, strength, gone = 0.5) {
  const at = (u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
  c.save();
  c.globalAlpha *= alpha;
  form(c, outline, base, ...barLight(a, b, way, light, skin, shade, strength), fall(...at(-0.45), ...at(gone), base, 1, 170), whole);
  c.restore();
}

function palmDetail(c, { ball, bones, parts }, { lines, dark, ...more }) {
  const closed = Math.max(...FINGERS.map((name) => bones[name].bends[0] + bones[name].bends[1]));
  const clear = rise(0.45, 0.9, more.alpha) * (1 - rise(50, 110, closed)) * lines;
  LINES.forEach((line) => stroke(c, line.map(([x, y]) => ball([x, y, 44])), 4.6, dark, 0.7 * clear));
  const thumb = parts.find((part) => part.name === 'thumb' && part.i === 0);
  ridge(c, wrap(ball(thumb.from, 84), thumb.inside(0.45, 80, 16), ball(thumb.to, 61)), thumb.a, thumb.b, thumb.light, more.alpha, more, 0.9);
}

function backDetail(c, { bones, ball, facing }, more) {
  FINGERS.forEach((name, i) => {
    const { points, bends } = bones[name];
    const closed = rise(15, 80, bends[0]);
    const knuckle = add(points[0], [0, mix(6, -12, closed), -16]);
    const rear = add(knuckle, [[-38, 150, -14], [-12, 150, -14], [10, 144, -14], [36, 130, -14]][i]);
    const [a, b] = [ball(rear, 34), ball(knuckle, [51, 52, 49, 44][i])];
    ridge(c, bar([a, b]), a, b, facing(unitOf(add(knuckle, rear, -1))), more.alpha * mix(0.26, 0.8, closed), more, 0.85, 0.85);
  });
}

/** Folds on the soft side of a joint, wrinkles on its back */
function creases(c, { name, i, bent, skin }, { dark, shade }) {
  if (name === 'thumb' && i === 1) return;
  const r = girthOf(name)[2 * i] * 0.99;
  const bow = (u, reach, side) => [-1, 0, 1].map((s) => skin(u - 0.03 * (1 - s * s), side + s * reach, r));
  const toUs = (points) => rise(0, 14, points[1][2] - (points[0][2] + points[2][2]) / 2);
  const open = 1 - rise(35, 75, i ? bent : 0);
  const fold = bow(i ? 0 : 0.47, 56, 0);
  stroke(c, fold, 3.2, dark, 0.75 * shade * toUs(fold) * open);
  if (i !== 1) return;
  for (const [u, reach] of [[-0.06, 34], [0.05, 28]]) {
    const wrinkle = bow(u, reach, 180);
    stroke(c, wrinkle, 2.6, dark, 0.7 * shade * toUs(wrinkle) * open);
  }
}

/** Only a hint: a lighter patch with a soft root */
function nail(c, { name, pad, way, skin }, facing, { base, lit }) {
  const alpha = rise(0, 0.45, -facing(pad)[2]) * rise(-0.8, -0.4, way[2]);
  if (alpha <= 0) return;
  const [, , , , wide, end] = girthOf(name);
  /** The nail bends over the round end of the finger */
  const at = (u, round) => skin(u, 180 + round, 0.96 * (u < 1 ? mix(wide, end, u) : Math.sqrt(Math.max(1, end ** 2 - ((u - 1) * (name === 'thumb' ? 104 : 74)) ** 2))));
  const shape = [[0.52, -22], [0.48, 0], [0.52, 22], [0.7, 40], [0.96, 42], [1.14, 32], [1.22, 0], [1.14, -32], [0.96, -42], [0.7, -40]].map(([u, round]) => at(u, round));
  const [root, tip] = [at(0.4, 0), at(1.05, 0)];
  c.save();
  c.globalAlpha *= alpha;
  form(c, (q) => blob(q, shape), mixHex(base, lit, 0.4), fall(root[0], root[1], tip[0], tip[1], base, 0.7, 80));
  c.restore();
}
