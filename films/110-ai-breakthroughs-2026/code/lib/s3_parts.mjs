// The things of part 3 (3.01 to 3.46): snow and skis, a bathroom scale, the house of physics, a hurricane, a knot, bricks, a padlock, noodle machines, Mary's room.
// Every function says above it what it draws and in which units. The pictures themselves are put together in scenes/s3.mjs.
import {
  art, blob, canvas, clamp, flatLook, form, freeze, halo, handShape, limb, memo, mix, mixHex, orb, personF, prng, scaled, sh, shading,
} from '../../../../bausatz/index.mjs';
import { crowd, SCAN, WHO } from './look.mjs';

/** The stage for the clip in row 3.23: audio/clip_stage.mjs looks for it here */
export { stageC5 } from './s3_study.mjs';

// ── sheets: a picture that is cut or moved as a whole is painted on one of these first ──
const SHEETS = Array.from({ length: 4 }, () => canvas());
/** Paints draw(ctx) on sheet number i and returns it, ready for drawImage. Valid until the same number is used again */
export function sheet(i, draw) {
  const [picture, ctx] = SHEETS[i];
  ctx.reset();
  draw(ctx);
  return picture;
}

// ── a camera that may look down, up and aside ──
const CLOSEST = 0.12; // metres in front of the lens where surfaces are cut off
/**
 * at = [x, y, z] of the lens in metres (X right, Y up, Z away from us), yaw = turned to the right, pitch = tilted down, both in radians, f = focal length in px, cx, cy = the middle of the picture
 * Returns put([X, Y, Z]) → [x, y, px per metre there, depth] · face(ctx, points, colour, ...steps) = a flat surface, cut off in front of the lens · on(ctx, [X, Y, Z], draw) = a figure or a thing that faces us, one unit = one metre
 */
export function camera({ at: [ex, ey, ez], yaw = 0, pitch = 0, f = 1500, cx = 960, cy = 540 }) {
  const [cosY, sinY, cosP, sinP] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  const seen = ([X, Y, Z]) => {
    const [dx, dy, dz] = [X - ex, Y - ey, Z - ez];
    const ahead = dx * sinY + dz * cosY;
    return [dx * cosY - dz * sinY, dy * cosP + ahead * sinP, ahead * cosP - dy * sinP];
  };
  const onScreen = ([across, up, depth]) => {
    const k = f / Math.max(CLOSEST, depth);
    return [cx + across * k, cy - up * k, k, depth];
  };
  const put = (point) => onScreen(seen(point));
  /** The part of a surface that lies in front of the lens */
  const outline = (points) => {
    const all = points.map(seen);
    return all.flatMap((a, i) => {
      const b = all[(i + 1) % all.length];
      const cut = (a[2] > CLOSEST) !== (b[2] > CLOSEST) ? [a.map((v, k) => mix(v, b[k], (CLOSEST - a[2]) / (b[2] - a[2])))] : [];
      return a[2] > CLOSEST ? [a, ...cut] : cut;
    }).map((p) => onScreen(p).slice(0, 2));
  };
  const face = (ctx, points, colour, ...steps) => {
    const shape = outline(points);
    if (shape.length > 2) form(ctx, shape, colour, ...steps);
  };
  const on = (ctx, point, draw) => {
    const [x, y, k, depth] = put(point);
    if (depth > CLOSEST * 2) scaled(ctx, x, y, k, draw);
  };
  return { put, face, on, outline, yaw, pitch, eye: [ex, ey, ez] };
}
/** A soft dark spot that ties a thing to the ground it stands on */
export const contact = (ctx, x, y, r, colour = '#0a0a1c', a = 0.7, flat = 0.28) => halo(ctx, x, y, r, colour, a, { flat, grain: 0.2, op: 'source-over' });
export const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** A tiny sheet, only to measure text on */
export const MEASURE = canvas(8, 8);
/** Takes drawings that nobody will see */
export const [, IDLE] = canvas(8, 8);
/** Colour of a shadow on snow, for figures that throw one */
export const SHADOW = flatLook('#1c2f74');

const [UPPER, FORE, PALM] = [156, 140, 22];
/**
 * An arm of our own for a figure with arms: 'none', in units of the body (1000 = its height, feet at 0, 0): from the shoulder to a palm at [x, y]. The elbow finds its place by itself.
 * far = it hangs behind the body · bend −1 | 1 = on which side the elbow points · rim −1 | 1 = the side of the light · turn = rotation of the hand, else it follows the forearm · thumb see handShape
 * Shoulders: from the side [14, −764] far and [−10, −762] near, from the front [±98, −768]. Returns { elbow, wrist, palm, angle } as drawn: out of reach the arm just points there
 */
export function armTo(ctx, look, shoulder, [x, y], { far = false, bend = 1, rim = 1, thumb = -1, turn = null, lit = 0.8, shade = 0.8, wide = 1, hand = true, cuff = 29 } = {}) {
  const [coat, light, dark] = look.coat;
  const [dx, dy] = [x - shoulder[0], y - shoulder[1]];
  const way = Math.hypot(dx, dy) || 1;
  const reach = clamp(way - PALM, Math.abs(UPPER - FORE) + 4, UPPER + FORE - 2);
  const wrist = [shoulder[0] + (dx / way) * reach, shoulder[1] + (dy / way) * reach];
  const angle = Math.atan2(dy, dx) + bend * Math.acos(clamp((UPPER ** 2 + reach ** 2 - FORE ** 2) / (2 * UPPER * reach), -1, 1));
  const elbow = [shoulder[0] + UPPER * Math.cos(angle), shoulder[1] + UPPER * Math.sin(angle)];
  const forearm = Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]);
  const palm = [wrist[0] + PALM * Math.cos(forearm), wrist[1] + PALM * Math.sin(forearm)];
  const drawHand = () => hand && handShape(ctx, look, ...palm, turn ?? forearm, rim, 1, thumb);
  if (far) drawHand();
  const outline = limb([shoulder, elbow, wrist], [48 * wide, 45 * wide, cuff]);
  const side = rim > 0 ? Math.max(...outline.map(([px]) => px)) : Math.min(...outline.map(([px]) => px));
  form(ctx, outline, far ? mixHex(coat, dark, 0.6) : coat, ...shading(look,
    sh(shoulder[0] - rim * 70, elbow[1] + 30, shoulder[0] + rim * 40, elbow[1] - 50, dark, shade),
    sh(side + rim * 8, elbow[1] - 40, side - rim * 46, elbow[1] + 6, light, far ? 0.5 * lit : lit)));
  if (!far) drawHand();
  return { elbow, wrist, palm, angle: forearm };
}

/** The same drawing in one flat colour, as a canvas */
function tinted(mask, colour) {
  const [picture, ctx] = canvas(mask.width, mask.height);
  ctx.drawImage(mask, 0, 0);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = colour;
  ctx.fillRect(0, 0, mask.width, mask.height);
  return picture;
}
/**
 * Something pressed into snow, wool or stone: draw(ctx) paints its shape in any solid colour on w × h. The light comes from the upper left:
 * the near wall of the hollow (up to `deep` px) lies in shade, the far wall catches the light. Returns a frozen sprite.
 */
export const pressed = (key, w, h, draw, { floor, shade, lit, deep = 6, density = 1 }) => memo(`pressed ${key}`, () => {
  const make = (paint) => {
    const [picture, ctx] = canvas(Math.ceil(w * density), Math.ceil(h * density));
    ctx.scale(density, density);
    paint(ctx);
    return picture;
  };
  const mask = make(draw);
  const d = deep * density;
  const wall = make((c) => {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.drawImage(mask, 0, 0);
    c.globalCompositeOperation = 'destination-out';
    c.drawImage(mask, d, 0.7 * d);
  });
  return freeze(make((c) => {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.drawImage(tinted(mask, lit), 0.55 * d, 0.45 * d);
    c.drawImage(tinted(mask, floor), 0, 0);
    c.drawImage(tinted(wall, shade), 0, 0);
  }));
});

// ── snow ──
export const SNOW = { lit: '#fff1d6', warm: '#f6d9b4', mid: '#a9bfe6', shade: '#5f7cc0', deep: '#20356f', night: '#121f4c' };

/** A spruce with snow on its branches, foot at (x, y), h px high. The sun stands on the left (l) or behind us. kind 0 to 5 = which one, shade 0..1 = it stands in the blue shadow */
export function spruce(ctx, x, y, h, { kind = 0, shade = 0, flip = false } = {}) {
  const dark = Math.round(shade * 4) / 4;
  const size = [160, 420, 900].find((candidate) => candidate >= h * 0.8) ?? 900;
  const sprite = art(`spruce ${kind} ${dark} ${size}`, 0.62 * size, 1.04 * size, (c) => {
    scaled(c, 0.31 * size, 1.02 * size, size / 1000, (q) => spruceShape(q, kind, dark));
  });
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((flip ? -h : h) / size, h / size);
  ctx.drawImage(sprite, -0.31 * size, -1.02 * size);
  ctx.restore();
}
function spruceShape(ctx, kind, shade) {
  const random = prng(91 + kind * 17);
  const green = mixHex('#24505a', '#152a4c', shade);
  const greenLit = mixHex('#c9a870', '#4a6db0', shade);
  const greenDark = mixHex('#0f2740', '#0a1636', shade);
  const snow = mixHex('#c5d2ee', '#6f8ccd', shade);
  const snowLit = mixHex('#fff4dd', '#a9bfe6', shade);
  form(ctx, [[-14, 0], [14, 0], [9, -120], [-9, -120]], '#3a2a35', sh(-14, 0, 6, 0, mixHex('#c08a5c', '#46598f', shade), 0.9));
  const tiers = 7 + (kind % 3);
  for (let i = 0; i < tiers; i++) {
    const u = i / tiers;
    const base = -70 - 800 * u;
    const wide = (262 - 26 * (kind % 2)) * (1 - u) ** 0.86 + 20;
    const tall = 235 * (1 - 0.45 * u);
    const lean = 10 * (random() - 0.5);
    const teeth = Math.max(5, Math.round(11 * (1 - 0.6 * u)));
    const skirt = Array.from({ length: teeth * 2 + 1 }, (_, k) => {
      const v = k / (teeth * 2);
      const across = mix(-wide, wide, v);
      const droop = 34 * (1 - Math.abs(2 * v - 1) ** 1.6) * (1 - u);
      return [across, base + droop - (k % 2 ? 0 : 26 + 22 * random()) * (1 - 0.4 * u)];
    });
    const tip = [lean, base - tall];
    form(ctx, [tip, ...skirt.toReversed()], green,
      sh(-wide - 6, base, -0.1 * wide, base - 30, greenLit, 0.75),
      sh(wide, base, 0.12 * wide, base - 20, greenDark, 0.95),
      sh(0, base - tall, 0, base - 0.45 * tall, greenDark, 0.7));
    // the snow lies on the upper side of the branches, thicker on one side
    const cap = [[lean - 7, base - tall + 8], [lean + 8, base - tall + 6]];
    const right = Array.from({ length: 5 }, (_, k) => [mix(12, 0.82 * wide, (k + 1) / 5), mix(base - tall + 40, base - 34, (k + 1) / 5) + (k % 2 ? 22 : -4) * (1 - 0.5 * u)]);
    const left = right.map(([px, py]) => [-px * (0.9 + 0.12 * random()), py + 8 * random()]).toReversed();
    form(ctx, (c) => blob(c, [...cap, ...right, [0.62 * wide, base - 62], [0.2 * wide, base - 0.5 * tall], [-0.24 * wide, base - 0.44 * tall], [-0.66 * wide, base - 56], ...left], { k: 0.42 }), snow,
      sh(-wide, base - 60, 0.05 * wide, base - 90, snowLit, 1));
  }
  form(ctx, [[-5, -880], [5, -880], [1, -1004]], green, sh(-6, 0, 3, 0, snowLit, 0.9));
}

/** Spruces standing side by side as one dark edge from x0 to x1 on the height y(x), as points from left to right. [low, high] = how tall they are, step = how far apart */
export function treetops(x0, x1, y, [low, high], seed, step = 34) {
  const random = prng(seed);
  const points = [];
  for (let x = x0; x < x1;) {
    const tall = mix(low, high, random() ** 1.5);
    const half = tall * (0.17 + 0.05 * random()) + step * 0.06;
    const foot = y(x);
    const levels = clamp(Math.round(tall / 15), 4, 11);
    /** One flank from the ground to the tip: branch ends hang down, the notches between them lie deeper */
    const flank = Array.from({ length: levels }, (_, k) => {
      const v = (k / levels) ** 0.92;
      const reach = half * (1 - v) ** 0.9 * (0.86 + 0.3 * random()) + 1.5;
      return [[reach, foot - tall * v], [0.5 * reach, foot - tall * (v + 0.62 / levels)]];
    }).flat();
    const middle = x + half;
    points.push(...flank.map(([reach, height]) => [middle - reach, height]), [middle, foot - tall], ...flank.toReversed().map(([reach, height]) => [middle + reach * (0.9 + 0.2 * random()), height + 0.01 * tall]));
    x += half * (1.05 + 0.75 * random()) + step * 0.12;
  }
  return points;
}

/** A ski track: two grooves along a line of points [x, y, width between the grooves], pressed into the snow. Sprite of w × h px, draw it with drawImage */
export const track = (key, w, h, points, colours) => pressed(key, w, h, (c) => {
  for (const side of [-1, 1]) {
    const edge = points.map(([x, y, wide], i) => {
      const [ax, ay] = points[Math.max(0, i - 1)];
      const [bx, by] = points[Math.min(points.length - 1, i + 1)];
      const length = Math.hypot(bx - ax, by - ay) || 1;
      return [x - (side * wide * (by - ay)) / length / 2, y + (side * wide * (bx - ax)) / length / 2, wide];
    });
    edge.slice(1).forEach(([x, y, wide], i) => {
      c.lineCap = 'round';
      c.lineWidth = 0.42 * wide;
      c.beginPath();
      c.moveTo(edge[i][0], edge[i][1]);
      c.lineTo(x, y);
      c.stroke();
    });
  }
}, { floor: '#7d97d3', shade: '#3a58a8', lit: '#fff6e4', deep: 4, ...colours });

// ── the X-ray picture that the two doctors read ──
/** A lit film, origin in the middle of its upper edge, w × 1.3 w. Seen through: we may stand on either side of it */
export function xray(ctx, x, y, w, { glow = 1, turn = 1 } = {}) {
  const picture = art('xray', 300, 390, (c) => {
    form(c, (q) => q.roundRect(0, 0, 300, 390, 12), '#dbe7f6');
    form(c, (q) => q.roundRect(9, 9, 282, 372, 7), '#16223f', sh(0, 0, 0, 390, '#2c4270', 0.8));
    const dome = [[9, 60, 1], [70, 66], [150, 104], [212, 168], [222, 228], [176, 296], [96, 338], [9, 346, 1]];
    form(c, (q) => blob(q, dome), SCAN[4], sh(222, 200, 60, 200, SCAN[5], 1), sh(9, 200, 190, 200, SCAN[6], 0.95), orb(80, 210, 120, '#ffffff', 0.7));
    c.save();
    c.beginPath();
    blob(c, dome);
    c.clip();
    const random = prng(77);
    for (let i = 0; i < 15; i++) { // strands that run together towards the front
      const from = [9, 80 + 17 * i];
      const to = [205 - 30 * random(), 205 + (i - 7) * 7];
      form(c, limb([from, [90 + 30 * random(), mix(from[1], to[1], 0.4) + 14 * (random() - 0.5)], to], [5, 4, 1.5], 20), i % 3 ? '#cfd8e6' : '#ffffff', null);
    }
    c.restore();
  });
  if (glow > 0) halo(ctx, x, y + 0.65 * w, 1.55 * w, '#bfe0ff', 0.62 * glow, { grain: 0.3 });
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(turn, 1);
  ctx.drawImage(picture, -w / 2, 0, w, 1.3 * w);
  ctx.restore();
}

// ── one pair of skis for two people ──
/** Where the second pair of boots stands, in body heights behind the first */
export const BEHIND = 0.86;
/** A place on the skis: s = body heights in front of the first binding. phi 0 = they run towards us, π/2 = to the right, tilt = how steeply we look down on them */
export const onSkis = (x, y, h, phi, tilt) => (s, across = 0) => {
  const near = 1 / (1 - 0.13 * s * Math.cos(phi));
  return [x + h * near * (s * Math.sin(phi) + across * Math.cos(phi)), y + h * near * tilt * (s * Math.cos(phi) - across * Math.sin(phi)), near];
};
/**
 * The overlong skis, (x, y) = where the front boots stand, h = body height in px. phi and tilt as above.
 * front, rear 0..1 = how far the clamp of that binding is closed, bindings: false leaves both out · wood = [base, lit, dark]
 */
export function skis(ctx, x, y, h, { phi = 0, tilt = 0.6, front = 1, rear = 1, bindings = true, wood = ['#b98352', '#ffe6bd', '#5b3a40'] } = {}) {
  const at = onSkis(x, y, h, phi, tilt);
  const [from, to] = [-1.62, 1.12];
  const flat = Math.abs(Math.sin(phi)); // 1 = we see their long side
  for (const side of [-1, 1]) {
    /** Both edges of a strip along the ski, `wide` = its share of the width */
    const strip = (first, last, wide) => {
      const line = Array.from({ length: 33 }, (_, i) => mix(first, last, i / 32)).map((s) => {
        const lift = (0.045 + 0.13 * flat) * clamp((s - to + 0.3) / 0.3) ** 2.2 + 0.03 * flat * clamp((from + 0.1 - s) / 0.1);
        const taper = Math.min(1, Math.sqrt(clamp((to - s) / 0.3)) * 1.02, 0.6 + 6 * (s - from));
        const [px, py, near] = at(s, side * 0.064);
        const half = 0.028 * taper * wide * h * near;
        const up = py - lift * h * near;
        return { left: [px - half * Math.cos(phi), up + half * tilt * Math.sin(phi)], right: [px + half * Math.cos(phi), up - half * tilt * Math.sin(phi)] };
      });
      return [...line.map(({ left }) => left), ...line.map(({ right }) => right).toReversed()];
    };
    const outline = strip(from, to, 1);
    form(ctx, outline.map(([px, py]) => [px, py + 0.017 * h]), wood[2]);
    const [tailX, tailY] = at(from);
    const [tipX, tipY] = at(to);
    form(ctx, outline, wood[0], sh(tipX, tipY, mix(tipX, tailX, 0.35), mix(tipY, tailY, 0.35), wood[1], 0.9), sh(tailX, tailY, mix(tailX, tipX, 0.4), mix(tailY, tipY, 0.4), wood[2], 0.6));
    form(ctx, strip(0.16, 0.86, 0.3), '#223a7c');
    if (bindings) {
      for (const [s, shut] of [[0, front], [-BEHIND, rear]]) binding(ctx, ...at(s, side * 0.066).slice(0, 2), h * at(s)[2], flat, shut);
    }
  }
}
/** Toe clamp and heel lever of a ski binding. shut 0 = it stands open and empty */
function binding(ctx, x, y, h, flat, shut) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const [metal, lit] = ['#1c2850', '#93a9de'];
    const wide = mix(44, 104, flat);
    form(c, [[-wide, -4], [wide, -4], [wide, -16], [-wide, -16]], metal, sh(0, -18, 0, -4, lit, 0.6));
    c.save();
    c.translate(wide - 8, -14);
    c.rotate(mix(-0.95, 0.04, shut) * flat);
    form(c, (q) => q.roundRect(-34, -26, 40, 26, 8), metal, sh(0, -28, 0, -6, lit, 0.8)); // the toe piece
    c.restore();
    c.save();
    c.translate(-wide + 6, -14);
    c.rotate(mix(0.2, 1.18, shut) * flat);
    form(c, (q) => q.roundRect(-9, -78, 17, 80, 8), metal, sh(-10, 0, 6, 0, lit, 0.8)); // the lever behind the heel: upright = open
    c.restore();
  });
}
/** Two people on the skis, coming towards us: Kristina Lång in front, a colleague behind her, the film between them. knees 0..1 = how deep they go, sun 0..1 = sunlight from the left */
export function tandem(ctx, x, y, h, { t, knees = 0, sun = 1, tilt = 0.6, film = 1 }) {
  const at = onSkis(x, y, h, 0, tilt);
  const light = { l: mix(0.35, 1, sun), r: mix(0.4, 0.08, sun), shade: mix(0.75, 0.55, sun) };
  skis(ctx, x, y, h, { tilt });
  const [bx, by, near] = at(-BEHIND);
  const poles = (px, py, size) => {
    for (const side of [-1, 1]) {
      const [hx, hy] = [px + side * 0.15 * size, py - (0.44 - 0.2 * knees) * size];
      form(ctx, limb([[hx, hy - 0.02 * size], [px + side * 0.27 * size, py - 0.22 * size], [px + side * 0.4 * size, py - 0.02 * size]], [0.007 * size, 0.006 * size, 0.005 * size], 16), '#26315f');
    }
  };
  poles(bx, by, h * near);
  personF(ctx, bx, by, h * near, { ...WHO.colleagueB, t: t + 0.4, sit: 0.12 + 0.34 * knees, nod: -0.55, ...light });
  personF(ctx, x, y, h, {
    ...WHO.lang, t, sit: 0.12 + 0.34 * knees, nod: -0.85, ...light, arms: 'carry', loadW: 300,
    load: (c, lx, ly, w) => xray(c, lx, ly - 26, w * film, { glow: mix(0.95, 0.4, sun) }),
  });
}

/** Breath in cold air, u 0..1 = its life. (x, y) = the mouth, size in px = how far it drifts, dir 1 = to the right */
export function breathCloud(ctx, x, y, size, u, dir = 1) {
  if (u <= 0 || u >= 1) return;
  const wide = size * mix(0.16, 0.8, u ** 0.6);
  const alpha = 0.5 * Math.min(1, u * 5) * (1 - u) ** 1.4;
  for (const [dx, dy, r] of [[0.1, 0, 0.42], [0.5, -0.16, 0.44], [0.92, -0.08, 0.3], [0.5, 0.16, 0.28]]) {
    halo(ctx, x + dir * (dx * wide + 0.75 * size * u), y + dy * wide - 0.22 * size * u, r * wide, '#dbe7ff', alpha, { grain: 0.9 });
  }
}

// ── a hundred women in winter coats ──
const WINTER = ['bob', 'bun', 'curl', 'bob', 'bun'];
/** Look and pose of woman i: always the same for the same number. Every third wears her hood, some look at their neighbour */
export const woman = (i) => memo(`woman ${i}`, () => {
  const { look } = crowd(i * 3 + 5);
  const arms = ['down', 'pocket', 'pocket', 'down', 'pocket'][(i * 7) % 5];
  const turn = clamp(1.25 * Math.sin(i * 2.4), -0.9, 0.9);
  return { look, hair: WINTER[(i * 3) % 5], hood: i % 3 === 1 ? 1 : 0, arms, turn, h: 1.62 + 0.13 * Math.sin(i * 5.1), t: i * 0.77 };
});
/** The same clothes in the blue shadow with the sun behind them: dark, with a warm edge */
export const inShade = (look) => memo(`in shade ${look.coat} ${look.skin} ${look.hair}`, () => {
  const dusk = (colour, share) => mixHex(colour, '#13205a', share);
  const cloth = ([base, , dark]) => [dusk(base, 0.46), '#ffdcae', dusk(dark, 0.5)];
  const [skin, skinLit, skinDark] = look.skin;
  return { ...look, coat: cloth(look.coat), legs: cloth(look.legs), skin: [dusk(skin, 0.3), skinLit, dusk(skinDark, 0.4)], hair: dusk(look.hair, 0.3) };
});
/** The one you know: she wears a pale woollen hat and mittens, so we find her in the crowd too */
export const FRIEND = 26;
const WOOL = ['#e9dfd2', '#fff6e2', '#8f88b8'];
/** Her hat, over the figure that personF drew with the same numbers */
export function friendWool(ctx, x, y, h, { t = 0 } = {}) {
  const [wool, lit, dark] = WOOL;
  scaled(ctx, x, y - (h / 1000) * 1.6 * -Math.sin(t * 1.85), h / 1000, (c) => {
    form(c, (q) => blob(q, [[-61, -936], [-60, -990], [-34, -1026], [2, -1034], [38, -1024], [62, -988], [62, -936], [2, -950]]), wool, sh(-64, -980, 10, -970, lit, 1), sh(66, -960, 0, -980, dark, 0.8));
    form(c, (q) => blob(q, [[-66, -930], [-64, -962], [2, -974], [66, -962], [68, -930], [2, -942]]), lit, sh(70, -950, -10, -950, dark, 0.7));
    form(c, (q) => q.arc(2, -1042, 25, 0, 7), wool, sh(-24, -1050, 12, -1040, lit, 1), sh(28, -1036, 2, -1042, dark, 0.7));
  });
}
/** Her right arm on its way from the pocket (up 0) to a wave high over her head (1), swing −1 … 1 = how far it is waved out. In units of her body, drawn over a figure with arms: 'none' */
export function friendArm(c, look, up, swing) {
  const [wool, lit, dark] = WOOL;
  const angle = mix(1.565, -1.24 + 0.16 * swing, up);
  const reach = mix(304, 306, up) + 10 * Math.sin(Math.PI * up);
  const out = clamp(up / 0.16); // the mitten comes out of the pocket
  const { wrist, angle: along } = armTo(c, look, [98, -768], [98 + reach * Math.cos(angle), -768 + reach * Math.sin(angle)], { bend: mix(-1, 1, up), rim: 1, lit: 0.02, shade: 1, hand: false, cuff: 34 });
  if (out <= 0) return;
  c.save();
  c.translate(...wrist);
  c.rotate(along + Math.PI / 2);
  c.scale(0.7 + 0.3 * out, out);
  form(c, (q) => blob(q, [[-30, 6], [-36, -42], [-16, -86], [14, -86], [36, -44], [30, 6]]), wool, sh(-36, -40, 14, -40, lit, 1), sh(38, -40, 2, -40, dark, 0.7));
  form(c, limb([[-24, -22], [-42, -40], [-48, -60]], [13, 12, 9], 14), wool, sh(-60, -40, -30, -40, lit, 1));
  form(c, (q) => blob(q, [[-34, 14], [-34, -6], [0, -10], [34, -6], [34, 14], [0, 18]]), lit, sh(36, 0, -8, 0, dark, 0.7));
  c.restore();
}
/** The same woman as a small sprite, 300 px high, in the sun (light 1) or in the blue shadow (0) */
const womanSprite = (i, light) => art(`woman ${i} ${light}`, 190, 330, (c) => {
  c.translate(0, 10);
  personF(c, 95, 312, 300, { ...woman(i), l: light ? 1 : 0.3, r: light ? 0.25 : 0.1, shade: light ? 0.5 : 0.8 });
  if (i === FRIEND) friendWool(c, 95, 312, 300, { t: woman(i).t });
  if (light) return;
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = 'rgba(24,42,104,.62)';
  c.fillRect(0, 0, 190, 320);
});
/** Long shadow of a small figure as a sprite: feet at (30, 40), it lies to the right */
const womanShadow = () => art('woman shadow', 420, 80, (c) => {
  form(c, limb([[26, 40], [140, 41], [250, 40], [300, 40], [352, 40]], [15, 30, 34, 15, 21], 40), '#4a66b4', null);
  c.globalCompositeOperation = 'destination-in';
  const fade = c.createLinearGradient(20, 0, 400, 0);
  fade.addColorStop(0, 'rgba(0,0,0,.95)');
  fade.addColorStop(1, 'rgba(0,0,0,.35)');
  c.fillStyle = fade;
  c.fillRect(0, 0, 420, 80);
});
/** Woman i, feet at (x, y), h px high. light 0..1 = how much of the sun is on her, squash = how much shorter she looks from above, shadow = [angle, length in px] of her shadow on the snow */
export function smallWoman(ctx, i, x, y, h, light, { squash = 1, shadow = null } = {}) {
  const k = h / 300;
  if (shadow && light > 0) {
    ctx.save();
    ctx.globalAlpha *= 0.85 * light;
    ctx.translate(x, y - 2 * k);
    ctx.rotate(shadow[0]);
    ctx.scale(shadow[1] / 330, 0.62 * k);
    ctx.drawImage(womanShadow(), -30, -40);
    ctx.restore();
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k * squash);
  if (light < 1) ctx.drawImage(womanSprite(i, 0), -95, -312);
  if (light > 0) {
    ctx.globalAlpha *= light;
    ctx.drawImage(womanSprite(i, 1), -95, -312);
  }
  ctx.restore();
}

// ── numbers in their own stuff, for the wall of all thirty in S.02: (ctx, x, y, h) with y = foot of the digits ──
export { numbers } from './s3_numbers.mjs';
