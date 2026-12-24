// The raincoat that everybody wears in these films: body, seams, collar, the hood on the back, and the neck that comes out of it.
// It is a stack of slices like the head (slices.mjs): one cut for the front, the side, the back and everything between them.
// Same units as the people: 1000 = body height, feet at y = 0, y down. `seen` = seenFrom(angle).
import { clamp, lin, mix } from './base.mjs';
import { orb, orbIn, sh } from './light.mjs';
import { shading } from './person-parts.mjs';
import { blob, form } from './shapes.mjs';
import { DEGREE, distinct, sliceAt } from './slices.mjs';
import { s2 } from './time.mjs';

const QUARTER = Math.PI / 2;

// ── the cut, from the neck to the hem ──
const STANDING = [[-842, 44, -4, 30], [-804, 106, -10, 68], [-712, 124, -6, 82], [-580, 118, 0, 78], [-430, 138, -4, 92], [-290, 172, -11, 115]];
const UPPER = STANDING.slice(0, 3);
const SEATED = [...UPPER, [-575, 120, 2, 80], [-524, 152, 41, 137], [-452, 196, 61, 165]]; // the skirt lies on the thighs
const JACKET = [...UPPER, [-590, 116, 0, 78], [-520, 114, -2, 80], [-446, 116, -2, 84]];
const between = (from, to, share) => from.map((slice, i) => slice.map((value, k) => mix(value, to[i][k], share)));
/** The coat of somebody who stands (0) or sits (1). short: 1 = a jacket */
export const coatCut = (sit = 0, short = 0) => between(between(STANDING, SEATED, sit), JACKET, short);

/** Where a body bends: draw the skirt, rotate round this height, draw the torso */
export const HIP = -474;
/** The coat of a body that bends, as [skirt, torso]. Both halves are round at the hip, so no gap opens behind him. */
export function halves(cut) {
  const tuck = ([y, wide, middle, deep]) => [y, wide / 2, middle, deep / 2];
  return [
    [tuck(sliceAt(cut, HIP - 82)), ...cut.filter(([y]) => y > HIP - 60)],
    [...STANDING.filter(([y]) => y < HIP - 60), sliceAt(STANDING, HIP - 16), tuck(sliceAt(STANDING, HIP + 38))],
  ];
}

// ── the body of the coat ──
const WAIST = -580; // above it the cloth lies on the body, below it swings
const HEM = [55, 30, 12, 0, -12, -30, -55].map((degrees) => degrees * DEGREE);
const NOTCH = 25 * DEGREE;

/**
 * pull [left, right] = how far walking and wind move the two ends of the hem to the right, hop = how much the right end hangs lower than the middle
 * hem: false leaves the lower end round (the torso of halves()) · l, r = light on the left and right edge · shade = depth of the shadow
 * front 0..1 = seen from the side, the light comes from in front of him instead of from behind
 */
export function coatBody(ctx, look, seen, cut, { t = 0, pull = [0, 0], hop = 0, sit = 0, hem = true, l = 1, r = 1, shade = 0.55, front = 0 } = {}) {
  const [coat, coatLit, coatDark] = look.coat;
  const { angle, toUs, toSide, sideways } = seen;
  const end = cut.at(-1)[0];
  const loose = (y) => (hem ? clamp((y - WAIST) / (end - WAIST)) ** 1.4 : 0);
  const breeze = [0, 1].map((late) => 2.5 * Math.sin(t * 1.3 + late));
  /** What walking, wind and breeze do to the cloth. where = −π/2 on the left edge … π/2 on the right edge */
  const moved = ([x, y], where) => {
    const across = Math.sin(where);
    return [x + loose(y) * mix(pull[0] + breeze[0], pull[1] + breeze[1], (1 + across) / 2), y + loose(y) * hop * across];
  };
  const cloth = (where, y) => moved(seen.on(sliceAt(cut, y), where - angle), where);
  /** We look at the hem from slightly above, so its near side hangs lower. It has a notch where the zip and the seam at the back end, and falls over the knees of somebody who sits facing us. */
  const drop = (where) => {
    const round = Math.abs(Math.atan2(Math.sin(where - angle), Math.cos(where - angle))); // 0 at the zip, π at the seam at the back
    const notch = clamp(1 - Math.min(round, Math.PI - round) / NOTCH) * (9 + 3 * sit);
    const knees = round < QUARTER ? 42 * sit * Math.sin(2 * round) * Math.max(0, toUs) : 0;
    return Math.cos(where) * (15 - 13 * sit + knees - notch);
  };

  const flank = (side) => cut.map((slice, i) => [...moved(seen.edge(slice, side), side * QUARTER), Number(hem && i === cut.length - 1)]);
  const hemline = HEM.map((where) => {
    const [x, y] = cloth(where, end);
    return [x, y + drop(where)];
  });
  const outline = [...flank(1), ...(hem ? hemline : []), ...flank(-1).toReversed()];
  const xs = outline.map(([x]) => x);
  const chest = sliceAt(cut, -640);
  const inward = mix(8, 32, sideways);
  const ahead = toSide < 0 ? -1 : 1;
  form(ctx, (c) => blob(c, outline), coat, ...shading(
    look,
    orb(0, -560, 330, coatDark, shade * (1 - sideways)), // light that comes round both sides leaves the middle dark
    sh(120 * ahead, -560, -40 * ahead, -580, coatDark, shade * sideways * (1 - front)),
    sh(-136 * ahead, -520, 46 * ahead, -560, coatDark, shade * sideways * front),
    hem && sh(0, end + 22, 0, end - 180, coatDark, shade * 0.74),
    sh(Math.min(...xs) - 4, -560, seen.edge(chest, -1)[0] + inward, -560, coatLit, l),
    sh(Math.max(...xs) + 4, -560, seen.edge(chest, 1)[0] - inward, -560, coatLit, r),
  ));
  if (look.flat || !hem) return;

  if (sit > 0 && toUs > 0) { // the thighs of somebody who sits facing us come straight at us: we see two knees under the cloth
    for (const side of [-1, 1]) {
      const [x, y] = cloth(seen.facing(side * 26 * DEGREE), end);
      const size = sit * toUs;
      form(ctx, (c) => c.ellipse(x, y + 6, 66 * size, 46 * size, side * 0.12, 0, 7), coat, sh(x, y + 58, x, y, coatDark, shade), sh(x, y - 44, x, y - 10, coatLit, 0.75), orbIn(x, y + 6, 70, coatDark, 0.5));
    }
  }

  /** A line on the cloth through [degrees from the front, height]. It goes round with the body and fades before it reaches the edge. */
  const seam = (points, strength = 1) => {
    const wheres = points.map(([degrees]) => seen.facing(degrees * DEGREE));
    const visible = strength * lin(80, 50, Math.max(...wheres.map(Math.abs)) / DEGREE);
    if (!visible) return;
    ctx.save();
    ctx.globalAlpha *= 0.8 * visible;
    ctx.strokeStyle = coatDark;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    blob(ctx, points.map(([, y], i) => cloth(wheres[i], y)), { close: false });
    ctx.stroke();
    ctx.restore();
  };
  const stop = end + 3 - 40 * sit;
  seam([[2, -800], [4, -690], [5, -560], [4, (stop - 560) / 2], [3, stop]]);
  seam([[178, -640], [175, -560], [176, (stop - 560) / 2], [177, stop]]);
  for (const side of [-1, 1]) seam([[side * 17, end - 132], [side * 42, end - 122]], lin(-400, -330, end)); // pockets, only on a long coat
}

// ── neck, collar, hood ──
/** Light on the left and right edge of a shape, `deep` units into it */
function rims(points, colour, deep, l, r) {
  const [xs, ys] = [0, 1].map((axis) => points.map((point) => point[axis]));
  const [left, right, middle] = [Math.min(...xs) - 4, Math.max(...xs) + 4, (Math.min(...ys) + Math.max(...ys)) / 2];
  return [sh(left, middle, left + deep, middle + 6, colour, l), sh(right, middle, right - deep, middle + 6, colour, r)];
}

const INSIDE = [[-866, 40, -8, 32], [-846, 50, -6, 40], [-796, 34, 0, 40]];
const OPENING = [[-85, -846, 1], [0, -796], [85, -846, 1], [40, -860], [0, -864], [-40, -860]];
const THROAT = [[-882, 22, -6, 24], [-822, 32, -4, 32]];
const SHIRT = [[-850, 46, -6, 38], [-796, 30, 0, 38]];
const NECKBAND = [[-76, -847, 1], [0, -800], [76, -847, 1], [30, -834], [0, -822], [-30, -834]];
/** How much we see of the half of the open collar that he turns away from us: 1 from the front … 0 from the side */
const farHalf = (seen) => (seen.toUs > 0 ? lin(62, 42, Math.abs(seen.facing((seen.toSide < 0 ? -9 : 9) * DEGREE)) / DEGREE) : 0);

/** Inside of the collar, neck and shirt. Goes before the head, but not under a hood. */
export function neckline(ctx, look, seen) {
  const inside = seen.patch(INSIDE, OPENING);
  if (inside.length) form(ctx, (c) => blob(c, inside), look.coat[2]);
  form(ctx, seen.outline(THROAT), look.skin[2]);
  const visible = farHalf(seen);
  if (!visible || look.flat) return;
  ctx.save();
  ctx.globalAlpha *= visible;
  form(ctx, (c) => blob(c, seen.patch(SHIRT, NECKBAND)), look.legs[0]);
  ctx.restore();
}

const COLLAR = [[-862, 62, -14, 46], [-836, 80, -12, 58], [-796, 90, -6, 62], [-756, 78, 0, 56]];
const ROLL = [[9, -798], [26, -848], [60, -858], [112, -850], [150, -834], [150, -798], [106, -773], [60, -761], [11, -753]];
const LINING = [[-876, 36, -34, 16], [-846, 84, -30, 40], [-792, 94, -20, 50], [-764, 50, -10, 30]];
const HOOD = [[-862, 44, -42, 26], [-842, 80, -46, 36], [-800, 93, -56, 42], [-752, 82, -58, 34], [-708, 52, -60, 25], [-682, 24, -61, 14], [-672, 0, -61, 0]];

/** reach 0..1 = how far the hood comes round from behind the body: 0 only what stands out behind collar and coat … 1 all of it */
function hood(ctx, look, seen, { l, r }, reach = 1) {
  const [coat, coatLit, coatDark] = look.coat;
  const inner = seen.toSide < 0 ? -1 : 1; // on this side the hood lies on the body
  const rows = HOOD.map((slice) => {
    const [free, lying] = [-inner, inner].map((side) => seen.edge(slice, side));
    const body = Math.min(...[STANDING, COLLAR].map((stack) => inner * seen.edge(sliceAt(stack, slice[0]), -inner)[0]));
    return { width: mix(body, inner * lying[0], reach) - inner * free[0], free, lying };
  });
  const [freeSide, coveredSide] = [[], []];
  rows.forEach(({ width, free, lying }, i) => {
    const before = rows[i - 1] ?? { width, free };
    if (width > 0 !== before.width > 0) { // here it disappears behind the body: the outline ends in a point
      const share = before.width / (before.width - width);
      freeSide.push(free.map((value, axis) => mix(before.free[axis], value, share)));
    }
    if (width > 0) {
      freeSide.push(free);
      coveredSide.push([free[0] + inner * width, lying[1]]);
    }
  });
  const outline = distinct([...coveredSide, ...freeSide.toReversed()]);
  if (outline.length < 3) return;
  form(ctx, (c) => blob(c, outline), coat, ...shading(look,
    sh(0, -676, 0, -806, coatDark, 0.8), ...rims(outline, coatLit, 44, inner > 0 ? l : l * reach, inner > 0 ? r * reach : r)));
}
/** The hood on his back, as far as it lies behind the body. Goes before the coat. */
export function hoodBehind(ctx, look, seen, light) {
  hood(ctx, look, seen, light);
  if (seen.toUs <= 0) return;
  const [, coatLit, coatDark] = look.coat;
  const outline = seen.outline(LINING); // seen from the front its inside frames the neck
  const ahead = 0.9 * (1 - clamp(2 * seen.sideways)); // in front of the neck there is no hood to catch the light
  const [l, r] = seen.toSide < 0 ? [ahead, 0.9] : [0.9, ahead];
  form(ctx, (c) => blob(c, outline), coatDark, ...shading(look, ...rims(outline, coatLit, 44, l * light.l, r * light.r)));
}

/** The two rolls of the collar, and the hood when we look at his back. Goes after head and arms. */
export function collar(ctx, look, seen, light) {
  const { l, r } = light;
  const [coat, coatLit, coatDark] = look.coat;
  const far = seen.toSide < 0 ? -1 : 1;
  const [left, right] = [-1, 1].map((side) => seen.edge(sliceAt(COLLAR, -800), side)[0]);
  for (const side of [far, -far]) {
    const roll = seen.patch(COLLAR, ROLL.map(([degrees, y]) => [side * degrees, y]));
    const visible = side === far && seen.toUs > 0 ? farHalf(seen) : 1; // the far roll goes before it is only a sliver
    if (!roll.length || !visible) continue;
    const xs = roll.map(([x]) => x);
    const reaches = [lin(50, 12, Math.min(...xs) - left), lin(50, 12, right - Math.max(...xs))]; // only an end on the edge of the body catches light
    ctx.save();
    ctx.globalAlpha *= visible;
    form(ctx, (c) => blob(c, roll), coat, ...shading(look, sh(0, -752, 0, -852, coatDark, 0.6), ...rims(roll, coatLit, 42, l * reaches[0], r * reaches[1])));
    ctx.restore();
  }
  if (seen.toUs < 0) hood(ctx, look, seen, light, s2(lin(0, -0.55, seen.toUs)));
}
