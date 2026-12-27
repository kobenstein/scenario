// 5.15 · The same people, now in full: an egg race in white coats. All of them run as fast as they can, their bodies fly up and down, and every egg lies still.
// The camera runs beside them at the height of the eggs. So all eggs, near and far, lie exactly on the horizon: one straight line, and everything else is storm.
// The way into it: the light in the cabin goes out, only his cap stays bright. It is an egg. Then the lamps of a stadium spring on, one mast after the other.
import { art, blob, canvas, clamp, form, glide, H, halo, kf, lin, limb, memo, mix, mixHex, orb, P, prng, rgba, s2, sh, trace, W, words, xo } from '../../../../bausatz/index.mjs';
import { POSE } from '../../../../bausatz/hands.mjs';
import { dress, handShape, headF } from '../../../../bausatz/person-parts.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { lightOver } from './s2_light.mjs';
import { longArm } from './s5_arm.mjs';
import { CAP, legsPlan, legsPose, legsWorld } from './s5_legs.mjs';
import { bounce, ROUND, runningLegs, RUNNERS, stride } from './s5_run.mjs';
import { cruise, hump, once } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
const PERIOD = 0.54;
/** The height of all eggs on the screen = the horizon */
export const LINE = 632;
/** In a runner of 1000 an egg lies so high above the ground, so far in front of the hip, and is so tall */
const EGG = { up: 742, ahead: 318, tall: 128 };
const COAT = ['#d8d6f6', '#fff3de', '#7f7acb'];

/** dims = the light in the cabin goes, dark = only the cap is bright, swap = from here on it is the stadium, still without light, lamps = when the three masts spring on: the middle one, the right one, the left one */
export function eggsPlan(s) {
  const a = s.r('5.15');
  const w = (phrase) => s.T.G(phrase, 0, a - 0.1);
  const end = s.r('5.16');
  return { a, start: a - 0.42, dims: a - 0.2, dark: a + 0.08, swap: a + 0.14, lamps: [a + 0.2, a + 0.31, a + 0.41], lit: a + 0.66, nobody: w('nobody'), anymore: w('anymore'), careful: w('careful'), has: w('has'), slow: w('slow'), leaves: end - 0.62, end };
}

const shell = (x, y, size) => (q) => {
  const [w, h] = [0.385 * size, 0.5 * size];
  q.moveTo(x, y - h); q.bezierCurveTo(x + 0.66 * w, y - h, x + w, y - 0.18 * h, x + w, y + 0.2 * h); q.bezierCurveTo(x + w, y + 0.72 * h, x + 0.52 * w, y + h, x, y + h);
  q.bezierCurveTo(x - 0.52 * w, y + h, x - w, y + 0.72 * h, x - w, y + 0.2 * h); q.bezierCurveTo(x - w, y - 0.18 * h, x - 0.66 * w, y - h, x, y - h); q.closePath();
};
/** An egg, (x, y) = its middle, size = its height */
function egg(c, x, y, size, { glow = 0 } = {}) {
  if (glow > 0) halo(c, x, y, size * 1.5, '#ffe2ae', glow, { grain: 0.2 });
  const [w, h] = [0.385 * size, 0.5 * size];
  form(c, shell(x, y, size), '#f4e3c4',
    sh(x - 1.05 * w, y + 0.9 * h, x + 0.25 * w, y - 0.1 * h, '#b98f9c', 0.9), sh(x + 0.95 * w, y - 0.8 * h, x - 0.1 * w, y + 0.15 * h, '#fffdf4', 0.95), size > 60 && orb(x + 0.36 * w, y - 0.42 * h, 0.42 * w, '#ffffff', 0.9));
}
/** The wooden spoon, (x, y) = the middle of the egg in it. front: only the rim in front of the egg */
function spoon(c, x, y, hand, front) {
  const [rx, low] = [66, y + 0.36 * EGG.tall];
  if (front) {
    form(c, (q) => { q.moveTo(x - rx, low); q.quadraticCurveTo(x - 0.86 * rx, low + 34, x, low + 36); q.quadraticCurveTo(x + 0.86 * rx, low + 34, x + rx, low); q.quadraticCurveTo(x, low + 15, x - rx, low); q.closePath(); }, '#c98a4c', sh(x + rx, low, x, low + 20, '#ffdc9e', 0.9), sh(x - rx, low + 30, x, low + 6, '#6e3b34', 0.9));
    return;
  }
  form(c, limb([[hand[0] - 74, hand[1] + 9], [hand[0] + 40, hand[1] + 2], [x - rx + 4, low + 8]], [11, 9.5, 8], 20), '#c98a4c', sh(0, hand[1] - 12, 0, hand[1] + 6, '#ffdc9e', 0.7));
  form(c, (q) => q.ellipse(x, low, rx, 9, 0, 0, TURN), '#8a5236');
}

/** Everybody who runs, the farthest first: height in px, what they wear, hair, when their foot comes down · way = [[time, x of the hip], …] */
const FIELD = (p) => [
  { h: 392, kind: 2, hair: 'bob', skin: 'deep', off: 0.62, way: [[p.start, 2010], [p.careful, 1880], [p.end + 0.6, 1800]] },
  { h: 470, kind: 5, hair: 'short', skin: 'light', off: 0.2, way: [[p.start, 1420], [p.careful, 1318], [p.end + 0.6, 1290]] },
  { h: 620, kind: 6, hair: 'curl', skin: 'brown', off: 0.81, way: [[p.start, 1480], [p.nobody, 1530], [p.careful, 1580], [p.slow, 1660], [p.end - 0.3, 1890], [p.end + 0.5, 2300]] },
  { h: 880, kind: 0, hair: 'bun', skin: 'tan', off: 0.44, way: [[p.start, -560], [p.nobody, -420], [p.anymore, 30], [p.careful, 86], [p.end + 0.6, 120]] },
  { h: 1500, kind: 3, hair: 'short', skin: 'tan', off: 0, way: [[p.start, 690], [p.nobody + 0.4, 652], [p.slow, 640], [p.end + 0.6, 610]] },
];
/** So close the camera is when the egg of the nearest runner lies there in the dark: it is as wide as the cap was */
const NEAR = 1.36;
/** How close the camera is. It draws back from that egg and then hardly moves */
const zoomAt = (t, p) => Math.exp(kf(t, [[p.swap, Math.log(NEAR), s2], [p.nobody + 0.4, 0, s2], [p.end + 0.6, Math.log(1.03), s2]]));
/** The camera on the field. put(c) = from its places to the screen, on(x, y) = the same for one point. At first that egg is in the middle · turned = so many px it has turned away to the right */
function lensAt(t, p, turned = 0) {
  const zoom = zoomAt(t, p);
  const out = clamp((NEAR - zoom) / (NEAR - 1));
  const nearest = FIELD(p).at(-1);
  const middle = mix(glide(t, nearest.way) + (EGG.ahead * nearest.h) / 1000, W / 2, out);
  const [x, y] = [W / 2 - turned, mix(560, LINE, out)];
  return {
    zoom,
    put: (c) => { c.translate(x, y); c.scale(zoom, zoom); c.translate(-middle, -LINE); },
    on: (px, py) => [x + zoom * (px - middle), y + zoom * (py - LINE)],
  };
}

const lookOf = (skin, far) => once(`runner ${skin} ${far}`, () => {
  const look = dress(COAT, skin, { hair: { light: '#6b4528', tan: '#2a1c3a', brown: '#120f2c', deep: '#0c0a24' }[skin] });
  if (!far) return look;
  const dim = (colour) => mixHex(colour, '#1d1c5c', far);
  return { ...look, coat: look.coat.map(dim), skin: look.skin.map(dim), hair: dim(look.hair) };
});

/** One runner with spoon and egg. x = the hip on the screen, h = height in px. Units below: 1000 = the height, the ground is 0 */
function runner(ctx, x, h, t, { kind, hair, skin, off, far, near }) {
  const k = h / 1000;
  const phase = t / PERIOD + off;
  const much = near ? 34 : 26;
  const drop = bounce(phase, much);
  const look = lookOf(skin, far);
  const clothes = once(`clothes ${kind}`, () => ({ ...RUNNERS[kind], coat: 'long' }));
  const ground = LINE + EGG.up * k;
  const swing = Math.sin(TURN * (phase + 0.06));
  // the trunk leans into the wind and works against the legs
  const lean = 0.13 + 0.035 * Math.sin(TURN * (phase + 0.1));
  const [cos, sin] = [Math.cos(lean), Math.sin(lean)];
  const on = ([px, py]) => [px * cos - (py + 500) * sin, -500 + px * sin + (py + 500) * cos + drop];
  const units = (draw) => { ctx.save(); ctx.translate(x, ground); ctx.scale(k, k); draw(ctx); ctx.restore(); };
  units((c) => { // the arm on the far side pumps. Its elbow stays in front of the line of his back, or it would stand out behind him like a hump
    const chest = on([44, -752]);
    const a = -0.16 - 0.66 * swing + 0.1 * swing * swing;
    const elbow = [chest[0] + 150 * Math.sin(a), chest[1] + 150 * Math.cos(a)];
    const wrist = [elbow[0] + 128 * Math.sin(a + 1.75), elbow[1] + 128 * Math.cos(a + 1.75)];
    handShape(c, look, wrist[0] + 16 * Math.sin(a + 1.75), wrist[1] + 16 * Math.cos(a + 1.75), Math.PI / 2 - a - 1.75, 1, 1);
    form(c, limb([chest, elbow, wrist], [46, 40, 29], 40), look.coat[2]);
  });
  runningLegs(ctx, x, ground, h, phase, clothes, { far, top: -540, sway: 0.25 * Math.sin(t * 9 + off), under: 0 });
  units((c) => {
    const [tone, light, dark] = look.coat;
    const body = [[-84, -486, 1], [-94, -606], [-66, -716], [-22, -792], [34, -808], [88, -768], [104, -690], [90, -590], [86, -486, 1]].map(([px, py, hard]) => [...on([px, py]), hard]);
    const [chestAt, backAt] = [on([116, -770]), on([-104, -560])];
    form(c, (q) => blob(q, body), tone, sh(...chestAt, ...on([8, -680]), light, 0.9), sh(...backAt, ...on([14, -640]), dark, 0.95));
    form(c, limb([on([58, -800]), on([80, -700]), on([72, -520])], [2, 5, 3], 20), dark); // where the coat closes
    form(c, limb([on([-85, -508]), on([0, -499]), on([87, -508])], [11, 11, 11], 24), mixHex(tone, dark, 0.55), sh(...on([90, -520]), ...on([-10, -500]), light, 0.55)); // the belt of the coat
    if (h > 700) { // the badge flies behind on its ribbon
      const flies = Math.sin(t * 13 + off * 9);
      const [neck, end] = [on([30, -800]), [on([-150, -858])[0], on([-150, -858])[1] + 20 * flies]]; // above the egg of the runner behind him
      const middle = [(neck[0] + end[0]) / 2 + 6, (neck[1] + end[1]) / 2 - 26 - 12 * Math.sin(t * 13 + off * 9 + 1.2)];
      form(c, limb([on([72, -752]), neck, middle, end], [5, 5, 5, 4.5], 40), '#37bde0', sh(neck[0] + 20, neck[1] - 10, middle[0], middle[1] + 10, '#c8f6ff', 0.8));
      c.save();
      c.translate(...end);
      c.rotate(0.24 * flies - 0.1);
      form(c, (q) => q.roundRect(-58, -21, 62, 42, 6), '#eef0ff', sh(-58, 21, -10, -10, '#8f8ad6', 0.7));
      form(c, (q) => { q.rect(-50, -13, 18, 24); q.rect(-26, -10, 22, 5); q.rect(-26, 1, 16, 5); }, '#7468b4');
      c.restore();
    }
    c.save();
    c.translate(...on([48, -894]));
    c.rotate(0.1 + 0.6 * lean + 0.03 * Math.sin(TURN * 2 * phase));
    headF(c, look, hair, 1, 0.16, { l: 0.12, r: 0.95 });
    c.restore();
    // spoon, egg and the arm that evens out every step
    const at = [EGG.ahead, -EGG.up];
    const palm = [172, -EGG.up + 0.36 * EGG.tall + 1];
    spoon(c, ...at, palm, false);
    egg(c, at[0], at[1], EGG.tall, { glow: near ? 0.35 : 0.5 });
    spoon(c, ...at, palm, true);
    const shoulder = on([6, -736]);
    if (near) {
      longArm(c, look, shoulder, palm, { side: 'right', pose: POSE.knife, yaw: 184, pitch: 4, roll: 96 }, { bend: -1, upper: 158, fore: 140, size: 112, wide: [54, 46, 31], sun: [0.75, -0.65], shine: 0.95, rim: 0.2, shade: 0.8 });
      return;
    }
    const back = [palm[0] - 34, palm[1] + 4];
    const long = Math.hypot(back[0] - shoulder[0], back[1] - shoulder[1]);
    const bend = Math.sqrt(Math.max(0, 150 ** 2 - (long / 2) ** 2));
    const mid = [(shoulder[0] + back[0]) / 2 - (bend * (back[1] - shoulder[1])) / long, (shoulder[1] + back[1]) / 2 + (bend * (back[0] - shoulder[0])) / long];
    handShape(c, look, palm[0], palm[1] + 3, 0, 1, 1.05);
    form(c, limb([shoulder, mid, back], [52, 44, 30], 40), tone, sh(mid[0] - 70, mid[1] + 40, mid[0] + 20, mid[1] - 20, dark, 0.85), sh(back[0] + 20, back[1] - 40, mid[0] + 20, mid[1] - 10, light, 0.8));
  });
}

// ── the ground ──
const HAZE = '#5a3d8f';
/** The stand on the far side: a strip that repeats, a little longer than that, so that no seam shows between two of them */
const STAND = 2400;
const LAPS = 6;
const stand = () => art('stand of the egg race', STAND + LAPS, 330, (c) => {
  const random = prng(5150);
  const long = STAND + LAPS;
  form(c, (q) => q.rect(0, 70, long, 260), '#221f63', sh(0, 330, 0, 120, '#11103f', 0.9), sh(0, 60, 0, 170, '#5b49a4', 0.6));
  for (let row = 0; row < 7; row++) {
    form(c, (q) => q.rect(0, 112 + row * 27, long, 3), '#3b3488');
    const people = Array.from({ length: 74 }, (_, i) => [((i + 0.5 * (row % 2) + 0.5 * random()) / 74) * STAND, random(), random()])
      .flatMap(([x, ...rest]) => [-STAND, 0, STAND].map((lap) => [x + lap, ...rest])).filter(([x]) => x > -12 && x < long + 12); // whoever sits on the seam is there at both ends
    for (const [tone, from, to] of [['#6a5cb8', 0, 0.42], ['#8f86d8', 0.42, 0.68], ['#3f8fb4', 0.68, 0.82], ['#c9c4f2', 0.82, 0.92]]) form(c, (q) => { for (const [x, pick, high] of people) if (pick >= from && pick < to) { const y = 108 + row * 27 - 7 * high; q.moveTo(x + 7, y - 9); q.arc(x, y - 9, 7, 0, TURN); q.roundRect(x - 10, y - 2, 20, 17, 7); } }, tone);
  }
  form(c, (q) => { q.rect(0, 40, long, 16); for (let x = 60; x < STAND; x += 300) q.rect(x, 50, 9, 74); }, '#3f3890', sh(0, 40, 0, 60, '#a79af0', 0.5));
}, 1);
const sky = () => art('sky of the egg race', W + 120, H + 120, (c) => {
  form(c, (q) => q.rect(0, 0, W + 120, H + 120), '#12143f', sh(0, 700, 0, 120, '#7a4a9c', 0.95), sh(0, 0, 0, 420, '#0a0d38', 0.8));
}, 0.6);
/** How high their lamps hang */
const LAMPS = LINE - 316;
/** Where mast number i stands behind the stand */
const mastAt = (i, moved) => ((((i * 760 - moved) % 3040) + 3040) % 3040) - 460;
/** Light masts behind the stand, low enough to leave the sky to the words. None of them stands beyond its end */
function masts(ctx, moved, ends) {
  for (let i = 0; i < 4; i++) {
    const [x, y] = [mastAt(i, moved), LAMPS];
    if (x > ends - 200) continue;
    form(ctx, (q) => q.rect(x - 7, y, 14, 220), '#2b2874');
    halo(ctx, x, y, 330, '#ffd9a0', 0.5, { grain: 0.35 });
    halo(ctx, x, y, 150, '#fff2d2', 0.85, { grain: 0.2 });
    form(ctx, (q) => { for (let row = 0; row < 3; row++) for (let n = 0; n < 5; n++) q.roundRect(x - 68 + n * 28, y - 36 + row * 26, 23, 21, 5); }, '#fff9e6');
  }
}
/** Distance from the horizon to the ground, for the size of a runner there */
const floor = (h) => LINE + (EGG.up * h) / 1000;
const EDGES = [330, 424, 536, 728, 1130, 2500]; // where the lines of the lanes run, as sizes of a runner there
const GRASS = LINE + 74;
/** Grass and lanes. more = so many px it reaches on to the right */
function track(ctx, run, more = 0) {
  const wide = W + 120 + more;
  form(ctx, (q) => q.rect(-60, GRASS, wide, 190), '#1c6f78', sh(0, GRASS, 0, GRASS + 120, '#0f3d66', 0.9), sh(0, GRASS + 190, 0, GRASS + 90, '#5fd0b4', 0.35));
  const first = floor(EDGES[0]);
  form(ctx, (q) => q.rect(-60, first, wide, H + 120 - first), '#2c4fc4', sh(0, first, 0, first + 260, '#7f6fe0', 0.75), sh(0, H + 60, 0, H - 250, '#152a86', 0.9));
  // marks across the lanes: they show how fast it goes. Every one runs towards the point below the camera
  const middle = W / 2;
  const marks = [];
  for (let i = -3; i <= 6; i++) {
    const X = i * 1500 - (run % 1500);
    const at = (h) => middle + (X * h) / 1000;
    const half = (h) => 0.05 * h;
    for (let lane = 0; lane < EDGES.length - 1; lane++) {
      const [far, near] = [mix(EDGES[lane], EDGES[lane + 1], 0.12), mix(EDGES[lane], EDGES[lane + 1], 0.4)];
      if (Math.max(at(near), at(far)) > -200 && Math.min(at(near), at(far)) < W + 200 + more) marks.push([[at(far) - half(far), floor(far)], [at(far) + half(far), floor(far)], [at(near) + half(near), floor(near)], [at(near) - half(near), floor(near)]]);
    }
  }
  form(ctx, (q) => { for (const points of marks) { q.moveTo(...points[0]); for (const point of points.slice(1)) q.lineTo(...point); q.closePath(); } }, rgba('#dfe3ff', 0.5));
  for (const h of EDGES) {
    const [y, thick] = [floor(h), 0.012 * h];
    form(ctx, (q) => q.rect(-60, y - thick / 2, wide, thick), rgba('#f0f1ff', 0.9));
  }
}
/** Where the stadium ends: a finish line from the foot of the stand towards us. x = the end of the stand, lean = so many px farther to the right it lies at the lower edge of the picture. Returns where it lies at a height on the screen */
const finish = (x, lean) => (y) => x + (lean * (y - GRASS)) / (H + 60 - GRASS);
/** The last wall of the stand with a pennant above it, and the finish line in its checks */
function lastWall(ctx, x, lean, t) {
  const at = finish(x, lean);
  const half = (y) => mix(9, 62, (y - GRASS) / (H + 60 - GRASS));
  const rows = Array.from({ length: 10 }, (_, i) => mix(GRASS, H + 60, (i / 9) ** 1.5));
  form(ctx, [[at(GRASS) - half(GRASS), GRASS], [at(GRASS) + half(GRASS), GRASS], [at(H + 60) + half(H + 60), H + 60], [at(H + 60) - half(H + 60), H + 60]], '#f0f1ff', sh(0, GRASS - 20, 0, GRASS + 190, '#8d86d6', 0.8));
  form(ctx, (q) => rows.slice(1).forEach((low, i) => { const [top, side] = [rows[i], i % 2 ? 1 : 0]; trace(q, [[at(top) - (1 - side) * half(top), top], [at(top) + side * half(top), top], [at(low) + side * half(low), low], [at(low) - (1 - side) * half(low), low]]); }), '#232a86');
  const roof = LINE - 240;
  const flies = (share) => 13 * share * Math.sin(t * 17 - 5 * share);
  form(ctx, (q) => q.rect(x - 50, roof - 176, 9, 180), '#8f8ad6', sh(x - 38, 0, x - 48, 0, '#ffc9b4', 0.8));
  form(ctx, (q) => { q.moveTo(x - 50, roof - 172); q.quadraticCurveTo(x - 118, roof - 176 + flies(0.5), x - 206, roof - 126 + flies(1)); q.quadraticCurveTo(x - 118, roof - 96 + flies(0.5), x - 50, roof - 92); q.closePath(); }, '#ffcf70', sh(x - 206, roof - 90, x - 110, roof - 140, '#c2643f', 0.85), sh(x - 40, roof - 180, x - 100, roof - 130, '#fff2c4', 0.8));
  form(ctx, (q) => q.rect(x - 122, roof, 122, GRASS + 4 - roof), '#2f2a7c', sh(x + 6, 0, x - 76, 0, '#e08fa6', 0.8), sh(x - 130, 0, x - 70, 0, '#151348', 0.9), sh(0, GRASS + 20, 0, GRASS - 150, '#14134a', 0.85));
  form(ctx, (q) => q.rect(x - 134, roof - 14, 142, 18), '#5a50b4', sh(0, roof - 16, 0, roof + 2, '#c5b8ff', 0.8));
  halo(ctx, x - 62, LINE - 60, 190, '#ffce8c', 0.42, { grain: 0.35 });
  form(ctx, (q) => q.roundRect(x - 74, LINE - 176, 24, 214, 5), '#ffe7bd', sh(0, LINE + 50, 0, LINE - 60, '#ff9d5e', 0.8));
}
const streaks = () => once('wind of the egg race', () => { const random = prng(5151); return Array.from({ length: 26 }, () => [random(), random(), random(), random()]); });
/** Thin lines of wind, never in front of a face or an egg */
function wind(ctx, t, p) {
  const a = 0.5 * smooth(p.nobody, p.anymore, t);
  if (a <= 0) return;
  form(ctx, (q) => {
    for (const [one, two, three, four] of streaks()) {
      const y = one < 0.5 ? mix(250, LINE - 190, two) : mix(LINE + 230, H - 40, two);
      const long = 160 + 320 * three;
      const x = W + 300 - ((((t * (1500 + 1500 * four) + 4200 * two) % 2900) + 2900) % 2900);
      q.roundRect(x, y, long, 2.5 + 3 * four, 2);
    }
  }, rgba('#cfd2ff', a));
}

/** The shadow of a runner on the track, thrown to the left and towards us by the masts: every point of him, `up` above the ground, falls beside him. In the air it lets go of his feet */
function castShadow(ctx, { x, h, off }, t) {
  const ground = floor(h);
  const phase = t / PERIOD + off;
  const drop = bounce(phase, 26);
  const [k, hip] = [h / 1000, -480 + drop];
  const falls = ([px, py]) => [x + (px + 0.62 * Math.min(0, py + 40)) * k, ground + (12 - 0.17 * Math.min(0, py + 40)) * k];
  const parts = [phase, phase + 0.5].map((own) => { const { knee, ankle } = stride(own, hip); return limb([[0, hip], knee, ankle, [ankle[0] + 60, ankle[1] + 18]], [70, 52, 38, 26], 22); });
  parts.push(limb([[0, hip + 170], [10, hip], [60, -770 + drop]], [150, 120, 84], 22), limb([[92, -880 + drop], [104, -930 + drop]], [66, 66], 12), limb([[20, -760 + drop], [170, -640 + drop], [330, -640 + drop]], [40, 34, 44], 16));
  form(ctx, (q) => { for (const part of parts) trace(q, part.map(falls)); }, rgba('#0c1458', 0.5));
}

/** How fast the stand glides by: its px for one unit of the runners' way */
const GLIDES = 0.16;
const ranBy = (t, p) => (ROUND / PERIOD) * (t - p.a);
/**
 * Everything of 5.15. The camera draws back from the egg of the nearest runner.
 * past = { turned, beyond } as soon as we turn away to the right, past the end of the stand: turned = px, beyond(ctx) = the place that lies there. The runners fall back, the nearest fastest
 */
function eggsWorld(ctx, t, s, past = null) {
  const p = eggsPlan(s);
  const run = ranBy(t, p);
  const turned = past?.turned ?? 0;
  const lens = lensAt(t, p, turned);
  const people = FIELD(p).map((one, i, all) => ({ ...one, x: glide(t, one.way) - 0.0009 * one.h * turned, far: [0.42, 0.32, 0.2, 0.08, 0][i], near: i === all.length - 1 }));
  const ends = 1936 - GLIDES * (run - ranBy(p.leaves, p)); // the end of the stand: its pennant comes into the picture first, then its wall, and what lies behind it only when we turn
  const [seen] = lens.on(ends, LINE);
  const lean = (0.9 * (seen - W / 2)) / lens.zoom;
  const over = (c) => {
    for (const x of past ? [-60, W + 60] : [-60]) c.drawImage(sky(), x, -60, W + 120, H + 120);
    masts(c, 0.05 * run, ends);
  };
  if (past) {
    past.beyond(ctx);
    if (seen < -560) return;
    lightOver(ctx, 'the sky of the stadium', (c) => { lens.put(c); over(c); }, (c) => { // its light reaches a little way beyond the wall
      const mask = c.createLinearGradient(seen - 40, 0, seen + 520, 0);
      for (const [at, a] of [[0, 1], [0.25, 0.8], [0.6, 0.25], [1, 0]]) mask.addColorStop(at, `rgba(0,0,0,${a})`);
      return mask;
    });
  }
  ctx.save();
  lens.put(ctx);
  if (!past) over(ctx);
  ctx.save();
  if (past) {
    const at = finish(ends, lean);
    ctx.beginPath();
    trace(ctx, [[-80, -80], [ends, -80], [ends, GRASS], [at(H + 60), H + 60], [-80, H + 60]]);
    ctx.clip();
  }
  const shift = (((GLIDES * run) % STAND) + STAND) % STAND;
  for (const x of [-shift, STAND - shift]) if (x < W + 60) ctx.drawImage(stand(), x, LINE - 246, STAND + LAPS, 330);
  form(ctx, (q) => q.rect(-60, LINE - 160, W + 120, 250), rgba(HAZE, 0.25));
  track(ctx, run, past ? 1000 : 0);
  wind(ctx, t, p);
  ctx.restore();
  if (ends < W + 240) lastWall(ctx, ends, lean, t);
  for (const one of people) {
    if (lens.on(one.x + 0.6 * one.h, 0)[0] < 0) continue;
    if (floor(one.h) < H + 20) castShadow(ctx, one, t);
    runner(ctx, one.x, one.h, t, one);
  }
  ctx.restore();
  ctx.save();
  ctx.translate(-1.15 * turned, 0);
  text(ctx, t, p);
  ctx.restore();
}
/** On the way out of it: `turned` px to the right, where beyond(ctx) lies */
export const leaveTheStadium = (ctx, t, s, turned, beyond) => eggsWorld(ctx, t, s, { turned, beyond });
function text(ctx, t, p) {
  const [size, y] = [142, 184];
  words(ctx, t, [{ w: 'CAREFUL', t: p.careful }], 496, y, { size });
  const u = xo(lin(p.has - 0.06, p.has + 0.3, t));
  if (u > 0) { // no font has this sign
    const [x, mid, wide] = [1064, y - 47, 104];
    for (const dy of [-19, 19]) form(ctx, (q) => q.roundRect(x - (wide / 2) * u, mid + dy - 7, wide * u, 14, 7), P.g1);
    const v = xo(lin(p.has + 0.16, p.has + 0.5, t));
    if (v > 0) form(ctx, limb([[x - 33 * v, mid + 58 * v], [x + 33 * v, mid - 58 * v]], [7, 7], 6), P.g1);
  }
  words(ctx, t, [{ w: 'SLOW', t: p.slow }], 1166, y, { size, color: P.g1 });
}
export const eggs = (ctx, t, s) => eggsWorld(ctx, t, s);

// ── 5.14 → 5.15: the light in the cabin goes out, and his cap is an egg ──
/** Makes night of the picture, except where lamps shine. pools = [x, y, radius, much, core] on the screen, core = up to this share of the radius all is bright · day 0..1 = light everywhere · deep 0..1 = how dark the night is: at 1 nothing can be made out any more */
function lampsOnly(ctx, { day, deep, pools }) {
  const [rim, small] = [40, 0.25];
  const [sheet, c] = memo('sheet for the lamps of the egg race', () => canvas((W + 2 * rim) * small, (H + 2 * rim) * small));
  const all = () => c.fillRect(-rim, -rim, W + 2 * rim, H + 2 * rim);
  c.reset();
  c.scale(small, small);
  c.translate(rim, rim);
  c.fillStyle = mixHex('#14164a', '#05061c', deep);
  all();
  c.globalCompositeOperation = 'lighter';
  for (const [x, y, radius, much, core = 0.5] of pools) {
    if (much <= 0 || radius < 2) continue;
    const light = c.createRadialGradient(x, y, 0, x, y, radius);
    for (const [share, a] of [[0, 1], [0.32, 0.62], [0.64, 0.2], [1, 0]]) light.addColorStop(mix(core, 1, share), rgba('#ffffff', a * much));
    c.fillStyle = light;
    all();
  }
  c.globalCompositeOperation = 'source-over';
  c.fillStyle = rgba('#ffffff', clamp(day));
  all();
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(sheet, -rim, -rim, W + 2 * rim, H + 2 * rim);
  ctx.restore();
}
/** The one egg in the dark, (x, y) = its middle, size = px per unit of the nearest runner. shell 0..1 = as round as the cap … an egg, held = how much of the rim of the spoon is before it */
function eggInTheDark(ctx, x, y, size, shell, held) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size * mix(0.8, 1, shell));
  ctx.globalAlpha *= shell;
  egg(ctx, 0, 0, EGG.tall, { glow: 0.35 * (1 - held) });
  ctx.globalAlpha *= held;
  spoon(ctx, 0, 0, [0, 0], true);
  ctx.restore();
}
export const capIsAnEgg = {
  k: 'fn', lead: 0.42, dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const own = timesOf(s, '5.15', '5.16');
    const p = eggsPlan(own);
    const size = (NEAR * FIELD(p).at(-1).h) / 1000;
    const deep = 1 - smooth(0.02, 0.12, Math.abs(t - p.swap)); // one place becomes the other while only the egg can be seen
    if (t < p.swap) { // closer to the cap, while the light goes. At last only it is bright
      const { zoom, x, ground } = legsPose(t, legsPlan(s));
      const cap = { x: W / 2 + (CAP.x - x) * zoom, y: ground + CAP.y * zoom, r: 1 };
      const near = cruise(lin(p.start, p.swap, t));
      const last = (0.385 * EGG.tall * size) / (CAP.r * zoom); // then the cap is as wide as the egg
      const closer = Math.exp(Math.log(last) * near);
      const [mx, my] = [mix(cap.x, W / 2, near), mix(cap.y, 560, near)];
      through(ctx, cap, { x: mx, y: my, r: closer }, (c) => legsWorld(c, t, s, { closer }));
      const light = [mx, my, mix(1500, 430, smooth(p.dims, p.swap, t)), 1 - smooth(p.dark - 0.04, p.swap, t), 0.06];
      lampsOnly(ctx, { day: 1 - smooth(p.dims, p.dark, t), deep, pools: [light] });
      const shell = smooth(p.dark - 0.1, p.dark, t);
      if (shell > 0) eggInTheDark(ctx, mx, my, (size * closer) / last, shell, 0);
      return undefined;
    }
    const lens = lensAt(t, p);
    const nearest = FIELD(p).at(-1);
    const [ex, ey] = lens.on(glide(t, nearest.way) + (EGG.ahead * nearest.h) / 1000, LINE);
    eggsWorld(ctx, t, own);
    const held = smooth(p.swap, p.swap + 0.16, t);
    const three = [2, 3, 1].map((i, turn) => { // the middle one first, then the right one, then the left one. The lamps themselves are there at once, their light on the field takes a moment
      const [x, y] = lens.on(mastAt(i, 0.05 * ranBy(t, p)), LAMPS);
      const since = t - p.lamps[turn];
      return { x, y, lamp: smooth(0, 0.08, since), field: smooth(0, 0.24, since), first: hump(since, 0, p.lit - p.lamps[2]) };
    });
    const pools = [[ex, ey, 430 * held, held], ...three.flatMap(({ x, y, lamp, field }) => [[x, y, 240, lamp, 0.35], [x, y + 560, 1250, 0.75 * field, 0.3]])];
    lampsOnly(ctx, { day: smooth(p.lamps[2], p.lit, t), deep, pools });
    for (const { x, y, first } of three) halo(ctx, x, y, 520, '#fff2d2', 0.5 * first, { grain: 0.25 });
    if (held < 1) eggInTheDark(ctx, ex, ey, (lens.zoom * nearest.h) / 1000, 1, held);
    return undefined;
  },
};
