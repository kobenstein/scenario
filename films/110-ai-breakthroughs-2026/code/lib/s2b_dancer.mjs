// The small robot that dances (2.35 to 2.38): nobody's model, a white body of rounded parts, dark joints, one narrow strip of light where the eyes would be.
//   dancer(ctx, x, y, h, { pose: danceAt(t, 0), l, r, strip, dark })   feet at (x, y), h px high
import { bk, circlePts, form, halo, limb, mix, rrPts, sh } from '../../../../bausatz/index.mjs';
import { put } from './s2b_parts.mjs';

const SHELL = { base: '#cfd6dc', light: '#ffffff', dark: '#56607e' };
const JOINT = '#28304c';
export const STRIP = '#8ff0ff';

/** Every pose: hip [x, y] off its place, tilt of the chest, tilt of the head, feet, hands (units of the body, 1000 = its height), bends of the elbows */
const BASE = { hip: [0, 0], tilt: 0, head: 0, feet: [[-62, 0], [62, 0]], hands: [[-190, -470], [190, -470]], bends: [1, -1] };
export const POSES = {
  still: BASE,
  // arms like a small Egyptian, one up, one down, then the other way round
  left: { hip: [-46, 34], tilt: -0.1, head: 0.2, feet: [[-96, 0], [84, 0]], hands: [[-306, -960], [262, -560]], bends: [-1, 1] },
  right: { hip: [46, 34], tilt: 0.1, head: -0.2, feet: [[-84, 0], [96, 0]], hands: [[-262, -560], [306, -960]], bends: [-1, 1] },
  kick: { hip: [-26, 10], tilt: 0.16, head: 0.1, feet: [[-54, 0], [228, -170]], hands: [[-318, -780], [250, -930]], bends: [-1, 1] },
  kickBack: { hip: [26, 10], tilt: -0.16, head: -0.1, feet: [[-228, -170], [54, 0]], hands: [[-250, -930], [318, -780]], bends: [-1, 1] },
  squat: { hip: [0, 116], tilt: 0, head: 0, feet: [[-150, 0], [150, 0]], hands: [[-318, -700], [318, -700]], bends: [1, -1] },
  // folded up in the box: only the head is as high as the rim
  crouch: { hip: [0, 380], tilt: 0, head: 0, feet: [[-100, 0], [100, 0]], hands: [[-120, -470], [120, -470]], bends: [1, -1] },
};
export const mixDance = (a, b, u) => {
  const pair = (p, q) => p.map((v, i) => mix(v, q[i], u));
  return { hip: pair(a.hip, b.hip), tilt: mix(a.tilt, b.tilt, u), head: mix(a.head, b.head, u), feet: a.feet.map((f, i) => pair(f, b.feet[i])), hands: a.hands.map((f, i) => pair(f, b.hands[i])), bends: pair(a.bends, b.bends) };
};
const STEPS = ['left', 'right', 'left', 'kick', 'right', 'left', 'squat', 'kickBack'];
export const BEAT = 0.5;
/** The dance: every half second a new pose, it snaps into it and stands. since = second at which it begins */
export function danceAt(t, since = 0, beat = BEAT) {
  const n = Math.max(0, (t - since) / beat);
  const i = Math.floor(n);
  const pose = (k) => (k < 0 ? POSES.still : POSES[STEPS[k % STEPS.length]]);
  const u = bk(Math.min(1, (n - i) / 0.62), 1.5);
  const next = mixDance(pose(i - 1), pose(i), u);
  const hop = 26 * Math.sin(Math.PI * Math.min(1, (n - i) / 0.5));
  return { ...next, hip: [next.hip[0], next.hip[1] - hop * 0.6] };
}
function knee([ax, ay], [bx, by], one, two, bend) {
  const [dx, dy] = [bx - ax, by - ay];
  const long = Math.min(Math.hypot(dx, dy), one + two - 1) || 1;
  const angle = Math.atan2(dy, dx) + bend * Math.acos(Math.max(-1, Math.min(1, (one * one + long * long - two * two) / (2 * one * long))));
  return [ax + one * Math.cos(angle), ay + one * Math.sin(angle)];
}
const turned = ([x, y], a, [cx, cy]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)];

/** l, r 0..1 = light from the left and from the right, strip 0..1 = how bright its strip is, flat = one colour, for shadows · tone = its shells in another light · arms: false = somebody else draws them */
export function dancer(ctx, x, y, h, { pose = BASE, l = 1, r = 0.2, strip = 1, flat = null, tone = SHELL, arms = true } = {}) {
  put(ctx, x, y, h / 1000, (c) => {
    const [hx, hy] = [pose.hip[0], -452 + pose.hip[1]];
    const shell = (path, x0, x1, more = []) => (flat ? form(c, path, flat) : form(c, path, tone.base, sh(x1, 0, mix(x1, x0, 0.62), 0, tone.dark, 0.9 * (1 - 0.6 * r)), sh(x0, 0, mix(x0, x1, 0.6), 0, tone.light, 0.95 * l), ...(r > 0.3 ? [sh(x1, 0, mix(x1, x0, 0.4), 0, tone.light, r)] : []), ...more));
    const part = (points, radii) => { const xs = points.map(([v]) => v); const wide = Math.max(...radii); shell(limb(points, radii, 24), Math.min(...xs) - wide, Math.max(...xs) + wide); };
    const dot = ([px, py], radius) => form(c, circlePts(px, py, radius, 20), flat ?? JOINT);
    // legs
    [-1, 1].forEach((side, i) => {
      const hip = [hx + side * 56, hy + 26];
      const [fx, fy] = pose.feet[i];
      const ankle = [fx, fy - 46];
      const k = knee(hip, ankle, 206, 206, side > 0 ? -1 : 1);
      dot(hip, 40);
      part([hip, k], [42, 36]);
      part([k, ankle], [37, 29]);
      dot(k, 27);
      dot(ankle, 22);
      shell(rrPts(fx - 44 + side * 10, fy - 40, 88, 42, 19, 40), fx - 44, fx + 54);
    });
    // chest and arms turn together
    const at = (p) => turned([p[0] + hx, p[1]], pose.tilt, [hx, hy]);
    const sink = pose.hip[1];
    c.save();
    c.translate(hx, hy);
    c.rotate(pose.tilt);
    c.translate(-hx, -hy);
    shell(rrPts(hx - 84, -500 + sink, 168, 96, 40, 60), hx - 84, hx + 84);
    if (!flat) form(c, rrPts(hx - 58, -528 + sink, 116, 46, 16, 40), JOINT);
    shell(rrPts(hx - 112, -806 + sink, 224, 296, 74, 90), hx - 112, hx + 112, [sh(0, -500 + sink, 0, -640 + sink, tone.dark, 0.6)]);
    if (!flat) form(c, limb([[hx - 50, -600 + sink], [hx + 50, -600 + sink]], [5, 5], 8), tone.dark);
    form(c, rrPts(hx - 26, -838 + sink, 52, 60, 14, 30), flat ?? JOINT);
    c.save();
    c.translate(hx, -826 + sink);
    c.rotate(pose.head);
    shell(rrPts(-92, -174, 184, 168, 74, 80), -92, 92);
    form(c, rrPts(-74, -132, 148, 76, 36, 60), flat ?? '#10182c');
    if (!flat && strip > 0) {
      halo(c, 0, -94, 170, STRIP, 0.6 * strip, { flat: 0.5, grain: 0.15 });
      form(c, rrPts(-54, -101, 108, 13, 6, 30), STRIP, sh(0, -104, 0, -90, '#ffffff', 0.7));
    }
    c.restore();
    c.restore();
    if (arms) [-1, 1].forEach((side, i) => {
      const shoulder = at([side * 128, -752 + sink]);
      const hand = [pose.hands[i][0] + hx, pose.hands[i][1] + sink];
      const elbow = knee(shoulder, hand, 158, 158, pose.bends[i]);
      dot(shoulder, 42);
      part([shoulder, elbow], [37, 30]);
      part([elbow, hand], [31, 25]);
      dot(elbow, 23);
      shell(circlePts(...hand, 36, 30), hand[0] - 36, hand[0] + 36);
      shell(limb([hand, [hand[0] - side * 34, hand[1] - 26]], [15, 12], 10), hand[0] - 40, hand[0] + 40);
    });
  });
}
/** Where the strip of light lies, for ways into the next picture: [x, y, width] */
export function stripAt(x, y, h, pose) {
  const k = h / 1000;
  const [hx, hy] = [pose.hip[0], -452 + pose.hip[1]];
  const neck = turned([hx, -826 + pose.hip[1]], pose.tilt, [hx, hy]);
  const eye = turned([neck[0], neck[1] - 94], pose.tilt + pose.head, neck);
  return [x + eye[0] * k, y + eye[1] * k, 108 * k, pose.tilt + pose.head];
}
/** Only the strip, hanging in the dark: a small bar with its shine */
export function stripAlone(ctx, [x, y, wide, turn = 0], a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  halo(ctx, x, y, wide * 2.1, STRIP, 0.6, { flat: 0.6, grain: 0.2 });
  put(ctx, x, y, wide / 108, (c) => form(c, rrPts(-54, -7, 108, 14, 6, 30), '#c9f8ff'), turn);
  ctx.restore();
}
