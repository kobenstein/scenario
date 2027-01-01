// The cat and the dog. Standing, running and jumping they hang on one rig (spine, legs with joints, tail, head), sitting and sleeping they are drawn as one shape.
// Units: 1000 = height of the animal when it sits up straight, so every pose of one animal has the same size. Ground at y = 0, up = negative, facing right.
import { blob, clamp, form, limb, mix, mixHex, orb, P, s2, scaled, sh } from '../../../../bausatz/index.mjs';

export const CAT = { dark: '#0f1540', base: '#2d3678', lit: '#7f88c8', bib: '#e4e2f1', bibDark: '#8a8bbd', eye: P.g1 };
export const DOG = { dark: '#85749a', base: '#e6dccb', lit: '#fffaea', bibDark: '#8d7fa0', patch: '#8a5636', patchDark: '#4b2c28', eye: '#15163a' };
/** Body heights that the running dog travels in one gallop: ph = distance / (h · DOG_STRIDE) */
export const DOG_STRIDE = 1.9;

const TAU = Math.PI * 2;
const lerp = (a, b, u) => (typeof a === 'number' ? mix(a, b, u) : Array.isArray(a) ? a.map((value, i) => lerp(value, b[i], u)) : a && typeof a === 'object' ? Object.fromEntries(Object.keys(a).map((key) => [key, lerp(a[key], b[key], u)])) : a);
const smooth = (points) => (c) => blob(c, points);

/** Middle joint of a limb with the lengths a and b between two points. bend 1 or -1 = to which side it folds. */
function elbow([x0, y0], [x1, y1], a, b, bend) {
  const distance = clamp(Math.hypot(x1 - x0, y1 - y0), Math.abs(a - b) + 1, a + b - 1);
  const along = (a * a - b * b + distance * distance) / (2 * distance);
  const out = Math.sqrt(Math.max(0, a * a - along * along)) * bend;
  const length = Math.hypot(x1 - x0, y1 - y0) || 1;
  const [ux, uy] = [(x1 - x0) / length, (y1 - y0) / length];
  return [x0 + ux * along - uy * out, y0 + uy * along + ux * out];
}

/** One leg: thick at the body, a slim wrist, a paw. lift = angle of the paw, positive = toes down */
function leg(ctx, { hip, paw, a, b, bend, radii, foot, lift = 0 }, colour, steps = [], sole = [colour]) {
  const r = radii[2];
  const heel = [paw[0] - foot * 0.42 * Math.cos(lift) + r * 0.95 * Math.sin(lift), paw[1] - r * 0.95 * Math.cos(lift) - foot * 0.42 * Math.sin(lift)];
  const knee = elbow(hip, heel, a, b, bend);
  const half = (p, q, u) => [mix(p[0], q[0], u), mix(p[1], q[1], u)];
  form(ctx, (c) => blob(c, limb([hip, half(hip, knee, 0.5), knee, half(knee, heel, 0.55), heel], [radii[0], mix(radii[0], radii[1], 0.55), radii[1], r, r], 40), { k: 0.4 }), colour, ...steps);
  scaled(ctx, heel[0], heel[1], 1, (c) => form(c, smooth([[-r * 0.95, -r * 0.4], [0, -r * 0.95], [foot * 0.6, -r * 0.35], [foot * 0.84, r * 0.45], [foot * 0.76, r * 0.95, 1], [-r * 0.7, r * 0.95, 1]]), ...sole), lift);
}

// ── heads: origin in the middle of the skull ──
function catHead(ctx, look, { l, r, ear = 0, eyes = 1 }) {
  form(ctx, smooth([[36, -92, 1], [92 + 12 * ear, -208, 1], [128, -66, 1]]), look.dark, sh(140, 0, 84, 0, r || look.base, 0.7));
  const skull = smooth([[-134, 14], [-112, -78], [-26, -122], [66, -110], [118, -56], [152, -6], [148, 40], [104, 80], [14, 106], [-86, 92]]);
  form(ctx, skull, look.base, sh(0, -150, 0, -30, look.lit, 0.4), sh(-150, 100, -10, 20, look.dark), l && sh(-138, -20, -70, 0, l), r && sh(160, -40, 100, -20, r));
  form(ctx, smooth([[72, 26], [116, 2], [156, 4], [150, 48], [104, 82], [62, 66]]), look.bib, sh(80, 96, 116, 30, look.bibDark), r && sh(170, 0, 126, 10, r));
  scaled(ctx, -30, -84, 1, (c) => {
    form(c, smooth([[-54, 18, 1], [-28, -112, 1], [68, -10, 1]]), look.base, sh(-64, 0, -10, -10, l || look.lit), sh(70, 10, 20, -30, look.dark));
    form(c, smooth([[-26, 4, 1], [-18, -74, 1], [36, -8, 1]]), look.dark);
  }, 0.34 * ear - 0.05);
  if (eyes > 0) {
    form(ctx, (c) => c.ellipse(80, -24, 22, 16 * eyes, 0.12, 0, 7), look.eye);
    form(ctx, (c) => c.ellipse(86, -24, 7, 15 * eyes, 0.05, 0, 7), P.ink);
  } else form(ctx, (c) => { c.moveTo(52, -22); c.quadraticCurveTo(80, -4, 108, -24); c.quadraticCurveTo(80, 6, 52, -22); }, P.ink);
  form(ctx, (c) => c.ellipse(152, 2, 11, 8, 0.2, 0, 7), look.dark);
}

function dogHead(ctx, look, { l, r, ear = 0, eyes = 1, pant = 0 }) {
  if (pant) form(ctx, smooth([[120, 40], [236, 34], [244, 58 + 26 * pant], [170, 84 + 34 * pant], [100, 78]]), look.patchDark);
  const skull = smooth([[-128, 14], [-110, -84], [-22, -132], [76, -116], [126, -66], [208, -50], [254, -24], [254, 26], [210, 58], [112, 84], [8, 112], [-86, 90]]);
  form(ctx, skull, look.base, sh(0, -150, 0, -40, look.lit), sh(-20, 140, 20, 40, look.dark), l && sh(-138, 0, -70, 0, l), r && sh(266, 0, 190, 0, r));
  form(ctx, skull, null, (c) => form(c, smooth([[-150, -150], [30, -160], [118, -80], [100, -6], [20, 34], [-150, 70]]), look.patch, sh(-150, 70, -10, -10, look.patchDark), l && sh(-138, -40, -80, -30, l)));
  form(ctx, (c) => c.ellipse(246, -24, 28, 22, 0.15, 0, 7), look.eye, sh(270, -56, 246, -22, '#8d95d0'));
  if (eyes > 0) {
    form(ctx, (c) => c.ellipse(94, -48, 17, 17 * eyes, 0, 0, 7), look.eye);
    if (eyes > 0.5) form(ctx, (c) => c.arc(100, -54, 5, 0, 7), P.cream);
  } else form(ctx, (c) => { c.moveTo(70, -46); c.quadraticCurveTo(94, -30, 118, -48); c.quadraticCurveTo(94, -20, 70, -46); }, look.eye);
  scaled(ctx, -34, -96, 1, (c) => form(c, smooth([[-52, -8], [0, -36], [60, -6], [78, 66], [40, 126], [2, 96], [-26, 40]]), look.patch, sh(-70, 70, 30, 10, look.patchDark), sh(0, -44, 6, 0, mixHex(look.patch, l || look.lit, 0.4))), 1.5 * ear);
}

/** Draws an animal from its joints */
function rigged(ctx, pose, look, head, { l, r, ...face }) {
  const { spine, girth, legs, tail, skull, neck } = pose;
  for (const name of ['hindFar', 'foreFar']) if (legs[name]) leg(ctx, legs[name], look.dark);
  form(ctx, (c) => blob(c, limb(tail.line, tail.radii, 40), { k: 0.4 }), look.base, sh(0, Math.max(...tail.line.map((q) => q[1])) + 60, 0, Math.min(...tail.line.map((q) => q[1])), look.dark));
  const [xs, ys] = [0, 1].map((axis) => spine.map((q) => q[axis]));
  const [left, right] = [Math.min(...xs) - girth[0], Math.max(...xs) + girth.at(-1)];
  const [top, bottom] = [Math.min(...ys) - Math.max(...girth), Math.max(...ys) + Math.max(...girth)];
  form(ctx, (c) => blob(c, limb(neck.line, neck.radii, 30), { k: 0.4 }), look.base, sh(0, neck.line[0][1] + neck.radii[0], 0, neck.line[0][1] - 60, look.dark), sh(0, neck.line.at(-1)[1] - 80, 0, neck.line[0][1], look.lit, 1));
  form(ctx, (c) => blob(c, limb(spine, girth, 60), { k: 0.4 }), look.base, sh(0, bottom - 10, 0, mix(bottom, top, 0.46), look.dark), sh(0, top, 0, mix(top, bottom, 0.4), look.lit), l && sh(left, 0, left + 90, 0, l), r && sh(right, 0, right - 90, 0, r));
  pose.haunch?.(ctx, look, l);
  for (const name of ['hindNear', 'foreNear']) {
    const one = legs[name];
    if (one) leg(ctx, one, look.base, [sh(0, 60, 0, one.hip[1] * 0.45, look.dark), sh(one.hip[0] - one.radii[0] * 1.05, 0, one.hip[0] - one.radii[0] * 0.1, 0, l || look.lit)], [look.bib ?? look.base, sh(0, one.radii[2] * 1.3, 0, -one.radii[2] * 0.7, look.bibDark), r && sh(one.foot, 0, one.foot * 0.5, 0, r)]);
  }
  scaled(ctx, skull.x, skull.y, 1, (c) => head(c, look, { l, r, ...face }), skull.tilt);
}

// ── cat, sitting and asleep ──
function catSitting(c, look, { t, l, r, tail, turn, ...face }) {
  const breath = 5 * Math.sin(t * 1.9);
  const flick = 0.7 * Math.sin(t * 1.3) + 0.4 * Math.sin(t * 3.1);
  const hanging = tail === 'hang';
  const curve = hanging ? [[-226, -60], [-322, -34], [-352, 120], [-330, 260], [-270 + 46 * flick, 340]] : [[-226, -66], [-330, -50], [-300, -30], [-60, -34], [76 + 14 * flick, -54 - 18 * flick]];
  const drawTail = () => form(c, (q) => blob(q, limb(curve, hanging ? [44, 42, 38, 34, 26] : [42, 42, 40, 38, 27], 40), { k: 0.4 }), look.base, sh(0, hanging ? 380 : 14, 0, hanging ? -40 : -50, look.dark), l && sh(-400, 0, -300, 0, l));
  if (hanging) drawTail();
  const fore = (shift) => smooth([[86 + shift, -400], [206 + shift, -400], [206 + shift, -210], [190 + shift, -62], [236 + shift, -40], [252 + shift, 0, 1], [122 + shift, 0, 1], [124 + shift, -70], [104 + shift, -210]]);
  form(c, fore(52), look.dark, r && sh(330, 0, 262, 0, r));
  form(c, smooth([[44, -712], [-50 - breath * 0.3, -604], [-166 - breath, -468], [-252 - breath, -310], [-284, -150], [-262, -36], [-196, 0, 1], [80, 0, 1], [176, -190], [222 + breath * 0.5, -340], [230 + breath * 0.5, -470], [214, -590], [204, -700]]), look.base,
    sh(-60, 40, 60, -330, look.dark), sh(-140, -720, 10, -430, look.lit, 1), l && sh(-292, -150, -190, -120, l), r && sh(236, 0, 170, 0, r));
  form(c, smooth([[212, -690], [226, -560], [234, -430], [214, -300], [160, -262], [138, -380], [150, -540], [168, -680]]), look.bib, sh(120, 0, 200, 0, look.bibDark), r && sh(240, 0, 196, 0, r));
  form(c, fore(0), look.base, sh(100, 0, 160, 0, l || look.lit), sh(0, -20, 0, -230, look.dark));
  form(c, smooth([[122, -70], [190, -66], [236, -40], [252, 0, 1], [122, 0, 1]]), look.bib, sh(110, 10, 190, -50, look.bibDark));
  form(c, smooth([[-226, -50], [-226, -206], [-122, -300], [2, -262], [58, -140], [52, -50], [126, -44], [150, 0, 1], [-190, 0, 1]]), look.base, sh(-150, -330, -40, -160, look.lit), sh(80, 20, -40, -130, look.dark), l && sh(-238, -100, -160, -90, l));
  if (!hanging) drawTail();
  scaled(c, 134 + 8 * turn, -802, 1, (q) => catHead(q, look, { l, r, ...face }), 0.12 * turn);
}

function catAsleep(c, look, { t, l, r, ...face }) {
  const rise = 1 + 0.028 * Math.sin(t * 1.6);
  const up = (x, y, hard) => (hard ? [x, y, 1] : [x, y * rise]);
  form(c, smooth([up(-430, 0, 1), up(-462, -120), up(-392, -276), up(-206, -366), up(20, -358), up(226, -282), up(352, -168), up(398, -50), up(384, 0, 1)]), look.base,
    sh(0, 30, 0, -190, look.dark), sh(-60, -400 * rise, -20, -190, look.lit), l && sh(-470, 0, -350, 0, l), r && sh(400, -200, 290, -160, r));
  form(c, smooth([[-392, 0, 1], [-400, -130], [-300, -238 * rise], [-150, -230 * rise], [-52, -130], [-40, 0, 1]]), look.base, sh(-280, -260, -200, -110, l || look.lit), sh(-20, 10, -150, -110, look.dark));
  form(c, smooth([[150, 0, 1], [168, -62], [300, -70], [430, -48], [446, 0, 1]]), look.bib, sh(300, 10, 300, -60, look.bibDark));
  scaled(c, 262, -138, 0.98, (q) => catHead(q, look, { l, r, ...face, eyes: 0 }), 0.3);
  form(c, (q) => blob(q, limb([[-410, -70], [-330, -34], [-120, -36], [60, -42], [168, -62]], [44, 44, 42, 40, 30], 40), { k: 0.4 }), look.base, sh(0, 14, 0, -56, look.dark), sh(-460, -110, -330, -40, l || look.lit));
}

/** Curled up in a ring, seen obliquely from above */
function catAbove(c, look, { t, l, r, ear = 0 }) {
  const breath = 1 + 0.022 * Math.sin(t * 1.6);
  const ring = (angle, rx, ry) => [rx * Math.cos(angle), -262 + ry * Math.sin(angle)];
  const along = (from, to, rx, ry, count) => Array.from({ length: count }, (_, i) => ring(mix(from, to, i / (count - 1)), rx, ry));
  form(c, (q) => q.ellipse(0, -262, 420, 300, 0, 0, 7), look.dark);
  const body = (q) => blob(q, limb(along(0.55, -4.0, 236, 160, 9), [120, 176, 188, 190, 190, 186, 178, 160, 136].map((g) => g * breath), 80), { k: 0.4 });
  form(c, body, look.base, orb(-60, -470, 330, look.lit, 0.9), sh(60, 60, -20, -170, look.dark), l && sh(-440, -300, -290, -270, l), r && sh(440, -300, 290, -270, r));
  // spine line and thigh keep the ring readable
  form(c, smooth([[128, -36], [300, -76], [398, -200], [372, -318], [250, -330], [150, -230]]), look.base, sh(420, -330, 250, -210, r || look.lit), sh(120, 0, 220, -160, look.dark));
  // head on the paws, both ears up to us
  scaled(c, -86, -128, 1, (q) => {
    for (const [s, tilt] of [[-1, 0], [1, 0.32 * ear]]) scaled(q, s * 78, -74, 1, (z) => {
      form(z, smooth([[-46, 26, 1], [s * 34, -92, 1], [50, 26, 1]]), look.base, sh(0, -100, 0, -10, look.lit), sh(0, 40, 0, -20, look.dark));
      form(z, smooth([[-22, 18, 1], [s * 26, -56, 1], [28, 18, 1]]), look.dark);
    }, tilt);
    form(q, smooth([[-128, -8], [-92, -86], [0, -108], [92, -86], [128, -8], [96, 70], [36, 104], [-36, 104], [-96, 70]]), look.base, sh(0, -120, 0, -10, look.lit), sh(0, 120, 0, 10, look.dark));
    form(q, smooth([[-40, 34], [0, 6], [40, 34], [44, 78], [0, 102], [-44, 78]]), look.bib, sh(0, 110, 0, 40, look.bibDark));
    for (const s of [-1, 1]) form(q, (z) => { z.moveTo(s * 34, 4); z.quadraticCurveTo(s * 60, 24, s * 92, 0); z.quadraticCurveTo(s * 60, 34, s * 34, 4); }, P.ink);
    form(q, (z) => z.ellipse(0, 40, 11, 8, 0, 0, 7), look.dark);
  }, -0.16);
  form(c, (q) => blob(q, limb([[330, -110], [250, -26], [80, 14], [-90, 18], [-210, -18]], [52, 52, 48, 42, 30], 40), { k: 0.4 }), look.base, sh(0, 70, 0, -40, look.dark), sh(400, -160, 240, -40, r || look.lit));
}

// ── cat on the rig: a jump in five key poses ──
const cats = {
  crouch: { spine: [[-240, -190], [-110, -250], [60, -220], [180, -200]], girth: [128, 122, 116, 96], neck: { line: [[170, -220], [260, -290], [300, -340]], radii: [98, 90, 86] }, skull: { x: 330, y: -380, tilt: 0.05 }, tail: { line: [[-330, -170], [-470, -120], [-580, -130], [-690, -190]], radii: [40, 38, 34, 24] }, hind: { hip: [-210, -170], paw: [-150, 0], lift: 0 }, fore: { hip: [180, -170], paw: [250, 0], lift: 0 } },
  launch: { spine: [[-190, -330], [-60, -430], [100, -540], [200, -650]], girth: [122, 112, 110, 92], neck: { line: [[190, -660], [270, -760], [310, -810]], radii: [94, 88, 86] }, skull: { x: 340, y: -850, tilt: -0.3 }, tail: { line: [[-270, -270], [-380, -180], [-470, -140], [-580, -130]], radii: [40, 38, 34, 24] }, hind: { hip: [-190, -310], paw: [-350, 0], lift: 0.8 }, fore: { hip: [220, -600], paw: [420, -560], lift: 0.5 } },
  flight: { spine: [[-260, -540], [-90, -580], [110, -600], [240, -610]], girth: [116, 106, 108, 92], neck: { line: [[230, -620], [320, -680], [360, -710]], radii: [92, 88, 86] }, skull: { x: 400, y: -740, tilt: 0 }, tail: { line: [[-340, -560], [-460, -640], [-580, -690], [-710, -690]], radii: [40, 38, 34, 24] }, hind: { hip: [-280, -520], paw: [-640, -400], lift: 1.25 }, fore: { hip: [250, -570], paw: [560, -520], lift: 0.1 } },
  reach: { spine: [[-230, -640], [-90, -600], [90, -520], [190, -450]], girth: [118, 108, 108, 92], neck: { line: [[190, -470], [270, -490], [310, -500]], radii: [92, 88, 86] }, skull: { x: 350, y: -520, tilt: 0.25 }, tail: { line: [[-300, -700], [-400, -820], [-480, -900], [-590, -930]], radii: [40, 38, 34, 24] }, hind: { hip: [-250, -620], paw: [-250, -330], lift: 0.8 }, fore: { hip: [200, -410], paw: [330, -30], lift: 0.1 } },
};
function catLeap(u) {
  const keys = [cats.crouch, cats.launch, cats.flight, cats.reach, cats.crouch];
  const place = clamp(u) * (keys.length - 1);
  const i = Math.min(keys.length - 2, Math.floor(place));
  const pose = lerp(keys[i], keys[i + 1], s2(place - i));
  const hind = { a: 185, b: 200, bend: -1, radii: [112, 54, 34], foot: 112 };
  const fore = { a: 170, b: 180, bend: 1, radii: [74, 42, 34], foot: 92 };
  const beside = ({ hip, paw, lift }, by) => ({ hip: [hip[0] + by * 0.4, hip[1]], paw: [paw[0] + by, paw[1]], lift });
  return { ...pose, legs: { hindFar: { ...hind, ...beside(pose.hind, 56) }, foreFar: { ...fore, ...beside(pose.fore, 60) }, hindNear: { ...hind, ...pose.hind }, foreNear: { ...fore, ...pose.fore } } };
}

/**
 * The cat. x, y = where it sits, h = its height sitting up (about .5 m).
 * pose: 'sit' | 'sleep' | 'above' (asleep, seen obliquely from above) | 'leap' with u = 0 crouch … .5 stretched in the air … 1 landed.
 * t = time (breath, tail, ear) · flip = facing left · l, r = colour of the light from the left, right · eyes 0..1 · ear 0..1 (twitches by itself) · turn −1..1 lowers or lifts the head · tail 'round' | 'hang' (over an edge)
 */
export function cat(ctx, x, y, h, { pose = 'sit', u = 0, t = 0, flip = false, look = CAT, l = null, r = null, ear = null, eyes = 1, tail = 'round', turn = 0 } = {}) {
  const twitch = ear ?? Math.max(0, Math.sin(t * 2.1) - 0.93) * 14;
  const light = { l: flip ? r : l, r: flip ? l : r };
  scaled(ctx, x, y, h / 1000, (c) => {
    if (pose === 'sit') catSitting(c, look, { t, ...light, tail, turn, ear: twitch, eyes });
    else if (pose === 'sleep') catAsleep(c, look, { t, ...light, ear: twitch });
    else if (pose === 'above') catAbove(c, look, { t, ...light, ear: twitch });
    else rigged(c, catLeap(u), look, catHead, { ...light, ear: 0.5, eyes });
  }, 0, flip);
}

// ── dog ──
const DOG_HIND = { a: 262, b: 272, bend: -1, radii: [116, 56, 34], foot: 100 };
const DOG_FORE = { a: 245, b: 235, bend: 1, radii: [88, 48, 36], foot: 96 };
const farther = (one, by) => ({ ...one, hip: [one.hip[0] + by, one.hip[1] + 10], radii: [one.radii[0] * 0.9, one.radii[1] * 0.92, one.radii[2] * 0.95] });

/** Gallop at phase ph (0..1): hind legs push, stretched flight, front legs catch, gathered flight. On the ground a paw moves exactly as fast as the floor. */
function gallop(ph) {
  const p = ph - Math.floor(ph);
  const flex = Math.cos(TAU * p); // 1 gathered, -1 stretched
  const pitch = -0.1 * Math.cos(TAU * (p - 0.22));
  const bounce = -34 * Math.cos(2 * TAU * p) - 6;
  const [cos, sin] = [Math.cos(pitch), Math.sin(pitch)];
  const body = ([x, y]) => [x * cos - (y + 570) * sin, -570 + x * sin + (y + 570) * cos + bounce];
  const step = (start, stay, middle, high) => {
    const q = p - start - Math.floor(p - start);
    const reach = (1000 * DOG_STRIDE * stay) / 2;
    if (q < stay) return { paw: [middle + reach - 1000 * DOG_STRIDE * q, 0], lift: 0.75 * s2(clamp((q / stay - 0.55) / 0.45)) };
    const u = (q - stay) / (1 - stay);
    const speed = -1000 * DOG_STRIDE * (1 - stay); // leaves and meets the floor at the speed of the floor
    const x = (2 * u ** 3 - 3 * u ** 2 + 1) * -reach + (u ** 3 - 2 * u ** 2 + u) * speed + (3 * u ** 2 - 2 * u ** 3) * reach + (u ** 3 - u ** 2) * speed;
    return { paw: [middle + x * 0.94, -high * Math.sin(Math.PI * u) ** 1.2 * (1 - 0.25 * u)], lift: mix(0.75, -0.25, s2(u)) + 0.7 * Math.sin(Math.PI * Math.min(1, u * 1.4)) * (u < 0.72 ? 1 : 0) };
  };
  const hip = body([-282 + 62 * flex, -540 + 26 * flex]);
  const shoulder = body([236 - 26 * flex, -520]);
  const legs = {
    hindFar: { ...farther({ ...DOG_HIND, hip }, 26), ...step(0.16, 0.25, -190, 200) },
    foreFar: { ...farther({ ...DOG_FORE, hip: shoulder }, 26), ...step(0.64, 0.25, 250, 230) },
    hindNear: { ...DOG_HIND, hip, ...step(0.08, 0.25, -210, 200) },
    foreNear: { ...DOG_FORE, hip: shoulder, ...step(0.55, 0.25, 230, 230) },
  };
  const chest = body([262 - 26 * flex, -590]);
  return {
    spine: [body([-292 + 62 * flex, -566 + 20 * flex]), body([-120 + 20 * flex, -588 - 46 * flex]), body([92, -566 - 14 * flex]), chest], girth: [114, 106, 138, 116],
    neck: { line: [chest, [chest[0] + 110, chest[1] - 80], [chest[0] + 176, chest[1] - 126]], radii: [112, 92, 88] },
    legs, tail: { line: [body([-372 + 62 * flex, -610]), body([-476 + 50 * flex, -690 + 20 * flex]), body([-590 + 30 * flex, -720 + 60 * flex])], radii: [34, 28, 17] },
    skull: { x: chest[0] + 216, y: chest[1] - 158, tilt: 0.06 + 0.5 * pitch }, ear: 0.45 + 0.28 * Math.sin(TAU * p + 0.6),
  };
}

const wagging = (t, wag) => 60 * wag * Math.sin(t * 17);
const dogs = {
  stand: (t, wag) => ({
    spine: [[-300, -560], [-120, -582], [90, -562], [250, -590]], girth: [114, 108, 138, 116],
    neck: { line: [[230, -600], [330, -720], [380, -790]], radii: [112, 92, 88] },
    legs: { hindFar: { ...farther({ ...DOG_HIND, hip: [-290, -520] }, 40), paw: [-256, 0] }, foreFar: { ...farther({ ...DOG_FORE, hip: [220, -500] }, 40), paw: [310, 0] }, hindNear: { ...DOG_HIND, hip: [-290, -520], paw: [-330, 0] }, foreNear: { ...DOG_FORE, hip: [220, -500], paw: [236, 0] } },
    tail: { line: [[-380, -600], [-450, -700], [-466 + wagging(t, wag), -830]], radii: [34, 28, 17] },
    skull: { x: 404, y: -846, tilt: 0 },
  }),
  skid: (t) => ({ // all four legs stiff against the slide, bottom low
    spine: [[-330, -330], [-150, -420], [70, -480], [230, -560]], girth: [118, 112, 138, 116],
    neck: { line: [[214, -580], [300, -700], [340, -770]], radii: [112, 92, 88] },
    legs: { hindFar: { ...farther({ ...DOG_HIND, hip: [-320, -310] }, 40), paw: [-60, 0], lift: -0.2 }, foreFar: { ...farther({ ...DOG_FORE, hip: [210, -470] }, 40), paw: [560, 0], lift: -0.35 }, hindNear: { ...DOG_HIND, hip: [-320, -310], paw: [-130, 0], lift: -0.2 }, foreNear: { ...DOG_FORE, hip: [210, -470], paw: [490, 0], lift: -0.35 } },
    tail: { line: [[-420, -380], [-510, -480], [-540 + 30 * Math.sin(t * 21), -620]], radii: [34, 28, 17] },
    skull: { x: 356, y: -826, tilt: 0.16 }, ear: -0.32,
  }),
  sit: (t, wag) => ({
    spine: [[-170, -170], [-140, -330], [-20, -480], [80, -600]], girth: [150, 150, 142, 116],
    neck: { line: [[70, -600], [120, -720], [140, -790]], radii: [112, 94, 88] },
    legs: { foreFar: { ...DOG_FORE, a: 215, b: 200, hip: [120, -430], paw: [218, 0], radii: [74, 44, 34] }, foreNear: { ...DOG_FORE, a: 215, b: 200, hip: [66, -430], paw: [156, 0], radii: [90, 48, 36] } },
    haunch: (c, look, l) => form(c, smooth([[-300, -110], [-290, -240], [-190, -318], [-60, -280], [10, -160], [16, -62], [96, -52], [126, 0, 1], [-250, 0, 1]]), look.base, sh(-220, -350, -110, -180, l || look.lit), sh(0, 30, 0, -120, look.dark)),
    tail: { line: [[-280, -60], [-390, -70 - 0.5 * Math.abs(wagging(t, wag))], [-470, -150 - 1.6 * wagging(t, wag)]], radii: [36, 30, 18] },
    skull: { x: 160, y: -850, tilt: 0 },
  }),
  up: (t, wag) => ({ // on its hind legs, front paws against something
    spine: [[-150, -520], [-70, -680], [40, -860], [110, -1010]], girth: [116, 108, 134, 114],
    neck: { line: [[100, -1020], [140, -1150], [150, -1210]], radii: [108, 92, 88] },
    legs: { hindFar: { ...farther({ ...DOG_HIND, hip: [-150, -480] }, 40), paw: [-60, 0] }, foreFar: { ...farther({ ...DOG_FORE, hip: [130, -900] }, 20), paw: [400, -960], lift: -0.7 }, hindNear: { ...DOG_HIND, hip: [-150, -480], paw: [-130, 0] }, foreNear: { ...DOG_FORE, hip: [110, -900], paw: [400, -860], lift: -0.7 } },
    tail: { line: [[-240, -460], [-350, -470], [-430, -540 + wagging(t, wag)]], radii: [34, 28, 17] },
    skull: { x: 170, y: -1270, tilt: -0.18 },
  }),
};

function dogAsleep(c, look, { t, l, r, ...face }) {
  const rise = 1 + 0.03 * Math.sin(t * 1.5);
  form(c, smooth([[-470, 0, 1], [-486, -110], [-420, -226 * rise], [-250, -292 * rise], [-30, -300 * rise], [170, -262 * rise], [286, -190], [320, -90], [300, 0, 1]]), look.base, sh(0, 20, 0, -170, look.dark), sh(0, -320, 0, -190, look.lit), l && sh(-490, 0, -380, 0, l));
  form(c, smooth([[-440, 0, 1], [-450, -120], [-350, -210 * rise], [-210, -190 * rise], [-130, -90], [-20, -58], [10, 0, 1]]), look.base, sh(-330, -230, -270, -90, l || look.lit), sh(0, 10, -160, -80, look.dark));
  form(c, smooth([[230, 0, 1], [250, -56], [420, -62], [560, -50], [580, 0, 1]]), look.base, sh(0, 10, 0, -50, look.dark));
  scaled(c, 352, -132, 1, (q) => dogHead(q, look, { l, r, ...face, eyes: 0 }), 0.16);
  form(c, (q) => blob(q, limb([[-460, -60], [-560, -28], [-640, -30]], [32, 26, 16], 24), { k: 0.4 }), look.base, sh(0, 10, 0, -50, look.dark));
}

/** Sitting, the chest turned to us, the head still to the right: both front legs side by side, a haunch on either side, the tail comes out behind the nearer one */
function dogBefore(c, look, { t, wag, l, r, tilt, ...face }) {
  const breath = 4 * Math.sin(t * 2.3);
  const swing = wagging(t, wag);
  form(c, (q) => blob(q, limb([[-150, -50], [-290, -62 - 0.5 * Math.abs(swing)], [-376, -140 - 1.6 * swing]], [38, 31, 18], 40), { k: 0.4 }), look.base, sh(0, 10, 0, -140, look.dark));
  const haunch = (x, y, wide, high) => smooth([[x - wide, y + 0.5 * high], [x - 0.98 * wide, y - 0.3 * high], [x - 0.4 * wide, y - high], [x + 0.45 * wide, y - 0.95 * high], [x + wide, y - 0.2 * high], [x + 0.9 * wide, y + 0.6 * high], [x + 0.4 * wide, 0, 1], [x - 0.7 * wide, 0, 1]]);
  form(c, haunch(176, -128, 112, 150), look.base, sh(0, 20, 30, -210, look.dark), r && sh(300, -120, 200, -130, r));
  // the trunk, narrow at the neck, wide where it sits
  form(c, smooth([[-22, -716], [-112, -610], [-158 - breath, -470], [-196 - breath, -300], [-206, -150], [-150, -44], [0, -30], [150, -44], [196, -160], [186 + breath, -310], [178 + breath, -470], [176, -600], [166, -716]]), look.base,
    sh(0, 40, 20, -330, look.dark), sh(-230, 0, -110, -30, look.dark, 0.5), r && sh(206, -420, 112, -400, r));
  form(c, haunch(-158, -126, 132, 172), look.base, sh(-150, 30, -140, -170, look.dark), sh(-180, -330, -150, -190, l || look.lit, 0.9));
  // the front legs in the middle, the nearer one a little lower and thicker
  const fore = (x, thick, low) => smooth([[x - 0.9 * thick, -400], [x - thick, -250], [x - 0.74 * thick, -96 + low], [x - 0.98 * thick, -34 + low], [x - 0.9 * thick, low, 1], [x + 1.16 * thick, low, 1], [x + 1.2 * thick, -36 + low], [x + 0.76 * thick, -100 + low], [x + 0.96 * thick, -250], [x + 0.9 * thick, -400]]);
  form(c, fore(106, 50, -8), look.dark, sh(170, 0, 84, 0, r || look.lit, 0.95), sh(0, 20, 0, -120, look.dark, 0.5));
  form(c, fore(-26, 58, 6), look.base, sh(0, 36, 0, -190, look.dark), sh(-100, 0, -44, 0, look.dark, 0.55), sh(46, 0, -16, 0, r || look.lit, 0.6));
  for (const [x, low, thick] of [[-26, 6, 58], [106, -8, 50]]) for (const side of [-0.28, 0.42]) form(c, (q) => q.roundRect(x + side * thick, low - 22, 5, 20, 2.5), look.dark); // toes
  for (const [x, y, wide] of [[-206, 4, 84], [206, -8, 66]]) form(c, smooth([[x - wide, y, 1], [x - 0.9 * wide, y - 36], [x, y - 50], [x + 0.9 * wide, y - 34], [x + wide, y, 1]]), look.bib ?? look.base, sh(0, y + 12, 0, y - 44, look.bibDark), r && sh(x + wide, 0, x + 0.3 * wide, 0, r));
  // the chest over the legs, then neck and head
  form(c, smooth([[-96, -560], [-120, -450], [-92, -350], [10, -296], [110, -346], [150, -450], [140, -560], [60, -640]]), look.base, sh(0, -280, 10, -390, look.dark, 0.6), sh(170, -470, 40, -450, r || look.lit, 0.9));
  form(c, (q) => blob(q, limb([[28, -590], [92, -716], [120, -790]], [132, 104, 88], 30), { k: 0.4 }), look.base, sh(-130, -640, 10, -690, look.dark, 0.5), r && sh(214, -700, 130, -690, r));
  scaled(c, 140, -850, 1, (q) => dogHead(q, look, { l, r, ...face }), tilt);
}

/**
 * The dog. x, y = ground under its middle, h = its height sitting up (about .55 m).
 * pose: 'run' with ph = distance / (h · DOG_STRIDE) | 'skid' | 'stand' | 'sit' | 'before' (sits with its chest to us, looks to the right) | 'up' (paws against something) | 'sleep'.
 * t = time (breath, tail) · wag 0..1 · tilt = head to one side in radians · pant 0..1 · eyes 0..1 · ear = angle of the ear · flip, look, l, r as for the cat
 */
export function dog(ctx, x, y, h, { pose = 'stand', ph = 0, t = 0, wag = 0, tilt = 0, pant = 0, eyes = 1, ear = null, flip = false, look = DOG, l = null, r = null } = {}) {
  const light = { l: flip ? r : l, r: flip ? l : r };
  scaled(ctx, x, y, h / 1000, (c) => {
    if (pose === 'sleep') { dogAsleep(c, look, { t, ...light }); return; }
    if (pose === 'before') { dogBefore(c, look, { t, wag, tilt, ...light, eyes, pant, ear: ear ?? 0 }); return; }
    const joints = pose === 'run' ? gallop(ph) : dogs[pose](t, wag);
    joints.skull.tilt += tilt;
    rigged(c, joints, look, dogHead, { ...light, eyes, pant, ear: ear ?? joints.ear ?? 0 });
  }, 0, flip);
}
