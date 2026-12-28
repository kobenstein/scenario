// Rows 2.35 to 2.37: your kitchen, a cardboard box with the number fifteen, two small arms on its rim. The box falls open, he dances, you dance half a beat behind him.
// Then the kitchen goes dark. Only his strip of light stays, and at three in the morning it hangs in your hallway.
// Metres. The box stands at the origin, the back wall is at Z = −1.9, the open fridge on the left is the lamp.
import {
  bk, blob, circlePts, clamp, flatLook, form, H, halo, limb, lin, mix, osc, personF, q4, s2, sh, W,
} from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import { jointedArm } from './s2b_arms.mjs';
import { between, block, box, camera, flatOn, gloom, heard, inside, mid, onQuad, page, put, ramp, shadowOn, veil, way } from './s2b_parts.mjs';
import { boxPrint } from './s2b_numbers.mjs';
import { BEAT, danceAt, dancer, mixDance, POSES, stripAlone, stripAt } from './s2b_dancer.mjs';
import { goalOnScreen, gym } from './s2b_gym.mjs';

const PINE = { base: '#1f5148', light: '#cdeec9', dark: '#0b2230' };
const CARD = { base: '#b98550', light: '#ffe6b4', dark: '#4f3034' };
const [HALF, TALL] = [0.4, 0.62];
const HIGH = 0.95; // of the robot
const mid3 = (a, b, u) => a.map((v, i) => mix(v, b[i], u));

const times = (s) => {
  const [a, b, c] = [heard(s, '2.35'), heard(s, '2.36'), heard(s, '2.37')];
  return { start: s.r('2.35') - 0.3, fifteen: a('fifteen'), move: a('move in'), with: a('with you'), robot: s.r('2.36'), small: b('small'), dances: b('dances'), love: c('love'), until: c('until'), dark: c('in the dark'), bathroom: c('bathroom') };
};
const ABOVE = { eye: [-1.12, 2.5, 2.35], at: [0.02, 0.36, 0], f: 1330, cx: 1060, cy: 560 };
const ABOVE_LATE = [-0.94, 2.26, 2.1];
const LOW = { eye: [0.3, 0.66, 2.95], at: [0.1, 0.72, 0], f: 1330, cy: 560 };
const viewAt = (t, m) => {
  const down = q4(lin(m.robot - 0.3, m.robot + 0.85, t));
  const slow = s2(lin(m.start, m.robot, t));
  const a = { ...ABOVE, eye: mid(ABOVE.eye, ABOVE_LATE, slow) };
  const b = { ...LOW, eye: mid(LOW.eye, [0.2, 0.62, 2.7], s2(lin(m.robot + 0.6, m.love + 1.4, t))) };
  return camera(between(a, b, down));
};

// ── the kitchen ──
const TILE = 0.62;
function kitchen(ctx, cam) {
  const { face } = cam;
  form(ctx, box(-80, -80, W + 160, H + 160), '#0e2730');
  const [, y0] = cam.put([0, 0, -1.9]);
  face(ctx, [[-3.4, 0, -1.9], [3.4, 0, -1.9], [3.4, 0, 3.4], [-3.4, 0, 3.4]], '#5f7f70', cam.sh([-2.2, 0, -0.3], [1.4, 0, 0.4], '#f6fbe0', 0.8), cam.sh([3.2, 0, 0.6], [0.6, 0, 0.2], '#12303a', 0.85));
  for (let i = -6; i < 6; i++) {
    for (let j = -3; j < 6; j++) {
      if ((i + j) % 2) continue;
      const [x, z] = [i * TILE, j * TILE - 0.04];
      if (cam.depth([x, 0, z + TILE]) < 0.2) continue;
      face(ctx, [[x, 0.001, z], [x + TILE, 0.001, z], [x + TILE, 0.001, z + TILE], [x, 0.001, z + TILE]], 'rgba(15,52,54,0.72)');
    }
  }
  if (y0 < -40) return;
  // back wall: tiles, a long worktop with drawers under it
  face(ctx, [[-3.4, 0, -1.9], [3.4, 0, -1.9], [3.4, 3.4, -1.9], [-3.4, 3.4, -1.9]], '#2f6a5c', cam.sh([-2.2, 1, -1.9], [1.2, 1.2, -1.9], '#e6f6d4', 0.75), cam.sh([3.2, 1.6, -1.9], [0.4, 1.4, -1.9], PINE.dark, 0.8));
  for (let y = 1.0; y < 2.8; y += 0.2) face(ctx, [[-3.4, y, -1.89], [3.4, y, -1.89], [3.4, y + 0.012, -1.89], [-3.4, y + 0.012, -1.89]], 'rgba(12,40,46,0.4)');
  for (let x = -3.2; x < 3.4; x += 0.4) face(ctx, [[x, 1.0, -1.89], [x + 0.012, 1.0, -1.89], [x + 0.012, 2.8, -1.89], [x, 2.8, -1.89]], 'rgba(12,40,46,0.4)');
  block(cam, [-1.1, 1.9, 0, 0.86, -1.9, -1.35], (name, p) => face(ctx, p, '#1c4a46', ...(name === 'front' ? [cam.sh([-1.1, 0.5, -1.35], [0.9, 0.5, -1.35], '#d8f2cf', 0.6), cam.sh([0, 0, -1.35], [0, 0.5, -1.35], '#08202a', 0.7)] : [])));
  for (const x of [-0.98, -0.24, 0.5, 1.24]) {
    face(ctx, [[x, 0.1, -1.345], [x + 0.62, 0.1, -1.345], [x + 0.62, 0.78, -1.345], [x, 0.78, -1.345]], '#26605a', cam.sh([x, 0.5, -1.34], [x + 0.62, 0.4, -1.34], '#d8f2cf', x < 0 ? 0.55 : 0.25), cam.sh([x, 0.1, -1.34], [x, 0.6, -1.34], '#0c2a34', 0.6));
    face(ctx, [[x + 0.2, 0.68, -1.34], [x + 0.42, 0.68, -1.34], [x + 0.42, 0.7, -1.34], [x + 0.2, 0.7, -1.34]], '#d7c08a');
  }
  block(cam, [-1.16, 1.96, 0.86, 0.92, -1.9, -1.3], (name, p) => face(ctx, p, '#c9b88f', cam.sh([-1.1, 0.9, -1.4], [1, 0.9, -1.4], '#fff6da', 0.8)));
  cam.on(ctx, [0.62, 0.92, -1.6], (c) => { // a kettle
    form(c, (q) => blob(q, [[-0.13, 0, 1], [0.13, 0, 1], [0.12, -0.16], [0, -0.23], [-0.12, -0.16]]), '#a8583f', sh(-0.14, 0, 0.02, 0, '#ffe2b8', 0.8), sh(0.14, 0, 0, 0, '#3a1a28', 0.7));
    form(c, limb([[-0.1, -0.18], [0, -0.32], [0.1, -0.18]], [0.012, 0.014, 0.012], 16), '#2a1a28');
    form(c, limb([[0.1, -0.1], [0.2, -0.2]], [0.026, 0.014], 8), '#8a4538');
  });
}
/** The open fridge, the only lamp in the room. on 0..1 */
function fridge(ctx, cam, on) {
  const { face } = cam;
  const [x0, x1, z0, z1, high] = [-2.35, -1.45, -1.85, -1.15, 1.85];
  if (cam.put([x1, 1, z1])[0] < -200) return;
  block(cam, [x0, x1, 0, high, z0, z1], (name, p) => { if (name !== 'front') face(ctx, p, '#8fa39a', cam.sh([x1, 1, z1], [x1, 1, z0], '#e8f3e0', 0.5)); });
  face(ctx, [[x0, high, z1], [x1, high, z1], [x1, 0, z1], [x0, 0, z1]], '#dfe8d8');
  const inner = [[x0 + 0.06, high - 0.08, z1 + 0.01], [x1 - 0.06, high - 0.08, z1 + 0.01], [x1 - 0.06, 0.12, z1 + 0.01], [x0 + 0.06, 0.12, z1 + 0.01]];
  face(ctx, inner, '#b9d8d2', cam.sh([-1.9, 1.8, z1], [-1.9, 0.5, z1], '#fffef0', on));
  for (const y of [0.52, 0.9, 1.28]) face(ctx, [[x0 + 0.06, y, z1 + 0.02], [x1 - 0.06, y, z1 + 0.02], [x1 - 0.06, y + 0.025, z1 + 0.02], [x0 + 0.06, y + 0.025, z1 + 0.02]], '#7fa7a4');
  const put3 = (x, y, w, h, colour) => face(ctx, [[x, y, z1 + 0.03], [x + w, y, z1 + 0.03], [x + w, y + h, z1 + 0.03], [x, y + h, z1 + 0.03]], colour, cam.sh([x, y + h, z1], [x + w, y, z1], '#fffbe2', 0.6));
  put3(-2.2, 0.925, 0.13, 0.26, '#8c4f6a'); put3(-2.0, 0.925, 0.1, 0.2, '#4f7f52'); put3(-1.8, 0.925, 0.2, 0.13, '#c79a58');
  put3(-2.22, 1.305, 0.24, 0.12, '#5a6fa8'); put3(-1.86, 1.305, 0.12, 0.25, '#e0d2a4'); put3(-2.18, 0.545, 0.3, 0.2, '#6a8f58'); put3(-1.78, 0.545, 0.2, 0.26, '#a35a4a');
  const [gx, gy, k] = cam.put([-1.85, 1, z1]);
  halo(ctx, gx + 0.3 * k, gy, 2.7 * k, '#d8f6e4', 0.5 * on, { grain: 0.3 });
  face(ctx, [[x0, high, z1], [x0, 0, z1], [x0 - 0.12, 0, z1 + 0.8], [x0 - 0.12, high, z1 + 0.8]], '#c8d6c8', cam.sh([x0, 1, z1], [x0 - 0.1, 1, z1 + 0.8], '#fffdf0', 0.8 * on));
}

// ── the cardboard box ──
/** Its four walls hang on their feet: down 0 = upright, 1 = lying on the floor. lid 0..1 = its flaps have lifted */
function cardboard(ctx, cam, { lid, down, back, front }) {
  const walls = [ // foot line from, to, and the way it falls
    { a: [-HALF, -HALF], b: [HALF, -HALF], out: [0, -1], behind: 1 }, { a: [-HALF, HALF], b: [-HALF, -HALF], out: [-1, 0], behind: 1 },
    { a: [HALF, -HALF], b: [HALF, HALF], out: [1, 0], behind: cam.eye[0] < HALF ? 1 : 0 }, { a: [-HALF, HALF], b: [HALF, HALF], out: [0, 1], behind: 0 },
  ];
  // closed, the two side flaps lie under the other two
  for (const i of lid < 0.7 ? [1, 2, 0, 3] : [0, 1, 2, 3]) {
    const { a, b, out, behind } = walls[i];
    if ((behind && !back) || (!behind && !front)) continue;
    const fall = (Math.PI / 2) * down;
    const top = (p, h) => [p[0] + out[0] * Math.sin(fall) * h, Math.max(0.004, Math.cos(fall) * h), p[1] + out[1] * Math.sin(fall) * h];
    const [A, B, C, D] = [top(a, 0), top(b, 0), top(b, TALL), top(a, TALL)];
    const front3 = i === 3;
    const outside = Math.cos(fall) * (cam.eye[2] - HALF) - Math.sin(fall) * cam.eye[1] > 0; // which side of the falling front do we see
    const seenInside = behind ? down < 0.98 : front3 ? !outside : down > 0.5;
    cam.face(ctx, [A, B, C, D], seenInside ? '#a87446' : CARD.base, ...(front3 && !seenInside ? [cam.sh([-HALF, 0.4, HALF], [HALF * 0.6, 0.3, HALF], CARD.light, 0.8), cam.sh([HALF, 0, HALF], [-0.1, 0.3, HALF], CARD.dark, 0.7)] : [cam.sh(D, B, CARD.light, 0.5), cam.sh(B, C, CARD.dark, seenInside ? 0.75 : 0.5)]));
    if (front3 && outside) { // the number is printed on the cardboard and falls with it
      flatOn(ctx, cam, [D[0], D[1], D[2] + 0.002], [1, 0, 0], [0, -Math.cos(fall), -Math.sin(fall)], (c) => boxPrint(c, 400, 420, 300, '#3a1f2c'));
    }
    // the flap on its upper edge: closed it lies flat to the middle, then it stands up and falls outwards
    const swing = mix(-Math.PI / 2, 0.62 + 0.1 * i, lid) + fall;
    const long = 0.38;
    const hinge = (p) => [p[0] + out[0] * Math.sin(fall) * TALL + out[0] * Math.sin(swing) * long, Math.max(0.006, Math.cos(fall) * TALL + Math.cos(swing) * long), p[1] + out[1] * Math.sin(fall) * TALL + out[1] * Math.sin(swing) * long];
    cam.face(ctx, [D, C, hinge(b), hinge(a)], '#c8955c', cam.sh(D, hinge(b), CARD.light, 0.75), cam.sh(hinge(a), C, CARD.dark, 0.3 + 0.3 * lid));
  }
}
export const lidOnScreen = (cam) => [[-HALF, TALL, -HALF], [HALF, TALL, -HALF], [HALF, TALL, HALF], [-HALF, TALL, HALF]].map((p) => cam.put(p).slice(0, 2));

/** You from behind. In the dance every beat comes half a beat after his */
function you(ctx, cam, t, m) {
  const side = q4(lin(m.robot - 0.2, m.robot + 0.9, t));
  const at = mid([-1.14, 0, 1.3], [-0.98, 0, 0.1], side);
  const [x, y, k, depth] = cam.put(at);
  if (depth < 0.4) return;
  const dancing = ramp(m.robot + 0.55, m.robot + 1.0, t);
  const beat = (t - m.robot - 0.25) / BEAT;
  const [i, f] = [Math.floor(beat), bk(Math.min(1, (beat - Math.floor(beat)) / 0.7), 1.4)];
  const dir = (n) => (n % 2 ? 1 : -1);
  const sway = mix(dir(i - 1), dir(i), f) * 34 * dancing;
  const up = (s) => mix(dir(i - 1) === s ? 1 : 0, dir(i) === s ? 1 : 0, f);
  const hangs = { elbow: [138, -606], palm: [146, -448] };
  const [lifted, lowered] = [{ elbow: [236, -816], palm: [268, -984] }, { elbow: [222, -652], palm: [286, -512] }];
  const armAt = (s, part, hop) => { const [x0, y0] = hangs[part]; const [x1, y1] = [0, 1].map((n) => mix(lowered[part][n], lifted[part][n], up(s))); return [s * mix(x0, x1, dancing) + sway * (part === 'palm' ? 1.3 : 1.1), mix(y0, y1, dancing) + hop]; };
  if (cam.eye[1] < 2.1) shadowOn(ctx, cam, at, 1.72, [1.1, -0.35], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0c2a30'), back: 1, lean: sway }), 0.4 * side);
  put(ctx, x, y, (k * 1.72) / 1000, (c) => {
    const hop = -14 * dancing * Math.abs(Math.sin(Math.PI * beat));
    personF(c, 0, hop, 1000, { ...WHO.you, t, back: 1, away: 1, arms: 'none', lean: sway, ph: beat / 2, amp: 0.3 * dancing, nod: -0.2, l: 1, r: 0.25, shade: 1, turn: mix(0.5, 0.2, side) });
    // they hang down, until he begins to dance too
    for (const s of [-1, 1]) {
      jointedArm(c, WHO.you.look, {
        shoulder: [s * 94 + sway, -764 + hop], elbow: armAt(s, 'elbow', hop), palm: armAt(s, 'palm', hop), wide: 43, size: mix(124, 136, dancing), sun: [-1, -0.35], lit: s < 0 ? 0.85 : 0.4, twist: s * 12 * (1 - dancing),
        side: s < 0 ? 'left' : 'right', pose: mixPose(POSE.relaxed, POSE.spread, 0.6 * dancing), yaw: mix(98, 172, dancing), t,
      });
    }
  });
}
/** 2.35 and 2.36 in one go. on 0..1 = the lamp of the fridge */
export function kitchenDance(ctx, t, s, { on = 1, lid = null } = {}) {
  const m = times(s);
  const cam = viewAt(t, m);
  kitchen(ctx, cam);
  fridge(ctx, cam, on);
  const falls = lin(m.robot + 0.02, m.robot + 0.42, t);
  const down = falls <= 0 ? 0 : falls < 1 ? falls ** 2 : 1;
  const lifts = lid ?? bk(lin(m.move - 0.38, m.move + 0.12, t), 1.6);
  const knock = t < m.move - 0.38 && t > m.fifteen + 0.35 ? 0.09 * Math.max(0, Math.sin((t - m.fifteen - 0.35) * 14)) : 0; // somebody inside tries the lid
  const [x, y, k] = cam.put([0, 0, 0]);
  // he lets go of the rim, comes up out of his crouch while the walls fall, and stands when the dance begins
  const loose = s2(lin(m.robot - 0.1, m.robot + 0.07, t));
  const rises = s2(lin(m.robot + 0.03, m.robot + 0.47, t));
  const since = m.robot + 0.5;
  const high = mix(y - cam.put([0, HIGH, 0])[1], HIGH * k, rises); // from above he looks shorter than he is
  const [himX, himY] = cam.put([0.13 * (1 - rises), 0, -0.16 * (1 - rises)]); // he crouches further back in the box, so his arms do not cross his face
  const onRim = [-1, 1].map((side) => { const [hx, hy] = cam.put([side * 0.17, TALL + 0.04, HALF]); return [((hx - himX) * 1000) / high, ((hy - himY) * 1000) / high - POSES.crouch.hip[1]]; });
  const pose = t < since ? mixDance({ ...POSES.crouch, hands: onRim }, POSES.still, rises) : danceAt(t, since);
  // the box lies in the light of the fridge and throws its shadow to the right
  const shade = (h) => [[-HALF, 0.003, HALF], [HALF, 0.003, HALF], [HALF, 0.003, -HALF], [HALF + 1.1 * h, 0.003, -HALF - 0.25 * h], [HALF + 1.1 * h, 0.003, HALF - 0.25 * h]];
  if (down < 1) cam.face(ctx, shade(1 - down), 'rgba(8,30,36,0.62)');
  const opts = { down, lid: Math.max(lifts, knock) };
  if (down < 1 && opts.lid > 0) { // the bottom of the box, light falls in as soon as the walls go down
    ctx.save();
    ctx.globalAlpha *= 1 - down;
    cam.face(ctx, [[-HALF, 0.004, -HALF], [HALF, 0.004, -HALF], [HALF, 0.004, HALF], [-HALF, 0.004, HALF]], '#1f1020');
    ctx.restore();
  }
  cardboard(ctx, cam, { ...opts, back: true, front: false });
  // his shadow and yours dance on the wall, twice as big
  const wide = s2(lin(m.robot + 0.45, m.robot + 0.95, t)) * on;
  if (wide > 0) {
    const [wx, wy, wk] = cam.put([1.35, 0.16, -1.89]);
    ctx.save();
    ctx.globalAlpha *= 0.75 * wide;
    dancer(ctx, wx, wy, 1.62 * wk, { pose, flat: '#0a2a30' });
    ctx.restore();
  }
  const inBox = t < m.robot; // his head stays under the rim, so it is the same picture with and without the edge of the hole
  if (rises > 0 || lifts > 0.5) {
    form(ctx, (q) => q.ellipse(x + 0.18 * k, y, 0.42 * k, 0.07 * k, 0, 0, 6.29), 'rgba(8,30,36,0.6)');
    // it is dark in there. His head comes up, the strip begins to shine
    const hole = cam.outline([[-HALF, TALL, -HALF], [HALF, TALL, -HALF], [HALF, TALL, HALF], [-HALF, TALL, HALF]]);
    const dark = s2(lin(0.5, 0.95, lifts)) * (1 - s2(lin(m.robot - 0.02, m.robot + 0.14, t)));
    if (dark > 0) {
      ctx.save();
      ctx.globalAlpha *= dark;
      form(ctx, hole, '#3a2030', sh(...cam.put([-HALF, TALL, -HALF]).slice(0, 2), ...cam.put([HALF, TALL, HALF]).slice(0, 2), '#150a1c', 0.7));
      ctx.restore();
    }
    const comes = q4(lin(m.move - 0.1, m.move + 0.26, t));
    const him = (q) => dancer(q, himX, himY + 0.6 * k * (1 - comes), high, { pose, l: 1, r: 0.12, strip: lin(m.move + 0.1, m.move + 0.3, t), arms: loose >= 1 });
    if (inBox) inside(ctx, hole, him); else him(ctx);
    if (dark > 0) form(ctx, hole, null, sh(0, himY - 0.12 * high, 0, himY - 0.52 * high, '#1c0f22', 0.95 * dark)); // his legs are lost in the dark
  }
  cardboard(ctx, cam, { ...opts, back: false, front: true });
  // two small arms over the front rim, one after the other. When he lets go, the fingers fold in and the hands become as small as they are on the dancer
  if (loose < 1) {
    [-1, 1].forEach((side, i) => {
      const out = s2(lin(m.move + 0.02 + 0.24 * i, m.move + 0.24 + 0.24 * i, t)); // up out of the dark to the rim first, then over it
      const u = bk(lin(m.move + 0.16 + 0.24 * i, m.move + 0.44 + 0.24 * i, t), 1.5);
      if (out < 0.1) return;
      const P = (X, Y, Z) => cam.put([X, Y, Z]);
      const from = [himX + side * 0.128 * high, himY + ((POSES.crouch.hip[1] - 752) * high) / 1000, k]; // his shoulder
      const rim = mid3(from, P(side * 0.17, TALL + 0.05 * u, HALF), out);
      const r = 0.05 * rim[2] * out * mix(1, 0.6, loose);
      const shell = (path, x, wide, a = 1) => form(ctx, path, '#dbe1e4', sh(x - wide * 1.3, 0, x + wide * 0.4, 0, '#ffffff', a), sh(x + wide * 1.4, 0, x, 0, '#56607e', 0.8));
      form(ctx, limb([from.slice(0, 2), rim.slice(0, 2)], [r * 0.9, r * 1.05], 20), '#cfd6dc', sh(rim[0] - r * 2, 0, rim[0] + r, 0, '#ffffff', 0.9), sh(from[0], from[1], rim[0], rim[1], '#56607e', 0.6));
      form(ctx, circlePts(rim[0], rim[1] + r * 0.3, r * 0.8, 24), '#28304c'); // the wrist
      // his hand lies over the edge: the back of it, three fingers down the cardboard, a thumb towards the other hand
      const holds = clamp(u) * out * (1 - loose);
      const down = (X, deep) => P(X, TALL - deep * holds, HALF + 0.03).slice(0, 2);
      const back = down(side * 0.17, 0.055);
      const fingers = [-0.045, 0, 0.045].map((x, n) => [down(side * 0.17 + x, 0.07), down(side * 0.17 + x * 1.35, (n === 1 ? 0.185 : 0.165) * (1 + 0.05 * Math.max(0, Math.sin((t - m.move) * 9 - n))))]);
      const thumb = [down(side * 0.13, 0.05), down(side * 0.085, 0.085)];
      for (const [a, b] of [...fingers, thumb]) form(ctx, limb([[a[0] + r * 0.4, a[1] + r * 0.35], [b[0] + r * 0.4, b[1] + r * 0.35]], [r * 0.4, r * 0.34], 14), 'rgba(60,34,36,0.45)');
      shell(limb(thumb, [r * 0.42, r * 0.34], 14), thumb[1][0], r * 0.5);
      for (const [a, b] of fingers) { shell(limb([a, b], [r * 0.44, r * 0.36], 14), b[0], r * 0.5); form(ctx, circlePts(...mid(a, b, 0.42), r * 0.2, 14), '#28304c'); }
      shell((q) => q.ellipse(back[0], back[1] - r * 0.25, r * 1.35, r * 0.95, 0, 0, 6.29), back[0], r * 1.35);
    });
  }
  you(ctx, cam, t, m);
  const [lx, ly] = cam.put([-1.2, 0.9, -0.4]);
  gloom(ctx, lx, ly, { near: 420, far: 1650, a: 0.66, tone: '#1d3a4c' });
  if (on < 1) veil(ctx, 0.97 * (1 - on), '#050a18');
}

/** The white frame of the goal folds up and becomes the rim of the box: the gym inside it turns into the lid */
export const goalToBox = way(0.3, 1.15, (ctx, u, { t, s, next }) => {
  const m = times(next);
  const cam = camera({ ...ABOVE, eye: mid(ABOVE.eye, ABOVE_LATE, s2(lin(m.start, m.robot, t))) });
  kitchenDance(ctx, t, next, { lid: 0 });
  const [x0, y0, x1, y1] = goalOnScreen(t, s);
  const close = s2(lin(0, 0.3, u)); // what lies outside the posts is folded away first
  const crop = [mix(0, x0, close), mix(0, Math.max(0, y0), close), mix(W, x1, close), mix(H, y1, close)];
  const go = q4(lin(0.16, 0.92, u));
  const target = lidOnScreen(cam);
  const from = [[crop[0], crop[1]], [crop[2], crop[1]], [crop[2], crop[3]], [crop[0], crop[3]]];
  const quad = from.map(([x, y], i) => { const a = lin(0, 1, go + 0.12 * Math.sin(Math.PI * go) * (i < 2 ? 1 : -1)); return [mix(x, target[i][0], a), mix(y, target[i][1], a)]; });
  const turns = s2(lin(0.42, 0.9, u));
  if (turns < 1) onQuad(ctx, page(0, (c) => gym(c, t, s)), quad, { nu: 10, nv: 8, crop: [crop[0], crop[1], crop[2] - crop[0], crop[3] - crop[1]] });
  if (turns > 0) {
    ctx.save();
    ctx.globalAlpha *= turns;
    form(ctx, quad, '#c8955c', sh(...quad[0], ...quad[2], CARD.light, 0.75));
    ctx.restore();
  }
  const thick = mix(16, 7, go) * s2(lin(0, 0.12, u)) * (1 - lin(0.86, 1, u));
  if (thick > 0.3) for (let i = 0; i < 4; i++) form(ctx, limb([quad[i], quad[(i + 1) % 4]], [thick, thick], 8), '#e9e2d0');
});

// ── the hallway at three in the morning ──
const HALL = { x0: -0.95, x1: 1.0, far: -5.6, top: 2.65 };
const PYJAMAS = { ...WHO.you.look, legs: WHO.you.look.coat };
const LURKS = { pose: POSES.kick, at: [0.3, 0, -1.75] };
const hallView = (t, m) => camera({ eye: [mix(0.42, 0.34, s2(lin(m.love, m.bathroom, t))), 1.42 + 0.012 * Math.sin(t * 5), mix(3.0, 2.3, s2(lin(m.love - 0.4, m.bathroom + 0.3, t)))], at: [0.12, 1.02, -2.2], f: 1250, cy: 520 });
/** The bathroom door swings open, that takes a quarter of a second */
const lampOn = (t, m) => s2(lin(m.bathroom, m.bathroom + 0.27, t));
/** strip 0..1 = his light, opens 0..1 = the hallway comes out of the dark */
export function hallway(ctx, t, s, { strip = 1, opens = 1 } = {}) {
  const on = lampOn(t, times(s));
  if (on < 1) hallIn(ctx, t, s, 0, strip);
  if (on >= 1) hallIn(ctx, t, s, 1, strip);
  else if (on > 0) {
    ctx.save();
    ctx.globalAlpha *= on;
    ctx.drawImage(page(3, (c) => hallIn(c, t, s, 1, strip)), 0, 0);
    ctx.restore();
  }
  if (opens < 1) veil(ctx, 1 - opens, '#050a18');
}
/** The hallway in one light, everybody in the same place: on = 0 moon, 1 = the lamp of the bathroom */
function hallIn(ctx, t, s, on, strip) {
  const m = times(s);
  const cam = hallView(t, m);
  const { face } = cam;
  const door = [-2.6, -1.35]; // the bathroom, on the right
  form(ctx, box(-80, -80, W + 160, H + 160), '#1a1630');
  if (on > 0) {
    face(ctx, [[HALL.x0, 0, HALL.far], [HALL.x1, 0, HALL.far], [HALL.x1, 0, 3], [HALL.x0, 0, 3]], '#7a4b34', cam.sh([HALL.x1, 0, -2], [HALL.x0 - 0.6, 0, -1.4], '#ffe3a6', 1), cam.sh([0, 0, 2.2], [0, 0, -0.6], '#2a1630', 0.8));
    for (let x = HALL.x0; x < HALL.x1; x += 0.16) face(ctx, [[x, 0.002, HALL.far], [x + 0.008, 0.002, HALL.far], [x + 0.008, 0.002, 2.6], [x, 0.002, 2.6]], 'rgba(52,24,34,0.5)');
    face(ctx, [[HALL.x0, 0, HALL.far], [HALL.x0, 0, 3], [HALL.x0, HALL.top, 3], [HALL.x0, HALL.top, HALL.far]], '#a3694a', cam.sh([HALL.x0, 1.2, -1.9], [HALL.x0, 1.2, 1.6], '#ffe2aa', 1), cam.sh([HALL.x0, 1.2, 2.5], [HALL.x0, 1.2, -0.4], '#3a1c38', 0.85));
    face(ctx, [[HALL.x1, 0, HALL.far], [HALL.x1, 0, 3], [HALL.x1, HALL.top, 3], [HALL.x1, HALL.top, HALL.far]], '#5e3a4a', cam.sh([HALL.x1, 1.2, -2.6], [HALL.x1, 1.2, -5], '#e9a870', 0.5), cam.sh([HALL.x1, 1.2, 2.2], [HALL.x1, 1.2, -1.2], '#22122e', 0.8));
    face(ctx, [[HALL.x0, HALL.top, HALL.far], [HALL.x1, HALL.top, HALL.far], [HALL.x1, HALL.top, 3], [HALL.x0, HALL.top, 3]], '#4c2f44', cam.sh([HALL.x1, HALL.top, -2], [HALL.x0, HALL.top, 0], '#ffcf94', 0.6));
    for (const z of [-4.4, 0.6]) { // pictures on the left wall
      face(ctx, [[HALL.x0 + 0.02, 1.2, z], [HALL.x0 + 0.02, 1.2, z + 0.7], [HALL.x0 + 0.02, 2.0, z + 0.7], [HALL.x0 + 0.02, 2.0, z]], '#4a2434');
      face(ctx, [[HALL.x0 + 0.03, 1.27, z + 0.06], [HALL.x0 + 0.03, 1.27, z + 0.64], [HALL.x0 + 0.03, 1.93, z + 0.64], [HALL.x0 + 0.03, 1.93, z + 0.06]], '#c9a06a', cam.sh([HALL.x0, 1.9, z], [HALL.x0, 1.3, z + 0.7], '#7f9a8a', 0.8));
    }
    face(ctx, [[HALL.x1 - 0.01, 0, door[0]], [HALL.x1 - 0.01, 0, door[1]], [HALL.x1 - 0.01, 2.15, door[1]], [HALL.x1 - 0.01, 2.15, door[0]]], '#ffe9b0', cam.sh([HALL.x1, 1.6, -2], [HALL.x1, 0.1, -2], '#fffbea', 1));
    face(ctx, [[HALL.x1 - 0.02, 0, door[1]], [HALL.x1 - 0.02, 0, door[1] + 0.09], [HALL.x1 - 0.02, 2.24, door[1] + 0.09], [HALL.x1 - 0.02, 2.24, door[1]]], '#e8c48c');
    const [dx, dy, dk] = cam.put([HALL.x1, 1.1, -2]);
    halo(ctx, dx, dy, 2.3 * dk, '#ffd487', 0.62, { grain: 0.3 });
  }
  // the end of the hallway: a narrow window with the moon outside
  face(ctx, [[HALL.x0, 0, HALL.far], [HALL.x1, 0, HALL.far], [HALL.x1, HALL.top, HALL.far], [HALL.x0, HALL.top, HALL.far]], on ? '#6a4450' : '#141834');
  face(ctx, [[-0.42, 0.95, HALL.far + 0.01], [0.42, 0.95, HALL.far + 0.01], [0.42, 2.2, HALL.far + 0.01], [-0.42, 2.2, HALL.far + 0.01]], '#4a68a8', cam.sh([-0.4, 2.2, HALL.far], [0.4, 1, HALL.far], '#dbe8ff', 0.85));
  for (const [x0, x1, y0, y1] of [[-0.02, 0.02, 0.95, 2.2], [-0.42, 0.42, 1.56, 1.6]]) face(ctx, [[x0, y0, HALL.far + 0.02], [x1, y0, HALL.far + 0.02], [x1, y1, HALL.far + 0.02], [x0, y1, HALL.far + 0.02]], '#161a38');
  const [mx, my, mk] = cam.put([0, 1.6, HALL.far]);
  if (on < 1) {
    halo(ctx, mx, my, 1.8 * mk, '#6f8fdc', 0.5 * (1 - on), { grain: 0.3 });
    // moonlight along the skirting boards and the door frames, so the dark has edges
    const faint = (p, a) => face(ctx, p, `rgba(112,142,214,${a})`);
    const glow = (p, colour, a) => face(ctx, p, null, cam.sh([0, 1.2, HALL.far], [0, 0.6, 1.4], colour, a * (1 - on)));
    glow([[HALL.x0, 0, HALL.far], [HALL.x1, 0, HALL.far], [HALL.x1, 0, 3], [HALL.x0, 0, 3]], '#5a72c4', 0.6);
    glow([[HALL.x0, 0, HALL.far], [HALL.x0, 0, 3], [HALL.x0, HALL.top, 3], [HALL.x0, HALL.top, HALL.far]], '#4c5fae', 0.55);
    glow([[HALL.x1, 0, HALL.far], [HALL.x1, 0, 3], [HALL.x1, HALL.top, 3], [HALL.x1, HALL.top, HALL.far]], '#40509a', 0.5);
    face(ctx, [[-0.42, 0.003, HALL.far], [0.42, 0.003, HALL.far], [0.9, 0.003, 2.4], [-0.86, 0.003, 2.4]], null, cam.sh([0, 0, HALL.far], [0, 0, 0.4], '#a9c0ff', 0.6 * (1 - on)));
    for (const x of [HALL.x0, HALL.x1]) faint([[x, 0.12, HALL.far], [x, 0.12, 1.2], [x, 0.14, 1.2], [x, 0.14, HALL.far]], 0.34);
    for (const z of [door[0], door[1], -4.4, -3.6]) faint([[z < -3 ? HALL.x0 + 0.01 : HALL.x1 - 0.01, 0, z], [z < -3 ? HALL.x0 + 0.01 : HALL.x1 - 0.01, 0, z + 0.035], [z < -3 ? HALL.x0 + 0.01 : HALL.x1 - 0.01, 2.2, z + 0.035], [z < -3 ? HALL.x0 + 0.01 : HALL.x1 - 0.01, 2.2, z]], 0.3);
  }
  // he: in the dark only a strip at the height of your hip, then all of him, caught in the middle of the dance
  const [x, y, k] = cam.put(LURKS.at);
  const h = HIGH * k;
  if (on > 0) {
    shadowOn(ctx, cam, LURKS.at, HIGH, [-1.25, 0.35], (c) => dancer(c, 0, 0, 1000, { pose: LURKS.pose, flat: '#2a1230' }), 0.62);
    dancer(ctx, x, y, h, { pose: LURKS.pose, l: 0.15, r: 1, strip });
  } else {
    dancer(ctx, x, y, h, { pose: LURKS.pose, l: 0.1, r: 0.12, strip: 0, tone: { base: '#1a2040', light: '#5c78c0', dark: '#10142c' } });
    stripAlone(ctx, stripAt(x, y, h, LURKS.pose), strip);
    const [fx, fy, fk] = cam.put([LURKS.at[0], 0, LURKS.at[2] + 0.25]);
    halo(ctx, fx, fy, 0.75 * fk, '#58cfe8', 0.26 * strip, { flat: 0.24, grain: 0.3 });
  }
  // you, one hand on the wall
  const jump = Math.max(0, Math.sin(Math.PI * lin(m.bathroom + 0.12, m.bathroom + 0.46, t)));
  const back = s2(lin(m.bathroom + 0.1, m.bathroom + 0.42, t));
  const at = [-0.34, 0, mix(1.0, 0.42, lin(m.love - 0.4, m.bathroom + 0.05, t)) + 0.16 * back];
  const [px, py, pk] = cam.put(at);
  const look = on ? PYJAMAS : { ...PYJAMAS, coat: ['#6d5626', '#8fa0d0', '#1c1a34'], legs: ['#5c4a26', '#7f90c4', '#161630'], skin: ['#4a3a4a', '#8fa0d0', '#1a1830'], hair: '#0a0d20' };
  if (on) shadowOn(ctx, cam, at, 1.72, [-0.9, 0.5], (c) => personF(c, 0, 0, 1000, { look: flatLook('#2a1230'), back: 1 }), 0.5);
  put(ctx, px, py, (pk * 1.72) / 1000, (c) => {
    const walk = 0.3 * (1 - back);
    const y0 = -46 * jump;
    personF(c, 0, y0, 1000, { t, look, hair: WHO.you.hair, back: 1, away: 1, short: 1, arms: 'none', ph: (t - m.love) * 0.62, amp: walk, lean: mix(-14, 10, back), l: on ? 0.15 : 0.9, r: on ? 1 : 0.35, shade: 1 });
    // the left hand feels its way along the wall, the right one hangs. Then both fly up, fingers spread
    const feel = 22 * osc(t, 1, 0, 2.6);
    const trembles = 5 * back * osc(t, 1, 0, 31) * (1 - lin(m.bathroom + 0.5, m.bathroom + 1.1, t));
    const limbs = { '-1': [[-226, -676 + feel * 0.4], [-316, -836 + feel], POSE.flat, 178], 1: [[146, -604], [168, -448], POSE.relaxed, 130] };
    for (const side of [-1, 1]) {
      const [elbow, palm, pose, yaw] = limbs[side];
      jointedArm(c, look, {
        shoulder: [side * 94, -764 + y0], elbow: mid(elbow, [side * 234, -742], back).map((v, i) => v + i * y0), palm: mid(palm, [side * 262 + trembles, -922], back).map((v, i) => v + i * y0),
        wide: 43, size: 146, sun: on ? [1, -0.2] : [0.1, -1], lit: on ? (side > 0 ? 0.9 : 0.55) : 0.6, shade: 0.85, side: side < 0 ? 'left' : 'right', pose: mixPose(pose, POSE.spread, back), yaw: mix(yaw, 176, back), t,
      });
    }
  });
  const [gx, gy] = on ? cam.put([0.9, 1.1, -1.9]) : [x, y - 0.8 * h];
  gloom(ctx, gx, gy, { near: 260, far: on ? 1500 : 1300, a: on ? 0.66 : 0.72, tone: on ? '#38234e' : '#101432' });
}
const eyesInTheHall = (t, m) => { const [x, y, k] = hallView(t, m).put(LURKS.at); return stripAt(x, y, HIGH * k, LURKS.pose); };
/** The lit door of the bathroom on the screen, for the way to the shop: upper far, upper near, lower near, lower far corner */
export function doorInTheHall(t, s) {
  const cam = hallView(t, times(s));
  return [[2.15, -2.6], [2.15, -1.35], [0, -1.35], [0, -2.6]].map(([y, z]) => cam.put([HALL.x1, y, z]).slice(0, 2));
}
/** The lamp of the kitchen goes out, only his strip stays. It glides a little and is already hanging in the hallway */
export const lightsOut = way(0.35, 1.15, (ctx, u, { t, s, next, start }) => {
  const now = t - start;
  const half = 0.42;
  if (now < half) kitchenDance(ctx, t, s, { on: 1 - 0.95 * s2(lin(0.05, half, now)) });
  else hallway(ctx, t, next, { strip: 0, opens: mix(0.06, 1, s2(lin(half, 0.95, now))) }); // never quite black: there is always an edge to hold on to
  const m = times(next);
  const [x, y, k] = viewAt(t, m).put([0, 0, 0]);
  const [from, to] = [stripAt(x, y, HIGH * k, danceAt(t, m.robot + 0.5)), eyesInTheHall(t, m)];
  const go = q4(lin(0.12, 0.92, now));
  stripAlone(ctx, from.map((v, i) => mix(v, to[i], go)), s2(lin(0.02, 0.2, now)));
});