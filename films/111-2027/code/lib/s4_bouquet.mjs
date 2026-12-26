// 4.02 to 4.04 · The bouquet. Every blossom is a picture of its own, so that they can fall off one by one and leave the bare stems.
// The largest blossom in the middle opens and lets us see the real film, and later it closes again.
import { art, blob, circlePts, clamp, form, H, limb, mix, orb, prng, s2, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { through } from './passage.mjs';
import { clipped } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
// [shadow, colour, light] of the petals
const TONES = {
  cream: ['#d98f7c', '#ffe9cb', '#fffdf2'], coral: ['#a82f5a', '#ff7a66', '#ffc79c'], rose: ['#9c3f86', '#f79ab4', '#ffe0de'],
  lilac: ['#5a3f9e', '#ab8de8', '#e9dcff'], plum: ['#3f1450', '#8d2f74', '#e58ab0'], white: ['#9a8ccf', '#f3efff', '#ffffff'],
};

// ── blossoms, radius 100 ──
/** One petal that points to the right */
function petal(c, angle, from, long, wide, [dark, base, lit], notch = 0.07) {
  c.save();
  c.rotate(angle);
  const end = from + long;
  form(c, (q) => blob(q, [[from, 0], [from + long * 0.32, -wide * 0.44], [from + long * 0.78, -wide * 0.52], [end, -wide * 0.18], [end - long * notch, 0], [end, wide * 0.18], [from + long * 0.78, wide * 0.52], [from + long * 0.32, wide * 0.44]]), base,
    sh(from, 0, from + long * 0.72, 0, dark, 0.95), sh(end + 2, 0, end - long * 0.34, 0, lit, 0.95), sh(0, wide * 0.62, 0, wide * 0.05, dark, 0.5));
  c.restore();
}
const ringOf = (c, count, turn, draw) => { for (let i = 0; i < count; i++) draw(turn + (i / count) * TURN, i); };
const gloom = (c, radius, dark, a = 0.55) => form(c, (q) => q.arc(0, 0, radius, 0, TURN), null, orb(0, 0, radius, dark, a, 1.1));

const BLOSSOMS = {
  /** Many layers of round petals */
  peony(c, tones, random) {
    [[9, 34, 66, 62], [8, 22, 60, 54], [7, 14, 48, 46], [6, 7, 38, 36], [5, 2, 28, 28]].forEach(([count, from, long, wide], layer) => {
      if (layer) gloom(c, from + long + 14, tones[0], 0.5);
      ringOf(c, count, layer * 0.37 + random(), (angle) => petal(c, angle + 0.12 * (random() - 0.5), from, long * (0.94 + 0.12 * random()), wide * (0.92 + 0.2 * random()), tones, 0.05 + 0.08 * random()));
    });
    for (let i = 0; i < 7; i++) form(c, (q) => q.ellipse(8 * Math.cos(i * 2.4), 8 * Math.sin(i * 2.4), 11, 6, i * 2.4 + 1.2, 0, TURN), i % 2 ? tones[1] : tones[2], sh(0, 8, 0, -4, tones[0], 0.7));
  },
  /** Few broad petals, closely wrapped round each other */
  rose(c, tones, random) {
    [[6, 26, 74, 92], [5, 16, 62, 82], [5, 8, 50, 66], [4, 3, 39, 52], [3, 0, 28, 38]].forEach(([count, from, long, wide], layer) => {
      if (layer) gloom(c, from + long + 16, tones[0], 0.75);
      ringOf(c, count, layer * 0.62 + random(), (angle) => petal(c, angle, from, long * (0.96 + 0.08 * random()), wide, tones, 0.01));
    });
    form(c, (q) => blob(q, [[-9, -3], [0, -10], [10, -2], [3, 9], [-7, 7]]), tones[1], sh(10, 8, -4, -4, tones[0], 0.9));
  },
  /** Slender petals round a dark eye */
  daisy(c, tones, random) {
    ringOf(c, 13, random(), (angle, i) => petal(c, angle, 16, (i % 2 ? 78 : 84) * (0.95 + 0.08 * random()), 32, tones, 0.03));
    form(c, circlePts(0, 0, 27, 50), '#5b1f58', orb(-8, -9, 26, '#c4568a', 0.9), sh(16, 26, -4, 0, '#2a0c34', 0.8));
    for (let i = 0; i < 24; i++) form(c, circlePts(24 * Math.sqrt((i + 0.5) / 24) * Math.cos(i * 2.4), 24 * Math.sqrt((i + 0.5) / 24) * Math.sin(i * 2.4), 2.6, 12), i % 3 ? '#ffb978' : '#ffe6b0');
  },
  /** Five broad petals with a dark middle */
  anemone(c, tones, random) {
    ringOf(c, 6, random(), (angle) => petal(c, angle, 6, 92 * (0.95 + 0.08 * random()), 84, tones, 0.05));
    ringOf(c, 5, 0.5 + random(), (angle) => petal(c, angle, 4, 74 * (0.95 + 0.08 * random()), 68, tones, 0.05));
    form(c, circlePts(0, 0, 19, 40), '#2a1240', orb(-6, -7, 18, '#8a5ac0', 0.9));
    for (let i = 0; i < 20; i++) form(c, circlePts(31 * Math.cos(i * 0.314), 31 * Math.sin(i * 0.314), 3.4, 12), '#2a1240');
  },
};
const blossom = (kind, tone, seed) => art(`blossom ${kind} ${tone} ${seed}`, 460, 460, (c) => {
  c.translate(230, 230);
  c.scale(2, 2);
  BLOSSOMS[kind](c, TONES[tone], prng(4100 + seed * 17));
});

/** Where the blossoms are: x, y from the place where the stems are bound together (y upwards negative), r = radius */
const HEAD = { x: 0, y: -372, wide: 262, high: 216 };
const FLOWERS = (() => {
  const plan = [
    ['peony', 'cream', 0, 0, 118], ['anemone', 'coral', -0.56, -0.2, 88], ['rose', 'rose', 0.52, -0.34, 88], ['peony', 'coral', 0.6, 0.36, 88], ['daisy', 'white', -0.5, 0.48, 78],
    ['peony', 'lilac', -0.14, -0.74, 84], ['rose', 'plum', 0.12, 0.7, 74], ['daisy', 'rose', 0.94, 0.02, 68], ['rose', 'cream', -0.98, 0.12, 72], ['anemone', 'white', 0.42, -0.88, 70],
    ['rose', 'coral', -0.68, -0.72, 70], ['daisy', 'cream', 0.84, -0.6, 62], ['rose', 'lilac', -0.86, 0.66, 60], ['anemone', 'rose', 0.9, 0.62, 58], ['daisy', 'lilac', -1.12, -0.34, 54],
  ];
  return plan.map(([kind, tone, x, y, r], i) => ({ i, kind, tone, x: HEAD.x + x * HEAD.wide, y: HEAD.y + y * HEAD.high, r, turn: i * 1.7, squash: 1 - 0.3 * Math.min(1, Math.hypot(x, y)), lean: Math.atan2(y, x) }))
    .sort((one, other) => one.r - other.r);
})();
/** All blossoms, the smallest first. i = 0 is the large one in the middle. */
export const flowers = () => FLOWERS;
/** The middle of the large blossom that opens, in units of the bouquet */
export const HEART = { x: HEAD.x, y: HEAD.y, r: 118 };
/** Where the large blossom is on the screen when the bouquet stands at (x, y) */
export const inHeart = (x, y, size, turn = 0) => {
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  return { x: x + size * (HEART.x * c - HEART.y * s), y: y + size * (HEART.x * s + HEART.y * c), r: HEART.r * size };
};

const PAGE = { w: 1280, h: 1240, x: 640, y: 960 }; // leaves and sprigs are one picture each, (x, y) = where the stems are bound together
/** The foliage behind the blossoms */
const foliage = () => art('leaves of the bouquet', PAGE.w, PAGE.h, (c) => {
  c.translate(PAGE.x, PAGE.y);
  const random = prng(4120);
  const green = [['#0d3b46', '#1f6f6a', '#7fc7a4'], ['#16304f', '#2f5f7c', '#9fd0c8'], ['#123c3a', '#2f7a5a', '#b6dc9a']];
  for (let i = 0; i < 26; i++) {
    const angle = mix(-Math.PI * 1.08, Math.PI * 0.08, (i + 0.5 * random()) / 26);
    const long = 250 * (0.8 + 0.35 * random());
    const [x, y] = [HEAD.x + 0.62 * HEAD.wide * Math.cos(angle), HEAD.y + 0.6 * HEAD.high * Math.sin(angle)];
    const [dark, base, lit] = green[i % 3];
    c.save();
    c.translate(x, y);
    c.rotate(angle + 0.5 * (random() - 0.5));
    if (i % 3 === 1) { // round leaves in pairs along a twig
      form(c, limb([[0, 0], [long * 0.5, 6], [long * 0.86, 0]], [4, 3, 2], 16), dark);
      for (let n = 0; n < 4; n++) for (const side of [-1, 1]) form(c, (q) => q.ellipse(long * (0.3 + 0.16 * n), side * (23 - 3 * n), 24 - 3 * n, 19 - 2 * n, side * 0.5, 0, TURN), base, sh(0, side * 44, 0, side * 6, lit, 0.7), sh(long * 0.2, 0, long * 0.5, 0, dark, 0.5));
    } else {
      form(c, (q) => blob(q, [[0, 0, 1], [long * 0.4, -30], [long, -2, 1], [long * 0.45, 26]]), base, sh(0, 0, long * 0.5, 0, dark, 0.8), sh(0, -40, 0, 2, lit, 0.7));
      form(c, limb([[10, 0], [long * 0.5, -2], [long * 0.95, -2]], [2.4, 1.8, 0.8], 12), dark);
    }
    c.restore();
  }
}, 1.5);
/** Small white blossoms on thin twigs between the large ones */
const sprigs = () => art('sprigs of the bouquet', PAGE.w, PAGE.h, (c) => {
  c.translate(PAGE.x, PAGE.y);
  const random = prng(4121);
  for (let i = 0; i < 17; i++) {
    const angle = mix(-Math.PI * 1.02, 0.02 * Math.PI, (i + 0.3 + 0.4 * random()) / 17);
    const [x, y] = [HEAD.x + 1.2 * HEAD.wide * Math.cos(angle) * (0.92 + 0.16 * random()), HEAD.y + 1.24 * HEAD.high * Math.sin(angle) * (0.92 + 0.16 * random())];
    form(c, limb([[HEAD.x + (x - HEAD.x) * 0.3, HEAD.y + (y - HEAD.y) * 0.3], [mix(x, HEAD.x, 0.35) + 8, mix(y, HEAD.y, 0.35)], [x, y]], [2.4, 2, 1.4], 14), '#3f7f74');
    for (let n = 0; n < 8; n++) {
      const [dx, dy] = [30 * (random() - 0.5) * 1.5, 30 * (random() - 0.5) * 1.5];
      form(c, limb([[x, y], [x + dx, y + dy]], [1.2, 0.8], 6), '#3f7f74');
      form(c, circlePts(x + dx, y + dy, 5.5 + 3 * random(), 14), n % 3 ? '#fff6e6' : '#ffd6c8', sh(x + dx + 6, y + dy + 6, x + dx - 1, y + dy - 1, '#b78ac4', 0.7));
    }
  }
}, 1.5);

const PAPER = ['#9a7ab4', '#f6e4d2', '#fffaf0'];
/** Wrapping paper: the sheet behind the flowers, or the one that is folded over in front */
function paper(c, front) {
  const [dark, base, lit] = PAPER;
  if (!front) {
    form(c, (q) => blob(q, [[-20, 0, 1], [-286, -300, 1], [-338, -520, 1], [-190, -500], [-120, -612, 1], [20, -560], [150, -622, 1], [220, -520], [342, -500, 1], [290, -290, 1], [22, 0, 1]], { k: 0.32 }), base, sh(330, -300, -60, -420, dark, 0.85), sh(0, -80, 0, -420, dark, 0.7));
    return;
  }
  form(c, (q) => blob(q, [[30, 26, 1], [292, -300, 1], [214, -262], [150, -196, 1], [60, -168], [-60, -118, 1], [-26, 20, 1]], { k: 0.4 }), base, sh(280, -220, 40, -110, dark, 0.95), sh(-30, -120, 60, -60, lit, 0.7));
  form(c, (q) => blob(q, [[-30, 26, 1], [-292, -304, 1], [-206, -262], [-138, -188, 1], [-30, -146], [96, -96, 1], [28, 24, 1]], { k: 0.4 }), base, sh(150, -40, -80, -130, dark, 0.85), sh(-290, -260, -150, -190, lit, 0.95));
  for (const [x, y, tx, ty] of [[-20, 0, -196, -250], [-6, 0, -110, -170], [16, 4, 190, -236]]) form(c, limb([[x, y], [mix(x, tx, 0.5) + 6, mix(y, ty, 0.5)], [tx, ty]], [3, 2, 0.6], 14), '#b697bd');
}
/** Petrol ribbon, his colour */
function ribbon(c) {
  const [base, lit, dark] = ['#177a84', '#b4f0e6', '#08343e'];
  for (const side of [-1, 1]) form(c, (q) => blob(q, [[0, 2, 1], [side * 26, 54], [side * 40, 128, 1], [side * 62, 112, 1], [side * 42, 44], [side * 8, -4, 1]]), base, sh(side * 70, 100, side * 10, 40, side < 0 ? lit : dark, 0.8));
  form(c, (q) => q.roundRect(-37, -20, 74, 40, 14), base, sh(40, 0, -10, 0, dark, 0.8), sh(-40, 0, -14, 0, lit, 0.8));
  for (const side of [-1, 1]) form(c, (q) => blob(q, [[0, 0, 1], [side * 52, -44], [side * 92, -30], [side * 88, 20], [side * 46, 22]]), base, sh(side * 98, 10, side * 20, -4, side < 0 ? lit : dark, 0.85), sh(0, 30, 0, -10, dark, 0.5));
  form(c, circlePts(0, 0, 19, 30), base, sh(-20, -10, 2, 2, lit, 0.9), sh(16, 18, -2, 0, dark, 0.8));
}

const STEM = ['#1c5a4c', '#7fc79a', '#0a2c33'];
/** The stem of one blossom, from its head through the binding down to its end */
export function stemOf({ x, y, i }) {
  const foot = [((i % 5) - 2) * 21 - 0.12 * x, 212 + ((i * 37) % 60)];
  return [[x * 0.92, y + 20], [x * 0.42, y * 0.5], [x * 0.05 + ((i % 5) - 2) * 5, 0], foot];
}
/** What never changes is one picture each: the sheet behind the blossoms, the stems, the sheet in front with the ribbon */
const LAYER = { l: 370, t: 660, w: 740, h: 960 };
const layer = (name, draw) => art(`bouquet ${name}`, LAYER.w, LAYER.h, (c) => { c.translate(LAYER.l, LAYER.t); draw(c); }, 1.8);
const LAYERS = {
  behind: () => layer('paper behind', (c) => paper(c, false)),
  stems: () => layer('stems', (c) => { for (const flower of FLOWERS) { const line = stemOf(flower); form(c, limb(line, [5, 6, 6.5, 7], 22), STEM[0], sh(line[3][0] - 14, 0, line[3][0] + 6, 0, STEM[1], 0.65)); } }),
  front: () => layer('paper in front', (c) => { paper(c, true); ribbon(c); }),
};
const lay = (c, name) => c.drawImage(LAYERS[name](), -LAYER.l, -LAYER.t, LAYER.w, LAYER.h);
/** The bright end of a stem that has lost its blossom */
function cutEnd(c, flower) {
  const line = stemOf(flower);
  form(c, (q) => q.ellipse(line[0][0], line[0][1] - 1, 7.5, 4, Math.atan2(line[1][1] - line[0][1], line[1][0] - line[0][0]) - Math.PI / 2, 0, TURN), '#cfe8b0', sh(line[0][0] + 6, line[0][1], line[0][0] - 2, line[0][1], STEM[1], 0.8));
}

/** One blossom, in units of the bouquet. dx, dy, spin = where it has fallen to */
export function head(c, flower, t, { dx = 0, dy = 0, spin = 0, size = 1 } = {}) {
  const { x, y, r, kind, tone, i, turn, squash, lean } = flower;
  c.save();
  c.translate(x + dx + 1.6 * Math.sin(1.3 * t + i), y + dy + 1.2 * Math.sin(1.7 * t + 2 * i));
  form(c, circlePts(9, 13, r * 0.98 * size, 40), null, orb(9, 13, r * 0.98 * size, '#1a0f40', 0.5, 0.7));
  c.rotate(lean);
  c.scale(squash, 1);
  c.rotate(-lean + turn + spin + 0.02 * Math.sin(1.1 * t + 3 * i));
  c.drawImage(blossom(kind, tone, i), -r * 1.15 * size, -r * 1.15 * size, 2.3 * r * size, 2.3 * r * size);
  c.restore();
}
/**
 * The whole bouquet. (x, y) = where the stems are bound together, size = px per unit (the blossoms reach 600 units up and are 560 wide, the stems 250 down)
 * wrapped = in paper and with a ribbon · there(flower) = false once it has gone, the film then draws it falling with `head` · fallen = seconds since the foliage came loose, it drops to both sides
 */
export function bouquet(ctx, x, y, size, { t = 0, turn = 0, wrapped = true, there = () => true, fallen = 0 } = {}) {
  scaled(ctx, x, y, size, (c) => {
    const rustle = 0.012 * Math.sin(2.1 * t);
    const green = (picture, angle) => {
      if (fallen <= 0) {
        c.save();
        c.rotate(angle);
        c.drawImage(picture, -PAGE.x, -PAGE.y, PAGE.w, PAGE.h);
        c.restore();
      } else if (fallen < 1) for (const side of [-1, 1]) {
        c.save();
        c.translate(side * (300 * fallen + 260 * fallen * fallen), 2600 * fallen * fallen);
        c.rotate(angle + side * 1.5 * fallen);
        const half = PAGE.w / 2;
        c.drawImage(picture, side < 0 ? 0 : picture.width / 2, 0, picture.width / 2, picture.height, side < 0 ? -half : 0, -PAGE.y, half, PAGE.h);
        c.restore();
      }
    };
    green(foliage(), rustle);
    if (wrapped) lay(c, 'behind');
    green(sprigs(), -rustle);
    lay(c, 'stems');
    for (const flower of FLOWERS) if (there(flower)) head(c, flower, t); else cutEnd(c, flower);
    if (wrapped) lay(c, 'front');
  }, turn);
}

// ── the blossom that opens ──
/**
 * The real film inside the large blossom. place = { x, y, r } the blossom on the screen, near 0..1 = from the closed blossom to the whole screen
 * outside(ctx) = the picture with the bouquet, clip(ctx) = the film, shown 0..1 = the opening itself (at the very start it fades in)
 */
export function filmInTheBlossom(ctx, place, near, outside, clip, { shown = 1, face = [1080, 400] } = {}) {
  const least = 0.13 * place.r;
  const open = least * (1330 / least) ** near; // radius of the opening
  const move = s2(clamp(near * 1.15));
  const [x, y] = [mix(place.x, W / 2, move), mix(place.y, H / 2, move)];
  through(ctx, place, { x, y, r: place.r * Math.min(6, 1100 / place.r) ** near }, outside);
  if (shown <= 0) return;
  ctx.save();
  ctx.globalAlpha *= shown;
  const turn = 0.5 * near;
  const tones = TONES.cream;
  const visible = (angle, from, wide) => Math.abs(x + from * Math.cos(angle) - W / 2) < W / 2 + wide && Math.abs(y + from * Math.sin(angle) - H / 2) < H / 2 + wide;
  const outward = (count, shift, from, long, wide) => { // petals that point away from the film
    for (let i = 0; i < count; i++) {
      const angle = shift + ((i + 0.5) / count) * TURN;
      if (visible(angle, from * open, wide * open)) scaled(ctx, x, y, 1, (c) => petal(c, angle, from * open, long * open, wide * open, tones, 0.05));
    }
  };
  outward(9, -turn, 1.5, 1.15, 1.25);
  outward(10, turn * 0.6, 1.15, 0.92, 1);
  const full = clamp(open / 540);
  const size = 1 - 0.68 * (1 - full) ** 2;
  const [ax, ay] = [mix(face[0], W / 2, s2(full)), mix(face[1], H / 2, s2(full))];
  clipped(ctx, (c) => c.arc(x, y, open * 1.12, 0, TURN), (c) => {
    c.translate(x, y);
    c.scale(size, size);
    c.translate(-ax, -ay);
    clip(c);
  });
  const COUNT = 12;
  for (let i = 0; i < COUNT; i++) { // the innermost ones bend over the edge of the film, light at their tips
    const angle = turn + (i / COUNT) * TURN;
    if (!visible(angle, open, 0.5 * open)) continue;
    scaled(ctx, x, y, 1, (c) => {
      c.rotate(angle);
      c.translate(open * 1.42, 0);
      c.rotate(Math.PI);
      petal(c, 0.12 * Math.sin(i * 2.3), 0, open * (0.5 + 0.05 * Math.sin(i * 1.7)), open * 0.84, tones, 0.03);
    });
  }
  ctx.restore();
}
