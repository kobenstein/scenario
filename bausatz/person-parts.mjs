// What every person is made of: clothes, head, legs, hands. People are silhouettes with posture and volume, never with a face.
// All three views (person-front, person-side, person-turn) use the same units: 1000 = body height, feet at y = 0, y down.
import { clamp, lin, mix, mixHex } from './base.mjs';
import { memo, scaled, sh } from './light.mjs';
import { blob, form, limb, resample, trace } from './shapes.mjs';
import { DEGREE, distinct, seenFrom, sliceAt, soften } from './slices.mjs';
import { s2 } from './time.mjs';

// ── clothes ──
const COATS = {
  yellow: ['#eca426', '#ffe89c', '#874713'],
  orange: ['#e5702d', '#ffcfa0', '#783516'],
  indigo: ['#1c2662', '#ffd67a', '#0c1138'],
  plum: ['#3b2b68', '#ffd67a', '#1a1340'],
  slate: ['#2d4482', '#ffdf9c', '#121e4b'],
};
const SKINS = {
  light: ['#c98f69', '#ffd3a2', '#74483a'],
  tan: ['#b67d57', '#f4c18b', '#68402f'],
  brown: ['#865843', '#ffd598', '#402829'],
  deep: ['#694435', '#ffd598', '#36232b'],
};
/**
 * What a person wears: dress('plum', 'deep', { hair: '#2a1a2e', jaw: 0.9 }). Coat and skin are a name from the lists or three colours [base, lit edge, shadow].
 * jaw 0.85 … 1.1 = narrow or strong chin. Give every person of a film a look of their own and keep it to the end, a crowd needs all skins.
 */
export function dress(coat, skin = 'tan', { hair = '#0c1132', jaw = 1 } = {}) {
  const bright = coat === 'yellow' || coat === 'orange'; // a bright coat needs trousers that catch cool light, a dark one warm light
  return {
    coat: COATS[coat] ?? coat,
    skin: SKINS[skin] ?? skin,
    legs: bright ? ['#1b2454', '#5b7ad2', '#0a0f2f'] : ['#121945', '#c8984a', '#090d29'],
    shoe: bright ? '#0c1231' : '#080b22',
    hair,
    jaw,
  };
}
/** Ready looks. Yellow is the raincoat of the channel. Yellow and orange belong to the one or two people the film is about, everybody else wears the dark ones. */
export const LOOK = {
  yellow: dress('yellow'),
  orange: dress('orange'),
  indigo: dress('indigo', 'deep'),
  plum: dress('plum', 'brown'),
  slate: dress('slate', 'light', { hair: '#1b1230' }),
};

/** A flat silhouette in one colour, for shadows and far crowds: personF(…, { look: flatLook('#0a1136') }) */
export const flatLook = (colour) => memo(`flat look ${colour}`, () => {
  const all = [colour, colour, colour];
  return { coat: all, legs: all, shoe: colour, hair: colour, skin: all, flat: true };
});
/** How far a chest rises and falls. The same in all views, so nobody jumps when the view changes. */
export const breath = (t) => 1.6 * Math.sin(t * 1.85);
/** The shading steps of one body part. A flat silhouette gets none. */
export const shading = (look, ...steps) => (look.flat ? [] : steps);

// ── head ──
// A stack of slices (slices.mjs) with the nose towards +depth. The first slice is the crown, a single point.
const SKULL = [[-76, 0, 0, 0], [-62, 34, -2, 40], [-38, 48, -4, 52], [-13, 49, -4, 52], [8, 46, 7, 57], [22, 42, 12, 37], [42, 33, 21, 26], [60, 15, 27, 11]];
const NECK = [[0, 0, -16, 0], [8, 28, -16, 30], [40, 25, -14, 25], [74, 27, -14, 28]];
const HOOD = [[-118, 0, -20, 0], [-104, 42, -18, 42], [-74, 72, -18, 64], [-34, 85, -18, 68], [10, 86, -18, 66], [56, 74, -16, 60], [96, 47, -10, 44]];
/** The opening of the hood, as a patch on it */
const OPENING = Array.from({ length: 14 }, (_, i) => {
  const step = (i / 14) * 2 * Math.PI;
  return [37 * Math.sin(step), -2 - 70 * Math.cos(step)];
});

/**
 * Hair: `cap` = its volume. `line` = the height at which it ends, round the head: [degrees from the nose, height, skew], skew makes the right side lower and the left side higher.
 * far = down to this height we see the inside of the hair behind the face.
 */
const hairdo = (cap, line, more) => ({ cap, line: soften(line), ...more });
const HAIR = {
  short: hairdo(
    [[-96, 0, -8, 0], [-85, 33, -8, 36], [-60, 53, -7, 57], [-37, 56, -7, 60], [-13, 51, -6, 55], [5, 49, -9, 53], [24, 40, -12, 41], [43, 29, -13, 30], [60, 27, -14, 28]],
    [[0, -30, 0], [24, -37, 7], [48, -38, 4], [60, -8, 0], [69, 14, 0], [79, 10, 0], [85, -15, 0], [100, -15, 0], [108, 16, 0], [120, 42, 0], [136, 54, 0], [180, 56, 0]],
    { far: 50, ears: true },
  ),
  bun: hairdo(
    [[-91, 0, -8, 0], [-80, 32, -8, 35], [-57, 50, -7, 55], [-36, 53, -7, 57], [-13, 51, -6, 55], [5, 48, -9, 51], [23, 40, -12, 40], [42, 29, -13, 30]],
    [[0, -47, 0], [30, -44, 0], [52, -30, 0], [68, -4, 0], [80, -4, 0], [86, -15, 0], [100, -15, 0], [108, 8, 0], [122, 28, 0], [142, 36, 0], [180, 38, 0]],
    { far: 33, ears: true, ball: [0, -103, -32, 31] },
  ),
  bob: hairdo(
    [[-97, 0, -8, 0], [-86, 35, -8, 38], [-60, 58, -7, 60], [-20, 65, -8, 63], [22, 68, -10, 62], [46, 66, -11, 58], [59, 61, -12, 54], [66, 53, -12, 47]],
    [[0, -31, 0], [26, -37, 6], [46, -33, 4], [58, 0, 0], [66, 44, 0], [78, 60, 0], [110, 65, 0], [180, 65, 0]],
    { far: 58 },
  ),
  curl: hairdo(
    [[-104, 0, -10, 0], [-93, 42, -10, 44], [-62, 68, -9, 67], [-20, 74, -10, 71], [16, 65, -14, 58], [42, 48, -14, 42]],
    [[0, -38, 0], [26, -41, 0], [48, -31, 0], [62, -6, 0], [78, 14, 0], [104, 24, 0], [140, 36, 0], [180, 38, 0]],
    { far: 22, curls: 11 },
  ),
};

/** Where hair ends at `round`, an angle round the head */
function hairEnd(line, round) {
  const turned = Math.atan2(Math.sin(round), Math.cos(round));
  const degrees = Math.abs(turned) / DEGREE;
  const next = Math.max(1, line.findIndex(([at]) => at >= degrees));
  const [from, to] = [line[next - 1], line[next]];
  const share = clamp((degrees - from[0]) / (to[0] - from[0]));
  return mix(from[1], to[1], share) + Math.sign(turned) * mix(from[2], to[2], share);
}
/** The inside of the hair, a little smaller than its volume and open at the front. It lies behind the face and fills every gap between skin and hair. */
const inside = ({ cap, line, far }) => memo(`inside of hair ${cap} ${line}`, () => [...cap.filter(([y]) => y < far), sliceAt(cap, far)].map(([y, wide, middle, deep]) => {
  const start = y <= line[0][1] ? 0 : line.find(([, height]) => height >= y)[0] * DEGREE;
  const [front, rear] = [middle + deep * Math.cos(start), middle - deep];
  const widest = wide * Math.sin(Math.max(start, Math.PI / 2));
  return [y + (wide ? 0 : 3), Math.max(0, widest - 2), (front + rear) / 2, Math.max(0, (front - rear) / 2 - 2)];
}));

/** How we see a head: seenFrom() and the lines that only a head has */
function headFrom(angle, tilt) {
  const seen = seenFrom(angle, tilt);
  const { on, edge, facing } = seen;
  /** The edge of the hair from the left end over the crown to the right end */
  const overCrown = ({ cap, line }) => {
    const flank = (side) => {
      const end = hairEnd(line, (side * Math.PI) / 2 - angle);
      return cap.slice(1).map((slice) => edge(slice[0] < end ? slice : sliceAt(cap, end), side));
    };
    return soften([...flank(-1).toReversed(), on(cap[0], 0), ...flank(1)]);
  };
  /** The visible hairline from the right end to the left end */
  const hairline = ({ cap, line }) => line
    .flatMap(([degrees]) => [degrees * DEGREE, -degrees * DEGREE])
    .map((round) => [facing(round), round])
    .filter(([where]) => Math.abs(where) < Math.PI / 2)
    .sort((a, b) => b[0] - a[0])
    .map(([, round]) => on(sliceAt(cap, hairEnd(line, round)), round));
  return { ...seen, overCrown, hairline };
}

/** The hood on the head: shell, opening (empty from behind) and the padded edge that stands out around it */
function hoodUp(angle, tilt) {
  const seen = seenFrom(angle, tilt);
  const shell = seen.outline(HOOD);
  const hole = seen.patch(HOOD, OPENING);
  const [middleX, middleY] = [0, 1].map((axis) => hole.reduce((sum, point) => sum + point[axis], 0) / hole.length);
  const rim = hole.map(([x, y]) => {
    const wider = 1 + 11 / Math.hypot(x - middleX, y - middleY);
    return [mix(middleX, x, wider), mix(middleY, y, wider)];
  });
  const outside = (c) => {
    blob(c, shell);
    if (rim.length) blob(c, rim);
  };
  return { shell, hole, rim, outside };
}

/**
 * A head, origin in its middle.
 * turn: −1 profile left … 0 front … 1 profile right · back 0..1: from there on away from us, 1 = from behind · nod: −1 down … 1 up ·
 * hair: 'short' | 'bun' | 'bob' | 'curl' · hood: 0 | 1 · l, r: light on the left and right edge
 */
export function headF(ctx, look, hair, turn, nod, { l, r, hood = 0, back = 0 }) {
  const [coat, coatLit, coatDark] = look.coat;
  const [skin, skinLit, skinDark] = look.skin;
  const style = (hood && hair === 'curl' ? null : HAIR[hair]) ?? HAIR.short; // curls would stick out of a hood
  const towards = turn < 0 ? -DEGREE : DEGREE;
  const turned = mix(Math.min(1, Math.abs(turn)) * 90, 180, clamp(back));
  const tilt = nod * 0.2;
  const seen = headFrom(towards * turned, tilt);
  const { toUs, toSide } = seen;
  const hairLit = look.flat ? look.hair : mixHex(look.hair, coatLit, 0.58);
  const hairDark = look.flat ? look.hair : mixHex(look.hair, '#02020f', 0.5);
  /** Light on the left and right edge of an outline, `deep` units into the shape. margin = how far the shape reaches beyond the outline */
  const rims = (points, colour, deep, strength = 1, margin = 3) => {
    const xs = points.map(([x]) => x);
    const [from, to] = [Math.min(...xs) - margin, Math.max(...xs) + margin];
    return [sh(from, -8, from + deep, 0, colour, l * strength), sh(to, -8, to - deep, 0, colour, r * strength)];
  };
  /** An ear on our side lies on the hair, one on the far side behind the face. In between it fades from one to the other. */
  const ears = (near) => {
    if (!style.ears || hood) return;
    for (const side of [-1, 1]) {
      const where = Math.abs(seen.facing(side * 96 * DEGREE));
      const share = near ? lin(1.7, 1.4, where) : Number(where < 2.2);
      if (!share) continue;
      const [x, y] = seen.project(side * 48, 3, -10);
      ctx.save();
      ctx.globalAlpha *= share;
      form(ctx, (c) => c.ellipse(x, y, 7 + 6 * Math.cos(where), 17, 0, 0, 7), skin, ...shading(look,
        sh(x, y + 22, x, y - 12, skinDark, 0.7), sh(x - 13, y, x + 5, y, skinLit, 0.8 * l), sh(x + 13, y, x - 5, y, skinLit, 0.8 * r)));
      if (near && !look.flat) {
        ctx.globalAlpha *= 0.55;
        form(ctx, (c) => c.ellipse(x + 2.5 * toSide, y - 2, 6.5 * Math.cos(where), 9, 0, 0, 7), skinDark);
      }
      ctx.restore();
    }
  };
  /** The jaw hides the neck. When he turns away, the neck comes forward over the jaw: share 0..1 of its width. */
  const neck = (share) => {
    if (!share) return;
    const ahead = toSide < 0 ? -1 : 1;
    const rows = NECK.map((slice) => {
      const [rear, front] = [-ahead, ahead].map((side) => seen.edge(slice, side));
      return [rear, [mix(rear[0], front[0], share), front[1]]];
    });
    form(ctx, (c) => blob(c, distinct([...rows.map(([rear]) => rear), ...rows.map(([, front]) => front).toReversed()])), skinDark);
  };
  const ball = (alpha) => {
    if (!style.ball || hood || alpha <= 0) return;
    const [x, y] = seen.project(...style.ball);
    const radius = style.ball[3];
    ctx.save();
    ctx.globalAlpha *= alpha;
    form(ctx, (c) => c.ellipse(x, y, radius, radius * 0.9, 0, 0, 7), look.hair, ...shading(look,
      sh(x - radius - 3, y - 10, x + 2, y, hairLit, l), sh(x + radius + 3, y - 10, x - 2, y, hairLit, r)));
    ctx.restore();
  };

  ctx.save();
  ctx.rotate(-tilt * toSide);
  const cowl = hood ? hoodUp(towards * (turned < 90 ? turned / 2 : 1.5 * turned - 90), tilt) : null; // the hood follows only half way, so we look into it from the side too
  if (hood) {
    form(ctx, cowl.outside, coatDark);
    ctx.save(); // nothing of the head sticks out of the hood
    ctx.beginPath();
    cowl.outside(ctx);
    ctx.clip();
  } else {
    const behind = seen.outline(inside(style));
    form(ctx, soften([...behind, behind[0]]), hairDark);
  }
  ball(1);
  neck(1);
  ears(false);
  const face = seen.outline(SKULL.map(([y, wide, ...depth]) => [y, y > 10 ? wide * (look.jaw ?? 1) : wide, ...depth]));
  form(ctx, (c) => blob(c, face), skin, ...shading(look, sh(0, -66, 0, 32, skinDark, 0.8, 1.3), ...rims(face, skinLit, 30, 0.9)));
  neck(s2(lin(0, -0.5, toUs)));
  const crown = seen.overCrown(style);
  const margin = 3 + (style.curls ?? 0);
  form(ctx, (c) => {
    trace(c, [...crown, ...seen.hairline(style)]);
    if (style.curls) { // curls: 18 small bows along the edge (there and back, because resample closes the ring)
      const bows = resample([...crown, ...crown.slice(1, -1).toReversed()], 72).filter((_, i) => i < 36 && i % 2);
      for (const [x, y] of bows) {
        c.moveTo(x + style.curls, y);
        c.arc(x, y, style.curls, 0, 7);
      }
    }
  }, look.hair, ...shading(look, sh(0, 78, 0, 14, hairDark, 0.8 * clamp(-toUs)), ...rims(crown, hairLit, 31 + margin, 1, margin), sh(0, style.cap[0][0] - margin, 0, -60, hairLit, 0.42 * Math.max(l, r))));
  ears(true);
  ball(clamp(-3 * toUs));
  if (hood) {
    ctx.restore();
    ctx.save();
    if (cowl.hole.length) {
      ctx.beginPath();
      ctx.rect(-300, -300, 600, 600);
      blob(ctx, cowl.hole);
      ctx.clip('evenodd');
    }
    form(ctx, cowl.outside, coat, ...shading(look, sh(0, -114, 0, 110, coatDark, 0.45), ...rims([...cowl.shell, ...cowl.rim], coatLit, 38)));
    ctx.restore();
  }
  ctx.restore();
}

// ── legs, shoes, hands ──
/** A leg through hip, knee and ankle. dark = [x0, y0, x1, y1]: the shadow that the coat throws on it */
export function legShape(ctx, look, points, radii, { l = 0, r = 0, dark = [0, -330, 0, -170] } = {}) {
  const [base, lit, shadow] = look.legs;
  const x = points[2][0];
  form(ctx, limb(points, radii), base, ...shading(look, sh(x - 48, 0, x - 26, 0, lit, l * 0.7), sh(x + 48, 0, x + 26, 0, lit, r * 0.7), sh(...dark, shadow, 0.9)));
}

/** Outline of a shoe seen from the front, size > 1 = closer to us */
export const shoeFront = (x, y, size = 1) => [
  [x - 22 * size, y - 48 * size], [x + 22 * size, y - 48 * size], [x + 35 * size, y - 16 * size], [x + 33 * size, y + 3], [x, y + 7], [x - 33 * size, y + 3], [x - 35 * size, y - 16 * size],
];
/** Outline of a boot seen from the side, toe to the right, ankle over the origin */
export const SHOE_SIDE = [[-31, -45, 1], [-4, -50], [23, -46], [35, -32], [60, -23], [82, -12], [88, 1], [79, 6, 1], [-32, 6, 1], [-37, -10], [-34, -29]];

const PALM = [[-21, 0], [-16, -14], [2, -18], [19, -15], [29, -6], [30, 5], [20, 14], [2, 17], [-16, 13]];
/**
 * A hand, origin in the palm, fingers to the right at rotation 0. side: the light comes from the left (−1) or right (1) of the picture.
 * thumb: −1 above, 1 below the fingers, 0 out of sight, everything between while the hand turns
 */
export function handShape(ctx, look, x, y, rotation = 0, side = 1, size = 1, thumb = -1) {
  const [base, lit, shadow] = look.skin;
  const [cos, sin] = [Math.cos(rotation), Math.sin(rotation)];
  const fixed = (px, py) => [px * cos + py * sin, py * cos - px * sin]; // the hand turns, the light stays where it is
  const light = [
    sh(...fixed(0, 24), ...fixed(0, -14), shadow, 0.55),
    sh(...fixed(side * 26, -8 - 16 * (1 - Math.abs(side))), ...fixed(side * -14, 6), lit, 0.85),
  ];
  scaled(ctx, x, y, size, (c) => {
    if (Math.abs(thumb) > 0.05) form(c, limb([[-10, 5 * thumb], [2, 19 * thumb], [13, 25 * thumb]], [10, 8, 5.5]), base, ...shading(look, ...light));
    form(c, (q) => blob(q, PALM), base, ...shading(look, ...light));
  }, rotation);
}

/** The knee of a leg (or elbow of an arm) from joint a to joint b with the two bone lengths. bend: 1 or −1 = to which side */
export function joint([ax, ay], [bx, by], first, second, bend = 1) {
  const distance = Math.min(Math.hypot(bx - ax, by - ay), first + second - 1);
  const direction = Math.atan2(by - ay, bx - ax);
  const angle = Math.acos(clamp((first ** 2 + distance ** 2 - second ** 2) / (2 * first * distance), -1, 1));
  return [ax + Math.cos(direction - angle * bend) * first, ay + Math.sin(direction - angle * bend) * first];
}
