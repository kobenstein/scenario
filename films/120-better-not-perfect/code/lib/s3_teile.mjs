// Film #120, station 3 (fifty years on): what this station draws itself.
//
// Meant to be used again by the end of the film:
//   kartenStapel(ctx, x, y, w, n, { text })            the pile of answers "4 SEC". x, y = middle of the pile's foot, w = width of a card. n may be 2.4: then the third card is still falling.
//                                                      The place where a further card would lie: kartenPlatz(w, i) = [dx, dy] from x, y
//   abendTreppe(ctx, t, { cam, nacht, marks })         the hall on a summer evening, seen across the stairs: door post on the left, the steps coming up to the right.
//                                                      cam = { x, y, z } as in layer(). STUFE(i) = { x, y }: front edge and tread of step i (0..7), 1920 × 1080
//   stufenPaar(ctx, t, { drop, look, page, lace })     you and the girl on those stairs, facing each other. drop 0..1 = she lets herself fall on the step, look −1..1 = where her head goes,
//                                                      page 0..1 = she holds the empty sheet out, lace 0..1 = you pull the old lace out of the pocket
//   maedchen(ctx, x, y, h, POSE3.sitzt, { t, … })      the girl from the side with free joints: x, y = her HIP (not her feet!), h = her standing height. Poses in POSE3, mixed with posen(a, b, u)
// Also here: otter, wal (sperm whale), trompete, blatt (a sheet), bank (park bench), efeu, milchstrasse, haus fronts, ways between pictures (hinein, heraus).
import {
  art, at, blob, canvas, circlePts, clamp, even, flatLook, form, H, halo, limb, lin, memo, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, pixels, plate, prng, q4, rgba, s2, scaled, sh, spline, type, W, withUnit, xo, zoomTo,
} from '../../../../bausatz/index.mjs';
import { COAT, HOLZ, pfosten, SCHUH, schuh, senkel, strich, WHO } from './f120_teile.mjs';

export const poly = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const ALL = poly(-60, -60, W + 120, H + 120);
/** A big graded ground, 100 px larger than the picture on every side, so that the camera may move. value(x, y) in picture px */
export const grund = (key, value, stops, { x = -100, y = -100, w = W + 200, h = H + 200, ...rest } = {}) => (ctx) =>
  ctx.drawImage(memo(`s3 grund ${key}`, () => plate(w, h, (px, py) => clamp(value(px + x, py + y)), stops, { grain: 0.24, ...rest })), x, y);
/** Something painted once, at density d, drawn in picture px */
export const einmal = (ctx, key, x, y, w, h, draw, d = 1) => ctx.drawImage(art(`s3 ${key}`, w, h, (c) => { c.translate(-x, -y); draw(c); }, d), x, y, w, h);
export const step16 = (u) => Math.round(clamp(u) * 16) / 16;

// ── the girl, from the side, with free joints ──
// Units: 1000 = her standing height. The origin is the hip. Angles in radians, 0 = upright, + = forwards (to the right).
// lean torso · head · arms [elbow, hand] and legs [knee, foot] relative to the hip, N = near, F = far · toe = turn of the foot
export const POSE3 = {
  steht: { lean: 0, head: 0, aN: [[-20, -120], [40, -20]], aF: [[30, -130], [80, -30]], lN: [[20, 200], [-6, 384]], lF: [[30, 200], [30, 384]], toeN: 0, toeF: 0 },
  sitzt: { lean: 0.04, head: 0, aN: [[30, -110], [150, -30]], aF: [[70, -110], [180, -40]], lN: [[220, -6], [226, 200]], lF: [[230, 0], [262, 196]], toeN: 0.2, toeF: 0.35 },
  plumps: { lean: -0.32, head: -0.35, aN: [[-170, -170], [-210, -60]], aF: [[120, -260], [220, -330]], lN: [[200, -70], [330, 70]], lF: [[210, -40], [360, 130]], toeN: -0.5, toeF: -0.3 },
  haengt: { lean: 1.95, head: 0.5, aN: [[190, 170], [170, 330]], aF: [[230, 150], [236, 320]], lN: [[-190, 50], [-370, 120]], lF: [[-200, 30], [-380, 60]], toeN: 1.4, toeF: 1.4 },
  zeigt: { lean: -0.08, head: -0.12, aN: [[150, -230], [310, -250]], aF: [[160, -240], [330, -270]], lN: [[20, 200], [-30, 384]], lF: [[34, 200], [60, 384]], toeN: 0, toeF: 0 },
  gruebelt: { lean: 0.34, head: 0.12, aN: [[190, -60], [170, -205]], aF: [[210, -60], [196, -190]], lN: [[215, -30], [200, 180]], lF: [[230, -20], [250, 176]], toeN: 0.1, toeF: 0.2 },
  ruecken: { lean: -1.5, head: -0.15, aN: [[-150, 60], [-60, 40]], aF: [[-300, -90], [-380, -40]], lN: [[180, -110], [260, 60]], lF: [[190, -150], [330, -20]], toeN: 0.2, toeF: -0.4 },
  bauch: { lean: 1.5, head: -0.75, aN: [[180, 60], [300, 190]], aF: [[200, 40], [330, -10]], lN: [[-190, 12], [-250, -170]], lF: [[-200, 14], [-330, -120]], toeN: -2.4, toeF: -2.2 },
};
export const posen = (a, b, u) => {
  const m = (x, y) => (Array.isArray(x) ? x.map((v, i) => m(v, y[i])) : mix(x, y, u));
  return Object.fromEntries(Object.keys(a).map((k) => [k, m(a[k], b[k])]));
};
/** The hand of a child: palm and a thumb, x, y = palm, rot = where the fingers point */
export function haendchen(c, x, y, rot, [skin, lit, dark], flat = false, size = 1) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  const l = flat ? [] : [sh(0, -34 * size, 0, 0, lit, 0.7), sh(0, 34 * size, 0, 8, dark, 0.6)];
  form(c, limb([[8 * size, -8 * size], [22 * size, -34 * size]], [11 * size, 8 * size], 8), skin, ...l);
  form(c, (q) => blob(q, [[-26 * size, -22 * size], [18 * size, -26 * size], [54 * size, -12 * size], [58 * size, 10 * size], [22 * size, 26 * size], [-26 * size, 22 * size]]), skin, ...l);
  c.restore();
}
/** The girl from the side. x, y = hip. opt: flip, rot, l, r (light behind and before her), shoes 1 = the near foot in a sock, flat colour = silhouette, held(c, [x, y]) = what her near hand holds */
export function maedchen(ctx, x, y, h, pose, { t = 0, flip = false, rot = 0, l = 1, r = 0.4, shoes = 1, flat = null, held = null, heldF = null, legs = true, top = 0 } = {}) {
  const look = flat ? flatLook(flat) : WHO.girl.look;
  const [coat, lit, dark] = look.coat;
  const [skin, skinLit, skinDark] = look.skin;
  const S = (...s) => (flat ? [] : s);
  scaled(ctx, x, y, h / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    if (rot) c.rotate(rot);
    const p = pose;
    const shoulder = [Math.sin(p.lean) * 205 + 8, -Math.cos(p.lean) * 205];
    const shift = ([a, b]) => [a, b];
    const leg = (far) => {
      const [knee, foot] = (far ? p.lF : p.lN).map(shift);
      const toe = far ? p.toeF : p.toeN;
      form(c, limb([[0, 0], knee, foot], [72, 56, 42]), far && !flat ? mixHex(coat, dark, 0.62) : coat, ...(far ? S() : S(sh(-20, -76, 10, 0, lit, 0.55 * l), sh(knee[0] + 70, knee[1], knee[0], knee[1], lit, 0.4 * r))));
      const sock = shoes === 1 && !far;
      c.save();
      c.translate(...foot);
      c.rotate(toe);
      form(c, (q) => blob(q, [[-42, 6], [-34, -26], [24, -20], [90, 18], [88, 46], [-38, 48]]), flat || (sock ? '#f4ead2' : '#b84a1c'), ...S(sh(-20, -30, 0, 20, sock ? '#ffffff' : lit, 0.6 * l), sh(0, 52, 0, 10, sock ? '#a99680' : dark, 0.7)));
      if (sock && !flat) form(c, poly(-44, -44, 78, 16), '#e07a3a');
      c.restore();
    };
    const arm = (far) => {
      const [elbow, hand] = far ? p.aF : p.aN;
      const from = [shoulder[0] + (far ? 14 : -6), shoulder[1] + 6];
      const turn = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
      const shirt = flat ? [flat, flat, flat] : far ? ['#b39c88', '#d9c8ae', '#7d6458'] : ['#efe3c8', '#fffaf0', '#a08a78'];
      haendchen(c, hand[0] + 26 * Math.cos(turn), hand[1] + 26 * Math.sin(turn), turn, far && !flat ? [skinDark, skin, '#2a1622'] : [skin, skinLit, skinDark], flat, 1.05);
      if ((far ? heldF : held)) (far ? heldF : held)(c, [hand[0] + 40 * Math.cos(turn), hand[1] + 40 * Math.sin(turn)], turn);
      form(c, limb([from, elbow, hand], [48, 40, 32]), shirt[0], ...S(sh(elbow[0] - 50, elbow[1] - 40, elbow[0], elbow[1], shirt[1], 0.7 * l), sh(elbow[0] + 40, elbow[1] + 60, elbow[0], elbow[1], shirt[2], 0.55)));
    };
    arm(true);
    if (legs) leg(true);
    if (legs) leg(false);
    c.save();
    c.rotate(p.lean);
    const breathe = 1.6 * Math.sin(t * 1.9);
    // torso, in the frame of kindS with the hip at 0
    form(c, (q) => blob(q, [[-86, -214], [0, -262 - breathe], [80, -214], [100, -92], [88, 26], [-6, 48], [-98, 26], [-108, -92]]), flat || '#efe3c8', ...S(sh(-112, 0, -30, 0, '#ffffff', 0.7 * l), sh(108, 0, 20, 0, '#a08a78', 0.5)));
    form(c, (q) => blob(q, [[-30, -172], [84, -162], [102, -72], [92, 40], [-6, 62], [-104, 30], [-108, -72]]), coat, ...S(sh(-114, 0, -20, 0, lit, 0.7 * l), sh(110, 0, 50, 0, lit, 0.6 * r), sh(0, 64, 0, -90, dark, 0.55)));
    form(c, limb([[-28, -166], [-14, -238]], [15, 15], 8), coat, ...S(sh(-46, 0, -20, 0, lit, 0.6 * l)));
    // head round the neck
    c.translate(12, -262);
    c.rotate(p.head);
    form(c, limb([[-4, 30], [2, -26]], [36, 34], 10), skinDark);
    c.translate(-16, 688);
    form(c, (q) => blob(q, [[-80, -850], [-40, -956], [46, -966], [104, -890], [116, -822], [98, -742], [36, -700], [-40, -740]]), skin, ...S(sh(120, 0, 60, 0, skinLit, 0.85 * r), orb(10, -730, 90, skinDark, 0.5)));
    form(c, circlePts(-8, -820, 22, 24), skinDark);
    form(c, (q) => blob(q, [[-104, -800], [-108, -920], [-30, -994], [70, -976], [106, -906], [30, -894], [-16, -860], [-40, -770]]), look.hair, ...S(orb(-50, -950, 70, mixHex(look.hair, lit, 0.5), 0.6 * l)));
    for (const [cx, cy, cr, k] of [[-94, -800, 48, 0], [-112, -872, 52, 1], [-78, -946, 52, 2], [-8, -990, 50, 3], [62, -972, 44, 4], [-58, -756, 40, 5], [-40, -870, 56, 6]]) {
      const bob = 5 * Math.sin(t * 2.3 + k * 1.3) + top * 14 * Math.sin(k * 2.1);
      form(c, circlePts(cx + bob * 0.5, cy + bob * 0.6 - top * 16, cr, 36), look.hair, ...S(orb(cx - 16, cy - 18, cr * 0.85, mixHex(look.hair, lit, 0.5), 0.55 * l), orb(cx + 20, cy - 12, cr * 0.7, mixHex(look.hair, lit, 0.4), 0.4 * r)));
    }
    c.restore();
    arm(false);
  });
}
/** Arms for kindF({ arms: 'none' }) with hands: units of the child, feet = origin. points = [elbow, hand] */
export function armF(ctx, x, y, h, side, [elbow, hand], { flat = null, l = 1, held = null, behind = false } = {}) {
  const [skin, skinLit, skinDark] = WHO.girl.look.skin;
  scaled(ctx, x, y, h / 1000, (c) => {
    const turn = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
    if (held && !behind) held(c, hand, turn);
    haendchen(c, hand[0] + 26 * Math.cos(turn), hand[1] + 26 * Math.sin(turn), turn, flat ? [flat, flat, flat] : [skin, skinLit, skinDark], flat, 1.1);
    form(c, limb([[side * 122, -632], elbow, hand], [48, 40, 32]), flat || '#efe3c8', ...(flat ? [] : [sh(Math.min(elbow[0], hand[0]) - 40, elbow[1] - 40, elbow[0], elbow[1], '#fffaf0', 0.7 * l), sh(elbow[0], elbow[1] + 62, elbow[0], elbow[1], '#a08a78', 0.6)]));
  });
}

// ── otters ──
const OTTER = ['#7a5238', '#f0bd84', '#2f1c26'];
/** Head of an otter looking right, origin in the middle of the skull, 100 units = its radius. front 1 = looks at us */
export function otterKopf(c, { front = 0, l = 1, r = 0.5, wet = 0 } = {}) {
  const [base, lit, dark] = OTTER;
  for (const side of front ? [-1, 1] : [-0.35]) form(c, circlePts(side * 78, -70, 26, 24), dark, orb(side * 78 - 6, -78, 24, lit, 0.5 * l));
  form(c, (q) => blob(q, front ? [[-108, 0], [-84, -82], [0, -108], [84, -82], [108, 0], [86, 74], [0, 96], [-86, 74]] : [[-104, 0], [-78, -80], [6, -102], [84, -66], [150, -4], [152, 44], [92, 82], [0, 94], [-86, 66]]), base,
    sh(-90, -120, 10, 10, lit, 0.75 * l), sh(150, -60, 60, 0, lit, 0.5 * r), sh(20, 110, 10, 20, dark, 0.7));
  const mx = front ? 0 : 92;
  form(c, (q) => blob(q, front ? [[-64, 30], [-40, -4], [0, -12], [40, -4], [64, 30], [36, 66], [0, 74], [-36, 66]] : [[28, 26], [70, -14], [130, -18], [156, 14], [148, 46], [96, 72], [44, 64]]), '#e8cfa8', sh(mx - 60, -20, mx + 20, 30, '#fff3da', 0.7 * l), sh(mx, 80, mx, 30, '#8d6a50', 0.6));
  form(c, (q) => blob(q, front ? [[-22, 0], [0, -10], [22, 0], [12, 18], [0, 24], [-12, 18]] : [[132, -18], [158, -12], [162, 8], [146, 16], [130, 4]]), '#1c1220', orb(front ? -8 : 144, -8, 12, '#ffffff', 0.7));
  for (const ex of front ? [-42, 42] : [58]) { form(c, circlePts(ex, -26, 12, 20), '#140c1a'); form(c, circlePts(ex - 4, -30, 4, 12), '#fff6e0'); }
  c.strokeStyle = rgba('#fff0d0', 0.65);
  c.lineWidth = 3.4;
  c.lineCap = 'round';
  for (const side of front ? [-1, 1] : [1]) for (const k of [0, 1, 2]) {
    c.beginPath();
    c.moveTo(mx + side * 34, 30 + k * 11);
    c.quadraticCurveTo(mx + side * 74, 22 + k * 18, mx + side * 104, 34 + k * 24);
    c.stroke();
  }
  if (wet) form(c, (q) => blob(q, [[-60, -86], [-20, -100], [0, -94], [-30, -78]]), rgba('#ffffff', 0.5 * wet));
}
/** Otter standing upright like a small person, side view to the right, feet at x, y, h = height. arms: 'reicht' passes on to the right, reach 0..1 · 'klemmbrett' holds a list · 'nimmt' */
export function otter(ctx, x, y, h, { t = 0, flip = false, reach = 0.5, lift = 0, held = null, front = 0, nod = 0, l = 1, r = 0.4, seed = 0, board = false } = {}) {
  const [base, lit, dark] = OTTER;
  scaled(ctx, x, y, h / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    const sway = 10 * Math.sin(t * 2.1 + seed);
    const tail = [[-40, -120], [-190, -60 + sway], [-330, -18], [-470, -60 + sway * 2]];
    form(c, limb(tail, [80, 62, 40, 14]), base, sh(-300, -140, -260, -20, lit, 0.5 * l), sh(0, 30, 0, -60, dark, 0.7));
    for (const [fx, col] of [[60, dark], [-20, mixHex(base, dark, 0.35)]]) form(c, (q) => blob(q, [[fx - 80, -34], [fx - 20, -90], [fx + 80, -44], [fx + 128, -8], [fx + 60, 0], [fx - 70, 0]]), col, sh(fx, -100, fx, -30, lit, 0.35 * l));
    const hand = [mix(170, 330, reach), mix(-430, -500, reach) - lift * 200];
    const arm = (dy, col, dx) => form(c, limb([[70, -560 + dy], [mix(180, 230, reach) + dx, -430 + dy * 0.4 - lift * 90], [hand[0] + dx, hand[1] + dy * 0.5]], [48, 40, 34]), col, sh(0, hand[1] - 90, 40, hand[1] + 10, lit, 0.6 * l));
    arm(-24, mixHex(base, dark, 0.5), 26);
    form(c, limb([[-10, -120], [-26 + sway * 0.3, -340], [26 + sway * 0.6, -600]], [150, 142, 104]), base, sh(-190, -300, -40, -280, lit, 0.7 * l), sh(170, -200, 60, -220, dark, 0.6));
    form(c, limb([[52, -150], [44 + sway * 0.3, -340], [70 + sway * 0.6, -560]], [66, 78, 48]), '#d9b78e', sh(0, -340, 60, -330, '#fff0d4', 0.5 * l), sh(130, -200, 60, -220, '#8d6a50', 0.6));
    c.save();
    c.translate(56 + sway, -760);
    c.rotate(nod);
    c.scale(1.36, 1.36);
    otterKopf(c, { front, l, r });
    c.restore();
    if (held) held(c, hand);
    if (board) {
      c.save();
      c.translate(hand[0] + 20, hand[1] - 60);
      c.rotate(-0.18);
      form(c, poly(-20, -130, 160, 210), '#8a5a34', sh(-30, 0, 60, 0, '#ffd9a0', 0.6));
      form(c, poly(-6, -110, 132, 176), P.paper, sh(-10, -120, 60, 0, '#ffffff', 0.6));
      for (let i = 0; i < 5; i += 1) form(c, poly(8, -90 + i * 30, 60 + (i * 37) % 44, 9), '#5b4a6a');
      c.restore();
    }
    arm(24, base, 0);
  });
}
/** Otter on its back in the water: x, y = middle of the belly at the water line, len = length. load(c, x, y) on the belly, in its units */
export function otterTreibt(ctx, x, y, len, { t = 0, load = null, l = 1, r = 0.5, rock = 1 } = {}) {
  const [base, lit, dark] = OTTER;
  scaled(ctx, x, y, len / 1000, (c) => {
    c.rotate(rock * 0.03 * Math.sin(t * 1.4));
    form(c, limb([[260, 60], [380, 30], [480, -20 + 14 * Math.sin(t * 1.8)]], [70, 44, 14]), base, sh(0, -40, 0, 40, lit, 0.5));
    for (const [fx, fy] of [[330, -70], [280, -90]]) form(c, (q) => blob(q, [[fx - 40, fy + 60], [fx - 24, fy - 30], [fx + 30, fy - 44], [fx + 42, fy + 10], [fx + 20, fy + 66]]), fx > 300 ? dark : base, sh(fx - 50, fy - 40, fx + 10, fy, lit, 0.6));
    form(c, limb([[-250, 30], [-40, 10], [270, 40]], [110, 128, 96]), base, sh(0, -130, 0, -20, lit, 0.75 * l), sh(0, 170, 0, 40, dark, 0.8));
    form(c, limb([[-210, -20], [-20, -46], [220, -10]], [58, 70, 46]), '#d9b78e', sh(0, -120, 0, -30, '#fff0d4', 0.7));
    if (load) load(c, -10, -100);
    for (const [ex, hx, col] of [[-90, -60, mixHex(base, dark, 0.4)], [70, 50, base]]) form(c, limb([[ex * 1.7 - 20, -30], [ex * 1.7, -130], [hx * 1.6, -176]], [40, 36, 32]), col, sh(-200, -200, -60, -120, lit, 0.6 * l));
    c.save();
    c.translate(-370, -56);
    c.rotate(-0.5);
    c.scale(-1.12, 1.12);
    otterKopf(c, { l: r, r: l, wet: 1 });
    c.restore();
  });
}

// ── the sperm whale ──
const WAL = { tief: ['#2a3f78', '#9fc4e8', '#0a1236'], nah: ['#3a4f86', '#b9d6ee', '#101a46'], fern: ['#1d3064', '#5f8cc4', '#0c1740'] };
/** Outline of a sperm whale, 1000 long, head to the left, origin in the middle. tail −1..1 = beat of the fluke, bend = the body bows */
export const walUmriss = (tail = 0, bend = 0) => {
  const lift = (px) => bend * ((px + 100) / 600) ** 2 * 90 + (px > 150 ? tail * 60 * ((px - 150) / 350) ** 2 : 0);
  const p = (px, py) => [px, py + lift(px)];
  return [p(-498, -20), p(-494, -96), p(-462, -146), p(-360, -168), p(-180, -166), p(-20, -152), p(110, -140), p(166, -150), p(206, -118), p(250, -104), p(280, -84), p(380, -50), p(452, -26),
    p(470, 8), p(380, 26), p(260, 66), p(120, 104), p(-40, 122), p(-190, 112), p(-250, 82), p(-360, 74), p(-470, 58)];
};
/**
 * wal(ctx, x, y, len, options): a sperm whale looking left (flip: right). mouth 0..1, fin = angle of the flipper (−1.6 = it holds the flipper before its mouth, to gossip), rot, tone 'tief' | 'nah' | 'fern',
 * l = light from above, scars: how many. flat = silhouette
 */
export function wal(ctx, x, y, len, { t = 0, flip = false, rot = 0, mouth = 0, fin = 0.5, tone = 'tief', l = 1, scars = 6, flat = null, seed = 1, bend = 0, eye = 1, lid = 0, beat = 1 } = {}) {
  const [base, lit, dark] = flat ? [flat, flat, flat] : WAL[tone];
  const S = (...s) => (flat ? [] : s);
  scaled(ctx, x, y, len / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    c.rotate(rot);
    const tail = 0.7 * beat * Math.sin(t * 0.9 + seed * 2);
    const drop = tail * 60 + bend * 90;
    // fluke, seen half from the side
    form(c, (q) => blob(q, [[430, -8 + drop * 0.9], [500, -40 + drop], [560, -120 + drop * 1.3], [600, -132 + drop * 1.4], [580, -50 + drop * 1.2], [560, -4 + drop * 1.1], [590, 50 + drop * 1.2], [612, 96 + drop * 1.4], [560, 86 + drop * 1.3], [500, 26 + drop]]), mixHex(base, dark, 0.25),
      ...S(sh(0, -150 + drop, 0, 0 + drop, lit, 0.55 * l)));
    // lower jaw
    c.save();
    c.translate(-214, 84);
    c.rotate(-mouth * 0.5);
    form(c, (q) => blob(q, [[20, -16], [-60, -14], [-210, -10], [-232, 4], [-210, 18], [-60, 34], [30, 34]]), mixHex(base, '#c9b8d8', flat ? 0 : 0.35), ...S(sh(0, -20, 0, 14, '#f4e8ea', 0.5 * mouth + 0.2), sh(0, 40, 0, 6, dark, 0.7)));
    if (!flat && mouth > 0.1) for (let i = 0; i < 9; i += 1) form(c, [[-204 + i * 20, -8], [-198 + i * 20, -24], [-192 + i * 20, -8]], '#f6ecd6');
    c.restore();
    if (!flat && mouth > 0.05) form(c, (q) => blob(q, [[-460, 60], [-250, 74], [-196, 92], [-250, 96 + mouth * 24], [-420, 70 + mouth * 60]]), rgba('#241a4a', 0.9));
    form(c, (q) => blob(q, walUmriss(tail, bend)), base,
      ...S(sh(0, -200, 0, -20, lit, 0.8 * l), sh(0, 150, 0, -10, dark, 0.9), sh(-520, 0, -420, 0, lit, 0.3 * l),
        (q) => { // folds behind the head
          q.strokeStyle = rgba(dark, 0.55);
          q.lineWidth = 5;
          for (let i = 0; i < 9; i += 1) { q.beginPath(); q.moveTo(-110 + i * 38, -40 + (i % 3) * 16); q.quadraticCurveTo(-80 + i * 38, 10, -96 + i * 40, 60 + (i % 2) * 14); q.stroke(); }
          const random = prng(seed * 31 + 7);
          q.strokeStyle = rgba('#e6f0ff', 0.5);
          q.lineCap = 'round';
          for (let i = 0; i < scars; i += 1) {
            const [sx, sy] = [-470 + random() * 330, -110 + random() * 130];
            const [dx, dy] = [40 + random() * 90, (random() - 0.5) * 80];
            q.lineWidth = 2.4 + random() * 3;
            q.beginPath(); q.moveTo(sx, sy); q.quadraticCurveTo(sx + dx * 0.5, sy + dy * 0.2 - 10, sx + dx, sy + dy); q.stroke();
            if (i % 2 === 0) { q.beginPath(); q.arc(sx + 20, sy + 16, 8 + random() * 7, 0, 7); q.stroke(); }
          }
        }));
    if (!flat && eye) {
      form(c, (q) => q.ellipse(-196, 44, 17, 13, 0.1, 0, 7), dark, orb(-198, 34, 20, lit, 0.4));
      form(c, circlePts(-198, 43, 8, 20), '#04061a');
      form(c, circlePts(-201, 40, 2.8, 12), '#eaf6ff');
      if (lid) form(c, (q) => blob(q, [[-216, 38 - 6], [-196, 26], [-176, 40], [-178, mix(34, 46, lid)], [-214, mix(34, 42, lid)]]), mixHex(base, dark, 0.2));
    }
    // flipper
    c.save();
    c.translate(-128, 88);
    c.rotate(fin);
    form(c, (q) => blob(q, [[-34, -10], [30, -16], [52, 50], [30, 128], [-6, 150], [-34, 110], [-44, 40]]), mixHex(base, dark, flat ? 0 : 0.12), ...S(sh(-50, 0, 10, 20, lit, 0.6 * l), sh(60, 60, 6, 60, dark, 0.7)));
    c.restore();
  });
}

// ── things ──
/** The trumpet from the side, bell to the right: x, y = middle, len. */
export function trompete(ctx, x, y, len, { rot = 0, l = 1, flip = false, flat = null } = {}) {
  const [base, lit, dark] = flat ? [flat, flat, flat] : ['#c98f2e', '#fff0b8', '#6a3d14'];
  const S = (...s) => (flat ? [] : s);
  scaled(ctx, x, y, len / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    c.rotate(rot);
    const tube = (pts, w) => form(c, limb(pts, pts.map(() => w), 60), base, ...S(sh(0, pts[0][1] - w * 1.4, 0, pts[0][1] + w * 0.4, lit, 0.85 * l)));
    tube([[-470, -60], [-200, -60], [160, -60]], 15);
    tube([[-250, 66], [-120, 70], [130, 70], [196, 46], [204, 4], [170, -40]], 14);
    tube([[-250, 66], [-300, 40], [-306, -10], [-270, -52]], 14);
    form(c, (q) => { q.moveTo(120, -76); q.bezierCurveTo(300, -80, 400, -110, 480, -190); q.lineTo(492, -186); q.bezierCurveTo(506, -120, 506, 0, 492, 68); q.lineTo(480, 70); q.bezierCurveTo(400, -10, 300, -40, 120, -44); q.closePath(); }, base, ...S(sh(0, -190, 0, -40, lit, 0.9 * l), sh(0, 90, 0, -30, dark, 0.7)));
    form(c, (q) => q.ellipse(488, -60, 17, 130, 0, 0, 7), mixHex(base, dark, 0.45), ...S(sh(470, -200, 500, -40, lit, 0.6 * l)));
    for (const vx of [-90, -34, 22]) {
      form(c, poly(vx - 21, -96, 42, 190), mixHex(base, lit, 0.15), ...S(sh(vx - 24, 0, vx + 4, 0, lit, 0.9 * l), sh(vx + 26, 0, vx, 0, dark, 0.7)));
      form(c, poly(vx - 6, -132, 12, 40), dark);
      form(c, poly(vx - 17, -142, 34, 14), lit);
    }
    form(c, [[-500, -80], [-470, -68], [-470, -52], [-500, -40]], base, ...S(sh(0, -84, 0, -56, lit, 0.9 * l)));
  });
}
/** A sheet of paper lying or standing free: outline in px (4 corners), edge light from the left. text(c) is drawn clipped */
export function blatt(ctx, pts, { colour = P.paper, l = 1, shade = '#b99a86', inside = null, drop = 16, a = 0.45 } = {}) {
  if (drop) form(ctx, pts.map(([px, py]) => [px + drop * 0.7, py + drop]), rgba('#070a22', a));
  const [x0, y0] = pts[0];
  const [x1, y1] = pts[2];
  form(ctx, pts, colour, sh(x0, y0, mix(x0, x1, 0.6), mix(y0, y1, 0.4), '#fffaf0', 0.7 * l), sh(x1, y1, mix(x1, x0, 0.45), mix(y1, y0, 0.45), shade, 0.55), inside);
}
/** Park bench from the front: x = middle, y = foot, w = width. board text on the backrest */
export function bank(ctx, x, y, w, { text = '', glow = 0, l = 1, rot = 0, size = 0, tone = '#8a5a34' } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    c.rotate(rot);
    const [lit, dark] = ['#ffd9a0', '#331c2c'];
    for (const s of [-1, 1]) {
      form(c, limb([[s * 400, -10], [s * 396, -200], [s * 410, -520]], [16, 16, 14], 20), '#2b2a4a', sh(s * 400 - 20, 0, s * 400 + 6, 0, '#a8a0d0', 0.7 * l));
      form(c, limb([[s * 430, -196], [s * 440, -300], [s * 400, -320]], [13, 13, 12], 16), '#2b2a4a');
    }
    for (const [i, by] of [-520, -420, -320].entries()) form(c, poly(-470, by, 940, 84), tone, sh(-480, by - 20, 200, by + 60, lit, 0.7 * l), sh(480, by + 90, 100, by + 20, dark, 0.65), glow && sh(0, by - 30, 0, by + 100, P.g1, 0.5 * glow * (i === 1 ? 1 : 0.5)));
    form(c, [[-480, -226], [480, -226], [500, -170], [-500, -170]], mixHex(tone, lit, 0.2), sh(0, -230, 0, -176, lit, 0.7 * l));
    form(c, poly(-500, -172, 1000, 22), dark);
    if (text) type(c, text, 0, -420 + 42 + (size || 64) * 0.35, { size: size || 64, align: 'center', font: 'serif', color: mixHex('#ffe8b8', '#fffdf0', glow) });
  });
}
/** Ivy: leaves along a path, u 0..1 = how far it has grown */
export function efeu(ctx, points, { size = 20, count = 26, u = 1, t = 0, seed = 5, colours = ['#3f6b3a', '#c8cf7a', '#1c3a34'], l = 1 } = {}) {
  const line = spline(points, 60);
  const upto = Math.max(1, Math.round(60 * u));
  form(ctx, limb(line.slice(0, upto + 1), [size * 0.13, size * 0.1], 40), '#4a3a2a');
  const random = prng(seed);
  for (let i = 0; i < count; i += 1) {
    const where = (i + 0.5) / count;
    const grown = clamp((u - where) * 8);
    const [side, turn, big] = [i % 2 ? 1 : -1, random() * 1.2 - 0.6, 0.7 + random() * 0.7];
    if (grown <= 0) continue;
    const [px, py] = line[Math.round(where * 60)];
    const s = size * big * grown;
    ctx.save();
    ctx.translate(px + side * s * 0.75, py + turn * s * 0.4);
    ctx.rotate(turn + side * 0.5 + 0.06 * Math.sin(t * 1.3 + i));
    form(ctx, (q) => blob(q, [[0, -s * 0.9], [s * 0.45, -s * 0.34], [s * 0.95, -s * 0.2], [s * 0.52, s * 0.2], [s * 0.42, s * 0.7], [0, s * 0.5], [-s * 0.42, s * 0.7], [-s * 0.52, s * 0.2], [-s * 0.95, -s * 0.2], [-s * 0.45, -s * 0.34]]), mixHex(colours[0], colours[2], random() * 0.6), sh(-s, -s, s * 0.3, s * 0.2, colours[1], 0.6 * l));
    ctx.restore();
  }
}

// ── the sky ──
const hash = (() => { const r = prng(77); const table = Array.from({ length: 4096 }, () => r()); return (a, b) => table[(((a * 73 + b * 179) % 4096) + 4096) % 4096]; })();
export const rausch = (x, y) => {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const [u, v] = [x - i, y - j].map((k) => k * k * (3 - 2 * k));
  return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
};
export const fbm = (x, y) => 0.5 * rausch(x, y) + 0.28 * rausch(x * 2.1 + 7, y * 2.1) + 0.14 * rausch(x * 4.3, y * 4.3 + 3) + 0.08 * rausch(x * 8.7 + 1, y * 8.7);
/** The Milky Way as one finished picture 2120 × 1180: a band from the lower left to the upper right */
export const milchstrasse = () => memo('s3 milky way', () => {
  const [w, h] = [2120, 1180];
  const ground = plate(w, h, (x, y) => {
    const along = (x * 0.86 - y * 0.5) / 1000;
    const across = (x * 0.5 + y * 0.86 - 1000) / 1000;
    const bow = across + 0.13 * Math.sin(along * 2.2 + 0.5) + 0.1 * (fbm(x / 260, y / 260) - 0.5);
    const cloud = Math.exp(-((bow / 0.25) ** 2));
    const core = Math.exp(-((bow / 0.11) ** 2)) * (0.55 + 0.6 * fbm(x / 170 + 5, y / 170));
    const dust = Math.exp(-(((bow - 0.02 - 0.09 * (fbm(x / 120, y / 120 + 9) - 0.5)) / 0.04) ** 2)) * clamp(fbm(x / 90, y / 90 + 4) * 2.4 - 0.72);
    return clamp(0.07 + 0.26 * cloud * (0.6 + 0.8 * fbm(x / 140, y / 140)) + 0.62 * core - 0.5 * dust + 0.05 * (1 - y / h));
  }, [[0, '#050720'], [0.12, '#0a1140'], [0.3, '#242a78'], [0.48, '#5a4aa8'], [0.64, '#b583c4'], [0.8, '#f6c9a8'], [1, '#fff4d6']], { grain: 0.34, step: 4, seed: 3 });
  return art('s3 milky way stars', w, h, (c) => {
    c.drawImage(ground, 0, 0);
    const random = prng(2026);
    for (let i = 0; i < 2600; i += 1) {
      const [x, y] = [random() * w, random() * h];
      const across = (x * 0.5 + y * 0.86 - 1000) / 1000 + 0.13 * Math.sin(((x * 0.86 - y * 0.5) / 1000) * 2.2 + 0.5);
      if (random() > 0.2 + 0.8 * Math.exp(-((across / 0.24) ** 2))) continue;
      const big = random() ** 7;
      c.fillStyle = rgba(['#ffffff', '#fff0cc', '#cfe6ff'][i % 3], 0.35 + 0.65 * random());
      c.beginPath();
      c.arc(x, y, 0.8 + 3.6 * big, 0, 7);
      c.fill();
    }
    for (let i = 0; i < 26; i += 1) {
      const [x, y, s] = [random() * w, random() * h * 0.9, 8 + 18 * random()];
      halo(c, x, y, s * 2.4, '#dbe9ff', 0.7);
      form(c, circlePts(x, y, 2.4 + s * 0.1, 16), '#ffffff');
    }
  });
});
/** A few stars that twinkle over a finished sky */
export function funkeln(ctx, t, n, seed, [x, y, w, h], a = 1) {
  const random = prng(seed);
  for (let i = 0; i < n; i += 1) {
    const [px, py, s, f] = [x + random() * w, y + random() * h, 2 + random() * 2.4, 1.5 + random() * 2.5];
    const live = (0.55 + 0.45 * Math.sin(t * f + i * 1.7)) * a;
    halo(ctx, px, py, s * 7, '#dff0ff', 0.5 * live, { grain: 0 });
    form(ctx, circlePts(px, py, s * (0.6 + 0.4 * live), 10), rgba('#ffffff', clamp(live)));
  }
}

/** Scale at which a picture still fills an outline q times as large as the frame. 1 as long as the outline is larger, then it sets off gently instead of with a jerk */
const fuellt = (q) => { const x = clamp((1 - q) / 0.45); return x < 1 ? 1 - 0.45 * (2 * x * x - x ** 3) : q; };
/** Where that picture begins (left or top edge): it never leaves the outline uncovered and sets off gently too */
const ecke = (from, long, full, inner) => {
  const soft = (v) => (v > 0 ? (v * v) / (v + full * 0.25) : 0);
  const room = full * (1 - inner);
  return clamp((soft(from) + room - soft(full - from - long)) / 2, Math.min(full, from + long) - full * inner, Math.max(0, from));
};

// ── ways between two pictures ──
const veil = (ctx, colour, a) => { if (a > 0.004) form(ctx, ALL, rgba(colour, a)); };
const boxOf = (pts) => { const xs = pts.map(([a]) => a); const ys = pts.map(([, b]) => b); return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }; };
/**
 * Into a thing of the old picture: the camera flies at it, and the new picture lies inside. thing = its outline (points in picture px), colour = the thing's own colour, it clears away.
 * rim(ctx, points, u) draws the edge of the thing over the seam.
 */
export const hinein = (thing, { lead = 0.5, dur = 1.1, colour = null, veilA = 0.9, rim = null, ease = q4, back = null } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    const pts = typeof thing === 'function' ? thing(t, s) : thing;
    const b = boxOf(pts);
    const [cx, cy] = [b.x + b.w / 2, b.y + b.h / 2];
    const big = Math.max((W + 160) / b.w, (H + 160) / b.h) * 1.55;
    const share = ease(u);
    const cam = zoomTo({ s: 1, x: 0, y: 0 }, { s: big, x: W / 2 - big * cx, y: H / 2 - big * cy }, share);
    // the old picture is only there while it can be seen, at most 5 times as large
    scaled(ctx, cam.x, cam.y, cam.s, (c) => before(c));
    const line = pts.map(([x, y]) => [cam.x + x * cam.s, cam.y + y * cam.s]);
    const here = boxOf(line);
    const small = Math.max(b.w / W, b.h / H);
    // the new picture always fills the outline, as far as it can be seen
    const inner = Math.max(Math.exp(mix(Math.log(small), 0, s2(lin(0, 0.96, share ** 0.9)))), fuellt(Math.max(here.w / W, here.h / H)));
    const [ix, iy] = [ecke(here.x, here.w, W, inner), ecke(here.y, here.h, H, inner)];
    ctx.save();
    ctx.beginPath();
    line.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.clip();
    ctx.globalAlpha *= s2(lin(0, 0.16, u));
    if (back) form(ctx, ALL, back);
    scaled(ctx, ix, iy, inner, (c) => after(c));
    if (colour) veil(ctx, colour, veilA * (1 - s2(lin(0.18, 0.72, u))));
    ctx.restore();
    if (rim) rim(ctx, line, u);
  },
});
/** Out of a picture: the old picture becomes the thing at its place in the new one. thing = outline in the NEW picture */
export const heraus = (thing, { lead = 0.5, dur = 1.1, colour = null, veilA = 0.9, rim = null, ease = q4, back = null } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    const pts = typeof thing === 'function' ? thing(t, s) : thing;
    const b = boxOf(pts);
    const [cx, cy] = [b.x + b.w / 2, b.y + b.h / 2];
    const big = Math.max((W + 160) / b.w, (H + 160) / b.h) * 1.55;
    const share = 1 - ease(u);
    const cam = zoomTo({ s: 1, x: 0, y: 0 }, { s: big, x: W / 2 - big * cx, y: H / 2 - big * cy }, share);
    scaled(ctx, cam.x, cam.y, cam.s, (c) => after(c));
    const line = pts.map(([x, y]) => [cam.x + x * cam.s, cam.y + y * cam.s]);
    const here = boxOf(line);
    const small = Math.max(b.w / W, b.h / H);
    const inner = Math.max(Math.exp(mix(Math.log(small), 0, s2(lin(0, 0.96, share ** 0.9)))), fuellt(Math.max(here.w / W, here.h / H)));
    const [ix, iy] = [ecke(here.x, here.w, W, inner), ecke(here.y, here.h, H, inner)];
    ctx.save();
    ctx.beginPath();
    line.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.clip();
    ctx.globalAlpha *= 1 - s2(lin(0.84, 1, u));
    if (back) form(ctx, ALL, back);
    scaled(ctx, ix, iy, inner, (c) => before(c));
    if (colour) veil(ctx, colour, veilA * s2(lin(0.28, 0.82, u)));
    ctx.restore();
    if (rim) rim(ctx, line, u);
  },
});
const [stueckSeite, stueckCtx] = canvas(); // emptied with reset() every time
/** Something made of several parts, put down as ONE piece: it may fade (a) or turn into one colour (tint, tintA) without its parts showing through each other. Not inside of itself */
export function einStueck(ctx, draw, { a = 1, tint = null, tintA = 0 } = {}) {
  if (a <= 0.002) return;
  stueckCtx.reset();
  stueckCtx.setTransform(ctx.getTransform());
  stueckCtx.save();
  draw(stueckCtx);
  stueckCtx.restore();
  stueckCtx.resetTransform();
  if (tint && tintA > 0.002) { stueckCtx.globalAlpha = 1; stueckCtx.globalCompositeOperation = 'source-atop'; stueckCtx.fillStyle = rgba(tint, tintA); stueckCtx.fillRect(0, 0, W, H); }
  ctx.save();
  ctx.resetTransform();
  ctx.globalAlpha *= a;
  ctx.drawImage(stueckSeite, 0, 0);
  ctx.restore();
}
/** Clip a picture to an outline */
export function fenster(ctx, pts, draw) {
  ctx.save();
  ctx.beginPath();
  if (typeof pts === 'function') pts(ctx); else { pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
  ctx.clip();
  draw(ctx);
  ctx.restore();
}
/** Draws a whole picture moved and scaled about a point */
export const bild = (ctx, draw, { x = 0, y = 0, s = 1, px = W / 2, py = H / 2 } = {}) => scaled(ctx, px + x - px * s, py + y - py * s, s, (c) => draw(c));

// ── more bodies ──
/** Pose of the girl walking: ph = strides, amp 0..1. The feet stay on the ground when ph = way / (0.62 * h) */
export const geht = (ph, amp = 1, base = POSE3.steht) => {
  const foot = (phase) => {
    const p = ((phase % 1) + 1) % 1;
    return p < 0.55 ? [mix(155, -155, p / 0.55) * amp, 384, 0] : [mix(-155, 155, s2((p - 0.55) / 0.45)) * amp, 384 - 90 * amp * Math.sin((Math.PI * (p - 0.55)) / 0.45), 0.5 * amp * Math.sin((2 * Math.PI * (p - 0.55)) / 0.45)];
  };
  const leg = (phase) => { const [fx, fy, turn] = foot(phase); return { foot: [fx, fy], knee: [fx * 0.5 + 34 * amp + 12, 196 - (384 - fy) * 0.55], turn }; };
  const [n, f] = [leg(ph), leg(ph + 0.5)];
  const swing = 0.75 * amp * Math.sin(2 * Math.PI * ph);
  const arm = (s) => { const e = [-16 - 118 * Math.sin(s), -200 + 118 * Math.cos(s)]; return [e, [e[0] + 118 * Math.sin(0.6 - s), e[1] + 100 * Math.cos(0.6 - s)]]; };
  return { ...base, lean: base.lean + 0.1 * amp, aN: arm(swing), aF: arm(-swing).map(([x, y]) => [x + 30, y - 6]), lN: [n.knee, n.foot], lF: [f.knee, f.foot], toeN: n.turn, toeF: f.turn };
};
/** A shadow on the floor: fig(c) draws the figure 1000 high, feet at 0, in a flat colour. Its head ends dx, dy away from the feet */
export function schatten(ctx, x, y, h, [dx, dy], fig, a = 0.5) {
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.transform(h / 1000, 0, -dx / 1000, -dy / 1000, x, y);
  withUnit(h / 1000, () => fig(ctx));
  ctx.restore();
}
/** Crumpled paper: x, y, r */
export function knuell(ctx, x, y, r, { seed = 1, colour = P.paper, lit = '#fffaf0', dark = '#a5806a', rot = 0 } = {}) {
  const random = prng(seed * 97 + 3);
  const rim = Array.from({ length: 19 }, (_, i) => { const a = (i / 19) * 2 * Math.PI + rot; const k = r * (0.76 + 0.34 * random()); return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });
  form(ctx, rim, colour, sh(x - r, y - r, x + r * 0.4, y + r * 0.4, lit, 0.8), sh(x + r, y + r, x - r * 0.2, y - r * 0.2, dark, 0.8), (c) => {
    for (let i = 0; i < 7; i += 1) {
      const a = rot + random() * 6.28;
      const [px, py] = [x + Math.cos(a) * r * 0.4 * random(), y + Math.sin(a) * r * 0.4 * random()];
      const [q1, q2] = [rim[Math.floor(random() * 19)], rim[Math.floor(random() * 19)]];
      form(c, [[px, py], q1, q2], rgba(i % 2 ? dark : lit, 0.12), sh(px, py, q1[0], q1[1], i % 2 ? dark : lit, 0.4));
    }
  });
}
/** A tick, drawn as a shape. u 0..1 */
export function haken(ctx, x, y, s, u = 1, colour = P.c1) {
  if (u <= 0) return;
  const line = [[-0.42, 0.02], [-0.12, 0.34], [0.46, -0.36]].map(([a, b]) => [x + a * s, y + b * s]);
  const upto = u < 0.35 ? [line[0], [mix(line[0][0], line[1][0], u / 0.35), mix(line[0][1], line[1][1], u / 0.35)]] : [line[0], line[1], [mix(line[1][0], line[2][0], (u - 0.35) / 0.65), mix(line[1][1], line[2][1], (u - 0.35) / 0.65)]];
  ctx.save();
  Object.assign(ctx, { strokeStyle: colour, lineWidth: s * 0.15, lineCap: 'round', lineJoin: 'round' });
  ctx.beginPath();
  upto.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.stroke();
  ctx.restore();
}
/** A hat on a hook or in the air: x, y = middle of its brim, w = width */
export function hut(ctx, x, y, w, { colours = ['#3f5678', '#dfe6ff', '#18223f'], rot = 0, band = '#f3e6c6', kind = 0 } = {}) {
  const [base, lit, dark] = colours;
  scaled(ctx, x, y, w / 1000, (c) => {
    c.rotate(rot);
    if (kind === 1) { // woolly hat with a bobble
      form(c, circlePts(0, -520, 100, 40), lit, sh(90, -440, -20, -540, dark, 0.6));
      form(c, (q) => blob(q, [[-330, 0], [-310, -260], [0, -470], [310, -260], [330, 0]]), base, sh(420, -300, 0, -200, lit, 0.6), sh(-360, 0, 40, -100, dark, 0.8));
      form(c, (q) => blob(q, [[-370, 60], [-360, -60], [0, -86], [360, -60], [370, 60], [0, 92]]), mixHex(base, lit, 0.25), sh(400, 0, 60, 0, lit, 0.5), sh(-400, 60, 0, 0, dark, 0.7));
      return;
    }
    form(c, (q) => blob(q, [[-280, 10], [-250, -300], [-110, -370], [0, -330], [120, -372], [250, -300], [280, 10]]), base, sh(320, -300, 20, -160, lit, 0.7), sh(-320, 20, 40, -120, dark, 0.85));
    form(c, (q) => blob(q, [[-284, 0], [-272, -90], [0, -60], [272, -90], [284, 0], [0, 40]]), band, sh(300, 0, 0, 0, '#ffffff', 0.4), sh(-300, 0, 60, 0, dark, 0.6));
    form(c, (q) => q.ellipse(0, 24, 500, 92, 0, 0, 7), base, sh(520, -60, 60, 20, lit, 0.75), sh(-500, 80, 100, 30, dark, 0.85));
    form(c, (q) => blob(q, [[-282, 14], [0, 52], [282, 14], [250, -20], [0, 12], [-250, -20]]), rgba(dark, 0.55));
  });
}

// ── the hall across the stairs (also for the end of the film) ──
/** Step i of the stairs in abendTreppe: front edge at x, tread at y, 1920 × 1080 */
export const STUFE = (i) => ({ x: 742 + i * 178, y: 936 - i * 132 });
const treppenGrund = (nacht) => einmalHall[nacht ? 'nacht' : 'abend']();
const einmalHall = Object.fromEntries([['abend', {
  wall: [[0, '#2c1a48'], [0.26, '#743a5c'], [0.52, '#cf6f4e'], [0.78, '#f4aa66'], [1, '#ffe0a0']], floor: [[0, '#2c1838'], [0.45, '#8f4a3f'], [1, '#ffc070']], tone: 'tag', wood: ['#a96a3c', '#ffd596', '#3d1e2c'], light: [250, 330, 1050],
}], ['nacht', {
  wall: [[0, P.ink], [0.3, '#141a4c'], [0.56, '#3a2a62'], [0.8, '#96583c'], [1, '#f2ad5c']], floor: [[0, P.ink], [0.4, '#2a1c40'], [1, '#e09a50']], tone: 'lampe', wood: ['#7a452c', '#f0b066', '#1c1030'], light: [300, 300, 760],
}]].map(([key, { wall, floor, tone, wood, light: [lx, ly, reach] }]) => [key, () => art(`s3 stairs ${key}`, W + 400, H + 300, (c) => {
  c.translate(200, 150);
  c.drawImage(plate(W + 400, 1010, (x, y) => {
    const [px, py] = [x - 200, y - 150];
    const away = Math.hypot(px - lx, (py - ly) * 1.15) / reach;
    const stripe = Math.floor((px + 2000) / 74) % 2 ? 0.02 : 0;
    return clamp(0.08 + 0.86 * Math.exp(-(away ** 1.7)) + stripe);
  }, wall, { grain: 0.26, seed: 14 }), -200, -150);
  c.drawImage(plate(W + 400, 290, (x, y) => clamp(0.12 + 0.74 * Math.exp(-((Math.hypot((x - 200 - lx) / 820, (y - 40) / 260)) ** 1.6)) + (Math.abs(((x - 1100) / (1 + y / 300) / 170 + 40) % 1 - 0.5) > 0.487 ? -0.12 : 0)), floor, { grain: 0.24, seed: 15 }), -200, 850);
  form(c, poly(-200, 812, W + 400, 40), mixHex(wall[1][1], wall[2][1], 0.3), sh(lx, 806, lx, 830, wall[4][1], 0.4));
  // the wall beside the stairs is panelled up to the handrail
  for (let i = 7; i >= 0; i -= 1) {
    const { x, y } = STUFE(i);
    form(c, poly(x, y, 1500, 1300 - y), mixHex(wood[2], wood[0], 0.42 - i * 0.05), sh(x - 6, 0, x + 60, 0, wood[1], 0.75), sh(x + 60, 0, x + 420, 0, wood[0], 0.5));
    form(c, poly(x - 16, y - 14, 1520, 24), mixHex(wood[0], wood[1], 0.16), sh(x - 20, 0, x + 210, 0, wood[1], 0.9), sh(0, y + 12, 0, y, wood[2], 0.6));
    form(c, poly(x, y + 10, 1500, 12), rgba(wood[2], 0.55));
  }
}, 1)]));
/**
 * The hall across the stairs: post and open evening on the left, the stairs climb to the right. cam { x, y, z } like layer(). nacht: lamplight instead of the evening sun.
 * post(c) draws on the post (marks), between(c) people on the steps, before the banister in front of the lens.
 */
export function abendTreppe(ctx, t, { cam = {}, nacht = false, marks = 5, between = null, rail = 1, sonne = 1 } = {}) {
  const Lw = (depth, draw) => layerOf(ctx, cam, depth, draw);
  Lw(0.9, (c) => {
    c.drawImage(treppenGrund(nacht), -200, -150);
    // the door leaf, a strip of it, and the post
    form(c, poly(-200, 60, 352, 792), nacht ? '#1f4a40' : '#2f7a62', sh(-60, 0, 150, 0, nacht ? '#0a1f28' : '#123c3c', 0.6), sh(-220, 200, 60, 420, '#cfe0a8', 0.4));
    form(c, poly(-120, 130, 190, 280), nacht ? '#17382f' : '#235f4c', sh(80, 420, -20, 260, '#bcd8a0', 0.3));
    form(c, poly(-120, 560, 190, 230), nacht ? '#17382f' : '#235f4c', sh(80, 800, -20, 660, '#bcd8a0', 0.3));
    pfosten(c, 222, -160, 852, 128, { tone: nacht ? 'lampe' : 'tag', side: 0.12 });
    for (let i = 0; i < marks; i += 1) strich(c, 172, 640 - i * 62 + (i % 2) * 9, 82, { thick: 5.5, seed: i + 2 });
    for (let i = 0; i < 3; i += 1) strich(c, 226, 606 - i * 66, 56, { thick: 4.5, seed: i + 12, color: '#7a3a1a' });
    if (!nacht && sonne) { // evening sun from the open fanlight, in bars over the wall
      c.save();
      c.globalAlpha *= 0.5 * sonne;
      for (let i = 0; i < 3; i += 1) form(c, [[360 + i * 196, 214 - i * 10], [520 + i * 196, 196 - i * 10], [500 + i * 196, 520 - i * 10], [340 + i * 196, 540 - i * 10]], '#ffe6ae', sh(360 + i * 196, 540, 520 + i * 196, 190, '#ffc27c', 0.6));
      c.restore();
    }
  });
  if (between) Lw(1, between);
  if (rail) Lw(1.45, (c) => { // banister, dark and close
    c.globalAlpha *= rail;
    c.drawImage(memo('s3 rail', () => art('s3 rail picture', 2400, 1700, (q) => {
      form(q, limb([[-40, 1660], [900, 990], [2420, -90]], [46, 46, 46], 60), '#160c26', sh(0, 0, 60, 60, '#c98552', 0.001));
      for (let i = 0; i < 9; i += 1) { const px = 260 + i * 250; const top = 1660 - (px + 40) * 0.712; form(q, limb([[px, top], [px + 4, top + 220], [px, top + 480], [px, top + 1300]], [18, 30, 16, 22], 40), '#160c26', sh(px - 30, 0, px - 6, 0, '#a86a48', 0.7)); }
    }, 0.5)), 300, 330, 2400, 1700);
  });
}
const layerOf = (ctx, cam, depth, draw) => {
  const zoom = 1 + ((cam.z ?? 1) - 1) * (0.35 + 0.65 * depth);
  withUnit(zoom, () => {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-W / 2 - (cam.x || 0) * depth, -H / 2 - (cam.y || 0) * depth);
    draw(ctx);
    ctx.restore();
  });
};
/** An empty sheet in a hand, for held: */
export const leeresBlatt = (c, [x, y], { w = 210, h = 290, rot = 0 } = {}) => {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  form(c, poly(-20, -h * 0.5, w, h), P.paper, sh(-20, -h, w * 0.6, h * 0.3, '#ffffff', 0.75), sh(w, h, w * 0.3, 0, '#c39b82', 0.5));
  c.restore();
};
/** The empty sheet in the girl's hand (lap 0) and laid down on her lap (lap 1), for held: of maedchen(). page 0..1 = turned from its edge to its face. Her hand lies on it */
const SCHOSS = [[84, -122], [300, -112], [264, -52], [44, -60]];
const blattImSchoss = (c, at, turn, lap, page) => {
  const open = s2(lin(0.02, 0.5, page));
  const [cos, sin] = [Math.cos(0.08), Math.sin(0.08)];
  const up = [[-20, -145], [190, -145], [190, 145], [-20, 145]].map(([x, y]) => [at[0] - 16 + (x * cos - y * sin) * open, at[1] - 40 + x * sin + y * cos]);
  const q = up.map(([x, y], i) => [mix(x, SCHOSS[i][0], lap), mix(y, SCHOSS[i][1], lap)]);
  if (lap > 0.6) form(c, q.map(([x, y]) => [x + 4, y + 10]), rgba('#7a2f18', 0.5 * lin(0.6, 1, lap)));
  form(c, q, P.paper, sh(q[0][0], q[0][1] - mix(145, 20, lap), mix(q[0][0], q[2][0], 0.7), mix(q[0][1], q[2][1], 0.8), '#ffffff', 0.75), sh(q[2][0] + 20, q[2][1] + mix(145, 30, lap), mix(q[2][0], q[0][0], 0.6), mix(q[2][1], q[0][1], 0.5), '#c39b82', 0.5));
  haendchen(c, at[0] - 14 * Math.cos(turn), at[1] - 14 * Math.sin(turn), turn, WHO.girl.look.skin, false, 1.05);
};
/**
 * How you and the girl sit, as numbers, so that two pictures can be mixed (posen). at = the point of personS / maedchen, everything else in the frame of that point.
 * duSitzt() and sieSitzt() draw them with that point as origin.
 */
export function paarStufe(t, { drop = 1, land = 0, look = 0, page = 0, lace = 0 } = {}) {
  const you = { x: STUFE(3).x + 96, y: STUFE(3).y - 8 };
  const H0 = 520;
  const at = [you.x + 40, you.y + 0.265 * H0 + 4];
  const rel = ([x, y]) => [you.x + x - at[0], you.y + y - at[1]];
  // the hand lies on the knee, goes to the pocket and comes up in front of the chest with the lace
  const go = s2(lin(0, 0.4, lace));
  const come = s2(lin(0.42, 1, lace));
  const hand = [mix(mix(-92, -38, go), -112, come), mix(mix(-26, -96, go), -214, come) - 14 * Math.sin(Math.PI * come)];
  const sway = 0.18 * Math.sin(t * 3.1) * come;
  const len = 176 * come;
  const lap = s2(lin(0.04, 0.42, lace));
  const pose = posen(posen(POSE3.plumps, { ...POSE3.sitzt, lean: 0.02, head: -0.1 - 0.25 * look, aN: [[-70, -110], [-20, 6]] }, land), { ...POSE3.sitzt, lean: 0.12, head: -0.22, aN: [[110, -190], [250, -230]] }, page);
  return {
    you: { at, h: H0, turn: mix(1, 0.75, clamp(look)), nod: -0.35 - 0.1 * look, l: 0.35, r: 1, come,
      hand: rel(hand), rot: Math.PI + 0.35 + 0.35 * come, size: 0.62, thick: 6.5, wide: [27, 25, 19],
      arm: [rel([22, -mix(176, 192, come)]), rel([8 - 34 * come, -84 - 26 * come]), rel([hand[0] + 16, hand[1] + 6 + 8 * come])],
      lang: [[-4, -4 - 26 * come], [-8, -4], [-8 - 80 * sway, len * 0.4], [-8 + 60 * sway, len * 0.75], [-8 - 40 * sway, len]],
      kurz: [[-8, -4], [-8 + 26 * come, len * 0.3], [-8 + 30 * come + 50 * sway, len * 0.62]],
      lit: [-60, -200, 10, -140].map((v, i) => rel([v, v])[i % 2]), dark: [60, -60, 0, -120].map((v, i) => rel([v, v])[i % 2]) },
    girl: { at: [STUFE(2).x + 80, STUFE(2).y - 60 - (1 - drop) * 210], h: 440, l: 1, r: 0.5, lap, page, top: (1 - land) * drop,
      pose: posen(pose, { ...POSE3.sitzt, lean: 0.08, head: -0.16, aN: [[78, -130], [158, -104]] }, lap) },
  };
}
export function duSitzt(ctx, t, p) {
  const [coat, lit, dark] = WHO.old.look.coat;
  personS(ctx, 0, 0, p.h, { ...WHO.old, t, flip: true, sit: 1, arms: 'none', turn: p.turn, nod: p.nod, l: p.l, r: p.r });
  if (p.come > 0) for (const line of [p.lang, p.kurz]) senkel(ctx, line.map(([x, y]) => [p.hand[0] + x, p.hand[1] + y]), p.thick);
  haendchen(ctx, p.hand[0], p.hand[1], p.rot, WHO.old.look.skin, false, p.size);
  form(ctx, limb(p.arm, p.wide), coat, sh(...p.lit, lit, 0.7), sh(...p.dark, dark, 0.65));
}
export function sieSitzt(ctx, t, p) {
  maedchen(ctx, 0, 0, p.h, p.pose, { t, l: p.l, r: p.r, top: p.top, held: p.page > 0.02 ? (c, at, turn) => blattImSchoss(c, at, turn, p.lap, p.page) : null });
}
/** You and the girl on the stairs, see the head of this file. Draw it as between of abendTreppe */
export function stufenPaar(ctx, t, { drop = 1, land = 0, look = 0, page = 0, lace = 0, a = 1 } = {}) {
  const p = paarStufe(t, { drop, land, look, page, lace });
  form(ctx, (q) => q.ellipse(p.you.at[0], STUFE(3).y - 5, 92, 9, 0, 0, 7), rgba('#2a1230', 0.42 * a));
  ctx.save(); ctx.translate(...p.you.at); duSitzt(ctx, t, p.you); ctx.restore();
  ctx.save(); ctx.translate(...p.girl.at); sieSitzt(ctx, t, p.girl); ctx.restore();
}
/** The pile of answers */
export const kartenPlatz = (w, i) => [((i * 37) % 23 - 11) * w * 0.004, -i * w * 0.085];
export function karte(ctx, x, y, w, { text = '4 SEC', rot = 0, a = 1, size = 0.2 } = {}) {
  const [flat, h] = [0.42, w * 0.62];
  ctx.save();
  ctx.translate(x, y);
  ctx.transform(1, 0, -0.42, flat * 1.35, 0, 0);
  ctx.rotate(rot);
  ctx.globalAlpha *= a;
  withUnit(1, () => {
    form(ctx, poly(-w / 2, -h / 2 + w * 0.05, w, h), '#8fb9c4', sh(-w / 2, 0, w * 0.2, 0, '#e4fbff', 0.6));
    form(ctx, poly(-w / 2, -h / 2, w, h), '#eaf6f2', sh(-w / 2, -h / 2, w * 0.2, h * 0.3, '#ffffff', 0.8), sh(w / 2, h / 2, 0, 0, '#9fc6cf', 0.6));
    form(ctx, poly(-w / 2, -h / 2, w * 0.045, h), P.c2);
    type(ctx, text, w * 0.01, h * 0.16, { size: w * size, align: 'center', color: '#0c3a52' });
  });
  ctx.restore();
}
export function kartenStapel(ctx, x, y, w, n, { text = '4 SEC', fall = 700, t = 0 } = {}) {
  form(ctx, (q) => q.ellipse(x + w * 0.1, y + w * 0.12, w * 0.66, w * 0.24, 0, 0, 7), rgba('#1a0c2c', 0.4));
  for (let i = 0; i < Math.ceil(n); i += 1) {
    const u = clamp(n - i);
    const [dx, dy] = kartenPlatz(w, i);
    const down = u >= 1 ? 1 : u ** 1.6;
    karte(ctx, x + dx + (1 - down) * w * 0.3, y + dy - (1 - down) * fall, w, { text, rot: ((i * 53) % 17 - 8) * 0.006 + (1 - down) * 0.5 });
  }
}
