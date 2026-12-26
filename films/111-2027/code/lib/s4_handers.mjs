// The parts of 4.33 to 4.36: five people who hand on a parcel, the parcel, the first grader who waits for it, and the plain with its sky by day and by night. What happens to them stands in s4_relay.mjs.
// Everything in px on the screen. The camera lies low in the grass: the horizon at y 700, all feet at y 792.
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { art, circlePts, clamp, dress, form, halo, limb, mix, mixHex, orb, P, personF, plate, prng, scaled, sh, soft, type, W } from '../../../../bausatz/index.mjs';
import { breath } from '../../../../bausatz/person-parts.mjs';
import { ampouleShape } from './ampoule.mjs';
import { CAST } from './people.mjs';
import { fullArm, lowElbow } from './s3_teile.mjs';
import { SEAT_AT, waiting } from './waiting.mjs';

export const HORIZON = 700;
export const FEET = 792;

// ── the chain ──
/** From left to right. Number 0 comes from the round table: hers is the one arm that was up. Number 4 is the one who watches */
export const FOLK = [
  { x: 172, h: 598, hair: 'bun', look: dress(['#54295c', '#c987c0', '#230f33'], ['#81503a', '#ffb27a', '#452822'], { hair: '#24172c' }) },
  { x: 412, h: 636, hair: 'short', look: dress(['#2a2866', '#8d86e2', '#100e3a'], ['#d59b74', '#ffd3a4', '#86503f'], { hair: '#4a3028' }) },
  { x: 652, h: 610, hair: 'short', look: dress(['#1f5a6e', '#7fd6e0', '#0c2a40'], ['#b0744c', '#f0b480', '#66392c'], { hair: '#1f1524' }) },
  { x: 892, h: 588, hair: 'curl', look: dress(['#4aa7bd', '#c4f4fb', '#1b5470'], ['#5e3b32', '#c98a62', '#2d191f'], { hair: '#17101f' }) },
  { x: 1132, h: 618, hair: 'bob', look: dress(['#dfe2f4', '#ffffff', '#8a86c4'], ['#efbf9c', '#ffe6c8', '#a56b62'], { hair: '#6b4632' }) },
];
/** Half the way from one to the next: here a parcel goes from hand to hand */
export const HALF = 120;
/** Somebody of the chain whom we do not see: only his arm reaches into the picture */
const BEFORE = { x: FOLK[0].x - 2 * HALF, h: 620, hair: 'short', look: dress(['#21456f', '#7db4de', '#0d1e42'], ['#efbf9c', '#ffe6c8', '#a56b62'], { hair: '#4a3028' }) };
const who = (k) => (k < 0 ? BEFORE : FOLK[k]);
const unitOf = (k) => who(k).h / 1000;
/** A place on the screen in the units of person k (1000 = his height, feet at 0) */
export const inHis = (k, [x, y]) => [(x - who(k).x) / unitOf(k), (y - FEET) / unitOf(k)];
export const fromHis = (k, [x, y]) => [who(k).x + x * unitOf(k), FEET + y * unitOf(k)];

const REST = [128, -430];
/** The arm that is up, as at the round table: palm, and how the hand is turned */
export const RAISED = { palm: [-116, -1098], yaw: 0, roll: -5 };
const SLEEVE = { shine: 0.85, rim: 0.4, shade: 0.75 };
/** One arm. side −1 = the one on our left (his right one) · q 0..1 = from hanging down to under the parcel · to = the middle of the underside of the parcel · up 0..1 = raised · stop 0..1 = stretched out to our left with the palm against what comes */
function armOf(side, { to, q, up = 0, stop = 0, lean }) {
  const rest = [side * REST[0] + lean, REST[1]];
  const under = [to[0] + side * 52, to[1] + 24];
  let palm = [mix(rest[0], under[0], q), mix(rest[1], under[1], q)];
  let how = { pose: mixPose(POSE.limp, POSE.flat, q), side: side < 0 ? 'right' : 'left', yaw: -side * mix(60, 90, q), pitch: 0, roll: -side * mix(180, 90, q) };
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
const drawArm = (c, look, side, shoulder, arm, sun = [side * 0.8, -0.6], light = SLEEVE) => fullArm(c, look, shoulder, arm.palm, arm.how, { elbow: lowElbow(shoulder, arm.palm, side), sun, ...light });
/** An arm that hangs, painted once */
const hanging = (k, side) => art(`hanging arm ${k} ${side}`, 300, 560, (c) => {
  c.translate(150 - side * 113, 850);
  drawArm(c, who(k).look, side, [side * 98, -768], armOf(side, { to: [0, -640], q: 0, lean: 0 }));
}, 0.95);

/**
 * Number k of the chain, seen from the front. to = [x, y] on the screen, the middle of the underside of the parcel · q 0..1 = how far his hands are there · turn = where he looks (−1 to our left … 1 to our right)
 * up 0..1 = her right arm is raised · bare = true: that arm is drawn by somebody else · stop 0..1 = her right arm says stop · l, r, shade = the light, as in the kit
 */
export function hander(ctx, k, t, { to = null, q = 0, turn = 0, nod = 0, up = 0, bare = false, stop = 0, l = 0.8, r = 0.8, shade = 0.7 } = {}) {
  const { x, h, hair, look } = who(k);
  const goal = to ? inHis(k, to) : [0, -640];
  const lean = 0.2 * q * goal[0] - 26 * stop;
  scaled(ctx, x, FEET, h / 1000, (c) => {
    if (k >= 0) personF(c, 0, 0, 1000, { t: t + 2.3 * k, look, hair, arms: 'none', lean, turn, nod, l, r, shade });
    const lift = -breath(t + 2.3 * k);
    for (const side of [-1, 1]) {
      const raised = side < 0 ? up : 0;
      const stops = side < 0 ? stop : 0;
      if (side < 0 && bare) continue;
      if (q < 0.004 && !raised && !stops) c.drawImage(hanging(k, side), side * 113 - 150 + lean, -850 + lift, 300, 560);
      else drawArm(c, look, side, [side * 98 + lean, -768 + lift], armOf(side, { to: goal, q, up: raised, stop: stops, lean }));
    }
  });
}
/** Where her raised arm begins and ends on the screen: shoulder, elbow, palm, and the size of the hand in px */
export function raisedPlaces() {
  const shoulder = [-98, -768];
  return { shoulder: fromHis(0, shoulder), elbow: fromHis(0, lowElbow(shoulder, RAISED.palm, -1)), palm: fromHis(0, RAISED.palm), size: 118 * unitOf(0), wide: [47, 43, 30].map((one) => one * unitOf(0)) };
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
  }, 2.4);
  if (night > 0 && glow > 0) {
    halo(ctx, x, y, 330 * size, '#e8893c', 0.55 * glow * night, { grain: 0.35 });
    halo(ctx, x, y, 150 * size, '#ffd98a', 0.75 * glow * night, { grain: 0.2 });
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.drawImage(picture, -80 * size, -65 * size, 160 * size, 130 * size);
  ctx.restore();
}

// ── the one who waits ──
export const CHILD = { x: 1662, h: 436, lift: 64 };
const kid = CHILD.h / 1000;
/** A place on the screen in her units, x to the right of the screen is behind her */
export const inHers = ([x, y]) => [(CHILD.x - x) / kid, (y - FEET + CHILD.lift) / kid];
export const fromHers = ([x, y]) => [CHILD.x - x * kid, FEET - CHILD.lift + y * kid];
const WOOD = ['#4b3f9c', '#b6a9f6', '#1b1650'];
/** Her chair is made for grown-ups: her feet do not reach the ground */
function chair(c) {
  const down = CHILD.lift / kid;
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
const SATCHEL = { x: 1800, wide: 118, high: 122 };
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
}, 2);
/** She sits sideways on the chair and looks towards the chain. awake: as in waiting() · thing(c) = what lies in her arms, in her units */
export function childOnChair(ctx, t, { awake = null, thing = null, l = 0.25, r = 1, shade = 0.65 } = {}) {
  ctx.drawImage(satchel(), SATCHEL.x - 85, FEET - 158, 170, 170);
  waiting(ctx, CHILD.x, FEET - CHILD.lift, CHILD.h, { look: CAST.child, hair: 'short', t, flip: true, l, r, shade, seat: chair, head: (c) => plait(c, t), awake, over: thing, dangle: 1 });
}

// ── plain and sky ──
export const SUN = { r: 112 };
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
const stars = () => art('stars over the chain', W, 640, (c) => {
  const random = prng(334);
  for (let n = 0; n < 90; n++) { const [x, y, r] = [W * random(), 600 * random() ** 1.4, 0.8 + 1.3 * random()]; form(c, circlePts(x, y, r, 8), n % 7 ? '#cfd0ff' : '#ffe6b8'); }
});
const CLOUDS = [[180, 470, 620, 26], [860, 560, 760, 22], [1480, 430, 560, 30], [2150, 520, 700, 24], [2700, 390, 520, 26]];
const cloudsOf = (when) => soft(`clouds over the chain ${when}`, 3200, 300, (c) => {
  for (const [x, y, wide, high] of CLOUDS) for (const [dx, dy, part] of [[0, 0, 1], [0.24, -0.7, 0.5], [-0.27, 0.6, 0.55]]) form(c, (q) => q.ellipse(x + dx * wide, y - 330 + dy * high, 0.5 * wide * part, 0.5 * high, 0, 0, 7), when === 'day' ? '#ffb18a' : '#2b2478');
}, 9, 2);
/** The sky. day 0..1 · down = px that the horizon lies lower than usual · drift = px that the clouds have wandered */
export function skyAbove(ctx, day, { down = 0, drift = 0 } = {}) {
  const y = HORIZON + 6 - SKY_HIGH + down;
  if (day < 1) {
    ctx.drawImage(skyOf('night'), 0, y, W, SKY_HIGH);
    ctx.save();
    ctx.globalAlpha *= (1 - day) ** 1.5;
    ctx.drawImage(stars(), 0, down, W, 640);
    ctx.globalAlpha *= 0.75;
    ctx.drawImage(cloudsOf('night'), -drift, 330 + down, 3200, 300);
    ctx.restore();
  }
  if (day <= 0) return;
  ctx.save();
  ctx.globalAlpha *= day;
  ctx.drawImage(skyOf('day'), 0, y, W, SKY_HIGH);
  ctx.globalAlpha *= 0.55;
  ctx.drawImage(cloudsOf('day'), -drift, 330 + down, 3200, 300);
  ctx.restore();
}
const LAND = { day: [[0, '#e2805e'], [0.07, '#a94f70'], [0.22, '#5d2f73'], [0.55, '#2f1e5c'], [1, '#191243']], night: [[0, '#342a80'], [0.1, '#211c62'], [0.4, '#131045'], [1, '#0a0930']] };
const landOf = (when) => art(`land under the chain ${when}`, W, 460, (c) => {
  const random = prng(77);
  const ridge = (y, high, seed) => [[-20, 460], ...Array.from({ length: 49 }, (_, i) => [i * 40.4 - 10, y - high * (0.55 + 0.45 * Math.sin(i * 0.31 + seed) * Math.sin(i * 0.117 + 2 * seed))]), [W + 20, 460]];
  form(c, ridge(66, 26, 1.7), when === 'day' ? '#c9607c' : '#2a2272', sh(0, 30, 0, 70, when === 'day' ? '#ff9d72' : '#3f348e', 0.6));
  c.save();
  c.beginPath();
  c.rect(0, 60, W, 400);
  c.clip();
  c.drawImage(plate(W, 400, (x, y) => clamp(y / 380 + 0.012 * Math.sin(x / 90 + y / 7)), LAND[when], { grain: 0.18, seed: 65 }), 0, 60);
  c.restore();
  for (let n = 0; n < 150; n++) { // short grass, higher and sparser towards us
    const near = random() ** 2;
    const [x, y, high] = [W * random(), 74 + 330 * near, 5 + 20 * near];
    const bend = high * (random() - 0.4);
    form(c, [[x - 1 - near, y], [x + bend, y - high], [x + 1 + near, y]], when === 'day' ? mixHex('#c0587a', '#4a2a72', near) : mixHex('#2d2675', '#191552', near));
  }
});
/** The plain, from the hills at the horizon down to our feet */
export function plain(ctx, day, down = 0) {
  if (day < 1) ctx.drawImage(landOf('night'), 0, 640 + down, W, 460);
  if (day <= 0) return;
  ctx.save();
  ctx.globalAlpha *= day;
  ctx.drawImage(landOf('day'), 0, 640 + down, W, 460);
  ctx.restore();
}
