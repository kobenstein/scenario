// Your young self as pure golden light, from the side: she stands, runs, leaps and lands. The same body also lies on the ground as your crooked shadow, so the shadow can become her without a cut.
import { blob, clamp, form, halo, limb, mix, mixHex, P, prng, scaled } from '../../../../../bausatz/index.mjs';
import { body, fade, rim } from './grain.mjs';

// ── poses, looking to the right. Angles in radians: legs and arms from straight down (+ = forward), torso and head from upright (+ = forward) ──
// lift = height of the hips above standing · near and far = arm [upper, fore] and leg [thigh, shin] on our side and on the other · hem = [front, back] of the skirt · hair = how far it flies back
const POSES = {
  crooked: { lift: -24, torso: 0.62, curve: 0.5, head: 0.5, armN: [0.55, 1.05], armF: [-0.5, 0.2], legN: [0.16, -0.12], legF: [0.02, -0.16], hem: [0.12, -0.16], hair: 0, cane: 1 },
  stand: { lift: 0, torso: 0, curve: 0, head: 0, armN: [0.06, 0.2], armF: [-0.1, 0.1], legN: [0.05, -0.02], legF: [-0.05, -0.08], hem: [0.13, -0.15], hair: 0, cane: 0 },
  wake: { lift: 6, torso: -0.06, curve: -0.14, head: -0.18, armN: [-0.72, -0.5], armF: [0.78, 1.05], legN: [-0.12, -0.3], legF: [0.3, 0.12], hem: [0.5, -0.52], hair: 0.55, cane: 0 },
  crouch: { lift: -96, torso: 0.42, curve: 0.12, head: 0.02, armN: [-1.15, -0.75], armF: [-0.85, -0.5], legN: [0.98, -0.42], legF: [0.62, -0.62], hem: [0.6, -0.3], hair: 0.15, cane: 0 },
  runA: { lift: 14, torso: 0.2, curve: 0.02, head: -0.05, armN: [-0.95, 0.55], armF: [0.95, 2.3], legN: [1.02, 0.25], legF: [-0.72, -1.55], hem: [0.6, -0.62], hair: 0.6, cane: 0 },
  runB: { lift: 14, torso: 0.2, curve: 0.02, head: -0.05, armN: [0.95, 2.3], armF: [-0.95, 0.55], legN: [-0.72, -1.55], legF: [1.02, 0.25], hem: [0.6, -0.62], hair: 0.6, cane: 0 },
  push: { lift: 28, torso: 0.1, curve: -0.06, head: -0.14, armN: [1.4, 1.75], armF: [-1.25, -1.0], legN: [-0.62, -0.5], legF: [1.25, 0.5], hem: [0.72, -0.62], hair: 0.7, cane: 0 },
  leap: { lift: 40, torso: 0.1, curve: -0.2, head: -0.16, armN: [1.72, 1.92], armF: [-1.62, -1.86], legN: [-1.3, -1.52], legF: [1.42, 1.5], hem: [0.95, -1.32], hair: 1, cane: 0 },
  reach: { lift: 24, torso: 0.12, curve: -0.04, head: -0.02, armN: [1.3, 1.6], armF: [-1.5, -1.5], legN: [-0.9, -1.5], legF: [0.86, 0.62], hem: [0.72, -0.8], hair: 0.8, cane: 0 },
  land: { lift: -74, torso: 0.34, curve: 0.08, head: 0.02, armN: [0.75, 1.1], armF: [-1.0, -0.8], legN: [-0.42, -1.42], legF: [0.82, -0.3], hem: [0.55, -0.75], hair: 0.35, cane: 0 },
};
const between = (a, b, share) => {
  if (Array.isArray(a)) return a.map((value, i) => mix(value, b[i], share));
  return mix(a, b, share);
};
const poseOf = (pose) => {
  if (typeof pose === 'string') return POSES[pose];
  const [from, to, share] = pose;
  return Object.fromEntries(Object.keys(POSES.stand).map((name) => [name, between(poseOf(from)[name], poseOf(to)[name], share)]));
};
const go = ([x, y], angle, length) => [x + Math.sin(angle) * length, y + Math.cos(angle) * length];
/** The bones of a pose in body units: hips, spine (4 points up to the neck), shoulder, head, legs and arms */
const bonesOf = (p) => {
  const hips = [0, -(480 + p.lift)];
  const spine = [hips]; // the back as a bow of four points
  for (let i = 1; i <= 4; i++) spine.push(go(spine[i - 1], Math.PI - p.torso - p.curve * (i / 4 - 0.35) * 1.5, 82));
  const neck = spine[4];
  const shoulder = [mix(spine[3][0], neck[0], 0.55), mix(spine[3][1], neck[1], 0.55)];
  const lean = p.torso + p.curve * 0.95 + p.head;
  const leg = ([thigh, shin], far) => {
    const hip = [hips[0] + (far ? 10 : -4), hips[1] - 6];
    const knee = go(hip, thigh, 236);
    return { hip, knee, ankle: go(knee, shin, 212), shin };
  };
  return { hips, spine, neck, shoulder, lean, head: go(neck, Math.PI - lean * 0.85, 80), near: leg(p.legN, false), far: leg(p.legF, true) };
};
/** Where her back foot is in a pose, in body units from the ground under her hips, y negative = up. For a trail that hangs on it */
export const goldenFoot = (pose) => {
  const { near, far } = bonesOf(poseOf(pose));
  return near.ankle[0] < far.ankle[0] ? near.ankle : far.ankle;
};
const SPECKS = (() => {
  const random = prng(33);
  return Array.from({ length: 90 }, () => [random(), random(), random(), random()]);
})();

/**
 * golden(ctx, x, y, h, options): (x, y) = the ground under her hips, h = height of the upright body in px, looking to the right.
 *
 * pose    'stand' | 'wake' (stretches, chest and arms open) | 'crouch' (gathers itself) | 'runA' 'runB' (two halves of a stride) | 'push' (takes off) | 'leap' (hangs in the air, legs spread) | 'reach' (comes down) | 'land' | 'crooked' (old, with a cane) or between two: ['crouch', 'push', 0..1], nested as often as you like
 * gold    0 = a flat shadow in `dark` … 1 = gold with its own light · dark = '#hex' of the shadow
 * dust    0..1 = grains that fly off behind her, drift = [x, y] they are blown to in body units · glow 0..1 = halo · flip = true looks to the left · old 0..1 = short thin hair instead of the bob
 * basis   [[ax, ay], [bx, by]] = where body units to the right and up point to on the page, for a figure that lies on the ground as a shadow. Left out: upright
 */
export function golden(ctx, x, y, h, { t = 0, pose = 'stand', gold = 1, dark = '#0a0f33', dust = 0, drift = [-260, -40], glow = 1, flip = false, old = 0, basis = null, caneFoot = null } = {}) {
  const p = poseOf(pose);
  const share = clamp(gold);
  const step = Math.round(share * 12) / 12;
  const colour = (hex) => mixHex(dark, hex, step);
  const s = h / 1000;
  const paint = (c) => {
    const { hips, spine, neck, shoulder, lean, head, near, far: other } = bonesOf(p);
    const leg = ({ hip, knee, ankle, shin }, far) => {
      const pointed = clamp(-(ankle[1] + 60) / 120); // in the air the foot is stretched
      const flat = Math.PI / 2;
      const toe = go(ankle, mix(flat, shin + (shin > 0 ? 0.35 : 0.1), pointed), 66);
      const heel = go(ankle, mix(flat, shin, pointed) + Math.PI, 14);
      const tone = far ? P.g3 : P.g2;
      form(c, limb([hip, knee, ankle], [58, 42, 25], 16), colour(tone), share > 0.05 ? fade(ankle[0], ankle[1], knee[0], knee[1], P.g3, 0.7 * share) : null);
      form(c, limb([heel, ankle, toe], [20, 27, 17], 12), colour(tone));
    };
    const arm = ([upper, fore], far) => {
      const from = [shoulder[0] + (far ? 8 : -4), shoulder[1] + 24];
      const elbow = go(from, upper, 150);
      const wrist = go(elbow, fore, 132);
      const tip = go(wrist, fore, 58);
      form(c, limb([wrist, go(wrist, fore, 26), tip], [17, 19, 10], 10), colour(far ? P.g2 : P.g1));
      const sleeve = limb([from, elbow, wrist], [48, 43, 31], 16);
      const over = [[from, upper, 47], [elbow, (upper + fore) / 2, 43], [wrist, fore, 31]].map(([[px, py], angle, r]) => { // the edge that looks up
        const up = Math.sin(angle) >= 0 ? 1 : -1;
        return [px + Math.cos(angle) * r * up, py - Math.sin(angle) * r * up];
      });
      body(c, sleeve, colour(far ? P.g3 : P.g2), share > 0.05 && rim(sleeve, far ? P.g4 : P.g3, 15, 0.7 * share), share > 0.05 && rim((q) => blob(q, over, { close: false }), P.g0, 17, 0.85 * share, { open: true }));
    };

    if (glow > 0 && share > 0.02) halo(c, hips[0], hips[1] - 60, 760, '#d08a2c', 0.42 * glow * share, { grain: 0.42 });
    if (dust > 0) {
      for (const [a, b, d, e] of SPECKS) {
        const life = (a + t * (0.35 + 0.3 * d)) % 1;
        const [ox, oy] = [hips[0] - 60 + (b - 0.5) * 460, hips[1] - 120 + (d - 0.5) * 700];
        const r = (2.4 + 6 * e * e) * (1 - life * 0.6);
        c.save();
        c.globalAlpha *= dust * share * clamp(life * 8) * (1 - life) ** 0.8;
        c.fillStyle = e > 0.6 ? P.g1 : P.g2;
        c.fillRect(ox + drift[0] * life + 34 * Math.sin(life * 9 + a * 30) * life, oy + drift[1] * life + 120 * life * life, r, r);
        c.restore();
      }
    }

    arm(p.armF, true);
    leg(other, true);
    leg(near, false);

    // coat: chest, waist and a skirt that follows the legs a little late
    const flutter = 0.05 * Math.sin(t * 9) * p.hair;
    const waist = [mix(spine[1][0], spine[0][0], 0.2), spine[1][1]];
    const front = go([hips[0] + 30, hips[1] - 60], p.hem[0] + flutter, 292 + 30 * p.hair);
    const behind = go([hips[0] - 34, hips[1] - 60], p.hem[1] - flutter * 1.6, 300 + 90 * p.hair);
    const across = Math.atan2(neck[1] - hips[1], neck[0] - hips[0]) + Math.PI / 2; // to the front of the body
    const [fx, fy] = [Math.cos(across), Math.sin(across)];
    const off = ([px, py], d) => [px + fx * d, py + fy * d];
    const middle = [mix(front[0], behind[0], 0.5), Math.max(front[1], behind[1]) + 8 - Math.abs(p.hem[0] - p.hem[1]) * 60];
    const coat = [
      off(neck, 34), off(spine[3], 82), off(spine[2], 80), off(waist, 68), [mix(waist[0] + 70, front[0], 0.45), mix(waist[1], front[1], 0.45)], [...front, 1],
      [mix(front[0], middle[0], 0.55), mix(front[1], middle[1], 0.7) + 10 * Math.sin(t * 8) * p.hair], middle, [mix(behind[0], middle[0], 0.5), mix(behind[1], middle[1], 0.7) - 10 * Math.sin(t * 8) * p.hair],
      [...behind, 1], [mix(waist[0] - 74, behind[0], 0.45), mix(waist[1], behind[1], 0.45)], off(waist, -68), off(spine[2], -88), off(spine[3], -92), off(neck, -38),
    ];
    const coatPath = (q) => blob(q, coat, { k: 0.45 });
    body(c, coatPath, colour(P.g2), share > 0.05 && rim((q) => blob(q, coat.slice(5, 10), { close: false }), P.g3, 90, 0.85 * share, { open: true }), share > 0.05 && rim((q) => blob(q, coat.slice(9, 14), { close: false }), P.g1, 40, 0.75 * share, { open: true }),
      share > 0.05 && rim((q) => blob(q, coat.slice(0, 5), { close: false }), P.g0, 46, 0.95 * share, { open: true }));
    // hood on the back
    form(c, (q) => blob(q, [off(neck, 6), off(neck, -44), off(spine[3], -122 - 20 * p.hair), off(spine[3], -84), off(spine[3], -20)]), colour(P.g2), share > 0.05 ? fade(neck[0] - 130, neck[1] + 90, neck[0] - 40, neck[1], P.g3, 0.8 * share) : null);

    if (p.cane > 0.02) {
      const elbow = go([shoulder[0] - 4, shoulder[1] + 24], p.armN[0], 150);
      const grip = go(elbow, p.armN[1], 150);
      c.save();
      c.globalAlpha *= p.cane;
      form(c, limb([[grip[0] - 34, grip[1] - 6], [grip[0], grip[1] - 14], [grip[0] + 26, grip[1] - 4]], [9, 10, 9], 8), colour(P.g2));
      form(c, limb([grip, caneFoot ?? [grip[0] + 46, 0]], [9, 7]), colour(P.g2));
      c.restore();
    }
    arm(p.armN, false);

    // head and hair
    form(c, limb([go(neck, 0, 26), head], [40, 32], 6), colour(P.g3));
    scaled(c, ...head, 1, (q) => {
      form(q, (r) => blob(r, [[8, -62], [42, -48], [48, -18], [56, 4], [46, 19], [41, 50], [8, 54], [-20, 26], [-26, -4], [-20, -46]]), colour(P.g1), share > 0.05 ? fade(-30, 40, 40, -10, P.g3, 0.8 * share) : null);
      const fly = p.hair;
      const wave = Math.sin(t * 8) * 8 * fly;
      const bob = [[14, -34], [40, -44], [46, -66], [20, -90], [-24, -92], [-64, -66], [-80 - 20 * fly, -18 - 20 * fly], [mix(-78, -190, fly), mix(30, -30, fly) + wave], [mix(-52, -170, fly), mix(66, 16, fly) + wave], [mix(8, -92, fly), mix(60, 42, fly)], [mix(16, -20, fly), mix(20, 20, fly)], [2, -10]];
      const thin = [[14, -34], [42, -42], [46, -62], [20, -84], [-22, -86], [-62, -62], [-76, -20], [-70, 16], [-48, 40], [-14, 40], [4, 16], [6, -10]];
      const hair = bob.map((point, i) => between(point, thin[i], clamp(old)));
      body(q, (r) => blob(r, hair), colour(P.g2), share > 0.05 && rim((r) => blob(r, hair.slice(6, 11), { close: false }), P.g3, 40, 0.9 * share, { open: true }), share > 0.05 && rim((r) => blob(r, hair.slice(1, 7), { close: false }), P.g0, 20, 0.95 * share, { open: true }));
    }, lean * 0.75);
  };
  if (!basis) {
    scaled(ctx, x, y, s, paint, 0, flip);
    return;
  }
  ctx.save();
  const [[ax, ay], [bx, by]] = basis;
  ctx.transform(ax * s * (flip ? -1 : 1), ay * s * (flip ? -1 : 1), -bx * s, -by * s, x, y);
  paint(ctx);
  ctx.restore();
}
