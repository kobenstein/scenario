// The giant: your own body as a night-blue colossus with the golden rewind key in its chest.
// The key is its only light. It grazes over the chest and falls on its own chin, arms, legs and hands. The night puts a thin blue edge around everything else.
import { blob, clamp, form, halo, limb, mix, mixHex, P, s2, scaled, spline } from '../../../../../bausatz/index.mjs';
import { body, fade, rim } from './grain.mjs';
import { bump, relief, ridge } from './relief.mjs';

const SKIN = '#0b1645'; // the body where no light falls
const DEEP = '#060a28'; // folds, gaps
const smooth = (points, options) => (ctx) => blob(ctx, points, options);
const open = (points) => smooth(points, { close: false });
const flip = (points, s) => (s > 0 ? points : points.map(([x, y, corner]) => [-x, y, corner]));
/** Points between two poses, given as [[bent, upright], …] */
const pose = (pairs, up) => pairs.map(([bent, upright]) => [mix(bent[0], upright[0], up), mix(bent[1], upright[1], up)]);
// Light on the body comes as gold dots on night blue, not as a brown haze
const GOLD = [[0, P.g4, 0], [0.17, P.g4, 0], [0.2, P.g4, 1], [0.34, P.g3, 1], [0.62, P.g2, 1], [1, P.g1, 1]];

// ── the key ──
/** Rounded triangle that points to the left */
function triangle(ctx, x, y, w, h, round) {
  const tip = [x - w / 2, y];
  const top = [x + w / 2, y - h / 2];
  const low = [x + w / 2, y + h / 2];
  ctx.moveTo(x + w / 2, y);
  ctx.arcTo(...low, ...tip, round);
  ctx.arcTo(...tip, ...top, round);
  ctx.arcTo(...top, ...low, round);
  ctx.closePath();
}
/**
 * rewindKey(ctx, x, y, w, options): the two golden triangles, w = width of both together, 0.66 w high.
 * lit 0 = dark and cold … 1 = burning, press 0..1 = pushed into what it sits in
 */
export function rewindKey(ctx, x, y, w, { lit = 1, press = 0, t = 0 } = {}) {
  const size = 1 - 0.05 * press;
  const glow = clamp(lit) * (0.95 + 0.05 * Math.sin(t * 2.3));
  const step = Math.round(glow * 16) / 16;
  const both = (c) => {
    for (const side of [-0.232, 0.268]) triangle(c, x + side * w * size, y, w * 0.535 * size, w * 0.66 * size, w * 0.07);
  };
  if (glow > 0) halo(ctx, x, y, w * 0.95, P.g3, 0.55 * glow, { grain: 0.35 });
  ctx.save(); // the hollow it sits in, with a lit lip
  ctx.lineJoin = 'round';
  ctx.beginPath();
  both(ctx);
  ctx.strokeStyle = mixHex('#25397c', P.g1, step);
  ctx.lineWidth = w * 0.034;
  ctx.stroke();
  ctx.strokeStyle = mixHex(DEEP, '#6b3f10', step);
  ctx.lineWidth = w * 0.022;
  ctx.stroke();
  ctx.restore();
  body(ctx, both, mixHex('#1a2760', P.g2, step), rim(both, mixHex('#30448e', P.g3, step), w * 0.045, 0.8), (c) => {
    for (const side of [-0.2, 0.3]) halo(c, x + side * w, y, w * 0.4, P.g0, 0.95 * glow, { grain: 0.25, op: 'source-over' });
  });
}

// ── upper body from the front, in units of the seated figure: ground at 0, crown of the upright body at −1000 ──
const KEY = [[0, -468], [0, -540]];
/** The chest as a landscape of heights around the key, for the bent and for the upright body */
const chest = (bent) => (x, v) => {
  const side = Math.abs(x);
  let level = 150 * bump(x, v, 0, 40, 470, 470);
  level += 26 * bump(side, v, 190, -10, 200, 170);
  level += 24 * ridge(side, v, [36, -212], [330, -184], 22, 16); // collar bone
  level -= 16 * bump(x, v, 0, -214, 44, 50);
  level -= 13 * bump(x, v, 0, 40, 26, 280);
  if (bent) { // the belly folds up
    level += 30 * ridge(x, v, [-250, 172], [264, 178], 52, -34);
    level += 25 * ridge(x, v, [-286, 262], [250, 254], 46, -40);
    level += 20 * ridge(x, v, [-216, 330], [268, 338], 40, -36);
    level += 16 * ridge(side, v, [96, 120], [300, 40], 40, -26);
  } else {
    level += 24 * ridge(side, v, [16, 164], [262, 330], 36, 34); // the arch of the ribs
    level += 40 * bump(x, v, 0, 330, 190, 170);
  }
  for (let i = 0; i < 3; i++) level += (15 - 3 * i) * ridge(side, v, [236 - 8 * i, 92 + 62 * i], [380, 20 + 62 * i], 22, 10);
  return level;
};
/** Light of the key on everything that faces us, around the key at (0, y) */
function keyLight(ctx, y, up, lit) {
  ctx.save();
  ctx.translate(0, y);
  for (const [bent, share] of [[true, 1 - up], [false, up]]) {
    relief(ctx, `giant chest ${bent}`, [-640, -340, 1280, 900], chest(bent), { x: 0, y: 0, z: 235, reach: 330 }, GOLD, { alpha: lit * share, grain: 0.42, tone: (value, x, v) => ((2 * value) / (1 + 0.5 * value)) * clamp(1.75 - Math.hypot(x, v) / 380) });
  }
  ctx.restore();
}

const TORSO = [ // right half from the neck down
  [[0, -778], [0, -815]], [[96, -772], [62, -828]], [[220, -728], [150, -790]], [[330, -655], [330, -748]], [[420, -530], [430, -650]], [[392, -380], [372, -470]], [[330, -230], [292, -270]], [[336, -90], [306, -110]], [[300, -4], [262, -4]],
];
const HIPS = [[[330, -230], [292, -270]], [[322, -110], [300, -130]], [[316, 0], [312, 0]], [[210, 110], [210, 110]], [[60, 150], [60, 150]]]; // instead of the last three when it stands
const SKULL = [[0, -93], [40, -82], [62, -44], [62, 6], [50, 50], [24, 82], [0, 88], [-24, 82], [-50, 50], [-62, 6], [-62, -44], [-40, -82]];
// Bones of the right arm: shoulder, elbow, wrist
const ARMS = {
  plant: [[[388, -560], [512, -330], [462, -122]], [[388, -676], [486, -384], [462, -122]]],
  hang: [[[380, -560], [494, -300], [470, -40]], [[388, -676], [492, -372], [486, -96]]],
};
const RAISED = [[388, -700], [566, -960], [520, -1262]];
const SHOULDER = [[[232, -716], [214, -770]], [[340, -652], [338, -748]]]; // the slope from the neck to the arm belongs to the body

/** Outline of the right arm around its bones: outside from the shoulder to the wrist, then back on the inside to the armpit and over the chest */
function armOutline(slope, bones, up) {
  const [shoulder, elbow, wrist] = bones;
  const line = spline([shoulder, elbow, wrist], 12);
  const at = (share, outer, inner) => {
    const i = Math.round(share * 12);
    const [ax, ay] = line[Math.max(0, i - 1)];
    const [bx, by] = line[Math.min(12, i + 1)];
    const size = Math.hypot(bx - ax, by - ay) || 1;
    const normal = [(by - ay) / size, -(bx - ax) / size]; // to the outside
    return [[line[i][0] - normal[0] * -outer, line[i][1] - normal[1] * -outer], [line[i][0] + normal[0] * -inner, line[i][1] + normal[1] * -inner]];
  };
  const cuts = [at(0.08, 64, 0), at(0.25, 74, 84), at(0.5, 56, 62), at(0.72, 62, 58), at(1, 44, 42)];
  return [...slope, cuts[0][0], cuts[1][0], cuts[2][0], cuts[3][0], cuts[4][0], cuts[4][1], cuts[3][1], cuts[2][1], cuts[1][1], [mix(318, 306, up), mix(-452, -560, up)], [mix(272, 250, up), mix(-580, -668, up)]];
}

// ── veins: from the key (0) to the ends of the body (1), right half ──
// Trunk of the body, as [bent, upright]
const VEINS = [
  [[[50, -400], [50, -470]], [[168, -368], [160, -420]], [[262, -300], [250, -330]], [[318, -196], [296, -220]], [[400, -132], [400, -136]], [[600, -150], [600, -150]], [[790, -96], [790, -96]]],
  [[[168, -368], [160, -420]], [[232, -404], [230, -462]], [[318, -420], [318, -500]]],
  [[[262, -300], [250, -330]], [[210, -250], [196, -262]], [[230, -190], [214, -200]]],
  [[[28, -390], [28, -460]], [[66, -306], [58, -350]], [[44, -214], [40, -250]], [[96, -120], [96, -124]], [[250, -84], [250, -84]], [[380, -40], [380, -40]]],
  [[[66, -306], [58, -350]], [[128, -262], [120, -300]], [[150, -190], [140, -214]]],
  [[[34, -560], [34, -640]], [[44, -610], [40, -732]], [[30, -650], [30, -812]], [[40, -690], [48, -884]], [[26, -730], [32, -950]]],
];
/** An arm, from the chest over shoulder and elbow to the fingers, with two branches */
function armVeins([shoulder, elbow, wrist], up, s) {
  const start = [s > 0 ? 232 : -203, mix(-469, -541, up)];
  const chestAt = [s * 276, mix(-512, -606, up)];
  const between = (a, b, share, off) => [mix(a[0], b[0], share) + s * off, mix(a[1], b[1], share)];
  const beyond = (share, off) => [wrist[0] + (wrist[0] - elbow[0]) * share + s * off, wrist[1] + (wrist[1] - elbow[1]) * share];
  return [
    [start, chestAt, between(shoulder, elbow, 0.12, -14), between(shoulder, elbow, 0.6, 14), between(elbow, wrist, 0.05, 4), between(elbow, wrist, 0.55, -14), wrist, beyond(0.42, 4)],
    [between(shoulder, elbow, 0.12, -14), between(shoulder, elbow, 0.5, -30), between(elbow, wrist, 0.05, -26), between(elbow, wrist, 0.6, 16)],
    [between(elbow, wrist, 0.55, -14), between(elbow, wrist, 0.85, -26), beyond(0.24, -30)],
  ];
}
const VEIN_STEPS = 48;
/** The golden veins: a thin net, and pulses that run through it. flow rising = out of the key, falling = back into it. over = the arms, they lie on top of everything */
function drawVeins(c, up, amount, flow, bones, over) {
  if (amount <= 0.01) return;
  const nets = over
    ? bones.flatMap((one, i) => armVeins(one, up, i ? 1 : -1))
    : VEINS.flatMap((pairs) => [-1, 1].map((s) => flip(pose(pairs, up), s)));
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const stroke = (line, from, to, width, colour, alpha) => {
    const first = Math.max(0, Math.round(from * VEIN_STEPS));
    const last = Math.min(VEIN_STEPS, Math.round(to * VEIN_STEPS));
    if (last <= first) return;
    c.save();
    c.globalAlpha *= alpha * amount;
    c.strokeStyle = colour;
    c.lineWidth = width;
    c.beginPath();
    for (let i = first; i <= last; i++) c.lineTo(...line[i]);
    c.stroke();
    c.restore();
  };
  nets.forEach((points, index) => {
    const line = spline(points, VEIN_STEPS);
    const main = points.length > 4;
    const wide = main ? 1 : 0.62;
    stroke(line, 0, 1, 3.4 * wide, P.g3, 0.75);
    stroke(line, 0, 0.55, 5.6 * wide, P.g3, 0.75);
    for (let k = 0; k < (main ? 2 : 1); k++) {
      const place = (((flow + k * 0.5 + Math.floor(index / 2) * 0.13) % 1) + 1) % 1;
      const at = (place * 1.3 - 0.15) * VEIN_STEPS;
      const first = Math.max(0, Math.round(at) - 7);
      const comet = line.slice(first, Math.max(first, Math.round(at) + 8));
      if (comet.length < 3) continue;
      const thick = (size) => comet.map((_, i) => size * wide * clamp(1 - Math.abs(first + i - at) / 7.6) ** 0.7 + 0.4);
      c.save();
      c.globalAlpha *= amount;
      form(c, limb(comet, thick(8.5), 24), P.g2);
      form(c, limb(comet, thick(4.6), 24), P.g0);
      c.restore();
    }
  });
  c.restore();
}

/** Chest, head and arms. legs(c) is drawn between the body and the arms. Returns nothing, everything in units of the seated figure. */
function upperBody(c, { t, up, lit, press, veins, flow, aura, arms, raise, legs, ground }) {
  const breath = Math.sin(t * 1.1) * 4;
  const m = (a, b) => mix(a, b, up);
  const rise = (points) => points.map(([px, py]) => [px, py - breath * clamp((-py - 150) / 500)]);
  const half = rise(pose(ground ? TORSO : [...TORSO.slice(0, 6), ...HIPS], up));
  const torso = [...half, ...flip(half.slice(1), -1).reverse()];
  const keyY = m(KEY[0][1], KEY[1][1]) - breath * 0.7;
  const [headY, headWide, headTall] = [m(-694, -906), m(1.16, 1), m(1.02, 1)];
  const skull = SKULL.map(([px, py]) => [px * headWide, py * headTall + headY - breath]);
  const outlines = [-1, 1].map((s) => {
    const lifted = s2(raise[s < 0 ? 0 : 1]);
    const [bent, upright] = ARMS[arms];
    const rest = pose(bent.map((point, i) => [point, upright[i]]), up);
    const shoulder = rest[0].map((value, k) => mix(value, RAISED[0][k], lifted));
    // the arm turns around the shoulder on its way up, so it does not shrink
    const turnTo = (from, to) => {
      const angle = mix(Math.atan2(from[1] - rest[0][1], from[0] - rest[0][0]), Math.atan2(to[1] - RAISED[0][1], to[0] - RAISED[0][0]), lifted);
      const size = mix(Math.hypot(from[0] - rest[0][0], from[1] - rest[0][1]), Math.hypot(to[0] - RAISED[0][0], to[1] - RAISED[0][1]), lifted);
      return [shoulder[0] + Math.cos(angle) * size, shoulder[1] + Math.sin(angle) * size];
    };
    const bones = [shoulder, turnTo(rest[1], RAISED[1]), turnTo(rest[2], RAISED[2])];
    return { s, lifted, bones: flip(bones, s), outline: flip(rise(armOutline(pose(SHOULDER, up), bones, up)), s) };
  });
  const light = (q) => keyLight(q, keyY, up, lit);

  // the glow of the night around the body
  if (aura > 0) {
    c.save();
    if (ground) {
      c.beginPath();
      c.rect(-3000, -3000, 6000, 3000);
      c.clip();
    }
    rim((q) => {
      for (const { outline } of outlines) blob(q, outline.slice(0, 7), { close: false });
      blob(q, skull);
      legs?.(q, true);
    }, P.ultra, 150, 0.8 * aura, { open: true, fall: 1 })(c);
    c.restore();
  }

  const crest = [half[1], half[2], half[3]];
  const flank = half.slice(1, 8);
  body(c, smooth(torso), SKIN, ...[-1, 1].flatMap((s) => [rim(open(flip(flank, s)), P.ultra, 110, 0.8 * aura, { open: true }), rim(open(flip(crest, s)), P.sky, 14, 0.8 * aura, { open: true })]), light);
  legs?.(c, false);
  if (veins > 0) drawVeins(c, up, veins, flow, outlines.map(({ bones }) => bones), false);
  rewindKey(c, 0, keyY, m(420, 440), { lit, press, t });

  if (up > 0.02) {
    const collar = m(-742, -788) - breath;
    const neck = smooth([[-50, headY + 30], [50, headY + 30], [54, headY + 96], [96, collar], [0, collar + 46], [-96, collar], [-54, headY + 96]]);
    body(c, neck, SKIN, rim(neck, P.ultra, 30, 0.8 * aura), light, fade(0, collar + 53, 0, headY + 74, P.g3, 0.85 * lit));
  }
  for (const s of [-1, 1]) {
    const ear = flip([[56, -20], [70, -30], [77, -6], [70, 22], [56, 26]], s).map(([px, py]) => [px * headWide, py * headTall + headY - breath - 14 * (1 - up)]);
    body(c, smooth(ear), SKIN, rim(smooth(ear), P.blue, 12, 0.9 * aura), rim(open(ear.slice(2)), P.g2, 9, 0.9 * lit, { open: true }));
  }
  body(c, smooth(skull), SKIN, rim(smooth(skull), P.blue, 40, 0.9 * aura), rim(open([...skull.slice(9), ...skull.slice(0, 4)]), P.sky, 13, 0.85 * aura, { open: true }),
    rim(open(skull.slice(3, 10)), P.g3, 26, 0.95 * lit, { open: true, fall: 1.8 }), rim(open(skull.slice(4, 9)), P.g1, 9, 0.8 * lit, { open: true }));

  for (const { s, outline, bones, lifted } of outlines) {
    const outside = open(outline.slice(0, 7));
    const inside = open(outline.slice(7, 12));
    const near = lit * (1 - 0.55 * lifted);
    const hand = () => bodyHand(c, bones, s, lifted, arms, lit, aura);
    if (lifted > 0.3) hand();
    body(c, smooth(outline), SKIN, rim(outside, P.ultra, 96, 0.9 * aura, { open: true }), rim(outside, P.sky, 15, 0.85 * aura, { open: true }), light,
      rim(open(outline.slice(9, 13)), DEEP, 40, 0.75 * (1 - lifted), { open: true }),
      rim(inside, P.g4, 74, 0.95 * near, { open: true }), rim(inside, P.g3, 34, 0.95 * near, { open: true }), rim(open(outline.slice(8, 11)), P.g1, 9, 0.8 * near, { open: true }));
    if (lifted <= 0.3) hand();
  }
  if (veins > 0) drawVeins(c, up, veins, flow, outlines.map(({ bones }) => bones), true);
}

// Fingers as [knuckle, middle, tip, radius] from the little finger to the thumb, wrist in the origin, fingers down the page, for the right hand
const FINGERS = {
  plant: [[[60, 62], [78, 88], [88, 116], 21], [[28, 58], [36, 96], [42, 130], 24], [[-8, 58], [-10, 98], [-12, 136], 25], [[-46, 62], [-58, 96], [-66, 130], 24], [[-66, 66], [-112, 86], [-150, 124], 22]],
  hang: [[[42, 84], [48, 128], [40, 168], 18], [[20, 96], [24, 146], [14, 192], 20], [[-6, 98], [-4, 150], [-14, 198], 21], [[-30, 90], [-30, 138], [-38, 180], 20], [[-44, 40], [-66, 84], [-66, 124], 19]],
  raised: [[[46, 94], [62, 138], [74, 176], 18], [[20, 106], [26, 158], [30, 204], 20], [[-8, 108], [-10, 164], [-12, 212], 21], [[-36, 100], [-48, 150], [-58, 192], 20], [[-44, 38], [-84, 70], [-112, 104], 21]],
};
const PALM = {
  plant: [[-42, -14], [0, -30], [44, -14], [74, 30], [80, 70], [28, 88], [-46, 88], [-82, 66], [-70, 26]],
  hang: [[-40, -14], [0, -26], [42, -14], [58, 40], [60, 92], [24, 116], [-24, 114], [-46, 92], [-56, 40]],
  raised: [[-40, -14], [0, -26], [42, -14], [58, 40], [64, 98], [26, 122], [-28, 120], [-54, 96], [-58, 40]],
};
/** The hand at the end of an arm: flat on the ground with the fingers towards us, hanging, or open in the air */
function bodyHand(c, [, elbow, wrist], s, lifted, arms, lit, aura) {
  const down = arms === 'plant' ? 'plant' : 'hang';
  const blendPoint = (a, b) => [mix(a[0], b[0], lifted), mix(a[1], b[1], lifted)];
  const direction = Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]) - Math.PI / 2; // 0 = straight down
  const turn = down === 'plant' ? direction * clamp(lifted * 2.4) : direction;
  const cos = Math.cos(turn);
  const sin = Math.sin(turn);
  const place = ([px, py]) => [wrist[0] + px * s * cos - py * sin, wrist[1] + py * cos + px * s * sin];
  const palm = PALM[down].map((point, i) => place(blendPoint(point, PALM.raised[i])));
  const glow = lit * (1 - 0.6 * lifted);
  body(c, smooth(palm), SKIN, rim(open(palm.slice(1, 5)), P.ultra, 30, 0.9 * aura, { open: true }), rim(open([palm[6], palm[7], palm[8], palm[0], palm[1]]), P.g4, 60, 0.95 * glow, { open: true }), rim(open([palm[7], palm[8], palm[0]]), P.g2, 26, 0.95 * glow, { open: true }));
  FINGERS[down].forEach(([knuckle, middle, tip, r], i) => {
    const goal = FINGERS.raised[i];
    const bones = [blendPoint(knuckle, goal[0]), blendPoint(middle, goal[1]), blendPoint(tip, goal[2])];
    const wide = mix(r, goal[3], lifted);
    const finger = limb(bones.map(place), [wide * 1.02, wide, wide * 0.84], 12);
    const [kx, ky] = bones[0];
    const thumb = i === 4;
    body(c, smooth(finger), mixHex(SKIN, DEEP, 0.5), rim(smooth(finger), P.ultra, 9, 0.9 * aura),
      fade(...place([kx - wide * 1.2, ky - wide]), ...place([kx + wide * (thumb ? 0.2 : 0.9), ky + wide * (thumb ? 2.2 : 1.5)]), P.g3, 0.95 * glow),
      fade(...place([kx - wide * 1.2, ky - wide]), ...place([kx - wide * 0.2, ky + wide * 0.5]), P.g1, 0.85 * glow),
      rim(smooth(finger), DEEP, 4, 0.9));
  });
}

/** Crossed legs: two dark hills, the shins closed in front */
function crossedLegs(lit, aura) {
  const thigh = [[-40, 8, 1], [-30, -70], [90, -112], [270, -150], [520, -190], [730, -174], [846, -104], [884, 8, 1]];
  const shin = [[-330, 14, 1], [-250, -44], [-60, -82], [160, -98], [420, -92], [640, -60], [760, 14, 1]];
  return (c, onlyOutline) => {
    if (onlyOutline) {
      for (const s of [-1, 1]) blob(c, flip(thigh.slice(3), s), { close: false });
      return;
    }
    for (const s of [-1, 1]) {
      const points = flip(thigh, s);
      body(c, smooth(points), mixHex(SKIN, DEEP, 0.35), rim(open(points.slice(3, 7)), P.ultra, 84, 0.95 * aura, { open: true }), rim(open(points.slice(4, 7)), P.sky, 12, 0.7 * aura, { open: true }),
        rim(open(points.slice(1, 5)), P.g4, 60, 0.95 * lit, { open: true }), rim(open(points.slice(1, 4)), P.g3, 26, 0.95 * lit, { open: true }));
    }
    for (const s of [1, -1]) {
      const points = flip(shin, s);
      body(c, smooth(points), mixHex(SKIN, DEEP, 0.6), rim(open(points.slice(1, 5)), P.g4, 50, 0.95 * lit, { open: true }), rim(open(points.slice(1, 4)), P.g2, 15, 0.9 * lit, { open: true }), rim(open(points.slice(4)), P.ultra, 40, 0.7 * aura, { open: true }));
    }
  };
}
/** Two legs like pillars, in units of the standing figure */
function pillars(lit, aura) {
  const leg = [[10, -520], [120, -560], [156, -500], [158, -400], [126, -276], [118, -238], [122, -170], [90, -64], [116, -24], [134, 4, 1], [30, 4, 1], [40, -30], [44, -70], [34, -160], [42, -240], [30, -330]];
  return (c, onlyOutline) => {
    for (const s of [-1, 1]) {
      const points = flip(leg, s);
      const outside = open(points.slice(1, 9));
      if (onlyOutline) {
        outside(c);
        continue;
      }
      body(c, smooth(points), SKIN, rim(outside, P.ultra, 46, 0.9 * aura, { open: true }), rim(outside, P.sky, 7, 0.8 * aura, { open: true }),
        rim(open(points.slice(11)), P.g4, 34, 0.85 * lit, { open: true }), rim(open(points.slice(12)), P.g3, 14, 0.85 * lit, { open: true }),
        rim(open([[s * 62, -258], [s * 84, -240], [s * 104, -256]]), P.g4, 12, 0.6 * lit, { open: true }),
        fade(0, 6, 0, -60, DEEP, 0.7));
    }
  };
}

/**
 * giantFront(ctx, x, y, h, options): the giant seen from the front, (x, y) = the ground between its hands or feet, h = px from the ground to the crown when upright.
 *
 * pose    'sit' (legs crossed, 1.8 h wide) | 'stand' (0.6 h wide)
 * up      0 bent and tired … 1 upright
 * key     0 dark … 1 burning. The light on the whole body follows it. press 0..1 = the key is pushed in
 * veins   0..1 = how clearly the golden veins show · flow = phase of their pulses: let it rise and gold runs out of the key, let it fall and it runs back
 * arms    'plant' (hands on the ground) | 'hang' · raise = [left, right] 0..1 on screen: that arm goes up, hand open
 * aura    0..1 = blue light of the night around the body
 */
export function giantFront(ctx, x, y, h, { t = 0, pose: stance = 'sit', up = 0, key = 1, press = 0, veins = 0, flow = 0, arms = stance === 'sit' ? 'plant' : 'hang', raise = [0, 0], aura = 1 } = {}) {
  const lit = clamp(key);
  const state = { t, up, lit, press, veins, flow, aura, arms, raise };
  scaled(ctx, x, y, h / 1000, (c) => {
    if (stance === 'sit') {
      upperBody(c, { ...state, legs: crossedLegs(lit, aura), ground: true });
      return;
    }
    const legs = pillars(lit, aura);
    if (aura > 0) rim((q) => legs(q, true), P.ultra, 80, 0.8 * aura, { open: true, fall: 1 })(c);
    legs(c, false);
    scaled(c, 0, -500, 0.5, (q) => upperBody(q, state));
  });
}
