// 5.36 and 5.37 · You on the meadow, for a camera that falls from straight above until it stands behind you.
// From far above you are built from rings, in metres. Close up you are the figure of the kit, foreshortened by the angle from which we look down on you.
import { canvas, clamp, dress, form, limb, memo, mix, mixHex, rgba, sh, trace } from '../../../../bausatz/index.mjs';
import { POSE } from '../../../../bausatz/hands.mjs';
import { outline, together } from './eye.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { BACK, body } from './s5_body.mjs';
import { byDay } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
export const TALL = 1.75;
/** Px per metre when the camera has arrived behind you */
const ARRIVED = 150.75;
/** So much larger you are drawn than you are, or nobody would find you from far above. It fades out on the way down, and on the screen you always grow */
export const largerAt = (k) => Math.max(1, (ARRIVED / k) ** 0.71);
/** Below the first angle (radians the camera looks down) you are the figure of the kit, above the second one you are built from rings */
const CLOSE = [0.52, 0.6];
/** Between these angles the rings take on the measures of the kit, so nobody sees the change from one to the other */
const SETTLES = [0.63, 1.1];
/** The coat, from its hem to the neck: [height, half width, half depth, metres in front of the middle] */
const COAT = [[0.7, 0.24, 0.19, 0], [0.76, 0.237, 0.187, 0], [0.98, 0.205, 0.155, 0], [1.14, 0.19, 0.14, 0], [1.32, 0.215, 0.14, 0], [1.42, 0.19, 0.115, -0.01], [1.49, 0.1, 0.08, -0.02]];
/** The same coat with the measures of the kit */
const COAT_OF_KIT = [[0.51, 0.3, 0.2, 0], [0.6, 0.275, 0.185, 0], [0.75, 0.241, 0.161, 0], [1.01, 0.206, 0.137, 0], [1.25, 0.217, 0.143, 0], [1.405, 0.185, 0.119, -0.01], [1.47, 0.08, 0.06, -0.02]];

// ── your shadow ──
/** Half of your coat as you stand there, from the middle of its hem to your neck: [metres from the middle, height] */
const HALF = [[0, 0.655], [0.09, 0.658], [0.17, 0.668], [0.232, 0.69], [0.246, 0.72], [0.236, 0.8], [0.216, 0.92], [0.202, 1.05], [0.204, 1.18], [0.22, 1.3], [0.216, 1.39], [0.176, 1.45], [0.11, 1.49], [0.066, 1.52], [0.06, 1.58]];
const oval = (x, y, wide, high) => Array.from({ length: 26 }, (_, i) => [x + wide * Math.cos((i / 26) * TURN), y + high * Math.sin((i / 26) * TURN)]);
const area = (points) => points.reduce((sum, [x, y], i) => { const [nx, ny] = points[(i + 1) % points.length]; return sum + x * ny - nx * y; }, 0);
/** All outlines run the same way round, so in one path they melt into one shape */
const sameWay = (points) => (area(points) < 0 ? points.toReversed() : points);
const HANGING = [[0.19, 1.36], [0.245, 1.08], [0.248, 0.84], [0.246, 0.77]];
const RAISED = [[0.2, 1.36], [0.33, 1.39], [0.4, 1.47], [0.12, 1.66]];
const sleeve = (side, lift) => limb(HANGING.map(([x, y], i) => [side * mix(x, RAISED[i][0], lift), mix(y, RAISED[i][1], lift)]), [0.07, 0.066, 0.056, 0.036], 24);
const outlines = (lift) => [
  [...HALF, ...HALF.slice(1).toReversed().map(([aside, high]) => [-aside, high])],
  oval(0, 1.65, 0.098, 0.125),
  ...[-1, 1].map((side) => limb([[side * 0.09, 0.02], [side * 0.082, 0.35], [side * 0.08, 0.72]], [0.052, 0.058, 0.07], 12)),
  sleeve(-1, 0), sleeve(1, lift),
].map(sameWay);
/**
 * Your shadow on the ground. feet = [x, z], way = where it falls as [x, z] of length 1, long = metres of shadow for a metre of height, size = how much larger you are drawn
 * spread = how much wider it gets with every metre of height, because the lamp is near · lift 0..1 = your hand is over your eyes · within = an outline on the screen, it is cut off there
 */
export function yourShadow(ctx, see, [x, z], { way, long, size = 1, a = 1, colour = '#23286e', spread = 0, lift = 0, within = null }) {
  if (a <= 0 || long <= 0) return;
  const [ux, uz] = way;
  const on = ([aside, high]) => { const [across, along] = [aside * size * (1 + spread * high), high * size * long]; return see([x + ux * along - uz * across, 0, z + uz * along + ux * across]); };
  const shapes = outlines(lift).map((shape) => shape.map(on)).filter((shape) => shape.every((point) => point[3] > 0.4));
  if (!shapes.length) return;
  ctx.save();
  if (within) { ctx.beginPath(); trace(ctx, within); ctx.clip(); }
  form(ctx, (c) => { for (const shape of shapes) trace(c, shape); }, rgba(colour, a));
  ctx.restore();
}

// ── you ──
/** The colours of your coat when no lamp shines on you. It stays yellow, orange is somebody else */
const DIM = ['#d9a53a', '#f6dc9e', '#7a4a3c'];
const STEPS = 12;
const looks = Array.from({ length: STEPS + 1 }, (_, i) => ({ ...dress(CAST.you.coat.map((colour, n) => mixHex(colour, DIM[n], i / STEPS)), 'tan'), legs: CAST.you.legs, shoe: CAST.you.shoe }));
/** dusk 0..1 = no light on your coat · deep = how much the picture is deepened afterwards */
export const youIn = (dusk, deep = 0) => byDay(looks[Math.round(clamp(dusk) * STEPS)], deep, 24);

/** Your right arm from the shoulder over the elbow and the wrist to the palm, as [metres aside, height, metres in front of you]. It hangs, or its hand is over your eyes. Each time seen from far above, and with the measures of the kit */
const HANGS = [[[0.18, 1.39, -0.01], [0.238, 1.1, -0.03], [0.242, 0.82, 0.05], [0.242, 0.76, 0.07]], [[0.165, 1.325, -0.01], [0.262, 1.05, -0.03], [0.242, 0.82, 0.05], [0.242, 0.76, 0.07]]];
const OVER = [[[0.18, 1.41, 0], [0.4, 1.47, 0.08], [0.15, 1.68, 0.13], [0.09, 1.71, 0.14]], [[0.165, 1.325, 0], [0.355, 1.375, 0], [0.15, 1.51, 0], [0.105, 1.545, 0]]];
/** You, built from rings. looksUp 0..1 = your head goes back: from above one sees your face · lift 0..1 = your hand is over your eyes · sun = where the light comes from on the screen */
function fromAbove(ctx, see, [x, z], { size, looksUp, lift, look, sun = [-0.7, -0.7], shine = 1 }) {
  const at = ([px, py, pz]) => see([x + px * size, py * size, z + pz * size]);
  const flat = (point) => at(point).slice(0, 2);
  const k = at([0, 1.2, 0])[2] * size;
  const [sin, cos] = [Math.sin(see.tip), Math.cos(see.tip)];
  const settled = 1 - smooth(...SETTLES, see.tip);
  const across = (high, deep) => Math.hypot(high * cos, deep * sin); // half the height of an egg on the screen
  const ring = ([high, wide, deep, ahead]) => Array.from({ length: 22 }, (_, i) => at([wide * Math.cos((i / 22) * TURN), high, ahead + deep * Math.sin((i / 22) * TURN)]));
  const [coat, lit, dark] = look.coat;
  const light = (point, reach, alpha = 1) => { const [px, py] = flat(point); return sh(px + sun[0] * reach * k, py + sun[1] * reach * k, px - 0.15 * sun[0] * reach * k, py - 0.15 * sun[1] * reach * k, lit, alpha * shine); };
  const shade = (point, reach, alpha = 0.9) => { const [px, py] = flat(point); return sh(px - sun[0] * reach * k, py - sun[1] * reach * k, px, py, dark, alpha); };
  for (const side of [-1, 1]) { // legs and shoes
    form(ctx, limb([flat([side * 0.085, 0.75, 0]), flat([side * 0.09, 0.4, 0]), flat([side * 0.09, 0.06, 0])], [0.075 * k, 0.065 * k, 0.05 * k], 12), look.legs[0]);
    form(ctx, limb([flat([side * 0.09, 0.03, mix(-0.07, 0, settled)]), flat([side * 0.1, 0.03, 0.17])], [0.045 * k, 0.05 * k], 10), look.shoe);
  }
  const between = (hangs, raised, u) => hangs.map((point, i) => point.map((value, axis) => mix(value, raised[i][axis], u)));
  const rings = between(COAT, COAT_OF_KIT, settled).map(ring);
  const armAt = (side) => between(between(...HANGS, settled), between(...OVER, settled), side > 0 ? lift : 0).map(([aside, high, ahead]) => [side * aside, high, ahead]);
  /** from = 0: the whole arm, 1: only its lower half with the hand */
  const arm = (side, from = 0) => {
    const [palm, ...sleeve] = armAt(side).map(flat).toReversed();
    form(ctx, (c) => c.arc(...palm, 0.05 * k, 0, TURN), look.skin[0], sh(palm[0] - 0.06 * k, palm[1] - 0.06 * k, palm[0], palm[1], look.skin[1], 0.8 * shine));
    form(ctx, limb(sleeve.toReversed().slice(from), [0.078 * k, 0.07 * k, 0.05 * k].slice(from), 20), coat, shade(armAt(side)[1], 0.12, 0.7), light(armAt(side)[0], 0.13, side < 0 || lift > 0.5 ? 1 : 0.45));
  };
  form(ctx, together(rings.slice(1).map((one, i) => outline([...rings[i], ...one]))), coat, shade([0, 0.95, 0], 0.3), light([0, 1.2, 0], 0.32));
  arm(-1);
  arm(1);
  // the hood hangs on your back
  const [hx, hy] = flat([0, mix(1.4, 1.375, settled), -0.13]);
  form(ctx, (c) => c.ellipse(hx, hy, mix(0.135, 0.185, settled) * k, across(mix(0.1, 0.15, settled), 0.09) * k, 0, 0, TURN), coat, sh(hx, hy + 0.12 * k, hx, hy - 0.02 * k, dark, 0.8), sh(hx - 0.14 * k, hy - 0.1 * k, hx + 0.02 * k, hy, lit, 0.85 * shine));
  // the head: black hair, and as soon as it leans back, the face
  const [cx, cy] = flat([0, mix(1.62, 1.525, settled), -0.05 * looksUp]);
  form(ctx, (c) => c.ellipse(cx, cy, 0.1 * k, across(0.128, 0.118) * k, 0, 0, TURN), look.hair, sh(cx + sun[0] * 0.13 * k, cy + sun[1] * 0.13 * k, cx, cy, mixHex(look.hair, lit, 0.5), 0.8 * shine));
  const from = mix(Math.PI / 2, 0.6, looksUp); // how far the face is turned away from the sky. Seen from behind it has gone
  const facing = Math.sin(see.tip - from);
  if (facing > 0.03) form(ctx, (c) => c.ellipse(cx, cy - 0.07 * Math.cos(see.tip - from) * k, 0.074 * k, 0.092 * facing * k, 0, 0, TURN), look.skin[0], sh(cx + sun[0] * 0.1 * k, cy - 0.1 * k, cx + 0.03 * k, cy - 0.02 * k, look.skin[1], 0.9));
  if (lift >= 0.5 && settled < 0.5) arm(1, 1); // from far above the hand lies over your face, from behind your head hides it
}

/**
 * You. feet = [x, z], size = how much larger you are drawn than you are · looksUp 0..1 = your head goes back · dusk 0..1 = the coat without a lamp
 * lamp 0..1 = the light from above lies on you · lift 0..1 = you hold your hand over your eyes · wind −1 … 1 pulls at your coat
 */
export function youThere(ctx, see, t, feet, { size = 1, looksUp = 0, dusk = 0, lamp = 0, lift = 0, wind = 0, sun = 1, deep = 0 } = {}) {
  const look = youIn(dusk * (1 - lamp), deep);
  const near = 1 - smooth(...CLOSE, see.tip);
  if (near < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - smooth(0.6, 1, near);
    fromAbove(ctx, see, feet, { size, looksUp, lift, look, shine: mix(0.45, 1, sun) });
    ctx.restore();
  }
  if (near <= 0) return;
  const [x, y, k] = see([feet[0], 0, feet[1]]);
  const figure = (c) => {
    c.save();
    c.translate(x, y);
    c.scale(1, Math.cos(see.tip));
    const hangs = (side) => ({ at: [side * 141 - 10 * wind, -446], elbow: [side * 150, -606], free: 1 });
    const over = { on: lift, at: [42, -946], elbow: [214, -806], up: [1, -0.35, 0.2], face: [0, 0.6, -1], pose: POSE.flat, behind: 1 };
    body(c, 0, 0, TALL * k * size, {
      t, look, angle: BACK, hair: 'short', nod: looksUp, bowed: 0.42 * looksUp, wind, size: 112,
      l: mix(mix(0.62, 1, sun), 0.95, lamp), r: mix(0.4, 0.95, lamp), shade: mix(0.5, 0.42, lamp), sun: [-0.5, -0.85], shine: mix(0.6, 1, Math.max(sun, lamp)), rim: 0.14,
      left: hangs(-1), right: lift > 0 ? over : hangs(1),
    });
    c.restore();
  };
  if (near >= 1) { figure(ctx); return; }
  // for a few frames both are there, and the second one comes as a whole: on a sheet of its own
  const [sheet, c] = memo('s5 you on a sheet', () => canvas(SHEET, SHEET));
  c.reset();
  c.translate(SHEET / 2 - x, 0.8 * SHEET - y);
  figure(c);
  ctx.save();
  ctx.globalAlpha *= near;
  ctx.drawImage(sheet, x - SHEET / 2, y - 0.8 * SHEET);
  ctx.restore();
}
const SHEET = 420;
/** Where your head is, for the light that lies on it: [x, y, px per metre] */
export const headAt = (see, feet, size = 1) => { const [x, y, k] = see([feet[0], 0, feet[1]]); return [x, y - 0.93 * TALL * k * size * Math.cos(see.tip), k]; };
