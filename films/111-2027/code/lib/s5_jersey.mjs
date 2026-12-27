// 5.04 · Kyle in the room of his son at night. The only light is a small star on the table before him. Out of a paper bag he pulls a jersey, so tiny that two fingers hold it, and on the wall behind it stands its shadow, as large as the jersey of a grown man.
// One sees this room already in 5.03, small, behind the one window that stands open.
import { art, clamp, form, glide, H, halo, limb, lin, mix, mixHex, orb, P, personS, plate, rgba, s2, sh, soft, spring, W, words } from '../../../../bausatz/index.mjs';
import { aim, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { smooth, through } from './passage.mjs';
import { CAST } from './people.mjs';
import { clipped } from './s3_teile.mjs';
import { longArm } from './s5_arm.mjs';
import { cot, jersey, jerseyPath } from './s5_teile.mjs';

const STAR = { x: 990, y: 958, r: 94 };
const KYLE = { x: 600, y: 2032, h: 1960 };
const BAG = { x: 882, y: 716, w: 232, h: 330 };
const SIZE = 206; // px of the width of the tiny jersey
const THROWN = 1.9; // so much larger is its shadow

export function dadPlan(s) {
  const w = (phrase) => s.T.G(phrase, 0, s.r('5.04') - 0.2);
  return { a: s.r('5.04'), still: s.r('5.04') - 0.6, dad: w('dad'), kyle: w('Kyle'), pulls: w('already') - 0.1, bought: w('bought'), opens: w('something') - 0.12, wear: w('wear'), clip: s.r('5.05') };
}

// ── the room ──
const ROOM_WALL = { x: -200, y: -440, w: 2320, h: 1500 }; // more than the picture: while the camera comes through the window one sees further up and down
const wallOfRoom = () => art('room of the crib at night', ROOM_WALL.w, ROOM_WALL.h, (c) => {
  const { x: left, y: top, w, h } = ROOM_WALL;
  const light = (x, y) => clamp(1 - Math.hypot((x + left - STAR.x) * 0.86, y + top - STAR.y + 30) / 1130);
  c.drawImage(plate(w, h, light, [[0, '#110b3c'], [0.3, '#26165a'], [0.52, '#4f2860'], [0.72, '#94474f'], [0.88, '#d97f42'], [1, '#ffc36c']], { grain: 0.2, seed: 504 }), 0, 0);
  c.translate(-left, -top);
  // panels on the wall, their edges catch the light from below
  for (const x of [40, 440, 840, 1240, 1650, 2050]) {
    form(c, (q) => q.rect(x, top, 6, h), rgba('#130b3c', 0.5));
    form(c, (q) => q.rect(x < STAR.x ? x + 6 : x - 3, top, 3, h), rgba('#ffb070', 0.32), sh(0, -100, 0, 700, '#3a2466', 1));
  }
  form(c, (q) => q.rect(left, 684, w, 10), rgba('#130b3c', 0.5));
  form(c, (q) => q.rect(left, 694, w, 4), rgba('#ffc07a', 0.5));
}, 1);
/** The star: five folded points, each with a bright and a darker half */
function starLamp(c, t) {
  halo(c, STAR.x, STAR.y, 430 * (1 + 0.02 * Math.sin(t * 2.1)), '#ffb04e', 0.7, { grain: 0.35 });
  const point = (i) => { const [r, a] = [i % 2 ? 0.47 * STAR.r : STAR.r, -Math.PI / 2 + (i * Math.PI) / 5 + 0.08]; return [STAR.x + r * Math.cos(a), STAR.y + r * Math.sin(a)]; };
  form(c, [[STAR.x - 60, 1056], [STAR.x + 60, 1056], [STAR.x + 34, 1014], [STAR.x - 34, 1014]], '#6d3b34', sh(STAR.x, 1004, STAR.x, 1040, '#ffcf8a', 0.9));
  for (let i = 0; i < 10; i++) form(c, [[STAR.x, STAR.y], point(i), point(i + 1)], i % 2 ? '#ffd88a' : '#fff7da', i % 2 ? sh(...point(i), STAR.x, STAR.y, '#ffae4c', 0.6) : null);
  halo(c, STAR.x, STAR.y, 150, '#fffbe8', 0.5, { grain: 0 });
}
const PAPER = ['#b87a50', '#ffdca4', '#4c2946'];
/** The upper edge of the bag, cut with teeth */
const teeth = (y, tall, wide = BAG.w / 2) => Array.from({ length: 33 }, (_, i) => [BAG.x + mix(-wide, wide, i / 32), y + (i % 2 ? tall : 0) + 4 * Math.sin((i / 32) * Math.PI)]);
const bagBack = (c) => form(c, [...teeth(BAG.y - 30, -7), [BAG.x + BAG.w / 2, BAG.y + 40], [BAG.x - BAG.w / 2, BAG.y + 40]], '#7a4a48', sh(0, BAG.y + 30, 0, BAG.y - 40, '#241336', 0.95));
function bagFront(c, t, p) {
  const shaken = 2.6 * Math.sin(t * 21) * s2(lin(p.pulls - 0.1, p.pulls + 0.1, t)) * (1 - s2(lin(p.pulls + 0.35, p.pulls + 0.7, t)));
  const { x, y, w, h } = BAG;
  c.save();
  c.translate(shaken, 0);
  form(c, [...teeth(y, 7), [x + w / 2 + 8, y + 130], [x + w / 2 - 2, y + h], [x - w / 2 + 2, y + h], [x - w / 2 - 8, y + 130]], PAPER[0], sh(x - 130, 0, x + 10, 0, PAPER[2], 0.95), sh(x + 140, y + h, x + 10, y + 70, PAPER[1], 0.95), (q) => {
    for (const [a, b, d] of [[[-84, 40], [-62, 150], [-80, 270]], [[-26, 60], [-8, 130], [-32, 210]], [[40, 34], [52, 120], [30, 250]], [[88, 60], [74, 160], [88, 280]]]) form(q, limb([a, b, d].map(([dx, dy]) => [x + dx, y + dy]), [0.6, 3, 0.6], 18), rgba(PAPER[2], 0.5));
    form(q, limb(teeth(y + 30, 2), [2.4, 2.4], 30), rgba(PAPER[1], 0.45));
  });
  c.restore();
}

// ── Kyle ──
const at = ([ux, uy]) => [KYLE.x + ux * (KYLE.h / 1000), KYLE.y + uy * (KYLE.h / 1000)];
const NEAR = at([8, -760]);
const FAR = at([34, -752]);
/** Where two fingers of his left hand hold the jersey. First they are deep in the bag */
const heldAt = (t, p) => {
  const [x, y] = glide(t, [[p.pulls - 0.06, [890, 830]], [p.pulls + 0.5, [940, 640]], [p.opens + 0.02, [1090, 530]], [p.opens + 0.55, [1226, 468]], [p.clip - 0.3, [1238, 452]]]);
  return [x, y + 3 * Math.sin(t * 1.5)];
};
/** The elbow of this arm. It never rises above his shoulder: in the same cloth as the rest it would look like a knee */
const elbowAt = (t, p) => glide(t, [[p.pulls - 0.06, [776, 584]], [p.pulls + 0.5, [806, 624]], [p.opens + 0.02, [856, 640]], [p.opens + 0.55, [882, 644]], [p.clip - 0.3, [886, 640]]]);
/** The sleeve on the far side, a little darker than the one before us */
const FAR_SIDE = { ...CAST.kyle, coat: CAST.kyle.coat.map((colour) => mixHex(colour, '#6a2348', 0.2)) };
const LAMPLIGHT = { sun: [0.62, 0.78], shine: 0.95, shade: 0.85, rim: 0 };
const HAND = 232;
const holdsIt = (t, p) => {
  const out = s2(lin(p.pulls, p.opens + 0.3, t));
  return { side: 'left', pose: POSE.pinch, yaw: 96, pitch: 4, roll: mix(172, 112, out), l: 0.3, r: 0.6, under: 1, top: 0, shade: 0.8, t };
};
const holdsBag = { side: 'right', pose: mixPose(POSE.pinch3, POSE.grip, 0.4), yaw: 176, pitch: -6, roll: 82, l: 0.05, r: 0.9, under: 0.7, top: 0, shade: 0.85 };
const opened = (t, p) => 0.34 + 0.66 * spring(t - p.opens, 1.7, 5.2);
const sways = (t, p) => 0.55 * Math.sin(t * 2.4) * s2(lin(p.opens, p.opens + 0.5, t)) * Math.exp(-0.5 * Math.max(0, t - p.opens)) - 0.7 * Math.exp(-(((t - p.opens - 0.16) / 0.2) ** 2));

const shadowOfJersey = () => soft('shadow of the tiny jersey', 1000, 800, (c) => { c.translate(500, 100); c.scale(3.9, 3.9); form(c, (q) => jerseyPath(q, {}), '#120a38'); }, 8, 2);
/** Everything the star throws on the wall lies further away from it and is larger */
function shadowsOnWall(ctx, t, p, [hx, hy], open) {
  const there = s2(lin(p.pulls + 0.3, p.opens + 0.3, t));
  if (there <= 0) return;
  const thrown = ([x, y]) => [STAR.x + THROWN * (x - STAR.x), STAR.y + THROWN * (y - STAR.y)];
  const [sx, sy] = thrown([hx, hy]);
  ctx.save();
  ctx.globalAlpha *= 0.68 * there;
  ctx.translate(sx, sy);
  ctx.rotate(-0.03 - 0.05 * sways(t, p));
  ctx.scale(mix(0.5, 1, open), open);
  ctx.drawImage(shadowOfJersey(), -500, -100, 1000, 800);
  ctx.restore();
}

/** now = the time of the film. Before he begins, the scene stands still at p.still: so it is seen in the window of 5.03. s: with the words */
export function dadScene(ctx, now, p, s = null) {
  const t = Math.max(now, p.still);
  ctx.drawImage(wallOfRoom(), ROOM_WALL.x, ROOM_WALL.y, ROOM_WALL.w, ROOM_WALL.h);
  const [hx, hy] = heldAt(t, p);
  const open = opened(t, p);
  shadowsOnWall(ctx, t, p, [hx, hy], open);
  if (s) words(ctx, now, [{ w: 'KYLE,', t: p.kyle }], 1456, 250, { size: 168, align: 'center' });
  if (s) words(ctx, now, [{ w: 'HIS', t: p.kyle + 0.32 }, { w: 'DAD', t: p.kyle + 0.46 }], 1456, 326, { size: 52, font: 'sans', weight: 600, sp: 5, color: P.g2, align: 'center' });
  // the crib, and in it the one the jersey is for
  cot(ctx, 1586, 850, 2.2, { t, l: 1, r: 0.1, shade: 0.8 });
  // his far arm goes into the bag and comes out with the jersey
  bagBack(ctx);
  const how = holdsIt(t, p);
  const palm = aim([hx, hy], 'grip', HAND, { look: FAR_SIDE, ...how, sleeve: false });
  const arm = { elbow: elbowAt(t, p), size: HAND, wide: [92, 82, 58], ...LAMPLIGHT };
  longArm(ctx, FAR_SIDE, FAR, palm, { ...how, only: 'behind' }, arm);
  if (t > p.pulls - 0.02) {
    ctx.save();
    if (t < p.opens) { // as long as a part of it is in the bag, it does not look out beside it
      ctx.beginPath();
      ctx.rect(ROOM_WALL.x, ROOM_WALL.y, ROOM_WALL.w, BAG.y - ROOM_WALL.y);
      ctx.rect(BAG.x - BAG.w / 2, BAG.y, BAG.w, BAG.h);
      ctx.clip();
    }
    ctx.translate(hx, hy);
    ctx.scale(mix(0.42, 1, open), 1);
    jersey(ctx, 1, 4, SIZE, { hang: open, sway: sways(t, p), tilt: 0.04 + 0.06 * sways(t, p), l: 0.95, r: 0.15, under: 0.9, one: s2(lin(p.pulls + 0.4, p.opens, t)) });
    ctx.restore();
  }
  longArm(ctx, FAR_SIDE, FAR, palm, how, { ...arm, part: 'front' });
  personS(ctx, KYLE.x, KYLE.y, KYLE.h, { t, arms: 'none', look: CAST.kyle, hair: 'short', nod: mix(-0.55, -0.25, s2(lin(p.pulls + 0.3, p.opens + 0.5, t))) - 0.12 * s2(lin(p.wear, p.wear + 0.6, t)), lean: 0.12, l: 0, r: 1, shade: 0.95, front: 1 });
  bagFront(ctx, t, p);
  // his near arm holds the bag
  const grip = aim([BAG.x - BAG.w / 2 + 22, BAG.y + 40], 'grip', HAND, { look: CAST.kyle, ...holdsBag, sleeve: false });
  longArm(ctx, CAST.kyle, NEAR, grip, { ...holdsBag, t }, { elbow: [586 + 2 * Math.sin(t * 1.3), 806], size: HAND, wide: [96, 86, 60], ...LAMPLIGHT });
  // the table with the star, close to us
  form(ctx, (c) => c.rect(ROOM_WALL.x, 1010, ROOM_WALL.w, 520), '#3a1c40', orb(STAR.x, 1010, 620, '#ff9d4e', 0.95, 1.1), sh(0, 1160, 0, 1016, '#170b2e', 0.8));
  form(ctx, (c) => c.rect(ROOM_WALL.x, 1006, ROOM_WALL.w, 6), rgba('#ffd59a', 0.75));
  starLamp(ctx, t);
}
export function dad(ctx, t, s) {
  dadScene(ctx, t, dadPlan(s), s);
}

// ── through the window of 5.03 ──
/** The room lies behind the glass, so it grows more slowly than the window when the camera comes. look = the place of the scene behind the middle of the window */
const ROOM = { near: 0.045, deep: 0.2027, look: [872, 556], first: 0.8 };
const PER_PX = (ROOM.near + ROOM.deep) / ROOM.first; // units of the wall per px of the scene: full size in the end
/** Draws the scene behind the window whose middle is [wx, wy], as the camera `view` of the wall sees it. ctx stands in the units of the wall */
export function dadBehind(ctx, view, [wx, wy], draw) {
  const k = ROOM.first / (ROOM.first / view.size + ROOM.deep); // px per unit at the depth of the room
  const come = s2(lin(Math.log(ROOM.first), Math.log(ROOM.first / ROOM.near), Math.log(view.size)));
  const aside = mix(view.size, k, come); // from far away it stands right behind its window, even if one looks from the side
  ctx.save();
  ctx.translate(view.x, view.y);
  ctx.scale(1 / view.size, 1 / view.size);
  ctx.translate((wx - view.x) * aside, (wy - view.y) * aside);
  ctx.scale(PER_PX * k, PER_PX * k);
  ctx.translate(-ROOM.look[0], -ROOM.look[1]);
  draw(ctx, (PER_PX * k) / view.size);
  ctx.restore();
}
/** Where the camera has to be at the end, so that the scene stands exactly in the screen */
export const lookIn = ([wx, wy]) => ({ x: wx + (W / 2 - ROOM.look[0]) * PER_PX, y: wy + (H / 2 - ROOM.look[1]) * PER_PX, size: ROOM.first / ROOM.near });

// ── 5.04 → 5.05: the jersey opens and is the real picture ──
/** The outline of the jersey as points, from the path that draws it */
const outlineOfJersey = (() => {
  const points = [];
  const curve = (a, b, c, d, x, y) => {
    const [px, py] = points.at(-1);
    for (let i = 1; i <= 8; i++) { const u = i / 8; const v = 1 - u; points.push([v ** 3 * px + 3 * v * v * u * a + 3 * v * u * u * c + u ** 3 * x, v ** 3 * py + 3 * v * v * u * b + 3 * v * u * u * d + u ** 3 * y]); }
  };
  jerseyPath({ moveTo: (x, y) => points.push([x, y]), lineTo: (x, y) => points.push([x, y]), bezierCurveTo: curve, closePath: () => {} }, {});
  return points.map(([x, y]) => [x, y - 64]);
})();
/** The same outline as rays from its middle: [cos, sin, how far it reaches there] */
const RAYS = Array.from({ length: 360 }, (_, i) => {
  const [cos, sin] = [Math.cos((i / 180) * Math.PI), Math.sin((i / 180) * Math.PI)];
  let far = 1;
  outlineOfJersey.forEach(([ax, ay], n) => {
    const [bx, by] = outlineOfJersey[(n + 1) % outlineOfJersey.length];
    const [dx, dy] = [bx - ax, by - ay];
    const cross = cos * dy - sin * dx;
    if (Math.abs(cross) < 1e-9) return;
    const [r, share] = [(ax * dy - ay * dx) / cross, (ax * sin - ay * cos) / cross];
    if (r > 0 && share >= 0 && share <= 1) far = Math.max(far, r);
  });
  return [cos, sin, far];
});
export const jerseyOpens = {
  k: 'fn', lead: 0.45, dur: 0.96, // ends between two frames of the real film, not on one
  fn(ctx, u, before, clip, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return clip(ctx);
    const near = s2(u);
    const [hx, hy] = heldAt(t, dadPlan(s));
    const heart = [hx, hy + 0.66 * SIZE]; // the middle of the jersey
    const grow = Math.exp(Math.log(8) * near); // more would be over 12 % a frame
    const [x, y] = [mix(heart[0], W / 2, near), mix(heart[1], H / 2, near)];
    through(ctx, { x: heart[0], y: heart[1], r: 1 }, { x, y, r: grow }, before);
    const k = (SIZE / 100) * grow;
    const square = smooth(0.16, 0.8, u); // its outline grows into the frame of the picture, seen from its middle in every direction
    const outline = RAYS.map(([cos, sin, far]) => {
      const own = far * k;
      const frame = Math.min(cos === 0 ? 1e9 : ((cos > 0 ? W + 14 - x : x + 14) / Math.abs(cos)), sin === 0 ? 1e9 : ((sin > 0 ? H + 14 - y : y + 14) / Math.abs(sin)));
      const r = Math.exp(mix(Math.log(own), Math.log(frame), square));
      return [x + r * cos, y + r * sin];
    });
    const shown = lin(0.02, 0.2, u);
    // the picture is always just as large as the opening, so that no edge of it is seen
    const size = Math.max(...outline.map(([px, py]) => Math.max(Math.abs(clamp(px, 0, W) - x) / (W / 2), Math.abs(clamp(py, 0, H) - y) / (H / 2))));
    ctx.save();
    ctx.globalAlpha *= shown;
    clipped(ctx, outline, (c) => {
      c.translate(x, y);
      c.scale(size, size);
      c.translate(-W / 2, -H / 2);
      clip(c);
    });
    ctx.restore();
    const edge = 1 - smooth(0.4, 0.85, u);
    if (edge > 0) form(ctx, (c) => {
      const line = (points) => { points.forEach((point, i) => c[i ? 'lineTo' : 'moveTo'](...point)); c.closePath(); };
      const thin = 5 / Math.max(60, 0.5 * k * 100);
      line(outline);
      line(outline.map(([px, py]) => [mix(px, x, thin), mix(py, y, thin)]).reverse());
    }, rgba('#c8ffe6', 0.9 * edge * shown));
    return undefined;
  },
};
