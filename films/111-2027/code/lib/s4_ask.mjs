// 4.48 · When a no comes, ask which human being looked at it. The counter of the insurance (s4_facade.mjs), this time from your side: we look down on the board of stone, above it the pane with its gap. The NO lies there unfolded, your finger taps on the empty line and runs along it, and in gold on the glass stands the question.
// In metres like s4_facade.mjs: the pane stands at z = 0, x to the right, y up. The letter keeps its own px: [0, 0] = its upper left corner, 980 × 1386.
import { aim, mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { art, form, H, halo, limb, lin, mix, plate, prng, rgba, s2, scaled, sh, W, words } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { fullArm } from './s3_teile.mjs';
import { BRASS, GOLD, SLOT } from './s4_facade.mjs';
import { LETTER, lettersPicture } from './s4_letters.mjs';
import { ARM, coatAt, coatBody, coatPocket, coatShadows, GRIP, heldAt, HOLDS, letterAt, pocketCamera, pocketPlan, putHeld } from './s4_pocket.mjs';
import { snapshot } from './s4_tiles.mjs';

const { PI } = Math;

export function askPlan(s) {
  const start = s.r('4.48');
  return {
    start, ask: s.w('ask which'), which: s.w('which human'), human: s.w('human being looked'), being: s.w('being looked'), looked: s.w('looked at it that'), at: s.w('at it that'), it: s.w('it that leaves'), end: s.r('4.49'),
    lifts: start - 0.42, lies: start + 0.76, // when your hand pulls the letter out of the pocket, and when it lies on the stone
  };
}
/** Very slowly we come nearer to the empty line */
export const nearAt = (t, p) => 1 + 0.035 * lin(p.lies, p.end + 0.4, t);
const HOLD_STILL = [960, 640]; // round this point of the screen everything grows
/** We stand 1.5 m in front of the pane and look down on the board */
export function askCamera(near = 1) {
  return eye({ at: [SLOT.x, SLOT.low + 0.8, -1.5], f: 1700 * near, cx: 960, cy: HOLD_STILL[1] + (-657 - HOLD_STILL[1]) * near, near: 0.05 });
}

// ── the counter from your side ──
const [EDGE, RAIL] = [250, 199]; // on the screen: the line where the board meets the pane, and the lower edge of the pane
const board = () => art('board of the counter', W, H - EDGE + 40, (c) => {
  const [w, h] = [W, H - EDGE + 40];
  c.drawImage(plate(w, h, (x, y) => 0.12 + 0.62 * Math.hypot((x - 760) / 1500, (y - 120) / 1150) + 0.03 * Math.sin(x / 170 + y / 90), [[0, '#4a978c'], [0.3, '#357b74'], [0.6, '#215653'], [1, '#0e2f38']], { grain: 0.2, seed: 448 }), 0, 0, w, h);
  const random = prng(4481);
  for (let i = 0; i < 5; i++) { // long veins of the stone, thick in the middle and thin at their ends
    const [x0, y0, long, falls, thick, light] = [random() * w - 300, random() * h, 700 + 700 * random(), 0.3 * (random() - 0.3), 4 + 5 * random(), i % 2];
    const way = Array.from({ length: 9 }, (_, n) => [x0 + (long * n) / 8, y0 + (falls * long * n) / 8 + 26 * Math.sin(n * 1.3 + 2 * i)]);
    form(c, limb(way, [0.6, thick, 0.6], 60), rgba(light ? '#9fdccb' : '#0b2a33', 0.13));
  }
  for (const x of [-0.62, 0.62]) { // joints between the blocks, they run towards us
    const [ax, bx] = [960 + x * 1133, 960 + x * 1133 * 2.35];
    form(c, [[ax - 2, 0], [ax + 2, 0], [bx + 5, h], [bx - 5, h]], rgba('#071f29', 0.75));
    form(c, [[ax + 2, 0], [ax + 4, 0], [bx + 10, h], [bx + 5, h]], rgba('#a5e0d0', 0.25));
  }
}, 1);
/** The lamps under the ceiling of the hall, mirrored in the polished stone: x, y, half their width */
const LAMPS = [[1630, 470, 330], [330, 520, 350], [1240, 390, 250], [700, 400, 260]];
const gleam = () => art('lamp in the polished stone', 800, 280, (c) => {
  halo(c, 400, 140, 390, '#7fd0bd', 0.6, { flat: 0.34, grain: 0.35, op: 'source-over' });
  form(c, (q) => q.ellipse(400, 140, 168, 46, 0, 0, 7), '#c6f2e2', sh(400, 200, 400, 104, '#7fd0bd', 0.8), sh(220, 0, 330, 0, '#7fd0bd', 0.6), sh(580, 0, 470, 0, '#7fd0bd', 0.6));
}, 1);
/** The counter without letter and hand. lamps = four numbers 0..1 for the lamps of the hall, warm 0..1 = the lamp behind the glass, title(c) writes on the glass */
export function counterFromYou(ctx, { near = 1, lamps = [1, 1, 1, 1], warm = 1, title = null } = {}) {
  ctx.save();
  ctx.translate(...HOLD_STILL);
  ctx.scale(near, near);
  ctx.translate(-HOLD_STILL[0], -HOLD_STILL[1]);
  // behind the glass: her table in the light of the small lamp, and round it the dark
  form(ctx, (c) => c.rect(-40, -40, W + 80, EDGE + 60), '#120b2b');
  form(ctx, [[-40, 60], [W + 40, 60], [W + 40, EDGE + 4], [-40, EDGE + 4]], '#3b1f2e', sh(0, 40, 0, 190, '#120b2b', 0.95), sh(-60, 0, 620, 0, '#120b2b', 0.9), sh(W + 60, 0, 1300, 0, '#120b2b', 0.9));
  if (warm > 0) {
    halo(ctx, 960, 190, 720, '#d0712f', 0.8 * warm, { flat: 0.2, grain: 0.3 });
    for (const wide of [150, 240, 330]) form(ctx, [[1190, -60], [1230, -60], [960 + 1.5 * wide, 200], [960 - 1.5 * wide, 200]], null, sh(1200, -80, 960, 260, '#ffcf86', 0.13 * warm));
  }
  title?.(ctx);
  for (const [x, wide, a] of [[180, 90, 0.07], [300, 26, 0.09], [1560, 70, 0.06]]) form(ctx, [[x, RAIL], [x + wide, RAIL], [x + wide + 190, -40], [x + 190, -40]], rgba('#c9f3e8', a)); // light on the glass
  form(ctx, (c) => c.rect(-40, RAIL + 8, W + 80, EDGE - RAIL), null, sh(0, RAIL, 0, RAIL + 44, '#080518', 0.85)); // the dark of the gap
  form(ctx, (c) => c.rect(-40, RAIL - 12, W + 80, 24), BRASS.base, sh(0, RAIL - 16, 0, RAIL + 2, BRASS.lit, 0.95), sh(0, RAIL + 14, 0, RAIL + 2, BRASS.dark, 0.9));
  // the board
  ctx.drawImage(board(), 0, EDGE, W, H - EDGE + 40);
  form(ctx, (c) => c.rect(-40, EDGE, W + 80, 5), rgba('#c9f3e2', 0.5));
  form(ctx, (c) => c.rect(-40, EDGE + 5, W + 80, 60), null, sh(0, EDGE, 0, EDGE + 64, '#071f29', 0.65));
  if (warm > 0) halo(ctx, 960, EDGE + 30, 760, '#ff9f52', 0.45 * warm, { flat: 0.16, grain: 0.3 });
  for (const [i, [x, y, r]] of LAMPS.entries()) if (lamps[i] > 0) {
    ctx.save();
    ctx.globalAlpha *= 0.7 * lamps[i];
    ctx.drawImage(gleam(), x - r, y - 0.35 * r, 2 * r, 0.7 * r);
    ctx.restore();
  }
  ctx.restore();
}

// ── the letter on the board ──
const PAPER = { wide: 0.42, far: -0.066 };
/** Where a point of the letter lies on the board */
export const onBoard = (see) => ([u, v]) => see([SLOT.x + (u / LETTER.w - 0.5) * PAPER.wide, SLOT.low, PAPER.far - (v * PAPER.wide) / LETTER.w]);
const letterShadow = (c, at, a, [x, y] = [9, 13]) => form(c, [at([0, 0]), at([LETTER.w, 0]), at([LETTER.w, LETTER.h]), at([0, LETTER.h])].map(([px, py]) => [px + x, py + y]), rgba('#04141a', a));

// ── your hand ──
const POINTS = { up: [-0.93, -0.34, -0.35], palm: [-0.2, 0.5, -0.85] };
const pointing = { side: 'left', ...turnTo(POINTS.up, POINTS.palm, 'left'), pose: POSE.point };
const SHADOW = { flat: true, coat: ['#04141a', '#04141a', '#04141a'], skin: ['#04141a', '#04141a', '#04141a'], hair: ['#04141a', '#04141a', '#04141a'] };
/** Where the tip of your finger is: it comes down on the line, taps twice and then runs along it to the right */
function fingerAt(t, p, see) {
  const runs = s2(lin(p.looked - 0.12, p.it + 0.12, t));
  const tap = (at) => Math.sin(PI * lin(at - 0.2, at + 0.03, t) ** 1.4);
  const [x, y] = onBoard(see)([mix(430, 800, runs), LETTER.line[2] + 2]);
  return [x, y - 46 * (tap(p.which + 0.02) + tap(p.human + 0.06))];
}
/** Your arm: first it is the one of 4.47 with the letter in its hand, when the letter lies on the stone it lets go and puts its finger on the empty line. at = where the points of the letter are · gone 0..1 = it draws back */
export function armAt(t, p, see, at, gone = 0) {
  const [[lx, ly], [rx, ry]] = [at([0, GRIP[1]]), at([LETTER.w, GRIP[1]])];
  const wide = Math.hypot(rx - lx, ry - ly) / LETTER.w; // px of the screen per px of the letter
  const lays = s2(lin(p.lifts, p.lies, t));
  const points = s2(lin(p.lies - 0.02, p.ask + 0.1, t));
  const turns = s2(lin(p.lies - 0.1, p.ask, t));
  const [up, palm] = ['up', 'palm'].map((name) => HOLDS[name].map((one, i) => mix(one, POINTS[name][i], turns)));
  const opens = s2(lin(p.lies - 0.06, p.lies + 0.12, t));
  const holds = at([GRIP[0] + mix(ARM.palm[0], 330, lays), GRIP[1] + mix(ARM.palm[1], -90, lays)]); // at the end only its fingertips are still on the paper
  const shows = points > 0 ? aim(fingerAt(t, p, see), 'index', 640, pointing) : holds;
  const arc = Math.sin(PI * points);
  const middle = [mix(holds[0], shows[0], points) + 210 * arc + 1150 * gone, mix(holds[1], shows[1], points) - 20 * arc + 430 * gone];
  const joint = (from, still, end) => mix(mix(from * wide, still, lays), end, points);
  const elbow = [middle[0] + joint(ARM.elbow[0], 700, 700), middle[1] + joint(ARM.elbow[1], 90, 330)];
  return {
    palm: middle, elbow, shoulder: [elbow[0] + joint(ARM.shoulder[0], 600, 800), elbow[1] + joint(ARM.shoulder[1], -500, 200)],
    how: points >= 1 ? pointing : { side: 'left', ...turnTo(up, palm, 'left'), pose: mixPose(mixPose(POSE.pinch3, POSE.reach, opens), POSE.point, points) },
    size: joint(ARM.size, 500, 640), wide: ARM.wide.map((one, i) => joint(one, [205, 188, 132][i], [250, 230, 168][i])), lays,
  };
}
export function drawArm(ctx, { palm, elbow, shoulder, how, size, wide, lays }, shadow = 1) {
  if (shadow > 0 && lays > 0.4) { // its shadow on the stone, the light comes from the upper left
    const high = 60 * (1 - s2(lin(0.4, 1, lays)));
    const picture = snapshot('shadow of your arm on the counter', (c) => fullArm(c, SHADOW, shoulder, palm, how, { size, elbow, wide }));
    ctx.save();
    ctx.globalAlpha *= 0.45 * shadow * s2(lin(0.4, 0.9, lays));
    ctx.drawImage(picture, 16 + high, 28 + high);
    ctx.restore();
  }
  fullArm(ctx, CAST.you, shoulder, palm, how, { size, elbow, wide, ...ARM.light });
}

/** WHICH HUMAN BEING LOOKED AT IT? in gold on the glass */
const question = (t, p) => (c) => words(c, t, [{ w: 'WHICH', t: p.which }, { w: 'HUMAN', t: p.human }, { w: 'BEING', t: p.being }, { w: 'LOOKED', t: p.looked }, { w: 'AT', t: p.at }, { w: 'IT?', t: p.it }], 960, 157, { size: 106, align: 'center', color: GOLD });

/** Everything of 4.48. lamps, warm = the lights as in counterFromYou() · gone 0..1 = your hand draws back · title 0..1 = the light on the question */
export function askPicture(ctx, t, p, { lamps = [1, 1, 1, 1], warm = 1, gone = 0, title = 1 } = {}) {
  const near = nearAt(t, p);
  const at = onBoard(askCamera(near));
  counterFromYou(ctx, { near, lamps, warm, title: title > 0 ? (c) => { c.save(); c.globalAlpha *= title; question(t, p)(c); c.restore(); } : null });
  letterShadow(ctx, at, 0.5);
  letterAt(ctx, at, 0, 2);
  if (gone < 1) drawArm(ctx, armAt(t, p, askCamera(near), at, gone));
}
export function ask(ctx, t, s) {
  askPicture(ctx, t, askPlan(s));
}

// ── from the pocket to the counter ──
/** You pull the letter out of your pocket and step aside to the right: behind your coat stands the counter. The letter unfolds, tips back and lies down on the stone, and your hand stays at it */
export const stepsAside = {
  k: 'fn', lead: 0.42, dur: 1.22,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const old = pocketPlan(s);
    const p = askPlan(timesOf(s, '4.48', '4.49'));
    const see = askCamera(nearAt(t, p));
    const camera = pocketCamera(t, old);
    camera.y += 90 * smooth(0, 0.34, u); // we look up a little with your hand
    const inRow = (draw) => scaled(ctx, camera.x, camera.y, camera.z, draw);
    const away = 1980 * smooth(0.14, 0.86, u); // px that your coat has gone to the right
    // behind the coat: the row of letters goes dark, and the light of the counter goes on
    const [night, day] = [smooth(0, 0.24, u), smooth(0.2, 0.52, u)];
    if (night < 1) lettersPicture(ctx, t, old, camera);
    else counterFromYou(ctx, { near: nearAt(t, p) });
    if (night < 1 || day < 1) form(ctx, (c) => c.rect(-20, -20, W + 40, H + 40), rgba('#0d0826', night * (1 - day)));
    // the letter: from where you hold it to the stone
    const held = heldAt(t, old);
    const lift = -230 * s2(lin(0, 0.26, u));
    held.y += lift;
    const put = putHeld(held);
    const hangs = (point) => { const [x, y] = put(point); return [camera.x + camera.z * x, camera.y + camera.z * y]; };
    const lies = onBoard(see);
    const tips = smooth(0.2, 0.94, u);
    const comes = 1 + 0.09 * Math.sin(PI * tips); // on its way it comes a little nearer to us
    const [mx, my] = [mix(983, 960, tips), mix(420, 640, tips)];
    const at = (point) => {
      const [a, b] = [hangs(point), lies(point)];
      return [mx + (mix(a[0], b[0], tips) - mx) * comes, my + (mix(a[1], b[1], tips) - my) * comes];
    };
    const fold = 1 - s2(lin(0.22, 0.6, u));
    const arm = armAt(t, p, see, at);
    const palm = [(arm.palm[0] - camera.x) / camera.z, (arm.palm[1] - camera.y) / camera.z];
    const x = coatAt(t, old) + away / camera.z;
    const paper = () => {
      if (tips > 0.3) letterShadow(ctx, at, 0.5 * smooth(0.3, 0.95, tips), [9 + 60 * (1 - tips), 13 + 90 * (1 - tips)]);
      letterAt(ctx, at, fold, tips > 0 ? 2 : 5);
    };
    const inside = lift > -170; // its lower edge is still in the pocket
    if (away < 1900) inRow((c) => { coatBody(c, x); coatShadows(c, x, { ...held, fold }, palm); });
    if (inside) paper();
    if (away < 1900) inRow((c) => coatPocket(c, x));
    if (!inside) paper();
    drawArm(ctx, arm, smooth(0.5, 0.9, u));
  },
};
