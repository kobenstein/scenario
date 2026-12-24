// The giant from the side, looking to the right. Same body and same light as in giant.mjs: the key burns in front of the chest, the night lies on the back.
import { blob, clamp, halo, mix, P, scaled, spline } from '../../../../../bausatz/index.mjs';
import { body, fade, rim } from './grain.mjs';
import { rewindKey } from './giant.mjs';
import { hand } from './hand.mjs';

const SKIN = '#0b1645';
const DEEP = '#060a28';
const smooth = (points) => (ctx) => blob(ctx, points);
const open = (points) => (ctx) => blob(ctx, points, { close: false });
/** Points between two poses, given as [[bent, upright], …], a third number stays a hard corner */
const pose = (pairs, up) => pairs.map(([bent, upright]) => [mix(bent[0], upright[0], up), mix(bent[1], upright[1], up), upright[2]]);

// Units as from the front: ground at 0, crown of the upright body at −1000. From the nape down the back to the seat, then up over belly and chest
const BACK = [
  [[36, -752], [-58, -846]], [[-128, -752], [-150, -776]], [[-268, -652], [-228, -676]], [[-342, -486], [-244, -520]], [[-344, -300], [-210, -330]], [[-306, -130], [-232, -150]],
];
const FRONT = [[[204, -120], [158, -130]], [[222, -250], [154, -268]], [[206, -390], [190, -416]], [[198, -510], [204, -556]], [[168, -622], [140, -700]], [[136, -700], [62, -806]]];
const SKULL = [[-6, -95], [44, -84], [74, -50], [83, -8], [76, 32], [70, 66], [44, 90], [8, 84], [-16, 62], [-50, 46], [-82, 8], [-86, -38], [-58, -78]];
// Bones of the arm on our side: shoulder, elbow, wrist
const ARMS = {
  knee: [[[2, -596], [-34, -690]], [[96, -318], [30, -376]], [[352, -258], [336, -262]]],
  plant: [[[2, -596], [-34, -690]], [[150, -326], [60, -372]], [[330, -60], [196, -78]]],
  offer: [[[2, -596], [-34, -690]], [[60, -332], [16, -392]], [[338, -330], [300, -372]]],
};
const HANDS = { knee: [1.98, true], plant: [1.86, true], offer: [1.6, false] }; // turn of the hand, palm down?

/** Outline of a limb around bones with the two sides apart */
function sleeve(bones, radii, count = 16) {
  const line = spline(bones, count);
  const sides = [-1, 1].map((s) => line.map(([x, y], i) => {
    const [ax, ay] = line[Math.max(0, i - 1)];
    const [bx, by] = line[Math.min(count, i + 1)];
    const size = Math.hypot(bx - ax, by - ay) || 1;
    const at = (i / count) * (radii.length - 1);
    const k = Math.min(radii.length - 2, Math.floor(at));
    const r = mix(radii[k], radii[k + 1], at - k) * s;
    return [x - ((by - ay) / size) * r, y + ((bx - ax) / size) * r];
  }));
  const [[lx, ly], [rx, ry]] = [sides[0][0], sides[1][0]];
  const cap = [(lx + rx) / 2 + (ry - ly) * 0.42, (ly + ry) / 2 - (rx - lx) * 0.42]; // round at the shoulder
  return { left: sides[0], right: sides[1], outline: [cap, ...sides[0], ...sides[1].toReversed()] };
}

/**
 * giantSide(ctx, x, y, h, options): the giant in profile, looking to the right, (x, y) = the ground under its body, h = px from the ground to the crown when upright.
 * Returns { key, palm, knee, head } = where these are on the page, to put something there: you on the palm, a ribbon at the key.
 *
 * pose    'sit' (legs crossed, reaches from −.35 h to .65 h) | 'stand'
 * up      0 bent and tired … 1 upright
 * key     0 dark … 1 burning, press 0..1
 * arm     'knee' (hand on the knee) | 'plant' (hand on the ground) | 'offer' (palm up in front of the chest, wide enough to sit on) · lift = units the hand is raised by
 * nod     −1 looks up … 1 lets the head hang · flip = true looks to the left · aura 0..1 = blue light of the night
 */
export function giantSide(ctx, x, y, h, { t = 0, pose: stance = 'sit', up = 0, key = 1, press = 0, arm = 'knee', lift = 0, nod = 0, flip = false, aura = 1 } = {}) {
  const lit = clamp(key);
  const m = (a, b) => mix(a, b, up);
  const breath = Math.sin(t * 1.1) * 5;
  const rise = (points) => points.map(([px, py, corner]) => [px + (corner ? 0 : breath * 0.4 * clamp((-py - 200) / 300)), py - breath * clamp((-py - 150) / 500), corner]);
  const stands = stance === 'stand';
  const back = rise(pose(BACK, up));
  const front = rise(pose(FRONT, up));
  const seat = stands ? [[m(-296, -240), 20], [m(-262, -196), 120], [-40, 170], [120, 110], [m(176, 150), 20]] : [[m(-262, -224), 6, 1], [m(150, 140), 6, 1]];
  const torso = [...back, ...seat, ...front];
  const keyAt = [m(166, 146), m(-452, -556) - breath * 0.7];
  const headAt = [m(166, 6), m(-770, -900) - breath];
  const tilt = m(0.62, 0) + nod * 0.4;
  const bones = pose(ARMS[arm], up).map(([px, py], i) => [px, py - breath * (i === 0 ? 1 : 0.4) - lift * [0, 0.5, 1][i]]);
  const [, , wrist] = bones;
  const upper = stands ? 0.5 : 1;
  const base = stands ? -500 : 0;
  const s = h / 1000;
  const place = ([px, py]) => [x + (flip ? -1 : 1) * px * upper * s, y + (py * upper + base) * s];

  scaled(ctx, x, y, s, (c) => {
    // light of the key on an edge: strong near it, gone far away
    const thigh = [[-236, 6, 1], [-262, -100], [-170, -206], [40, -246], [250, -232], [416, -190], [508, -104], [498, 6, 1]];
    const shin = [[-214, 6, 1], [-236, -30], [-196, -62], [-120, -58], [-20, -74], [160, -112], [330, -112], [452, -66], [486, 6, 1]];
    const far = [[180, 6, 1], [260, -170], [420, -226], [560, -190], [622, -92], [612, 6, 1]];
    const leg = [[m(-140, -110), -560], [m(-138, -122), -470], [-98, -380], [-72, -284], [-84, -214], [-70, -130], [-46, -60], [-64, -22], [-62, 4, 1], [104, 4, 1], [92, -22], [28, -54], [20, -140], [34, -240], [54, -300], [74, -420], [74, -560]];
    const upperPart = (draw) => (stands ? scaled(c, 0, base, upper, draw) : draw(c));

    if (aura > 0) {
      c.save();
      c.beginPath();
      c.rect(-3000, -3000, 6000, 3000);
      c.clip();
      upperPart((q) => rim((p) => {
        blob(p, back, { close: false });
        p.save?.();
        const [cos, sin] = [Math.cos(tilt), Math.sin(tilt)];
        blob(p, SKULL.map(([px, py]) => [headAt[0] + px * cos - py * sin, headAt[1] + px * sin + py * cos]));
        p.restore?.();
      }, P.ultra, 150, 0.8 * aura, { open: true, fall: 1 })(q));
      if (stands) rim(open(leg.slice(0, 8)), P.ultra, 76, 0.8 * aura, { open: true, fall: 1 })(c);
      else rim(open(far.slice(2, 5)), P.ultra, 110, 0.5 * aura, { open: true, fall: 1 })(c);
      c.restore();
    }

    if (stands) {
      const other = leg.map(([px, py, corner]) => [px + 34, py, corner]);
      body(c, smooth(other), DEEP, rim(open(other.slice(9)), P.g4, 26, 0.8 * lit, { open: true }));
      body(c, smooth(leg), SKIN, rim(open(leg.slice(0, 8)), P.ultra, 46, 0.9 * aura, { open: true }), rim(open(leg.slice(0, 8)), P.sky, 7, 0.8 * aura, { open: true }),
        rim(open(leg.slice(9)), P.g4, 40, 0.85 * lit, { open: true }), rim(open(leg.slice(10)), P.g3, 16, 0.85 * lit, { open: true }), fade(0, 6, 0, -60, DEEP, 0.7));
    } else {
      body(c, smooth(far), DEEP, rim(open(far.slice(1, 5)), P.g4, 60, 0.9 * lit, { open: true }), rim(open(far.slice(1, 4)), P.g3, 24, 0.9 * lit, { open: true }), rim(open(far.slice(3)), P.ultra, 60, 0.6 * aura, { open: true }));
    }

    upperPart((q) => {
      halo(q, keyAt[0] + 70, keyAt[1], 420, P.g3, 0.42 * lit, { grain: 0.4 }); // the light goes out to the front
      const turn = ([px, py]) => [headAt[0] + px * Math.cos(tilt) - py * Math.sin(tilt), headAt[1] + px * Math.sin(tilt) + py * Math.cos(tilt)];
      const nape = [turn([-70, 10]), turn([-46, 58]), back[0], back[1]];
      const throat = [turn([40, 60]), turn([4, 92]), front.at(-1), front.at(-2)];
      body(q, (p) => blob(p, [...nape, ...throat.toReversed()]), SKIN, rim(open(nape), P.ultra, 46, 0.9 * aura, { open: true }), rim(open(nape), P.sky, 11, 0.8 * aura, { open: true }), rim(open(throat), P.g4, 70, 0.9 * lit, { open: true }), rim(open(throat), P.g3, 34, 0.9 * lit, { open: true }));
      body(q, smooth(torso), SKIN, rim(open(back), P.ultra, 120, 0.9 * aura, { open: true }), rim(open(back), P.sky, 15, 0.85 * aura, { open: true }),
        rim(open(front), P.g4, 170, 0.95 * lit, { open: true, fall: 1.2 }), rim(open(front.slice(1, 5)), P.g3, 96, 0.95 * lit, { open: true }), rim(open(front.slice(1, 5)), P.g1, 14, 0.8 * lit, { open: true }),
        ...(up < 0.75 ? [[[230, -196], [120, -178], [40, -196]], [[236, -318], [130, -296], [30, -330]]].map((fold) => rim(open(fold), DEEP, 20, 0.85 * (1 - up), { open: true, fall: 1.2 })) : []));
      // the key, squeezed by the perspective
      q.save();
      q.translate(...keyAt);
      q.transform(0.36, m(-0.1, -0.12), m(-0.16, 0.1), 1, 0, 0);
      rewindKey(q, 0, 0, 330, { lit, press, t });
      q.restore();
      // head
      q.save();
      q.translate(...headAt);
      q.rotate(tilt);
      body(q, smooth(SKULL), SKIN, rim(open([...SKULL.slice(8), ...SKULL.slice(0, 2)]), P.blue, 42, 0.9 * aura, { open: true }), rim(open([...SKULL.slice(9), ...SKULL.slice(0, 2)]), P.sky, 12, 0.85 * aura, { open: true }),
        rim(open(SKULL.slice(2, 9)), P.g3, 40, 0.9 * lit, { open: true, fall: 1.8 }), rim(open(SKULL.slice(3, 8)), P.g1, 9, 0.8 * lit, { open: true }));
      const ear = [[-22, -24], [-4, -30], [6, -8], [-4, 18], [-18, 22]];
      body(q, smooth(ear), SKIN, rim(smooth(ear), P.blue, 9, 0.9), rim(open(ear.slice(1, 4)), P.g2, 7, 0.7 * lit, { open: true }));
      q.restore();
    });

    if (!stands) {
      body(c, smooth(thigh), SKIN, rim(open(thigh.slice(0, 4)), P.ultra, 80, 0.8 * aura, { open: true }), rim(open(thigh.slice(1, 4)), P.sky, 10, 0.6 * aura, { open: true }),
        rim(open(thigh.slice(3, 7)), P.g4, 84, 0.95 * lit, { open: true }), rim(open(thigh.slice(3, 6)), P.g3, 40, 0.95 * lit, { open: true }), rim(open(thigh.slice(3, 6)), P.g1, 8, 0.75 * lit, { open: true }));
      body(c, smooth(shin), SKIN, rim(open(shin.slice(5, 8)), P.g4, 40, 0.85 * lit, { open: true }), rim(open(shin.slice(6, 8)), P.g3, 12, 0.85 * lit, { open: true }), rim(open(shin.slice(1, 7)), P.ultra, 22, 0.8 * aura, { open: true }), rim(open(shin.slice(1, 8)), DEEP, 6, 1, { open: true }), fade(0, 8, 0, -50, DEEP, 0.7));
    }

    upperPart((q) => { // the arm on our side: shoulder and upper arm in the night, forearm and hand in the light of the key
      const shape = sleeve(bones, [104, 92, 74, 66, 58, 38]);
      const [turned, down] = HANDS[arm];
      const inner = shape.left; // towards the chest and the key
      body(q, smooth(shape.outline), SKIN, rim(open(shape.right.slice(3)), P.ultra, 84, 0.95 * aura, { open: true }), rim(open(shape.right.slice(4)), P.sky, 13, 0.7 * aura, { open: true }), rim(open([shape.outline[0], ...inner.slice(0, 8)]), P.g4, 34, 0.75 * lit, { open: true }),
        rim(open(inner.slice(5)), P.g4, 74, 0.95 * lit, { open: true }), rim(open(inner.slice(6)), P.g3, 38, 0.95 * lit, { open: true }), rim(open(inner.slice(8)), P.g1, 9, 0.8 * lit, { open: true }));
      hand(q, wrist[0], wrist[1], 300, { pose: 'offer', rot: turned, mirror: down, light: [-0.35, -1], warm: lit, aura, arm: 0 });
    });
  }, 0, flip);

  const palm = [wrist[0] + 112, wrist[1] - 34];
  return { key: place(keyAt), palm: place(palm), knee: stands ? [x, y - 0.25 * h] : [x + (flip ? -1 : 1) * 0.36 * h, y - 0.21 * h], head: place(headAt) };
}
