// The parts of 4.33 to 4.36: five people who hand on a parcel, the parcel, the first grader who waits for it, and the evening meadow with its sky by day and by night. What happens to them stands in s4_relay.mjs.
// The chain comes out of the depth: the first of them stands far away before the sun, the last one large in front of us, and behind her sits the child. People in units of their own height (1000), places in metres on the meadow.
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { art, circlePts, clamp, dress, even, form, halo, lin, limb, mix, mixHex, morph, orb, P, plate, prng, s2, scaled, sh, soft, type, W } from '../../../../bausatz/index.mjs';
import { coatBody, coatCut, collar, hoodBehind, neckline } from '../../../../bausatz/coat.mjs';
import { breath, headF, legShape, SHOE_SIDE, shoeFront } from '../../../../bausatz/person-parts.mjs';
import { seenFrom } from '../../../../bausatz/slices.mjs';
import { ampouleShape } from './ampoule.mjs';
import { CAST } from './people.mjs';
import { fullArm, lowElbow } from './s3_teile.mjs';
import { SEAT_AT, waiting } from './waiting.mjs';

// ── the chain ──
/** at = [x, z] on the meadow, tall in metres. Number 0 comes from the round table: hers is the one arm that was up. Number 4 is the one who watches */
export const FOLK = [
  { at: [-6.76, 15.56], tall: 1.68, hair: 'bun', look: dress(['#54295c', '#c987c0', '#230f33'], ['#81503a', '#ffb27a', '#452822'], { hair: '#24172c' }) },
  { at: [-3.67, 10.6], tall: 1.79, hair: 'short', look: dress(['#2a2866', '#8d86e2', '#100e3a'], ['#d59b74', '#ffd3a4', '#86503f'], { hair: '#4a3028' }) },
  { at: [-1.6, 7.22], tall: 1.72, hair: 'short', look: dress(['#1f5a6e', '#7fd6e0', '#0c2a40'], ['#b0744c', '#f0b480', '#66392c'], { hair: '#1f1524' }) },
  { at: [-0.19, 4.9], tall: 1.65, hair: 'curl', look: dress(['#4aa7bd', '#c4f4fb', '#1b5470'], ['#5e3b32', '#c98a62', '#2d191f'], { hair: '#17101f' }) },
  { at: [0.72, 3.35], tall: 1.74, hair: 'bob', look: dress(['#dfe2f4', '#ffffff', '#8a86c4'], ['#efbf9c', '#ffe6c8', '#a56b62'], { hair: '#6b4632' }) },
];

const HANG = 338; // so far below the shoulder a hand hangs
/** The arm that is up, as at the round table: palm, and how the hand is turned */
export const RAISED = { palm: [-116, -1098], yaw: 0, roll: -5 };
const SLEEVE = { shine: 0.85, rim: 0.4, shade: 0.75 };
/**
 * One arm. side −1 = his right one · body = where his chest looks · q 0..1 = from hanging down to under the parcel · to = the middle of the underside of the parcel
 * way −1 … 1 = he takes something from our left, holds it before him, gives it to our right: his fingers point there · up 0..1 = raised · stop 0..1 = stretched out to our left with the palm against what comes
 */
function armOf(side, shoulder, { body, to, q, way = 0, up = 0, stop = 0 }) {
  const near = -side * Math.sin(body);
  const under = [to[0] + side * mix(52, 24, Math.min(1, Math.abs(way))), to[1] + 24 + 7 * near];
  const points = 90 * mix(-1, 1, clamp(side < 0 ? way + 1 : way)); // to our left −90, to our right 90
  const hangs = (points < 0 || (points === 0 && side > 0) ? -1 : 1) * 180;
  let palm = [mix(shoulder[0] + 30 * side, under[0], q), mix(shoulder[1] + HANG, under[1], q)];
  let how = { pose: mixPose(POSE.limp, POSE.flat, q), side: side < 0 ? 'right' : 'left', yaw: mix(side < 0 ? 60 : -100, points, q), pitch: 0, roll: mix(hangs, points, q) }; // hanging: no gap between thumb and fingers
  if (up > 0) {
    palm = [mix(palm[0], RAISED.palm[0], up), mix(palm[1], RAISED.palm[1], up)];
    how = { ...how, pose: mixPose(how.pose, POSE.open, up), yaw: mix(how.yaw, RAISED.yaw, up), roll: mix(how.roll, RAISED.roll, up) };
  }
  if (stop > 0) {
    palm = [mix(palm[0], -404, stop), mix(palm[1], -712, stop) - 60 * Math.sin(Math.PI * stop)];
    how = { ...how, pose: mixPose(how.pose, POSE.spread, stop), yaw: mix(how.yaw, 40, stop), pitch: 0, roll: mix(how.roll, 2, stop) };
  }
  return { palm, how };
}
const drawArm = (c, look, side, shoulder, arm) => fullArm(c, look, shoulder, arm.palm, arm.how, { elbow: lowElbow(shoulder, arm.palm, side), sun: [side * 0.8, -0.6], ...SLEEVE });
/** An arm that hangs, painted once, its shoulder at (150 − 15 side, 82) */
const hanging = (k, side) => art(`hanging arm of ${k} ${side}`, 300, 560, (c) => {
  c.translate(150 - 15 * side, 82);
  drawArm(c, FOLK[k].look, side, [0, 0], armOf(side, [0, 0], { body: 0, to: [0, 0], q: 0 }));
}, 0.95);

/** Legs that stand still while the body above them turns: feet = where the shoes point, as body in stander(). The coat covers them down to y = −274 */
function legs(c, look, feet, shift, { l, r }) {
  const side = feet < 0 ? -1 : 1;
  const share = 1 - Math.abs(feet) / (Math.PI / 2); // 1 they point to us, 0 to the side
  const now = (aside, front) => mix(aside, front, share);
  const inner = 1 - 0.85 * share; // no light falls on the insides, where one leg stands before the other
  for (const near of [false, true]) {
    const s = near ? -side : side;
    const stand = near ? -46 : 44;
    const hip = [now(0, 46 * s) + 0.95 * shift, -396];
    const knee = [now(4 * side, 54 * s) + 0.5 * shift, now(-246, -250)];
    const ankle = [now((stand - 6) * side, 56 * s), now(-46, -40)];
    legShape(c, look, [hip, knee, ankle], [now(62, 55), now(47, 45), 31], { l: s > 0 ? inner * l : l, r: s > 0 ? r : inner * r, dark: [0, -360, 0, -170] });
    form(c, morph(even(SHOE_SIDE.map(([x, y, corner]) => [(x + stand - 6) * side, y - 4, corner]), 48), even(shoeFront(56 * s, 0), 48), share), look.shoe);
  }
}
/**
 * Number k of the chain, in the units of the body (1000 = height, feet at 0). body, face = where chest and face look: 0 to us, 1.57 to our right, −1.57 to our left, everything between them without a jump
 * lean = units he shifts to the side · spin = how fast he is turning (radians per second), the coat follows late · bare = true: somebody else draws the raised arm
 * to, q, way, up, stop = as in armOf(), l, r, shade = the light, as in the kit
 */
export function stander(c, k, t, { body = 0, face = body, nod = 0, lean = 0, feet = 0.5, spin = 0, to = [0, -640], q = 0, way = 0, up = 0, bare = false, stop = 0, l = 0.8, r = 0.8, shade = 0.7 }) {
  const { look, hair } = FOLK[k];
  const light = { l, r };
  const seen = seenFrom(body);
  const lift = -breath(t + 2.3 * k);
  legs(c, look, feet, lean, light);
  const arm = (side) => {
    if (side < 0 && bare) return;
    const shoulder = [98 * side * Math.cos(body) - 8 * Math.sin(body) + lean, -768 + lift];
    const [raised, stops] = side < 0 ? [up, stop] : [0, 0];
    if (q < 0.004 && !raised && !stops) c.drawImage(hanging(k, side), shoulder[0] - 150 + 15 * side, shoulder[1] - 82, 300, 560);
    else drawArm(c, look, side, shoulder, armOf(side, shoulder, { body, to, q, way, up: raised, stop: stops }));
  };
  const far = Math.sin(body) > 0 ? 1 : -1; // this arm lies behind his chest as soon as he turns
  const before = s2(lin(0.8, 0.42, Math.abs(Math.sin(body)))); // 1 = both arms lie before it
  arm(far);
  c.save();
  c.translate(lean, lift);
  hoodBehind(c, look, seen, light);
  coatBody(c, look, seen, coatCut(0), { t: t + 2.3 * k, ...light, shade, pull: [-7 * spin - 0.4 * lean, -7 * spin - 0.4 * lean] });
  c.restore();
  if (before > 0) {
    c.save();
    c.globalAlpha *= before;
    arm(far);
    c.restore();
  }
  arm(-far);
  c.save();
  c.translate(lean, lift);
  neckline(c, look, seen);
  c.save();
  c.translate(12 * Math.sin(face), -922);
  c.rotate(0.012 * Math.sin(0.8 * t + 2 * k) + 0.0009 * lean);
  headF(c, look, hair, clamp(face / (Math.PI / 2), -1, 1), nod, { ...light, back: 0 });
  c.restore();
  collar(c, look, seen, light);
  c.restore();
}
/** Where the raised arm of number 0 begins and ends on the screen, (x, y) = her feet, u = px per unit: shoulder, elbow, palm, and the size of the hand in px */
export function raisedPlaces({ x, y, u }) {
  const on = ([px, py]) => [x + px * u, y + py * u];
  const shoulder = [-98, -768];
  return { shoulder: on(shoulder), elbow: on(lowElbow(shoulder, RAISED.palm, -1)), palm: on(RAISED.palm), size: 118 * u, wide: [47 * u, 43 * u, 30 * u] };
}

// ── the parcel ──
export const PARCEL = { wide: 112, high: 82 };
const BOX = { base: '#e0a23c', lit: '#fff0b4', dark: '#8d5420', lid: '#f3c053', band: '#7c4a1f', dull: ['#352f74', '#6c64b6', '#1b1849', '#423b88', '#211d56'] };
/** The parcel, (x, y) = its middle. glow 1 = it shines … 0 = it has gone out · night 0..1 = how much we see of its light in the air */
export function parcel(ctx, x, y, { size = 1, glow = 1, night = 0, tilt = 0 } = {}) {
  const share = Math.round(clamp(glow) * 16) / 16;
  const tone = (gold, i) => mixHex(BOX.dull[i], gold, share);
  const picture = art(`parcel of the chain ${share}`, 160, 130, (c) => {
    c.translate(80, 65);
    const [w, h] = [PARCEL.wide / 2, PARCEL.high / 2];
    form(c, (q) => q.roundRect(-w, -h + 8, 2 * w, 2 * h - 8, 5), tone(BOX.base, 0), sh(-w - 6, -h, 0.5 * w, 0.8 * h, tone(BOX.lit, 1), 0.85), sh(w + 8, h + 8, -0.1 * w, -0.2 * h, tone(BOX.dark, 2), 0.85));
    form(c, (q) => ampouleShape(q, 0, 11, 56), tone(BOX.band, 4)); // what is in it
    form(c, (q) => q.roundRect(-7.5, -17, 15, 8, 2.5), mixHex('#4a439c', '#6f4bd0', share));
    form(c, (q) => q.roundRect(-w - 5, -h - 3, 2 * w + 10, 23, 5), tone(BOX.lid, 3), sh(-w - 8, -h - 6, 0.3 * w, -h + 14, tone('#fffbe2', 1), 0.9), sh(0, -h + 25, 0, -h + 8, tone(BOX.dark, 2), 0.7));
  }, 3);
  if (night > 0 && glow > 0) {
    const wide = Math.max(size, 0.34);
    halo(ctx, x, y, 330 * wide, '#e8893c', 0.55 * glow * night, { grain: 0.35 });
    halo(ctx, x, y, 150 * wide, '#ffd98a', 0.75 * glow * night, { grain: 0.2 });
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.drawImage(picture, -80 * size, -65 * size, 160 * size, 130 * size);
  ctx.restore();
}

// ── the one who waits ──
/** at, tall as in FOLK. lift = so much higher than her own height allows the seat is, in her units */
export const CHILD = { at: [1.456, 3], tall: 1.2, lift: 147 };
/** A place on the screen in her units, x to the right of the screen is behind her. kid = { x, y, u } = the ground under her chair and px per unit */
export const inHers = (kid, [x, y]) => [(kid.x - x) / kid.u, (y - kid.y) / kid.u + CHILD.lift];
export const fromHers = (kid, [x, y]) => [kid.x - x * kid.u, kid.y + (y - CHILD.lift) * kid.u];
const WOOD = ['#4b3f9c', '#b6a9f6', '#1b1650'];
/** Her chair is made for grown-ups: her feet do not reach the ground */
function chair(c) {
  const down = CHILD.lift;
  const bar = (points, radii, tone = WOOD[0]) => form(c, limb(points, radii, 20), tone, sh(points[0][0] + 26, 0, points[0][0] - 4, 0, WOOD[1], 0.7), sh(points[0][0] - 26, 0, points[0][0] + 2, 0, WOOD[2], 0.8));
  bar([[116, down - 6], [104, SEAT_AT + 20]], [11, 13], '#33297c');
  bar([[-196, down - 4], [-168, SEAT_AT], [-210, -700]], [13, 16, 13]);
  form(c, (q) => q.roundRect(-196, SEAT_AT, 356, 34, 14), WOOD[0], sh(0, SEAT_AT - 4, 0, SEAT_AT + 26, WOOD[1], 0.85), sh(0, SEAT_AT + 46, 0, SEAT_AT + 14, WOOD[2], 0.9));
  bar([[158, down - 2], [140, SEAT_AT + 24]], [13, 15]);
  form(c, limb([[-180, 0], [148, 0]], [8, 8], 12), '#33297c', sh(0, -12, 0, 4, WOOD[1], 0.6));
}
/** One plait from the side, it hangs down over her shoulder. Origin in the middle of the head */
function plait(c, t) {
  const { hair } = CAST.child;
  const [lit, dark] = [mixHex(hair, CAST.child.coat[1], 0.45), mixHex(hair, '#02020f', 0.5)];
  const sway = 7 * Math.sin(1.4 * t);
  const at = (u) => [-46 - 20 * Math.sin(1.8 * u) + sway * u * u, 34 + 186 * u];
  const [ex, ey] = at(1);
  form(c, [[ex - 9, ey - 16], [ex + 9, ey - 16], [ex + 11, ey + 8], [ex, ey + 24], [ex - 11, ey + 8]], hair, sh(0, ey + 24, 0, ey - 10, dark, 0.7));
  for (let i = 5; i >= 0; i--) {
    const [px, py] = at(mix(0.16, 0.84, i / 5));
    const size = mix(27, 18, i / 5);
    const over = i % 2 ? 1 : -1;
    for (const hand of [-over, over]) {
      const [cx, cy] = [px + 0.42 * hand * size, py - (hand === over ? 0 : 0.34 * size)];
      form(c, (q) => q.ellipse(cx, cy, 0.82 * size, 0.56 * size, -0.72 * hand, 0, 7), hair, sh(cx, cy + 0.62 * size, cx, cy - 0.1 * size, dark, 0.85), sh(cx + 0.95 * size, cy - 0.6 * size, cx + 0.2 * size, cy, lit, 0.9));
    }
  }
  for (const [u, wide] of [[0.04, 18], [0.9, 13]]) { const [px, py] = at(u); form(c, (q) => q.ellipse(px, py, wide, 0.5 * wide, 0.15, 0, 7), P.c1, sh(0, py + wide, 0, py - 0.2 * wide, P.c3, 0.7)); }
}
const SATCHEL = { aside: 296, wide: 118, high: 122, size: 2.3 }; // aside, size: in her units, wide and high in its own
/** The schoolbag of the first grader, it leans against the chair */
const satchel = () => art('satchel beside the chair', 170, 170, (c) => {
  c.translate(85, 158);
  c.rotate(0.07);
  const [w, h] = [SATCHEL.wide / 2, SATCHEL.high];
  form(c, limb([[-26, -h + 4], [0, -h - 14], [26, -h + 4]], [5, 6, 5], 16), P.c3, sh(-20, -h - 20, 10, -h, P.c1, 0.8));
  form(c, (q) => q.roundRect(-w, -h, 2 * w, h, 26), '#5b3fc0', sh(-w - 8, -h, 0.4 * w, -0.3 * h, '#b9a4ff', 0.8), sh(w + 10, 0, 0, -0.6 * h, '#26186e', 0.9));
  form(c, (q) => q.roundRect(-w + 6, -0.42 * h, 2 * w - 12, 0.42 * h - 7, 14), '#4a32a8', sh(-w, -0.5 * h, 0.3 * w, 0, '#8f78ea', 0.7));
  for (const side of [-1, 1]) form(c, (q) => q.roundRect(side * 30 - 5, -h + 2, 10, h - 12, 4), P.c2, sh(side * 30 - 8, 0, side * 30 + 3, 0, P.c0, 0.7));
  type(c, '1', 0, -0.52 * h, { size: 50, font: 'sans', weight: 800, align: 'center', color: '#fbfaff' });
}, 2.6);
/** She sits sideways on the chair and looks towards the chain. kid as in inHers() · awake: as in waiting() · thing(c) = what lies in her arms, in her units */
export function childOnChair(ctx, t, kid, { awake = null, thing = null, l = 0.25, r = 1, shade = 0.65 } = {}) {
  const bag = SATCHEL.size * kid.u;
  ctx.drawImage(satchel(), kid.x + SATCHEL.aside * kid.u - 85 * bag, kid.y - 158 * bag, 170 * bag, 170 * bag);
  waiting(ctx, kid.x, kid.y - CHILD.lift * kid.u, 1000 * kid.u, { look: CAST.child, hair: 'short', t, flip: true, l, r, shade, seat: chair, head: (c) => plait(c, t), awake, over: thing, dangle: 1 });
}

// ── the sky ──
export const SUN = { r: 118 };
/** The sun: a disc that is darker at its lower edge */
export function sunDisc(ctx, x, y, r) {
  form(ctx, circlePts(x, y, r, 90), '#ffb347', orb(x - 0.12 * r, y - 0.22 * r, 1.25 * r, '#fff3c0', 1, 0.8), sh(x, y + 1.05 * r, x, y + 0.1 * r, '#ff8b45', 0.75));
}
const SKY_HIGH = 1400;
const SKY = {
  day: [[0, '#251f86'], [0.5, '#4a3cb4'], [0.7, '#8a55c0'], [0.84, '#dc6f92'], [0.93, '#fb9a66'], [1, '#ffcb78']],
  night: [[0, '#07072a'], [0.55, '#0e0d3d'], [0.76, '#1a1657'], [0.91, '#33287f'], [1, '#54409f']],
};
const skyOf = (when) => art(`sky over the chain ${when}`, W, SKY_HIGH, (c) => c.drawImage(plate(W, SKY_HIGH, (x, y) => clamp(y / SKY_HIGH + 0.012 * Math.sin(x / 260 + y / 90)), SKY[when], { grain: 0.12, seed: when === 'day' ? 61 : 62 }), 0, 0));
const stars = () => art('stars over the chain', W, 560, (c) => {
  const random = prng(334);
  for (let n = 0; n < 100; n++) { const [x, y, r] = [W * random(), 540 * random() ** 1.4, 0.8 + 1.3 * random()]; form(c, circlePts(x, y, r, 8), n % 7 ? '#cfd0ff' : '#ffe6b8'); }
});
const CLOUDS = [[180, 470, 620, 26], [860, 560, 760, 22], [1480, 430, 560, 30], [2150, 520, 700, 24], [2700, 390, 520, 26]];
const cloudsOf = (when) => soft(`clouds over the chain ${when}`, 3200, 300, (c) => {
  for (const [x, y, wide, high] of CLOUDS) for (const [dx, dy, part] of [[0, 0, 1], [0.24, -0.7, 0.5], [-0.27, 0.6, 0.55]]) form(c, (q) => q.ellipse(x + dx * wide, y - 330 + dy * high, 0.5 * wide * part, 0.5 * high, 0, 0, 7), when === 'day' ? '#ffb18a' : '#2b2478');
}, 9, 2);
/** The sky down to its horizon. day 0..1 · drift = px that the clouds have wandered */
export function skyAbove(ctx, horizon, day, { drift = 0 } = {}) {
  const [y, clouds] = [horizon + 6 - SKY_HIGH, horizon - 370];
  if (day < 1) {
    ctx.drawImage(skyOf('night'), 0, y, W, SKY_HIGH);
    ctx.save();
    ctx.globalAlpha *= (1 - day) ** 1.5;
    ctx.drawImage(stars(), 0, horizon - 600, W, 560);
    ctx.globalAlpha *= 0.75;
    ctx.drawImage(cloudsOf('night'), -drift, clouds, 3200, 300);
    ctx.restore();
  }
  if (day <= 0) return;
  ctx.save();
  ctx.globalAlpha *= day;
  ctx.drawImage(skyOf('day'), 0, y, W, SKY_HIGH);
  ctx.globalAlpha *= 0.55;
  ctx.drawImage(cloudsOf('day'), -drift, clouds, 3200, 300);
  ctx.restore();
}

// ── the meadow ──
const LAND = { day: [[0, '#ee9468'], [0.05, '#c9607a'], [0.16, '#7c3a7c'], [0.42, '#45286e'], [1, '#1d1449']], night: [[0, '#3a2f8c'], [0.08, '#241e6a'], [0.35, '#151149'], [1, '#0a0930']] };
const landOf = (when) => art(`meadow under the chain ${when}`, W, 620, (c) => {
  const day = when === 'day';
  const ridge = (y, high, seed) => [[-20, 620], ...Array.from({ length: 49 }, (_, i) => [i * 40.4 - 10, y - high * (0.55 + 0.45 * Math.sin(i * 0.31 + seed) * Math.sin(i * 0.117 + 2 * seed))]), [W + 20, 620]];
  form(c, ridge(52, 34, 4.2), day ? '#d9708a' : '#2f2678', sh(0, 10, 0, 60, day ? '#ffab7c' : '#443893', 0.55));
  form(c, ridge(66, 22, 1.7), day ? '#b3507a' : '#282070', sh(0, 36, 0, 72, day ? '#ff9d72' : '#3f348e', 0.6));
  c.save();
  c.beginPath();
  c.rect(0, 60, W, 560);
  c.clip();
  c.drawImage(plate(W, 560, (x, y) => clamp(y / 480 + 0.012 * Math.sin(x / 90 + y / 7)), LAND[when], { grain: 0.18, seed: 65 }), 0, 60);
  c.restore();
});
/** The house where the parcels come from, far away on the ridge. (0, 0) = its door */
const labOf = (when) => art(`house where the chain begins ${when}`, 240, 130, (c) => {
  c.translate(130, 104);
  const [wall, lit, dark] = when === 'day' ? ['#6d3a80', '#ffb48a', '#3a1f5c'] : ['#1f1b62', '#5a50b8', '#0f0d40'];
  const pane = when === 'day' ? '#ffe2a8' : '#ffd27e';
  form(c, (q) => { q.moveTo(-96, 6); q.lineTo(-96, -30); q.quadraticCurveTo(-60, -52, -24, -30); q.lineTo(-24, 6); q.closePath(); }, wall, sh(-20, -40, -60, -20, lit, 0.7), sh(-100, 10, -60, -10, dark, 0.8));
  form(c, (q) => q.rect(-24, -44, 84, 50), wall, sh(64, -44, 20, -30, lit, 0.8), sh(-30, 8, 10, -16, dark, 0.7));
  form(c, (q) => q.rect(40, -72, 9, 30), wall, sh(52, 0, 40, 0, lit, 0.8)); // its chimney
  form(c, (q) => { q.roundRect(-13, -26, 26, 32, 3); }, pane);
  for (const x of [-84, -66, -48]) form(c, (q) => q.rect(x, -20, 10, 9), pane);
  for (const x of [24, 40]) form(c, (q) => q.rect(x, -30, 10, 9), pane);
}, 2);
/** The house stands so high above its door, and there it stands on the screen: `aside` px from the left */
export const LAB = { x: 158, up: 6 };
/** The trodden path from the house past everybody, in metres: [x, z] */
const PATH = [[-11.6, 21], [-9.2, 17.6], [-6.7, 14.9], [-3.7, 10.1], [-1.55, 6.8], [-0.1, 4.55], [0.85, 3.05], [1.9, 2.35], [3.4, 2]];
const pathAt = (z) => { const i = clamp(PATH.findIndex(([, far]) => far <= z), 1, PATH.length - 1); const [[x0, z0], [x1, z1]] = [PATH[i - 1], PATH[i]]; return mix(x0, x1, clamp((z - z0) / (z1 - z0))); };
/** Between everybody and the next one lies a + 1 DAY, there the grass is trodden down: [x, z] in metres */
const TRODDEN = FOLK.map(({ at: [x, z] }, i) => {
  const [nextX, nextZ] = FOLK[i + 1]?.at ?? CHILD.at;
  const far = Math.sqrt(z * nextZ) * 0.92;
  return [(0.5 * x / z + 0.5 * nextX / nextZ) * far, far];
});
/** Grass in metres: [x, z, height, lean, tone, blossom], the farthest first */
const GRASS = (() => {
  const random = prng(4331);
  const all = Array.from({ length: 460 }, () => {
    const [a, b, high, lean, tone, blossom] = Array.from({ length: 6 }, random);
    const z = 1.75 + 16 * a ** 1.9;
    return [(b - 0.5) * 1.55 * z, z, 0.05 + 0.075 * high, lean - 0.5, tone, blossom];
  });
  return all.filter(([x, z]) => Math.abs(x - pathAt(z)) > 0.42 && !TRODDEN.some(([wordX, wordZ]) => Math.abs(x - wordX) < 0.052 * wordZ + 0.12 && Math.abs(z - wordZ) < 0.21 * wordZ)).sort((one, other) => other[1] - one[1]);
})();
const TONES = { day: ['#b04d7c', '#7d3a78', '#532a6c', '#38205c'], night: ['#322a80', '#29226f', '#211b5f', '#19144f'], lit: '#ffb277' };
const BLOSSOMS = { day: ['#fff0d8', '#ffd98a', '#f3b6d8'], night: ['#8f8ad6', '#8a7fc0', '#6f63b4'] };
/** How the blades of a tuft stand: [where its foot is, how long it is, where its tip bends to] */
const TUFTS = [
  [[-0.5, 0.66, -0.62], [-0.16, 1, -0.16], [0.2, 0.84, 0.2], [0.55, 0.56, 0.7]],
  [[-0.6, 0.46, -0.78], [-0.3, 0.86, -0.36], [0, 0.7, 0.02], [0.26, 1, 0.26], [0.6, 0.62, 0.56]],
  [[-0.4, 0.92, -0.36], [0.06, 0.6, 0.12], [0.42, 0.78, 0.46]],
];
/** One tuft of slender blades out of one root, added to the path of c */
function tuft(c, x, y, high, lean, wind, kind) {
  for (const [aside, share, bend] of TUFTS[kind]) {
    const [foot, tip] = [x + 0.16 * aside * high, x + (0.86 * bend + 0.5 * lean) * high + wind];
    const low = y + 0.05 * high * (1 - Math.abs(aside));
    c.moveTo(foot - 0.052 * high, low);
    c.quadraticCurveTo(foot - 0.07 * high + 0.1 * bend * high, y - 0.6 * share * high, tip, y - share * high);
    c.quadraticCurveTo(foot + 0.08 * high + 0.1 * bend * high, y - 0.46 * share * high, foot + 0.052 * high, low);
    c.quadraticCurveTo(foot, low + 0.05 * high, foot - 0.052 * high, low);
  }
}
/** Draws tufts of GRASS (or a list of the same kind). lights = a list of (x on the screen, x and z in metres) => 0..1: how much of each light a tuft catches */
export function grass(ctx, see, t, day, lights = [], list = GRASS) {
  const groups = new Map();
  for (const [x, z, high, lean, tone, blossom] of list) {
    const [sx, sy, k] = see([x, 0, z]);
    if (sx < -60 || sx > W + 60) continue;
    const near = clamp((k - 80) / 420);
    const lit = Math.round(6 * clamp(lights.reduce((sum, light) => sum + light(sx, x, z), 0))) / 6;
    const shade = Math.min(3, Math.floor(4 * (0.55 * near + 0.45 * tone)));
    const key = 8 * shade + 6 * lit;
    if (!groups.has(key)) groups.set(key, { colour: mixHex(mixHex(TONES.night[shade], TONES.day[shade], day), TONES.lit, 0.62 * lit), tufts: [], heads: [] });
    const wind = 0.05 * high * k * Math.sin(1.5 * t + 0.9 * x + 0.5 * z);
    groups.get(key).tufts.push([sx, sy, high * k, lean, wind, Math.floor(29 * tone) % TUFTS.length]);
    if (blossom > 0.8 && k > 90) groups.get(key).heads.push([sx + 0.25 * lean * high * k + wind, sy - 1.12 * high * k, Math.max(1.3, 0.011 * k), Math.floor(15 * blossom) % 3, lit]);
  }
  for (const { colour, tufts } of groups.values()) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    for (const one of tufts) tuft(ctx, ...one);
    ctx.fill();
  }
  for (const { heads } of groups.values()) for (const [x, y, r, n, lit] of heads) form(ctx, circlePts(x, y, r, 10), mixHex(mixHex(BLOSSOMS.night[n], BLOSSOMS.day[n], day), '#ffe9b8', 0.6 * lit));
}
/** The meadow from the hills down to our feet. see.horizon = where it begins on the screen */
export function meadow(ctx, see, t, day, { lights = [] } = {}) {
  const top = see.horizon - 60;
  const twice = (draw) => { // the night, and the day over it
    if (day < 1) draw('night');
    if (day <= 0) return;
    ctx.save();
    ctx.globalAlpha *= day;
    draw('day');
    ctx.restore();
  };
  twice((when) => ctx.drawImage(landOf(when), 0, top, W, 620));
  twice((when) => ctx.drawImage(labOf(when), LAB.x - 130, see.horizon + LAB.up - 104, 240, 130));
  const edge = (side) => PATH.map(([x, z], i) => { const [[x0, z0], [x1, z1]] = [PATH[Math.max(0, i - 1)], PATH[Math.min(PATH.length - 1, i + 1)]]; const long = Math.hypot(x1 - x0, z1 - z0); return see([x + (side * 0.33 * (z0 - z1)) / long, 0, z + (side * 0.33 * (x1 - x0)) / long]).slice(0, 2); });
  const smooth = (points) => even(points.map(([x, y], i) => [x, y, i === 0 || i === points.length - 1 ? 1 : 0]), 90);
  const [first] = edge(1);
  form(ctx, smooth([...edge(1), ...edge(-1).reverse()]), mixHex('#2c2574', '#a4567c', day), sh(first[0], see.horizon + 10, first[0] + 60, see.horizon + 130, mixHex('#3d3390', '#f0986e', day), 0.85), sh(0, 1080, 0, see.horizon + 120, mixHex('#110e40', '#38205c', day), 0.9));
  grass(ctx, see, t, day, lights);
}
/** Blades right in front of the lens: [x on the screen, height in px, lean in px, thickness] */
const BLADES = [[-20, 210, 90, 15], [38, 150, 30, 11], [84, 176, 74, 12], [150, 108, -20, 9], [214, 132, 52, 10], [330, 84, 30, 8], [470, 70, -26, 7], [1240, 66, -20, 7], [1420, 78, 26, 8], [1580, 92, -34, 9], [1700, 118, -14, 10], [1766, 156, -62, 11], [1838, 134, -20, 11], [1892, 196, -84, 14], [1940, 168, -30, 13]];
export function blades(ctx, t, day, down = 0) {
  for (const [i, [x, high, lean, wide]] of BLADES.entries()) {
    const wind = 0.05 * high * Math.sin(1.3 * t + 0.8 * i);
    const [tx, ty] = [x + lean + wind, 1092 - high + down];
    form(ctx, (c) => { c.moveTo(x - wide, 1092 + down); c.quadraticCurveTo(x - 0.5 * wide, 1092 - 0.55 * high + down, tx, ty); c.quadraticCurveTo(x + 1.1 * wide, 1092 - 0.5 * high + down, x + wide, 1092 + down); c.closePath(); },
      mixHex('#070627', '#1d1040', day), sh(tx, ty - 6, mix(tx, x, 0.7), 1092 - 0.4 * high + down, mixHex('#2d2780', '#c9607a', day), 0.6));
  }
}
