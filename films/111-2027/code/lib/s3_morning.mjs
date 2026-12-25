// 3.28 · The store from inside, before anybody is there. The shutter goes up slat by slat, the light comes over the floor to the counter, and Kaia turns the key.
import { art, blob, canvas, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, P, personF, rgba, s2, scaled, sh, soft, trace, W } from '../../../../bausatz/index.mjs';
import { mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { DOOR_DISC, noHands } from './s3_interview.mjs';
import { clipped, fullArm, type } from './s3_teile.mjs';

/** In metres: how far the front of the store is, how wide and high its glass, where the door is in it. x to the right, y up, z away from us */
const FRONT = { z: 8, x0: -4.3, x1: 3.05, high: 3, door: [1.32, 2.62], doorHigh: 2.35 };
const SLATS = 19;
const SUN = { long: 1.16, side: -0.2 }; // where the light of one metre of height ends on the floor
const LOCK = { x: 1.47, y: 1.03 };

/** When what happens in 3.28 */
export function morningPlan(s) {
  const a = s.r('3.28');
  const w = (word, nth = 0) => s.T.G(word, nth, a - 0.05);
  return { a, shutter: a + 0.16, name: w('kaia'), age: w('twenty-two'), comes: w('comes'), unlocks: w('unlocks'), door: w('door'), end: s.r('3.29') };
}
/** A camera that looks straight at the front: x, y, z = where it stands, yh = height of the horizon and px = where its x lies on the screen */
const view = ({ x, y, z, yh, px, f = 1250 }) => ({
  y, z, yh, f, k: (Z) => f / (Z - z), X: (X, Z) => px + ((X - x) * f) / (Z - z), Y: (Y, Z) => yh + ((y - Y) * f) / (Z - z),
});
function morningCamera(t, plan) {
  const go = smooth(plan.comes - 0.34, plan.comes + 1.22, t);
  const creep = lin(plan.a, plan.comes, t);
  const after = lin(plan.comes + 1.1, plan.end, t);
  return view({ x: mix(-0.35, 1.24, go), y: mix(2.25, 1.6, go), z: mix(0.12 * creep, 4.1 + 0.12 * after, go), yh: mix(296, 372, go), px: mix(960, 850, go) });
}
/** How far the shutter is up, 0..1. It runs evenly: the light on the floor would show every jerk */
function openAt(t, plan) {
  const x = clamp((t - plan.shutter) / 2.1);
  return mix(x, s2(x), 0.6);
}

// ── outside ──
const street = () => art('morning street', 1700, 800, (c) => { // 100 px = 1 m, its lower edge is the pavement
  form(c, (q) => q.rect(0, 0, 1700, 800), '#e58a8c', sh(0, -40, 0, 480, '#5a4dac', 0.95), sh(0, 840, 0, 470, '#ffb880', 0.9));
  halo(c, 1060, 470, 360, '#ffdc9c', 0.95);
  form(c, circlePts(1062, 452, 96, 80), '#fffdf0');
  // the houses across the street, uphill is on the left from in here. They stand against the light
  for (const [x0, x1, top, tone, dark] of [[-20, 250, 150, '#84599f', '#5a4192'], [240, 520, 260, '#9c6aa6', '#6d4d9a'], [510, 760, 350, '#b87fa8', '#83599f'], [1330, 1540, 470, '#b87fa8', '#83599f'], [1530, 1720, 540, '#9c6aa6', '#6d4d9a']]) {
    form(c, [[x0, 800], [x0, top], [x0 + 24, top - 26], [x1 - 24, top - 26], [x1, top], [x1, 800]], tone, sh(x0 - 10, 0, x0 + 130, 0, dark, 0.75), sh(0, 780, 0, top + 120, '#f0a68e', 0.7));
    for (let y = top + 50; y < 640; y += 128) for (let x = x0 + 44; x < x1 - 50; x += 92) form(c, (q) => q.rect(x, y, 38, 72), (x + y) % 3 ? rgba(dark, 0.85) : '#ffcf8e', sh(x, y + 90, x, y, '#f0a68e', 0.5)); // a few of them are up
  }
  form(c, [[-10, 640], [1710, 742], [1710, 810], [-10, 810]], '#9a69ab', sh(0, 800, 0, 660, '#5f479a', 0.75), sh(1100, 690, 760, 660, '#ffcf9c', 0.85));
}, 1.2);

// ── the shutter ──
const slat = () => art('morning slat', 1200, 32, (c) => {
  form(c, (q) => q.rect(0, 0, 1200, 32), '#3a2c86', sh(0, 34, 0, 8, '#171040', 0.95), sh(0, -4, 0, 12, '#8a78d2', 0.8), sh(-40, 0, 320, 0, '#171040', 0.6), sh(1240, 0, 900, 0, '#171040', 0.6));
}, 1);

// ── the light on the floor, seen from above: 200 px = 1 m, its upper edge is the front of the store ──
const PLAN = { px: 200, x0: -5.4, wide: 9.6, deep: 4.2 };
const planX = (x) => (x - PLAN.x0) * PLAN.px;
/** Where the light through a point of the glass (x, height h) arrives */
const lands = (x, h) => [planX(x + SUN.side * h), SUN.long * h * PLAN.px];
function lightOnTheFloor(t, plan, open, figure) {
  const [picture, c] = memo('morning floor light', () => canvas(PLAN.wide * PLAN.px, PLAN.deep * PLAN.px));
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, picture.width, picture.height);
  const { x0, x1, high, door, doorHigh } = FRONT;
  const strip = (from, to) => [lands(x0, from), lands(x1, from), lands(x1, to), lands(x0, to)];
  const up = open * high;
  if (up > 0.01) form(c, strip(0, up), '#ffbd86', sh(0, -10, 0, 380, '#ffe6b4', 0.95), sh(0, 840, 0, 340, '#dd8398', 0.7));
  // through every gap of the closed part falls one thin line
  for (let i = 0; i < SLATS; i++) {
    const h = ((i + 1) / SLATS) * high;
    if (h > up + 0.01) form(c, strip(h - 0.022, h), mixHex('#c98fb0', '#ffd9ae', Math.round(8 * (1 - i / SLATS)) / 8));
  }
  // what stands in the way of the light: the bars of the window, the frame of the door, Kaia
  const shade = (points) => form(c, points, '#4a2f7c');
  const bar = (x, from, to, half = 0.045) => shade([lands(x - half, from), lands(x + half, from), lands(x + half, to), lands(x - half, to)]);
  if (up > 0.01) {
    for (const x of [-1.42, 1.32, 2.62]) bar(x, 0, Math.min(up, high));
    if (up > doorHigh) shade([lands(door[0], doorHigh), lands(door[1], doorHigh), lands(door[1], doorHigh + 0.1), lands(door[0], doorHigh + 0.1)]);
    c.save();
    c.beginPath();
    trace(c, strip(0, up));
    c.clip();
    if (figure) {
      const [fx, fy] = lands(figure.x, 0.0);
      c.save();
      c.translate(fx, fy);
      c.transform(1, 0, -SUN.side, -SUN.long, 0, 0); // head first towards us
      c.scale(PLAN.px, PLAN.px);
      c.drawImage(figureShadow(), -0.45, -1.9, 0.9, 2); // slim, so that it looks long from up here
      c.restore();
    }
    // her name, cut out of the light. Stretched, because we look at it flat
    for (const [text, x, h0, h1, size, align] of [['KAIA', -1.62, 0.62, 1.66, 176, 'right'], ['RIVERA', -1.24, 0.62, 1.66, 176, 'left'], ['22', -2.82, 1.88, 2.64, 268, 'left']]) { // every word in one pane, no bar crosses a letter
      const [tx] = lands(x, (h0 + h1) / 2);
      const tall = (h1 - h0) * SUN.long * PLAN.px;
      c.save();
      c.translate(tx, h1 * SUN.long * PLAN.px);
      c.scale(1, tall / (size * 0.7));
      type(c, text, 0, 0, { size, sp: 4, align, color: '#3a2470' });
      c.restore();
    }
    c.restore();
  }
  return picture;
}
const figureShadow = () => art('morning kaia shadow', 480, 640, (c) => {
  const look = { ...CAST.kaia };
  const flat = '#4a2f7c';
  personF(c, 240, 608, 1.68 * 320, { look: { coat: [flat, flat, flat], legs: [flat, flat, flat], skin: [flat, flat, flat], shoe: flat, hair: flat, jaw: look.jaw, flat: true }, hair: 'bun', arms: 'down' });
}, 1);
/** Lays a picture seen from above on the floor, row by row of the screen. z0 = far edge, deep = metres towards us */
function lay(ctx, cam, picture, { x0, wide, z0, deep }) {
  const { width, height } = picture;
  const step = 2;
  const zAt = (y) => cam.z + (cam.y * cam.f) / (y - cam.yh);
  const last = Math.min(H + 10, cam.Y(0, Math.max(z0 - deep, cam.z + 0.3)));
  for (let y = cam.Y(0, z0); y < last; y += step) {
    const [far, near] = [Math.min(z0, zAt(y)), Math.max(z0 - deep, zAt(y + step))];
    const from = ((z0 - far) / deep) * height;
    const middle = (near + far) / 2;
    ctx.drawImage(picture, 0, from, width, Math.max(0.6, ((far - near) / deep) * height), cam.X(x0, middle), y, wide * cam.k(middle), step + 0.7);
  }
}

// ── in the store ──
/** The machine from behind: dark, only its edge shines. rim = her own light, day = the light of the door on it */
export function fromBehind(ctx, x, y, r, t, { rim = 1, day = 0 } = {}) {
  halo(ctx, x, y, r * 1.55, P.c2, 0.6 * rim);
  form(ctx, limb([[x, y - r * 0.9], [x, y - r * 3]], [r * 0.045, r * 0.045]), '#17103f', sh(x + r * 0.09, 0, x - r * 0.02, 0, '#e7a5a0', 0.7 * day));
  form(ctx, circlePts(x, y, r, 120), '#0f0a33', sh(x + r * 0.9, y + r * 0.75, x + r * 0.25, y + r * 0.2, '#c5789a', 0.65 * day));
  const turn = spin(t, -20, 1.4);
  for (let i = 0; i < 16; i++) { // the back of its blades
    const a = turn + (i / 16) * 2 * Math.PI;
    const at = (share, off) => [x + r * share * Math.cos(a + off), y + r * share * Math.sin(a + off)];
    form(ctx, (q) => blob(q, [[...at(0.26, 0.05), 1], at(0.6, 0.26), [...at(0.93, 0.3), 1], [...at(0.93, 0.04), 1], at(0.58, 0.05)]), '#1b1450', sh(...at(0.95, 0.34), ...at(0.8, 0.12), P.c3, 0.85 * rim));
  }
  for (let i = 0; i < 3; i++) { // it hangs in three arms
    const a = -Math.PI / 2 + (i / 3) * 2 * Math.PI;
    form(ctx, limb([[x + r * 0.2 * Math.cos(a), y + r * 0.2 * Math.sin(a)], [x + r * 0.94 * Math.cos(a), y + r * 0.94 * Math.sin(a)]], [r * 0.055, r * 0.045]), '#0b0728', sh(x + r * 0.5 * Math.cos(a) + 14, y + r * 0.5 * Math.sin(a) + 14, x + r * 0.5 * Math.cos(a), y + r * 0.5 * Math.sin(a), '#d58ea0', 0.4 * day));
  }
  form(ctx, circlePts(x, y, r * 0.24, 60), '#0b0728', sh(x + r * 0.26, y + r * 0.2, x, y, '#e7a5a0', 0.7 * day));
  form(ctx, circlePts(x, y, r * 0.09, 40), '#241a5c');
  const edge = (q) => { q.arc(x, y, r * 1.006, 0, 2 * Math.PI); q.moveTo(x + r * 0.968, y); q.arc(x, y, r * 0.968, 2 * Math.PI, 0, true); };
  form(ctx, edge, mixHex('#17607c', '#4fc9e6', Math.round(12 * rim) / 12), sh(x - r, y + r, x - r * 0.1, y + r * 0.1, '#d6fbff', 0.9 * rim), sh(x + r, y - r, x + r * 0.2, y - r * 0.1, '#1a6a92', 0.7), sh(x + r * 1.1, y + r * 0.8, x + r * 0.55, y + r * 0.3, '#ffc9a0', 0.9 * day));
}
/** Walls and ceiling round the front, in metres of the plane of the front (100 px = 1 m) */
const around = (lit) => art(`morning wall ${lit}`, 2400, 900, (c) => {
  c.translate(1200, 560); // x = 0, y = 0 of the front
  const { x0, x1, high } = FRONT;
  const [hx0, hx1, hy] = [x0 * 100, x1 * 100, -high * 100];
  const withHole = (l, top, r, bottom) => (q) => { // the opening runs the other way round, so it stays empty
    q.moveTo(l, top); q.lineTo(r, top); q.lineTo(r, bottom); q.lineTo(l, bottom); q.closePath();
    q.moveTo(hx0, hy); q.lineTo(hx0, 0); q.lineTo(hx1, 0); q.lineTo(hx1, hy); q.closePath();
  };
  form(c, withHole(-1200, -560, 1200, 340), lit ? '#6a4a98' : '#281b5c', sh(0, -560, 0, -200, lit ? '#3b2872' : '#150e3c', 0.9), sh(-1200, 0, -500, 0, '#1b1248', 0.8), sh(1200, 0, 420, 0, '#1b1248', 0.8));
  c.save();
  c.beginPath();
  withHole(-1200, -560, 1200, 0)(c);
  c.clip();
  for (let x = -1180; x < 1200; x += 62) form(c, (q) => q.rect(x, -560, 3, 560), rgba('#120b36', 0.5));
  c.restore();
  form(c, withHole(hx0 - 26, hy - 40, hx1 + 26, 1), lit ? '#3a2872' : '#1c1348', sh(0, hy - 44, 0, hy - 10, lit ? '#a87fb4' : '#3a2a78', 0.7));
}, 1.6);
/** Everything on the counter seen from the back: the register, the plate, a plant. origin = where the counter's edge is, 300 px = 1 m */
const onTheCounter = () => art('morning counter things', 900, 260, (c) => {
  c.translate(300, 236);
  const rim = (x) => sh(0, -190, 0, -120, '#ffc7a4', 0.55 + 0 * x);
  form(c, [[-200, 0], [-186, -52], [-70, -52], [-56, 0]], '#150e3c', sh(0, -56, 0, -44, '#ffc7a4', 0.9)); // the plate BOSS
  form(c, (q) => blob(q, [[150, 0, 1], [152, -46], [166, -80], [192, -94], [268, -94], [294, -80], [308, -46], [310, 0, 1]]), '#150e3c', sh(0, -100, 0, -82, '#ffc7a4', 0.9), rim(0));
  form(c, (q) => q.roundRect(186, -128, 88, 40, 6), '#150e3c', sh(0, -132, 0, -120, '#ffc7a4', 0.95));
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.27;
    form(c, limb([[470, -44], [470 + 52 * Math.cos(a), -44 + 52 * Math.sin(a)], [470 + 104 * Math.cos(a) * 1.1, -40 + 96 * Math.sin(a)]], [3, 9, 1]), '#1a1550', sh(0, -150, 0, -90, '#ffc7a4', 0.7));
  }
  form(c, [[434, -52], [506, -52], [496, 0], [444, 0]], '#150e3c', sh(0, -56, 0, -44, '#ffc7a4', 0.8));
}, 2);

/** Where she hangs on the screen and how much of the morning lies on her, for the passage */
export function herPlace(t, s) {
  const plan = morningPlan(s);
  const cam = morningCamera(t, plan);
  return { x: cam.X(-0.98, 1.6), y: cam.Y(2.44, 1.6) + 6 * Math.sin(t * 1.3), r: 0.43 * cam.k(1.6), day: 0.9 * s2(openAt(t, plan)) };
}
/** One of Kaia's arms while she stands in the door, the light behind her. reach 0..1 = how far this hand is at the lock, lock = the lock in her units, swing = how far her arms swing as she walks */
function armAtTheDoor(c, side, reach, lock, swing) {
  const name = side < 0 ? 'right' : 'left';
  const ahead = Math.max(0, side * swing);
  const palm = [mix(side * (146 - 0.5 * ahead), lock[0], reach), mix(-426 - ahead, lock[1], reach)];
  const elbow = [mix(side * 143, -134, reach), mix(-606, -592, reach)];
  const how = { pose: mixPose(POSE.relaxed, POSE.pinch, reach), side: name, ...turnTo([mix(side * 0.05, -0.94, reach), mix(1, -0.2, reach), mix(0.12, 0, reach)], [mix(-side, 0.1, reach), mix(0, -0.4, reach), mix(0.05, -0.9, reach)], name) };
  fullArm(c, CAST.kaia, [side * 98, -768], palm, how, { elbow, size: 112, wide: [45, 40, 29], sun: [side * 0.86, -0.4], shine: 0.95, rim: 0.2, shade: 0.7 });
}
/** 3.28. show = { her: false } leaves the machine out (for the passage), more = so many px the room goes on beyond the right edge */
export function morning(ctx, t, s, show = {}) {
  const plan = morningPlan(s);
  const cam = morningCamera(t, plan);
  const open = openAt(t, plan);
  const day = s2(open);
  const { z, x0, x1, high, door, doorHigh } = FRONT;
  const k = cam.k(z);
  const swing = 1.8 * smooth(plan.door - 0.06, plan.door + 0.95, t); // the door turns in towards us
  const walk = smooth(plan.comes - 0.3, plan.comes + 0.62, t);
  const enter = smooth(plan.door + 0.35, plan.end + 0.55, t);
  const figure = { x: mix(2.42, 1.97, walk), z: mix(9.7, 8.42, walk) - 0.9 * enter };
  // ── the floor of the store, then its front ──
  const floorY = cam.Y(0, z);
  const all = W + 20 + (show.more ?? 0);
  form(ctx, (q) => q.rect(-10, floorY - 2, all, H - floorY + 12), mixHex('#24174f', '#4b2f7c', Math.round(16 * day) / 16), sh(0, H + 40, 0, floorY + 60, '#150d3a', 0.8));
  for (let i = -16; i <= 16; i++) form(ctx, limb([[cam.X(i * 0.62, z), floorY], [cam.X(i * 0.62, Math.max(cam.z + 0.5, 2.7)), cam.Y(0, Math.max(cam.z + 0.5, 2.7))]], [0.8, 4]), rgba('#120b36', 0.45));
  lay(ctx, cam, lightOnTheFloor(t, plan, open, { x: figure.x }), { x0: PLAN.x0, wide: PLAN.wide, z0: z, deep: PLAN.deep });
  // outside
  clipped(ctx, [[cam.X(x0, z), cam.Y(high, z)], [cam.X(x1, z), cam.Y(high, z)], [cam.X(x1, z), floorY + 1], [cam.X(x0, z), floorY + 1]], (c) => {
    const far = 13;
    const size = cam.k(far) / 100;
    form(c, (q) => q.rect(cam.X(x0, z), cam.Y(0, far), (x1 - x0) * k, floorY + 4 - cam.Y(0, far)), '#b77ba8'); // close up the street ends above the step: no dark line between them
    c.drawImage(street(), cam.X(2.35, far) - 1062 * size, cam.Y(0, far) - 700 * size, 1700 * size, 800 * size);
    form(c, [[cam.X(x0, z), cam.Y(0, 9.6)], [cam.X(x1, z), cam.Y(0, 9.6)], [cam.X(x1, z), floorY + 4], [cam.X(x0, z), floorY + 4]], '#b77ba8', sh(0, floorY, 0, cam.Y(0, 9.6), '#5f479a', 0.7)); // the step
    if (open > 0.02) {
      const size1 = 1.68 * cam.k(figure.z);
      const [fx, fy] = [cam.X(figure.x, figure.z), cam.Y(0, figure.z)];
      form(c, (q) => blob(q, [[fx - size1 * 0.1, fy], [fx, fy - size1 * 0.02], [fx + size1 * 0.1, fy], [fx + size1 * 0.16, fy + size1 * 0.4], [fx - size1 * 0.2, fy + size1 * 0.4]]), rgba('#3a2470', 0.75)); // her shadow towards us, darker than the step
      const reach = smooth(plan.comes + 0.3, plan.unlocks - 0.1, t) * (1 - smooth(plan.door - 0.05, plan.door + 0.4, t));
      personF(c, fx, fy, size1, { t, ph: walk * 1.9 + enter * 1.2, amp: 0.85 * Math.max(Math.sin(Math.PI * walk) ** 0.6, Math.sin(Math.PI * clamp(enter * 1.05)) ** 0.6), look: CAST.kaia, hair: 'bun', arms: 'none', turn: -0.18 * reach, nod: -0.5 * reach, l: 1, r: 1, shade: 0.75 });
      scaled(c, fx, fy, size1 / 1000, (q) => {
        const lock = [((LOCK.x - figure.x) / 1.68) * 1000 + 14, -(LOCK.y / 1.68) * 1000];
        const swing = 34 * Math.max(Math.sin(Math.PI * walk), Math.sin(Math.PI * clamp(enter * 1.05))) * Math.sin((walk * 1.9 + enter * 1.2) * 2 * Math.PI);
        for (const side of [1, -1]) armAtTheDoor(q, side, side < 0 ? reach : 0, lock, swing);
      });
    }
    // what is still closed
    const each = high / SLATS;
    const lower = open * high;
    for (let i = 0; i < SLATS; i++) {
      const bottom = Math.max(lower, i * each) + (open >= 1 ? 9 : 0);
      const top = (i + 1) * each;
      if (top <= lower + 0.004) continue;
      const [ya, yb] = [cam.Y(top, z), cam.Y(bottom, z)];
      c.drawImage(slat(), cam.X(x0, z), ya + 1.6, (x1 - x0) * k, Math.max(1, yb - ya - 3.2));
      form(c, (q) => q.rect(cam.X(x0, z), ya - 1.5, (x1 - x0) * k, 3), rgba('#ffd2a4', 0.9));
    }
    form(c, (q) => q.rect(cam.X(x0, z), cam.Y(Math.min(lower, high), z) - 5, (x1 - x0) * k, 9), '#4a3a8c', sh(0, cam.Y(Math.min(lower, high), z) + 5, 0, cam.Y(Math.min(lower, high), z) - 3, '#ffd2a4', 0.95)); // the rail at its lower end. It is still there when the shutter is up
    // the bars of the window, dark against the light
    const wood = ['#2c1e62', sh(cam.X(x0, z), 0, cam.X(x1, z), 0, '#150d3a', 0.3)];
    const post = (x, half = 0.045) => form(c, (q) => q.rect(cam.X(x - half, z), cam.Y(high, z), 2 * half * k, high * k + 2), ...wood, sh(cam.X(x + half, z) + 3, 0, cam.X(x, z), 0, '#ffd2a4', 0.75 * day));
    form(c, (q) => q.rect(cam.X(x0, z), floorY - 0.16 * k, (door[0] - x0) * k, 0.16 * k + 2), ...wood, sh(0, floorY - 0.17 * k, 0, floorY - 0.1 * k, '#ffd2a4', 0.8 * day));
    form(c, (q) => q.rect(cam.X(door[0], z), cam.Y(doorHigh + 0.1, z), (door[1] - door[0]) * k, 0.1 * k), ...wood);
    for (const x of [-1.42, door[0], door[1]]) post(x);
  });
  // the wall round the front, dark and lit
  const size = k / 100;
  const place = [cam.X(0, z) - 1200 * size, floorY - 560 * size, 2400 * size, 900 * size];
  clipped(ctx, (c) => c.rect(-10, -10, all, floorY + 10), (c) => {
    c.drawImage(around(0), ...place);
    if (day > 0) {
      c.save();
      c.globalAlpha *= day;
      c.drawImage(around(1), ...place);
      c.restore();
      halo(c, cam.X(x0, z), cam.Y(1.6, z), 0.9 * k, '#ffc89a', 0.35 * day, { flat: 1.8 }); // the light spills over the frame
      halo(c, cam.X(x1, z), cam.Y(1.6, z), 0.9 * k, '#ffc89a', 0.35 * day, { flat: 1.8 });
    }
  });
  // ── the leaf of the door, open towards us ──
  const at = (share, y) => {
    const [px, pz] = [door[1] - 0.05 - share * 1.2 * Math.cos(swing), z - share * 1.2 * Math.sin(swing)];
    return [cam.X(px, pz), cam.Y(y, pz)];
  };
  const over = Math.round(16 * smooth(1.3, 1.75, swing)) / 16; // past the right angle we see its other side, and that one lies in the sun
  const frame = (a, b, y0, y1) => form(ctx, [at(a, y1), at(b, y1), at(b, y0), at(a, y0)], mixHex('#3a2a78', '#9a7cba', over), sh(0, at(0.5, y0)[1] + 10, 0, at(0.5, y1)[1] - 200, '#1a1148', 0.5 * (1 - over)), over < 0.5 && sh(at(b, 0)[0] - 3, 0, at(b, 0)[0] + 10, 0, '#ffd2a4', 0.6 * day), over > 0 && sh(at(0, 0)[0], 0, at(0.9, 0)[0], 0, '#ffdcb4', 0.8 * over));
  if (day > 0.02) form(ctx, [at(0.12, 0.3), at(0.88, 0.3), at(0.88, 2.2), at(0.12, 2.2)], rgba('#fff2d8', 0.12 + 0.12 * Math.sin(swing)));
  for (const [a, b, y0, y1] of [[0, 0.12, 0, doorHigh], [0.88, 1, 0, doorHigh], [0.1, 0.9, 0, 0.32], [0.1, 0.9, 2.18, doorHigh]]) frame(a, b, y0, y1);
  const turned = smooth(plan.unlocks - 0.02, plan.unlocks + 0.26, t);
  const [lx, ly] = at(0.945, LOCK.y);
  form(ctx, (q) => q.roundRect(lx - 0.045 * k, ly - 0.13 * k, 0.09 * k, 0.26 * k, 0.03 * k), '#d79f38', sh(lx + 0.05 * k, 0, lx - 0.02 * k, 0, '#5a2f4c', 0.8));
  ctx.save();
  ctx.translate(lx, ly);
  ctx.rotate(turned * Math.PI / 2);
  form(ctx, (q) => q.roundRect(-0.018 * k, -0.075 * k, 0.036 * k, 0.15 * k, 0.018 * k), '#fff0c0', sh(0.02 * k, 0, 0, 0, '#a5673a', 0.8));
  ctx.restore();
  const click = turned * (1 - smooth(plan.unlocks + 0.2, plan.unlocks + 0.62, t));
  if (click > 0) {
    halo(ctx, lx, ly, 0.55 * k * (0.6 + 0.4 * click), '#fff3cf', 0.95 * click);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 2 * Math.PI + 0.2;
      const [r0, r1] = [0.16 * k, (0.2 + 0.16 * turned) * k];
      form(ctx, limb([[lx + r0 * Math.cos(a), ly + r0 * Math.sin(a)], [lx + r1 * Math.cos(a), ly + r1 * Math.sin(a)]], [3, 1]), rgba('#fff3cf', click));
    }
  }
  // the bell over the door
  const ring = Math.exp(-Math.max(0, t - plan.door) * 2.2) * Math.sin(Math.max(0, t - plan.door) * 26) * 0.6;
  const [bx, by] = [cam.X(door[0] + 0.34, z - 0.1), cam.Y(doorHigh + 0.13, z - 0.1)];
  scaled(ctx, bx, by, k / 300, (c) => {
    form(c, limb([[0, -40], [0, 0]], [4, 4]), '#8a5f3a');
    c.rotate(ring);
    form(c, (q) => blob(q, [[-12, 0], [0, -6], [12, 0], [20, 34], [34, 52, 1], [-34, 52, 1], [-20, 34]]), '#d79f38', sh(40, 0, 0, 0, '#5a2f4c', 0.85), sh(-34, 0, -10, 0, '#fff0c0', 0.8 * day));
    form(c, circlePts(8 * Math.sin(ring * 6), 58, 8, 20), '#8a5f3a');
  });
  // ── close to us: the counter, and she over it ──
  const near = 2.6 - cam.z;
  if (near > 0.35) {
    const edge = cam.Y(1.02, 2.6);
    if (edge < H + 340) {
      form(ctx, (q) => q.rect(-10, edge, all, H - edge + 400), '#1c1248', sh(0, edge - 6, 0, edge + 16, '#ffc7a4', 0.25 + 0.7 * day), sh(960, edge + 20, 300, edge + 300, '#4b2f7c', 0.4 * day));
      const unit = cam.k(2.45) / 300; // 300 px = 1 m
      ctx.drawImage(onTheCounter(), cam.X(0.35, 2.45) - 300 * unit, edge + 6 - 236 * unit, 900 * unit, 260 * unit);
    }
  }
  const her = 1.6 - cam.z;
  if (her > 0.3) {
    const kk = cam.k(1.6);
    const [hx, hy] = [cam.X(-0.98, 1.6), cam.Y(2.44, 1.6) + 6 * Math.sin(t * 1.3)];
    if (hx > -0.8 * kk && show.her !== false) fromBehind(ctx, hx, hy, 0.43 * kk, t, { rim: 0.85, day: 0.9 * day });
  }
}

// ── 3.27 → 3.28 ──
/** We go once round her. She turns her back to us, and behind her comes the store from inside. */
export const roundHer = {
  k: 'fn', lead: 0.03, dur: 0.84,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.28', '3.29');
    const go = smooth(0, 1, u);
    const turned = Math.PI * smooth(0.04, 0.96, u);
    const push = 1 + 0.045 * lin(s.a, s.b + 0.2, t);
    const from = { x: 1060 + (DOOR_DISC.x - 1060) * push, y: 470 + (DOOR_DISC.y - 470) * push, r: DOOR_DISC.r * push };
    const to = herPlace(t, next);
    const shift = 2600 * go;
    ctx.save();
    ctx.translate(shift, 0);
    if (shift < W + 60) noHands(ctx, t, s, { disc: false, glow: 1 - 0.85 * smooth(0, 0.5, u) }); // her light goes with her
    ctx.restore();
    const edge = shift - 700 + 470 * smooth(0.45, 1, u); // the new picture ends here on the right, in the dark of a post close to us
    if (edge > -400) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-10, -10, edge + 10, H + 20);
      ctx.clip();
      ctx.translate(shift - 2600, 0);
      if (edge > 0) morning(ctx, t, next, { her: false, more: 480 });
      ctx.restore();
      if (edge < W + 420) ctx.drawImage(post(), edge - 420, -20, 840, H + 40);
    }
    const flat = Math.cos(turned);
    const place = { x: mix(from.x, to.x, go), y: mix(from.y, to.y, go), r: mix(from.r, to.r, go) };
    halo(ctx, place.x, place.y, place.r * 1.9, P.c2, 0.5 * smooth(0.03, 0.36, u) * (1 - smooth(0.62, 0.97, u)));
    ctx.save();
    ctx.translate(place.x, place.y);
    const thick = place.r * 0.16 * Math.sin(turned); // her edge
    form(ctx, (q) => q.ellipse(-thick * 0.5, 0, Math.abs(flat) * place.r + thick, place.r, 0, 0, 2 * Math.PI), '#0f5f7c', sh(0, -place.r, 0, place.r * 0.4, '#8fe6ff', 0.6));
    ctx.scale(Math.max(0.02, Math.abs(flat)), 1);
    ctx.translate(-place.x, -place.y);
    if (flat > 0) turbine(ctx, place.x, place.y, place.r, { turn: spin(t, -20, 1.4), blur: 0.35, lit: 0.95, glow: 0.8 });
    else fromBehind(ctx, place.x, place.y, place.r, t, { rim: 0.85, day: to.day });
    ctx.restore();
  },
};
/** Darkness with soft edges, a post that passes close to the lens */
const post = () => soft('morning post', 840, 1120, (c) => {
  c.fillStyle = '#0b0a2c';
  c.fillRect(230, -200, 380, 1520);
}, 60, 4);
