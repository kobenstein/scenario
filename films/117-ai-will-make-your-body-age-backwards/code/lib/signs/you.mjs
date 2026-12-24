// You: yellow raincoat, bob, at any age between 30 and 70 and seen from any side. Never a face, only posture, hair and hands.
// The body is measured in space (forward, sideways, up) and drawn as flat forms, so it can turn, bend and grow younger without a jump.
import { blob, clamp, even, form, handShape, limb, LOOK, mix, mixHex, morph, orb, s2, scaled } from '../../../../../bausatz/index.mjs';
import { body, fade, rim } from './grain.mjs';

const TAU = 2 * Math.PI;
/** A limb of the kit with a smooth outline, for figures that fill the picture */
const softLimb = (points, radii) => limb(points, radii, 16);
const smooth = (outline) => (ctx) => blob(ctx, outline);
const upright = (y0, y1, colour, alpha) => fade(0, y0, 0, y1, colour, alpha);
const pick = (table, x) => { // value of a table [[x, value], …], straight between its rows
  const next = table.findIndex(([edge]) => x < edge);
  if (next === 0) return table[0][1];
  if (next < 0) return table.at(-1)[1];
  const [from, a] = table[next - 1];
  const [to, b] = table[next];
  const share = (x - from) / (to - from);
  return typeof a === 'string' ? mixHex(a, b, share) : mix(a, b, share);
};

// ── age ──
const HAIR_BY_AGE = [[30, '#131a49'], [42, '#1c2456'], [50, '#525c91'], [58, '#8f9ac4'], [64, '#b9c1e0'], [70, '#e9ecf8']];
const STRAND_BY_AGE = [[30, '#33408c'], [42, '#6d79b4'], [50, '#a9b3da'], [60, '#eef1ff'], [70, '#ffffff']];
const HAIR_SHADE_BY_AGE = [[30, '#080c2a'], [50, '#1f2860'], [60, '#4a5690'], [70, '#8a96c6']];
const STOOP_BY_AGE = [[30, 0], [45, 0.05], [60, 0.4], [70, 0.62]];
/** How bent you are at an age, 0 upright … 1 */
export const stoopAt = (age) => pick(STOOP_BY_AGE, age);
/** Colours of your hair at an age as { base, strand, shade }, for figures of the kit: personF(…, { look: youLook(60), hair: 'bob' }) */
export function hairAt(age) {
  const step = Math.round(clamp(age, 30, 70) * 1.5) / 1.5; // few enough colours for the grain cache
  return { base: pick(HAIR_BY_AGE, step), strand: pick(STRAND_BY_AGE, step), shade: pick(HAIR_SHADE_BY_AGE, step) };
}
export const youLook = (age) => ({ ...LOOK.yellow, hair: hairAt(age).base });

// ── head: outlines from the front, in profile to the right and from behind, origin in the middle of the head ──
const FACE = {
  front: [[0, -62], [36, -46], [45, -8], [41, 14], [30, 44], [0, 61], [-30, 44], [-41, 14], [-45, -8], [-36, -46]],
  side: [[8, -62], [42, -48], [47, -20], [57, 4], [47, 19], [42, 50], [8, 52], [-14, 28], [-20, -4], [-16, -46]],
};
const BOB = {
  front: [[-60, 52], [-72, -8], [-54, -64], [-6, -90], [44, -78], [71, -16], [61, 52], [43, 55], [43, -20], [6, -36], [-32, -26], [-42, 55]],
  side: [[-48, 66], [-84, 4], [-68, -58], [-16, -93], [36, -82], [59, -46], [53, -28], [42, -33], [25, -30], [13, -4], [16, 47], [-16, 66]],
  back: [[0, -93], [38, -85], [63, -58], [74, -14], [73, 32], [62, 62], [32, 69], [0, 70], [-32, 69], [-62, 62], [-73, 32], [-74, -14], [-63, -58], [-38, -85]],
};
const OLD = { // shorter and in soft waves
  front: [[-57, 30], [-74, -8], [-61, -58], [-8, -84], [42, -80], [70, -22], [59, 26], [43, 22], [40, -26], [8, -46], [-26, -34], [-42, 26]],
  side: [[-46, 47], [-81, 14], [-77, -46], [-26, -86], [30, -83], [57, -54], [49, -36], [37, -42], [22, -36], [12, -10], [8, 24], [-14, 42]],
  back: [[0, -87], [40, -84], [66, -54], [71, -14], [73, 14], [58, 41], [30, 45], [0, 51], [-32, 45], [-60, 41], [-71, 14], [-74, -14], [-66, -54], [-42, -82]],
};
const between = (a, b, share) => (share <= 0 ? a : share >= 1 ? b : morph(a, b, share));
const mirrored = (points, first) => points.map((_, i) => {
  const [x, y] = points[(first - i + points.length) % points.length];
  return [-x, y];
});
/** Outline of a part of the head, `turn` of the way from the front (0) to the profile (1 right, −1 left). first = index whose partner on the other half is 0 */
function turned({ front, side }, turn, first) {
  if (turn >= 0) return between(front, side, turn);
  return between(mirrored(front, first), side, -turn).map(([x, y]) => [-x, y]);
}

function head(ctx, { yaw, nod, age, light, dark, wind, t }) {
  const colours = hairAt(age);
  const night = (colour) => mixHex(colour, '#10164a', Math.round(dark * 10) / 14);
  const hair = night(colours.base);
  const old = s2((age - 58) / 12);
  const side = yaw < 0 ? -1 : 1;
  const away = s2(Math.abs(yaw) - 1); // 0 = the face is still to be seen, 1 = from behind
  const turn = clamp(yaw, -1, 1);
  const shift = Math.sin((yaw * Math.PI) / 2);
  const lift = -nod * 8 * (1 - Math.abs(turn));

  ctx.save();
  ctx.rotate(-nod * 0.22 * shift);
  if (away < 1) {
    const narrow = 1 - 0.55 * away;
    const face = turned(FACE, turn, 10).map(([x, y]) => [x * narrow + 10 * away * side, y + lift]);
    form(ctx, (c) => blob(c, face), night(LOOK.yellow.skin[0]),
      upright(-66, 40, LOOK.yellow.skin[2], 0.85),
      fade(-52 + 6 * shift, 0, -16, 0, LOOK.yellow.skin[1], light.l * 0.95),
      fade(52 + 8 * shift, 0, 16, 0, LOOK.yellow.skin[1], light.r * 0.95));
  }
  const cut = { front: between(BOB.front, OLD.front, old), side: between(BOB.side, OLD.side, old), back: between(BOB.back, OLD.back, old) };
  let outline = turned(cut, turn, 6).map(([x, y]) => [x, y + lift * 0.4]);
  if (away > 0) {
    const back = cut.back.map(([x, y]) => [x, y + 7 * nod * away]);
    outline = morph(even(outline), even(back), away);
  }
  if (wind) outline = outline.map(([x, y]) => [x + wind * clamp((y + 30) / 90) ** 1.4 * (26 + 9 * Math.sin(t * 7 + y * 0.05)), y - wind * 6 * clamp((y + 30) / 90)]);
  const path = away > 0 && away < 1 ? outline : (c) => blob(c, outline);
  form(ctx, path, hair,
    upright(76, -26, night(colours.shade), 0.85),
    (c) => { // strands from the crown to the ends
      const crown = [-18 * shift, -104];
      c.lineCap = 'round';
      c.strokeStyle = night(colours.strand);
      const left = Math.min(...outline.map(([x]) => x));
      const right = Math.max(...outline.map(([x]) => x));
      const count = 11;
      for (let i = 0; i < count; i++) {
        const share = (i + 0.5) / count;
        const x = mix(left - 4, right + 4, share);
        const bulge = (share - 0.5) * 46;
        c.save();
        c.globalAlpha *= (0.12 + 0.3 * ((i * 7) % 5) / 4) * mix(0.5, 1, clamp((age - 36) / 18));
        c.lineWidth = 1.6 + ((i * 3) % 4) * 1.1;
        c.beginPath();
        c.moveTo(crown[0] + (x - crown[0]) * 0.2, -90 + ((i * 5) % 7) * 5);
        c.bezierCurveTo(crown[0] + (x - crown[0]) * 0.8 + bulge, -66, x + bulge * 0.6 + old * 7 * Math.sin(i * 2.1), -14, x - bulge * 0.2, 40 + ((i * 11) % 6) * 7);
        c.stroke();
        c.restore();
      }
    },
    fade(-78, -20, -36, -4, mixHex(colours.strand, LOOK.yellow.coat[1], 0.7), light.l),
    fade(78, -20, 36, -4, mixHex(colours.strand, LOOK.yellow.coat[1], 0.7), light.r),
    upright(-98, -58, mixHex(colours.strand, LOOK.yellow.coat[1], 0.7), light.top));
  ctx.restore();
}

// ── body in space: [forward, sideways (+ = her left), up] ──
const HIP = 500;
const NECK = 838;
/** The bent back: position and tilt at height u of the upright body */
function spineOf(stoop, pelvis) {
  const steps = 17;
  const rise = (NECK - HIP) / steps;
  const points = [[pelvis[0], pelvis[1], 0.1 * stoop]];
  for (let i = 1; i <= steps; i++) {
    const [f, u] = points[i - 1];
    const tilt = stoop * (0.1 + 0.98 * (i / steps) ** 1.15);
    points.push([f + Math.sin(tilt) * rise, u + Math.cos(tilt) * rise, tilt]);
  }
  return (u) => {
    if (u <= HIP) return [pelvis[0] * mix(0.55, 1, clamp((u - 290) / 210)), u - HIP + pelvis[1], 0];
    const at = clamp((u - HIP) / (NECK - HIP)) * steps;
    const i = Math.min(steps - 1, Math.floor(at));
    return points[i].map((value, k) => mix(value, points[i + 1][k], at - i));
  };
}
// The coat from hem to neck: height, half width, depth to the front, depth to the back
const COAT = [[292, 174, 104, 136], [396, 148, 93, 112], [500, 131, 85, 95], [600, 121, 79, 86], [700, 121, 76, 88], [774, 107, 58, 78], [836, 44, 30, 40]];
const SEATED = [[246, 160, 216, 104], [302, 156, 204, 110], [352, 138, 108, 100]]; // the first three, sitting

/** Foot at `phase` 0..1 of the walk: [forward, up, roll] */
function stepAt(phase) {
  const REACH = 176;
  if (phase < 0.6) {
    const u = phase / 0.6;
    const heel = clamp((u - 0.7) / 0.3);
    return [mix(REACH, -REACH, u), Math.max((1 - u / 0.12) * 8, 56 * heel ** 1.6), u < 0.16 ? -0.34 * (1 - u / 0.16) : 0.85 * heel ** 1.3];
  }
  const u = (phase - 0.6) / 0.4;
  return [mix(-REACH, REACH, s2(u)), mix(56, 8, u) + 46 * Math.sin(Math.PI * u) * (1 - u * 0.4), mix(0.85, -0.34, Math.min(1, u * 1.25))];
}
/** Middle joint of an arm or leg in space, bent towards `pole` */
function elbowOf(from, to, first, second, pole) {
  const line = to.map((value, i) => value - from[i]);
  const reach = Math.min(Math.hypot(...line), first + second - 0.5);
  const along = line.map((value) => value / (Math.hypot(...line) || 1));
  const onLine = (first ** 2 - second ** 2 + reach ** 2) / (2 * reach);
  const off = Math.sqrt(Math.max(0, first ** 2 - onLine ** 2));
  const dot = pole.reduce((sum, value, i) => sum + value * along[i], 0);
  const out = pole.map((value, i) => value - dot * along[i]);
  const size = Math.hypot(...out) || 1;
  return from.map((value, i) => value + along[i] * onLine + (out[i] / size) * off);
}
const UPPER_ARM = 166;
const FOREARM = 150;

/** Where a hand rests, by name: fn(shoulder, side, raise) → [wrist in space, pole of the elbow]. side: 1 = left hand, −1 = right hand */
const REST = {
  down: ([f, s, u], side) => [[f + 26, s + side * 22, u - 304], [-1, side * 0.5, 0]],
  pocket: ([f, , u], side) => [[f + 62, side * 108, u - 262], [-0.7, side, 0]],
  cane: (_, side) => [[150, side * 96, 474], [-1, side * 0.8, -0.3]],
  back: ([f, , u], side) => [[f - 96, side * 34, u - 236], [-0.8, side, 0.1]],
  reach: ([f, s, u], side, raise) => [[f + 300 * Math.cos(1.75 * raise - 0.4), s + side * 34, u + 300 * Math.sin(1.75 * raise - 0.4)], [0, side, -1]],
  up: ([f, s, u], side, raise) => [[f + 40, s + side * mix(210, 96, raise), u + mix(40, 288, raise)], [0, side, 0.2]],
  carry: ([f, , u], side) => [[f + 172, side * 74, u - 176], [-0.4, side, -0.8]],
  face: ([f, , u], side) => [[f + 120, side * 40, u + 118], [0.4, side, -0.6]],
  knee: ([f, , u], side) => [[f + 208, side * 84, u - 236], [-0.5, side, -0.2]],
};

/** A resting place by name, as a point, or on the way from one to the other: ['down', 'face', 0..1] */
function restOf(which, shoulder, side, raise) {
  if (typeof which === 'string') return REST[which](shoulder, side, raise);
  if (typeof which[0] === 'number') return [which, [-0.7, side, -0.5]];
  const [from, to, share] = which;
  const [a, b] = [restOf(from, shoulder, side, raise), restOf(to, shoulder, side, raise)];
  return a.map((point, i) => point.map((value, k) => mix(value, b[i][k], share)));
}

/**
 * you(ctx, x, y, h, options): feet at (x, y), h = height of the upright body in px.
 *
 * age     30 … 70, stepless: dark bob → silver strands → white and shorter, and the back bends with it
 * yaw     which side we see, in quarter turns, stepless: 0 front · 1 profile to the right · 2 from behind · −1 profile to the left (3 = −1)
 * stoop   0 upright … 1 bent double. Left out, it follows the age
 * Walk    ph = walk cycle (1 = two steps, covers .6 h), amp 0..1 = how much of the walk
 * Posture sit 0..1 (seat .26 h above the feet), lean = units the body leans towards where it looks, wind 0..1 = coat and hair fly
 * Head    look = quarter turns the head turns away from the body, nod −1 down … 1 up
 * Arms    arms = name for both hands, or { l, r } (her left and her right hand), each a name, a point [forward, sideways, up] in body units or a way between two: ['down', 'face', 0..1]:
 *         'down' 'pocket' 'cane' 'back' (hand on the lower back) 'reach' (forward) 'up' (sideways up) 'carry' 'face' (shields the eyes) 'knee' (sitting). raise 0..1 for reach and up
 *         thing(ctx) = something in the hands, origin between them, in body units
 * Light   l, r, top 0..1 = lit edge on the left, on the right and on the crown · shade 0..1 = depth of the shadow in the middle · dark 0..1 = the whole figure stands against the light
 * flat    '#hex' = only the silhouette, for shadows
 */
export function you(ctx, x, y, h, {
  t = 0, age = 60, yaw = 2, stoop = stoopAt(age), ph = 0, amp = 0, sit = 0, lean = 0, wind = 0, look = 0, nod = 0,
  arms = 'down', raise = 0.6, thing = null, l = 1, r = 1, top = Math.max(l, r) * 0.5, shade = 0.55, dark = 0, flat = null,
} = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const turn = ((((yaw + 2) % 4) + 4) % 4) - 2; // −2 … 2
    const angle = (turn * Math.PI) / 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const light = { l, r, top };
    const night = Math.round(dark * 10) / 10;
    const warm = (colour) => parseInt(colour.slice(1, 3), 16) > parseInt(colour.slice(5), 16);
    const tone = (colour, share = 0.72) => flat ?? mixHex(colour, warm(colour) ? '#330f2b' : '#131a52', night * share); // yellow and skin get darker as plum, never olive
    const [coat, coatLit, coatDark] = LOOK.yellow.coat.map((colour, i) => (i === 1 ? colour : tone(colour)));
    const lit = (...steps) => (flat ? [] : steps);
    /** [forward, sideways, up] → [x, y, towards us] */
    const eye = ([f, s, u]) => {
      const near = f * cos - s * sin;
      return [s * cos + f * sin, -u + 0.13 * near * clamp(1 - u / 220), near];
    };

    // ── posture ──
    const cycle = TAU * ph;
    const breath = 3 * Math.sin(t * 1.8);
    const bounce = amp * (7 - 14 * Math.abs(Math.cos(cycle)));
    const pelvis = [-24 * stoop + lean * 0.4, HIP - 14 * stoop - bounce - 214 * sit];
    const spine = spineOf(stoop, pelvis);
    const tip = (u) => lean * clamp((u - HIP) / 340); // leaning moves the upper body
    const onSpine = (u) => {
      const [f, up, tilt] = spine(u);
      return [f + tip(u), up + breath * clamp((u - 560) / 200), tilt];
    };
    const swing = amp * Math.sin(cycle);

    // ── legs ──
    const leg = (side) => {
      const [stepF, stepU, stepRoll] = stepAt((((ph + (side > 0 ? 0.5 : 0)) % 1) + 1) % 1);
      const standing = (side > 0 ? 24 : -20) * (1 - sit);
      const forward = mix(mix(standing, 176, sit), stepF, amp);
      const up = stepU * amp;
      const roll = stepRoll * amp;
      const hip = [pelvis[0] * 0.8, side * 46, pelvis[1] - 8];
      const ankle = [forward - 6 + Math.sin(roll) * 34, side * mix(48, 58, sit), up + 46 + Math.max(0, roll) * 12];
      const knee = elbowOf(hip, ankle, 230, 219, [1, side * 0.16, 0.1]);
      const [hx, hy] = eye(hip);
      const [kx, ky] = eye(knee);
      const [ax, ay] = eye(ankle);
      const depth = eye([0, side * 46, 0])[2];
      const shoe = () => {
        // the shoe as the outline of a block with a round toe, seen from this side
        const heel = [-12 * sin, 30];
        const toe = [58 * sin, 27];
        const left = Math.min(heel[0] - heel[1], toe[0] - toe[1]);
        const right = Math.max(heel[0] + heel[1], toe[0] + toe[1]);
        const flatness = Math.abs(sin);
        const nose = (share) => mix(-44, -15, flatness * share);
        const forwardRight = sin >= 0;
        c.save();
        c.translate(ax, ay + 44);
        c.rotate(roll * sin);
        c.translate(0, -44);
        form(c, (q) => blob(q, [
          [-25, 0], [25, 0], [right - 6, 44 + nose(forwardRight ? 1 : 0.15) + 4], [right, 34], [right - 6, 46], [left + 6, 46], [left, 34], [left + 6, 44 + nose(forwardRight ? 0.15 : 1) + 4],
        ]), tone(LOOK.yellow.shoe), ...lit(fade(left - 2, 0, left + 18, 0, coatLit, l * 0.45), fade(right + 2, 0, right - 18, 0, coatLit, r * 0.45)));
        c.restore();
      };
      return {
        depth, knee,
        paint() {
          const outline = smooth(softLimb([[hx, hy], [kx, ky], [ax, ay]], [60, 46, 31]));
          form(c, outline, tone(LOOK.yellow.legs[0]), ...lit(
            depth < 0 ? (q) => { q.globalAlpha *= 0.55 * Math.abs(sin); q.fillStyle = tone(LOOK.yellow.legs[2]); q.fillRect(-900, -900, 1800, 1000); } : null,
            fade(ax - 50, 0, ax - 24, 0, LOOK.yellow.legs[1], l * 0.6), fade(ax + 50, 0, ax + 24, 0, LOOK.yellow.legs[1], r * 0.6),
            upright(-336 + 90 * sit, -180 + 90 * sit, LOOK.yellow.legs[2], 0.9)));
          shoe();
        },
      };
    };
    const legs = [leg(-1), leg(1)].sort((a, b) => a.depth - b.depth);
    for (const one of legs) one.paint();

    // ── coat as a stack of ellipses, seen from this side ──
    const flare = amp * 14 * Math.sin(2 * cycle - 0.8) + 3 * Math.sin(t * 1.3);
    const blow = wind * (90 + 16 * Math.sin(t * 6));
    const levels = COAT.map((level, i) => {
      const [height, half, front, back] = i < SEATED.length ? level.map((value, k) => mix(value, SEATED[i][k], k === 0 ? 0 : sit)) : level;
      const [f, up, tilt] = onSpine(height);
      const hang = i === 0 ? 1 : i === 1 ? 0.45 : 0;
      const u = i < SEATED.length ? mix(up, SEATED[i][0] + 6, sit) : up;
      const strideF = hang * amp * Math.max(0, Math.max(legs[0].knee[0], legs[1].knee[0]) - 60) * 0.5;
      const strideB = hang * amp * 26;
      return { f: f * (1 - 0.5 * sit * (i < 2 ? 1 : 0)) - hang * flare * 0.4, u, tilt, half: half + hang * wind * 14, front: front + strideF - hang * blow * 0.25, back: back + strideB + hang * blow, hang };
    });
    const edge = (side) => levels.map(({ f, u, tilt, half, front, back }) => {
      const depth = side * sin >= 0 ? front : back;
      const across = half * cos;
      const along = depth * Math.cos(tilt) * sin;
      const reach = Math.hypot(across, along);
      const drop = ((depth ** 2 * Math.cos(tilt) * sin * Math.sin(tilt)) / (reach || 1)) * side;
      return [f * sin + side * reach, -u + drop];
    });
    const right = edge(1);
    const left = edge(-1);
    const hemL = left[0];
    const hemR = right[0];
    const hemDip = 15 - 26 * sit * Math.abs(sin);
    const outline = [
      [hemR[0], hemR[1], 1], ...right.slice(1), ...left.slice(1).reverse(), [hemL[0], hemL[1], 1],
      [mix(hemL[0], hemR[0], 0.28), mix(hemL[1], hemR[1], 0.28) + hemDip + 3 * Math.sin(t * 1.4)],
      [mix(hemL[0], hemR[0], 0.72), mix(hemL[1], hemR[1], 0.72) + hemDip + 3 * Math.sin(t * 1.4 + 1.4)],
    ];
    const coatPath = (q) => blob(q, outline);
    const leftEdge = (q) => blob(q, [[hemL[0], hemL[1], 1], ...left.slice(1)], { close: false });
    const rightEdge = (q) => blob(q, [[hemR[0], hemR[1], 1], ...right.slice(1)], { close: false });
    const chest = onSpine(690);
    const middle = [chest[0] * sin, -chest[1]];

    // ── hood, hanging down the back ──
    const nape = onSpine(815);
    const hood = () => {
      const cx = (nape[0] - 56) * sin;
      const wide = Math.hypot(92 * cos, 50 * sin);
      const behind = clamp(-cos);
      const y0 = -nape[1];
      const slide = -34 * sin * (0.4 + stoop * 0.2);
      const shape = (q) => blob(q, [
        [cx - wide, y0 - 16], [cx, y0 - 40], [cx + wide, y0 - 16], [cx + wide * 0.92 + slide * 0.6, y0 + 56], [cx + wide * 0.4 + slide, y0 + mix(92, 124, behind)],
        [cx + slide, y0 + mix(100, 142, behind)], [cx - wide * 0.4 + slide, y0 + mix(92, 124, behind)], [cx - wide * 0.92 + slide * 0.6, y0 + 56],
      ]);
      form(c, shape, coat, ...lit(
        upright(y0 + 142, y0 + 14, coatDark, 0.8),
        fade(cx - wide - 2, 0, cx - wide * 0.45, 0, coatLit, l), fade(cx + wide + 2, 0, cx + wide * 0.45, 0, coatLit, r),
        upright(y0 - 44, y0 - 8, coatLit, top * behind)));
    };

    // ── arms ──
    const names = typeof arms === 'string' || Array.isArray(arms) ? { l: arms, r: arms } : { l: 'down', r: 'down', ...arms };
    const arm = (side) => {
      const which = side > 0 ? names.l : names.r;
      const [sf, su, tilt] = onSpine(768);
      const shoulder = [sf, side * 98, su - 6 * Math.sin(tilt)];
      let [wrist, pole] = restOf(which, shoulder, side, raise);
      if (which === 'down') wrist = [wrist[0] + side * swing * 132 - 20 * stoop, wrist[1], wrist[2] + Math.abs(swing) * 24];
      const line = wrist.map((value, i) => value - shoulder[i]);
      const reach = Math.hypot(...line);
      const longest = UPPER_ARM + FOREARM - 3;
      if (reach > longest) wrist = shoulder.map((value, i) => value + (line[i] / reach) * longest);
      const elbow = elbowOf(shoulder, wrist, UPPER_ARM, FOREARM, pole);
      const points = [shoulder, elbow, wrist].map(eye);
      const [, [ex, ey], [wx, wy]] = points;
      const aim = Math.atan2(wy - ey, wx - ex);
      const near = (points[1][2] + points[2][2]) / 2 + (which === 'back' ? 0 : 6);
      const beyond = points[0][2] < -40; // the arm on the far side of the body lies in its shadow
      const hand = [wx + Math.cos(aim) * 28, wy + Math.sin(aim) * 28];
      return {
        near, wrist, high: wrist[2] > su + 20,
        paint() {
          const cane = which === 'cane' ? 1 : Array.isArray(which) ? (which[0] === 'cane') * (1 - which[2]) + (which[1] === 'cane') * which[2] : 0;
          if (cane > 0.4) {
            const [topX, topY] = hand;
            const [footX, footY] = eye([wrist[0] + 46, wrist[1], 0]);
            c.save();
            c.globalAlpha *= clamp((cane - 0.4) * 4);
            form(c, softLimb([[topX, topY], [footX, footY]], [8, 6]), flat ?? '#0b0f30', ...lit(fade(topX - 9, 0, topX + 1, 0, coatLit, l * 0.55), fade(topX + 9, 0, topX + 2, 0, coatLit, r * 0.55)));
            form(c, softLimb([[topX - 30 * sin, topY - 8], [topX, topY - 14], [topX + 32 * sin + 4, topY - 6]], [8, 10, 9]), flat ?? '#0b0f30');
            c.restore();
          }
          if (which !== 'pocket') handShape(c, flat ? { ...LOOK.yellow, skin: [flat, flat, flat], flat: true } : { ...LOOK.yellow, skin: LOOK.yellow.skin.map((colour, i) => (i === 1 ? colour : tone(colour, 0.5))) },
            ...hand, aim, l > r ? -1 : 1, 1.08);
          const sleeve = softLimb(points, [50, 46, which === 'pocket' ? 38 : 33]);
          const low = Math.min(...sleeve.map(([px]) => px));
          const high = Math.max(...sleeve.map(([px]) => px));
          const inside = middle[0] < (low + high) / 2 ? low : high; // the side that lies on the body is in shadow
          form(c, smooth(sleeve), beyond ? tone(mixHex(LOOK.yellow.coat[0], LOOK.yellow.coat[2], 0.8), 0.6) : coat, ...lit(
            fade(inside, ey, mix(inside, low + high - inside, 0.75), ey, coatDark, shade * 0.95),
            fade(low - 3, 0, low + 40, 0, coatLit, l * (beyond ? 0.7 : 1)), fade(high + 3, 0, high - 40, 0, coatLit, r * (beyond ? 0.7 : 1))));
        },
      };
    };
    const both = [arm(-1), arm(1)].sort((a, b) => a.near - b.near);

    // ── put together from far to near ──
    const fromBehind = cos < -0.12;
    for (const one of both) if (one.near < -10) one.paint();
    if (!fromBehind) hood();
    const [neckF, neckU, neckTilt] = onSpine(NECK - 6);
    const headTilt = stoop * 0.95;
    const headAt = [neckF + Math.sin(headTilt) * 92 + 6, 0, neckU + Math.cos(headTilt) * 92];
    const [hx, hy] = eye(headAt);
    const drawNeck = () => {
      const x0 = neckF * sin;
      form(c, smooth(softLimb([[x0, -neckU + 26], [hx - 8 * sin, hy + 26]], [31, 25])), flat ?? tone(LOOK.yellow.skin[2], 0.5));
      if (!flat && cos > -0.1) form(c, smooth(softLimb([[x0 + 16 * sin, -neckU + 42], [x0 + 4 * sin, -neckU + 16]], [38 * Math.max(0.55, cos), 32 * Math.max(0.6, cos)])), tone(LOOK.yellow.legs[0]));
    };
    const drawHead = () => {
      c.save();
      c.translate(hx, hy);
      c.rotate(stoop * 0.34 * sin + 0.012 * Math.sin(t * 0.8));
      const facing = clamp(turn + look, -2, 2);
      if (flat) flatHead(c, facing, nod, age, flat);
      else head(c, { yaw: facing, nod, age, light, dark: night, wind, t });
      c.restore();
    };
    const paintCoat = () => body(c, coatPath, coat, ...lit(
      orb(middle[0], middle[1] + 130, 330, coatDark, shade * mix(1, 0.75, Math.abs(sin))),
      upright(Math.max(hemL[1], hemR[1]) + 26, Math.min(hemL[1], hemR[1]) - 170, coatDark, shade * 0.75),
      rim(leftEdge, coatLit, 54, l, { open: true, fall: 1.5 }), rim(rightEdge, coatLit, 54, r, { open: true, fall: 1.5 }),
      (q) => { // seam: the zip in front, a pleat behind
        if (Math.abs(cos) < 0.15) return;
        const surface = cos > 0 ? 1 : -1;
        const line = levels.slice(0, -1).map(({ f, u, tilt, front, back }) => {
          const depth = surface > 0 ? front : back;
          return [(f + surface * depth * Math.cos(tilt)) * sin, -u + surface * depth * Math.sin(tilt) * 0.9 + (u < 330 ? 12 : 0)];
        });
        q.globalAlpha *= 0.75;
        q.strokeStyle = coatDark;
        q.lineWidth = 5;
        q.lineCap = 'round';
        q.beginPath();
        blob(q, surface > 0 ? line : line.slice(0, 4), { close: false });
        q.stroke();
        if (surface < 0 || sit > 0.4) return;
        for (const side of [-1, 1]) {
          const [px, py] = eye([levels[1].f + 78, side * 46, levels[1].u + 34]);
          const [px2, py2] = eye([levels[1].f + 66, side * 104, levels[1].u + 20]);
          q.beginPath();
          q.moveTo(px, py);
          q.lineTo(px2, py2);
          q.stroke();
        }
      }));

    if (fromBehind) {
      if (thing) placeThing();
      const bent = stoop > 0.15; // then the head hangs in front of the back
      if (bent) {
        drawNeck();
        drawHead();
      }
      paintCoat();
      if (!bent) {
        drawNeck();
        drawHead();
      }
      hood();
    } else {
      paintCoat();
      const under = (one) => cos > 0.35 && !one.high; // facing us, the collar lies over the shoulders
      for (const one of both) if (one.near >= -10 && under(one)) one.paint();
      drawNeck();
      drawHead();
      collar();
      if (thing) placeThing();
      for (const one of both) if (one.near >= -10 && !under(one)) one.paint();
      return;
    }
    for (const one of both) if (one.near >= -10) one.paint();

    function collar() {
      if (flat || cos < -0.1) return;
      for (const side of sin > 0 ? [1, -1] : [-1, 1]) {
        const there = side * sin > 0 ? clamp((0.5 - Math.abs(sin)) / 0.25) : 1; // the far half sinks behind the chest when she turns
        if (there <= 0) continue;
        const flap = [[34, 28, 850], [6, 76, 838], [16, 90, 796], [56, 62, 760], [66, 14, 754], [58, 34, 800]].map(([forward, s, up]) => {
          const [f, u] = [forward * there, mix(754, up, there)];
          const [bf, bu, tilt] = onSpine(Math.min(u, NECK));
          const [px, py] = eye([bf + f * Math.cos(tilt), side * s, bu + Math.max(0, u - NECK) - f * Math.sin(tilt) * 0.7]);
          return [px, py];
        });
        const low = Math.min(...flap.map(([px]) => px));
        const high = Math.max(...flap.map(([px]) => px));
        form(c, (q) => blob(q, flap), coat, upright(middle[1] - 60, middle[1] - 160, coatDark, 0.6), fade(low - 3, 0, low + 34, 0, coatLit, l * 0.9), fade(high + 3, 0, high - 34, 0, coatLit, r * 0.9));
      }
    }
    function placeThing() {
      const [a, b] = both.map(({ wrist }) => eye([wrist[0] + 30, wrist[1], wrist[2] + 6]));
      c.save();
      c.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      thing(c);
      c.restore();
    }
  });
}

/** The head as a plain silhouette */
function flatHead(ctx, yaw, nod, age, colour) {
  const old = s2((age - 58) / 12);
  const turn = clamp(yaw, -1, 1);
  const away = s2(Math.abs(yaw) - 1);
  ctx.save();
  ctx.rotate(-nod * 0.22 * Math.sin((yaw * Math.PI) / 2));
  if (away < 1) form(ctx, (c) => blob(c, turned(FACE, turn, 10)), colour);
  const cut = { front: between(BOB.front, OLD.front, old), side: between(BOB.side, OLD.side, old) };
  const outline = turned(cut, turn, 6);
  form(ctx, away > 0 ? morph(even(outline), even(between(BOB.back, OLD.back, old)), away) : (c) => blob(c, outline), colour);
  ctx.restore();
}
