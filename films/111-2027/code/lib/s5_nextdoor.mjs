// 5.32 to 5.35 · Next door. The football in his arm has become the bundle in the arm of the mother, at the warm corner window of the old clinic, and the floodlight is the lamp of the building site next to it.
// From below a beam comes up, and on its end sits Kyle. It stops exactly at the height of the window: he took the job next door. The tiny hand waves, he waves back.
// Then the camera goes straight back. The beam carries him up, storey by storey, he stays the orange dot at the top. After 26 storeys the crane sets the cab on it: it is the tower.
import { blob, clamp, even, form, glide, H, halo, limb, mix, mixHex, morph, P, rgba, s2, scaled, sh, spline, trace, W, words } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE, wave } from '../../../../bausatz/hands.mjs';
import { SHOE_SIDE } from '../../../../bausatz/person-parts.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { body, LEFT, RIGHT } from './s5_body.mjs';
import { ballOnScreen } from './s5_coach.mjs';
import { crown, lastBeams, storeysCounted } from './s5_crown.mjs';
import { horizon, hours } from './s5_land.mjs';
import { alley, around, craneMast, depthOf, EYE, FLOOR, hourAt, newBuilding, nextEye, nextPlan, oldClinic, STEEL, STOREY, storeysAt, tarpaulin, WINDOW } from './s5_newbuilding.mjs';
import { bank, football, grownFrom, hardHat, softly, tube } from './s5_steel.mjs';
import { byDay, cot, deepen, jersey, littleCap, MOM, ringGlow, step } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
const MOTHER = { x: -0.62, z: 0.45, h: 1.78 };
const HIM = { x: 1.42, h: 1.96 };
const SEAT = 4 * STOREY; // the upper edge of his beam when it has arrived
const BEAM = { right: 8.3, high: 0.42, ropes: [2.4, 7], hook: 5.6 };
const LAMP = { x: 7.49, y: 19.46, z: 11.5, wide: 1.4 }; // where the floodlight of the football field stood on the screen

// ── the bundle ──
const BALL = () => { const pts = []; const curve = (a, b, c, d) => { for (let i = 0; i < 12; i++) { const u = i / 12; const v = 1 - u; pts.push([0, 1].map((n) => v ** 3 * a[n] + 3 * v * v * u * b[n] + 3 * v * u * u * c[n] + u ** 3 * d[n])); } }; curve([-50, 0], [-36, -30], [-16, -31], [0, -31]); curve([0, -31], [16, -31], [36, -30], [50, 0]); curve([50, 0], [36, 30], [16, 31], [0, 31]); curve([0, 31], [-16, 31], [-36, 30], [-50, 0]); return pts; };
const CLOTH = [[-124, 6], [-112, -24], [-76, -52], [-22, -72], [34, -78], [80, -66], [104, -36], [112, 4], [101, 36], [52, 57], [-20, 60], [-78, 48], [-115, 29]];
/** The cloth is wrapped twice round him, as in the crib of 5.01: [the edge of the layer, on which side of its way it lies, the corners that close it outside the bundle]. The second lies on top */
const WRAPS = [[[[118, 40], [72, 12], [18, -24], [-26, -94]], -1, [[-150, -94], [-150, 90], [118, 90]]], [[[96, -84], [50, -50], [6, 2], [-22, 84]], 1, [[-150, 84], [-150, -94]]]];
/** A line beside a line: so many units to the side of its way */
const beside = (points, far) => points.map(([x, y], i) => { const [[ax, ay], [bx, by]] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]]; const long = Math.hypot(bx - ax, by - ay) || 1; return [x - (far * (by - ay)) / long, y + (far * (bx - ax)) / long]; });
/** He lies on her forearm, his head in her hand: that is how one holds a football. (0, 0) = the middle, units of the body. share 0..1 = how much the football has become a bundle already, long = the length of the ball, waves 0..1 = his hand is out */
function bundle(c, share, long, t, { l = 0.9, r = 0.5, waves = 0 } = {}) {
  const tilt = 0.2;
  if (share < 1) football(c, 0, 0, long, tilt, { roll: 0.25 + TURN * 2, l: 0.25, r: 1 });
  if (share <= 0) return;
  const there = s2(clamp(share * 4));
  const breath = 1.6 * Math.sin(2.6 * t);
  const cap = s2(clamp((share - 0.4) / 0.6));
  c.save();
  c.rotate(tilt);
  if (cap > 0) littleCap(c, mix(40, 114, cap), mix(0, -28, cap), 50 * cap, { l, r });
  if (waves > 0) arm(c, t, waves);
  c.globalAlpha *= there;
  const shape = morph(even(BALL().map(([x, y]) => [(x * long) / 100, (y * long) / 100]), 120), even(CLOTH.map(([x, y]) => [x, y < 0 ? y - breath : y]), 120), s2(share));
  const [base, lit, dark] = [step('#a5552f', '#f6e7c8', share), step('#ffb676', '#fffdf0', share), step('#4f2138', '#cf9a72', share)];
  const light = [sh(-20, 88, 14, -4, dark, 0.95), sh(-120, -60, -30, -14, lit, 0.95 * l), sh(130, -70, 56, -18, step('#ffb676', '#dfe6ff', share), 0.8 * r)];
  form(c, shape, base, ...light, (q) => {
    if (cap <= 0) return;
    q.globalAlpha *= cap;
    for (const [edge, side, corners] of WRAPS) {
      const line = spline(edge, 10);
      const along = (far, wide) => limb(beside(line, side * far), [wide, wide], 34);
      form(q, along(-5, 6), rgba('#9a6260', 0.36)); // it throws a little shadow on the layer under it
      form(q, [...line, ...corners], base, ...light);
      form(q, along(1.6, 1.8), rgba('#fffdf0', 0.8));
      form(q, along(10, 3), '#4fae98');
      form(q, along(19, 2.3), '#7f9fe0');
    }
  });
  c.restore();
}
/** His own small arm, out of the cloth, and her fingers move it */
const TINY = { ...CAST.child, skin: ['#e3b18a', '#ffe9c6', '#a86f5c'] };
const waving = (t) => 0.32 * Math.sin(9.5 * t);
const ARM = { from: [30, -56], long: 70 };
const handOf = (t, share) => { const a = -Math.PI / 2 + 0.24 + waving(t) * share; return [ARM.from[0] + ARM.long * share * Math.cos(a), ARM.from[1] + ARM.long * share * Math.sin(a), a]; };
function arm(c, t, share) {
  const [x, y, a] = handOf(t, share);
  form(c, limb([[ARM.from[0], ARM.from[1] + 20], [mix(ARM.from[0], x, 0.55), mix(ARM.from[1], y, 0.55)], [mix(ARM.from[0], x, 0.8), mix(ARM.from[1], y, 0.8)]], [17, 15, 13], 16), '#4fae98', sh(ARM.from[0] - 26, 0, ARM.from[0] + 4, 0, '#c9ffe9', 0.8));
  hand(c, x, y, 40 * share, { side: 'right', look: TINY, pose: POSE.spread, yaw: 10, pitch: 4, roll: (a * 180) / Math.PI + 90, l: 0.9, r: 0.5, shade: 0.5, plain: true });
}

// ── the room behind the corner window ──
/** Both panes as one shape. As soon as we stand to the left of the corner one sees only the front one */
function opening(see) {
  const { left, sill, top, deep } = WINDOW;
  const at = (x, y, z) => see([x, y, z]).slice(0, 2);
  return [at(left, top, 0), at(0, top, 0), ...(see.at[0] > 0.02 ? [at(0, top, deep), at(0, sill, deep)] : []), at(0, sill, 0), at(left, sill, 0)];
}
const motherAt = (see) => { const [x, y, k] = see([MOTHER.x, FLOOR, MOTHER.z]); return [x, y, MOTHER.h * k]; };
const IN_ARM = [84, -668];
function mother(ctx, see, t, p, share, long) {
  const at = motherAt(see);
  const sees = smooth(p.job + 0.1, p.next, t); // she looks up when he comes
  const waves = smooth(p.door + 0.25, p.close + 0.1, t);
  const rocks = Math.sin(1.7 * t);
  const units = (draw) => scaled(ctx, at[0], at[1], at[2] / 1000, draw);
  const [mx, my] = [IN_ARM[0] + 3 * rocks, IN_ARM[1] + 2 * Math.cos(1.7 * t)];
  const [hx, hy] = handOf(t, 1);
  const [tx, ty] = [mx + hx * Math.cos(0.2) - hy * Math.sin(0.2), my + hx * Math.sin(0.2) + hy * Math.cos(0.2)];
  const she = { t, look: MOM, hair: 'bun', angle: RIGHT, lean: 0.03 * rocks, tip: mix(-0.24, 0.02, sees), l: 1, r: 0.45, shade: 0.75, sun: [-0.8, -0.55], shine: 1, rim: 0.2, size: 106 };
  const far = { at: [mix(150, tx - 6, waves), mix(-640, ty + 30, waves)], bend: -1, pose: mixPose(POSE.rest, POSE.pinch3, waves), turned: { yaw: mix(20, 14, waves), pitch: 4, roll: mix(84, 40, waves) } };
  const near = { at: [178 + 3 * rocks, -592], elbow: [-52, -594], pose: mixPose(POSE.rest, POSE.bowl, 0.6), turned: { yaw: 150, pitch: 6, roll: 74 } };
  body(ctx, ...at, { ...she, legs: false, left: far, right: { hidden: true } });
  units((c) => { c.translate(mx, my); bundle(c, share, long, t, { waves }); });
  body(ctx, ...at, { ...she, parts: 'arms', left: { hidden: true }, right: near });
}
function room(ctx, see, t, p, share, long) {
  const shape = opening(see);
  const [, , k] = see([0, FLOOR, 0]);
  ctx.save();
  ctx.beginPath();
  trace(ctx, shape);
  ctx.clip();
  const [lx, ly, lk] = see([-2.5, FLOOR + 1.96, 4]);
  const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 3.6 * lk);
  for (const [at, colour] of [[0, '#ffe3a6'], [0.2, '#ffc97e'], [0.5, '#f0a060'], [0.8, '#cf7550'], [1, '#a0524e']]) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(-80, -80, W + 160, H + 160);
  if (k > 26) {
    const wall = (x0, x1, y0, y1) => [[x0, y1], [x1, y1], [x1, y0], [x0, y0]].map(([x, y]) => see([x, FLOOR + y, 4.1]).slice(0, 2));
    form(ctx, wall(-6, 0, 0, 0.98), '#b5624e', sh(lx, ly, lx + 2.6 * lk, ly + 0.8 * lk, '#ffb468', 0.8), sh(0, see([0, FLOOR, 4])[1], 0, see([0, FLOOR + 0.9, 4])[1], '#7c3a52', 0.7));
    form(ctx, wall(-6, 0, 0.98, 1.05), '#ffd59a');
    form(ctx, (c) => c.arc(lx, ly, 0.13 * lk, 0, TURN), '#fffdf0');
    halo(ctx, lx, ly, 1.5 * lk, '#ffd98e', 0.95, { flat: 0.2, grain: 0.2 });
    const [cx, cy, ck] = see([-2.05, FLOOR + 0.98, 2.4]);
    cot(ctx, cx, cy, (1.02 * ck) / 250, { t, bundle: 0, l: 0.6, r: 0.4, top: 1 });
    mother(ctx, see, t, p, share, long);
    // the tiny jersey hangs in the window
    const [jx, jy, jk] = see([-1.0, WINDOW.top - 0.13, 0.12]);
    const [, up] = see([-1.0, WINDOW.top, 0.12]);
    form(ctx, limb([[jx - 0.045 * jk, jy], [jx, up], [jx + 0.045 * jk, jy]], [0.004 * jk, 0.004 * jk, 0.004 * jk], 12), '#5a3040');
    jersey(ctx, jx, jy, 0.215 * jk, { back: true, l: 0.5, r: 0.7, top: 0.3, tilt: 0.05 * Math.sin(1.3 * t), sway: 0.4 * Math.sin(1.3 * t - 0.5) });
    // what is mirrored in the glass
    const [gx, gy] = see([-1.25, WINDOW.top, 0]);
    form(ctx, (c) => { for (const [x, w] of [[0.78, 0.13], [0.98, 0.05]]) { c.moveTo(gx + x * k, gy - 10); c.lineTo(gx + (x + w) * k, gy - 10); c.lineTo(gx + (x + w - 0.62) * k, gy + 1.3 * k); c.lineTo(gx + (x - 0.62) * k, gy + 1.3 * k); c.closePath(); } }, null, sh(0, gy, 0, gy + 1.0 * k, '#fff6df', 0.4));
  } else { // from far away: she is a dark spot in the light
    const [x, y, hk] = see([MOTHER.x, FLOOR, 0.45]);
    form(ctx, limb([[x, y - 0.6 * hk], [x, y - 1.3 * hk]], [0.2 * hk, 0.17 * hk], 8), MOM.coat[0]);
    form(ctx, (c) => c.arc(x + 0.02 * hk, y - 1.62 * hk, 0.12 * hk, 0, TURN), MOM.hair);
  }
  ctx.restore();
}
/** Frame, sill and the post at the corner */
function frame(ctx, see, h) {
  const { left, sill, top, deep } = WINDOW;
  const at = (x, y, z = 0) => see([x, y, z]).slice(0, 2);
  const [, , k] = see([0, FLOOR, 0]);
  const bar = (x0, x1, y0, y1) => [at(x0, y1), at(x1, y1), at(x1, y0), at(x0, y0)];
  const tones = ['#39429e', '#ffcf8e', '#1b2168'];
  if (see.at[0] > 0.02) {
    form(ctx, [at(0, top + 0.06), at(0, top + 0.06, deep + 0.06), at(0, top, deep + 0.06), at(0, top)], tones[0]);
    form(ctx, [at(0, sill, 0), at(0, sill, deep + 0.06), at(0, sill - 0.09, deep + 0.06), at(0, sill - 0.09)], tones[0], sh(0, Math.min(at(0, sill)[1], at(0, sill, deep + 0.06)[1]) - 4, 0, at(0, sill - 0.09)[1], tones[1], 0.7));
    form(ctx, [at(0, top, deep), at(0, top, deep + 0.07), at(0, sill, deep + 0.07), at(0, sill, deep)], tones[0]);
  }
  form(ctx, bar(left - 0.07, 0.03, top, top + 0.07), tones[0], sh(0, at(0, top)[1] + 3, 0, at(0, top + 0.05)[1], tones[1], 0.55));
  form(ctx, bar(left - 0.07, left, sill, top), tones[0], sh(at(left, 0)[0] + 3, 0, at(left - 0.05, 0)[0], 0, tones[1], 0.6));
  form(ctx, bar(-0.035, 0.035, sill, top), tones[0], sh(at(-0.045, 0)[0], 0, at(0.01, 0)[0], 0, tones[1], 0.8), sh(at(0.045, 0)[0], 0, at(0, 0)[0], 0, tones[2], 0.6));
  form(ctx, bar(left - 0.13, 0.07, sill - 0.1, sill), tones[0], sh(0, at(0, sill)[1] - 0.02 * k, 0, at(0, sill - 0.07)[1], tones[1], 0.95), sh(0, at(0, sill - 0.12)[1], 0, at(0, sill - 0.04)[1], tones[2], 0.7));
  if (k > 24) return;
  const [x, y] = at(0.5 * left, 0.5 * (sill + top)); // from far away the light around it
  halo(ctx, x, y, 26 + 2.2 * k, '#ffb45a', mix(0.55, 1, h.dusk), { flat: 0.2, grain: 0 });
}

// ── Kyle on his beam ──
/** The upper edge of his beam: it comes from below, stops at the window, and later goes up with the building */
const seatAt = (t, p) => {
  const after = Math.max(0, t - p.next - 0.06);
  return SEAT + glide(t, [[p.job - 0.55, -2.9], [p.next - 0.2, -0.16], [p.next + 0.06, 0]]) + 0.035 * Math.exp(-6 * after) * Math.sin(17 * after) + STOREY * (Math.max(4, storeysAt(t, p)) - 4);
};
/** Both legs hang over the end of the beam. He looks to the left */
function hanging(c, look, t) {
  for (const far of [true, false]) {
    const swing = 0.09 * Math.sin(2.1 * t + (far ? 1.9 : 0)) + (far ? 0.12 : -0.02);
    const [hip, knee] = [[far ? 0 : 6, far ? -506 : -496], [far ? -246 : -232, far ? -506 : -494]];
    const a = Math.PI / 2 + 0.08 + swing;
    const ankle = [knee[0] + 214 * Math.cos(a), knee[1] + 214 * Math.sin(a)];
    const [base, lit, dark] = look.legs;
    const tone = far ? mixHex(base, dark, 0.65) : base;
    scaled(c, ankle[0] + 26 * Math.cos(a), ankle[1] + 26 * Math.sin(a), 1, (q) => { q.translate(0, 14); form(q, (z) => blob(z, SHOE_SIDE.map(([x, y, corner]) => [-x, y - 4, corner])), '#7a4a3a', sh(-60, -30, -10, -20, '#ffcf9a', far ? 0.3 : 0.8), sh(10, 8, 0, -30, '#33193a', 0.7)); }, a - Math.PI / 2 - 0.16);
    const [mx, my] = [mix(knee[0], ankle[0], 0.5), mix(knee[1], ankle[1], 0.5)];
    const across = (from, to, colour, alpha) => sh(mx - from * Math.sin(a), my + from * Math.cos(a), mx - to * Math.sin(a), my + to * Math.cos(a), colour, alpha); // light and shadow run along the shin, however it swings
    form(c, limb([knee, [mx + 5, my], ankle], [49, 42, 33], 30), tone, across(56, 10, lit, far ? 0.35 : 0.8), across(-56, -6, dark, 0.8));
    form(c, limb([hip, [mix(hip[0], knee[0], 0.5), mix(hip[1], knee[1], 0.5) - 5], knee], [66, 58, 50], 30), tone, sh(0, hip[1] - 72, 0, hip[1] - 24, lit, far ? 0.2 : 0.55), sh(0, hip[1] + 66, 0, hip[1] + 6, dark, 0.85));
  }
}
const STRAP = ['#2f9fc4', '#d4f6ff', '#12507c'];
function harness(c) {
  const strap = (points, r = 9) => form(c, limb(points, points.map(() => r), 24), STRAP[0], sh(-90, 0, -10, 0, STRAP[1], 0.7), sh(90, 0, 20, 0, STRAP[2], 0.6));
  strap([[-20, -806], [-6, -720], [4, -640], [6, -566]]);
  strap([[-64, -574], [0, -562], [64, -574]], 10);
  form(c, (q) => { q.arc(58, -704, 12, 0, TURN); q.arc(58, -704, 6.5, 0, TURN, true); }, '#dfe6ff', sh(76, -704, 54, -704, '#7f88cc', 0.8));
  strap([[-8, -724], [34, -716], [58, -704]], 6);
}
/** He sits on the end of the highest beam, from the window up to the last storey. The farther away we are, the larger he is drawn: he has to stay the orange dot that everybody finds */
export function rider(ctx, see, t, p, h) {
  const seat = seatAt(t, p);
  const at = (x, y, z = 0) => see([x, y, z]);
  const [, top, k] = at(0, seat);
  const [x0] = at(STEEL.left, seat);
  if (top - 2 * k > H + 60 || top < -120) return;
  const close = k > 34;
  const x1 = Math.min(at(BEAM.right, seat)[0], W + 80);
  const swings = 0.012 * Math.sin(2.2 * t) * (1 - smooth(p.next, p.next + 0.4, t));
  // the two ropes and the hook. When all floors stand, the crane needs its hook for the cab
  const free = smooth(p.count + 0.35, p.count + 0.85, t) ** 2;
  if (free < 1) {
    const up = 34 * k * free;
    const hook = at(4.7, seat + BEAM.hook);
    form(ctx, (c) => { for (const x of BEAM.ropes) { const [rx, ry] = at(x, seat); const w = Math.max(0.7, 0.012 * k); c.moveTo(rx - w, ry - up); c.lineTo(hook[0] - w, hook[1] - up); c.lineTo(hook[0] + w, hook[1] - up); c.lineTo(rx + w, ry - up); c.closePath(); } c.rect(hook[0] - Math.max(0.7, 0.016 * k), -80, Math.max(1.4, 0.032 * k), Math.max(0, hook[1] - up + 80)); }, close ? '#8f97dc' : hours(h, '#6a72c4', '#4a55b0', '#33307c'));
  }
  const big = mix(1, 2.2, smooth(70, 18, k));
  const place = (() => { const [x, y] = at(HIM.x, seat); return [x, y + 0.432 * HIM.h * big * k, HIM.h * big * k]; })();
  if (k < 60 && h.dusk > 0.01) halo(ctx, place[0], place[1] - 0.62 * place[2], 0.8 * place[2], '#ff9a4a', 0.45 * h.dusk * smooth(60, 30, k), { flat: 0.7, grain: 0 });
  // the beam itself
  const low = top + BEAM.high * k;
  form(ctx, [[x0, top], [x1, top], [x1, low], [x0, low]], hours(h, '#4c54ac', '#5c68c4', '#4a4298'), sh(0, low + 4, 0, mix(low, top, 0.7), hours(h, '#20266e', '#3a4498', '#28246c'), 0.85), sh(x0 - 4, 0, x0 + 0.5 * k, 0, '#ffb878', 0.75 * h.dusk));
  if (close) {
    form(ctx, (c) => { c.rect(x0 - 0.012 * k, top, x1 - x0, 0.052 * k); c.rect(x0 - 0.012 * k, low - 0.052 * k, x1 - x0, 0.052 * k); }, '#8a92e0', sh(x0 - 0.02 * k, 0, x0 + 0.9 * k, 0, '#ffd9a4', 0.9), sh(x1, 0, x0 + 0.9 * k, 0, '#e8edff', 0.7));
    form(ctx, (c) => { for (const [bx, by] of [[0.16, 0.16], [0.16, 0.27], [0.27, 0.16], [0.27, 0.27]]) { c.moveTo(x0 + bx * k + 0.017 * k, top + by * k); c.arc(x0 + bx * k, top + by * k, 0.017 * k, 0, TURN); } }, '#171c58');
  }
  // his line runs to the column
  const link = [place[0] + (58 * place[2]) / 1000, place[1] - (704 * place[2]) / 1000];
  const [ax, ay] = at(STEEL.first - 0.12, seat + mix(1.72, 0.45, smooth(p.stories - 0.5, p.stories, t)));
  const thin = close ? 2.4 : Math.max(0.8, 0.045 * k);
  form(ctx, limb(spline([link, [mix(link[0], ax, 0.45), Math.max(link[1], ay) + 0.16 * k], [ax, ay]], 14), [thin, thin], 40), '#f4c25a', sh(0, link[1] - 20, 0, link[1] + 60, '#fff3c8', 0.6));
  // first he greets the two at the window, at the very top he greets the tower
  const greets = Math.max(smooth(p.close - 0.12, p.close + 0.26, t) * (1 - smooth(p.goes + 1.7, p.goes + 2.2, t)), smooth(p.lands + 0.3, p.lands + 0.62, t));
  const w = t < p.count ? wave(t, { from: p.close + 0.1, to: p.goes + 1.8, speed: 2, wide: 19 }) : wave(t, { from: p.lands + 0.45, to: p.end + 1, speed: 2, wide: 19 });
  const turns = smooth(p.stories + 0.05, p.stories + 0.5, t);
  const look = byDay(CAST.kyle, depthOf(h), 16);
  const he = { t, look, short: 1, angle: LEFT, head: 1.25 * turns, lean: 0.05, tip: 0.05 * greets + 0.3 * turns, l: 1, r: 0.8, shade: 0.8, sun: [-0.85, -0.35], shine: 1, rim: 0.2, wide: [55, 51, 34], size: 126, legs: false, hat: (c, looks) => { c.scale(looks < 0 ? -1 : 1, 1); hardHat(c, { l: 1, r: 1 }); } };
  const right = { on: greets, at: [-176, -930], bend: 1, free: 1, pose: w.pose, turned: { yaw: 44, pitch: 4, roll: -8 + w.roll } };
  const left = { at: [58, -452], elbow: [86, -612], pose: mixPose(POSE.rest, POSE.hook, 0.35), turned: { yaw: 178, pitch: 6, roll: 186 } };
  ctx.save();
  ctx.translate(place[0], place[1]);
  ctx.rotate(swings);
  ctx.translate(-place[0], -place[1]);
  body(ctx, ...place, { ...he, parts: 'arms', right, left: { hidden: true } });
  scaled(ctx, place[0], place[1], place[2] / 1000, (c) => hanging(c, look, t));
  body(ctx, ...place, { ...he, parts: 'body' });
  scaled(ctx, place[0], place[1], place[2] / 1000, harness);
  body(ctx, ...place, { ...he, parts: 'arms', left, right: { hidden: true } });
  ctx.restore();
}
/** The lamp of the site stands on the floor behind him. In front of the football field it was the same one */
function workLamp(ctx, see, h) {
  const [x, y, k] = see([LAMP.x, LAMP.y, LAMP.z]);
  const [, foot] = see([LAMP.x, SEAT, LAMP.z]);
  const on = 1 - smooth(0.2, 0.7, 1 - h.night);
  if (k < 8) return;
  const [left, edge] = see([1.6, SEAT, 2.2]);
  const deck = [see([1.5, SEAT, 13]), see([STEEL.right, SEAT, 13]), see([STEEL.right, SEAT, 2.2]), see([1.5, SEAT, 2.2])].map((point) => point.slice(0, 2));
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, deck, null, sh(x, foot - 0.4 * k, x - 5.4 * k, foot, '#ffe9c4', 0.75 * on, 1.6)); // the light lies on the floor
  form(ctx, [[x - 0.66 * k, y + 0.1 * k], [mix(left, x, 0.12), mix(foot, edge, 0.8)], [mix(left, x, 0.3), edge], [x + 2.2 * k, edge], [x + 0.66 * k, y + 0.1 * k]], null, sh(x, y - 0.2 * k, x - 1.6 * k, edge + 0.2 * k, '#ffe9b8', 0.5 * on, 1.5));
  ctx.restore();
  tube(ctx, [x, foot], [x, y], 0.05 * k, { tones: ['#6a5fb0', '#ffd0a0', '#2b2768', null] });
  bank(ctx, x, y + 0.04 * k, LAMP.wide * k, on, {});
}

// ── type ──
/** NEXT stands on the wall over her window, DOOR in the sky over him. Both are part of the place: when the camera goes, they stay where they are and get small with it */
function writing(ctx, see, t, p) {
  const rest = nextEye(p.goes, p);
  const closest = rest([0, EYE, 0])[2];
  const [ex, ey, ez] = rest.at;
  for (const { w, said, x, y } of [{ w: 'NEXT', said: p.next, x: 92, y: 236 }, { w: 'DOOR', said: p.door, x: 1050, y: 236 }]) {
    if (t < said - 0.12) continue;
    const metre = 1 / closest;
    const [sx, sy, k] = see([ex + (x - rest.cx) * metre, ey - (y - rest.cy) * metre, ez + rest.f / closest]);
    const there = smooth(0.4, 0.78, k / closest);
    if (there <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= there;
    words(ctx, t, [{ w, t: said }], sx, sy, { size: (222 * k) / closest, color: P.g0 });
    ctx.restore();
  }
}

// ── the picture ──
/**
 * share 0..1 = how much the football has become the bundle, long = the length of the ball in units of her body
 * ground(see, h, p) = what lies on the ground in front of the two buildings. One sees it when the camera draws back from the tower (5.36)
 */
export function nextWorld(ctx, t, s, { share = 1, long = 200, ground = null } = {}) {
  const p = nextPlan(s);
  const see = nextEye(t, p);
  const h = hourAt(t, p);
  around(ctx, see, t, p, h);
  ground?.(see, h, p);
  if (horizon(see) > -700) { // from straight above only the ground is left
    craneMast(ctx, see, h);
    alley(ctx, see, h);
    lastBeams(ctx, see, t, p, h);
    crown(ctx, see, t, p, h); // from down here the last floor hides its foot
    newBuilding(ctx, see, t, p, h, { front: t > p.next + 0.1 });
    workLamp(ctx, see, h);
    tarpaulin(ctx, see, t, p, h);
    oldClinic(ctx, see, h);
    if (see([0, FLOOR, 0])[1] > -60 && see([0, FLOOR, 0])[1] < H + 900) {
      room(ctx, see, t, p, share, long);
      frame(ctx, see, h);
    }
    rider(ctx, see, t, p, h);
  }
  deepen(ctx, depthOf(h));
  writing(ctx, see, t, p);
  storeysCounted(ctx, see, t, p);
}
export const nextdoor = (ctx, t, s) => nextWorld(ctx, t, s);

// ── 5.31 → 5.32: the football in his arm is the bundle in the arm of the mother, and the floodlight stays where it is. Out of both of them the new picture grows ──
const twoLights = (...lights) => (m) => softly(m, (q, u) => { q.beginPath(); for (const [x, y, r, soft] of lights) { const reach = r + soft * u; if (reach > 0) { q.moveTo(x + reach, y); q.arc(x, y, reach, 0, TURN); } } q.fill(); });
export const ballIsABundle = {
  k: 'fn', lead: 0.45, dur: 1.04,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const own = timesOf(s, '5.32', '5.36');
    const ball = ballOnScreen(t, timesOf(s, '5.30', '5.32'));
    const see = nextEye(t, nextPlan(own));
    const her = motherAt(see);
    const goes = 1 - s2(clamp((u - 0.1) / 0.7));
    const unit = her[2] / 1000;
    const [dx, dy] = [(ball.x - her[0] - IN_ARM[0] * unit) * goes, (ball.y - her[1] - IN_ARM[1] * unit) * goes];
    const [lx, ly] = see([LAMP.x, LAMP.y, LAMP.z]);
    const one = 1240 * clamp((u - 0.02) / 0.98) ** 1.7;
    const two = 1240 * clamp((u - 0.14) / 0.86) ** 1.7;
    const soft = (r) => Math.min(1.6 * r, 60 + 0.24 * r);
    before(ctx);
    grownFrom(ctx, 'next door', (c) => { c.translate(dx, dy); nextWorld(c, t, own, { share: smooth(0.16, 0.66, u), long: ball.long / unit }); }, twoLights([ball.x, ball.y, one, soft(one)], [lx + dx, ly + dy, two, soft(two)]));
    ringGlow(ctx, ball.x, ball.y, one + 0.4 * soft(one), 20 + 0.6 * soft(one), '#ffc27a', 0.5 * Math.sin(Math.PI * clamp(1.1 * u)) * smooth(0, 0.1, u));
    ringGlow(ctx, lx + dx, ly + dy, two + 0.4 * soft(two), 20 + 0.6 * soft(two), '#fff2cf', 0.4 * Math.sin(Math.PI * clamp((u - 0.12) / 0.8)) * smooth(0.14, 0.26, u));
    return undefined;
  },
};
