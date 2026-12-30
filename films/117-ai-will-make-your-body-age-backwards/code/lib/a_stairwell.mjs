// H.08: a stairwell from right above, wound like a snail shell, with its light far below. You and the suitcase are on its lowest steps.
import { clamp, form, halo, limb, mix, mixHex, P, rgba, s2, trace } from '../../../../bausatz/index.mjs';
import { heat } from './a_tones.mjs';
import { body, fade, hairAt, rim } from './signs.mjs';
import { tileWall } from './hook_parts.mjs';

const LENS = 1700; // px
const EYE = 1.5; // metres from the axis to the inner edge of the steps …
export const WALL = 2.72; // … and to the wall
const TURN = 20; // steps in one turn
export const RISE = 0.185;
export const STEPS = 33;
const WIDE = (2 * Math.PI) / TURN;
const FOOT = 0.42; // angle on the page where the stairs begin, they climb against the clock
export const stairAngle = (step) => FOOT - step * WIDE;
/** The camera on the axis: x, y = the axis on the page, deep = metres down to the floor, turn = rotation. at(r, angle, height) → [x, y, px per metre] */
export function well({ x = 800, y = 505, deep = 7.5, turn = 0 } = {}) {
  const at = (r, angle, up = 0) => {
    const size = LENS / Math.max(0.12, deep - up);
    return [x + r * Math.cos(angle + turn) * size, y + r * Math.sin(angle + turn) * size, size];
  };
  return { x, y, deep, turn, at, eye: (EYE * LENS) / deep, wall: (WALL * LENS) / deep };
}
/** px per metre on the floor when the eye has this radius on the page */
export const deepFor = (eye) => (EYE * LENS) / eye;

const xy = ([x, y]) => [x, y];
const arc = (cam, r, from, to, up, parts = 3) => Array.from({ length: parts + 1 }, (_, i) => cam.at(r, mix(from, to, i / parts), up));
const sector = (cam, r0, r1, from, to, up) => [...arc(cam, r0, from, to, up), ...arc(cam, r1, to, from, up)];

/** The tiled floor at the bottom, lit by the oval glass that lies in it. The tiles are the ones of the near mirror in H.09. scale = size against that picture, light 0..1 */
export function wellFloor(ctx, cam, middle, scale, light = 1) {
  ctx.save();
  ctx.translate(cam.x, cam.y);
  ctx.rotate(cam.turn);
  ctx.scale(2 * scale, 2 * scale);
  ctx.translate(-middle[0] / 2 - 3 * 118, -middle[1] / 2 - 4 * 118);
  tileWall(ctx, 'well floor', { x: middle[0] / 2 + 3 * 118, y: middle[1] / 2 + 4 * 118, rx: 320, ry: 415, reach: 620 }, light, { tile: 118, width: 1720, height: 1530 });
  ctx.restore();
}
/** The round wall between the turns, in the dark */
export function wellWall(ctx, cam) {
  form(ctx, (c) => { c.rect(-200, -200, 2400, 1500); c.moveTo(cam.x + cam.wall, cam.y); c.arc(cam.x, cam.y, cam.wall, 0, 7, true); }, '#0b1140', (c) => {
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * 2 * Math.PI;
      c.strokeStyle = rgba('#4a63c4', 0.16);
      c.lineWidth = 3;
      c.beginPath();
      trace(c, [cam.at(WALL, a, 0), cam.at(WALL, a, cam.deep - 0.9)], false);
      c.stroke();
    }
  }, (c) => halo(c, cam.x, cam.y, cam.wall * 1.7, '#c27a34', 0.75, { grain: 0.3 }));
}
/** Steps from `from` to `to`. wound = how many have already unrolled out of the rail, the last one still grows */
export function stairs(ctx, cam, from, to, { wound = STEPS, light = 1 } = {}) {
  for (let k = from; k < Math.min(to, STEPS); k++) {
    const grown = s2(clamp(wound - k));
    const up = (k + 1) * RISE;
    if (grown <= 0 || cam.deep - up < 0.3) continue;
    const [a, b] = [stairAngle(k), stairAngle(k + grown)];
    const outer = mix(EYE, WALL, grown);
    const tread = sector(cam, EYE, outer, a, b, up);
    const warm = Math.round(12 * light * Math.exp(-((up / 2.1) ** 1.6))) / 12; // light from below, it dies away on the way up
    const near = Math.round(10 * clamp((up - (cam.deep - 3.2)) / 2.4)) / 10; // close to the lens they are only dark shapes
    const mid = (a + b) / 2;
    const [in0, out0] = [cam.at(EYE, mid, up), cam.at(outer, mid, up)];
    const [low, high] = [cam.at((EYE + WALL) / 2, a, up), cam.at((EYE + WALL) / 2, b, up)];
    const tone = (cold, hot) => mixHex(heat(cold, hot, warm), '#060a28', near);
    form(ctx, tread, tone('#202f86', '#a8683a'),
      fade(...xy(out0), ...mid2(in0, out0, 0.35), tone('#0e1650', '#54304a'), 0.9),
      fade(...xy(in0), ...mid2(in0, out0, 0.5), tone('#4964cc', '#ffd27a'), 0.92));
    if (grown >= 1) { // the runner in the middle of the step
      const [r0, r1] = [mix(EYE, WALL, 0.25), mix(EYE, WALL, 0.78)];
      form(ctx, sector(cam, r0, r1, a, b, up), tone('#3a2a72', '#7a3350'), fade(...xy(cam.at(r0, mid, up)), ...xy(cam.at(mix(r0, r1, 0.7), mid, up)), tone('#5a4ba6', '#d58a52'), 0.8));
      for (const r of [r0 + 0.045, r1 - 0.045]) stroke(ctx, arc(cam, r, a, b, up), tone('#7f74c8', '#ffd48a'), 0.014 * in0[2], 0.75);
    }
    // the next step throws its shadow on this one, the edge in front catches the light
    form(ctx, sector(cam, EYE, outer, mix(a, b, 0.62), b, up), null, fade(...xy(high), ...mid2(high, low, 0.4), '#070a2a', 0.8));
    stroke(ctx, [cam.at(EYE, a, up), cam.at(outer, a, up)], tone('#6f8ce6', '#ffe6ae'), 0.03 * in0[2], 0.9);
    // posts and the rail on them
    if (cam.deep - up > 1.25) {
      const post = (angle) => [cam.at(EYE + 0.03, angle, up), cam.at(EYE + 0.03, angle, up + 0.9)];
      stroke(ctx, post(mix(a, b, 0.3)), tone('#141d5c', '#5a3222'), 0.026 * in0[2]);
      stroke(ctx, post(mix(a, b, 0.8)), tone('#141d5c', '#5a3222'), 0.026 * in0[2]);
    }
  }
  if (to >= STEPS) rail(ctx, cam, 0, Math.min(STEPS, wound)); // nothing on the lower steps reaches as far in as the rail
}
/** The golden rail along the steps from … to, in one piece */
function rail(ctx, cam, from, to) {
  const last = Math.min(to, (cam.deep - 1.35) / RISE);
  if (last - from < 0.3) return;
  const count = Math.ceil((last - from) * 3);
  const line = Array.from({ length: count + 1 }, (_, i) => cam.at(EYE + 0.02, stairAngle(mix(from, last, i / count)), 0.9 + (mix(from, last, i / count) + 0.5) * RISE));
  const picks = (share, inwards) => [line.map(([x, y]) => [x + (cam.x - x) * inwards, y + (cam.y - y) * inwards]), Array.from({ length: 24 }, (_, i) => share * line[Math.round((i / 23) * count)][2])];
  const [thick, wide] = picks(0.045, 0);
  form(ctx, limb(thick, wide, count), P.g4);
  const [glint, thin] = picks(0.014, 0.017);
  form(ctx, limb(glint, thin, count), P.g1);
}
const mid2 = (a, b, share) => [mix(a[0], b[0], share), mix(a[1], b[1], share)];
function stroke(ctx, points, colour, width, alpha = 1) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.lineCap = 'round';
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  trace(ctx, points, false);
  ctx.stroke();
  ctx.restore();
}
/** Outline around a cloud of points */
function hull(points) {
  const sorted = points.toSorted((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => list.reduce((line, p) => {
    while (line.length > 1 && (line.at(-1)[0] - line.at(-2)[0]) * (p[1] - line.at(-2)[1]) - (line.at(-1)[1] - line.at(-2)[1]) * (p[0] - line.at(-2)[0]) <= 0) line.pop();
    line.push(p);
    return line;
  }, []);
  return [...half(sorted).slice(0, -1), ...half(sorted.toReversed()).slice(0, -1)];
}

/** Something on the stairs: a frame of its own at radius r and angle a, `up` metres high. at(along, out, high): along = down the stairs, out = towards the wall */
function onStairs(cam, r, a, up) {
  return (along, out, high) => {
    const [sin, cos] = [Math.sin(a), Math.cos(a)];
    const [px, py] = [r * cos - along * sin + out * cos, r * sin + along * cos + out * sin];
    return cam.at(Math.hypot(px, py), Math.atan2(py, px), up + high);
  };
}
const CASE = { long: 1.22, wide: 0.84, high: 0.5 };
/** The suitcase on the stairs. angle = where its middle lies, up = height of its lower end, tip = metres its upper end is lifted, skew = turned on the step. Returns the place of its handle */
export function caseOnStairs(ctx, cam, { r = 2.06, angle, up, tip = 0, skew = 0, handle = 0.1 }) {
  const place = onStairs(cam, r, angle, up);
  const [cs, ss] = [Math.cos(skew), Math.sin(skew)];
  const at = (u, v, w) => { // u −1..1 along (1 = lower end), v −1..1 across, w 0..1 height
    const [a, o] = [(u * CASE.long) / 2, (v * CASE.wide) / 2];
    return place(a * cs - o * ss, a * ss + o * cs, w * CASE.high + tip * (1 - u) * 0.5);
  };
  const box = (inset, w) => { // rounded rectangle on one level
    const points = [];
    for (const [cu, cv, start] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) {
      for (let i = 0; i <= 4; i++) {
        const q = ((start + i / 4) * Math.PI) / 2;
        const [ru, rv] = [0.17, 0.25];
        points.push(at((cu * (1 - ru) + ru * Math.cos(q)) * inset, (cv * (1 - rv) + rv * Math.sin(q)) * inset, w));
      }
    }
    return points;
  };
  const [bottom, top] = [box(0.97, 0), box(1, 1)];
  const [mx, my, size] = at(0, 0, 1);
  const whole = hull([...bottom, ...top].map(xy));
  // its shadow falls outwards, away from the light in the eye
  form(ctx, hull([...bottom.map(xy), ...bottom.map(([x, y]) => [x + (x - cam.x) * 0.16, y + (y - cam.y) * 0.16])]), 'rgba(7,9,40,.62)');
  const [dx, dy] = [(mx - cam.x) / Math.hypot(mx - cam.x, my - cam.y), (my - cam.y) / Math.hypot(mx - cam.x, my - cam.y)];
  const far = 0.62 * size;
  body(ctx, whole, '#17236e', fade(mx - dx * far, my - dy * far, mx - dx * far * 0.35, my - dy * far * 0.35, '#e79a4a', 0.95), rim(whole, '#080c34', 0.03 * size, 0.7));
  body(ctx, top, '#3552c4', fade(mx + dx * far, my + dy * far, mx - dx * far * 0.3, my - dy * far * 0.3, '#16226c', 0.95), fade(mx - dx * far * 1.1, my - dy * far * 1.1, mx, my, '#8fa6f2', 0.85), rim(top, '#ffd79a', 0.028 * size, 0.8, { fall: 1.2 }));
  for (const v of [-0.56, -0.2, 0.2, 0.56]) { // ribs
    const line = (shift) => limb([at(-0.72, v + shift, 1.02), at(0.72, v + shift, 1.02)].map(xy), [0.036 * size, 0.036 * size], 6);
    form(ctx, line(0), '#1f2f8c');
    stroke(ctx, [at(-0.7, v - 0.05, 1.02), at(0.7, v - 0.05, 1.02)], '#9db2f8', 0.012 * size, 0.75);
  }
  for (const u of [0.97]) for (const v of [-0.72, 0.72]) form(ctx, limb([at(u, v - 0.12, 0.2), at(u, v + 0.12, 0.2)].map(xy), [0.055 * size, 0.055 * size], 6), '#0b1036', fade(mx - dx * far, my - dy * far, mx, my, '#c97a3a', 0.6)); // wheels
  const grip = [at(-1, -0.26, 0.8), at(-1 - handle * 1.6, -0.2, 0.95), at(-1 - handle * 1.8, 0, 1), at(-1 - handle * 1.6, 0.2, 0.95), at(-1, 0.26, 0.8)].map(xy);
  form(ctx, limb(grip, [0.034 * size, 0.036 * size, 0.036 * size, 0.036 * size, 0.034 * size], 20), '#0a0f38', fade(mx - dx * far, my - dy * far, mx + dx * far * 0.4, my + dy * far * 0.4, '#d58a52', 0.8));
  return { hands: [-0.12, 0.12].map((v) => at(-1 - handle * 1.8, v * 1.6, 1)) };
}
/**
 * You from above on the stairs, turned down the stairs to the suitcase. angle, up = where your feet are, back = metres you lean away from it, crouch 0..1, hands = the two places on the page that your hands hold, ease 0..1 = the arms let go and hang in the air
 */
export function youFromAbove(ctx, cam, { r = 2.1, angle, up, back = 0.2, crouch = 0, hands, age = 60, sway = 0 }) {
  const place = onStairs(cam, r, angle, up);
  const tall = 1 - 0.16 * crouch;
  const ringOf = (along, out, high, ra, ro, count = 14) => Array.from({ length: count }, (_, i) => { const a = (i / count) * 2 * Math.PI; return xy(place(along + ra * Math.cos(a), out + ro * Math.sin(a), high)); });
  const [hem, chest, head] = [ringOf(0.02 - 0.3 * back, 0, 0.55 * tall, 0.27, 0.33), ringOf(-0.92 * back, sway * 0.4, 1.3 * tall, 0.17, 0.27), place(-1.12 * back + 0.1, sway, 1.56 * tall)];
  const size = head[2];
  const outward = Math.atan2(head[1] - cam.y, head[0] - cam.x);
  const [ox, oy] = [Math.cos(outward), Math.sin(outward)];
  // shadow, away from the light
  const feet = place(0, 0, 0);
  form(ctx, limb([xy(feet), [feet[0] + ox * 60 + 14, feet[1] + oy * 60], [head[0] + ox * 70, head[1] + oy * 70]], [0.22 * feet[2], 0.27 * feet[2], 0.16 * feet[2]], 16), 'rgba(7,9,40,.6)');
  for (const side of [-1, 1]) {
    const [shoe, knee] = [place(0.12 + 0.12 * side, 0.15 * side, 0.06), place(0.06, 0.13 * side, 0.55)];
    form(ctx, limb([xy(place(-0.02 + 0.12 * side, 0.15 * side, 0.05)), xy(shoe)], [0.075 * shoe[2], 0.07 * shoe[2]], 8), '#0a0e30');
    form(ctx, limb([xy(place(0.12 * side, 0.15 * side, 0.1)), xy(knee)], [0.085 * shoe[2], 0.1 * shoe[2]], 8), '#1a2560', fade(shoe[0] - ox * 20, shoe[1] - oy * 20, knee[0], knee[1], '#8a5a50', 0.7));
  }
  const coat = hull([...hem, ...chest]);
  const [mx, my] = [(hem[0][0] + chest[7][0]) / 2, (hem[0][1] + chest[7][1]) / 2];
  const far = 0.42 * size;
  body(ctx, coat, '#e0a02a', fade(mx + ox * far, my + oy * far, mx - ox * far * 0.2, my - oy * far * 0.2, '#8a4a1e', 0.92), fade(mx - ox * far * 1.1, my - oy * far * 1.1, mx, my, '#ffe391', 0.95), rim(coat, '#7a4018', 0.03 * size, 0.6));
  // the arms go to the handle
  [-1, 1].forEach((side, i) => {
    const shoulder = xy(place(-0.88 * back + 0.02, 0.25 * side + sway * 0.4, 1.28 * tall));
    const target = xy(hands[side < 0 ? 0 : 1]);
    const elbow = [mix(shoulder[0], target[0], 0.5) + 0.06 * size * side * ox, mix(shoulder[1], target[1], 0.5) + 0.06 * size * side * oy];
    const cuff = mid2(elbow, target, 0.8);
    form(ctx, limb([cuff, target], [0.05 * size, 0.062 * size], 10), '#c58a5f', fade(target[0] + ox * 12, target[1] + oy * 12, target[0] - ox * 6, target[1] - oy * 6, '#6d4336', 0.8));
    const sleeve = limb([shoulder, elbow, cuff], [0.095 * size, 0.082 * size, 0.074 * size], 18);
    body(ctx, sleeve, i ? '#eab038' : '#d8962a', fade(elbow[0] + ox * 0.1 * size, elbow[1] + oy * 0.1 * size, elbow[0] - ox * 0.03 * size, elbow[1] - oy * 0.03 * size, '#8a4a1e', 0.9), rim(sleeve, '#ffe391', 0.022 * size, 0.6));
  });
  // hood, then the crown of the bob
  const hood = ringOf(-1.12 * back - 0.08, sway * 0.8, 1.42 * tall, 0.17, 0.21);
  body(ctx, hood, '#c98524', fade(head[0] - ox * 0.24 * size, head[1] - oy * 0.24 * size, head[0], head[1], '#ffd86e', 0.8), rim(hood, '#7a4018', 0.03 * size, 0.7));
  const { base, strand, shade } = hairAt(age);
  const [hx, hy] = head;
  const facing = angle + Math.PI / 2 + cam.turn;
  const crown = Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * 2 * Math.PI; const rr = 0.166 * size * (1 + 0.05 * Math.sin(a * 5 + 1)); return [hx + Math.cos(a + facing) * rr * 1.08, hy + Math.sin(a + facing) * rr]; });
  body(ctx, crown, base, fade(hx + ox * 0.17 * size, hy + oy * 0.17 * size, hx - ox * 0.03 * size, hy - oy * 0.03 * size, shade, 0.95), fade(hx - ox * 0.18 * size, hy - oy * 0.18 * size, hx, hy, strand, 0.95));
  for (let i = 0; i < 13; i++) { // the hair falls from the crown to all sides
    const a = facing + ((i + 0.5) / 13) * 2 * Math.PI;
    stroke(ctx, [[hx + Math.cos(a) * 0.035 * size, hy + Math.sin(a) * 0.035 * size], [hx + Math.cos(a + 0.2) * 0.135 * size, hy + Math.sin(a + 0.2) * 0.13 * size]], i % 2 ? strand : shade, 0.007 * size, 0.6);
  }
}
