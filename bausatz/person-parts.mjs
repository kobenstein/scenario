// What every person is made of: clothes, head, legs, hands. People are silhouettes with posture and volume, never with a face.
// All three views (person-front, person-side, person-turn) use the same units: 1000 = body height, feet at y = 0, y down.
import { clamp, mix, mixHex } from './base.mjs';
import { memo, sh } from './light.mjs';
import { blob, even, form, limb, morph } from './shapes.mjs';
import { s2 } from './time.mjs';

// ── clothes ──
const BRIGHT = { legs: ['#1a2352', '#5a78d0', '#0b1030'], shoe: '#0d1233', hair: '#121844', skin: ['#b9805a', '#f2c48e', '#6a4032'] };
/**
 * Looks of the people: coat, legs and skin are [base, lit edge, shadow]. One coat colour per person, for the whole film.
 * Yellow is the raincoat of the channel. Yellow and orange belong to the one or two people the film is about, everybody else wears the dark ones.
 */
export const LOOK = {
  yellow: { coat: ['#eba524', '#ffeaa2', '#8a4a12'], ...BRIGHT },
  orange: { coat: ['#e4702f', '#ffd2a6', '#7a3417'], ...BRIGHT },
  indigo: { coat: ['#1b2560', '#ffd97e', '#0c1238'], legs: ['#111842', '#c99a4a', '#090d28'], shoe: '#080b22', hair: '#0b1030', skin: ['#6a4536', '#ffd99a', '#38242c'] },
  plum: { coat: ['#3a2c66', '#ffd97e', '#1b1440'], legs: ['#141b48', '#c99a4a', '#0a0e2c'], shoe: '#080b22', hair: '#0d0f2e', skin: ['#7a5140', '#ffd99a', '#3c2730'] },
  slate: { coat: ['#2c4380', '#ffe0a0', '#131f4c'], legs: ['#111842', '#c99a4a', '#090d28'], shoe: '#080b22', hair: '#1a1230', skin: ['#8a5c45', '#ffd99a', '#43292c'] },
};

/** A flat silhouette in one colour, for shadows and far crowds: personF(…, { look: flatLook('#0a1136') }) */
export const flatLook = (colour) => memo(`flat look ${colour}`, () => {
  const all = [colour, colour, colour];
  return { coat: all, legs: all, shoe: colour, hair: colour, skin: all, flat: true };
});
/** The shading steps of one body part. A flat silhouette gets none. */
export const shading = (look, ...steps) => (look.flat ? [] : steps);

// ── head ──
// Every part as [front view, profile to the right] with matching points. `mirror` is the point index that lies on the axis, counted double.
const FACE = {
  mirror: 0,
  front: [[0, -62], [36, -46], [45, -8], [41, 12], [31, 42], [0, 60], [-31, 42], [-41, 12], [-45, -8], [-36, -46]],
  profile: [[8, -62], [44, -46], [47, -16], [60, 4], [49, 21], [41, 53], [6, 50], [-14, 28], [-20, -4], [-16, -46]],
};
const HAIR = {
  short: {
    mirror: 6,
    front: [[-51, 16], [-60, -26], [-44, -66], [-6, -84], [36, -74], [59, -34], [52, 10], [45, -8], [30, -36], [4, -26], [-20, -34], [-40, -10]],
    profile: [[-40, 36], [-68, -6], [-60, -56], [-16, -88], [34, -78], [57, -48], [51, -34], [40, -38], [24, -36], [7, -18], [2, 8], [-12, 18]],
  },
  bob: {
    mirror: 6,
    front: [[-58, 44], [-68, -10], [-50, -64], [-6, -86], [42, -74], [66, -18], [58, 44], [42, 50], [40, -30], [2, -34], [-36, -32], [-40, 50]],
    profile: [[-46, 62], [-80, 0], [-64, -58], [-14, -90], [36, -80], [58, -46], [52, -32], [40, -36], [22, -34], [8, -6], [10, 44], [-18, 60]],
  },
  curl: {
    mirror: 7,
    front: [[-60, 6], [-76, -30], [-58, -72], [-22, -96], [24, -98], [62, -72], [78, -28], [60, 8], [46, -10], [16, -38], [-20, -40], [-42, -10]],
    profile: [[-46, 30], [-82, -6], [-76, -60], [-30, -100], [26, -98], [60, -72], [64, -42], [50, -34], [26, -38], [8, -18], [2, 8], [-16, 18]],
  },
};
const HAIR_FROM_BEHIND = [[0, -88], [32, -83], [54, -60], [61, -22], [56, 8], [44, 30], [35, 62], [0, 68], [-35, 62], [-44, 30], [-56, 8], [-61, -22], [-54, -60], [-32, -83]];

/** A part of the head, `turn` of the way from the front view (0) to the profile (−1 left, 1 right) */
function turned({ mirror, front, profile }, turn, lift = 0) {
  const share = Math.min(1, Math.abs(turn));
  const count = front.length;
  return profile.map(([profileX, profileY], i) => {
    if (turn >= 0) return [mix(front[i][0], profileX, share), mix(front[i][1], profileY, share) + lift];
    const [x, y] = front[(mirror - i + count) % count]; // the partner of this point on the other half
    return [mix(x, -profileX, share), mix(y, profileY, share) + lift];
  });
}

/**
 * A head, origin in its middle. It is one shape in every view, so a head can really turn.
 * turn: −1 profile left … 0 front … 1 profile right · nod: −1 down … 1 up · back: 0 front … 1 from behind, in between the hair closes over the cheek ·
 * hair: 'short' | 'bob' | 'curl' | 'bun' · hood: 0 | 1 · l, r: light on the left and right edge
 */
export function headF(ctx, look, hair, turn, nod, { l, r, hood = 0, back = 0 }) {
  const [coat, coatLit, coatDark] = look.coat;
  const [skin, skinLit, skinDark] = look.skin;
  const hairLit = look.flat ? look.hair : mixHex(look.hair, coatLit, 0.6);
  const hairDark = look.flat ? look.hair : mixHex(look.hair, '#000010', 0.5);
  const side = turn < 0 ? -1 : 1;
  const share = Math.min(1, Math.abs(turn));
  const shift = share * side;
  const lift = -nod * 8 * (1 - share);
  const away = s2(back);
  const hairline = turned(HAIR[hair] ?? HAIR.short, turn, lift * 0.4);
  // The light on the hair moves from the front view (0) to the view from behind (1)
  const hairShading = shading(look,
    sh(0, 74, 0, 10, hairDark, 0.8 * away),
    sh(mix(-68, -63, away), mix(-10, 0, away), -34, 0, hairLit, l),
    sh(mix(68, 63, away), mix(-10, 0, away), 34, 0, hairLit, r),
    sh(0, -92, 0, mix(-60, -56, away), hairLit, mix(0.5, 0.35, away) * Math.max(l, r)));

  ctx.save();
  ctx.rotate(-nod * 0.16 * shift);
  if (hood > 0) {
    form(ctx, (c) => blob(c, [[-8 * shift, -104], [62, -82], [82, -14], [74, 52], [42, 90], [-42, 90], [-74, 52], [-82, -14], [-62, -82]]), coatDark,
      ...shading(look, sh(-84, 0, -40, 0, coatLit, l), sh(84, 0, 40, 0, coatLit, r)));
  }
  if (away > 0 && nod > 0) {
    ctx.translate(0, 11 * nod * away);
    ctx.scale(1 + 0.015 * nod * away, 1 - 0.07 * nod * away);
  }
  if (away > 0.5) {
    const out = 2 * away - 1;
    for (const ear of [-1, 1]) {
      form(ctx, (c) => c.ellipse(ear * mix(40, 57, away), 4, 10 * out, 17, ear * 0.15, 0, 7), skin,
        ...shading(look, sh(0, 24, 0, -14, skinDark, 0.8 * out), sh(ear * 68, 0, ear * 52, 0, skinLit, ear < 0 ? l : r)));
    }
  }
  if (away < 1) {
    form(ctx, (c) => blob(c, turned(FACE, turn, lift)), skin, ...shading(look,
      sh(0, -66, 0, 34, skinDark, 0.8, 1.3),
      sh(-48 + 8 * shift, 0, -20, 0, skinLit, l * 0.9),
      sh(48 + 14 * shift, 0, 20, 0, skinLit, r * 0.9)));
  }
  if (away > 0) {
    const outline = away < 1 ? morph(even(hairline), even(HAIR_FROM_BEHIND), away) : (c) => blob(c, HAIR_FROM_BEHIND);
    form(ctx, outline, look.hair, ...hairShading);
  }
  if (hair === 'bun') {
    const x = -shift * 58;
    form(ctx, (c) => c.ellipse(x, -98 + share * 26, 32, 28, 0, 0, 7), look.hair,
      ...shading(look, sh(x - 34, -110, x, -96, hairLit, l), sh(x + 34, -110, x + 4, -96, hairLit, r)));
  }
  if (away === 0 && hood < 1) form(ctx, (c) => blob(c, hairline), look.hair, ...hairShading);
  if (hood > 0) {
    const o = 26 * shift;
    form(ctx, (c) => {
      blob(c, [[-10 * shift, -110], [64, -86], [86, -14], [76, 54], [44, 94], [-44, 94], [-76, 54], [-86, -14], [-64, -86]]);
      if (!back) blob(c, [[o, -66], [-34 + o, -48], [-46 + o, -4], [-36 + o, 44], [o, 68], [36 + o, 44], [46 + o, -4], [34 + o, -48]]);
    }, coat, ...shading(look, sh(0, -110, 0, 110, coatDark, 0.45), sh(-88, 0, -50, 0, coatLit, l), sh(88, 0, 50, 0, coatLit, r)));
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
/** Outline of a shoe seen from the side, toe to the right, ankle over the origin */
export const SHOE_SIDE = [[-30, -44, 1], [20, -46], [44, -26], [78, -16], [84, 0], [70, 5, 1], [-34, 5, 1], [-38, -14]];

/** A hand, origin in the palm, fingers to the right. side: −1 | 1 = where the light comes from */
export function handShape(ctx, look, x, y, rotation = 0, side = 1, size = 1) {
  const [base, lit, shadow] = look.skin;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(size, size);
  form(ctx, (c) => blob(c, [[-20, -13], [6, -20], [24, -8], [22, 12], [2, 19], [-20, 12]]), base,
    ...shading(look, sh(-20 * side, 0, 20 * side, 0, lit, 0.8), sh(0, 20, 0, -14, shadow, 0.5)));
  ctx.restore();
}

/** The knee of a leg (or elbow of an arm) from joint a to joint b with the two bone lengths. bend: 1 or −1 = to which side */
export function joint([ax, ay], [bx, by], first, second, bend = 1) {
  const distance = Math.min(Math.hypot(bx - ax, by - ay), first + second - 1);
  const direction = Math.atan2(by - ay, bx - ax);
  const angle = Math.acos(clamp((first ** 2 + distance ** 2 - second ** 2) / (2 * first * distance), -1, 1));
  return [ax + Math.cos(direction - angle * bend) * first, ay + Math.sin(direction - angle * bend) * first];
}
