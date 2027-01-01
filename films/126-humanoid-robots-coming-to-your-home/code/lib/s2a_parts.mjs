// Everything that part 2a (2.01 to 2.28) shows and that does not come from a library. The flat itself is in lib/flat.mjs.
import { art, bk, blob, clamp, dress, even, flatLook, form, halo, limb, lin, mix, mixHex, morph, orb, P, personF, plate, prng, rgba, s2, scaled, sh, soft, stage, trace, type, W, H, widthOf } from '../../../../bausatz/index.mjs';
import { seeHand } from '../../../../bausatz/hands-parts.mjs';
import { closed, wrap } from '../../../../bausatz/hands-shape.mjs';
import { mixPose, pat, POSE, turnTo } from './hands.mjs';
import * as hands from './hands.mjs';
import { darkness } from './hook2_parts.mjs';
import { fan, flower, tripod, wallpaper } from './flat.mjs';
import { cat, lightRing } from './home.mjs';
import { page } from './home_stage.mjs';
import { giant, giantHead } from './robot.mjs';
import { FOLD, foldAndPat, patTowel } from './hands_fold.mjs';
import { knife, mango, match, matchbox } from './hands_props.mjs';
import { SOCK, WHO } from './look.mjs';

// ── hands whose cuff keeps still ──
/** A hand with a straight wrist and an elbow in the picture has its arm exactly across our view. Then a rounding error decides in every frame anew whether we look into its cuff, and the hem twitches. This hair of pitch decides it: we see the cuff from outside */
export const steady = (options) => (options?.elbow && !options.pitch ? { ...options, pitch: -0.02 } : options);
/** The same four as in hands.mjs */
export const hand = (ctx, x, y, size, options) => hands.hand(ctx, x, y, size, steady(options));
const handPath = (x, y, size, options) => hands.handPath(x, y, size, steady(options));
const handAt = (x, y, size, options) => hands.handAt(x, y, size, steady(options));
const aim = (point, place, size, options) => hands.aim(point, place, size, steady(options));

// ── cloth that lies on a table or floor and folds there, in a real camera (2.03, 2.11) ──
export const TERRY = ['#efe5d0', '#fffdf0', '#8f7fb2'];
/**
 * A cloth on the plane y of the camera S, z0 = its near edge, z1 = its far edge, from x − half to x + half metres.
 * over 0..1 = its right half goes over to the left · up 0..1 = then its near half goes over to the far one · wave = metres its middle bulges (shaking) · curl = how far the free edge drags behind
 * Returns at(u, v) → screen point: u −1..1 across, v 0 near … 1 far, wherever this place of the cloth is right now
 */
function clothOn(S, { x = 0, half, z0, z1, y = 0, over = 0, up = 0, wave = 0, curl = 0.6 }) {
  const angle = (share, along) => Math.PI * s2(clamp(share * (1 + curl) - curl * along));
  const walk = (share, along, whole) => (share <= 0 ? [along * whole, 0] : share >= 1 ? [-along * whole, 0.004] : (() => {
    let [a, h] = [0, 0];
    const steps = 12;
    for (let i = 0; i < steps; i++) {
      const way = angle(share, ((i + 0.5) / steps) * along);
      a += (Math.cos(way) * along * whole) / steps;
      h += (Math.sin(way) * along * whole) / steps;
    }
    return [a, h];
  })());
  const middle = (z0 + z1) / 2;
  const at = (u, v) => {
    const [ax, ah] = u > 0 ? walk(over, u, half) : [u * half, 0];
    let [z, h] = [mix(z0, z1, v), ah];
    if (v < 0.5) {
      const [az, more] = walk(up, 1 - 2 * v, (z1 - z0) / 2);
      z = middle - az;
      h += more;
    }
    h += wave * (0.5 + 0.5 * Math.cos(Math.PI * u)) * (1 - (2 * v - 1) ** 2) * (1 + 0.6 * Math.sin(7 * u + 3 * v));
    return S.pt(x + ax, y + h, z);
  };
  return { at, over, up };
}
const line = (at, from, to, steps = 14) => Array.from({ length: steps + 1 }, (_, i) => at(mix(from[0], to[0], i / steps), mix(from[1], to[1], i / steps)));
/** Paints it. face, back = its three colours on both sides · print(c, at, [u0, u1]) prints on its upper side, through() shows on its back · between(c) = what lies on it under the flap, a hand for example · sides = true: of the half that goes up each strip has the colour of the side that we see of it */
function paintCloth(ctx, cloth, { face = TERRY, back = ['#dccfca', '#fff3da', '#7d6ca6'], print = null, through = null, between = null, sides = false } = {}) {
  const { at, over, up } = cloth;
  const box = (points) => points.reduce(([x0, y0, x1, y1], [px, py]) => [Math.min(x0, px), Math.min(y0, py), Math.max(x1, px), Math.max(y1, py)], [1e9, 1e9, -1e9, -1e9]);
  const part = ([u0, v0], [u1, v1], turned, colours, strips, along, before = null, seen = null) => {
    const outline = [...line(at, [u0, v0], [u1, v0]), ...line(at, [u1, v0], [u1, v1]), ...line(at, [u1, v1], [u0, v1]), ...line(at, [u0, v1], [u0, v0])];
    const [base, lit, dark] = colours;
    for (let i = 0; i < strips; i++) { // a cloth in the air is painted from its fold outwards, so it covers itself the right way
      const [a, b] = along === 'u' ? [[mix(u0, u1, i / strips), v0], [mix(u0, u1, Math.min(1, (i + 1.15) / strips)), v1]] : [[u0, mix(v0, v1, i / strips)], [u1, mix(v0, v1, Math.min(1, (i + 1.15) / strips))]];
      const quad = [...line(at, a, [b[0], a[1]], 3), ...line(at, [b[0], a[1]], b, 6), ...line(at, b, [a[0], b[1]], 3), ...line(at, [a[0], b[1]], a, 6)];
      const lift = strips > 1 ? clamp(turned(i / strips)) : 0;
      const own = seen ? seen(mix(v0, v1, (i + 0.5) / strips)) : colours;
      form(ctx, quad, lift > 0 ? mixHex(own[0], own[2], 0.55 * Math.round(lift * 12) / 12) : own[0]);
    }
    const own = box(outline);
    const [x0, y0, x1, y1] = before ? before[0].map((v, i) => mix(v, own[i], s2(clamp(4 * before[1])))) : own; // while it begins to fold, its light is still that of the whole cloth
    form(ctx, outline, null, sh(x0 - 0.1 * (x1 - x0), y0, mix(x0, x1, 0.62), mix(y0, y1, 0.4), lit, 0.85), sh(x1 + 0.12 * (x1 - x0), y1, mix(x0, x1, 0.55), mix(y0, y1, 0.45), dark, 0.5));
    return outline;
  };
  const moving = (share) => (i) => Math.sin(Math.PI * clamp(share)) * (0.4 + 0.6 * i);
  if (up <= 0) {
    const [near, far] = [at(-1, 0), at(-1, 1)];
    const right = 2 * at(0, 0)[0] - near[0];
    const whole = [[near[0], far[1], right, near[1]], over];
    const left = part([-1, 0], [over > 0 ? 0 : 1, 1], () => 0, face, 1, 'u', whole);
    if (print) form(ctx, left, null, () => print(ctx, at, [-1, over > 0 ? 0 : 1]));
    between?.(ctx);
    if (over > 0) {
      const flap = part([0, 0], [1, 1], moving(over), over > 0.45 ? back : face, over < 1 ? 16 : 1, 'u', whole);
      const paint = over > 0.45 ? through ?? null : print;
      if (paint) paint(ctx, at, [0, 1]);
      return flap;
    }
    return left;
  }
  const [half, end] = [box([at(0, 0.5), at(1, 0.5)]), box([at(0, 1), at(1, 1)])];
  const whole = [[Math.min(half[0], end[0]), end[1], Math.max(half[2], end[2]), half[3] + 1.25 * (half[3] - end[1])], up];
  part([0, 0.5], [1, 1], () => 0, back, 1, 'v', whole);
  if (through) through(ctx, at, [0, 1], [0.5, 1]);
  const rises = (v) => (at(0.5, v - 0.01)[1] <= at(0.5, v + 0.005)[1] ? face : back); // it goes up away from us, so we see what was below
  const flap = part([0, 0.5], [1, 0], moving(up), up > 0.45 ? face : back, up < 1 ? 16 : 1, 'v', whole, sides && up < 1 ? rises : null);
  if (through && up <= 0.45) through(ctx, at, [0, 1], [0, 0.5]); // until it has turned over, the half that goes up still shows the same side
  return flap;
}

// ── 2.03: a towel becomes a technical drawing ──
const INK = '#3557c4';
/** One line on the cloth between two places, drawn as far as `on` 0..1. dash = [line, gap] in shares of its whole length: one dash comes after the other, they do not grow together */
function inkLine(ctx, at, from, to, { on = 1, width = 5, colour = INK, dash = null, alpha = 1 } = {}) {
  if (on <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'butt';
  const parts = dash ? Array.from({ length: Math.ceil(1 / (dash[0] + dash[1])) }, (_, i) => [i * (dash[0] + dash[1]), i * (dash[0] + dash[1]) + dash[0]]).filter(([a]) => a < on) : [[0, on]];
  for (const [a, b] of parts) {
    ctx.beginPath();
    line(at, [mix(from[0], to[0], a), mix(from[1], to[1], a)], [mix(from[0], to[0], Math.min(on, b)), mix(from[1], to[1], Math.min(on, b))], 10).forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.stroke();
  }
  ctx.restore();
}
/** Runs draw() lying flat on the cloth at the place (u, v): x along it, y towards us, 1000 units = its half width */
function lyingOn(ctx, at, [u, v], draw) {
  const step = 0.02;
  const [o, a, b] = [at(u, v), at(u + step, v), at(u, v - step)];
  const n = 1000 * step;
  ctx.save();
  ctx.transform((a[0] - o[0]) / n, (a[1] - o[1]) / n, ((b[0] - o[0]) / n) * 0.7, ((b[1] - o[1]) / n) * 0.7, o[0], o[1]);
  draw(ctx);
  ctx.restore();
}
/** The drawing on her towel. on 0..1 = how much of it is there */
const technical = (on, faint = 1) => (ctx, at, [from, to]) => {
  const has = (u) => u >= from - 0.001 && u <= to + 0.001;
  const step = (i) => s2(lin(i * 0.12, i * 0.12 + 0.42, on));
  const span = (u0, u1) => [Math.max(from, u0), Math.min(to, u1)];
  const flat = (u0, u1, v, i, options) => { const [a, b] = span(u0, u1); if (b > a) inkLine(ctx, at, [a, v], [b, v], { on: step(i), alpha: faint, ...options }); };
  flat(-0.94, 0.94, 0.07, 0); flat(-0.94, 0.94, 0.93, 0);
  for (const u of [-0.94, 0.94]) if (has(u)) inkLine(ctx, at, [u, 0.07], [u, 0.93], { on: step(0), alpha: faint });
  for (const u of [-1, 0]) flat(u, u + 1, 0.5, 2, { dash: [0.1, 0.06], width: 7, colour: '#d98a1e' }); // the two axes it folds along
  if (has(0)) inkLine(ctx, at, [0, 0], [0, 1], { on: step(2), dash: [0.05, 0.03], width: 7, colour: '#d98a1e', alpha: faint });
  flat(-0.94, -0.06, 0.28, 1, { width: 4 });
  flat(0.06, 0.94, 0.28, 1, { width: 4 });
  const arrow = (u, v, turn) => lyingOn(ctx, at, [u, v], (c) => { c.rotate(turn); c.globalAlpha *= faint * lin(0.35, 0.5, on); form(c, [[0, 0], [46, -15], [46, 15]], INK); });
  if (has(-0.5)) for (const [u, turn] of [[-0.94, 0], [-0.06, Math.PI]]) arrow(u, 0.28, turn);
  if (has(0.5)) for (const [u, turn] of [[0.06, 0], [0.94, Math.PI]]) arrow(u, 0.28, turn);
  const say = (u, v, text, size) => { if (has(u)) lyingOn(ctx, at, [u, v], (c) => { c.globalAlpha *= faint * lin(0.5, 0.75, on); type(c, text, 0, 0, { size, font: 'serif', color: INK, align: 'center' }); }); };
  say(-0.5, 0.315, '60', 120); say(0.5, 0.315, '60', 120); say(0.34, 0.6, '90°', 150);
  if (has(0.2)) { // the right angle between the axes
    ctx.save();
    ctx.globalAlpha *= faint * lin(0.4, 0.6, on);
    ctx.strokeStyle = '#d98a1e';
    ctx.lineWidth = 6;
    ctx.beginPath();
    Array.from({ length: 13 }, (_, i) => (i / 12) * (Math.PI / 2)).forEach((a, i) => { const [px, py] = at(0.2 * Math.cos(a), 0.5 + 0.17 * Math.sin(a)); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); });
    ctx.stroke();
    ctx.restore();
  }
};

/** An arm of somebody who stands behind a table and faces us: from the shoulder over the elbow to a hand that is at `to`. part = 'upper' | 'hand' | both */
function armTo(ctx, shoulder, to, { look, side, size, bend = 1, pose = POSE.fold, roll = 180, yaw = 100, part = null, bangle = null }) {
  const [dx, dy] = [to[0] - shoulder[0], to[1] - shoulder[1]];
  const elbow = [shoulder[0] + 0.46 * dx + bend * 0.5 * size, shoulder[1] + 0.6 * dy];
  const [coat, lit, dark] = look.coat;
  if (part !== 'hand') {
    const long = Math.hypot(elbow[0] - shoulder[0], elbow[1] - shoulder[1]) || 1;
    const across = [(elbow[1] - shoulder[1]) / long, -(elbow[0] - shoulder[0]) / long].map((v) => v * (elbow[0] < shoulder[0] ? -1 : 1)); // up from the arm
    const r = 0.33 * size;
    const line = (from, to2) => [shoulder[0] + across[0] * from * r, shoulder[1] + across[1] * from * r, shoulder[0] + across[0] * to2 * r, shoulder[1] + across[1] * to2 * r];
    form(ctx, (c) => blob(c, limb([shoulder, elbow], [r, 0.9 * r], 10)), coat, sh(...line(1.1, 0.1), lit, bend < 0 ? 0.75 : 0.4), sh(...line(-1.2, 0.2), dark, 0.85));
  }
  if (part === 'upper') return;
  const options = { look, side, pose, yaw, roll, pitch: -10, elbow, l: 1, r: 0.25, top: 0.5, shade: 0.7, ...(bangle ? { bangle } : {}) };
  const [hx, hy] = aim(to, 'grip', size, options);
  hand(ctx, hx, hy, size, options);
}

const TABLE = stage({ x: 0, h: 0.62, d: 2.35, yh: 262, f: 1560 });
/** The corners of the towel on her table while it lies open. No wider, or her arms do not reach them */
const SPREAD = { half: 0.55, z0: -1.06, z1: -0.08 };
export const TABLE_TOWEL = [[-1, SPREAD.z0], [-1, SPREAD.z1], [1, SPREAD.z1], [1, SPREAD.z0]].map(([side, z]) => TABLE.pt(side * SPREAD.half, 0, z)); // near left, far left, far right, near right

// ── her arms at the table: bones that keep their length, in the camera of the table ──
/** In metres: her height, how high the table top is on her, where she stands, her shoulders (beside her middle, above her feet, in front of her), her bones, her hand */
const HER = { tall: 1.5, table: 0.84, z: 0.36, shoulder: [0.144, 1.145, 0.12], upper: 0.25, fore: 0.215, hand: 0.186 };
const plus = (a, b, s = 1) => a.map((v, i) => v + s * b[i]);
const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);
const oneLong = (a) => { const long = Math.hypot(...a) || 1; return a.map((v) => v / long); };
/** The elbow between two places, [x, height, depth] in metres: it hangs down and outwards. If the way is too long, the arm is straight */
function elbowBetween(from, to, side, a, b) {
  const way = plus(to, from, -1);
  const long = Math.hypot(...way);
  const axis = oneLong(way);
  const reach = Math.min(long, a + b);
  const along = (a * a + reach * reach - b * b) / (2 * reach);
  const pole = [0.6 * side, -1, 0.3];
  return plus(plus(from, axis, along * (long / reach)), oneLong(plus(pole, axis, -dot(pole, axis))), Math.sqrt(Math.max(0, a * a - along * along)));
}
/** A piece of sleeve between two places in the picture, r = half its width at both ends. The light comes from above on the left, whatever way it runs */
function sleevePiece(ctx, [x0, y0], [x1, y1], [r0, r1], [coat, lit, dark]) {
  const long = Math.hypot(x1 - x0, y1 - y0) || 1;
  const across = [(y1 - y0) / long, -(x1 - x0) / long];
  const faces = -0.6 * across[0] - 0.8 * across[1]; // how much this side of it looks into the light
  const [nx, ny] = across.map((v) => v * (Math.sign(faces) || 1) * r0);
  form(ctx, limb([[x0, y0], [x1, y1]], [r0, r1], 12), coat, sh(x0 + 1.12 * nx, y0 + 1.12 * ny, x0 + 0.1 * nx, y0 + 0.1 * ny, lit, 0.8 * Math.sqrt(Math.abs(faces))), sh(x0 - 1.2 * nx, y0 - 1.2 * ny, x0 + 0.1 * nx, y0 + 0.1 * ny, dark, 0.8));
}
/**
 * One of her arms, from the shoulder to a hand that is at `to` = [x, height, depth] in metres. side −1 | 1 = left or right in the picture
 * place = what of the hand is there · palm = where it looks, [right, down, towards us] · level 0..1 = how much the hand bends up at the wrist until it lies flat
 * only: 'fingers' = nothing else, for a hand that reaches over the edge of a cloth behind which its arm is
 */
function herArm(ctx, sway, to, { look, side, pose, place = 'grip', palm = [0, 1, 0], level = 0, only = null }) {
  const across = lin(0, 0.5, side * (sway - to[0])); // when it reaches to the other side, the shoulder comes along
  const shoulder = [side * mix(HER.shoulder[0], 0.108, across) + sway, HER.shoulder[1] - HER.table, HER.z - HER.shoulder[2]];
  const half = (place === 'grip' ? 0.6 : 0.45) * HER.hand; // from the wrist to that place
  const straight = oneLong(plus(to, elbowBetween(shoulder, to, side, HER.upper, HER.fore + half), -1));
  const fingers = oneLong([straight[0], straight[1] * (1 - level), straight[2]]);
  const elbow = elbowBetween(shoulder, plus(to, fingers, -half), side, HER.upper, HER.fore);
  const [S, E, at] = [shoulder, elbow, to].map((place3) => TABLE.pt(...place3));
  const options = { look, side: side < 0 ? 'right' : 'left', pose, ...turnTo([fingers[0], -fingers[1], -fingers[2]], palm, side < 0 ? 'right' : 'left'), elbow: E, l: 1, r: 0.25, top: 0.6, shade: 0.7 };
  const size = HER.hand * TABLE.k(to[2]);
  const [x, y] = aim(at, place, size, options);
  const here = handAt(x, y, size, options);
  if (only === 'fingers') {
    const outline = wrap(...['index', 'middle', 'ring', 'little'].flatMap((name) => [here.knuckles[name], here[name]]).map(([bx, by, bz, r]) => [bx, by, bz, 1.2 * r]));
    form(ctx, outline, null, (c) => hand(c, x, y, size, options));
    return;
  }
  const [wx, wy] = here.wrist;
  const [dx, dy] = oneLong([wx - E[0], wy - E[1]]);
  const [thick, bend, cuff] = [0.059 * TABLE.k(shoulder[2]), 0.05 * TABLE.k(elbow[2]), 0.176 * size];
  sleevePiece(ctx, S, E, [thick, bend], look.coat);
  sleevePiece(ctx, E, [wx - 0.2 * size * dx, wy - 0.2 * size * dy], [bend, cuff], look.coat);
  const hem = (along, aside) => [wx + dx * along - dy * aside, wy + dy * along + dx * aside]; // from here on the hand has its own cuff
  form(ctx, [hem(-0.26 * size, -2 * size), hem(3 * size, -2 * size), hem(3 * size, 2 * size), hem(-0.26 * size, 2 * size)], null, (c) => hand(c, x, y, size, options));
}

/** 2.03: low over the table top, the towel covers half of it, she stands behind it and the camera watches her. drawn 0..1 = the technical drawing on it · over, wave as in clothOn() · raised 0..1 = her hands wait above the table */
export function drawingTable(ctx, t, { drawn = 0, over = 0, wave = 0, bare = false, raised = 0 } = {}) {
  ctx.drawImage(art('s2a table wall', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 0.3 + 0.62 * Math.exp(-(((x - 420) / 660) ** 2) - ((y - 300) / 560) ** 2), [[0, '#2f2466'], [0.4, '#6a55a8'], [0.75, '#c99ac0'], [1, '#ffd9a0']], { grain: 0.32, seed: 31 }), 0, 0);
    for (const x of [130, 470]) form(c, [[x, -10], [x + 270, -10], [x + 330, 470], [x + 60, 470]], null, sh(x, 0, x + 60, 560, '#ffeab0', 0.72)); // the sun comes through a window that we do not see
  }), 0, 0);
  halo(ctx, 470 + 60 * Math.sin(0.9 * t), 250 + 30 * Math.sin(1.3 * t), 620, '#ffe0a0', 0.3, { grain: 0.3 });
  dust(ctx, t, { from: [80, 0, 1000, 680], count: 40, alpha: 0.8 });
  tripod(ctx, 1610, 860, 380, { flip: true, dot: clamp(1.6 * Math.sin(t * 4.4)) });
  const { look, hair } = WHO.engineer;
  const h = HER.tall * TABLE.k(HER.z);
  const sway = 0.008 * Math.sin(1.1 * t) + 0.02 - 0.17 * s2(over); // metres. She goes along with the cloth
  personF(ctx, TABLE.X(0, HER.z), TABLE.Y(-HER.table, HER.z), h, { t, look, hair, arms: 'none', lean: (1000 * sway) / HER.tall, nod: -0.55, turn: mix(0.45, -0.5, s2(over)), l: 1, r: 0.2, shade: 0.6 });
  ctx.drawImage(art('s2a table top', W, H, (c) => {
    const edge = TABLE.Y(0, 0.06);
    form(c, [TABLE.pt(-1.5, 0, 0.06), TABLE.pt(1.5, 0, 0.06), TABLE.pt(1.5, 0, -1.6), TABLE.pt(-1.5, 0, -1.6)], '#a8683f', sh(-100, 0, 1300, 160, '#ffcf86', 0.8), sh(W + 80, H, 900, 700, '#4a2a4c', 0.8));
    for (let x = -1.5; x < 1.5; x += 0.3) form(c, [TABLE.pt(x, 0, 0.06), TABLE.pt(x + 0.005, 0, 0.06), TABLE.pt(x + 0.005, 0, -1.6), TABLE.pt(x, 0, -1.6)], rgba('#5a2f3c', 0.6));
    form(c, (q) => q.rect(0, edge - 4, W, 5), '#ffe3a4');
  }), 0, 0);
  const cloth = clothOn(TABLE, { ...SPREAD, over, wave });
  const lying = [cloth.at(-1, 0), cloth.at(over > 0 ? 0 : 1, 0), cloth.at(over > 0 ? 0 : 1, 1), cloth.at(-1, 1)].map(([x, y]) => [x + 14, y + 13]);
  if (!bare) form(ctx, lying, rgba('#3a2050', 0.7));
  /** Where a place of the cloth is in metres */
  const spot = (u, v) => { const z = mix(SPREAD.z0, SPREAD.z1, v); const [x, y] = cloth.at(u, v); return [(x - W / 2) / TABLE.k(z), TABLE.h - (y - TABLE.yh) / TABLE.k(z), z]; };
  const holds = (c) => herArm(c, sway, plus(spot(-0.5, 0.9), [0, 0.012 + 0.15 * raised, 0.08 * raised]), { look, side: -1, pose: POSE.pat, place: 'palm', level: 0.75 });
  const folds = (c, only) => herArm(c, sway, plus(spot(0.86, 0.97), [-0.08 * raised, 0.15 * raised, 0.03 * raised]), { look, side: 1, pose: POSE.fold, palm: [0, 0.75, -0.65], only });
  const both = (c) => { holds(c); folds(c); };
  if (bare) both(ctx);
  else {
    paintCloth(ctx, cloth, { print: drawn > 0 ? technical(drawn) : null, through: drawn > 0 ? technical(drawn, 0.22) : null, between: both });
    folds(ctx, 'fingers');
  }
}

// ── 2.04: straight from above, through the ceiling fan ──
/** The teacher from above: hair, bun, shoulders, her arms reach for the towel. y points down = in front of her. 1 unit = 1 mm */
function fromAbove(c, { look }, reach) {
  const [coat, lit, dark] = look.coat;
  for (const s of [-1, 1]) {
    const palm = [s * mix(170, 112, reach), mix(420, 510, reach)];
    hand(c, ...palm, 175, { look, side: s < 0 ? 'left' : 'right', pose: POSE.pat, yaw: 180, roll: 180 + s * 12, elbow: [s * 235, 190], sleeve: false, l: 1, r: 0.2, shade: 0.7 });
    form(c, (q) => blob(q, limb([[s * 185, 0], [s * mix(255, 235, reach), 190], [s * mix(190, 130, reach), mix(330, 420, reach)]], [74, 60, 44], 10)), coat, sh(s * 185 - 90, 0, s * 185 + 10, 40, lit, 0.7), sh(s * 200 + 120, 90, s * 200, 60, dark, 0.7)); // the sleeve goes over the arm
  }
  form(c, (q) => blob(q, [[-250, 20], [-190, -86], [0, -112], [190, -86], [250, 20], [150, 92], [0, 106], [-150, 92]]), coat, sh(-260, -60, 60, 10, lit, 0.75), sh(270, 100, 20, 20, dark, 0.8));
  form(c, (q) => q.ellipse(0, 26, 92, 108, 0, 0, 7), look.hair, sh(-110, -40, 30, 20, '#8a6a8a', 0.6));
  form(c, (q) => q.ellipse(0, -62, 52, 48, 0, 0, 7), look.hair, sh(-60, -100, 14, -56, '#a07a86', 0.75), sh(40, -20, 0, -60, '#0c0820', 0.8));
}
/** The light that shows that it records */
export const REC = [700, 625];
const SPOTS = [[0, 0], [1, 0], [-1, 0], [0, 1], [1, 1], [-1, 1], [2, 0], [-2, 0], [2, 1], [-2, 1], [1, -1], [-1, -1], [2, -1], [-2, -1], [0, 2], [1, 2], [-1, 2], [2, 2], [-2, 2]];
export const HUB = [1840, -240];
export const AT_CLICK = 2.55; // the direction of the blade on a click
/** The fan between us and her. turn = the direction of one of its blades */
export const ceilingFan = (ctx, turn) => fan(ctx, ...HUB, 2300, turn, { squash: 1, blades: 2, colours: ['#150f3a', '#2a1f58', '#6a55a8'] });
/**
 * clicks = seconds at which a blade passes, every time more folded towels lie round her · say 0..1 = the line on the floor
 * pace = seconds a blade needs for one radian. With it every towel, she and the lamp change just while the blade hides them, and nothing pops up in plain sight
 */
export function throughFan(ctx, t, { clicks, say = 1, turn = 0, pace = 0 }) {
  const covered = (x, y) => pace * (Math.atan2(y - HUB[1], x - HUB[0]) - AT_CLICK); // seconds from the click until the blade is over this place
  const passedOver = (x, y) => clicks.filter((click) => t >= click + covered(x, y)).length;
  ctx.drawImage(art('s2a from above', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 0.4 + 0.5 * Math.exp(-(((x - 1060) / 700) ** 2) - ((y - 480) / 460) ** 2) - 0.00007 * x, [[0, '#2c1f55'], [0.4, '#5d4488'], [0.7, '#a5738c'], [1, '#e8ae7c']], { grain: 0.32, seed: 33 }), 0, 0);
    c.save();
    c.globalAlpha = 0.4;
    for (let x = 60; x < W; x += 300) form(c, (q) => q.rect(x, 0, 4, H), '#2c1f55');
    for (let y = 90; y < H; y += 300) form(c, (q) => q.rect(0, y, W, 4), '#2c1f55');
    c.restore();
  }), 0, 0);
  const [cx, cy] = [1250, 560];
  type(ctx, '90', 124, 560, { size: 520, font: 'serif', color: P.cream, a: say });
  type(ctx, 'VIDEOS A DAY', 140, 650, { size: 58, font: 'sans', weight: 600, sp: 4, color: P.g1, a: say });
  const one = art('s2a towel from above', 260, 200, (c) => {
    form(c, (q) => q.roundRect(26, 30, 218, 154, 12), rgba('#241748', 0.75));
    form(c, (q) => q.roundRect(14, 14, 218, 154, 12), TERRY[0], sh(0, 0, 150, 80, TERRY[1], 0.9), sh(250, 190, 120, 90, TERRY[2], 0.7));
    for (const [x, w] of [[176, 5], [186, 14], [205, 5]]) form(c, (q) => q.rect(x, 14, w, 154), SOCK.blue, sh(0, 0, 0, 200, '#8fb0ff', 0.4));
    form(c, (q) => q.rect(14, 92, 218, 3), rgba(TERRY[2], 0.8));
  }, 1.5);
  for (const [i, [i1, j1]] of SPOTS.entries()) {
    if (i1 < -1 && say) continue; // the type stays free
    const [x, y] = [cx + i1 * 262, cy + 130 + (j1 - 0.35) * 206 + (j1 < 0 ? -96 : 0)];
    if ((i1 === 0 && j1 <= 0) || i >= [0, 6, 14, 19][passedOver(x, y)]) continue;
    ctx.drawImage(one, x - 130, y - 100, 260, 200);
  }
  const click = clicks[passedOver(cx, cy) - 1];
  const since = click === undefined ? 0 : t - click - covered(cx, cy);
  form(ctx, (c) => c.ellipse(cx + 40, cy - 70, 250, 160, 0.3, 0, 7), null, orb(cx + 40, cy - 60, 250, '#241748', 0.7));
  ctx.drawImage(one, cx - 160, cy + 10, 320, 246);
  scaled(ctx, cx, cy - 130, 0.62, (c) => fromAbove(c, WHO.engineer, 1 - s2(lin(0.05, 0.4, since))));
  const dot = passedOver(...REC) > 0;
  form(ctx, (c) => c.arc(...REC, 24, 0, 7), dot ? P.amber : '#5a3a4c');
  if (dot) halo(ctx, ...REC, 110, P.amber, 0.8, { grain: 0.2 });
  ceilingFan(ctx, turn);
}

// ── 2.05: rows of robot arms lift a towel at the same moment as she does ──
const PAIR = { w: 900, h: 1500, left: [215, 250], right: [685, 250] };
/** The towel between two raised hands, in the units of PAIR: down to its hem, with its three folds and its stripes */
const heldCloth = (() => { const [[x0, y0], [x1, y1]] = [PAIR.left, PAIR.right]; return [[x0 - 6, y0 - 30, 1], [x0 + 110, y0 + 22], [450, y0 + 40], [x1 - 110, y1 + 22], [x1 + 6, y1 - 30, 1], [x1 + 20, 460], [x1 - 8, 720, 1], [600, 700], [450, 724], [300, 700], [x0 + 8, 720, 1], [x0 - 20, 460]]; })();
function paintHeldCloth(c) {
  const cloth = (q) => blob(q, heldCloth);
  form(c, cloth, '#c9a3bd', sh(0, 160, 0, 560, '#ffe6b4', 0.95), sh(0, 800, 0, 380, '#6a4f9e', 0.85));
  for (const x of [300, 450, 590]) form(c, cloth, null, (q) => form(q, (p) => blob(p, limb([[x, 280], [x + 12, 480], [x - 8, 730]], [6, 15, 24], 8)), rgba('#7a5aa4', 0.4)));
  for (const [y, tall] of [[610, 10], [630, 30], [670, 10]]) form(c, cloth, null, (q) => { q.fillStyle = rgba(SOCK.blue, 0.8); q.fillRect(0, y, 900, tall); });
}
/** One of the two arms that hold it */
function paintHeldArm(c, side) {
  const shell = { dark: '#232064', base: '#4a4a94', lit: '#ffdcae', joint: '#141040', visor: '#0b1030' };
  const [x, y] = PAIR[side];
  const options = { kind: 'robot', shell, side, pose: POSE.fold, yaw: side === 'left' ? 200 : 160, roll: side === 'left' ? 14 : -14, elbow: [side === 'left' ? 120 : 780, 1600], l: 0.9, r: 0.9, top: 0.8, shade: 0.9 };
  const [hx, hy] = aim([x, y - 14], 'grip', 330, options);
  hand(c, hx, hy, 330, options);
}
/** Two raised robot arms from behind with a towel between them, against the light. far 0..1 = how much of the dark lies between us and them · part: 'cloth', 'left' or 'right' = only that */
const pair = (far, part = null) => art(`s2a pair ${far} ${part}`, PAIR.w, PAIR.h, (c) => {
  if (!part || part === 'cloth') paintHeldCloth(c);
  for (const side of ['left', 'right']) if (!part || part === side) paintHeldArm(c, side);
  if (far > 0) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = rgba('#1c1650', far); c.fillRect(0, 0, PAIR.w, PAIR.h); }
}, 1);
/** Where the rows stand: [size, how much dark, y of their hands, how far apart, shift] */
const ROWS = [[0.3, 0.5, 556, 262, 0], [0.46, 0.34, 640, 404, 202], [0.74, 0.14, 740, 650, 0], [1.22, 0, 905, 1010, 505]];
/** The little lights on the backs of their hands, [x, y, radius, row, place in the row] for each arm. up 0..1 = how high they hold the towels */
export function wristLights(up) {
  const all = [];
  ROWS.forEach(([k, , y, wide, shift], row) => {
    for (let i = -4; i <= 4; i++) {
      const x = 960 + i * wide + shift;
      for (const px of [200, 758]) if (x + (px - 450) * k > -20 && x + (px - 450) * k < W + 20) all.push([x + (px - 450) * k, y + 76 * k + (1 - up) * 260 * k, 13 * k, row, i]);
    }
  });
  return all;
}
/** The pair in the middle of the third row: it pulls its towel wide apart, and in 2.06 that is the wall */
const PULLS = 2;
const rowBreath = (row, t) => 4 * ROWS[row][0] * Math.sin(1.7 * t + row);
/** Their towel on its way to the whole wall. share 0 = it hangs between them as in the row … 1 = its hem and its corners have left the picture · inside(c, share) paints what is on it by then · plain 1 = still all towel … 0 = all that · up as in towelClass() */
export function pulledTowel(ctx, t, { share, plain = 1, up = 1, inside }) {
  const [k, far, handsAt] = ROWS[PULLS];
  const [ox, oy] = [960 - 450 * k, handsAt - 250 * k + (1 - up) * 260 * k + rowBreath(PULLS, t)];
  const wide = [[-420, -90, 1], [480, -90], [960, -90], [1440, -90], [W + 420, -90, 1], [W + 420, 560], [W + 420, H + 90, 1], [1300, H + 90], [960, H + 90], [620, H + 90], [-420, H + 90, 1], [-420, 560]];
  const outline = heldCloth.map(([x, y, sharp = 0], i) => [mix(ox + k * x, wide[i][0], share), mix(oy + k * y, wide[i][1], share), sharp]);
  form(ctx, (c) => blob(c, outline), '#c9a3bd', (c) => {
    inside(c, share);
    if (plain <= 0) return;
    const [corner, sag, hem] = [0, 2, 6]; // the towel stretches with its outline. Its upper edge gets straighter, so what hangs lowest there has to reach it
    const [kx, ky] = [(outline[hem][0] - outline[corner][0]) / (heldCloth[hem][0] - heldCloth[corner][0]), (outline[hem][1] - outline[sag][1]) / (heldCloth[hem][1] - heldCloth[sag][1])];
    c.save();
    c.globalAlpha *= plain;
    c.drawImage(pair(far, 'cloth'), outline[corner][0] - kx * heldCloth[corner][0], outline[sag][1] - ky * heldCloth[sag][1], kx * PAIR.w, ky * PAIR.h);
    c.restore();
  });
  const size = mix(k, 1.5, share);
  for (const [side, corner] of [['left', 0], ['right', 4]]) {
    const [x, y] = [outline[corner][0] - size * heldCloth[corner][0], outline[corner][1] - size * heldCloth[corner][1]];
    if (x + 900 * size < 0 || x > W) continue;
    ctx.drawImage(pair(far, side), x, y, 900 * size, 1500 * size);
    glowDot(ctx, x + size * (side === 'left' ? 200 : 758), y + size * 326, 13 * size, 1);
  }
}
/** She on her step with a towel like a sail, before her row behind row of arms. up 0..1 = how high they all hold it · rows 0..1 = how many rows have grown out of the dark
 * part: 'behind' = all but the front row and the pair of pulledTowel(), 'front' = only the front row, sink 0..1 = how far it has lowered its towels */
export function towelClass(ctx, t, { up = 1, rows = 1, lights = 1, part = null, sink = 0 } = {}) {
  if (part !== 'front') classRoom(ctx, t, up);
  const lamps = lights > 0 ? wristLights(up) : [];
  ROWS.forEach(([k, far, handsAt, wide, shift], row) => {
    if (part && (part === 'front') !== (row === ROWS.length - 1)) return;
    const grown = s2(lin(row * 0.16, row * 0.16 + 0.5, rows));
    const breath = rowBreath(row, t);
    const missing = (i) => part === 'behind' && row === PULLS && i === 0;
    if (grown > 0) {
      const sprite = pair(far);
      const dy = (1 - up) * 260 * k + (1 - grown) * 900 * k + breath + sink * 700;
      ctx.save();
      ctx.globalAlpha *= lin(0, 0.35, grown); // out of the dark, the rows at the back begin inside the picture
      for (let i = -4; i <= 4; i++) {
        const px = 960 + i * wide + shift - 450 * k;
        if (px > W || px + 900 * k < 0 || missing(i)) continue;
        ctx.drawImage(sprite, px, handsAt - 250 * k + dy, 900 * k, 1500 * k);
      }
      ctx.restore();
    }
    for (const [px, py, r, of, i] of lamps) if (of === row && !missing(i)) glowDot(ctx, px, py + breath * grown + sink * 700, r, 1, lights); // before the next row comes in front of them
  });
}
/** The light behind her, she on her step and her own towel */
function classRoom(ctx, t, up) {
  ctx.drawImage(art('s2a class', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 1.12 - Math.hypot((x - 960) / 820, (y - 330) / 560), [[0, '#150f42'], [0.3, '#3b2f6e'], [0.55, '#8a4f7c'], [0.78, '#e09a55'], [1, '#ffeab0']], { grain: 0.4, seed: 35 }), 0, 0);
  }), 0, 0);
  const { look, hair } = WHO.engineer;
  const [x, y, h] = [960, 508, 372];
  form(ctx, [[x - 105, y - 6], [x + 105, y - 6], [x + 128, y + 90], [x - 128, y + 90]], '#6b3f56', sh(0, y - 8, 0, y + 30, '#ffd08a', 0.9));
  const hands = [-1, 1].map((s) => [x + s * mix(74, 146, up), y - mix(150, 392, up) + 3 * Math.sin(2.1 * t + s)]);
  const shoulder = (s) => [x + s * 0.092 * h, y - 0.752 * h];
  const [[ax, ay], [bx, by]] = hands;
  const wind = 9 * Math.sin(2.4 * t);
  const sail = (q) => blob(q, [[ax - 3, ay - 9, 1], [mix(ax, bx, 0.3), ay + 9], [x, ay + 15], [mix(ax, bx, 0.7), by + 9], [bx + 3, by - 9, 1], [bx + 22 + wind, by + 84], [bx + 8 + 1.6 * wind, by + 172, 1], [x + 50 + wind, by + 160], [x + wind, by + 176], [x - 50 + wind, by + 160], [ax - 2 + 1.6 * wind, ay + 172, 1], [ax - 16 + wind, ay + 84]]);
  form(ctx, sail, '#fff0cf', sh(0, ay - 20, 0, ay + 120, '#fffdf0', 0.9), sh(0, ay + 200, 0, ay + 70, '#d79a8e', 0.7));
  form(ctx, sail, null, (q) => { q.fillStyle = SOCK.blue; for (const [dy, tall] of [[126, 3], [133, 10], [147, 3]]) q.fillRect(0, ay + dy, W, tall); });
  personF(ctx, x, y, h, { t, look, hair, arms: 'none', nod: 0.5 * up, l: 0.8, r: 0.8, shade: 0.55 });
  for (const s of [-1, 1]) armTo(ctx, shoulder(s), hands[s < 0 ? 0 : 1], { look, side: s < 0 ? 'right' : 'left', size: 46, bend: s, roll: s < 0 ? -12 : 12, yaw: s < 0 ? 40 : -40, pose: POSE.fold });
}
/** A small lamp: machine 0 = amber (the camera records) … 1 = cyan (software learns) */
export function glowDot(ctx, x, y, r, machine, on = 1) {
  const colour = mixHex(P.amber, P.c1, Math.round(machine * 8) / 8);
  halo(ctx, x, y, 5 * r, colour, 0.75 * on, { grain: 0 });
  form(ctx, (c) => c.arc(x, y, r * Math.sqrt(on), 0, 7), mixHex(P.g0, P.c0, Math.round(machine * 8) / 8));
}

// ── 2.06: a wall with all the wallpapers, and those it is made for ──
const DARK_SHELL = { dark: '#17134a', base: '#2f2c78', lit: '#ffd08a', joint: '#100d38', visor: '#0b1030' };
/** One of them from behind, dark against the bright wall. Origin of the picture: 450, 400 = the middle of the helmet */
const helmet = (turn) => art(`s2a helmet ${turn}`, 900, 1000, (c) => {
  form(c, (q) => blob(q, [[-40, 1100], [10, 760], [150, 650], [330, 618], [450, 612], [570, 618], [750, 650], [890, 760], [940, 1100]]), DARK_SHELL.base, sh(0, 590, 0, 720, DARK_SHELL.lit, 0.8), sh(0, 1000, 0, 660, DARK_SHELL.dark, 0.9));
  form(c, (q) => q.rect(370, 540, 160, 110), DARK_SHELL.joint);
  giantHead(c, 450, 400, 470, { yaw: 180 + turn, shell: DARK_SHELL, l: 0.95, r: 0.95, top: 0.9, shade: 0.6, light: '#ffcf8c' });
}, 1.1);
/** The flower he strokes: it stands on the wall by itself, so it can give way under his finger and become a mango */
export const BLOOM = { x: 1604, y: 452, r: 178 };
/** lit = [dots, stripes, flowers] 0..1, how bright each part of the wall is · stroke 0..1 = the way of the finger over the flower, −1 = no hand yet · turned = degrees each head is turned · bloom: 0 leaves the flower out · heads 0..1 = how far they have come up from below */
export function paperWall(ctx, t, { lit = [1, 1, 1], stroke = -1, turned = [0, 0, 0, 0], bloom = 1, heads = 1 } = {}) {
  papers(ctx, t, { lit, stroke, bloom });
  watching(ctx, t, { stroke, turned, heads });
}
/** The wall alone */
export function papers(ctx, t, { lit, stroke = -1, bloom = 1 }) {
  ctx.drawImage(art('s2a paper wall', W, H, (c) => {
    const light = (px, py) => 0.98 - 0.5 * (py / H) ** 1.4;
    wallpaper(c, 'dots', { x: 0, w: 640, h: H, size: 1.35, name: 'wall', light });
    wallpaper(c, 'stripes', { x: 640, w: 640, h: H, size: 1.05, name: 'wall', light });
    c.save();
    c.beginPath();
    c.rect(1280, 0, 640, H);
    c.clip();
    wallpaper(c, 'flowers', { x: 1238, y: -190, w: 900, h: 1500, size: 1.6, name: 'wall', light });
    c.restore();
    for (const x of [640, 1280]) form(c, (q) => q.rect(x - 60, 0, 64, H), null, sh(x + 2, 0, x - 34, 0, '#2a1f58', 0.6)); // one strip lies over the other
  }), 0, 0);
  const under = clamp(stroke);
  if (bloom > 0) {
    halo(ctx, BLOOM.x, BLOOM.y, 330, '#ffe9a8', 0.25 + 0.3 * Math.sin(Math.PI * under), { grain: 0.2 });
    scaled(ctx, BLOOM.x, BLOOM.y, bloom, (c) => flower(c, 0, 0, BLOOM.r, 0.35 + 0.07 * Math.sin(1.4 * t) + 0.2 * s2(under)));
  }
  lit.forEach((on, i) => { if (on < 1) form(ctx, (c) => c.rect(i * 640, 0, 640, H), rgba('#140f3e', 0.72 * (1 - on))); });
  lit.forEach((on, i) => halo(ctx, 320 + i * 640 + 70 * Math.sin(1.1 * t + 1.4 * i), 260 + 40 * Math.sin(0.9 * t + i), 560, '#ffd99a', 0.34 * on, { grain: 0.2 }));
  dust(ctx, t, { from: [0, 0, W, 760], count: 44, alpha: 0.7 });
}
/** Those it is made for, and the hand of one of them */
export function watching(ctx, t, { stroke = -1, turned, heads = 1 }) {
  if (heads <= 0) return;
  const down = (1 - heads) * 700;
  const under = clamp(stroke);
  [[190, 760, 0.72], [640, 800, 0.8], [1070, 770, 0.74]].forEach(([x, y, k], i) => ctx.drawImage(helmet(turned[i]), x - 450 * k, y - 400 * k + down + 9 * Math.sin(1.5 * t + 2 * i), 900 * k, 1000 * k));
  if (stroke > -1) {
    const come = s2(stroke + 1);
    const [fx, fy] = [BLOOM.x + mix(-96, 84, s2(under)), BLOOM.y + mix(-40, 56, s2(under)) - 14 * Math.sin(Math.PI * under)];
    const options = { kind: 'robot', shell: { ...DARK_SHELL, base: '#4d4b9c', dark: '#26226a' }, side: 'right', pose: mixPose(POSE.relaxed, POSE.reach, 0.35), yaw: 165, roll: -24, pitch: 14, elbow: [1980, 1240], l: 0.7, r: 0.4, top: 0.9, shade: 0.75 };
    const [hx, hy] = aim([mix(1780, fx, come), mix(1330, fy, come)], 'index', 500, options);
    form(ctx, handPath(hx + 22, hy + 30, 500, { ...options, elbow: [2002, 1270] }), rgba('#2a1f58', 0.4 * come));
    hand(ctx, hx, hy, 500, options);
  }
  ctx.drawImage(helmet(turned[3]), 1440 - 450 * 1.16, 1010 - 400 * 1.16 + down, 900 * 1.16, 1000 * 1.16);
}

// ── 2.07, 2.08: her own hands from above, the way the camera on her forehead sees them ──
/** A slice of mango, 180 × 116 units round its middle */
export const slice = (ctx, x, y, size, turn = 0) => {
  const sprite = art('s2a slice', 210, 150, (c) => {
    c.translate(105, 72);
    form(c, (q) => q.ellipse(6, 9, 92, 58, 0, 0, 7), rgba('#1c0f2c', 0.55));
    form(c, (q) => q.ellipse(0, 0, 92, 58, 0, 0, 7), '#d9782c', sh(-60, -60, 10, 0, '#ffc566', 0.8), sh(70, 60, 10, 10, '#8f4328', 0.8));
    form(c, (q) => q.ellipse(-2, -4, 80, 48, 0, 0, 7), '#ffc23c', sh(-70, -50, 20, 10, '#fff0a0', 0.95), sh(80, 50, 10, 0, '#ee9a2a', 0.8));
    for (const [px, py, r] of [[-30, -6, 0.5], [0, 8, 0.2], [32, -8, -0.3]]) form(c, (q) => q.ellipse(px, py, 13, 2.6, r, 0, 7), rgba('#fff4bc', 0.7));
  }, 1.5);
  scaled(ctx, x, y, size, (c) => c.drawImage(sprite, -105, -72, 210, 150), turn);
};
/** The fruit on the board: its middle and its length. MANGO_AT in the scene is the same place */
export const BOARD = { mango: [850, 560], size: 580 };
/** Where the slices fall, one after the other */
const FALLEN = [[1218, 742, 0.35], [1300, 480, 0.9], [1440, 760, 0.1], [1400, 610, 0.5]];
/** A slice that tips off the cut: first seen from its edge. open 0..1 */
const tipping = (ctx, x, y, size, turn, open) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(mix(0.1, 1, s2(clamp(open))), 1);
  slice(ctx, 0, 0, size, turn);
  ctx.restore();
};
/** The one that all light goes to in 2.08, and round which the ring of 2.09 grows */
export const ONE_SLICE = { x: 1400, y: 610, size: 1.6, turn: 0.5 };
/**
 * cuts = 0..4, how many slices are off, 2.5 = the knife is half through the third · ask 0..1 = the knife stays in the air, her free hand opens, and all light gathers on one slice
 */
export function mangoBoard(ctx, t, { cuts = 0, ask = 0 } = {}) {
  ctx.drawImage(art('s2a mango board', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 0.92 - Math.hypot((x - 900) / 1150, (y - 520) / 760), [[0, '#1a1040'], [0.3, '#4a2a5c'], [0.6, '#a85f4a'], [1, '#e8a648']], { grain: 0.35, seed: 41 }), 0, 0);
    // the crate they came in
    const [x0, x1] = [150, 1010];
    form(c, [[x0 - 30, -40], [x1 + 30, -40], [x1 + 60, 236], [x0 - 60, 236]], rgba('#160c34', 0.6));
    form(c, [[x0, -40], [x1, -40], [x1 + 14, 122], [x0 - 14, 122]], '#3a2140');
    for (let i = 0; i < 7; i++) mango(c, x0 + 66 + i * 122, 34 + 22 * (i % 2), 230, { roll: [20, -35, 60, 5, -50, 30, -10][i], l: 1, r: 0.2, top: 0.6, shade: 0.8, ripe: true });
    form(c, [[x0 - 14, 106], [x1 + 14, 106], [x1 + 18, 208], [x0 - 18, 208]], '#b57a44', sh(x0, 90, x0 + 700, 200, '#ffd58a', 0.75), sh(x1 + 60, 220, x1 - 300, 130, '#5c3040', 0.8));
    type(c, 'CHENNAI, INDIA', (x0 + x1) / 2, 178, { size: 58, font: 'sans', weight: 800, sp: 14, color: '#4a2438', align: 'center' });
    for (const x of [x0 + 8, x1 - 8]) form(c, (q) => q.arc(x, 157, 7, 0, 7), '#5c3040');
    // the board
    form(c, [[318, 306], [1556, 306], [1648, 902], [226, 902]], rgba('#160c34', 0.6));
    form(c, (q) => blob(q, [[330, 282, 1], [1544, 282, 1], [1628, 872, 1], [244, 872, 1]]), '#b3a0d2', sh(240, 200, 1100, 700, '#fff0d2', 0.95), sh(1700, 900, 1000, 560, '#6a5799', 0.75)); // pale, so that everything gold on it shines
    form(c, [[244, 872], [1628, 872], [1622, 896], [250, 896]], '#54427f');
    c.save();
    c.globalAlpha = 0.28;
    for (const [x, y, long, lean] of [[620, 372, 210, 0.1], [700, 802, 260, -0.06], [980, 420, 180, 0.16], [1040, 800, 150, -0.12], [1180, 380, 230, 0.05], [1240, 836, 260, 0.08], [1470, 420, 90, -0.2], [420, 560, 120, 0.12]]) form(c, (q) => blob(q, limb([[x, y], [x + long, y + lean * long]], [1.4, 2.4], 6)), '#5b4a8c'); // the marks of all the cuts before
    c.restore();
  }), 0, 0);
  const { look } = WHO.chennai;
  const light = { l: 1, r: 0.15, top: 0.7, shade: 0.75 };
  const [done, part] = [Math.min(4, Math.floor(cuts)), cuts % 1];
  const off = Math.min(4, Math.floor(cuts) + s2(lin(0.5, 0.95, part))); // the face draws back while the slice tips off it
  const [mx, my] = BOARD.mango;
  const scale = BOARD.size / 640;
  const face = (share) => mx + (330 - 370 * share) * scale; // where the cut is
  const right = face(0.1 + 0.13 * off);
  form(ctx, (c) => c.ellipse((mx - 300 * scale + right) / 2 + 26, my + 78 * scale + 24, (right - mx + 300 * scale) / 2, 122 * scale, 0, 0, 7), null, orb(mx + 20, my + 90 * scale, 400 * scale, '#4a3a86', 0.8));
  mango(ctx, mx, my, BOARD.size, { cut: 0.1 + 0.13 * off, ripe: true, ...light });
  for (let i = 0; i < 4 && cuts > i + 0.5; i++) {
    const [x, y, turn] = FALLEN[i];
    const since = s2(clamp((cuts - i - 0.5) * 1.7));
    tipping(ctx, mix(face(0.1 + 0.13 * i), x, since), mix(my, y, since) - 50 * Math.sin(Math.PI * since), ONE_SLICE.size, mix(1.57, turn, since), (cuts - i - 0.5) * 3.4);
  }
  // her left hand holds the fruit, and later it asks
  const holds = { look, side: 'left', pose: mixPose(POSE.hover, POSE.open, ask), yaw: mix(196, 358, ask), roll: mix(52, -44 + 5 * Math.sin(2.6 * t), ask), pitch: mix(0, 14, ask), elbow: [mix(300, 420, ask), 1420], ...light, t, bangle: BANGLE };
  const [lx, ly] = [mix(530, 440, ask) + 3 * Math.sin(1.7 * t), mix(660, 668, ask)];
  form(ctx, handPath(lx + mix(14, 40, ask), ly + mix(22, 60, ask), 430, holds), rgba('#3a1830', mix(0.55, 0.3, ask)));
  hand(ctx, lx, ly, 430, holds);
  // the right one cuts
  const down = done < 4 ? part : 0;
  const high = Math.max(ask, 1 - Math.sin(Math.PI * clamp(down * 1.25)));
  const cutX = face(0.23 + 0.13 * Math.min(3, Math.floor(cuts) + s2(lin(0.72, 1, part)))) + 6;
  const grip = { look, side: 'right', pose: POSE.knife, yaw: 128, roll: mix(33, 20, high), pitch: 0, elbow: [1560, 1460], ...light, t };
  const [gx, gy] = [cutX + 78 + 60 * ask + 34 * high, 800 - 96 * high - 70 * ask + 4 * Math.sin(1.3 * t) * ask];
  hand(ctx, gx, gy, 430, { ...grip, holds: knife.held({}) });
  if (ask > 0) {
    darkness(ctx, [[ONE_SLICE.x, ONE_SLICE.y, mix(1500, 470, ask), 1], [ONE_SLICE.x, ONE_SLICE.y, 330, 1], [545, 640, 620, 0.75], [gx, gy - 60, 460, 0.5]], { dark: 0.72 * ask, colour: '#120a34' });
    halo(ctx, ONE_SLICE.x, ONE_SLICE.y, 330, '#ffd77a', 0.6 * ask);
  }
}
/** Her thin bangle, and his: [base, lit, shadow] */
export const BANGLE = [P.g2, P.g0, P.g4];

/**
 * 2.07: the same picture hangs as a window in the dark, and in his visor it is there a second time, bent. small 0..1 = from the full picture to the window · draw(ctx) = what the camera sees
 */
const WINDOW_AT = [120, 262, 880];
export function watchedBy(ctx, t, small, draw) {
  if (small <= 0) {
    draw(ctx);
    return;
  }
  const [picture, c] = page('s2a seen');
  draw(c);
  ctx.drawImage(art('s2a watching', W, H, (q) => q.drawImage(plate(W, H, (x, y) => 0.9 - Math.hypot((x - 640) / 1500, (y - 500) / 900), [[0, '#0d0a34'], [0.4, '#251a5c'], [0.8, '#5b3f80'], [1, '#8a5a78']], { grain: 0.34, seed: 43 }), 0, 0)), 0, 0);
  const [x, y, w] = WINDOW_AT.map((to, i) => mix([0, 0, W][i], to, small));
  const h = (w * 9) / 16;
  const come = s2(lin(0.25, 1, small));
  halo(ctx, x + w / 2, y + h / 2, 900, '#ffbe5c', 0.55 * small, { flat: 0.7, grain: 0.3 });
  giantHead(ctx, mix(2500, 1420, come), 560 + 5 * Math.sin(1.2 * t), 700, {
    yaw: -34, nod: -0.05 + 0.03 * Math.sin(1.1 * t), l: 1, r: 0.12, shade: 0.75, light: '#ffd590',
    reflect(q, { w: wide, h: high }) {
      const columns = 270; // so narrow that slanted lines do not turn into stairs
      q.translate(0.16 * wide, 0);
      const rim = Array.from({ length: 61 }, (_, i) => Math.sin(Math.PI * (i / 60 - 0.5))).map((v) => [v * wide * 0.33, 0.97 * high * 0.33 * Math.sqrt((1 - 0.72 * v * v) * Math.max(0, 1 - v ** 8))]); // with round corners, as everything lies in a bent glass
      q.beginPath();
      trace(q, [...rim.map(([px, py]) => [px, -py]), ...rim.reverse()]);
      q.clip();
      for (let i = 0; i < columns; i++) { // bent like in a spoon: narrow at the sides, high in the middle
        const [a, b] = [i, i + 1].map((n) => Math.asin((n / columns) * 2 - 1) / Math.PI + 0.5);
        const v = ((i + 0.5) / columns) * 2 - 1;
        const tall = high * 0.66 * Math.sqrt(1 - 0.72 * v * v);
        q.drawImage(picture, a * W, 0, Math.max(1, (b - a) * W), H, -wide * 0.33 + (i / columns) * wide * 0.66, -tall / 2, (wide * 0.66) / columns + 0.25, tall);
      }
      halo(q, 0, 0, wide * 0.6, '#ffc76a', 0.35, { flat: 0.6, grain: 0 });
    },
  });
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14 * small);
  ctx.clip();
  ctx.drawImage(picture, x, y, w, h);
  ctx.restore();
  ctx.save(); // the four corners of a finder and the light that it records
  ctx.globalAlpha *= small;
  ctx.strokeStyle = P.cream;
  ctx.lineWidth = 6;
  for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x + w, y + h, -1, -1], [x, y + h, 1, -1]]) {
    ctx.beginPath();
    ctx.moveTo(cx + sx * -20, cy + sy * 50);
    ctx.lineTo(cx + sx * -20, cy + sy * -20);
    ctx.lineTo(cx + sx * 50, cy + sy * -20);
    ctx.stroke();
  }
  ctx.restore();
  glowDot(ctx, x + w - 34, y - 46, 11 * small, 0, small * (0.55 + 0.45 * Math.sin(t * 4.4)));
}

// ── 2.09: an hour of mangoes, straight from above ──
/** Type in chalk. u 0..1 = how much of it is written, from left to right · x = its middle */
function chalk(ctx, text, x, y, size, u = 1, colour = P.cream) {
  const wide = widthOf(ctx, text, { size, font: 'serif', sp: 0.03 * size });
  const [w, h] = [Math.ceil(wide + 40), Math.ceil(size * 1.3)];
  const sprite = art(`s2a chalk ${text} ${size}`, w, h, (c) => {
    type(c, text, 20, size, { size, font: 'serif', sp: 0.03 * size, color: colour });
    c.globalCompositeOperation = 'destination-out';
    c.drawImage(plate(w, h, () => 0.47, [[0, '#000000', 0.95], [0.4, '#000000', 0.3], [0.5, '#000000', 0], [1, '#000000', 0]], { grain: 1.5, seed: 47 }), 0, 0);
  });
  const shown = clamp(u) * w;
  if (shown >= 1) ctx.drawImage(sprite, 0, 0, shown, h, x - w / 2, y - size, shown, h);
  return x - w / 2 + shown;
}
/** Where the clip opens: the field with the chalk on it, [x, y, width] in 16:9 */
export const CHALK_FIELD = [520, 292, 880];
const RING = { x: 960, y: 504, rx: 640, ry: 380 }; // its lowest slices end above the subtitles
export const ringSpot = (i) => {
  const angle = -Math.PI / 2 + (i / 60) * 2 * Math.PI;
  return [RING.x + RING.rx * Math.cos(angle), RING.y + RING.ry * Math.sin(angle), angle + Math.PI / 2];
};
/** laid = 0..60 slices, one a minute · first: false = the first one is still on its way · pay 0..1, hour 0..1 = the two lines in the middle · wipe 0..1 = her hand pushes everything away · come 0..1 = it comes back with the chalk · written 0..1 = what she writes then · leave 0..1 = it goes again · rubbed 0..1 = the writing goes too */
export function hourOfMango(ctx, t, { laid = 60, first = true, pay = 1, hour = 1, wipe = 0, come = 0, written = 0, leave = 0, rubbed = 0 } = {}) {
  ctx.drawImage(art('s2a slate', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 0.72 - 0.6 * Math.hypot((x - 900) / 1100, (y - 460) / 700), [[0, '#1c1546'], [0.4, '#372d6b'], [0.75, '#5f4d8c'], [1, '#806ba4']], { grain: 0.36, seed: 45 }), 0, 0);
    for (let i = 0; i < 9; i++) form(c, (q) => q.ellipse(300 + i * 170, 520 + 130 * Math.sin(i * 2.1), 260, 60, -0.5, 0, 7), null, orb(300 + i * 170, 520 + 130 * Math.sin(i * 2.1), 240, '#8a7ab0', 0.16));
    c.lineWidth = 46;
    c.strokeStyle = '#b57a44';
    c.strokeRect(6, 6, W - 12, H - 12);
    c.lineWidth = 6;
    c.strokeStyle = '#ffd58a';
    c.strokeRect(30, 30, W - 60, H - 60);
  }), 0, 0);
  halo(ctx, 960 + 90 * Math.sin(1.2 * t), 480 + 30 * Math.sin(0.8 * t), 900, '#ffca70', 0.3 * clamp(laid / 40) * (1 - 0.6 * wipe), { flat: 0.7, grain: 0.3 });
  // her hand comes from the left and goes out on the right
  const front = mix(-420, W + 520, wipe);
  const swept = (x) => wipe > 0 && x < front + 60;
  ctx.save();
  if (wipe > 0) {
    ctx.beginPath();
    ctx.rect(front + 40, 0, W * 2, H);
    ctx.clip();
  }
  const right = chalk(ctx, '$2.50', 990, 540, 230, pay);
  if (pay > 0.6) { // about: two waves of chalk
    ctx.strokeStyle = rgba(P.cream, 0.85 * lin(0.6, 1, pay));
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    for (const y of [444, 482]) {
      ctx.beginPath();
      for (let i = 0; i <= 20; i++) ctx.lineTo(618 + i * 4.4, y + 11 * Math.sin((i / 20) * 2 * Math.PI));
      ctx.stroke();
    }
  }
  chalk(ctx, 'AN HOUR', 960, 660, 92, hour, P.g1);
  ctx.restore();
  for (let i = first ? 0 : 1; i < 60; i++) {
    const down = clamp(laid - i);
    if (down <= 0) continue;
    const [x, y, turn] = ringSpot(i);
    let [sx, sy, st] = [x, y, turn];
    if (swept(x)) {
      sx = front + 60 + 46 * Math.sin(i * 2.4) + 40;
      sy = y + 26 * Math.sin(i * 1.7);
      st = turn + 0.012 * (front - x) * (i % 2 ? 1 : -1);
      if (sx > W + 200) continue;
    }
    slice(ctx, sx, sy, 0.54 * bk(down, 1.2), st);
  }
  if (come > 0) {
    halo(ctx, 960, 500, 620, '#ffca70', 0.35 * lin(0, 0.3, written), { flat: 0.6, grain: 0.3 });
    const [first, second] = [clamp(written / 0.4), clamp((written - 0.42) / 0.58)];
    ctx.save();
    ctx.globalAlpha *= 1 - rubbed;
    const x1 = chalk(ctx, '1 HOUR =', 960, 470, 150, first);
    const x2 = chalk(ctx, '250 RUPEES', 960, 650, 170, second, P.g1);
    ctx.restore();
    const tip = first < 1 ? [x1, 420 + 34 * Math.sin(written * 70)] : [second > 0 ? x2 : mix(x1, 560, lin(0.4, 0.42, written)), 590 + 38 * Math.sin(written * 70)];
    if (leave < 1) chalkHand(ctx, tip[0] + 560 * (1 - come) + 600 * leave, tip[1] + 860 * (1 - come) + 700 * leave);
  }
  if (wipe > 0 && wipe < 1) {
    const { look } = WHO.chennai;
    const options = { look, side: 'right', pose: POSE.flat, yaw: 118, roll: 18, elbow: [front - 420, 1500], l: 0.9, r: 0.3, top: 0.6, shade: 0.75 };
    form(ctx, handPath(front - 30, 640, 720, options), rgba('#0c0828', 0.5));
    hand(ctx, front - 50, 610, 720, options);
  }
  return right;
}
/** Her hand with a piece of chalk, its tip at (x, y) */
function chalkHand(ctx, x, y) {
  const options = { look: WHO.chennai.look, side: 'right', pose: POSE.pinch3, yaw: 60, roll: -28, pitch: 10, elbow: [x + 620, y + 900], l: 0.9, r: 0.2, top: 0.6, shade: 0.75, grip: { way: [-0.55, 0.8, 0] } };
  const at = handAt(0, 0, 400, options).along(150);
  hand(ctx, x - at[0], y - at[1], 400, { ...options, holds: (c) => { form(c, (q) => q.roundRect(-110, -17, 260, 34, 12), '#f3efe2', sh(0, 22, 0, -6, '#a99cc4', 0.8)); return [[-110, -17], [150, -17], [150, 17], [-110, 17]]; } });
}

// ── The child towel with hood and ears ────────────────────────────────────────────────────────────────────────────────
// Yours in 2.11. In 4.72 and 4.76 a small girl wears it, in 5.04 it is the curtain of the cave. Always the same colours: CHILD_TOWEL [base, lit, shadow], ear = the inside of its ears.
//
//   childTowel(ctx, x, y, w, { hood: 1 })                          lies flat, seen from above. x, y = its middle, w = its width · hood 0..1 = the hood is folded over and the ears stand up
//   childHood(ctx, x, y, h, { t, part: 'behind' | 'front', lift, shine: [x, y, r], back })   worn: x, y = the floor, h = height from the floor to the top of the hood.
//                                                                  First part 'behind', then the child (its head fits an ellipse of .15 h × .17 h at (x, y − .80 h)), then part 'front'.
//                                                                  lift 0..1 = she raises the hem on the right with her hand, childHem() says where · shine = a patch of light that comes through the cloth from outside
//                                                                  back: true = from behind, one closed shape with ears, no 'front' needed
//   childCurtain(ctx, x, y, w, h, { t, open })                     hangs from a bar at y, w wide · open 0..1 = pushed to the left
export const CHILD_TOWEL = ['#efb7ae', '#fff1df', '#9a639c'];
const EAR = ['#fbdcc4', '#fff6e4', '#c58aa8'];
/** An ear that stands up from its foot at (x, y), size = its height, lean in radians */
function towelEar(ctx, x, y, size, lean, { flip = 1, light = 1 } = {}) {
  const [base, lit, dark] = CHILD_TOWEL;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(lean);
  ctx.scale(flip, 1);
  form(ctx, (c) => blob(c, [[-0.36 * size, 0.12 * size], [-0.42 * size, -0.45 * size], [-0.16 * size, -0.94 * size], [0.2 * size, -0.92 * size], [0.42 * size, -0.42 * size], [0.36 * size, 0.12 * size]]), base, sh(-0.5 * size, -0.6 * size, 0.1 * size, -0.4 * size, lit, 0.9 * light), sh(0.5 * size, 0, 0.05 * size, -0.3 * size, dark, 0.75));
  form(ctx, (c) => blob(c, [[-0.18 * size, 0.06 * size], [-0.23 * size, -0.4 * size], [-0.07 * size, -0.72 * size], [0.12 * size, -0.7 * size], [0.24 * size, -0.36 * size], [0.18 * size, 0.06 * size]]), EAR[0], sh(0, 0.1 * size, 0, -0.45 * size, EAR[2], 0.8), sh(-0.2 * size, -0.7 * size, 0.1 * size, -0.4 * size, EAR[1], 0.7));
  ctx.restore();
}
export function childTowel(ctx, x, y, w, { hood = 1, shadow = 1 } = {}) {
  const [base, lit, dark] = CHILD_TOWEL;
  const h = 0.66 * w;
  const [x0, x1, y0, y1] = [x - w / 2, x + w / 2, y - h / 2, y + h / 2];
  const sheet = (c, dx = 0, dy = 0) => blob(c, [[x0 + 0.05 * w, y0], [x, y0 - 0.008 * w], [x1 - 0.05 * w, y0], [x1, y0 + 0.05 * w], [x1 + 0.006 * w, y], [x1, y1 - 0.05 * w], [x1 - 0.05 * w, y1], [x, y1 + 0.008 * w], [x0 + 0.05 * w, y1], [x0, y1 - 0.05 * w], [x0 - 0.006 * w, y], [x0, y0 + 0.05 * w]].map(([px, py]) => [px + dx, py + dy]));
  if (shadow) form(ctx, (c) => sheet(c, 0.028 * w, 0.034 * w), rgba('#2a1746', 0.6 * shadow));
  for (const s of [-1, 1]) if (hood > 0.02) towelEar(ctx, x + s * 0.17 * w, y0 + 0.02 * w, 0.2 * w * hood, s * mix(1.5, 0.3, hood), { flip: s });
  form(ctx, (c) => sheet(c), base, sh(x0 - 0.05 * w, y0, x + 0.1 * w, y, lit, 0.9), sh(x1 + 0.05 * w, y1, x, y + 0.05 * w, dark, 0.65));
  ctx.save(); // a stitched hem
  ctx.strokeStyle = rgba('#fff6e4', 0.85);
  ctx.lineWidth = 0.007 * w;
  ctx.setLineDash([0.026 * w, 0.016 * w]);
  ctx.strokeRect(x0 + 0.035 * w, y0 + 0.035 * w, w * 0.93, h - 0.07 * w);
  ctx.restore();
  if (hood > 0) { // the hood: a second layer over the middle of the upper edge
    const deep = 0.3 * w * hood;
    form(ctx, [[x - 0.31 * w, y0 + 0.006 * w], [x + 0.31 * w, y0 + 0.006 * w], [x + 0.03 * w, y0 + deep + 0.03 * w], [x - 0.03 * w, y0 + deep + 0.03 * w]], rgba('#6a3f78', 0.45));
    form(ctx, (c) => blob(c, [[x - 0.3 * w, y0 - 0.004 * w, 1], [x, y0 - 0.012 * w], [x + 0.3 * w, y0 - 0.004 * w, 1], [x + 0.14 * w, y0 + 0.62 * deep], [x, y0 + deep], [x - 0.14 * w, y0 + 0.62 * deep]]), EAR[0], sh(x - 0.3 * w, y0, x + 0.05 * w, y0 + 0.1 * w, lit, 0.9), sh(x + 0.1 * w, y0 + deep + 0.02 * w, x, y0 + 0.4 * deep, dark, 0.55));
  }
}
export const childHem = (x, y, h, lift) => [x + mix(0.27, 0.36, lift) * h, y - mix(0.05, 0.34, lift) * h];
export function childHood(ctx, x, y, h, { t = 0, part = 'front', lift = 0, shine = null, back = false, l = 0.8, r = 0.3, shade = 0.6 } = {}) {
  const [base, lit, dark] = CHILD_TOWEL;
  const sway = 0.008 * h * Math.sin(1.7 * t);
  const [hx, hy] = childHem(x, y, h, lift);
  const cloak = [[x - 0.15 * h, y - 0.9 * h], [x, y - h], [x + 0.15 * h, y - 0.9 * h], [x + 0.19 * h, y - 0.74 * h], [x + 0.24 * h, y - mix(0.42, 0.52, lift) * h], [hx + sway, hy, 1], [x + 0.12 * h + sway, y - mix(0.02, 0.1, lift) * h], [x + sway, y - 0.03 * h], [x - 0.13 * h + sway, y - 0.012 * h], [x - 0.27 * h + sway, y - 0.05 * h, 1], [x - 0.24 * h, y - 0.42 * h], [x - 0.19 * h, y - 0.74 * h]];
  const light = [sh(x - 0.36 * h, 0, x - 0.02 * h, 0, lit, l), sh(x + 0.36 * h, 0, x + 0.12 * h, 0, lit, r), sh(x + 0.1 * h, y + 0.05 * h, x - 0.05 * h, y - 0.5 * h, dark, shade)];
  if (part === 'behind' || back) {
    for (const s of [-1, 1]) towelEar(ctx, x + s * 0.115 * h, y - 0.93 * h, 0.15 * h, s * 0.32 + 0.03 * Math.sin(1.9 * t + s), { flip: s, light: Math.max(l, r) });
    form(ctx, (c) => blob(c, cloak), back ? base : mixHex(base, dark, 0.62), ...(back ? light : []));
    if (!back) return;
  } else {
    // open in front: the rim of the hood, and the cloth to both sides of a gap
    const face = [[x, y - 0.955 * h], [x + 0.105 * h, y - 0.88 * h], [x + 0.115 * h, y - 0.76 * h], [x + 0.055 * h, y - 0.655 * h], [x, y - 0.62 * h, 1], [x - 0.055 * h, y - 0.655 * h], [x - 0.115 * h, y - 0.76 * h], [x - 0.105 * h, y - 0.88 * h]];
    form(ctx, (c) => { blob(c, cloak); blob(c, [...face].reverse()); }, base, ...light);
    ctx.save();
    ctx.strokeStyle = EAR[0];
    ctx.lineWidth = 0.02 * h;
    ctx.beginPath();
    blob(ctx, face);
    ctx.stroke();
    ctx.restore();
  }
  for (const [from, to] of [[-0.07, -0.15], [0.07, 0.13], [0.0, 0.015]]) form(ctx, (c) => blob(c, limb([[x + from * h, y - 0.58 * h], [x + 0.6 * (from + to) * h, y - 0.3 * h], [x + to * h + sway, y - 0.05 * h]], [0.002 * h, 0.006 * h, 0.012 * h], 8)), rgba(dark, 0.5));
  if (shine) {
    form(ctx, (c) => blob(c, cloak), null, orb(shine[0], shine[1], shine[2], '#fff0b8', 0.85, 1.1));
    halo(ctx, shine[0], shine[1], 1.5 * shine[2], '#ffd58a', 0.5);
  }
}
export function childCurtain(ctx, x, y, w, h, { t = 0, open = 0, l = 0.8, r = 0.3, shade = 0.6 } = {}) {
  const [base, lit, dark] = CHILD_TOWEL;
  const wide = mix(w, 0.26 * w, open);
  const folds = 9;
  const edge = (i) => [0, 0.33, 0.66, 1].map((v) => [x + (i / folds) * wide + v * (0.012 * w * Math.sin(1.6 * t + i) + 0.05 * w * open * Math.sin(Math.PI * v)), y + v * h - (v === 1 ? 0.012 * h * (i % 2) : 0)]);
  for (const s of [0.24, 0.76]) towelEar(ctx, x + s * wide, y + 0.02 * h, 0.15 * w * mix(1, 0.8, open), (s - 0.5) * 0.9, { flip: s < 0.5 ? -1 : 1 });
  for (let i = 0; i < folds; i++) {
    const [a, b] = [edge(i), edge(i + 1)];
    const near = a[0][0];
    form(ctx, [...a, ...b.reverse()], base, sh(near, 0, near + 0.75 * (wide / folds), 0, lit, i % 2 ? 0.75 * l : 0.2 * l), sh(near + 1.15 * (wide / folds), 0, near + 0.2 * (wide / folds), 0, dark, (i % 2 ? 0.35 : 0.75) * shade));
  }
  form(ctx, [edge(0)[0], edge(folds)[0], [x + wide * 0.62, y + 0.2 * h], [x + wide * 0.38, y + 0.2 * h]], EAR[0], sh(x, y, x + 0.6 * wide, y + 0.1 * h, EAR[1], r), sh(x + wide, y + 0.25 * h, x + 0.4 * wide, y + 0.05 * h, dark, 0.5 * shade)); // the hood hangs down in front
}

// ── 2.11, 2.12: a bath towel gets smaller and younger with every fold ──
/** The camera over the floor. near 0..1 = it has followed the towel down to its last quarter */
const overFloor = (near) => {
  const f = mix(2060, 2900, near);
  const [fx, fz] = [mix(0, -0.4, near), mix(0.5, 0.72, near)];
  return stage({ x: fx, h: 3.2, d: 2.4, f, yh: mix(552, 590, near) - (3.2 * f) / (fz + 2.4) });
};
/** Where the clip closes: a 16:9 field on the spread towel */
export const BATH_FIELD = [560, 318, 800];
export const CHILD_AT = { x: 960, y: 590, w: 830 };
const OLDER = ['#c6b4e2', '#fff0e0', '#6c5a9e'];
/** over, up = the two folds, near = the camera, flat 0..1 = the folded towel turns from the floor towards us, hood 0..1 = then it is the child's towel and its bear hood comes up */
export function bathTowel(ctx, t, { over = 0, up = 0, near = 0, flat = 0, hood = 0 } = {}) {
  const S = overFloor(near);
  ctx.drawImage(art('s2a warm floor', W, H, (c) => c.drawImage(plate(W, H, (x, y) => 0.95 - Math.hypot((x - 700) / 1300, (y - 380) / 900), [[0, '#2a1c54'], [0.35, '#5f4080'], [0.7, '#b8746e'], [1, '#ffce86']], { grain: 0.34, seed: 51 }), 0, 0)), 0, 0);
  ctx.save();
  ctx.globalAlpha *= 0.42;
  for (let i = -5; i <= 5; i++) form(ctx, [S.pt(i * 0.36 - 0.006, 0, -1), S.pt(i * 0.36 + 0.006, 0, -1), S.pt(i * 0.36 + 0.006, 0, 2.6), S.pt(i * 0.36 - 0.006, 0, 2.6)], '#3a2260');
  for (let i = -3; i <= 7; i++) form(ctx, [S.pt(-3, 0, i * 0.36), S.pt(3, 0, i * 0.36), S.pt(3, 0, i * 0.36 + 0.012), S.pt(-3, 0, i * 0.36 + 0.012)], '#3a2260');
  ctx.restore();
  if (hood > 0) bearTowel(ctx, CHILD_AT.x, CHILD_AT.y, CHILD_AT.w * mix(1.02, 1, hood), { hood });
  else if (flat > 0) turning(ctx, S, flat);
  else folded(ctx, S, over, up);
}
/** The outline of childTowel() in shares of its width and height, and the same points on a rectangle with sharp corners */
const SOFT_SHEET = even([[0.05, 0], [0.5, -0.0121], [0.95, 0], [1, 0.0758], [1.006, 0.5], [1, 0.9242], [0.95, 1], [0.5, 1.0121], [0.05, 1], [0, 0.9242], [-0.006, 0.5], [0, 0.0758]], 240);
const SHARP_SHEET = SOFT_SHEET.map((point) => { const far = 2 * Math.max(...point.map((v) => Math.abs(v - 0.5))); return point.map((v) => 0.5 + (v - 0.5) / far); });
/** The loops of terry cloth, 1100 × 760 units round the middle, drawn once: small bows of thread, light and dark */
const loops = (key, lit, dark) => art(`s2a loops ${key}`, 1100, 760, (c) => {
  const random = prng(211);
  c.lineCap = 'round';
  c.lineWidth = 2.6;
  for (let row = 0; row < 48; row++) for (let i = 0; i < 64; i++) {
    const [x, y] = [(i + 0.5 * (row % 2) + 0.5 * random()) * 17.4, (row + 0.5 * random()) * 16];
    const r = 4 + 2.6 * random();
    c.strokeStyle = random() < 0.6 ? rgba(lit, 0.25 + 0.4 * random()) : rgba(dark, 0.14 + 0.24 * random());
    c.beginPath();
    c.arc(x, y, r, Math.PI * (0.95 + 0.2 * random()), Math.PI * (1.95 + 0.2 * random()));
    c.stroke();
  }
}, 1);
/** Makes the edge of an outline soft and woolly, as terry is cut. much in units */
const woolly = (points, much) => points.map(([x, y], i) => {
  const [[ax, ay], [bx, by]] = [points.at(i - 1), points[(i + 1) % points.length]];
  const long = Math.hypot(bx - ax, by - ay) || 1;
  const out = much * (0.6 * Math.sin(2.1 * i) + 0.4 * Math.sin(3.7 * i + 1));
  return [x + ((by - ay) / long) * out, y - ((bx - ax) / long) * out];
});
/**
 * The hooded towel of a child as it lies folded in front of you (2.11): a soft pile of terry with a woven stripe, and over its front the round hood of a bear with ears, muzzle and two sleepy eyes of thread.
 * x, y = the middle of the pile, w = its width · hood 0..1 = the hood comes up (a little over 1 = it springs). With hood 0 it is the last picture of turning()
 */
export function bearTowel(ctx, x, y, w, { hood = 1 } = {}) {
  const [base, lit, dark] = CHILD_TOWEL;
  const on = clamp(hood);
  scaled(ctx, x, y, w / 1000, (c) => {
    const pile = (drop, side) => even(SOFT_SHEET.filter((_, i) => i % 20 === 0).map(([u, v]) => { // it sinks a little in the middle, and its corners are round
      const [px, py] = [(u - 0.5) * 1000, (v - 0.5) * 660];
      const corner = Math.max(0, Math.hypot(px / 500, py / 330) - 1.12);
      return [px * (1 - 0.16 * on * corner) * side, py * (1 - 0.14 * on * corner) + drop + 10 * on * Math.sin(Math.PI * u) * (v < 0.5 ? 1 : 0.6)];
    }), 210);
    const cloth = (q, points) => blob(q, points);
    const pattern = (key, a, b) => (q) => { q.globalAlpha *= on; q.drawImage(loops(key, a, b), -550, -380, 1100, 760); };
    form(c, (q) => cloth(q, pile(0, 1).map(([px, py]) => [px + 28, py + 34 + 44 * on])), rgba('#2a1746', 0.6));
    for (const [drop, side, tone] of [[46, 0.985, 0.4], [23, 1.004, 0.18]]) { // the layers of the pile, the lowest first
      if (on < 0.02) continue;
      form(c, (q) => cloth(q, woolly(pile(drop * on, side), 3 * on)), mixHex(base, dark, tone), sh(-520, 0, 60, 0, lit, 0.55), sh(0, 330 + drop, 0, 300 + drop - 26, dark, 0.75), pattern('pile', lit, dark));
    }
    const top = woolly(pile(0, 1), 3 * on);
    form(c, (q) => cloth(q, top), base, sh(-550, -330, 100, 0, lit, 0.9), sh(550, 330, 0, 50, dark, 0.65), pattern('pile', lit, dark), on > 0.02 && ((q) => {
      // the woven stripe with its two thin ones, and folds that run down from the hood
      for (const [v, high] of [[196, 9], [217, 34], [263, 9]]) {
        const wide = 540 * s2(on);
        const bow = (px) => 12 * Math.cos((px / 500) * 1.5) - 8;
        const edge = Array.from({ length: 31 }, (_, i) => mix(-wide, wide, i / 30));
        form(q, [...edge.map((px) => [px, v + bow(px)]), ...edge.reverse().map((px) => [px, v + high + bow(px)])], '#fff1df', sh(520, 0, 80, 0, '#c58aa8', 0.6));
      }
      for (const [from, to, wide, deep] of [[-205, -330, 34, 0.5], [-90, -128, 22, 0.35], [110, 160, 24, 0.42], [230, 372, 36, 0.6]]) form(q, (k) => blob(k, limb([[from, -110], [mix(from, to, 0.55), 110], [to, 330]], [wide * 0.3, wide, wide * 0.7], 8)), null, sh(mix(from, to, 0.5) + 1.3 * wide, 0, mix(from, to, 0.5) - wide, 0, dark, deep * on));
    }));
    if (on < 0.95) { // the stitched hem goes under the nap
      c.save();
      c.strokeStyle = rgba('#fff6e4', 0.85);
      c.lineWidth = 7 * (1 - on / 0.95);
      c.setLineDash([26, 16]);
      c.strokeRect(-465, -295, 930, 590);
      c.restore();
    }
    if (hood <= 0) return;
    // the hood: the head of a bear, it rises from behind the upper edge and its front lies over the pile
    c.translate(0, -318);
    c.scale(mix(0.7, 1, hood), hood);
    const head = woolly(even(Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * 2 * Math.PI; return [292 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.86, (Math.sin(a) < 0 ? 226 : 250) * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.92]; }), 150), 3.4);
    for (const s of [-1, 1]) {
      const ring = (r) => woolly(even(Array.from({ length: 24 }, (_, i) => [s * 214 + r * Math.cos((i / 24) * 2 * Math.PI), -176 + r * Math.sin((i / 24) * 2 * Math.PI)]), Math.round(0.72 * r)), 3);
      form(c, (q) => cloth(q, ring(92)), base, sh(s * 214 - 110, -270, s * 214 + 20, -170, lit, 0.9), sh(s * 214 + 110, -90, s * 214 - 10, -180, dark, 0.7));
      form(c, (q) => cloth(q, ring(52)), EAR[0], sh(0, -116, 0, -196, EAR[2], 0.75), sh(s * 214 - 56, -230, s * 214 + 10, -170, EAR[1], 0.8));
    }
    form(c, (q) => cloth(q, head.map(([px, py]) => [px + 10, py + 26])), rgba('#6a3f78', 0.5)); // its shade on the pile
    form(c, (q) => cloth(q, head), '#fff1df', sh(0, 262, 0, 190, '#c58aa8', 0.75), sh(-300, 0, -120, 0, '#fffaf0', 0.8)); // the cream binding along its edge, seen below
    form(c, (q) => cloth(q, head.map(([px, py]) => [px * 0.985, py - (py > 0 ? 24 * (py / 250) : 0)])), base, sh(-320, -230, 60, 20, lit, 0.95), sh(330, 250, 20, 20, dark, 0.62), pattern('hood', lit, dark));
    // muzzle, nose and sleepy eyes, sewn on
    form(c, (q) => q.ellipse(0, 92, 112, 82, 0, 0, 7), EAR[0], sh(-120, 20, 10, 90, EAR[1], 0.9), sh(110, 190, 0, 90, EAR[2], 0.6));
    form(c, (q) => blob(q, [[-34, 42], [0, 34], [34, 42], [24, 66], [0, 80], [-24, 66]]), '#6a3a5c', sh(-30, 36, 6, 60, '#c58aa8', 0.7));
    c.strokeStyle = '#6a3a5c';
    c.lineCap = 'round';
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(0, 80);
    c.lineTo(0, 104);
    c.moveTo(-36, 108);
    c.quadraticCurveTo(-14, 130, 0, 104);
    c.quadraticCurveTo(14, 130, 36, 108);
    for (const s of [-1, 1]) { c.moveTo(s * 162, -22); c.quadraticCurveTo(s * 128, 14, s * 92, -18); }
    c.stroke();
    for (const s of [-1, 1]) form(c, (q) => q.ellipse(s * 178, 60, 42, 30, 0, 0, 7), null, orb(s * 178, 60, 44, '#f2857c', 0.55));
  });
}

/** From the last picture of folded() to the first one of bearTowel(): the same cloth, its corners go from the floor's perspective to its flat outline */
function turning(ctx, S, flat) {
  const { at } = clothOn(S, { half: 0.8, z0: 0.06, z1: 0.94, over: 1, up: 1, curl: 0.5 });
  const [base, lit, dark] = CHILD_TOWEL;
  const w = 1.02 * CHILD_AT.w;
  const [x0, x1, y0, y1] = [CHILD_AT.x - w / 2, CHILD_AT.x + w / 2, CHILD_AT.y - 0.33 * w, CHILD_AT.y + 0.33 * w];
  const [a, b, c, d] = [[at(1, 0), [x0, y0]], [at(0, 0), [x1, y0]], [at(0, 0.5), [x1, y1]], [at(1, 0.5), [x0, y1]]].map(([from, to]) => from.map((value, i) => mix(value, to[i], flat)));
  const on = (u, v) => [0, 1].map((i) => mix(mix(a[i], b[i], u), mix(d[i], c[i], u), v)); // u from left to right, v from far to near
  const outline = morph(SHARP_SHEET, SOFT_SHEET, flat).map(([u, v]) => on(u, v));
  const sheet = (q, dx = 0, dy = 0) => trace(q, outline.map(([px, py]) => [px + dx, py + dy]));
  const light = (from, to, colour, alpha) => sh(...on(...from.map(([u, v]) => mix(u, v, flat))), ...on(...to.map(([u, v]) => mix(u, v, flat))), colour, alpha);
  form(ctx, (q) => sheet(q, mix(20, 0.028 * w, flat), mix(22, 0.034 * w, flat)), rgba('#2a1746', 0.6));
  form(ctx, (q) => sheet(q), base, light([[-0.1, -0.05], [0, 0]], [[0.62, 0.6], [0.4, 0.5]], lit, mix(0.85, 0.9, flat)), light([[1.12, 1.05], [1, 1]], [[0.55, 0.5], [0.45, 0.576]], dark, mix(0.5, 0.65, flat)));
  ctx.save();
  ctx.strokeStyle = rgba('#fff6e4', 0.85);
  ctx.lineWidth = 5.8;
  ctx.setLineDash([21.6, 13.3]);
  ctx.beginPath();
  trace(ctx, [[0.04, 0.055], [0.96, 0.055], [0.96, 0.945], [0.04, 0.945]].map(([u, v]) => on(u, v)));
  ctx.stroke();
  ctx.restore();
}
function folded(ctx, S, over, up) {
  const cloth = clothOn(S, { half: 0.8, z0: 0.06, z1: 0.94, over, up, curl: 0.5 });
  const lies = up > 0 ? [[0, 0.5], [1, 0.5], [1, 1], [0, 1]] : [[-1, 0], [over > 0 ? 0 : 1, 0], [over > 0 ? 0 : 1, 1], [-1, 1]];
  form(ctx, lies.map(([u, v]) => cloth.at(u, v)).map(([x, y]) => [x + 20, y + 22]), rgba('#2a1746', 0.6));
  const bands = (c, at, [u0, u1]) => {
    for (const [v0, v1] of [[0.06, 0.075], [0.095, 0.135], [0.155, 0.17], [0.83, 0.845], [0.865, 0.905], [0.925, 0.94]]) form(c, [...line(at, [u0, v0], [u1, v0]), ...line(at, [u1, v1], [u0, v1])], SOCK.blue);
  };
  const dots = (c, at, [u0, u1], [v0, v1] = [0, 1]) => {
    for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) {
      const [u, v] = [(i + 0.5 + 0.25 * (j % 2 ? 1 : -1)) / 6, (j + 0.5) / 7];
      if (u < u0 || u > u1 || v < v0 || v > v1) continue;
      if (v1 <= 0.5 && at(u, v - 0.01)[1] <= at(u, v + 0.005)[1]) continue; // here the half that goes up rises away from us, we do not see this side
      form(c, Array.from({ length: 14 }, (_, k) => at(u + 0.035 * Math.cos((k / 14) * 2 * Math.PI), v + 0.026 * Math.sin((k / 14) * 2 * Math.PI))), '#fff4dc');
    }
  };
  paintCloth(ctx, cloth, up > 0 ? { back: OLDER, face: CHILD_TOWEL, through: dots, sides: true } : { back: OLDER, print: bands, through: over > 0.45 ? dots : null });
  if (up > 0.5) { // the last side is the child's: the same stitched hem as in turning()
    const [a, b, c, d] = [[0.04, 0.03], [0.96, 0.03], [0.96, 0.47], [0.04, 0.47]];
    ctx.save();
    ctx.globalAlpha *= lin(0.5, 0.62, up);
    ctx.strokeStyle = rgba('#fff6e4', 0.85);
    ctx.lineWidth = 5.8;
    ctx.setLineDash([21.6, 13.3]);
    ctx.beginPath();
    trace(ctx, [...line(cloth.at, a, b), ...line(cloth.at, b, c), ...line(cloth.at, c, d), ...line(cloth.at, d, a)]);
    ctx.stroke();
    ctx.restore();
  }
}

/** The hat you wore: folded from a sheet of paper. x, y = the middle of its brim, w = the width of the brim */
export function paperHat(ctx, x, y, w, { tilt = 0, l = 0.8, r = 0.8, shade = 0.6 } = {}) {
  scaled(ctx, x, y, w / 300, (c) => {
    const [paper, lit, dark] = ['#efe4d6', '#fffdf0', '#8c7ab4'];
    form(c, [[0, -176], [126, -26], [0, -6], [-126, -26]], paper, sh(-120, -120, -10, -40, lit, l), sh(128, -130, 24, -60, lit, 0.5 * r), sh(40, 10, -20, -110, dark, shade));
    form(c, [[0, -176], [10, -6], [-8, -6]], rgba(dark, 0.35));
    form(c, [[-150, 0], [-134, -40], [0, -14], [134, -40], [150, 0], [0, 30]], '#fbf1e0', sh(-160, -40, -20, 0, lit, l), sh(160, 10, 40, -6, dark, 0.45 * shade), sh(0, 36, 0, 2, dark, 0.6 * shade));
  }, tilt);
}
const SHEET_AT = [960, 560];
/** The leaflet: out 0..1 = it slips out of the hood, open 0..1 = it unfolds, reach 0..1 = two small hands come for its edges, hat 0..1 = they make a hat of it · there: false = the hat has left them */
export function leaflet(ctx, t, { out = 0, open = 0, reach = 0, hat = 0, there = true } = {}) {
  if (out <= 0) return;
  const [cx, cy] = [SHEET_AT[0], mix(420, SHEET_AT[1], s2(out))];
  const [w, h] = [900, 610];
  const half = mix(0.5, 1, open);
  const paper = ['#f6ecd9', '#fffdf2', '#a48dbb'];
  if (hat < 0.78) {
    const fold = s2(lin(0, 0.62, hat));
    const size = mix(0.04, 1, s2(out)) * mix(1, 0.72, fold);
    scaled(ctx, cx, cy, size, (c) => {
      const [x0, x1, y0, y1] = [-w / 2, w / 2, -h / 2, mix(-h / 2 + h * half, 30, fold)];
      const roof = (q, dx = 0, dy = 0) => trace(q, [[mix(x0, -30, fold) + dx, y0 + dy], [mix(x1, 30, fold) + dx, y0 + dy], [x1 + dx, mix(y0 + 1, y1 - 40, fold) + dy], [x1 + dx, y1 + dy], [x0 + dx, y1 + dy], [x0 + dx, mix(y0 + 1, y1 - 40, fold) + dy]]);
      form(c, (q) => roof(q, 22, 26), rgba('#2a1746', 0.5));
      form(c, (q) => roof(q), paper[0], sh(x0, y0, 100, 60, paper[1], 0.9), sh(x1 + 60, y1 + 60, 0, 0, paper[2], 0.5));
      form(c, (q) => roof(q), null, (q) => {
        if (fold > 0.55) return;
        type(q, 'HOW TO FOLD A TOWEL', 0, y0 + 92, { size: 76, font: 'serif', sp: 3, color: '#3b2f6e', align: 'center', a: 1 - fold * 1.8 });
        q.lineWidth = 5;
        q.strokeStyle = rgba('#5b4a96', 1 - fold * 1.8);
        for (let i = 0; i < 6; i++) { // six steps, and not one of them is drawn
          const [bx, by] = [x0 + 48 + (i % 3) * 274, y0 + 128 + Math.floor(i / 3) * 228];
          if (by > y1 - 20) continue;
          q.strokeRect(bx, by, 254, 206);
          type(q, String(i + 1), bx + 18, by + 46, { size: 42, font: 'serif', color: '#5b4a96', a: 1 - fold * 1.8 });
        }
      });
      if (open < 1) form(c, (q) => q.rect(x0, y1 - 60, w, 60), null, sh(0, y1, 0, y1 - 60, paper[2], 0.6 * (1 - open)));
    });
  }
  if (hat >= 0.62 && there) {
    ctx.save();
    ctx.globalAlpha *= lin(0.6, 0.78, hat);
    paperHat(ctx, cx, cy + 60, mix(560, 620, lin(0.62, 1, hat)), { l: 1, r: 0.3 });
    ctx.restore();
  }
  const near = s2(reach);
  if (near > 0) {
    for (const s of [-1, 1]) {
      const span = mix(440, 270, s2(lin(0.1, 0.62, hat)));
      const to = [cx + s * mix(900, span, near), cy + mix(520, 40, near)];
      const options = { kind: 'child', look: WHO.you.look, side: s < 0 ? 'left' : 'right', pose: POSE.fold, yaw: s < 0 ? -40 : 40, roll: s * -38, elbow: [cx + s * 900, 1420], l: 0.9, r: 0.3, top: 0.6, shade: 0.7 };
      const [hx, hy] = aim(to, 'grip', 300, options);
      hand(ctx, hx, hy, 300, options);
    }
  }
}

// ── The golden window and the towel (2.13 to 2.16) ────────────────────────────────────────────────────────────────────
// 5.45 and 5.46 come back to this picture, so everything they need stands here by itself:
//
//   goldenWindow(ctx, t)                 the whole picture is the milk glass window with its light, the shade of leaves moves on it. Empty below: put a chest or a counter in front
//   chest(ctx) · counter(ctx)            what stands in front of it, both with their upper side from y 640 to 850: FOLD_AT = the arguments of foldAndPat() that lie on it
//   foldAndPat(ctx, ...FOLD_AT, sec, { robot, look })   from hands_fold.mjs, the two hands. The times of its touches are in FOLD
//   closeTowel(ctx, t, pat, options)     2.15: the folded towel from close up in the same light. pat = seconds since the hand starts to fall, touches at 0.22 and 0.80, options as for patTowel()
export const FOLD_AT = [905, 772, 980];
const GOLD = [[0, '#3d2352'], [0.22, '#7d4152'], [0.45, '#c98a2e'], [0.7, '#f3bf55'], [0.88, '#ffe08a'], [1, '#fff6d0']];
const PANES = { x: [292, 712, 1132, 1552], y: [-120, 250, 604] };
export function goldenWindow(ctx, t) {
  ctx.drawImage(art('s2a golden window', W, 860, (c) => {
    const [x0, , , x1] = PANES.x;
    const bottom = PANES.y[2];
    const away = (x, y) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(0, y - bottom));
    c.drawImage(plate(W, 860, (x, y) => 0.5 * Math.exp(-away(x, y) / 210) - 0.02, [[0, '#2b1d58'], [0.35, '#5a3866'], [0.7, '#a35f5a'], [1, '#e8a552']], { grain: 0.4, seed: 61 }), 0, 0);
    form(c, (q) => q.rect(x0 - 26, -20, x1 - x0 + 52, bottom + 46), '#8a4a48', sh(0, bottom + 40, 0, bottom - 60, '#ffd98a', 0.9));
    form(c, (q) => q.rect(x0, -20, x1 - x0, bottom + 20), null, (q) => q.drawImage(plate(x1 - x0, bottom + 20, (x, y) => 1.03 - 0.42 * Math.hypot((x - 560) / 640, (y - 250) / 470), GOLD, { grain: 0.34, seed: 62 }), x0, -20));
    form(c, [[x0 - 60, bottom + 20], [x1 + 60, bottom + 20], [x1 + 86, bottom + 44], [x0 - 86, bottom + 44]], '#e9b061', sh(x0, 0, x0 + 700, 0, '#fff3c4', 0.6));
  }), 0, 0);
  const [x0, , , x1] = PANES.x;
  form(ctx, (c) => c.rect(x0, -20, x1 - x0, PANES.y[2] + 20), null, (c) => { // a tree outside: only its shade reaches the glass
    const leaves = art('s2a leaf shade', 900, 620, (q) => {
      const random = prng(77);
      for (let i = 0; i < 46; i++) {
        const [x, y, r] = [80 + 740 * random(), 60 + 500 * random() ** 1.6, 26 + 40 * random()];
        scaled(q, x, y, 1, (p) => { p.scale(1, 0.55); orb(0, 0, 1.5 * r, '#b8691f', 0.5, 0.7)(p); }, 0.6 + 1.2 * random());
      }
    }, 0.5);
    c.drawImage(leaves, x0 - 210 + 40 * Math.sin(0.8 * t) + 14 * Math.sin(1.9 * t), -90 + 14 * Math.sin(1.1 * t), 900, 620);
    c.drawImage(leaves, 1110 + 32 * Math.sin(0.75 * t + 2) + 12 * Math.sin(1.7 * t), 130 + 12 * Math.sin(t + 1), 760, 520);
  });
  ctx.drawImage(art('s2a golden bars', W, 700, (c) => {
    const bar = (x, y, w, h, ...steps) => form(c, (q) => q.rect(x, y, w, h), '#a5603c', ...steps);
    for (const x of PANES.x) bar(x - 11, -20, 22, PANES.y[2] + 20, sh(x + 14, 0, x - 5, 0, '#ffe7a0', 0.7));
    for (const y of PANES.y.slice(1)) bar(PANES.x[0] - 11, y - 11, PANES.x[3] - PANES.x[0] + 22, 22, sh(0, y - 14, 0, y + 6, '#ffe7a0', 0.7));
  }), 0, 0);
  halo(ctx, 850, 260, 1050 + 14 * Math.sin(0.8 * t), '#ffcf70', 0.4, { flat: 0.75, grain: 0.25 });
}
const surface = (c, tones, front) => {
  form(c, [[-40, 640], [W + 40, 640], [W + 120, 850], [-120, 850]], tones[0], sh(0, 634, 0, 800, tones[1], 0.95), sh(-200, 0, 380, 0, tones[2], 0.7), sh(W + 200, 0, 1500, 0, tones[2], 0.75));
  form(c, (q) => q.rect(-40, 850, W + 80, 260), front[0], sh(0, 1100, 0, 860, front[1], 0.9));
  form(c, (q) => q.rect(-40, 846, W + 80, 9), front[2]);
};
/** The laundry chest in your parents' house */
export const chest = (ctx) => ctx.drawImage(art('s2a chest', W, H, (c) => {
  surface(c, ['#8c4a3a', '#ffcb78', '#4c2648'], ['#522a48', '#241444', '#d9925a']);
  for (const x of [250, 960, 1670]) form(c, (q) => q.roundRect(x - 300, 896, 600, 260, 14), '#43223f', sh(0, 890, 0, 930, '#1f1240', 0.8), sh(0, 1160, 0, 1000, '#6b3a4c', 0.6));
  for (const x of [470, 1450]) { // iron straps
    form(c, [[x - 17, 640], [x + 17, 640], [x + 21, 850], [x - 25, 850]], '#3c2a58', sh(0, 640, 0, 780, '#f0c07c', 0.6));
    form(c, (q) => q.rect(x - 25, 850, 46, 240), '#2a1c48', sh(x - 30, 0, x - 5, 0, '#7d5a78', 0.6));
  }
}), 0, 0);
/** The counter in your bathroom: stone, a bowl and a tap on the left, a cup with two brushes */
export const counter = (ctx) => ctx.drawImage(art('s2a counter', W, H, (c) => {
  for (let x = 60; x < W; x += 150) if (x < 262 || x > 1586) form(c, (q) => q.rect(x, 0, 4, 640), rgba('#1c1244', 0.4)); // tiles on both sides of the window
  for (let y = 60; y < 640; y += 150) for (const [a, b] of [[0, 262], [1586, W]]) form(c, (q) => q.rect(a, y, b - a, 4), rgba('#1c1244', 0.4));
  surface(c, ['#b7a3cc', '#fff0c8', '#5b4a92'], ['#6a5a9c', '#2b2160', '#fff3d4']);
  for (const x of [480, 1440]) { form(c, (q) => q.rect(x - 3, 870, 6, 240), '#2b2160'); form(c, (q) => q.roundRect(x - 70, 906, 40, 12, 6), P.g3); form(c, (q) => q.roundRect(x + 30, 906, 40, 12, 6), P.g3); }
  form(c, (q) => blob(q, limb([[196, 668], [192, 520], [226, 468], [292, 476], [300, 520]], [17, 15, 14, 14, 13], 12)), '#d7a045', sh(320, 440, 220, 520, '#fff1bc', 0.9), sh(170, 0, 200, 0, '#6b3f3a', 0.8));
  form(c, (q) => q.ellipse(250, 716, 190, 36, 0, 0, 7), '#efe3ee', sh(0, 680, 0, 716, '#fffbe8', 0.9), sh(40, 0, 200, 0, '#8d7cb8', 0.8));
  form(c, (q) => q.ellipse(250, 714, 160, 25, 0, 0, 7), '#7b69ab', sh(0, 742, 0, 712, '#f2dcc0', 0.8));
  for (const [x, lean, colour] of [[1700, -0.16, '#4f7be0'], [1722, 0.2, '#f2a93c']]) scaled(c, x, 640, 1, (q) => { form(q, (p) => p.roundRect(-7, -190, 14, 190, 7), colour, sh(-8, 0, 2, 0, '#fff3cf', 0.6)); form(q, (p) => p.roundRect(-11, -236, 22, 52, 6), '#fff3dc', sh(14, 0, -4, 0, '#a08cc0', 0.7)); }, lean);
  form(c, [[1656, 560], [1766, 560], [1756, 704], [1666, 704]], '#cdb8dc', sh(1650, 0, 1700, 0, '#fff6d8', 0.9), sh(1775, 0, 1715, 0, '#5b4a92', 0.7));
}), 0, 0);

/** Dust in the light: it drifts, and `stir` (seconds since a pat, a list) makes it jump. at = where the pat lands */
export function dust(ctx, t, { from = [0, 0, W, H], count = 60, stir = [], at = [960, 600], alpha = 0.9 } = {}) {
  const random = prng(909);
  const [x0, y0, x1, y1] = from;
  for (let i = 0; i < count; i++) {
    const [a, b, c, d] = [random(), random(), random(), random()];
    let x = mix(x0, x1, (a + 0.006 * t * (0.5 + c)) % 1) + 18 * Math.sin(0.5 * t + 9 * d);
    let y = mix(y0, y1, (((b - 0.011 * t * (0.4 + d)) % 1) + 1) % 1);
    for (const since of stir) {
      if (since <= 0) continue;
      const near = Math.exp(-(((x - at[0]) / 620) ** 2) - ((y - at[1]) / 360) ** 2);
      const jump = near * Math.exp(-1.1 * since) * (1 - Math.exp(-9 * since));
      x += (x - at[0]) * 0.24 * jump;
      y -= (70 + 120 * c) * jump;
    }
    ctx.save();
    ctx.globalAlpha *= alpha * (0.35 + 0.65 * Math.abs(Math.sin(1.3 * t * (0.4 + c) + 9 * a)));
    form(ctx, (q) => q.arc(x, y, 1.6 + 3.6 * d ** 3, 0, 7), P.g1);
    ctx.restore();
  }
}

/**
 * 2.13 and 2.14, one picture. sec = seconds of foldAndPat() · robot 0..1 = how far skin has become shell · later 0..1 = the chest becomes the counter, and you grow up · hat = you have it on · pressed = seconds of the towel that is still pressed flat under it, relax 0..1 = it rises again
 */
export function besideTheWindow(ctx, t, { sec, robot = 0, later = 0, hat = true, pressed = null, relax = 1 } = {}) {
  goldenWindow(ctx, t);
  if (later < 1) chest(ctx);
  if (later > 0) {
    ctx.save();
    ctx.globalAlpha *= s2(later);
    counter(ctx);
    ctx.restore();
  }
  const fold = (c, at) => foldAndPat(c, ...FOLD_AT, at, { robot, look: MOTHER });
  fold(ctx, pressed ?? sec);
  if (pressed !== null && relax > 0) { // through a page, or the joints of the hand would shimmer through
    const [picture, c] = page('s2a fold');
    fold(c, sec);
    ctx.save();
    ctx.globalAlpha *= relax;
    ctx.drawImage(picture, 0, 0, W, H, 0, 0, W, H);
    ctx.restore();
  }
  dustByTheWindow(ctx, t, sec);
  watcher(ctx, t, later, hat);
}
const dustByTheWindow = (ctx, t, sec) => dust(ctx, t, { from: [250, 20, 1600, 700], count: 34, stir: [sec - FOLD.touch[0], sec - FOLD.touch[1]], at: [FOLD_AT[0] - 245, 640], alpha: 0.8 });
/** Whose hands they are. Nobody says it, she has no face: only this sleeve, and the way she pats */
export const MOTHER = dress(['#3f63a8', '#ffe0a0', '#26306e'], 'tan');
/** Where your head is, as a child and grown up: { x, top of the head, h } */
const YOU_AT = { child: { x: 1482, y: 1478, h: 720 }, grown: { x: 1570, y: 1590, h: 1010 } };
export const hatOnYou = (t) => ({ x: YOU_AT.child.x + 2, y: YOU_AT.child.y - 0.9 * YOU_AT.child.h + 2 * Math.sin(1.1 * t), w: 232 });
function watcher(ctx, t, later, hat) {
  const grow = s2(lin(0.1, 0.9, later));
  const [x, y, h] = ['x', 'y', 'h'].map((k) => mix(YOU_AT.child[k], YOU_AT.grown[k], grow));
  personF(ctx, x, y, h, { t, back: 1, ...WHO.you, arms: 'down', nod: mix(0.55, -0.1, grow), turn: -0.35 - 0.1 * Math.sin(0.7 * t), l: 0.9, r: 0.25, shade: 0.7 });
  if (!hat || later >= 1) return;
  const on = hatOnYou(t);
  const off = lin(0.1, 0.7, later); // it is too small now, slides off and falls
  paperHat(ctx, mix(on.x, x, grow) + 170 * off * off, y - 0.9 * h + 2 * Math.sin(1.1 * t) + 720 * off * off - 60 * Math.sin(Math.PI * Math.min(1, 2 * off)), on.w, { tilt: -0.05 + 0.03 * Math.sin(0.9 * t) + 1.5 * off, l: 1, r: 0.25 });
}

// ── 2.15, 2.16: the pat from close up, and the dial on his wrist that knows nothing of it ──
const CLOSE = { x: 800, y: 716, w: 1480 };
const CLOSE_LIGHT = { l: 0.1, r: 1, top: 0.7, shade: 0.8 };
/** His hand in the close picture, the same numbers as patTowel() */
function closeHand(sec) {
  const { x, y, w } = CLOSE;
  const { high, dent } = pat(sec);
  const options = { kind: 'robot', side: 'right', pose: mixPose(POSE.pat, POSE.relaxed, 0.3 * high), yaw: 112, pitch: -4, roll: -92 + 9 * high, elbow: [x + 0.96 * w, y - 0.46 * w - 0.04 * w * high], ...CLOSE_LIGHT, under: 0 };
  return { x: x - 0.013 * w, y: y - 0.199 * w + 0.036 * w * Math.max(0, dent) - 0.122 * w * high, size: 0.61 * w, options };
}
/** Where the wrist of a hand is and which way its arm runs */
function wristOn({ x, y, size, options }) {
  const { wrist } = handAt(x, y, size, options);
  return { x: wrist[0], y: wrist[1], angle: Math.atan2(options.elbow[1] - wrist[1], options.elbow[0] - wrist[0]) };
}
const wristOf = (sec) => wristOn(closeHand(sec));
/** The raking light of the golden window on the counter, from close up */
function closeLight(ctx, t) {
  ctx.drawImage(art('s2a close light', 2900, H + 640, (c) => {
    c.translate(400, 420);
    c.drawImage(plate(2900, H + 640, (x, y) => 1.05 - Math.hypot((x - 1960) / 1500, (y - 480) / 900), [[0, '#241a52'], [0.3, '#54346a'], [0.55, '#a8603f'], [0.78, '#eeb04c'], [1, '#ffedb0']], { grain: 0.36, seed: 65 }), -400, -420);
    for (const x of [980, 1400, 1820, 2240]) form(c, (q) => q.rect(x, -420, 40, 960), null, sh(x + 40, 0, x + 6, 0, '#b8692e', 0.35)); // the bars of the window, out of focus
    form(c, (q) => q.rect(-400, 610, 2900, 760), '#8f7ab8', sh(2500, 500, 700, 900, '#ffd890', 0.85), sh(-200, 1000, 900, 700, '#3a2a68', 0.85));
    form(c, (q) => q.rect(-400, 604, 2900, 8), '#ffe9b0');
  }), -400, -420);
  halo(ctx, 1560, 120, 900 + 12 * Math.sin(0.8 * t), '#ffd070', 0.35, { grain: 0.2 });
}
/** The towel in it with its shadow on the stone, options as for patTowel() */
function closeCloth(ctx, sec, options) {
  form(ctx, (c) => c.ellipse(CLOSE.x - 60, CLOSE.y + 0.24 * CLOSE.w, 0.62 * CLOSE.w, 0.07 * CLOSE.w, 0, 0, 7), null, orb(CLOSE.x - 60, CLOSE.y + 0.24 * CLOSE.w, 0.6 * CLOSE.w, '#2a1c54', 0.75));
  patTowel(ctx, CLOSE.x, CLOSE.y, CLOSE.w, sec, { robot: 1, ...CLOSE_LIGHT, ...options });
}
/** The towel lies in the raking light of the golden window. sec = seconds since the hand starts to fall · draw(ctx) = more things in the same camera · options as for patTowel() */
export function closeTowel(ctx, t, sec, { stir = [sec - 0.22, sec - 0.8], ...options } = {}) {
  closeLight(ctx, t);
  closeCloth(ctx, sec, options);
  dust(ctx, t, { from: [-100, 0, 2400, 900], count: 74, stir, at: [CLOSE.x - 120, CLOSE.y - 150] });
}
const PROGRAM = [['PICK UP', -72], ['FOLD', -24], ['FOLD', 24], ['OFF', 72]];
/** The dial of a washing machine on his forearm. step 0..3 = where it points, a little beyond while it clicks · words 0..1 = its program is written on it. Origin = its middle */
function dial(c, step, words = 1) {
  const cream = '#f6ecd9';
  form(c, (q) => q.roundRect(-262, -186, 524, 342, 60), '#232a5c', sh(300, -200, 80, 0, '#ffd890', 0.5));
  form(c, (q) => q.roundRect(-250, -174, 500, 318, 52), cream, sh(260, -180, -40, 0, '#fffdf0', 0.9), sh(-260, 200, 30, 30, '#a48dbb', 0.7));
  c.save();
  c.globalAlpha *= words;
  if (words > 0) PROGRAM.forEach(([word, degrees], i) => {
    const angle = (degrees - 90) * (Math.PI / 180);
    const on = clamp(1 - Math.abs(step - i) * 1.4);
    const [x, y] = [[-166, -12], [-66, -112], [66, -112], [166, -12]][i];
    form(c, (q) => q.arc(102 * Math.cos(angle), 46 + 102 * Math.sin(angle), 6 + 3 * on, 0, 7), mixHex('#8c7ab4', P.amberDeep, on));
    type(c, word, x, y, { size: 35, font: 'sans', weight: 800, sp: 1, color: mixHex('#6d5fa0', '#3a1f4c', on), align: 'center' });
  });
  c.restore();
  form(c, (q) => q.arc(5, 54, 84, 0, 7), rgba('#3a2a68', 0.5));
  form(c, (q) => q.arc(0, 46, 82, 0, 7), P.g3, sh(90, -30, -20, 50, P.g1, 0.95), sh(-90, 120, 10, 40, P.g4, 0.85));
  c.save();
  c.translate(0, 46);
  c.rotate((mix(-72, 72, step / 3) * Math.PI) / 180);
  form(c, (q) => q.roundRect(-17, -78, 34, 156, 15), '#fff3cf', sh(22, 0, -4, 0, '#b27a34', 0.6));
  form(c, (q) => q.roundRect(-5, -74, 10, 34, 5), '#3a1f4c');
  c.restore();
}
/** Where the dial stands in the picture when the camera has come to it: { x, y, r } of the knob. 2.17 makes a window of it */
export const DIAL = { x: 1500, y: 370, zoom: 1.2 };
/** Where the knob is on the picture when the camera is with his wrist. It moves with the pat */
export function knobAt(sec) {
  const [now, rest] = [wristOf(sec), wristOf(9)];
  const spot = ({ x, y, angle }) => [x + TO_DIAL * Math.cos(angle) - 46 * 0.78 * Math.sin(angle * 0.35), y + TO_DIAL * Math.sin(angle) + 46 * 0.78 * Math.cos(angle * 0.35)];
  const [[x, y], [px, py]] = [spot(now), [rest.x + TO_DIAL * Math.cos(rest.angle), rest.y + TO_DIAL * Math.sin(rest.angle) + 46 * 0.78]];
  return [DIAL.x + (x - px) * DIAL.zoom, DIAL.y + (y - py) * DIAL.zoom];
}
const TO_DIAL = 330; // from his wrist up the arm
/** look 0..1 = the camera goes from the towel to his wrist · step and words as in dial() */
export function patAndDial(ctx, t, sec, { look = 0, step = 2, words = 1, stir } = {}) {
  const wrist = wristOf(sec);
  const rest = wristOf(9);
  const spot = ({ x, y, angle }) => [x + TO_DIAL * Math.cos(angle), y + TO_DIAL * Math.sin(angle)];
  const [px, py] = spot(rest);
  const zoom = mix(1, DIAL.zoom, look);
  const [fx, fy] = [mix(960, px, look), mix(540, py + 46 * 0.78, look)];
  const [toX, toY] = [mix(960, DIAL.x, look), mix(540, DIAL.y, look)];
  scaled(ctx, toX - fx * zoom, toY - fy * zoom, zoom, (c) => {
    closeTowel(c, t, sec, { stir });
    const [x, y] = spot(wrist);
    scaled(c, x, y, 0.78, (q) => dial(q, step, words), wrist.angle * 0.35);
  });
}

/** The same spot of his hand in the wide and in the close picture, and how much bigger it is there · the middle under the towel in both, and how wide it is in the wide one, measured in the close one */
const WAY_IN = { from: [739, 557], to: [648, 250], zoom: 1.62, foot: [[700, 812], [805, 1058]], towel: 0.36 };
const BESIDE_IT = 330; // in the wide picture: between his left hand and the towel
/**
 * 2.14 → 2.15: the camera goes in on his hand. There is one hand all the way: it is painted once, between its place in besideTheWindow() and the one in closeTowel(), and only the room and the cloth change under it. You stand closer to us than the towel, so you leave the picture faster than it grows.
 * go 0..1, 0 = the picture of besideTheWindow() to the pixel · sec, close = the seconds of the gesture in the two pictures
 */
export function towardsHisHand(ctx, t, go, sec, close) {
  const at = [mix(WAY_IN.from[0], WAY_IN.to[0], go), mix(WAY_IN.from[1], WAY_IN.to[1], go)];
  const [wide, near] = [WAY_IN.zoom ** go, WAY_IN.zoom ** (go - 1)];
  const seen = (c, zoom, from, draw) => scaled(c, at[0] - from[0] * zoom, at[1] - from[1] * zoom, zoom, draw);
  const moved = ([x, y], zoom, from) => [at[0] + (x - from[0]) * zoom, at[1] + (y - from[1]) * zoom];
  // the close towel lies in the place and size of the small one and grows from there. It is laid over the small one from left to right like one more fold, so the two never shimmer through each other
  const [foot, end] = [moved(WAY_IN.foot[0], wide, WAY_IN.from), moved(WAY_IN.foot[1], near, WAY_IN.to)];
  const k = (WAY_IN.towel * wide) ** (1 - go) * near ** go;
  const [left, top] = [mix(foot[0], end[0], go) - WAY_IN.foot[1][0] * k, mix(foot[1], end[1], go) - WAY_IN.foot[1][1] * k];
  const laid = lin(0.12, 0.3, go);
  const edge = left + (CLOSE.x + mix(-0.6, 0.6, laid) * CLOSE.w) * k;
  const cut = [[edge + 60 * k, -20], [edge - 60 * k, H + 20]]; // up to this line the close one lies there, behind it the small one
  let his = null;
  const small = (c) => foldAndPat(c, ...FOLD_AT, sec, { robot: 1, look: MOTHER, freeHand: (x, y, size, options) => { his = { x, y, size, options }; } });
  seen(ctx, wide, WAY_IN.from, (c) => {
    goldenWindow(c, t);
    counter(c);
    if (laid === 0) small(c);
  });
  if (laid > 0) { // what the close one has covered is gone, or the far edge of the small one would look out behind it. His other hand lies further left and stays
    const [picture, c] = page('s2a fold');
    seen(c, wide, WAY_IN.from, small);
    const [beside] = moved([BESIDE_IT, 0], wide, WAY_IN.from);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-20, -20, beside + 20, H + 40);
    trace(ctx, [cut[0], [W + 20, -20], [W + 20, H + 20], cut[1]]);
    ctx.clip();
    ctx.drawImage(picture, 0, 0, W, H, 0, 0, W, H);
    ctx.restore();
  }
  const through = (alpha, draw, put) => { // on a page: as one picture it can come up without its layers shimmering through
    if (alpha <= 0) return;
    const [picture, c] = page('s2a close picture');
    draw(c);
    ctx.save();
    ctx.globalAlpha *= alpha;
    put(picture);
    ctx.restore();
  };
  const light = s2(lin(0.24, 0.56, go));
  through(light, (c) => seen(c, near, WAY_IN.to, (q) => closeLight(q, t)), (picture) => ctx.drawImage(picture, 0, 0, W, H, 0, 0, W, H));
  through(laid > 0 ? 1 : 0, (c) => closeCloth(c, close, { alone: 'shadow' }), (picture) => {
    if (laid < 1) {
      ctx.beginPath();
      trace(ctx, [[-20, -20], ...cut, [-20, H + 20]]);
      ctx.clip();
    }
    ctx.drawImage(picture, 0, 0, W, H, left, top, W * k, H * k);
  });
  const there = closeHand(close);
  const [a, b] = [moved([his.x, his.y], wide, WAY_IN.from), moved([there.x, there.y], near, WAY_IN.to)];
  const [ea, eb] = [moved(his.options.elbow, wide, WAY_IN.from), moved(there.options.elbow, near, WAY_IN.to)];
  const between = (key) => mix(his.options[key], there.options[key], go);
  const one = {
    x: mix(a[0], b[0], go), y: mix(a[1], b[1], go), size: mix(his.size * wide, there.size * near, go),
    options: { kind: 'robot', side: 'right', t: mix(sec, close, go), pose: mixPose(his.options.pose, there.options.pose, go), elbow: [mix(ea[0], eb[0], go), mix(ea[1], eb[1], go)], ...Object.fromEntries(['yaw', 'pitch', 'roll', 'l', 'r', 'top', 'under', 'shade'].map((key) => [key, between(key)])) },
  };
  hand(ctx, one.x, one.y, one.size, one.options);
  const wrist = wristOn(one);
  const up = mix(1500, TO_DIAL, s2(lin(0.15, 0.96, go))) * (one.size / there.size); // the dial sits higher up the arm than we could see until now
  scaled(ctx, wrist.x + up * Math.cos(wrist.angle), wrist.y + up * Math.sin(wrist.angle), 0.78 * (one.size / there.size), (q) => dial(q, 2), wrist.angle * 0.35);
  if (light < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - light;
    seen(ctx, wide, WAY_IN.from, (c) => dustByTheWindow(c, t, sec));
    ctx.restore();
  }
  const step = 1 + 1.3 * go;
  if (go < 0.86) scaled(ctx, 1570 + 1000 * go - 1570 * step, 1080 + 330 * go - 1080 * step, step, (c) => watcher(c, t, 1, false));
}

// ── 2.17: a long house wall in the evening, foreign windows, and somebody who folds towels like that ──
export const HOUSE = { step: 900, y: 505, r: 318 };
/** The frames, origin = the middle of the window: what is cut out of the wall, and what lies over it */
const OPENING = {
  round: (c) => c.arc(0, 0, HOUSE.r, 0, 7),
  shutters: (c) => c.rect(-262, -318, 524, 636),
  paper: (c) => c.rect(-330, -300, 660, 600),
  screen: (c) => c.rect(-330, -300, 660, 600),
};
const inside = (kind) => art(`s2a room ${kind}`, 760, 720, (c) => {
  const stops = { round: [[0, '#a8602f'], [0.5, '#eeb04c'], [1, '#fff0b4']], shutters: [[0, '#7d3f5a'], [0.5, '#e08a5c'], [1, '#ffe0a0']], paper: [[0, '#c98a4a'], [0.5, '#ffd88a'], [1, '#fffbe0']], screen: [[0, '#4a5a8c'], [0.5, '#b8a07c'], [1, '#ffe8a8']] }[kind];
  c.drawImage(plate(760, 720, (x, y) => 0.95 - Math.hypot((x - 380) / 560, (y - 250) / 560), stops, { grain: 0.34, seed: 67 + kind.length }), 0, 0);
  form(c, (q) => q.rect(0, 540, 760, 200), { round: '#8a4a3c', shutters: '#5a3560', paper: '#a86a3c', screen: '#6b5a7c' }[kind], sh(0, 536, 0, 610, '#ffdc94', 0.75));
  if (kind === 'round') { form(c, (q) => q.roundRect(90, 150, 170, 16, 4), '#8a4a3c'); for (const [x, h, k] of [[110, 60, '#4f7be0'], [150, 84, '#efe5d0'], [196, 52, '#6a4fae']]) form(c, (q) => q.roundRect(x, 150 - h, 34, h, 6), k, sh(x, 0, x + 26, 0, '#fff3cf', 0.6)); }
  if (kind === 'shutters') { form(c, (q) => q.rect(470, -10, 6, 170), '#5a3560'); form(c, [[430, 160], [516, 160], [546, 226], [400, 226]], '#ffd27a', sh(0, 226, 0, 160, '#fffbe0', 0.9)); }
});
const overlay = {
  round(c) {
    c.lineWidth = 40;
    c.strokeStyle = P.g3;
    c.beginPath(); c.arc(0, 0, HOUSE.r + 14, 0, 7); c.stroke();
    c.lineWidth = 10;
    c.strokeStyle = P.g1;
    c.beginPath(); c.arc(0, 0, HOUSE.r + 24, Math.PI * 0.95, Math.PI * 1.75); c.stroke();
    form(c, (q) => q.rect(-7, -HOUSE.r, 14, 2 * HOUSE.r), P.g4);
  },
  shutters(c) {
    form(c, (q) => { q.rect(-284, -340, 568, 24); q.rect(-284, -340, 22, 680); q.rect(262, -340, 22, 680); q.rect(-8, -330, 16, 660); }, '#efe0cf');
    form(c, (q) => q.rect(-310, 316, 620, 34), '#efe0cf', sh(0, 312, 0, 346, '#fff6dc', 0.8));
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [-452, -290] : [290, 452];
      form(c, (q) => q.rect(a, -340, b - a, 680), '#2f7d74', sh(s < 0 ? b + 20 : a - 20, 0, s < 0 ? a + 60 : b - 60, 0, '#ffd894', 0.55));
      for (let y = -300; y < 310; y += 44) form(c, (q) => q.rect(a + 20, y, b - a - 40, 26), '#1f5a5c', sh(0, y + 28, 0, y + 12, '#58a894', 0.8));
    }
  },
  paper(c) {
    for (const x of [-330, -165, 0, 165, 330]) form(c, (q) => q.rect(x - (x ? 5 : 10), -300, x ? 10 : 20, 600), '#5a3340');
    for (const y of [-300, -150, 0, 150, 300]) form(c, (q) => q.rect(-330, y - 5, 660, 10), '#5a3340');
    form(c, (q) => { q.rect(-372, -342, 744, 42); q.rect(-372, 300, 744, 42); q.rect(-372, -342, 42, 684); q.rect(330, -342, 42, 684); }, '#7a4640', sh(0, -346, 0, -300, '#e8a868', 0.7));
  },
  screen(c) {
    c.save();
    c.globalAlpha *= 0.2;
    c.strokeStyle = '#1a2048';
    c.lineWidth = 2.4;
    c.beginPath();
    for (let v = -330; v <= 330; v += 17) { c.moveTo(v, -300); c.lineTo(v, 300); }
    for (let v = -300; v <= 300; v += 17) { c.moveTo(-330, v); c.lineTo(330, v); }
    c.stroke();
    c.restore();
    form(c, (q) => { q.rect(-362, -332, 724, 32); q.rect(-362, 300, 724, 40); q.rect(-362, -332, 32, 670); q.rect(330, -332, 32, 670); }, '#dfe4f2', sh(0, -340, 0, -290, '#ffffff', 0.7), sh(0, 350, 0, 300, '#7f88c0', 0.8));
    form(c, (q) => q.arc(296, 0, 9, 0, 7), P.g2);
  },
};
const KINDS_OF_WINDOW = ['round', 'shutters', 'paper', 'screen'];
/** One foreign window with somebody's hands in it. sec = seconds of their pat, null = no hands yet */
function foreignWindow(ctx, t, kind, x, y, k, sec) {
  scaled(ctx, x, y, k, (c) => {
    halo(c, 0, 0, 640, { round: '#ffb75c', shutters: '#ff9f6c', paper: '#ffcf7c', screen: '#ffd898' }[kind], 0.5, { grain: 0.3 });
    form(c, OPENING[kind], '#ffcf7c', (q) => q.drawImage(inside(kind), -380, -330, 760, 720), (q) => {
      if (sec === null) return;
      const shadow = kind === 'paper';
      const look = { round: dress('plum', 'light'), shutters: dress(['#2f6f8f', '#bfe6e0', '#173a5e'], 'deep'), paper: flatLook('#8a4a3c'), screen: dress(['#8c4a6a', '#ffdf9c', '#4a2350'], 'brown') }[kind];
      const cloth = { round: { colours: ['#e8c25c', '#fff3b8', '#9a5d3a'], band: ['#fff6dc', '#fffdf0', '#b89a7c'] }, shutters: { colours: ['#9fc4d8', '#f0fbff', '#4f6a9c'] }, paper: { flat: '#b06a44' }, screen: { colours: ['#f0e2d2', '#fffdf0', '#8d7cb0'], band: ['#8c4a6a', '#e8a8a0', '#4a2350'] } }[kind];
      patTowel(q, -40, 150, 470, sec, { robot: 0, look, cloth: { ...cloth, layers: 3 }, l: 0.4, r: 0.8, top: 0.8, shade: shadow ? 0 : 0.7, dark: shadow ? '#a05c3c' : '#5a4688' });
    });
    overlay[kind](c);
  });
}
/** Where the last window stands when 2.17 ends */
export const LAST_WINDOW = { x: 960 + 0.5 * HOUSE.step, y: HOUSE.y };
/** The wall in the evening light, without its windows, 3200 px wide */
export const facade = () => art('s2a facade', 3200, H, (c) => {
  c.drawImage(plate(3200, H, (x, y) => 0.62 - 0.42 * (y / H) + 0.08 * Math.sin(x / 380), [[0, '#241a56'], [0.4, '#4b3a86'], [0.8, '#8468b0'], [1, '#c090b8']], { grain: 0.34, seed: 71 }), 0, 0);
  const random = prng(31);
  for (let i = 0; i < 120; i++) { const [x, y] = [3200 * random(), 60 + 960 * random()]; form(c, (q) => q.roundRect(x, y, 60 + 40 * random(), 22, 5), rgba(random() > 0.5 ? '#2c2060' : '#a884c0', 0.28)); }
});
/** way 0..3 = which window we stand in front of, 2.5 = between the last two · secs = the pat in each of them */
export function houseWall(ctx, t, way, secs) {
  const left = 960 - way * HOUSE.step;
  ctx.drawImage(facade(), -100 - 0.4 * way * HOUSE.step, 0);
  KINDS_OF_WINDOW.forEach((kind, i) => {
    const x = left + i * HOUSE.step;
    if (x > -620 && x < W + 620) foreignWindow(ctx, t, kind, x, HOUSE.y, 1, secs[i]);
  });
  // a cable with a lantern along the wall, close to us
  for (let i = 0; i < 5; i++) {
    const x = left + (i - 0.5) * HOUSE.step;
    if (x < -300 || x > W + 300) continue;
    form(ctx, (c) => c.rect(x - 17, -10, 34, H + 20), '#33276c', sh(x + 24, 0, x - 6, 0, '#c98ab0', 0.5), sh(x - 24, 0, x - 4, 0, '#1a1245', 0.7)); // a drainpipe between two houses
    for (const y of [220, 780]) form(ctx, (c) => c.rect(x - 26, y, 52, 20), '#1f1650');
  }
}

// ── 2.18: an evening in Chennai, and somebody in the glass who is not in the room ──
const GLASS = [[1010, 108], [1712, 108], [1712, 846], [1010, 846]];
/** The robot as the glass mirrors it, 900 × 1100. In 2.18 its left upper corner is at (1130, 150), then it steps out */
export const mirroredGiant = () => art('s2a mirrored giant', 900, 1100, (q) => giant(q, 450, 1160, 1080, { yaw: -24, turn: -0.12, nod: -0.25, shell: { dark: '#3a3a86', base: '#6a68b8', lit: '#c7bdf0', joint: '#2a2868', visor: '#141650' }, l: 0.7, r: 0.3, shade: 0.7, light: '#e9d9ff', ground: 0 }), 1.6);
/** A flock goes home over the roofs, one round every seven seconds */
function birds(ctx, t) {
  const random = prng(44);
  for (let i = 0; i < 13; i++) {
    const [a, b, c] = [random(), random(), random()];
    const x = 960 + ((t * 118 + 260 * a + 90 * (i % 5)) % 830);
    const y = 300 + 150 * b - 0.06 * (x - 960) + 9 * Math.sin(1.4 * t + 6 * c);
    const [wide, flap] = [13 + 8 * c, Math.sin(9 * t + 7 * a)];
    form(ctx, [[x - wide, y - 8 * flap], [x - 0.4 * wide, y - 5 * flap - 3], [x, y], [x + 0.4 * wide, y - 5 * flap - 3], [x + wide, y - 8 * flap], [x + 0.3 * wide, y - 2 * flap + 2], [x, y + 5], [x - 0.3 * wide, y - 2 * flap + 2]], '#2a2464');
  }
}
/** Her arms, drawn from the place between her feet for a height of 1080: the left one hangs, the right hand holds a mango. lift = px the hand breathes */
function withFruit(ctx, look, lift, { bangle = null, ...options }) {
  armTo(ctx, [-98, -808], [-128, -450], { look, side: 'left', size: 130, bend: -0.2, pose: POSE.relaxed, roll: 186, yaw: 90, bangle }); // it is on her left wrist in every picture
  const [coat, lit, dark] = look.coat;
  form(ctx, (c) => blob(c, limb([[98, -808], [176, -640], [208, -512 + lift]], [48, 45, 42], 12)), coat, sh(270, 0, 150, 0, lit, 0.8), sh(60, 0, 170, 0, dark, 0.8));
  mango(ctx, 352, -600 + lift, 205, { ripe: true, roll: 200, l: 0.2, r: 1, top: 0.6, shade: 0.8 });
  hand(ctx, 300, -550 + lift, 150, { look, side: 'right', pose: POSE.clasp, yaw: 200, roll: 60, elbow: [205, -505 + lift], l: 0.1, r: 1, top: 0.4, shade: 0.8, ...options });
}
/** What lies behind the wall while it turns round: the evening over the roofs, out of focus, 120 px bigger than the picture on every side */
export const duskOutside = () => soft('s2a dusk outside', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 1 - 0.95 * clamp(y / 1010) ** 0.8, [[0, '#d98a5c'], [0.18, '#b0688a'], [0.45, '#5a4a9c'], [1, '#1d2468']], { grain: 0.2, seed: 83 }), 0, 0);
  const random = prng(21);
  for (let x = -20; x < W + 240;) {
    const [w, h] = [130 + 150 * random(), 170 + 260 * random()];
    form(c, (q) => q.rect(x, 1060 - h, w + 4, h + 300), '#2a2260');
    for (let i = 0; i < 4; i++) if (random() > 0.35) form(c, (q) => q.rect(x + 20 + (w - 60) * random(), 1060 - h + 40 + (h - 90) * random(), 22, 32), '#ffcf7c');
    x += w;
  }
}, 16, 4);
/** The camera walks up to the window: how much that grows, and how much she grows, who stands closer to us. Both from the middle of the window */
const WALK = { at: [1360, 470], window: 0.06, her: 0.13 };
/** A point of the glass as the camera sees it, and the scale there: [x, y, scale]. near as in eveningGlass() */
export const onGlass = (x, y, near) => { const k = 1 + WALK.window * near; return [mix(WALK.at[0], x, k), mix(WALK.at[1], y, k), k]; };
/** come 0..1 = how far he has come into the mirror of the window · himself: false = the glass without him · near 0..1 = how far the camera has walked up to it */
export function eveningGlass(ctx, t, { come = 1, himself = true, near = 0 } = {}) {
  const closer = (much, draw) => scaled(ctx, ...WALK.at.map((v) => -v * much * near), 1 + much * near, draw);
  const lift = 5 * Math.sin(1.3 * t);
  closer(WALK.window, (c) => windowAtNight(c, t, { come, himself, lift }));
  // she stands before it, a mango in her hand
  const { look, hair } = WHO.chennai;
  closer(WALK.her, (c) => {
    personF(c, 560, 1240, 1080, { t, back: 1, look, hair, arms: 'none', turn: 0.4 + 0.12 * s2(come), nod: 0.15, away: 0.8, l: 0, r: 1, shade: 0.9 });
    scaled(c, 560, 1240, 1, (q) => withFruit(q, look, lift, { bangle: BANGLE, t }));
  });
}
function windowAtNight(ctx, t, { come, himself, lift }) {
  ctx.drawImage(art('s2a evening room', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 0.88 * Math.exp(-(((x - 1300) / 860) ** 2) - ((y - 470) / 620) ** 2), [[0, '#17113f'], [0.3, '#2a2060'], [0.65, '#54418c'], [1, '#8a68a8']], { grain: 0.4, seed: 81 }), 0, 0);
    form(c, (q) => q.rect(0, 902, W, 180), '#1c1448', sh(1360, 890, 1360, 1040, '#5d4690', 0.7));
    form(c, [[1010, 902], [1712, 902], [1900, 1090], [760, 1090]], null, sh(0, 890, 0, 1110, '#a07ab4', 0.55)); // the shine of the window on the floor
    form(c, (q) => q.rect(968, 66, 786, 824), '#3a2a68', sh(0, 60, 0, 300, '#6d559e', 0.7));
    form(c, GLASS, null, (q) => q.drawImage(plate(702, 738, (x, y) => 1 - 0.95 * (y / 738) ** 0.8, [[0, '#d98a5c'], [0.18, '#b0688a'], [0.45, '#5a4a9c'], [1, '#1d2468']], { grain: 0.32, seed: 82 }), 1010, 108));
    form(c, GLASS, null, (q) => { // the roofs of the city, water tanks and palms
      const random = prng(12);
      for (let x = 1000; x < 1720;) {
        const [w, h] = [50 + 70 * random(), 60 + 120 * random()];
        form(q, (p) => p.rect(x, 846 - h, w + 2, h), '#2a2260');
        for (let i = 0; i < 3; i++) if (random() > 0.35) form(q, (p) => p.rect(x + 10 + 26 * random() + i * 14, 846 - h + 18 + 30 * random(), 9, 13), '#ffcf7c');
        x += w;
      }
      for (const [x, h] of [[1120, 236], [1640, 300]]) {
        form(q, (p) => blob(p, limb([[x, 850], [x + 8, 846 - h * 0.6], [x + 26, 846 - h]], [7, 5, 4], 8)), '#1f1a52');
        for (const a of [-2.9, -2.3, -1.6, -0.9, -0.3, 0.3]) form(q, (p) => blob(p, limb([[x + 26, 846 - h], [x + 26 + 46 * Math.cos(a), 846 - h + 30 * Math.sin(a)], [x + 26 + 82 * Math.cos(a), 846 - h + 46 * Math.sin(a) + 34]], [5, 7, 1.5], 8)), '#1f1a52');
      }
    });
  }), 0, 0);
  const shine = 0.5 + 0.5 * Math.sin(1.1 * t);
  form(ctx, GLASS, null, (c) => {
    birds(c, t);
    // the mirror: paler than the night behind it, in its colours. He is behind her in the glass, but nobody stands behind her in the room
    if (himself) c.drawImage(mirroredGiant(), mix(1760, 1130, s2(come)), 150 + 5 * Math.sin(0.9 * t), 900, 1100);
    const mirrored = dress(['#3f7f8c', '#d9d0f4', '#2a4470'], 'deep', { hair: '#2a2458' });
    personF(c, 1132, 1010, 560, { t, look: mirrored, hair: 'bun', arms: 'none', turn: 0.3, l: 0.5, r: 0.3, shade: 0.8 });
    scaled(c, 1132, 1010, 560 / 1080, (q) => withFruit(q, mirrored, lift, {})); // the same gesture on the same side, as in any mirror
    const slide = 46 * Math.sin(0.9 * t); // the reflections move with whoever looks
    form(c, [[960, 108], [1230 + slide, 108], [1010 + slide, 560], [960, 640]], rgba('#ffffff', 0.05 + 0.03 * shine));
    form(c, [[1300 + slide, 108], [1390 + slide, 108], [1010 + slide, 846], [1010 + slide, 720]], rgba('#ffffff', 0.05 + 0.03 * shine));
  });
  ctx.drawImage(art('s2a evening frame', W, H, (c) => {
    for (const [x, y, w, h] of [[996, 94, 730, 18], [996, 838, 730, 18], [996, 94, 18, 762], [1708, 94, 18, 762], [1354, 100, 13, 750]]) form(c, (q) => q.rect(x, y, w, h), '#8a6aa8', sh(1000, 0, 1500, 0, '#e3b2c0', 0.4));
    form(c, (q) => q.rect(944, 854, 834, 34), '#7a5c9c', sh(0, 850, 0, 884, '#eab6b0', 0.8));
  }), 0, 0);
  halo(ctx, 1360, 470, 760, '#c48ac0', 0.26 + 0.03 * shine, { grain: 0.3 });
}

// ── 2.19 to 2.21: he cuts, and she could be watching her own hands ──
/** The ring round his wrist: along = px from the wrist up the arm. front = the half that lies before the arm */
function ringOnArm(ctx, [x, y], angle, r, front) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  for (const [colour, wide, shift] of [[P.g4, 26, 5], [P.g2, 20, 0], [P.g0, 6, -5]]) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = wide;
    ctx.beginPath();
    ctx.ellipse(shift, 0, 0.26 * r, r, 0, front ? Math.PI / 2 : -Math.PI / 2, front ? 1.5 * Math.PI : Math.PI / 2);
    ctx.stroke();
  }
  ctx.restore();
}
const YELLOW_ROOM = [[0, '#24174c'], [0.25, '#5a2f5c'], [0.5, '#b06a3c'], [0.75, '#f0b040'], [1, '#fff0b0']];
const DEGREE = Math.PI / 180;
/** The fruit stands upright in his left hand and leans to the side of the knife, so the slices slide off there */
const FRUIT = { x: 672, y: 392, size: 530, roll: -82 };
const FRUIT_LIGHT = { l: 0.7, r: 0, top: 0.6, under: 0, shade: 1 }; // its shadow side stands against the gold behind it
const CUT = 1.25; // seconds from one slice to the next
const shareAfter = (n) => 0.12 + 0.1 * n;
/** The cut face after n slices: its middle in the picture, half its width */
function faceAfter(n) {
  const k = FRUIT.size / 640;
  const [along, across] = [330 - 370 * shareAfter(n), -14];
  const [c, s] = [Math.cos(FRUIT.roll * DEGREE), Math.sin(FRUIT.roll * DEGREE)];
  return { x: FRUIT.x + k * (along * c - across * s), y: FRUIT.y + k * (along * s + across * c), half: 176 * k * Math.sqrt(1 - (along / 322) ** 2) };
}
const ALONG_FACE = [-Math.sin(FRUIT.roll * DEGREE), Math.cos(FRUIT.roll * DEGREE)];
const THROUGH = 0.34; // of one cut: the blade is through, then it lifts the slice, draws back and goes down to the next place
/** The point of the blade while cut number `cuts` is going on, how far it has drawn back 0..1, and how much it lifts the slice */
function bladeAt(cuts) {
  const [n, f] = [Math.floor(cuts), cuts % 1];
  const [here, next] = [faceAfter(n + 1), faceAfter(n + 2)];
  const down = s2(lin(0.8, 1, f));
  const back = f < 0.47 ? 1 - s2(lin(0, THROUGH, f)) : s2(lin(0.47, 0.8, f));
  const lift = 18 * s2(lin(THROUGH, 0.47, f)) * (1 - down);
  const along = mix(-here.half - 46, mix(here.half, next.half, down) + 8, back);
  return { point: [mix(here.x, next.x, down) + along * ALONG_FACE[0], mix(here.y, next.y, down) + along * ALONG_FACE[1] - lift], back, lift };
}
const KNIFE_HAND = 540;
const LOOSE = 0.66; // of one cut: here the slice slips off the blade
const SLIDES = 118; // so far it has gone with the blade by then
const PLATE = { x: 1316, y: 992 };
const LANDS = [[-92, -6], [86, 2], [-4, -20]]; // where each slice comes to lie on her plate
const TUMBLE = 0.76; // seconds a slice falls
/** Slice i, `since` seconds after it slipped off the blade. It turns once in the air and lies flat on the plate */
function fallingSlice(ctx, i, since) {
  const face = faceAfter(i + 0.5);
  const [x0, y0] = [face.x + SLIDES, face.y - 18];
  const [x1, y1] = [PLATE.x + LANDS[i][0], PLATE.y + LANDS[i][1]];
  const u = clamp(since / TUMBLE);
  const after = Math.max(0, since - TUMBLE);
  const hop = after > 0 && after < 0.2 ? 16 * Math.sin((Math.PI * after) / 0.2) : 0;
  ctx.save();
  ctx.translate(mix(x0, x1, u), y0 + (y1 - y0) * (0.16 * u + 0.84 * u * u) - hop);
  ctx.rotate(mix(0.14, 0, u) + 0.5 * Math.sin(2 * Math.PI * u));
  ctx.scale(1, 0.3 + 0.7 * Math.sin(Math.PI * u));
  slice(ctx, 0, 0, mix((1.06 * face.half) / 92, 1.42, s2(u)));
  ctx.restore();
}
/** The steel plate beside her, it takes the slices */
const steelPlate = (ctx) => ctx.drawImage(art('s2a steel plate', 620, 150, (c) => {
  form(c, (q) => q.ellipse(316, 84, 268, 48, 0, 0, 7), rgba('#1c0f2c', 0.5));
  form(c, (q) => q.ellipse(310, 72, 256, 50, 0, 0, 7), '#8e93bd', sh(120, 20, 330, 90, '#fff0cf', 0.95), sh(560, 110, 330, 60, '#4b4782', 0.85));
  form(c, (q) => q.ellipse(310, 68, 214, 36, 0, 0, 7), '#6c70a6', sh(500, 96, 260, 60, '#e8dcf0', 0.75), sh(110, 40, 300, 66, '#3d3a78', 0.7));
}, 1.5), PLATE.x - 310, PLATE.y - 70, 620, 150);

/** Both his hands at work, in the picture's own space. work = seconds since the first cut began, gone = seconds since the knife slipped, 0 = not yet */
function atWork(t, work, gone) {
  const lamps = { kind: 'robot', l: 0.45, r: 0.45, top: 1, under: 0, shade: 0.85 };
  const open = s2(clamp(gone * 3.4));
  const start = Math.max(0, gone - 0.08) ** 1.6; // both jerk away from it
  const breath = 5 * Math.sin(1.4 * t);
  const { point, lift } = bladeAt((work - gone) / CUT);
  const right = { ...lamps, side: 'right', pose: mixPose(POSE.knife, POSE.relaxed, open), yaw: 60, roll: -81 + 26 * open, pitch: -3, elbow: [3300 + 420 * start, 60 - 1750 * start], grip: { ...POSE.knife.grip, front: [0, -0.94, 0.34] } };
  const held = handAt(0, 0, KNIFE_HAND, { ...right, pose: POSE.knife, roll: -81 });
  const tip = held.along(1228);
  const at = [point[0] - tip[0], point[1] - tip[1] + breath];
  const middle = held.along(480);
  return {
    open, lift, breath,
    left: { x: 342 - 40 * open - 2100 * start, y: 428 + breath + 60 * start, options: { ...lamps, side: 'left', pose: mixPose(POSE.clasp, POSE.relaxed, open), yaw: 150, roll: 62 - 14 * open, pitch: -3, elbow: [-900, 640] } },
    right: { x: at[0] + 50 * open + 420 * start, y: at[1] - 1750 * start, options: right },
    knife: { x: at[0] + middle[0], y: at[1] + middle[1], roll: held.grip.angle / DEGREE, turn: held.grip.turn, tilt: held.grip.tilt },
  };
}
/** The bangle on his left arm, the same side she wears hers: middle, direction up the arm, radius. slide 0..1 = it comes down to his wrist */
function hisBangle({ left }, slide) {
  const [x, y] = handAt(left.x, left.y, 600, left.options).wrist;
  const angle = Math.atan2(left.options.elbow[1] - y, left.options.elbow[0] - x);
  const along = mix(260, 58, bk(clamp(slide), 1.1));
  return { at: [x + along * Math.cos(angle), y + along * Math.sin(angle)], angle, r: mix(140, 110, slide) };
}
/**
 * work = seconds since the first cut began · slide 0..1 = the bangle comes down to his wrist · slip = seconds since the knife slipped, null = not yet · pan = px the camera has gone after the mango
 * grab = seconds since his hand closes on it, null = not there yet
 */
export function ownHands(ctx, t, { work = 0, slide = 0, slip = null, pan = 0, grab = null } = {}) {
  const gone = slip === null ? 0 : slip;
  ctx.drawImage(art('s2a yellow room', W * 2, H, (c) => {
    c.drawImage(plate(W * 2, H, (x, y) => Math.max(1.02 - Math.hypot((x - 960) / 1000, (y - 330) / 640), 0.5 - Math.hypot((x - 2700) / 1500, (y - 500) / 900)), YELLOW_ROOM, { grain: 0.38, seed: 85 }), 0, 0);
    form(c, (q) => q.rect(0, 930, W * 2, 160), '#4a2850', sh(0, 926, 0, 1000, '#e79a4c', 0.75));
  }), -pan * 1, 0);
  const flung = () => hisBangle(atWork(t - gone + OFF_ARM, work - gone + OFF_ARM, OFF_ARM), 1);
  if (pan >= W) { escape(ctx, gone, pan, grab, flung); return; }
  const cuts = (work - gone) / CUT;
  const hands = atWork(t, work, gone);
  ctx.save();
  ctx.translate(-pan, 0);
  const lamps = FRUIT_LIGHT;
  const [n, f] = [Math.floor(cuts), cuts % 1];
  const off = n + (f >= THROUGH ? 1 : 0); // so many slices are loose
  const { left, right, lift, breath } = hands;
  if (slip === null) mango(ctx, FRUIT.x, FRUIT.y + breath, FRUIT.size, { ripe: true, cut: shareAfter(off), roll: FRUIT.roll, ...lamps });
  if (slip !== null) { ctx.restore(); escape(ctx, gone, pan, grab, flung); ctx.save(); ctx.translate(-pan, 0); } // it falls behind his hand
  const bangle = slide > 0 && gone < OFF_ARM ? hisBangle(hands, slide) : null;
  if (bangle) ringOnArm(ctx, bangle.at, bangle.angle, bangle.r, false);
  if (gone < 0.9) hand(ctx, left.x, left.y, 600, left.options);
  if (bangle) ringOnArm(ctx, bangle.at, bangle.angle, bangle.r, true);
  if (slip !== null && gone < OVER_HAND) looseBangle(ctx, gone, pan, flung, Math.PI); // his hand slips out of it
  if (off > n && f < LOOSE) { // the slice lies on the blade, and the blade draws back under it
    const slides = SLIDES * lin(0.47, LOOSE, f) ** 1.6;
    const [a, b] = [330 - 370 * shareAfter(n + 1), 330 - 370 * shareAfter(n)];
    ctx.save();
    ctx.translate(FRUIT.x + slides, FRUIT.y + breath - lift);
    ctx.rotate(FRUIT.roll * DEGREE);
    ctx.scale(FRUIT.size / 640, FRUIT.size / 640);
    ctx.beginPath();
    ctx.rect(a, -300, b - a + 60, 600);
    ctx.clip();
    mango(ctx, 0, 0, 640, { ripe: true, leaf: false, cut: shareAfter(n), ...lamps });
    ctx.restore();
  }
  if (slip !== null) knife(ctx, hands.knife.x + 880 * gone, hands.knife.y + 1700 * gone * gone, 1.5 * KNIFE_HAND, { roll: hands.knife.roll + 170 * gone, turn: mix(hands.knife.turn, 10, s2(clamp(gone * 2.4))), tilt: hands.knife.tilt * (1 - clamp(gone * 2)), l: 0.4, r: 0.4, top: 1, shade: 0.7 });
  if (gone < 0.9) hand(ctx, right.x, right.y, KNIFE_HAND, { ...right.options, holds: slip === null ? knife.held({}) : null });
  // her plate, and every slice falls into it
  steelPlate(ctx);
  const falls = [0, 1, 2].map((i) => work - (i + LOOSE) * CUT).map((since, i) => ({ since, i })).filter(({ since, i }) => since > 0 && i + LOOSE <= cuts);
  for (const { since, i } of falls.sort((a, b) => b.since - a.since)) fallingSlice(ctx, i, since);
  // she sits below, her hands in her lap
  const { look, hair } = WHO.chennai;
  form(ctx, (c) => c.ellipse(930, 958, 170, 24, 0, 0, 7), null, orb(930, 958, 170, '#24123c', 0.85));
  for (const s of [-1, 1]) form(ctx, [[930 + s * 34, 862], [930 + s * 46, 862], [930 + s * 58, 958], [930 + s * 44, 958]], '#3a1f48');
  form(ctx, (c) => c.roundRect(866, 846, 128, 20, 8), '#6b3a4c', sh(0, 840, 0, 862, '#ffd08a', 0.8));
  personF(ctx, 930, 958, 372, { t, look, hair, sit: 1, nod: 0.85, turn: 0.25 + 0.5 * s2(clamp(gone * 3)), arms: 'down', l: 0.55, r: 0.55, shade: 0.75 });
  form(ctx, (c) => c.ellipse(985, 867, 9, 3.6, 0.35, 0, 7), P.g2, sh(980, 0, 992, 0, P.g0)); // the same bangle, so small
  ctx.restore();
}
const OFF_ARM = 0.1; // seconds after the slip: the bangle flies off his arm
const OVER_HAND = 0.27; // and here it has left his fingers too
/** Its way to the right: it flies past behind her, lands, rolls after the mango without ever touching it, and runs out. since = seconds since it flew off at x */
function bangleRolls(x, since) {
  const [lands, slow, stops, speed, rolls, left, there] = [0.59, 1.1, 1.95, 2000, 1300, 520, 1960];
  if (since < lands) return x + speed * since;
  if (since >= slow) {
    const u = clamp((since - slow) / (stops - slow));
    return there + left * (stops - slow) * (u - 0.5 * u * u);
  }
  const [u, long] = [(since - lands) / (slow - lands), slow - lands];
  return (2 * u ** 3 - 3 * u ** 2 + 1) * (x + speed * lands) + (u ** 3 - 2 * u ** 2 + u) * long * rolls + (3 * u ** 2 - 2 * u ** 3) * there + (u ** 3 - u ** 2) * long * left;
}
const PULL = 1700; // half of what pulls everything down, px per second²
/** The height of what falls from `from` to the floor and jumps once. up = px per second it starts with, u = seconds since then */
function drop(from, up, floor, u) {
  const hit = (up + Math.sqrt(up * up + 4 * PULL * (floor - from))) / (2 * PULL);
  return u < hit ? from - up * u + PULL * u * u : floor - Math.max(0, 560 * (u - hit) - PULL * (u - hit) ** 2);
}
/** The fruit slips out of his hand, flies over her head, jumps once and rolls away. The bangle flies off his arm and rolls slowly after it. flung() = the bangle as it was when it left the arm */
function escape(ctx, gone, pan, grab, flung) {
  const caught = grab === null ? 0 : grab;
  const mx = FRUIT.x + 1400 * gone - 98.6 * gone * gone + (caught > 0 ? 1500 * caught ** 1.3 : 0) - pan;
  const onTable = gone > 0.7; // there the bangle rolls behind the fruit
  if (onTable) looseBangle(ctx, gone, pan, flung);
  if (mx < W + 700) mango(ctx, mx, drop(FRUIT.y, 300, 846, gone), mix(FRUIT.size, 480, s2(clamp(gone / 0.42))), { ripe: true, cut: shareAfter(3), roll: FRUIT.roll + 230 * gone, ...FRUIT_LIGHT });
  if (!onTable) looseBangle(ctx, gone, pan, flung);
}
const LIES_AT = { y: 966, down: 0.31 }; // where the loose bangle touches the table, and how steeply we look down on it (sine)
/** How the loose bangle stands on the table: stand = the sine of its tilt, 1 on its rim, 0 flat. way = the direction it faces, [right, up, to us], side = across that, level. It rolls on its rim, then it goes round like a dropped coin and lies down */
function bangleTilt(since) {
  const down = lin(1.15, 2.05, since);
  const tilt = (Math.PI / 2) * (1 - down) ** 0.62;
  const round = 1.02 + 0.16 * Math.sin(4.2 * since) * (1 - down) + 3 * Math.PI * (0.35 * down + 0.65 * down * down);
  return { stand: Math.sin(tilt), side: [-Math.sin(round), Math.cos(round)], way: [Math.sin(tilt) * Math.cos(round), Math.cos(tilt), Math.sin(tilt) * Math.sin(round)] };
}
/** The bangle on its way from his arm to the table and on. flung() = as it was when it left the arm · from = where its line begins: 0 the whole ring, Math.PI only the half before the hand */
function looseBangle(ctx, gone, pan, flung, from = 0) {
  const since = gone - OFF_ARM;
  if (since < 0) return;
  const { at, angle, r } = flung();
  const free = s2(lin(0, 0.5, since)); // it turns from how it sat on the arm into its own tumbling, and gets smaller with the distance
  const radius = mix(r, 52, free);
  const level = Math.sqrt(1 - LIES_AT.down ** 2);
  const { stand, side, way } = bangleTilt(since);
  const height = Math.max(0, 880 - drop(at[1], 359, 880, since)); // over the table
  const [x, y] = [bangleRolls(at[0], since) - pan, drop(at[1], 359, 880, since) + s2(lin(0.1, 0.6, since)) * (LIES_AT.y - radius * stand * level - 880)];
  // what it does in the air turns into how it stands on the table: both as the direction the ring faces, seen from here
  const [spun, flat] = [mix(angle - Math.PI / 2, 3 * gone, free) + Math.PI / 2, mix(0.26, Math.abs(Math.cos(5 * gone)) * 0.75 + 0.15, free)];
  const air = [Math.sqrt(1 - flat * flat) * Math.cos(spun), Math.sqrt(1 - flat * flat) * Math.sin(spun), flat];
  const table = [way[0], way[2] * LIES_AT.down - way[1] * level, way[1] * LIES_AT.down + way[2] * level];
  const rest = s2(lin(0.24, 0.58, since));
  const seen = air.map((v, i) => mix(v, table[i], rest));
  const [turn, spin] = [Math.atan2(seen[1], seen[0]) - Math.PI / 2, Math.abs(seen[2]) / Math.hypot(...seen)];
  const close = rest * clamp(1 - height / 150);
  if (close > 0) { // its shadow on the table, away from the lamp on the left
    const up = [way[1] * side[1], way[2] * side[0] - way[0] * side[1], -way[1] * side[0]];
    ctx.strokeStyle = rgba('#160a2e', 0.5 * close);
    ctx.lineWidth = 11;
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const [c, q] = [radius * Math.cos((i * Math.PI) / 24), radius * Math.sin((i * Math.PI) / 24)];
      const over = radius * stand + height + q * up[1];
      ctx.lineTo(x + 4 + c * side[0] + q * up[0] + 0.5 * over, LIES_AT.y + 5 + (c * side[1] + q * up[2] - 0.34 * over) * LIES_AT.down);
    }
    ctx.stroke();
  }
  for (const [colour, wide, dy] of [[P.g4, mix(26, 15, free), 4], [P.g2, mix(20, 12, free), 0], [P.g0, mix(6, 4, free), -3]]) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = wide;
    ctx.beginPath();
    ctx.ellipse(x, y + dy, radius, radius * spin, turn, from, 2 * Math.PI);
    ctx.stroke();
  }
}
/** The strip of light that falls through a door ajar, somewhere on the right: its upper and its lower edge at x */
const strip = (x) => [[x, mix(610, 452, (x - 700) / 536)], [x, mix(684, 520, (x - 724) / 538)]];
/** A band of light with soft edges from x0 to x1. wide 0..1 = how far the door is open */
function lightBand(ctx, x0, x1, wide, colour, alpha) {
  const [[, a0], [, b0]] = strip(x0);
  const [[, a1], [, b1]] = strip(x1);
  const [m0, m1] = [(a0 + b0) / 2, (a1 + b1) / 2];
  const long = Math.hypot(x1 - x0, m1 - m0);
  const [nx, ny] = [-(m1 - m0) / long, (x1 - x0) / long];
  const half = 0.62 * (b0 - a0) * wide;
  const [sheet, c] = page('s2a light band'); // painted solid and faded as one, otherwise its seams show as hairlines
  for (const side of [-1, 1]) {
    const [ox, oy] = [side * nx * half, side * ny * half];
    form(c, [[x0, m0], [x1, m1], [x1 + ox, m1 + oy], [x0 + ox, m0 + oy]], null, sh(x0 + 0.35 * ox, m0 + 0.35 * oy, x0 + ox, m0 + oy, colour, 1));
  }
  const [cx, cy] = [nx, ny].map((v) => v * (0.35 * half + 1.5));
  form(c, [[x0 - cx, m0 - cy], [x1 - cx, m1 - cy], [x1 + cx, m1 + cy], [x0 + cx, m0 + cy]], colour);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.drawImage(sheet, 0, 0, W, H, 0, 0, W, H);
  ctx.restore();
}
/** 2.21: his hand grabs for the mango and has nothing but that strip of light. reach, close, turn 0..1 one after the other */
export function emptyHand(ctx, t, { reach = 1, close = 0, turn = 0 } = {}) {
  const pose = turn > 0 ? mixPose(POSE.fist, POSE.open, s2(lin(0.15, 1, turn))) : mixPose(POSE.reach, POSE.fist, s2(close));
  const u = s2(turn);
  const options = { kind: 'robot', side: 'right', pose, yaw: mix(80, 14, u), roll: mix(-104, -14, u), pitch: mix(0, 8, u), elbow: [mix(2300, 1560, u), mix(-160, 1700, u)], l: 0.4, r: 0.8, top: 0.7, shade: 0.8 };
  const [x, y] = [mix(mix(2300, 1120, s2(reach)), 1010, u), mix(mix(90, 690, s2(reach)), 700, u) + 4 * Math.sin(1.5 * t)];
  const lit = s2(lin(0.45, 1, turn));
  if (lit > 0) { // it comes through the dusty air
    lightBand(ctx, 860, 1980, lit, '#ffd873', 0.62);
    halo(ctx, 1990, 268, 430, '#ffcf52', 0.6 * lit, { grain: 0.3 });
  }
  form(ctx, handPath(x + 30, y + 70, 780, options), rgba('#24123c', 0.45));
  hand(ctx, x, y, 780, options);
  if (lit > 0) {
    form(ctx, handPath(x, y, 780, options), null, (c) => {
      lightBand(c, 690, 1290, lit, '#ffb93c', 0.75);
      lightBand(c, 690, 1290, 0.72 * lit, '#fff0a8', 1);
    });
    halo(ctx, 980, 566, 360, '#ffcf52', 0.3 * lit, { grain: 0.2 });
    for (let i = 0; i < 18; i++) { // dust in the beam
      const go = (0.0619 * i * 7 + 0.035 * t * (1 + (i % 3) / 2)) % 1;
      const dx = mix(1940, 1270, go);
      const [[, top], [, bottom]] = strip(dx);
      form(ctx, (c) => c.arc(dx, mix(top, bottom, 0.5 + 0.42 * Math.sin(2.1 * i + 0.8 * t)), 2 + (i % 3), 0, 7), rgba('#fff6d0', 0.9 * lit * Math.sin(Math.PI * go)));
    }
  }
}

// ── 2.22: something as small as a match, seen from below ──
/** The rough side of the matchbox as we see it. The strip of light on his palm lands here */
const ROUGH = { x: 800, y: 622, size: 1130, tilt: -60, turn: -36 };
/** A match k times as thick and long as usual in this hand */
const bigMatch = (k, options = {}) => (c, seen) => {
  c.save();
  c.scale(k, k);
  const outline = match.held({ at: [-112, 0], ...options })(c, seen);
  c.restore();
  return outline?.map(([x, y]) => [x * k, y * k]);
};
export const TESTED = dress(['#6a4fae', '#ffe08a', '#33235f'], 'brown'); // the one who lights matches
const smoothShadow = [[150, 640], [790, 872], [1360, 858], [1600, 800], [1500, 700], [900, 640]];
/** The light on the hand in 2.22 and in 2.23 */
export const NIGHT_LIGHT = { l: 0.8, r: 0.25, top: 0.4, shade: 0.75 };
export const ROW_LIGHT = { l: 0.9, r: 0.2, top: 0.3, shade: 0.75 };
/** open 0..1 = the drawer comes out · hold: 0 the fingers pull at the drawer … 1 they have a match · up 0..1 = the match leaves the box · here 0..1 = the hand has come down into the picture, 0 = no hand */
export function matchHouse(ctx, t, { open = 0, hold = 0, up = 0, here = 1 } = {}) {
  ctx.drawImage(art('s2a match night', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 0.18 + 0.72 * Math.exp(-(((x - 900) / 900) ** 2) - ((y - 700) / 520) ** 2), [[0, '#0e1242'], [0.35, '#22307c'], [0.7, '#4c54ac'], [1, '#8f82cc']], { grain: 0.36, seed: 91 }), 0, 0);
    const random = prng(21);
    for (let i = 0; i < 70; i++) form(c, (q) => q.arc(1920 * random(), 520 * random() ** 1.4, 1 + 1.8 * random(), 0, 7), rgba('#fff3c0', 0.35 + 0.6 * random()));
    form(c, (q) => q.rect(0, 640, W, 450), '#1a2060', sh(0, 630, 0, 900, '#565bb0', 0.75));
    for (const [x, w, h, roof] of [[-30, 150, 120, 60], [150, 120, 96, 52], [1420, 130, 104, 56], [1580, 170, 136, 66], [1790, 140, 112, 58]]) { // the houses of the street, small beside the box
      form(c, [[x - 12, 660 - h], [x + w / 2, 660 - h - roof], [x + w + 12, 660 - h]], '#2c2f7c', sh(x + w, 0, x, 0, '#7f78c8', 0.5));
      form(c, (q) => q.rect(x, 660 - h, w, h), '#1d2366', sh(x + w, 0, x + 0.2 * w, 0, '#5a5ab0', 0.55));
      for (let i = 0; i < 3; i++) if (random() > 0.25) form(c, (q) => q.rect(x + 16 + (i * (w - 32)) / 3, 660 - h + 26, 17, 24), '#ffd98a');
      form(c, (q) => q.rect(x + 0.42 * w, 660 - 40, 19, 40), '#10144a');
    }
    form(c, smoothShadow, '#0c0f3a', sh(400, 0, 1700, 0, '#23296e', 0.6)); // the shadow of the box
  }), 0, 0);
  halo(ctx, 900 + 130 * Math.sin(1.1 * t), 560, 820, '#8f8ce0', 0.3, { grain: 0.3 }); // thin clouds drift before the moon
  for (const x of [96, 1660]) { // two street lamps
    form(ctx, (c) => c.rect(x - 3, 520, 6, 170), '#0d1040');
    halo(ctx, x, 512, 120, '#ffd98a', 0.75 + 0.05 * Math.sin(5 * t + x), { grain: 0.3 });
    form(ctx, (c) => c.arc(x, 512, 10, 0, 7), '#fff3c0');
  }
  const steps = Math.round(open * 60) / 60;
  const box = (c) => matchbox(c, ROUGH.x, ROUGH.y, ROUGH.size, { tilt: ROUGH.tilt, turn: ROUGH.turn, open: steps, sticks: 7, l: 0.45, r: 0.75, top: 0.5, shade: 0.8 });
  box(ctx);
  if (here <= 0) return;
  const pull = [1190 + 330 * open, 590 + 110 * open];
  const over = [1400, 580];
  const fetch = s2(hold);
  const x = mix(mix(pull[0], over[0], fetch), 1210, s2(up));
  const y = mix(mix(pull[1], over[1], fetch) - 150 * Math.sin(Math.PI * fetch), 250, s2(up)) - 760 * (1 - s2(here)) + 4 * Math.sin(1.7 * t);
  const options = { look: TESTED, side: 'right', pose: mixPose(POSE.pinch3, POSE.pinch, fetch), yaw: 45, roll: mix(-78, -22, s2(up)), elbow: [2650, -420], ...NIGHT_LIGHT, holds: hold > 0.55 ? bigMatch(2.3) : null };
  const [hx, hy] = aim([x, y], 'index', 560, options);
  hand(ctx, hx, hy, 560, options);
}

// ── 2.23: the same match with fingers that feel and with numb ones ──
/** Where the matches stand. Left of the first one is room for the words */
export const STICKS = [900, 1145, 1390, 1635];
const STRIKE = 0.6; // seconds a hand that feels needs from match to match
const SET = 0.5; // … and at which part of that time the match stands
const LIES = { x: STICKS[0] - 70, y: 482 }; // the middle of the match that the numb hand has lost
/** A match that stands in the ground of a row. since = seconds it burns, null = not lit */
function standing(ctx, x, y, since, t) {
  const burnt = since === null ? 0 : clamp(since / 7);
  match(ctx, x, y - 126, 262, { roll: -90, lit: since === null ? 0 : bk(clamp(since / 0.34), 1.6), burnt, t: t + x, up: 0, l: 0.4, r: 0.6 });
}
/** The bright scratch that the head leaves on the wall while it strikes */
const scratch = (ctx, x, y, much) => {
  for (let i = 0; i < 3; i++) form(ctx, [[x - 150, y - 40 + 9 * i], [mix(x - 150, x - 6, much), mix(y - 40, y - 262, much) + 9 * i], [mix(x - 150, x - 6, much), mix(y - 40, y - 262, much) + 12 * i + 3]], rgba('#ffd98a', 0.5));
};
const rowOf = (ctx, y, h, draw) => {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, y, W, h);
  ctx.clip();
  ctx.translate(0, y);
  draw(ctx);
  ctx.restore();
};
/**
 * since = seconds since the upper hand strikes its first match · lit = seconds since the lower one burns, null = not yet · numb 0..1 = the colour leaves the fingertips
 * hands: false leaves them out · times, note 0..1 = the words
 */
export function twoRows(ctx, t, { since = 0, lit = null, numb = 0, hands = true, times = 0, note = 0 } = {}) {
  const wall = (name, ramp, seed) => art(`s2a row ${name}`, W, 545, (c) => {
    c.drawImage(plate(W, 545, (x, y) => 0.95 - Math.hypot((x - 1000) / 1300, (y - 250) / 560), ramp, { grain: 0.42, seed }), 0, 0);
    form(c, (q) => q.rect(0, 462, W, 90), ramp[0][1], sh(0, 455, 0, 540, ramp[2][1], 0.75));
  });
  const done = Math.min(4, since < 0 ? 0 : Math.floor(since / STRIKE + 0.45));
  const cut = 540;
  rowOf(ctx, 0, cut, (c) => {
    c.drawImage(wall('warm', [[0, '#3a2358'], [0.4, '#6e3f70'], [0.75, '#a8645f'], [1, '#d9935a']], 92), 0, 0);
    for (let i = 0; i < 4; i++) if (since > i * STRIKE + 0.1 && i < done) { scratch(c, STICKS[i], 474, 1); }
    for (let i = 0; i < 4; i++) {
      const start = i * STRIKE;
      if (since > start + SET * STRIKE) standing(c, STICKS[i], 474, since - start - 0.14, t);
    }
    // the hand strikes, turns the match upright, sets its foot on the ground, lets go and is already at the next one
    const at = clamp(since / STRIKE, 0, 4);
    const i = Math.min(3, Math.floor(at));
    const u = since < 0 ? 0 : at >= 4 ? 1 : at - i;
    const swing = s2(clamp(u / 0.32));
    const put = s2(clamp((u - 0.3) / (SET - 0.3)));
    const go = i === 3 ? s2(clamp((since - 3 * STRIKE - 0.4) / 0.7)) : s2(clamp((u - SET) / (1 - SET)));
    const next = i === 3 ? 230 : STICKS[i + 1] - STICKS[i];
    const x = STICKS[i] + mix(mix(-118, 0, swing), next - 118 * (i < 3), go);
    const y = 356 + mix(mix(mix(26, 0, swing), 73, put), 26 * (i < 3), go) - 24 * Math.sin(Math.PI * go);
    if (since > i * STRIKE && u < SET) scratch(c, STICKS[i], 474, swing);
    const empty = u > SET && (i === 3 || go < 0.45);
    const big = 2.55 * (u > SET ? mix(0.35, 1, clamp((go - 0.45) / 0.25)) : 1); // the next match slides out between the fingers
    if (hands) striker(c, t, x, y, { big, roll: mix(mix(mix(-34, 36, swing), 57, put), i === 3 ? 10 : -34, go), open: empty ? Math.sin(Math.PI * clamp(go / (i === 3 ? 1 : 0.45))) : 0, stick: !empty, lit: u > 0.22 && u <= SET ? bk(clamp((u - 0.22) / 0.2), 2) : 0 });
  });
  rowOf(ctx, cut, 540, (c) => {
    c.drawImage(wall('cold', [[0, '#141848'], [0.4, '#27337c'], [0.75, '#4a5aa6'], [1, '#7d8cc8']], 93), 0, 0);
    // strikes, loses it, feels for it, has it, strikes again
    const drop = clamp((since - 0.75) / 0.34);
    const lying = since > 0.75 && since < 1.75;
    const strike = s2(lin(0.3, 0.68, since));
    const again = lit === null ? s2(lin(2.1, 2.5, since)) : 1;
    if (strike > 0 && since < 1) {
      c.save();
      c.globalAlpha *= 1 - lin(0.75, 1, since);
      scratch(c, STICKS[0], 474, 0.55 * strike);
      c.restore();
    }
    if (again > 0) scratch(c, STICKS[0], 474, lit === null ? 0.8 * again : 1);
    const [fx, fy] = [mix(STICKS[0] - 32, LIES.x, drop), mix(275, LIES.y, drop * drop)]; // it falls out of the fingers where they held it
    if (lying) match(c, fx, fy, 250, { roll: mix(-111, -184, s2(drop)), ...ROW_LIGHT });
    const grope = lin(0.95, 1.25, since);
    const found = s2(lin(1.42, 1.72, since)); // the fingers go to the match, close, and only then does it come along
    const lift = s2(lin(1.78, 2.12, since));
    const feel = Math.sin(9.5 * (since - 0.95));
    const shake = (lit === null ? 1 : 0) * numb * 5 * Math.sin(23 * t) * (1 - found * (1 - lift));
    const from = STICKS[0] + mix(-118, 0, Math.max(strike * (1 - grope), again));
    const x = mix(mix(from + grope * (62 * feel + 40), LIES.x + 87, found), from, lift);
    const y = shake + mix(mix(356 + grope * (88 + 10 * Math.cos(19 * since)), LIES.y - 6.5, found), 356, lift);
    const swing = Math.max(strike * (1 - s2(lin(0.8, 1.3, since))), again);
    const roll = mix(mix(mix(mix(-34, 36, swing), -64, grope), -37, found), mix(-34, 36, swing), lift);
    const open = (grope * (0.5 + 0.5 * Math.cos(9.5 * (since - 0.95))) + 0.8 * drop * (1 - grope)) * (1 - s2(lin(1.56, 1.74, since)));
    if (hands) striker(c, t, x, y, { roll, open, stick: !lying, lit: lit === null ? 0 : bk(clamp(lit / 0.34), 1.6), numb });
  });
  form(ctx, (c) => c.rect(0, cut - 5, W, 10), '#0e1040');
  const label = { font: 'sans', weight: 600, size: 30, sp: 2.4 };
  type(ctx, 'FINGERS THAT FEEL', 104, 116, { ...label, color: '#ffe6b0', a: note });
  type(ctx, 'NUMB FINGERS', 104, 656, { ...label, color: '#cdd6ff', a: note });
  if (times > 0) {
    ctx.save();
    ctx.globalAlpha *= clamp(times * 3);
    const y = 808 + 26 * (1 - s2(times));
    type(ctx, '4', 98, y, { size: 176, color: P.cream });
    for (const s of [-1, 1]) form(ctx, (c) => blob(c, limb([[192, y - 44 - s * 25], [242, y - 44 + s * 25]], [5.5, 5.5], 6)), P.cream);
    type(ctx, 'AS LONG', 272, y - 24, { ...label, size: 50 });
    ctx.restore();
  }
}
/** Where the elbow behind that hand is. The arm goes along when the hand turns the match upright, or the wrist would break: it comes from the right while the match lies, and from below when it stands */
function strikingElbow(x, y, size, roll) {
  const turn = (0.93 * Math.max(0, roll + 34) * Math.PI) / 180;
  const [across, down] = [3 * size, 1.75 * size];
  return [x + across * Math.cos(turn) - down * Math.sin(turn), y + across * Math.sin(turn) + down * Math.cos(turn)];
}
/** The hand with its match. x, y = where it holds the match. open 0..1 = the fingers open · numb 0..1 = grey fingertips · size = of the hand, big = of the match in it · light = as for hand() */
export function striker(ctx, t, x, y, { roll, open = 0, stick = true, lit = 0, numb = 0, size = 330, elbow = strikingElbow(x, y, size, roll), big = 2.55, light = ROW_LIGHT }) {
  const grey = Math.round(numb * 12) / 12;
  const options = { look: TESTED, side: 'right', pose: mixPose(POSE.pinch, POSE.relaxed, 0.75 * open), yaw: 45, roll, elbow, ...light,
    tips: grey > 0 ? { colour: '#b9bfd6', thumb: grey, index: grey, middle: grey, ring: grey, little: grey } : null, holds: stick ? bigMatch(big, { lit, t }) : null };
  const [hx, hy] = aim([x, y], 'grip', size, options);
  hand(ctx, hx, hy, size, options);
}
/** The small line under it, one test with one person */
export const testNote = (ctx, a) => type(ctx, 'ONE PERSON, ONE LAB TEST', 104, 868, { font: 'sans', weight: 500, size: 28, sp: 1.6, color: '#cdd6ff', a });

// ── 2.24, 2.25: the eyes see it sharply, the fingertips go out ──
/** Reading glasses, x, y = the bridge, k = 1 → 1000 px wide. lens(c, i) paints into a glass, round its middle, r = 190 */
function readingGlasses(ctx, x, y, k, lens) {
  scaled(ctx, x, y, k, (c) => {
    for (const s of [-1, 1]) { // the sides run back into the dark
      form(c, [[s * 470, -70], [s * 486, -28], [s * 640, -150], [s * 632, -172]], P.g4, sh(s * 470, 0, s * 640, 0, '#0b0e36', 0.95));
      form(c, (q) => q.ellipse(s * 262, 0, 232, 204, 0, 0, 7), P.g3, sh(0, -204, 0, 40, P.g1, 0.8), sh(0, 214, 0, 60, P.g5, 0.8));
      form(c, (q) => q.ellipse(s * 262, 2, 210, 182, 0, 0, 7), P.g5);
      form(c, (q) => q.ellipse(s * 262, 0, 204, 177, 0, 0, 7), '#171c5c', (q) => {
        q.save();
        q.translate(s * 262, 0);
        lens(q, s < 0 ? 0 : 1);
        q.restore();
      });
      form(c, circleArc(s * 262, 0, 176, 150, -2.5, -1.9, 13), rgba('#ffffff', 0.4));
    }
    form(c, (q) => { q.moveTo(-46, -34); q.quadraticCurveTo(0, -92, 46, -34); q.lineTo(38, -12); q.quadraticCurveTo(0, -62, -38, -12); q.closePath(); }, P.g3, sh(0, -80, 0, -20, P.g1, 0.8));
  });
}
const circleArc = (x, y, rx, ry, from, to, wide) => {
  const line = (d) => Array.from({ length: 13 }, (_, i) => mix(from, to, i / 12)).map((a) => [x + (rx + d) * Math.cos(a), y + (ry + d) * Math.sin(a)]);
  return [...line(wide / 2), ...line(-wide / 2).reverse()];
};
/** Thin smoke that rises from x, y. since = seconds */
function smoke(ctx, x, y, since, seed) {
  if (since <= 0) return;
  const high = 300 * (1 - Math.exp(-1.6 * since));
  const line = Array.from({ length: 33 }, (_, i) => i / 32).map((u) => [x + (8 + 26 * u) * Math.sin(6 * u - 2.1 * since + seed) - 8 * Math.sin(seed - 2.1 * since) * (1 - u), y - high * u]);
  const bends = Math.round(mix(8, 44, clamp((high - 60) / 200))); // the longer the thread, the more points: with 8 it has corners
  form(ctx, (c) => blob(c, limb(line, line.map((_, i) => 1.5 + 4.5 * Math.sin((Math.PI * i) / 34.4)), bends)), rgba('#c3c6ea', 0.4 * clamp(since * 4) * (1 - lin(1.4, 2.6, since))));
}
/** The table of the test, on which the two last matches burn. It lies at 1 : 1 behind the glasses as they are in the beginning, and it is larger than the picture: x −140 … 2560, y −20 … 1520 */
const BENCH = { x: -140, y: -20, w: 2700, h: 1540, from: [840, 470, 1.32], sticks: [494, 1186] };
function testBench(c) {
  c.translate(-BENCH.x, -BENCH.y);
  c.drawImage(plate(BENCH.w, BENCH.h, (x, y) => 0.9 * Math.exp(-(((x - 980) / 950) ** 2) - ((y - 460) / 540) ** 2), [[0, '#0c0f3c'], [0.35, '#1f2268'], [0.72, '#46398a'], [1, '#86609a']], { grain: 0.4, seed: 94 }), BENCH.x, BENCH.y);
  // the window: the cold night against the warm table
  form(c, (q) => q.rect(1318, -40, 740, 512), '#5a539e', sh(1310, 0, 1640, 0, '#c9a6c4', 0.8));
  for (const [x, y] of [[1346, -40], [1702, -40], [1346, 226], [1702, 226]]) form(c, (q) => q.rect(x, y, 328, 214), '#17246e', orb(1690, 60, 520, '#6d8ae0', 0.95), sh(0, 460, 0, 200, '#2c2a78', 0.7));
  form(c, (q) => q.arc(1590, 96, 40, 0, 7), '#e8ecff', orb(1590, 96, 46, '#ffffff', 0.8));
  form(c, (q) => q.rect(1290, 466, 800, 30), '#6a5f9e', sh(1290, 0, 1680, 0, '#e8b8b0', 0.85));
  // the table, warm where the flames are
  form(c, [[-160, 604], [2580, 604], [2580, 1540], [-160, 1540]], '#33214f', orb(494, 700, 640, '#c9743e', 0.95), orb(1186, 700, 700, '#d88446', 0.95), sh(0, 1540, 0, 900, '#1c1440', 0.9));
  form(c, (q) => q.rect(-160, 598, 2740, 12), '#8a5a68', sh(494, 0, -100, 0, '#ffc98a', 0.6), sh(1186, 0, 2300, 0, '#ffc98a', 0.8));
  c.save();
  c.globalAlpha = 0.4;
  for (const [y, lean, from, to] of [[668, 0, -160, 2580], [742, 2, -160, 1500], [836, -3, 620, 2580], [956, 4, -160, 2100], [1110, -4, 240, 2580], [1290, 5, -160, 1800]]) form(c, (q) => blob(q, limb([[from, y], [mix(from, to, 0.5), y + lean], [to, y]], [2, 3.4, 2], 8)), '#241540');
  c.restore();
  // the board with the holes in which the matches stand
  form(c, [[292, 742], [1420, 742], [1472, 812], [240, 812]], rgba('#120a30', 0.55));
  form(c, [[300, 668], [1390, 668], [1418, 706], [272, 706]], '#a5684a', orb(494, 680, 330, '#ffd290', 1), orb(1186, 680, 330, '#ffd290', 1));
  form(c, [[272, 706], [1418, 706], [1418, 778], [272, 778]], '#6b3f45', sh(494, 0, 300, 0, '#c98052', 0.5), sh(1186, 0, 900, 0, '#d08a58', 0.6), sh(0, 780, 0, 730, '#3a2140', 0.8));
  for (const x of [380, 608, 722, 836, 950, 1064, 1300]) form(c, (q) => q.ellipse(x, 686, 13, 5, 0, 0, 7), '#3a1f35');
  for (const x of BENCH.sticks) form(c, (q) => q.ellipse(x, 686, 17, 6.5, 0, 0, 7), '#3a1f35');
  // the box they came from, and two that are burnt
  matchbox(c, 930, 1010, 520, { tilt: -58, turn: -24, open: 0, l: 0.4, r: 0.6, top: 0.6, shade: 0.8 });
  for (const [x, y, roll] of [[1300, 960, -12], [1420, 1040, 24]]) match(c, x, y, 190, { roll, burnt: 0.6, l: 0.8, top: 0.5, shade: 0.7 });
}
const sharpBench = () => art('s2a test bench', BENCH.w, BENCH.h, testBench);
const blurredBench = () => soft('s2a test bench far', BENCH.w, BENCH.h, testBench, 30, 3);
const TIPS = ['thumb', 'index', 'middle', 'ring', 'little'];
/** Every fingertip smokes after it has gone out, one after the other. out as in sharpEyes() */
export function tipSmoke(ctx, x, y, size, options, out) {
  const tips = handAt(x, y, size, options);
  TIPS.forEach((name, i) => smoke(ctx, tips[name][0], tips[name][1] - 0.05 * size, out - 0.15 * i - 0.1, i));
}
const HOLDS_GLASSES = { side: 'left', pose: POSE.pinch, yaw: 20, roll: 40, l: 0.15, r: 1, top: 0.35, shade: 0.8 };
/** flame() from near: here its foot turns softly into blue, because as big as in the glasses the hard dot looks like a ball. x, y, h, t and glow as there */
export function nearFlame(ctx, x, y, h, { t = 0, glow = 1 } = {}) {
  const lean = 0.16 * Math.sin(t * 7.3) + 0.07 * Math.sin(t * 17.1);
  const drop = (k, tip) => closed([[0, 0.12 * k], [0.24 * k, -0.05], [0.29 * k, -0.28 * k], [0.13 * k + lean * 0.4, -0.66 * tip], [lean, -tip], [-0.12 * k + lean * 0.4, -0.62 * tip], [-0.28 * k, -0.28 * k], [-0.22 * k, -0.05]], 48).map(([px, py]) => [x + px * h, y + py * h]);
  const blue = (from, to, colour, alpha) => sh(0, y + from * h, 0, y + to * h, colour, alpha);
  if (glow > 0) halo(ctx, x, y - 0.35 * h, 3.4 * h, P.g2, 0.75 * glow);
  form(ctx, drop(1, 1.06), P.amber, blue(0.14, -0.14, '#5b86ee', 0.95));
  form(ctx, drop(0.74, 0.8), P.g1, blue(0.1, -0.24, '#6fa6ff', 1));
  form(ctx, drop(0.42, 0.46), P.g0, blue(0.06, -0.2, '#a9ccff', 1));
}
/** We look at the test table through reading glasses: outside the glasses all is a blur, inside every match is sharp. hand5 0..1 = the other hand has come from below · out = seconds since the first fingertip went out · rise 0..1 = the camera goes back · up = px the glasses have gone out of the picture · dark 0..1 = how dark the room is without the light of the fingertips · flames false = without the two flames, while they are still on their way */
export function sharpEyes(ctx, t, { hand5 = 0, out = -1, rise = 0, up = 0, dark = null, flames = true } = {}) {
  const u = s2(rise);
  const [cx, cy, k] = [mix(BENCH.from[0], 700, u), mix(BENCH.from[1], 330, u), mix(BENCH.from[2], 0.96, u)];
  const zoom = k / BENCH.from[2];
  const glow = TIPS.map((_, i) => 1 - lin(0.02, 0.2, out - 0.15 * i));
  const light = glow.reduce((sum, one) => sum + one, 0) / 5;
  const night = dark ?? (hand5 > 0 ? 1 - light : 0);
  ctx.drawImage(blurredBench(), cx + (BENCH.x - BENCH.from[0]) * zoom, cy + (BENCH.y - BENCH.from[1]) * zoom, BENCH.w * zoom, BENCH.h * zoom);
  for (const [i, wx] of BENCH.sticks.entries()) { // without the glass a flame is only a blur
    const [fx, fy] = [cx + (wx - BENCH.from[0]) * zoom, cy + 24 * zoom];
    halo(ctx, fx, fy, (540 + 16 * Math.sin(6 * t + i)) * zoom, '#ffb45c', 0.72, { grain: 0.45 });
  }
  halo(ctx, 1240, 900, 620, '#ffb84a', 0.5 * light * s2(hand5), { grain: 0.4, flat: 0.6 }); // the fingertips light the table as candles do
  if (night > 0) {
    ctx.fillStyle = rgba('#0b0d36', 0.42 * night);
    ctx.fillRect(0, 0, W, H);
  }
  const [x, y] = [cx - 0.6 * up, cy - up + 3 * Math.sin(1.1 * t)];
  const holds = { ...HOLDS_GLASSES, look: TESTED, elbow: [x - 760 * k, y + 1220 * k] };
  const [px, py] = aim([x - 462 * k, y + 104 * k], 'grip', 540 * k, holds);
  hand(ctx, px, py, 540 * k, { ...holds, only: 'behind' });
  readingGlasses(ctx, x, y, k, (c, i) => {
    const near = 1.05 / BENCH.from[2]; // reading glasses make things a little larger
    const at = BENCH.sticks[i];
    c.drawImage(sharpBench(), (BENCH.x - at) * near, (BENCH.y - 470) * near, BENCH.w * near, BENCH.h * near);
    halo(c, 0, 10, 190, '#ff9d4a', 0.55, { grain: 0.25 });
    form(c, (q) => q.rect(-7, 62, 14, 112), '#4a3450', sh(8, 0, -8, 0, '#ffcf8a', 0.7));
    if (flames) nearFlame(c, 0, 66, 150, { t: t + 0.02 * i, glow: 0 });
  });
  hand(ctx, px, py, 540 * k, { ...holds, only: 'before' });
  if (hand5 <= 0) return;
  const options = { look: TESTED, side: 'right', pose: POSE.open, yaw: 8, roll: 8, elbow: [1420, 1900], l: 0.7, r: 0.15, top: 0.3, shade: 0.85 };
  const [hx, hy] = [1250, 800 + 620 * (1 - bk(clamp(hand5), 0.8)) + 4 * Math.sin(1.3 * t)];
  hand(ctx, hx, hy, 520, { ...options, tips: { colour: '#ffd36b', ...Object.fromEntries(TIPS.map((name, i) => [name, Math.round(16 * glow[i]) / 16])) } });
  const tips = handAt(hx, hy, 520, options);
  TIPS.forEach((name, i) => { if (glow[i] > 0) halo(ctx, tips[name][0], tips[name][1], 120, '#ffc45a', 0.9 * glow[i], { grain: 0.2 }); });
  tipSmoke(ctx, hx, hy, 520, options, out);
}

// ── 2.26, 2.27: your hand is full of light under its skin, his has five points ──
const FINGERS = TIPS;
/** Where a place of the hand is right now, as long as its fingers are straight: [x, y, r, name]. A place = [finger, along 0..1 from the knuckle to the tip, across −1..1] or ['palm', u 0..1 from the knuckles to the wrist, v 0..1 from the forefinger to the little one] */
function placeAt([name, u, v], at, size) {
  const [k, w] = [at.knuckles, at.wrist];
  if (name === 'palm') {
    const slide = [at.palm[0] * 0.12 + w[0] * 0.88, at.palm[1] * 0.12 + w[1] * 0.88];
    const top = [mix(k.index[0], k.little[0], v), mix(k.index[1], k.little[1], v)];
    const foot = [slide[0] + (v - 0.5) * 0.7 * (k.little[0] - k.index[0]), slide[1] + (v - 0.5) * 0.7 * (k.little[1] - k.index[1])];
    return [mix(top[0], foot[0], u), mix(top[1], foot[1], u), 0.02 * size, name];
  }
  const [a, b] = [k[name], at[name]];
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const long = Math.hypot(dx, dy) || 1;
  const wide = 0.04 * size;
  return [a[0] + dx * u - (dy / long) * v * wide, a[1] + dy * u + (dx / long) * v * wide, (0.0195 - 0.0055 * u) * size, name];
}
const fingerLengths = (at, size) => Object.fromEntries(FINGERS.map((name) => [name, Math.hypot(at[name][0] - at.knuckles[name][0], at[name][1] - at.knuckles[name][1]) / size]));
/**
 * The places of the dust of light under the skin: fine and close at the fingertips, thinner towards the wrist. Each [finger or 'palm', u, v, { size, bright, beat, phase }]. packed.long = how long its fingers are
 * packed.deep = a few places of a wide soft glow, the light that the dust throws into the flesh round it
 */
let packed = null;
const DUST = 3200;
function places() {
  if (packed) return packed;
  const random = prng(77);
  const { x: hx, y: hy, size, roll, yaw } = YOURS;
  const options = { side: 'right', pose: POSE.open, yaw, roll, elbow: [330, 1900] };
  const open = handAt(hx, hy, size, options);
  const on = onTheHand(handPath(hx, hy, size, options));
  const made = Object.assign([], { long: fingerLengths(open, size), deep: [] });
  const scatter = (list, most, near, grain, apart) => {
    const taken = [];
    for (let tries = 0; tries < 90000 && list.length < most; tries++) {
      const name = FINGERS[Math.floor(7.2 * random())] ?? 'palm';
      const [u, v] = name === 'palm' ? [1.14 * random() - 0.14, 1.4 * random() - 0.2] : [0.02 + 1.06 * random(), 2.1 * random() - 1.05];
      const dense = name === 'palm' ? 0.5 * (1 - 0.9 * s2(lin(0.4, 1, u))) : 0.22 + 0.78 * s2(lin(0.5, 0.95, u));
      const [px, py] = placeAt([name, u, v], open, size);
      const space = apart / Math.sqrt(0.25 + 0.75 * dense); // closer together at the fingertips, and nowhere in lumps
      if (random() > dense || taken.some(([x, y]) => Math.abs(px - x) < space && Math.hypot(px - x, py - y) < space) || !on([px, py, near])) continue;
      taken.push([px, py]);
      const rare = random();
      list.push([name, u, v, { size: grain * (0.5 + 1.1 * random() ** 2.4 + (rare > 0.97 ? 1.3 : 0)), bright: (0.16 + 0.84 * random() ** 2.2) * (name === 'palm' ? 1 - s2(lin(0.62, 1, u)) : 1), beat: 0.7 + 1.9 * random(), phase: 7 * random() }]);
    }
  };
  scatter(made, DUST, 2.5, 0.0122, 4.5);
  scatter(made.deep, 120, 6, 0.17, 30);
  packed = made;
  return packed;
}
/** Tells whether a spot [x, y, r] lies on the hand with this outline */
function onTheHand(path) {
  const [, test] = page('s2a places'); // it is never drawn on: a point is tested without the camera of the picture
  test.beginPath();
  path(test);
  return ([x, y, r]) => r > 2 && [[r, 0], [-r, 0], [0, r], [0, -r]].every(([dx, dy]) => test.isPointInPath(x + dx, y + dy));
}
/**
 * The hand closes, and its bells go along: they stay on the bone they sit on, and we lose them from sight when it turns its soft side away from us or when a finger lies down over them.
 * Returns (place, spot) → the spot of placeAt() where it really is, with radius 0 when there is nothing of it to see
 */
function goingAlong(x, y, size, at, { pose, side, yaw, pitch, roll }) {
  const k = size / 1000;
  const { parts, facing } = seeHand(pose, { side, yaw, pitch, roll });
  const here = ([px, py, pz, r]) => [x + px * k, y + py * k, pz * k, r * k];
  const bones = parts.filter(({ a }) => a).map(({ name, i, a, b, from, to, pad }) => ({
    name, i, a: here(a), b: here(b), long: Math.hypot(...from.map((value, axis) => to[axis] - value)),
    soft: name === 'thumb' ? lin(-0.25, -0.08, facing(pad)[2]) : lin(0.15, 0.6, facing(pad)[2]), // the soft side of an open thumb looks past us already
  }));
  const long = fingerLengths(at, size);
  const free = (sx, sy, sz, r) => Math.min(1, ...bones.filter(({ i }) => i > 0).map(({ a, b }) => {
    const u = clamp(((sx - a[0]) * (b[0] - a[0]) + (sy - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1));
    const [bx, by, bz, br] = a.map((value, axis) => mix(value, b[axis], u));
    return bz - sz < 0.6 * br ? 1 : lin(-0.2 * r, 0.7 * r, Math.hypot(sx - bx, sy - by) - br);
  }));
  return ([name, u, v], [sx, sy, r]) => {
    if (name === 'palm') return [sx, sy, r * free(sx, sy, 0, r), name];
    const chain = bones.filter((bone) => bone.name === name && (name !== 'thumb' || bone.i > 0));
    let rest = u * chain.reduce((sum, bone) => sum + bone.long, 0);
    let bone = chain[0];
    for (const next of chain.slice(1)) if (rest > bone.long) { rest -= bone.long; bone = next; }
    const [bx, by, bz, br] = bone.a.map((value, axis) => mix(value, bone.b[axis], rest / bone.long));
    const [dx, dy] = [bone.b[0] - bone.a[0], bone.b[1] - bone.a[1]];
    const wide = (0.04 * size * v) / (Math.hypot(dx, dy) || 1);
    const bent = lin(0.03, 0.15, 1 - long[name] / places().long[name]);
    const [px, py] = [mix(sx, bx - dy * wide, bent), mix(sy, by + dx * wide, bent)];
    return [px, py, r * bone.soft * free(px, py, bz + 0.5 * br, r), name];
  };
}
/** One grain of light: a bright heart that melts into the skin, without any edge. deep = the wide glow */
const mote = (deep) => art(`s2a mote ${deep ? 'deep' : 'fine'}`, 64, 64, (c) => {
  const soft = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, colour, alpha] of deep ? [[0, '#ff9c48', 0.6], [0.35, '#ff8838', 0.34], [0.7, '#f2702c', 0.09], [1, '#f2702c', 0]] : [[0, '#fffbe6', 1], [0.12, '#fff0bc', 0.92], [0.3, '#ffcb70', 0.4], [0.6, '#ff9c48', 0.1], [1, '#ff9c48', 0]]) soft.addColorStop(at, rgba(colour, alpha));
  c.fillStyle = soft;
  c.fillRect(0, 0, 64, 64);
});
/** How bright a place still is, `age` seconds after a wave of light has come by: it swells quickly and sinks slowly */
export const afterglow = (age) => (age <= 0 ? 0 : s2(clamp(age / 0.16)) * Math.exp(-1.5 * Math.max(0, age - 0.16)));
/**
 * The dust of light under the skin of a hand, x, y, size, options as for hand(). It lies in the skin: it is added to the colour of the skin and ends at the outline of the hand
 * light(x, y) = { lit 0..1 = the dust there is awake, wave 0..1 = the light that runs through there just now } · calm 0..1 = how far the flesh has gone darker round it
 */
export function lightUnderSkin(ctx, x, y, size, options, t, light, calm = 1) {
  const at = handAt(x, y, size, options);
  const now = goingAlong(x, y, size, at, options);
  form(ctx, handPath(x, y, size, options), null, (c) => {
    const alpha = c.globalAlpha;
    c.globalAlpha = alpha * 0.34 * calm; // the flesh round the light lies a little darker, then it glows from within
    const [[hx, hy], [wx, wy]] = [at.palm, at.wrist];
    const veil = c.createLinearGradient(hx, hy, wx, wy); // not on the sleeve
    veil.addColorStop(0, rgba('#5a2530', 1));
    veil.addColorStop(0.8, rgba('#5a2530', 0));
    c.fillStyle = veil;
    c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'lighter';
    for (const [list, deep] of [[places().deep, true], [places(), false]]) {
      const picture = mote(deep);
      for (const place of list) {
        const look = place[3];
        const spot = placeAt(place, at, size);
        const [px, py, r] = now(place, spot);
        const seen = clamp(r / spot[2]);
        if (seen <= 0.02) continue;
        const { lit, wave } = light(px, py);
        if (lit <= 0 && wave <= 0) continue;
        const shimmer = 0.66 + 0.34 * Math.sin(look.beat * t + look.phase);
        const much = deep ? 0.17 * lit + 0.36 * wave : look.bright * shimmer * 0.95 * lit + (0.2 + 0.6 * look.bright) * wave;
        const d = look.size * size * (deep ? 1 : 1 + 0.55 * wave);
        c.globalAlpha = alpha * Math.min(1, much) * seen;
        c.drawImage(picture, px - d / 2, py - d / 2, d, d);
      }
    }
    c.globalAlpha = alpha;
    c.globalCompositeOperation = 'source-over';
  });
}
/** A feather, x, y = its tip, roll = where its quill points (degrees, 0 = up) */
function feather(ctx, x, y, k, roll, sway) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((roll * Math.PI) / 180);
  ctx.scale(k, k);
  const spine = Array.from({ length: 25 }, (_, i) => i / 24).map((u) => [70 * Math.sin(1.9 * u) * (0.6 + 0.4 * sway) - 26 * (1 - u) ** 2 * sway, -520 * u]);
  const wide = (u) => 62 * Math.sin(Math.PI * Math.min(1, u * 1.2) ** 0.7) ** 0.8;
  const vane = (s) => [...spine.slice(0, 20), ...spine.slice(0, 20).reverse().map(([px, py], i) => { const u = (19 - i) / 24; return [px + s * wide(u), py + 26 * (1 - u)]; })];
  form(ctx, vane(-1), '#cfc3ec', sh(-60, 0, 30, 0, '#7f73bd', 0.8));
  form(ctx, vane(1), '#fff6e0', sh(90, 0, 10, 0, '#e2c9e0', 0.8));
  for (const u of [5, 9, 13]) form(ctx, [spine[u], [spine[u][0] + 70, spine[u][1] + 30], [spine[u][0] + 70, spine[u][1] + 38]], '#7b6cae');
  form(ctx, (c) => blob(c, limb(spine, spine.map((_, i) => 1.5 + 0.16 * i), 6)), '#fffdf2', sh(-4, 0, 6, 0, '#b8a4d8', 0.5));
  ctx.restore();
}
export const YOURS = { x: 600, y: 660, size: 800, roll: 14, yaw: 6 };
/** Here the feather leaves your hand, px */
const LEAVES = [640, 940];
const HIS = { x: 1490, y: 770, size: 580, roll: -8, yaw: 6 };
/** Your hand with the light in it and the feather, arguments as in lightHands() */
function yourLights(ctx, t, move, strokes, shaken) {
  const { pose = POSE.open, roll = 0, yaw = 0 } = move;
  const o = { look: WHO.you.look, side: 'right', pose, yaw: YOURS.yaw + yaw, roll: YOURS.roll + roll, elbow: [330, 1900], l: 0.05, r: 1, top: 0.45, shade: 0.9 };
  const [x, y] = [YOURS.x, YOURS.y + 5 * Math.sin(1.2 * t)];
  hand(ctx, x, y, YOURS.size, o);
  // the feather wakes the dust where it goes, and where it leaves the hand a second wave runs from there back up to the fingertips
  const stroked = (px, py) => {
    const since = strokes[0] - (1.5 * (py - 150)) / 880;
    return { lit: s2(lin(0, 0.5, since)), wave: Math.max(afterglow(since), 0.85 * afterglow(strokes[0] - 1.42 - Math.hypot(px - LEAVES[0], py - LEAVES[1]) / 1050)) };
  };
  if (shaken || strokes[0] > 0) lightUnderSkin(ctx, x, y, YOURS.size, o, t, shaken ?? stroked, shaken ? 1 : s2(lin(0, 0.9, strokes[0])));
  const line = (sec) => mix(150, 1030, clamp(sec / 1.5)); // the feather runs down the hand
  const [first, second] = strokes;
  if (first > -0.7 && second < 1.6) {
    const u = s2(clamp(first / 1.5));
    const come = s2(clamp((first + 0.7) / 0.7));
    const cross = s2(clamp((first - 1.55) / 0.8));
    const over = s2(clamp(second / 0.55));
    const fx = mix(mix(YOURS.x + 40 + 110 * Math.sin(2 * Math.PI * u) + 500 * (1 - come), HIS.x + 260, cross), HIS.x - 330, over) + 900 * s2(clamp((second - 0.75) / 0.6));
    const fy = mix(mix(line(first) - 260 * (1 - come), 330, cross), 470, over) - 60 * Math.sin(Math.PI * over) - 500 * s2(clamp((second - 0.75) / 0.6));
    feather(ctx, fx, fy, 0.92, 52 - 14 * cross + 9 * Math.sin(5 * t), Math.sin(5 * t));
  }
}
/** Your living room in the evening, far behind the two hands and out of focus: window, paper lamp, the door to the hall, the sofa. 120 px larger than the picture on every side */
const eveningAtHome = () => soft('s2a evening at home', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.12 + 0.86 * Math.exp(-(((x - 1470) / 860) ** 2) - ((y - 280) / 580) ** 2), [[0, '#15174c'], [0.35, '#3b2f6e'], [0.65, '#8a5590'], [0.88, '#d9965c'], [1, '#f7c47c']], { grain: 0.38, seed: 96 }), -120, -120);
  form(c, (q) => q.rect(-120, 60, 440, 640), '#54498e', sh(330, 0, 100, 0, '#a98ab4', 0.7)); // the window, blue against the lamp
  for (const [x, y] of [[-120, 90], [118, 90], [-120, 398], [118, 398]]) form(c, (q) => q.rect(x, y, 176 + (x < 0 ? 32 : 0), 278), '#1f2f86', orb(90, 330, 420, '#5f7fe0', 0.9));
  form(c, [[320, 20], [420, 20], [452, 880], [330, 880]], '#6a4a86', sh(450, 0, 330, 0, '#c98f86', 0.8)); // its curtain
  form(c, [[1690, 210], [2000, 210], [2000, 1200], [1690, 1200]], '#b9743f', sh(1690, 0, 1960, 0, '#ffd08a', 0.9)); // light in the hall
  form(c, [[1640, 170], [1700, 170], [1700, 1200], [1640, 1200]], '#5b3f78', sh(1640, 0, 1700, 0, '#c98a86', 0.7));
  form(c, (q) => q.roundRect(700, 838, 860, 420, 90), '#4b3f8e', sh(0, 830, 0, 980, '#b98a9c', 0.85)); // the back of the sofa
  form(c, (q) => q.roundRect(1010, 780, 250, 200, 44), '#c9823e', sh(1010, 780, 1160, 940, '#ffd28a', 0.8));
  form(c, (q) => q.rect(1412, -130, 10, 60), '#2a1f52');
  form(c, (q) => q.ellipse(1418, 116, 440, 226, 0, 0, 7), '#ffe0a0', orb(1418, 150, 400, '#fff0c8', 0.9), sh(0, 350, 0, 230, '#f2b566', 0.7)); // the paper lamp
}, 24, 3);
/**
 * strokes = [seconds since the feather set out over your hand, … over his] · his 0..1 = his hand has risen · poses = [yours, his], each { pose, roll, yaw } · shaken(x, y) = the light in your hand as in lightUnderSkin() while it moves, null = only the feather wakes it
 * say 0..1 = the words · yours: false leaves your hand out
 */
export function lightHands(ctx, t, { strokes = [-1, -1], his = 0, poses = [{}, {}], shaken = null, say = 0, yours = true } = {}) {
  ctx.drawImage(eveningAtHome(), -120, -120, W + 240, H + 240);
  if (his > 0) { // it stands in half the light: dark, with one point in every fingertip
    const { pose = POSE.open, roll = 0, yaw = 0 } = poses[1];
    const o = { kind: 'robot', side: 'left', pose, yaw: HIS.yaw + yaw, roll: HIS.roll + roll, pitch: -3, elbow: [HIS.x + 130, 1900], l: 0.5, r: 0.12, top: 0.25, shade: 1 };
    const y = HIS.y + 900 * (1 - bk(clamp(his), 0.7)) + 4 * Math.sin(1.1 * t);
    halo(ctx, HIS.x + 20, 760, 620, '#151245', 0.62 * s2(clamp(his)), { grain: 0, op: 'source-over', flat: 1.2 });
    hand(ctx, HIS.x, y, HIS.size, o);
    form(ctx, handPath(HIS.x, y, HIS.size, o), null, (c) => { c.globalAlpha *= 0.58; c.fillStyle = '#100f3c'; c.fillRect(0, 0, W, H); });
    const at = handAt(HIS.x, y, HIS.size, o);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const alpha = ctx.globalAlpha * s2(lin(0.5, 1, his));
    for (const name of FINGERS) {
      if (at[name][2] <= -40) continue; // folded away
      const [px, py] = [at[name][0], at[name][1] + 6];
      const wave = strokes[1] < 0 ? 0 : afterglow(strokes[1] - (HIS.x + 210 - px) / 900);
      for (const [deep, d, much] of [[true, 120, 0.5 + 0.5 * wave], [false, 46 + 16 * wave, 0.9]]) {
        ctx.globalAlpha = alpha * much;
        ctx.drawImage(mote(deep), px - d / 2, py - d / 2, d, d);
      }
    }
    ctx.restore();
  }
  if (yours) yourLights(ctx, t, poses[0], strokes, shaken);
  if (say > 0) {
    const style = { font: 'sans', weight: 700, sp: 2.2 };
    type(ctx, 'YOUR HAND:', 1130, 142, { ...style, size: 40, color: '#2b1c5a', a: clamp(2 * say) });
    type(ctx, 'THOUSANDS OF SENSORS', 1130, 198, { ...style, size: 40, color: '#2b1c5a', a: clamp(2 * say - 0.6) });
  }
}

// ── 2.28: what your hand feels, no camera can film ──
/** Your cat asleep, x, y = its feet, h = its height. grey 0..1 = how the camera sees it */
const GREY_CAT = { dark: '#2f3440', base: '#6d7380', lit: '#a9aeb8', bib: '#d6d8dc', bibDark: '#8f939c', eye: '#d6d8dc' };
/** The viewfinder. The cat in it jumps out in 2.29: it is asleep, its middle at (1470, 450) */
export const FINDER = { x: 1230, y: 300, w: 480, h: 270 };
/** Your hand on the fur: where, and how it lies */
export const ON_FUR = { x: 480, y: 470, size: 470, elbow: [-260, -330] };
export const strokingHand = (purr) => ({ look: WHO.you.look, side: 'right', pose: mixPose(POSE.rest, POSE.flat, 0.35), yaw: 186, roll: 112 + 1.5 * purr, pitch: -12, l: 0.7, r: 0.6, top: 0.9, shade: 0.75 });
export function finderPicture(c, { withHand = true } = {}) {
  const { x, y, w, h } = FINDER;
  form(c, (q) => q.rect(x, y, w, h), '#8b909b', orb(x + w / 2, y + 90, 300, '#c3c6cc', 0.8), sh(0, y + h, 0, y + h - 90, '#565b68', 0.8));
  cat(c, 1470, 512, 418, { pose: 'sleep', t: 0, look: GREY_CAT, l: '#c3c6cc', r: '#c3c6cc' });
  if (!withHand) return;
  const grey = { ...WHO.you.look, coat: ['#8e929c', '#c9ccd2', '#5a5f6b'], skin: ['#9a9ea8', '#d0d3d8', '#5f6470', '#b4b8c0'] };
  hand(c, 1428, 392, 142, { ...strokingHand(0), look: grey, elbow: [1240, 230] });
}
/** purr = seconds since the first ring set out, one every .86 s · near 0..1 = the camera has come into the picture · lies: false leaves your hand out · room 0..1 = how much of the room is there, rise = px the cat is still below its place */
export function warmRings(ctx, t, { purr = 0, near = 1, lies = true, room = 1, rise = 0 } = {}) {
  ctx.save();
  ctx.globalAlpha *= room;
  ctx.drawImage(art('s2a cat room', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 0.16 + 0.9 * Math.exp(-(((x - 560) / 760) ** 2) - ((y - 380) / 520) ** 2), [[0, '#231f5e'], [0.35, '#4d3d86'], [0.65, '#a0688f'], [0.88, '#ecab62'], [1, '#ffe2a0']], { grain: 0.36, seed: 98 }), 0, 0);
    form(c, (q) => q.rect(0, 850, W, 240), '#4a3a82', sh(0, 838, 0, 980, '#d9a0a0', 0.75));
  }), 0, 0);
  ctx.restore();
  const beat = Math.sin((2 * Math.PI * t) / 0.86);
  const [cx, cy, ch] = [640, 890 + rise, 1240 + 7 * beat];
  form(ctx, (c) => c.ellipse(cx, cy - 6, 640, 46, 0, 0, 7), null, orb(cx, cy - 6, 640, '#1d1650', 0.85));
  const o = strokingHand(beat);
  const [hx, hy] = [ON_FUR.x, ON_FUR.y - 3 * beat];
  const [fur, f] = page('s2a fur');
  cat(f, cx, cy, ch, { pose: 'sleep', t, l: '#ffd98a', r: '#8f7fd0' });
  f.globalCompositeOperation = 'source-atop';
  if (purr > 0) {
    for (let i = 0; i < 6; i++) {
      const age = purr - 0.86 * i;
      if (age <= 0 || age > 2.4) continue;
      lightRing(f, hx + 90, hy + 60, 60 + 400 * age, { width: 120, colour: '#ffbf57', edge: '#ffe9a8', alpha: 0.95 * clamp(3 * age) * (1 - age / 2.4), squash: 0.72 });
    }
  }
  ctx.drawImage(fur, 0, 0, W, H, 0, 0, W, H);
  if (purr > 0) halo(ctx, hx + 70, hy + 40, 330, '#ffcf70', (0.35 + 0.15 * beat) * clamp(3 * purr), { grain: 0.3 });
  if (lies) hand(ctx, hx, hy, ON_FUR.size, { ...o, elbow: ON_FUR.elbow });
  if (near <= 0) return;
  ctx.save();
  ctx.translate(900 * (1 - bk(clamp(near), 0.6)), 0);
  const [dark, base, lit] = ['#141640', '#2c2d6c', '#e9b37c'];
  form(ctx, [[1268, 1008], [1706, 1008], [1916, 1068], [1476, 1068]], null, sh(1290, 990, 1880, 1090, '#120f3c', 0.8)); // away from the warm light, as the one in the flat throws it
  for (const x of [1290, 1690, 1500]) form(ctx, (c) => blob(c, limb([[1480, 640], [x, x === 1500 ? 1060 : 1010]], [16, 10], 8)), dark, sh(x - 20, 0, x + 10, 0, lit, 0.35));
  form(ctx, (c) => c.roundRect(1130, 372, 120, 128, 20), base, sh(1120, 0, 1210, 0, lit, 0.8)); // the lens looks at the cat
  form(ctx, (c) => c.ellipse(1130, 436, 20, 62, 0, 0, 7), '#0c0f34', orb(1126, 412, 34, '#8fd8ff', 0.9));
  form(ctx, (c) => c.roundRect(1196, 262, 548, 392, 34), base, sh(0, 258, 0, 330, lit, 0.7), sh(1196, 0, 1260, 0, lit, 0.4));
  form(ctx, (c) => c.roundRect(1330, 222, 200, 46, 14), dark, sh(0, 220, 0, 250, lit, 0.7));
  form(ctx, (c) => c.roundRect(FINDER.x - 12, FINDER.y - 12, FINDER.w + 24, FINDER.h + 24, 10), '#0b0d30');
  ctx.drawImage(art('s2a finder', W, H, (c) => form(c, (q) => q.rect(FINDER.x, FINDER.y, FINDER.w, FINDER.h), '#8b909b', (q) => finderPicture(q))), 0, 0);
  for (const [x, y, a, b] of [[1254, 324, 1, 1], [1686, 324, -1, 1], [1254, 546, 1, -1], [1686, 546, -1, -1]]) form(ctx, [[x, y], [x + 34 * a, y], [x + 34 * a, y + 4 * b], [x + 4 * a, y + 4 * b], [x + 4 * a, y + 34 * b], [x, y + 34 * b]], '#f4f6fa');
  form(ctx, (c) => c.arc(1262, 620, 11, 0, 7), Math.sin(4.4 * t) > -0.2 ? P.amber : P.g5);
  for (const x of [1560, 1620, 1680]) form(ctx, (c) => c.arc(x, 620, 13, 0, 7), dark, sh(0, 606, 0, 622, lit, 0.5));
  ctx.restore();
}
